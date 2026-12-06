/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ad={ROTATE:0,DOLLY:1,PAN:2},od={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Rh=0,Kl=1,Ch=2,dc=1,pc=2,ci=3,fi=0,mn=1,Zt=2,dn=0,ss=1,Ba=2,Ql=3,ec=4,mc=5,kn=100,Ph=101,Dh=102,Ih=103,Lh=104,Ns=200,Uh=201,Nh=202,zh=203,Va=204,ka=205,Ha=206,Fh=207,Ga=208,Oh=209,Bh=210,Vh=211,kh=212,Hh=213,Gh=214,Wa=0,Xa=1,qa=2,as=3,Ya=4,ja=5,Za=6,Ja=7,Bo=0,Wh=1,Xh=2,wi=0,gc=1,xc=2,vc=3,Vo=4,_c=5,Mc=6,Sc=7,yc=300,os=301,ls=302,Sr=303,$a=304,Ur=306,Pn=1e3,Oi=1001,Ka=1002,Sn=1003,qh=1004,hr=1005,On=1006,Na=1007,Ei=1008,Wn=1009,Ec=1010,bc=1011,ks=1012,ko=1013,Vi=1014,Hn=1015,Bn=1016,Ho=1017,Go=1018,cs=1020,Tc=35902,wc=35899,Ac=1021,Rc=1022,Cn=1023,Hs=1026,us=1027,Wo=1028,Xo=1029,Cc=1030,qo=1031,Yo=1033,pr=33776,mr=33777,gr=33778,xr=33779,Qa=35840,eo=35841,to=35842,no=35843,io=36196,so=37492,ro=37496,ao=37808,oo=37809,lo=37810,co=37811,uo=37812,ho=37813,fo=37814,po=37815,mo=37816,go=37817,xo=37818,vo=37819,_o=37820,Mo=37821,So=36492,yo=36494,Eo=36495,bo=36283,To=36284,wo=36285,Ao=36286,Yh=3200,jh=3201,Nr=0,Zh=1,yi="",Xt="srgb",ki="srgb-linear",yr="linear",Gt="srgb",Ki=7680,tc=519,Jh=512,$h=513,Kh=514,Pc=515,Qh=516,ef=517,tf=518,nf=519,Ro=35044,sf=35048,nc="300 es",ti=2e3,Er=2001;class Hi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hu=1234567;const Fs=Math.PI/180,br=180/Math.PI;function hi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function Ut(i,e,t){return Math.max(e,Math.min(t,i))}function Dc(i,e){return(i%e+e)%e}function ld(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function cd(i,e,t){return i!==e?(t-i)/(e-i):0}function vr(i,e,t){return(1-t)*i+t*e}function ud(i,e,t,n){return vr(i,e,1-Math.exp(-t*n))}function hd(i,e=1){return e-Math.abs(Dc(i,e*2)-e)}function fd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function dd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function pd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function md(i,e){return i+Math.random()*(e-i)}function gd(i){return i*(.5-Math.random())}function xd(i){i!==void 0&&(hu=i);let e=hu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vd(i){return i*Fs}function _d(i){return i*br}function Md(i){return(i&i-1)===0&&i!==0}function Sd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ed(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),h=a(t/2),c=r((e+n)/2),l=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*l,h*u,h*f,o*c);break;case"YZY":i.set(h*f,o*l,h*u,o*c);break;case"ZXZ":i.set(h*u,h*f,o*l,o*c);break;case"XZX":i.set(o*l,h*m,h*d,o*c);break;case"YXY":i.set(h*d,o*l,h*m,o*c);break;case"ZYZ":i.set(h*m,h*d,o*l,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Tr={DEG2RAD:Fs,RAD2DEG:br,generateUUID:hi,clamp:Ut,euclideanModulo:Dc,mapLinear:ld,inverseLerp:cd,lerp:vr,damp:ud,pingpong:hd,smoothstep:fd,smootherstep:dd,randInt:pd,randFloat:md,randFloatSpread:gd,seededRandom:xd,degToRad:vd,radToDeg:_d,isPowerOfTwo:Md,ceilPowerOfTwo:Sd,floorPowerOfTwo:yd,setQuaternionFromProperEuler:Ed,normalize:Wt,denormalize:Qn};class Ne{constructor(e=0,t=0){Ne.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qs{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let h=n[s+0],c=n[s+1],l=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],m=r[a+2],g=r[a+3];if(o===0){e[t+0]=h,e[t+1]=c,e[t+2]=l,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(u!==g||h!==f||c!==d||l!==m){let x=1-o;const p=h*f+c*d+l*m+u*g,S=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const U=Math.sqrt(E),C=Math.atan2(U,p*S);x=Math.sin(x*C)/U,o=Math.sin(o*C)/U}const y=o*S;if(h=h*x+f*y,c=c*x+d*y,l=l*x+m*y,u=u*x+g*y,x===1-o){const U=1/Math.sqrt(h*h+c*c+l*l+u*u);h*=U,c*=U,l*=U,u*=U}}e[t]=h,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],h=n[s+1],c=n[s+2],l=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+l*u+h*d-c*f,e[t+1]=h*m+l*f+c*u-o*d,e[t+2]=c*m+l*d+o*f-h*u,e[t+3]=l*m-o*u-h*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,h=Math.sin,c=o(n/2),l=o(s/2),u=o(r/2),f=h(n/2),d=h(s/2),m=h(r/2);switch(a){case"XYZ":this._x=f*l*u+c*d*m,this._y=c*d*u-f*l*m,this._z=c*l*m+f*d*u,this._w=c*l*u-f*d*m;break;case"YXZ":this._x=f*l*u+c*d*m,this._y=c*d*u-f*l*m,this._z=c*l*m-f*d*u,this._w=c*l*u+f*d*m;break;case"ZXY":this._x=f*l*u-c*d*m,this._y=c*d*u+f*l*m,this._z=c*l*m+f*d*u,this._w=c*l*u-f*d*m;break;case"ZYX":this._x=f*l*u-c*d*m,this._y=c*d*u+f*l*m,this._z=c*l*m-f*d*u,this._w=c*l*u+f*d*m;break;case"YZX":this._x=f*l*u+c*d*m,this._y=c*d*u+f*l*m,this._z=c*l*m-f*d*u,this._w=c*l*u-f*d*m;break;case"XZY":this._x=f*l*u-c*d*m,this._y=c*d*u-f*l*m,this._z=c*l*m+f*d*u,this._w=c*l*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],h=t[9],c=t[2],l=t[6],u=t[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(l-h)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(l-h)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(h+l)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(h+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,h=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+s*c-r*h,this._y=s*l+a*h+r*o-n*c,this._z=r*l+a*c+n*h-s*o,this._w=a*l-n*o-s*h-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const h=1-o*o;if(h<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const c=Math.sqrt(h),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,f=Math.sin(t*l)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(e=0,t=0,n=0){X.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,h=e.w,c=2*(a*s-o*n),l=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+h*c+a*u-o*l,this.y=n+h*l+o*c-r*u,this.z=s+h*u+r*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,h=t.z;return this.x=s*h-r*o,this.y=r*a-n*h,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cl.copy(this).projectOnVector(e),this.sub(cl)}reflect(e){return this.sub(cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const cl=new X,fu=new qs;class Pt{constructor(e,t,n,s,r,a,o,h,c){Pt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,c)}set(e,t,n,s,r,a,o,h,c){const l=this.elements;return l[0]=e,l[1]=s,l[2]=o,l[3]=t,l[4]=r,l[5]=h,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],h=n[6],c=n[1],l=n[4],u=n[7],f=n[2],d=n[5],m=n[8],g=s[0],x=s[3],p=s[6],S=s[1],E=s[4],y=s[7],U=s[2],C=s[5],B=s[8];return r[0]=a*g+o*S+h*U,r[3]=a*x+o*E+h*C,r[6]=a*p+o*y+h*B,r[1]=c*g+l*S+u*U,r[4]=c*x+l*E+u*C,r[7]=c*p+l*y+u*B,r[2]=f*g+d*S+m*U,r[5]=f*x+d*E+m*C,r[8]=f*p+d*y+m*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*r*l+n*o*h+s*r*c-s*a*h}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],c=e[7],l=e[8],u=l*a-o*c,f=o*h-l*r,d=c*r-a*h,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return e[0]=u*g,e[1]=(s*c-l*n)*g,e[2]=(o*n-s*a)*g,e[3]=f*g,e[4]=(l*t-s*h)*g,e[5]=(s*r-o*t)*g,e[6]=d*g,e[7]=(n*h-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*a+c*o)+a+e,-s*c,s*h,-s*(-c*a+h*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ul.makeScale(e,t)),this}rotate(e){return this.premultiply(ul.makeRotation(-e)),this}translate(e,t){return this.premultiply(ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ul=new Pt;function rf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function af(){const i=Co("canvas");return i.style.display="block",i}const du={};function wr(i){i in du||(du[i]=!0,console.warn(i))}function bd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const pu=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){const i={enabled:!0,workingColorSpace:ki,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Gt&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Gt&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ki]:{primaries:e,whitePoint:n,transfer:yr,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:Gt,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}const Ot=Td();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let gs;class of{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gs===void 0&&(gs=Co("canvas")),gs.width=e.width,gs.height=e.height;const s=gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Co("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ai(t[n]/255)*255):t[n]=Ai(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let wd=0;class jo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hl(s[a].image)):r.push(hl(s[a]))}else r=hl(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?of.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ad=0;const fl=new X;class gn extends Hi{constructor(e=gn.DEFAULT_IMAGE,t=gn.DEFAULT_MAPPING,n=Oi,s=Oi,r=On,a=Ei,o=Cn,h=Wn,c=gn.DEFAULT_ANISOTROPY,l=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=hi(),this.name="",this.source=new jo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=h,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fl).x}get height(){return this.source.getSize(fl).y}get depth(){return this.source.getSize(fl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pn:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case Ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pn:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case Ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=yc;gn.DEFAULT_ANISOTROPY=1;class qt{constructor(e=0,t=0,n=0,s=1){qt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const h=e.elements,c=h[0],l=h[4],u=h[8],f=h[1],d=h[5],m=h[9],g=h[2],x=h[6],p=h[10];if(Math.abs(l-f)<.01&&Math.abs(u-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,y=(d+1)/2,U=(p+1)/2,C=(l+f)/4,B=(u+g)/4,I=(m+x)/4;return E>y&&E>U?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=C/n,r=B/n):y>U?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=C/s,r=I/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=B/r,s=I/r),this.set(n,s,r,t),this}let S=Math.sqrt((x-m)*(x-m)+(u-g)*(u-g)+(f-l)*(f-l));return Math.abs(S)<.001&&(S=1),this.x=(x-m)/S,this.y=(u-g)/S,this.z=(f-l)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this.w=Ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this.w=Ut(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lf extends Hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new gn(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new jo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends lf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ic extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cf extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ii{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yr.copy(n.boundingBox)),Yr.applyMatrix4(e.matrixWorld),this.union(Yr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qs),jr.subVectors(this.max,Qs),xs.subVectors(e.a,Qs),vs.subVectors(e.b,Qs),_s.subVectors(e.c,Qs),Pi.subVectors(vs,xs),Di.subVectors(_s,vs),Xi.subVectors(xs,_s);let t=[0,-Pi.z,Pi.y,0,-Di.z,Di.y,0,-Xi.z,Xi.y,Pi.z,0,-Pi.x,Di.z,0,-Di.x,Xi.z,0,-Xi.x,-Pi.y,Pi.x,0,-Di.y,Di.x,0,-Xi.y,Xi.x,0];return!dl(t,xs,vs,_s,jr)||(t=[1,0,0,0,1,0,0,0,1],!dl(t,xs,vs,_s,jr))?!1:(Zr.crossVectors(Pi,Di),t=[Zr.x,Zr.y,Zr.z],dl(t,xs,vs,_s,jr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pi=[new X,new X,new X,new X,new X,new X,new X,new X],Yn=new X,Yr=new ii,xs=new X,vs=new X,_s=new X,Pi=new X,Di=new X,Xi=new X,Qs=new X,jr=new X,Zr=new X,qi=new X;function dl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qi.fromArray(i,r);const o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),h=e.dot(qi),c=t.dot(qi),l=n.dot(qi);if(Math.max(-Math.max(h,c,l),Math.min(h,c,l))>o)return!1}return!0}const Rd=new ii,er=new X,pl=new X;class Gi{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Rd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);const t=er.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(pl)),this.expandByPoint(er.copy(e.center).sub(pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const mi=new X,ml=new X,Jr=new X,Ii=new X,gl=new X,$r=new X,xl=new X;class zr{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ml.copy(e).add(t).multiplyScalar(.5),Jr.copy(t).sub(e).normalize(),Ii.copy(this.origin).sub(ml);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Jr),o=Ii.dot(this.direction),h=-Ii.dot(Jr),c=Ii.lengthSq(),l=Math.abs(1-a*a);let u,f,d,m;if(l>0)if(u=a*h-o,f=a*o-h,m=r*l,u>=0)if(f>=-m)if(f<=m){const g=1/l;u*=g,f*=g,d=u*(u+a*f+2*o)+f*(a*u+f+2*h)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*h)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*h)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-h),r),d=-u*u+f*(f+2*h)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-h),r),d=f*(f+2*h)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-h),r),d=-u*u+f*(f+2*h)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ml).addScaledVector(Jr,f),d}intersectSphere(e,t){mi.subVectors(e.center,this.origin);const n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,h;const c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),l>=0?(r=(e.min.y-f.y)*l,a=(e.max.y-f.y)*l):(r=(e.max.y-f.y)*l,a=(e.min.y-f.y)*l),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,h=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,h=(e.min.z-f.z)*u),n>h||o>s)||((o>n||n!==n)&&(n=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,s,r){gl.subVectors(t,e),$r.subVectors(n,e),xl.crossVectors(gl,$r);let a=this.direction.dot(xl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ii.subVectors(this.origin,e);const h=o*this.direction.dot($r.crossVectors(Ii,$r));if(h<0)return null;const c=o*this.direction.dot(gl.cross(Ii));if(c<0||h+c>a)return null;const l=-o*Ii.dot(xl);return l<0?null:this.at(l/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ft{constructor(e,t,n,s,r,a,o,h,c,l,u,f,d,m,g,x){Ft.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,c,l,u,f,d,m,g,x)}set(e,t,n,s,r,a,o,h,c,l,u,f,d,m,g,x){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=h,p[2]=c,p[6]=l,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ft().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ms.setFromMatrixColumn(e,0).length(),r=1/Ms.setFromMatrixColumn(e,1).length(),a=1/Ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(s),c=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*l,d=a*u,m=o*l,g=o*u;t[0]=h*l,t[4]=-h*u,t[8]=c,t[1]=d+m*c,t[5]=f-g*c,t[9]=-o*h,t[2]=g-f*c,t[6]=m+d*c,t[10]=a*h}else if(e.order==="YXZ"){const f=h*l,d=h*u,m=c*l,g=c*u;t[0]=f+g*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=d*o-m,t[6]=g+f*o,t[10]=a*h}else if(e.order==="ZXY"){const f=h*l,d=h*u,m=c*l,g=c*u;t[0]=f-g*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*l,t[9]=g-f*o,t[2]=-a*c,t[6]=o,t[10]=a*h}else if(e.order==="ZYX"){const f=a*l,d=a*u,m=o*l,g=o*u;t[0]=h*l,t[4]=m*c-d,t[8]=f*c+g,t[1]=h*u,t[5]=g*c+f,t[9]=d*c-m,t[2]=-c,t[6]=o*h,t[10]=a*h}else if(e.order==="YZX"){const f=a*h,d=a*c,m=o*h,g=o*c;t[0]=h*l,t[4]=g-f*u,t[8]=m*u+d,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=d*u+m,t[10]=f-g*u}else if(e.order==="XZY"){const f=a*h,d=a*c,m=o*h,g=o*c;t[0]=h*l,t[4]=-u,t[8]=c*l,t[1]=f*u+g,t[5]=a*l,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*l,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cd,e,Pd)}lookAt(e,t,n){const s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Li.crossVectors(n,Ln),Li.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Li.crossVectors(n,Ln)),Li.normalize(),Kr.crossVectors(Ln,Li),s[0]=Li.x,s[4]=Kr.x,s[8]=Ln.x,s[1]=Li.y,s[5]=Kr.y,s[9]=Ln.y,s[2]=Li.z,s[6]=Kr.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],h=n[8],c=n[12],l=n[1],u=n[5],f=n[9],d=n[13],m=n[2],g=n[6],x=n[10],p=n[14],S=n[3],E=n[7],y=n[11],U=n[15],C=s[0],B=s[4],I=s[8],b=s[12],w=s[1],H=s[5],Q=s[9],ne=s[13],le=s[2],ue=s[6],me=s[10],Ie=s[14],oe=s[3],Se=s[7],Le=s[11],Fe=s[15];return r[0]=a*C+o*w+h*le+c*oe,r[4]=a*B+o*H+h*ue+c*Se,r[8]=a*I+o*Q+h*me+c*Le,r[12]=a*b+o*ne+h*Ie+c*Fe,r[1]=l*C+u*w+f*le+d*oe,r[5]=l*B+u*H+f*ue+d*Se,r[9]=l*I+u*Q+f*me+d*Le,r[13]=l*b+u*ne+f*Ie+d*Fe,r[2]=m*C+g*w+x*le+p*oe,r[6]=m*B+g*H+x*ue+p*Se,r[10]=m*I+g*Q+x*me+p*Le,r[14]=m*b+g*ne+x*Ie+p*Fe,r[3]=S*C+E*w+y*le+U*oe,r[7]=S*B+E*H+y*ue+U*Se,r[11]=S*I+E*Q+y*me+U*Le,r[15]=S*b+E*ne+y*Ie+U*Fe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],h=e[9],c=e[13],l=e[2],u=e[6],f=e[10],d=e[14],m=e[3],g=e[7],x=e[11],p=e[15];return m*(+r*h*u-s*c*u-r*o*f+n*c*f+s*o*d-n*h*d)+g*(+t*h*d-t*c*f+r*a*f-s*a*d+s*c*l-r*h*l)+x*(+t*c*u-t*o*d-r*a*u+n*a*d+r*o*l-n*c*l)+p*(-s*o*l-t*h*u+t*o*f+s*a*u-n*a*f+n*h*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],c=e[7],l=e[8],u=e[9],f=e[10],d=e[11],m=e[12],g=e[13],x=e[14],p=e[15],S=u*x*c-g*f*c+g*h*d-o*x*d-u*h*p+o*f*p,E=m*f*c-l*x*c-m*h*d+a*x*d+l*h*p-a*f*p,y=l*g*c-m*u*c+m*o*d-a*g*d-l*o*p+a*u*p,U=m*u*h-l*g*h-m*o*f+a*g*f+l*o*x-a*u*x,C=t*S+n*E+s*y+r*U;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/C;return e[0]=S*B,e[1]=(g*f*r-u*x*r-g*s*d+n*x*d+u*s*p-n*f*p)*B,e[2]=(o*x*r-g*h*r+g*s*c-n*x*c-o*s*p+n*h*p)*B,e[3]=(u*h*r-o*f*r-u*s*c+n*f*c+o*s*d-n*h*d)*B,e[4]=E*B,e[5]=(l*x*r-m*f*r+m*s*d-t*x*d-l*s*p+t*f*p)*B,e[6]=(m*h*r-a*x*r-m*s*c+t*x*c+a*s*p-t*h*p)*B,e[7]=(a*f*r-l*h*r+l*s*c-t*f*c-a*s*d+t*h*d)*B,e[8]=y*B,e[9]=(m*u*r-l*g*r-m*n*d+t*g*d+l*n*p-t*u*p)*B,e[10]=(a*g*r-m*o*r+m*n*c-t*g*c-a*n*p+t*o*p)*B,e[11]=(l*o*r-a*u*r-l*n*c+t*u*c+a*n*d-t*o*d)*B,e[12]=U*B,e[13]=(l*g*s-m*u*s+m*n*f-t*g*f-l*n*x+t*u*x)*B,e[14]=(m*o*s-a*g*s-m*n*h+t*g*h+a*n*x-t*o*x)*B,e[15]=(a*u*s-l*o*s+l*n*h-t*u*h-a*n*f+t*o*f)*B,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,h=e.z,c=r*a,l=r*o;return this.set(c*a+n,c*o-s*h,c*h+s*o,0,c*o+s*h,l*o+n,l*h-s*a,0,c*h-s*o,l*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,h=t._w,c=r+r,l=a+a,u=o+o,f=r*c,d=r*l,m=r*u,g=a*l,x=a*u,p=o*u,S=h*c,E=h*l,y=h*u,U=n.x,C=n.y,B=n.z;return s[0]=(1-(g+p))*U,s[1]=(d+y)*U,s[2]=(m-E)*U,s[3]=0,s[4]=(d-y)*C,s[5]=(1-(f+p))*C,s[6]=(x+S)*C,s[7]=0,s[8]=(m+E)*B,s[9]=(x-S)*B,s[10]=(1-(f+g))*B,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ms.set(s[0],s[1],s[2]).length();const a=Ms.set(s[4],s[5],s[6]).length(),o=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],jn.copy(this);const c=1/r,l=1/a,u=1/o;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=l,jn.elements[5]*=l,jn.elements[6]*=l,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,t.setFromRotationMatrix(jn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ti,h=!1){const c=this.elements,l=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let m,g;if(h)m=r/(a-r),g=a*r/(a-r);else if(o===ti)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Er)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ti,h=!1){const c=this.elements,l=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let m,g;if(h)m=1/(a-r),g=a/(a-r);else if(o===ti)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===Er)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ms=new X,jn=new Ft,Cd=new X(0,0,0),Pd=new X(1,1,1),Li=new X,Kr=new X,Ln=new X,gu=new Ft,xu=new qs;class Xn{constructor(e=0,t=0,n=0,s=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],h=s[1],c=s[5],l=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xu.setFromEuler(this),this.setFromQuaternion(xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class Zo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Dd=0;const vu=new X,Ss=new qs,gi=new Ft,Qr=new X,tr=new X,Id=new X,Ld=new qs,_u=new X(1,0,0),Mu=new X(0,1,0),Su=new X(0,0,1),yu={type:"added"},Ud={type:"removed"},ys={type:"childadded",child:null},vl={type:"childremoved",child:null};class Jt extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Jt.DEFAULT_UP.clone();const e=new X,t=new Xn,n=new qs,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ft},normalMatrix:{value:new Pt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=Jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(_u,e)}rotateY(e){return this.rotateOnAxis(Mu,e)}rotateZ(e){return this.rotateOnAxis(Su,e)}translateOnAxis(e,t){return vu.copy(e).applyQuaternion(this.quaternion),this.position.add(vu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_u,e)}translateY(e){return this.translateOnAxis(Mu,e)}translateZ(e){return this.translateOnAxis(Su,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qr.copy(e):Qr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(tr,Qr,this.up):gi.lookAt(Qr,tr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(gi),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yu),ys.child=e,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ud),vl.child=e,this.dispatchEvent(vl),vl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yu),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,e,Id),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,Ld,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const h=o.shapes;if(Array.isArray(h))for(let c=0,l=h.length;c<l;c++){const u=h[c];r(e.shapes,u)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let h=0,c=this.material.length;h<c;h++)o.push(r(e.materials,this.material[h]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const h=this.animations[o];s.animations.push(r(e.animations,h))}}if(t){const o=a(e.geometries),h=a(e.materials),c=a(e.textures),l=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const h=[];for(const c in o){const l=o[c];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Jt.DEFAULT_UP=new X(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zn=new X,xi=new X,_l=new X,vi=new X,Es=new X,bs=new X,Eu=new X,Ml=new X,Sl=new X,yl=new X,El=new qt,bl=new qt,Tl=new qt;class Rn{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),xi.subVectors(n,t),_l.subVectors(e,t);const a=Zn.dot(Zn),o=Zn.dot(xi),h=Zn.dot(_l),c=xi.dot(xi),l=xi.dot(_l),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*h-o*l)*f,m=(a*l-o*h)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,s,r,a,o,h){return this.getBarycoord(e,t,n,s,vi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,vi.x),h.addScaledVector(a,vi.y),h.addScaledVector(o,vi.z),h)}static getInterpolatedAttribute(e,t,n,s,r,a){return El.setScalar(0),bl.setScalar(0),Tl.setScalar(0),El.fromBufferAttribute(e,t),bl.fromBufferAttribute(e,n),Tl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(El,r.x),a.addScaledVector(bl,r.y),a.addScaledVector(Tl,r.z),a}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),xi.subVectors(e,t),Zn.cross(xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Zn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Rn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Es.subVectors(s,n),bs.subVectors(r,n),Ml.subVectors(e,n);const h=Es.dot(Ml),c=bs.dot(Ml);if(h<=0&&c<=0)return t.copy(n);Sl.subVectors(e,s);const l=Es.dot(Sl),u=bs.dot(Sl);if(l>=0&&u<=l)return t.copy(s);const f=h*u-l*c;if(f<=0&&h>=0&&l<=0)return a=h/(h-l),t.copy(n).addScaledVector(Es,a);yl.subVectors(e,r);const d=Es.dot(yl),m=bs.dot(yl);if(m>=0&&d<=m)return t.copy(r);const g=d*c-h*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(bs,o);const x=l*m-d*u;if(x<=0&&u-l>=0&&d-m>=0)return Eu.subVectors(r,s),o=(u-l)/(u-l+(d-m)),t.copy(s).addScaledVector(Eu,o);const p=1/(x+g+f);return a=g*p,o=f*p,t.copy(n).addScaledVector(Es,a).addScaledVector(bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},ea={h:0,s:0,l:0};function wl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class pt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ot.workingColorSpace){if(e=Dc(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=wl(a,r,e+1/3),this.g=wl(a,r,e),this.b=wl(a,r,e-1/3)}return Ot.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){const n=uf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return Ot.workingToColorSpace(_n.copy(this),e),Math.round(Ut(_n.r*255,0,255))*65536+Math.round(Ut(_n.g*255,0,255))*256+Math.round(Ut(_n.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(_n.copy(this),t);const n=_n.r,s=_n.g,r=_n.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let h,c;const l=(o+a)/2;if(o===a)h=0,c=0;else{const u=a-o;switch(c=l<=.5?u/(a+o):u/(2-a-o),a){case n:h=(s-r)/u+(s<r?6:0);break;case s:h=(r-n)/u+2;break;case r:h=(n-s)/u+4;break}h/=6}return e.h=h,e.s=c,e.l=l,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Xt){Ot.workingToColorSpace(_n.copy(this),e);const t=_n.r,n=_n.g,s=_n.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(ea);const n=vr(Ui.h,ea.h,t),s=vr(Ui.s,ea.s,t),r=vr(Ui.l,ea.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new pt;pt.NAMES=uf;let Nd=0;class si extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=ss,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=ka,this.blendEquation=kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Va&&(n.blendSrc=this.blendSrc),this.blendDst!==ka&&(n.blendDst=this.blendDst),this.blendEquation!==kn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const h=r[o];delete h.metadata,a.push(h)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class pn extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const tn=new X,ta=new Ne;let zd=0;class xn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ro,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ta.fromBufferAttribute(this,t),ta.applyMatrix3(e),this.setXY(t,ta.x,ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array),r=Wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ro&&(e.usage=this.usage),e}}class Lc extends xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Uc extends xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class wt extends xn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Fd=0;const Vn=new Ft,Al=new Jt,Ts=new X,Un=new ii,nr=new ii,fn=new X;class Vt extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rf(e)?Uc:Lc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return Al.lookAt(e),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(Un.min,nr.min),Un.expandByPoint(fn),fn.addVectors(Un.max,nr.max),Un.expandByPoint(fn)):(Un.expandByPoint(nr.min),Un.expandByPoint(nr.max))}Un.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],h=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)fn.fromBufferAttribute(o,c),h&&(Ts.fromBufferAttribute(e,c),fn.add(Ts)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],h=[];for(let I=0;I<n.count;I++)o[I]=new X,h[I]=new X;const c=new X,l=new X,u=new X,f=new Ne,d=new Ne,m=new Ne,g=new X,x=new X;function p(I,b,w){c.fromBufferAttribute(n,I),l.fromBufferAttribute(n,b),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,w),l.sub(c),u.sub(c),d.sub(f),m.sub(f);const H=1/(d.x*m.y-m.x*d.y);isFinite(H)&&(g.copy(l).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(H),x.copy(u).multiplyScalar(d.x).addScaledVector(l,-m.x).multiplyScalar(H),o[I].add(g),o[b].add(g),o[w].add(g),h[I].add(x),h[b].add(x),h[w].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,b=S.length;I<b;++I){const w=S[I],H=w.start,Q=w.count;for(let ne=H,le=H+Q;ne<le;ne+=3)p(e.getX(ne+0),e.getX(ne+1),e.getX(ne+2))}const E=new X,y=new X,U=new X,C=new X;function B(I){U.fromBufferAttribute(s,I),C.copy(U);const b=o[I];E.copy(b),E.sub(U.multiplyScalar(U.dot(b))).normalize(),y.crossVectors(C,b);const H=y.dot(h[I])<0?-1:1;a.setXYZW(I,E.x,E.y,E.z,H)}for(let I=0,b=S.length;I<b;++I){const w=S[I],H=w.start,Q=w.count;for(let ne=H,le=H+Q;ne<le;ne+=3)B(e.getX(ne+0)),B(e.getX(ne+1)),B(e.getX(ne+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new X,r=new X,a=new X,o=new X,h=new X,c=new X,l=new X,u=new X;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),g=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,x),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),o.fromBufferAttribute(n,m),h.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),o.add(l),h.add(l),c.add(l),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,h.x,h.y,h.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(o,h){const c=o.array,l=o.itemSize,u=o.normalized,f=new c.constructor(h.length*l);let d=0,m=0;for(let g=0,x=h.length;g<x;g++){o.isInterleavedBufferAttribute?d=h[g]*o.data.stride+o.offset:d=h[g]*l;for(let p=0;p<l;p++)f[m++]=c[d++]}return new xn(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Vt,n=this.index.array,s=this.attributes;for(const o in s){const h=s[o],c=e(h,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const h=[],c=r[o];for(let l=0,u=c.length;l<u;l++){const f=c[l],d=e(f,n);h.push(d)}t.morphAttributes[o]=h}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,h=a.length;o<h;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const c=n[h];e.data.attributes[h]=c.toJSON(e.data)}const s={};let r=!1;for(const h in this.morphAttributes){const c=this.morphAttributes[h],l=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];l.push(d.toJSON(e.data))}l.length>0&&(s[h]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const l=s[c];this.setAttribute(c,l.clone(t))}const r=e.morphAttributes;for(const c in r){const l=[],u=r[c];for(let f=0,d=u.length;f<d;f++)l.push(u[f].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,l=a.length;c<l;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bu=new Ft,Yi=new zr,na=new Gi,Tu=new X,ia=new X,sa=new X,ra=new X,Rl=new X,aa=new X,wu=new X,oa=new X;class Ge extends Jt{constructor(e=new Vt,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){aa.set(0,0,0);for(let h=0,c=r.length;h<c;h++){const l=o[h],u=r[h];l!==0&&(Rl.fromBufferAttribute(u,e),a?aa.addScaledVector(Rl,l):aa.addScaledVector(Rl.sub(t),l))}t.add(aa)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(r),Yi.copy(e.ray).recast(e.near),!(na.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(na,Tu)===null||Yi.origin.distanceToSquared(Tu)>(e.far-e.near)**2))&&(bu.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(bu),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,c=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){const x=f[m],p=a[x.materialIndex],S=Math.max(x.start,d.start),E=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let y=S,U=E;y<U;y+=3){const C=o.getX(y),B=o.getX(y+1),I=o.getX(y+2);s=la(this,p,e,n,c,l,u,C,B,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){const S=o.getX(x),E=o.getX(x+1),y=o.getX(x+2);s=la(this,a,e,n,c,l,u,S,E,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){const x=f[m],p=a[x.materialIndex],S=Math.max(x.start,d.start),E=Math.min(h.count,Math.min(x.start+x.count,d.start+d.count));for(let y=S,U=E;y<U;y+=3){const C=y,B=y+1,I=y+2;s=la(this,p,e,n,c,l,u,C,B,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),g=Math.min(h.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){const S=x,E=x+1,y=x+2;s=la(this,a,e,n,c,l,u,S,E,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}}function Od(i,e,t,n,s,r,a,o){let h;if(e.side===mn?h=n.intersectTriangle(a,r,s,!0,o):h=n.intersectTriangle(s,r,a,e.side===fi,o),h===null)return null;oa.copy(o),oa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(oa);return c<t.near||c>t.far?null:{distance:c,point:oa.clone(),object:i}}function la(i,e,t,n,s,r,a,o,h,c){i.getVertexPosition(o,ia),i.getVertexPosition(h,sa),i.getVertexPosition(c,ra);const l=Od(i,e,t,n,ia,sa,ra,wu);if(l){const u=new X;Rn.getBarycoord(wu,ia,sa,ra,u),s&&(l.uv=Rn.getInterpolatedAttribute(s,o,h,c,u,new Ne)),r&&(l.uv1=Rn.getInterpolatedAttribute(r,o,h,c,u,new Ne)),a&&(l.normal=Rn.getInterpolatedAttribute(a,o,h,c,u,new X),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const f={a:o,b:h,c,normal:new X,materialIndex:0};Rn.getNormal(ia,sa,ra,f.normal),l.face=f,l.barycoord=u}return l}class ri extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const h=[],c=[],l=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(l,3)),this.setAttribute("uv",new wt(u,2));function m(g,x,p,S,E,y,U,C,B,I,b){const w=y/B,H=U/I,Q=y/2,ne=U/2,le=C/2,ue=B+1,me=I+1;let Ie=0,oe=0;const Se=new X;for(let Le=0;Le<me;Le++){const Fe=Le*H-ne;for(let Me=0;Me<ue;Me++){const Pe=Me*w-Q;Se[g]=Pe*S,Se[x]=Fe*E,Se[p]=le,c.push(Se.x,Se.y,Se.z),Se[g]=0,Se[x]=0,Se[p]=C>0?1:-1,l.push(Se.x,Se.y,Se.z),u.push(Me/B),u.push(1-Le/I),Ie+=1}}for(let Le=0;Le<I;Le++)for(let Fe=0;Fe<B;Fe++){const Me=f+Fe+ue*Le,Pe=f+Fe+ue*(Le+1),nt=f+(Fe+1)+ue*(Le+1),Ye=f+(Fe+1)+ue*Le;h.push(Me,Pe,Ye),h.push(Pe,nt,Ye),oe+=6}o.addGroup(d,oe,b),d+=oe,f+=Ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ri(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Gs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function En(i){const e={};for(let t=0;t<i.length;t++){const n=Gs(i[t]);for(const s in n)e[s]=n[s]}return e}function Bd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}const ei={clone:Gs,merge:En};var Vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class en extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vd,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=Bd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Nc extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ni=new X,Au=new Ne,Ru=new Ne;class Fn extends Nc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return br*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,Au,Ru),t.subVectors(Ru,Au)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const h=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/h,t-=a.offsetY*n/c,s*=a.width/h,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ws=-90,As=1;class ff extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Fn(ws,As,e,t);s.layers=this.layers,this.add(s);const r=new Fn(ws,As,e,t);r.layers=this.layers,this.add(r);const a=new Fn(ws,As,e,t);a.layers=this.layers,this.add(a);const o=new Fn(ws,As,e,t);o.layers=this.layers,this.add(o);const h=new Fn(ws,As,e,t);h.layers=this.layers,this.add(h);const c=new Fn(ws,As,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,h]=t;for(const c of t)this.remove(c);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,h,c,l]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,l),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class zc extends gn{constructor(e=[],t=os,n,s,r,a,o,h,c,l){super(e,t,n,s,r,a,o,h,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class df extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ri(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:dn});r.uniforms.tEquirect.value=t;const a=new Ge(s,r),o=t.minFilter;return t.minFilter===Ei&&(t.minFilter=On),new ff(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class At extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hd={type:"move"};class za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const g of e.hand.values()){const x=t.getJointPose(g,n),p=this._getHandJoint(c,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=l.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hd)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new At;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Jo{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(e),this.density=t}clone(){return new Jo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Fc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new pt(e),this.near=t,this.far=n}clone(){return new Fc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class pf extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class mf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ro,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const yn=new X;class Ar{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array),r=Wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new xn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ar(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class gf extends si{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Rs;const ir=new X,Cs=new X,Ps=new X,Ds=new Ne,sr=new Ne,xf=new Ft,ca=new X,rr=new X,ua=new X,Cu=new Ne,Cl=new Ne,Pu=new Ne;class Gd extends Jt{constructor(e=new gf){if(super(),this.isSprite=!0,this.type="Sprite",Rs===void 0){Rs=new Vt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mf(t,5);Rs.setIndex([0,1,2,0,2,3]),Rs.setAttribute("position",new Ar(n,3,0,!1)),Rs.setAttribute("uv",new Ar(n,2,3,!1))}this.geometry=Rs,this.material=e,this.center=new Ne(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cs.setFromMatrixScale(this.matrixWorld),xf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cs.multiplyScalar(-Ps.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;ha(ca.set(-.5,-.5,0),Ps,a,Cs,s,r),ha(rr.set(.5,-.5,0),Ps,a,Cs,s,r),ha(ua.set(.5,.5,0),Ps,a,Cs,s,r),Cu.set(0,0),Cl.set(1,0),Pu.set(1,1);let o=e.ray.intersectTriangle(ca,rr,ua,!1,ir);if(o===null&&(ha(rr.set(-.5,.5,0),Ps,a,Cs,s,r),Cl.set(0,1),o=e.ray.intersectTriangle(ca,ua,rr,!1,ir),o===null))return;const h=e.ray.origin.distanceTo(ir);h<e.near||h>e.far||t.push({distance:h,point:ir.clone(),uv:Rn.getInterpolation(ir,ca,rr,ua,Cu,Cl,Pu,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ha(i,e,t,n,s,r){Ds.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(sr.x=r*Ds.x-s*Ds.y,sr.y=s*Ds.x+r*Ds.y):sr.copy(Ds),i.copy(e),i.x+=sr.x,i.y+=sr.y,i.applyMatrix4(xf)}class Ys extends gn{constructor(e=null,t=1,n=1,s,r,a,o,h,c=Sn,l=Sn,u,f){super(null,a,o,h,c,l,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ic extends xn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Is=new Ft,Du=new Ft,fa=[],Iu=new ii,Wd=new Ft,ar=new Ge,or=new Gi;class Jn extends Ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ic(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),Iu.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(Iu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),or.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(or)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(n),e.ray.intersectsSphere(or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),Du.multiplyMatrices(n,Is),ar.matrixWorld=Du,ar.raycast(e,fa);for(let a=0,o=fa.length;a<o;a++){const h=fa[a];h.instanceId=r,h.object=this,t.push(h)}fa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ys(new Float32Array(s*this.count),s,this.count,Wo,Hn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,h=s*e;r[h]=o,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Pl=new X,Xd=new X,qd=new Pt;class Fi{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Pl.subVectors(n,t).cross(Xd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Pl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||qd.getNormalMatrix(e),s=this.coplanarPoint(Pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ji=new Gi,Yd=new Ne(.5,.5),da=new X;class $o{constructor(e=new Fi,t=new Fi,n=new Fi,s=new Fi,r=new Fi,a=new Fi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],h=r[2],c=r[3],l=r[4],u=r[5],f=r[6],d=r[7],m=r[8],g=r[9],x=r[10],p=r[11],S=r[12],E=r[13],y=r[14],U=r[15];if(s[0].setComponents(c-a,d-l,p-m,U-S).normalize(),s[1].setComponents(c+a,d+l,p+m,U+S).normalize(),s[2].setComponents(c+o,d+u,p+g,U+E).normalize(),s[3].setComponents(c-o,d-u,p-g,U-E).normalize(),n)s[4].setComponents(h,f,x,y).normalize(),s[5].setComponents(c-h,d-f,p-x,U-y).normalize();else if(s[4].setComponents(c-h,d-f,p-x,U-y).normalize(),t===ti)s[5].setComponents(c+h,d+f,p+x,U+y).normalize();else if(t===Er)s[5].setComponents(h,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){ji.center.set(0,0,0);const t=Yd.distanceTo(e.center);return ji.radius=.7071067811865476+t,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(da.x=s.normal.x>0?e.max.x:e.min.x,da.y=s.normal.y>0?e.max.y:e.min.y,da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Fr extends si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Po=new X,Do=new X,Lu=new Ft,lr=new zr,pa=new Gi,Dl=new X,Uu=new X;class vf extends Jt{constructor(e=new Vt,t=new Fr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Po.fromBufferAttribute(t,s-1),Do.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Po.distanceTo(Do);e.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,e.ray.intersectsSphere(pa)===!1)return;Lu.copy(s).invert(),lr.copy(e.ray).applyMatrix4(Lu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,c=this.isLineSegments?2:1,l=n.index,f=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let g=d,x=m-1;g<x;g+=c){const p=l.getX(g),S=l.getX(g+1),E=ma(this,e,lr,h,p,S,g);E&&t.push(E)}if(this.isLineLoop){const g=l.getX(m-1),x=l.getX(d),p=ma(this,e,lr,h,g,x,m-1);p&&t.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let g=d,x=m-1;g<x;g+=c){const p=ma(this,e,lr,h,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=ma(this,e,lr,h,m-1,d,m-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ma(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Po.fromBufferAttribute(o,s),Do.fromBufferAttribute(o,r),t.distanceSqToSegment(Po,Do,Dl,Uu)>n)return;Dl.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Dl);if(!(c<e.near||c>e.far))return{distance:c,point:Uu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Nu=new X,zu=new X;class Ko extends vf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Nu.fromBufferAttribute(t,s),zu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Nu.distanceTo(zu);e.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Oc extends si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Fu=new Ft,sc=new zr,ga=new Gi,xa=new X;class _f extends Jt{constructor(e=new Vt,t=new Oc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,e.ray.intersectsSphere(ga)===!1)return;Fu.copy(s).invert(),sc.copy(e.ray).applyMatrix4(Fu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,g=d;m<g;m++){const x=c.getX(m);xa.fromBufferAttribute(u,x),Ou(xa,x,h,s,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,g=d;m<g;m++)xa.fromBufferAttribute(u,m),Ou(xa,m,h,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ou(i,e,t,n,s,r,a){const o=sc.distanceSqToPoint(i);if(o<t){const h=new X;sc.closestPointToPoint(i,h),h.applyMatrix4(n);const c=s.ray.origin.distanceTo(h);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Mn extends gn{constructor(e,t,n,s,r,a,o,h,c){super(e,t,n,s,r,a,o,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qo extends gn{constructor(e,t,n=Vi,s,r,a,o=Sn,h=Sn,c,l=Hs,u=1){if(l!==Hs&&l!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,s,r,a,o,h,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Bc extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Vc extends Vt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],h=[],c=[],l=t/2,u=Math.PI/2*e,f=t,d=2*u+f,m=n*2+r,g=s+1,x=new X,p=new X;for(let S=0;S<=m;S++){let E=0,y=0,U=0,C=0;if(S<=n){const b=S/n,w=b*Math.PI/2;y=-l-e*Math.cos(w),U=e*Math.sin(w),C=-e*Math.cos(w),E=b*u}else if(S<=n+r){const b=(S-n)/r;y=-l+b*t,U=e,C=0,E=u+b*f}else{const b=(S-n-r)/n,w=b*Math.PI/2;y=l+e*Math.sin(w),U=e*Math.cos(w),C=e*Math.sin(w),E=u+f+b*u}const B=Math.max(0,Math.min(1,E/d));let I=0;S===0?I=.5/s:S===m&&(I=-.5/s);for(let b=0;b<=s;b++){const w=b/s,H=w*Math.PI*2,Q=Math.sin(H),ne=Math.cos(H);p.x=-U*ne,p.y=y,p.z=U*Q,o.push(p.x,p.y,p.z),x.set(-U*ne,C,U*Q),x.normalize(),h.push(x.x,x.y,x.z),c.push(w+I,B)}if(S>0){const b=(S-1)*g;for(let w=0;w<s;w++){const H=b+w,Q=b+w+1,ne=S*g+w,le=S*g+w+1;a.push(H,Q,ne),a.push(Q,le,ne)}}}this.setIndex(a),this.setAttribute("position",new wt(o,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Bs extends Vt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],h=[],c=new X,l=new Ne;a.push(0,0,0),o.push(0,0,1),h.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[f]/e+1)/2,l.y=(a[f+1]/e+1)/2,h.push(l.x,l.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(o,3)),this.setAttribute("uv",new wt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class nn extends Vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:h};const c=this;s=Math.floor(s),r=Math.floor(r);const l=[],u=[],f=[],d=[];let m=0;const g=[],x=n/2;let p=0;S(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(l),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(d,2));function S(){const y=new X,U=new X;let C=0;const B=(t-e)/n;for(let I=0;I<=r;I++){const b=[],w=I/r,H=w*(t-e)+e;for(let Q=0;Q<=s;Q++){const ne=Q/s,le=ne*h+o,ue=Math.sin(le),me=Math.cos(le);U.x=H*ue,U.y=-w*n+x,U.z=H*me,u.push(U.x,U.y,U.z),y.set(ue,B,me).normalize(),f.push(y.x,y.y,y.z),d.push(ne,1-w),b.push(m++)}g.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){const w=g[b][I],H=g[b+1][I],Q=g[b+1][I+1],ne=g[b][I+1];(e>0||b!==0)&&(l.push(w,H,ne),C+=3),(t>0||b!==r-1)&&(l.push(H,Q,ne),C+=3)}c.addGroup(p,C,0),p+=C}function E(y){const U=m,C=new Ne,B=new X;let I=0;const b=y===!0?e:t,w=y===!0?1:-1;for(let Q=1;Q<=s;Q++)u.push(0,x*w,0),f.push(0,w,0),d.push(.5,.5),m++;const H=m;for(let Q=0;Q<=s;Q++){const le=Q/s*h+o,ue=Math.cos(le),me=Math.sin(le);B.x=b*me,B.y=x*w,B.z=b*ue,u.push(B.x,B.y,B.z),f.push(0,w,0),C.x=ue*.5+.5,C.y=me*.5*w+.5,d.push(C.x,C.y),m++}for(let Q=0;Q<s;Q++){const ne=U+Q,le=H+Q;y===!0?l.push(le,le+1,ne):l.push(le+1,le,ne),I+=3}c.addGroup(p,I,y===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ns extends nn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ns(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Or extends Vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),l(),this.setAttribute("position",new wt(r,3)),this.setAttribute("normal",new wt(r.slice(),3)),this.setAttribute("uv",new wt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const E=new X,y=new X,U=new X;for(let C=0;C<t.length;C+=3)d(t[C+0],E),d(t[C+1],y),d(t[C+2],U),h(E,y,U,S)}function h(S,E,y,U){const C=U+1,B=[];for(let I=0;I<=C;I++){B[I]=[];const b=S.clone().lerp(y,I/C),w=E.clone().lerp(y,I/C),H=C-I;for(let Q=0;Q<=H;Q++)Q===0&&I===C?B[I][Q]=b:B[I][Q]=b.clone().lerp(w,Q/H)}for(let I=0;I<C;I++)for(let b=0;b<2*(C-I)-1;b++){const w=Math.floor(b/2);b%2===0?(f(B[I][w+1]),f(B[I+1][w]),f(B[I][w])):(f(B[I][w+1]),f(B[I+1][w+1]),f(B[I+1][w]))}}function c(S){const E=new X;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(S),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function l(){const S=new X;for(let E=0;E<r.length;E+=3){S.x=r[E+0],S.y=r[E+1],S.z=r[E+2];const y=x(S)/2/Math.PI+.5,U=p(S)/Math.PI+.5;a.push(y,1-U)}m(),u()}function u(){for(let S=0;S<a.length;S+=6){const E=a[S+0],y=a[S+2],U=a[S+4],C=Math.max(E,y,U),B=Math.min(E,y,U);C>.9&&B<.1&&(E<.2&&(a[S+0]+=1),y<.2&&(a[S+2]+=1),U<.2&&(a[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,E){const y=S*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function m(){const S=new X,E=new X,y=new X,U=new X,C=new Ne,B=new Ne,I=new Ne;for(let b=0,w=0;b<r.length;b+=9,w+=6){S.set(r[b+0],r[b+1],r[b+2]),E.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),C.set(a[w+0],a[w+1]),B.set(a[w+2],a[w+3]),I.set(a[w+4],a[w+5]),U.copy(S).add(E).add(y).divideScalar(3);const H=x(U);g(C,w+0,S,H),g(B,w+2,E,H),g(I,w+4,y,H)}}function g(S,E,y,U){U<0&&S.x===1&&(a[E]=S.x-1),y.x===0&&y.z===0&&(a[E]=U/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Or(e.vertices,e.indices,e.radius,e.details)}}const va=new X,_a=new X,Il=new X,Ma=new Rn;class jd extends Vt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(Fs*t),a=e.getIndex(),o=e.getAttribute("position"),h=a?a.count:o.count,c=[0,0,0],l=["a","b","c"],u=new Array(3),f={},d=[];for(let m=0;m<h;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);const{a:g,b:x,c:p}=Ma;if(g.fromBufferAttribute(o,c[0]),x.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Ma.getNormal(Il),u[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let S=0;S<3;S++){const E=(S+1)%3,y=u[S],U=u[E],C=Ma[l[S]],B=Ma[l[E]],I=`${y}_${U}`,b=`${U}_${y}`;b in f&&f[b]?(Il.dot(f[b].normal)<=r&&(d.push(C.x,C.y,C.z),d.push(B.x,B.y,B.z)),f[b]=null):I in f||(f[I]={index0:c[S],index1:c[E],normal:Il.clone()})}}for(const m in f)if(f[m]){const{index0:g,index1:x}=f[m];va.fromBufferAttribute(o,g),_a.fromBufferAttribute(o,x),d.push(va.x,va.y,va.z),d.push(_a.x,_a.y,_a.z)}this.setAttribute("position",new wt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,h=r-1,c;for(;o<=h;)if(s=Math.floor(o+(h-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);const l=n[s],f=n[s+1]-l,d=(a-l)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),h=t||(a.isVector2?new Ne:new X);return h.copy(o).sub(a).normalize(),h}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new X,s=[],r=[],a=[],o=new X,h=new Ft;for(let d=0;d<=e;d++){const m=d/e;s[d]=this.getTangentAt(m,new X)}r[0]=new X,a[0]=new X;let c=Number.MAX_VALUE;const l=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Ut(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ut(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(h.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class el extends ai{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=h}getPoint(e,t=new Ne){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let h=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=h-this.aX,d=c-this.aY;h=f*l-d*u+this.aX,c=f*u+d*l+this.aY}return n.set(h,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Mf extends el{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function kc(){let i=0,e=0,t=0,n=0;function s(r,a,o,h){i=r,e=o,t=-3*r+3*a-2*o-h,n=2*r-2*a+o+h}return{initCatmullRom:function(r,a,o,h,c){s(a,o,c*(o-r),c*(h-a))},initNonuniformCatmullRom:function(r,a,o,h,c,l,u){let f=(a-r)/c-(o-r)/(c+l)+(o-a)/l,d=(o-a)/l-(h-a)/(l+u)+(h-o)/u;f*=l,d*=l,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Sa=new X,Ll=new kc,Ul=new kc,Nl=new kc;class Sf extends ai{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new X){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),h=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:h===0&&o===r-1&&(o=r-2,h=1);let c,l;this.closed||o>0?c=s[(o-1)%r]:(Sa.subVectors(s[0],s[1]).add(s[0]),c=Sa);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?l=s[(o+2)%r]:(Sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Sa),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(l),d);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),Ll.initNonuniformCatmullRom(c.x,u.x,f.x,l.x,m,g,x),Ul.initNonuniformCatmullRom(c.y,u.y,f.y,l.y,m,g,x),Nl.initNonuniformCatmullRom(c.z,u.z,f.z,l.z,m,g,x)}else this.curveType==="catmullrom"&&(Ll.initCatmullRom(c.x,u.x,f.x,l.x,this.tension),Ul.initCatmullRom(c.y,u.y,f.y,l.y,this.tension),Nl.initCatmullRom(c.z,u.z,f.z,l.z,this.tension));return n.set(Ll.calc(h),Ul.calc(h),Nl.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new X().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Bu(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,h=i*o;return(2*t-2*n+r+a)*h+(-3*t+3*n-2*r-a)*o+r*i+t}function Zd(i,e){const t=1-i;return t*t*e}function Jd(i,e){return 2*(1-i)*i*e}function $d(i,e){return i*i*e}function _r(i,e,t,n){return Zd(i,e)+Jd(i,t)+$d(i,n)}function Kd(i,e){const t=1-i;return t*t*t*e}function Qd(i,e){const t=1-i;return 3*t*t*i*e}function ep(i,e){return 3*(1-i)*i*i*e}function tp(i,e){return i*i*i*e}function Mr(i,e,t,n,s){return Kd(i,e)+Qd(i,t)+ep(i,n)+tp(i,s)}class Hc extends ai{constructor(e=new Ne,t=new Ne,n=new Ne,s=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ne){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Mr(e,s.x,r.x,a.x,o.x),Mr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yf extends ai{constructor(e=new X,t=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new X){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Mr(e,s.x,r.x,a.x,o.x),Mr(e,s.y,r.y,a.y,o.y),Mr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Gc extends ai{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ef extends ai{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wc extends ai{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(_r(e,s.x,r.x,a.x),_r(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xc extends ai{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(_r(e,s.x,r.x,a.x),_r(e,s.y,r.y,a.y),_r(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qc extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,h=s[a===0?a:a-1],c=s[a],l=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Bu(o,h.x,c.x,l.x,u.x),Bu(o,h.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ne().fromArray(s))}return this}}var Io=Object.freeze({__proto__:null,ArcCurve:Mf,CatmullRomCurve3:Sf,CubicBezierCurve:Hc,CubicBezierCurve3:yf,EllipseCurve:el,LineCurve:Gc,LineCurve3:Ef,QuadraticBezierCurve:Wc,QuadraticBezierCurve3:Xc,SplineCurve:qc});class bf extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Io[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],h=o.getLength(),c=h===0?0:1-a/h;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,h=a.getPoints(o);for(let c=0;c<h.length;c++){const l=h[c];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Io[s.type]().fromJSON(s))}return this}}class Lo extends bf{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Gc(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Wc(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Hc(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s),new Ne(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new qc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+o,t+h,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,h){const c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,s,r,a,o,h),this}absellipse(e,t,n,s,r,a,o,h){const c=new el(e,t,n,s,r,a,o,h);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Bi extends Lo{constructor(e){super(e),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Lo().fromJSON(s))}return this}}function np(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Tf(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,h,c;if(n&&(r=op(i,e,r,t)),i.length>80*t){o=1/0,h=1/0;let l=-1/0,u=-1/0;for(let f=t;f<s;f+=t){const d=i[f],m=i[f+1];d<o&&(o=d),m<h&&(h=m),d>l&&(l=d),m>u&&(u=m)}c=Math.max(l-o,u-h),c=c!==0?32767/c:0}return Rr(r,a,t,o,h,c,0),a}function Tf(i,e,t,n,s){let r;if(s===vp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Vu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Vu(a/n|0,i[a],i[a+1],r);return r&&Ws(r,r.next)&&(Pr(r),r=r.next),r}function hs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ws(t,t.next)||$t(t.prev,t,t.next)===0)){if(Pr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Rr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&fp(i,n,s,r);let o=i;for(;i.prev!==i.next;){const h=i.prev,c=i.next;if(r?sp(i,n,s,r):ip(i)){e.push(h.i,i.i,c.i),Pr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=rp(hs(i),e),Rr(i,e,t,n,s,r,2)):a===2&&ap(i,e,t,n,s,r):Rr(hs(i),e,t,n,s,r,1);break}}}function ip(i){const e=i.prev,t=i,n=i.next;if($t(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,h=t.y,c=n.y,l=Math.min(s,r,a),u=Math.min(o,h,c),f=Math.max(s,r,a),d=Math.max(o,h,c);let m=n.next;for(;m!==e;){if(m.x>=l&&m.x<=f&&m.y>=u&&m.y<=d&&fr(s,o,r,h,a,c,m.x,m.y)&&$t(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function sp(i,e,t,n){const s=i.prev,r=i,a=i.next;if($t(s,r,a)>=0)return!1;const o=s.x,h=r.x,c=a.x,l=s.y,u=r.y,f=a.y,d=Math.min(o,h,c),m=Math.min(l,u,f),g=Math.max(o,h,c),x=Math.max(l,u,f),p=rc(d,m,e,t,n),S=rc(g,x,e,t,n);let E=i.prevZ,y=i.nextZ;for(;E&&E.z>=p&&y&&y.z<=S;){if(E.x>=d&&E.x<=g&&E.y>=m&&E.y<=x&&E!==s&&E!==a&&fr(o,l,h,u,c,f,E.x,E.y)&&$t(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==a&&fr(o,l,h,u,c,f,y.x,y.y)&&$t(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=p;){if(E.x>=d&&E.x<=g&&E.y>=m&&E.y<=x&&E!==s&&E!==a&&fr(o,l,h,u,c,f,E.x,E.y)&&$t(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==a&&fr(o,l,h,u,c,f,y.x,y.y)&&$t(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function rp(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Ws(n,s)&&Af(n,t,t.next,s)&&Cr(n,s)&&Cr(s,n)&&(e.push(n.i,t.i,s.i),Pr(t),Pr(t.next),t=i=s),t=t.next}while(t!==i);return hs(t)}function ap(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&mp(a,o)){let h=Rf(a,o);a=hs(a,a.next),h=hs(h,h.next),Rr(a,e,t,n,s,r,0),Rr(h,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function op(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,h=r<a-1?e[r+1]*n:i.length,c=Tf(i,o,h,n,!1);c===c.next&&(c.steiner=!0),s.push(pp(c))}s.sort(lp);for(let r=0;r<s.length;r++)t=cp(s[r],t);return t}function lp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function cp(i,e){const t=up(i,e);if(!t)return e;const n=Rf(t,i);return hs(n,n.next),hs(t,t.next)}function up(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Ws(i,t))return t;do{if(Ws(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,h=a.x,c=a.y;let l=1/0;t=a;do{if(n>=t.x&&t.x>=h&&n!==t.x&&wf(s<c?n:r,s,h,c,s<c?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);Cr(t,i)&&(u<l||u===l&&(t.x>a.x||t.x===a.x&&hp(a,t)))&&(a=t,l=u)}t=t.next}while(t!==o);return a}function hp(i,e){return $t(i.prev,i,e.prev)<0&&$t(e.next,i,i.next)<0}function fp(i,e,t,n){let s=i;do s.z===0&&(s.z=rc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dp(s)}function dp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let h=t;for(;o>0||h>0&&a;)o!==0&&(h===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function rc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function pp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function wf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function fr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&wf(i,e,t,n,s,r,a,o)}function mp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!gp(i,e)&&(Cr(i,e)&&Cr(e,i)&&xp(i,e)&&($t(i.prev,i,e.prev)||$t(i,e.prev,e))||Ws(i,e)&&$t(i.prev,i,i.next)>0&&$t(e.prev,e,e.next)>0)}function $t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ws(i,e){return i.x===e.x&&i.y===e.y}function Af(i,e,t,n){const s=Ea($t(i,e,t)),r=Ea($t(i,e,n)),a=Ea($t(t,n,i)),o=Ea($t(t,n,e));return!!(s!==r&&a!==o||s===0&&ya(i,t,e)||r===0&&ya(i,n,e)||a===0&&ya(t,i,n)||o===0&&ya(t,e,n))}function ya(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ea(i){return i>0?1:i<0?-1:0}function gp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Af(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Cr(i,e){return $t(i.prev,i,i.next)<0?$t(i,e,i.next)>=0&&$t(i,i.prev,e)>=0:$t(i,e,i.prev)<0||$t(i,i.next,e)<0}function xp(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Rf(i,e){const t=ac(i.i,i.x,i.y),n=ac(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Vu(i,e,t,n){const s=ac(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Pr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ac(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class _p{static triangulate(e,t,n=2){return np(e,t,n)}}class is{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return is.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];ku(e),Hu(n,e);let a=e.length;t.forEach(ku);for(let h=0;h<t.length;h++)s.push(a),a+=t[h].length,Hu(n,t[h]);const o=_p.triangulate(n,s);for(let h=0;h<o.length;h+=3)r.push(o.slice(h,h+3));return r}}function ku(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Hu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class bi extends Vt{constructor(e=new Bi([new Ne(.5,.5),new Ne(-.5,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,h=e.length;o<h;o++){const c=e[o];a(c)}this.setAttribute("position",new wt(s,3)),this.setAttribute("uv",new wt(r,2)),this.computeVertexNormals();function a(o){const h=[],c=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Mp;let E,y=!1,U,C,B,I;p&&(E=p.getSpacedPoints(l),y=!0,f=!1,U=p.computeFrenetFrames(l,!1),C=new X,B=new X,I=new X),f||(x=0,d=0,m=0,g=0);const b=o.extractPoints(c);let w=b.shape;const H=b.holes;if(!is.isClockWise(w)){w=w.reverse();for(let Ae=0,ve=H.length;Ae<ve;Ae++){const _e=H[Ae];is.isClockWise(_e)&&(H[Ae]=_e.reverse())}}function ne(Ae){const _e=10000000000000001e-36;let Ee=Ae[0];for(let Te=1;Te<=Ae.length;Te++){const Ue=Te%Ae.length,ze=Ae[Ue],vt=ze.x-Ee.x,gt=ze.y-Ee.y,P=vt*vt+gt*gt,T=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(Ee.x),Math.abs(Ee.y)),ie=_e*T*T;if(P<=ie){Ae.splice(Ue,1),Te--;continue}Ee=ze}}ne(w),H.forEach(ne);const le=H.length,ue=w;for(let Ae=0;Ae<le;Ae++){const ve=H[Ae];w=w.concat(ve)}function me(Ae,ve,_e){return ve||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ae.clone().addScaledVector(ve,_e)}const Ie=w.length;function oe(Ae,ve,_e){let Ee,Te,Ue;const ze=Ae.x-ve.x,vt=Ae.y-ve.y,gt=_e.x-Ae.x,P=_e.y-Ae.y,T=ze*ze+vt*vt,ie=ze*P-vt*gt;if(Math.abs(ie)>Number.EPSILON){const L=Math.sqrt(T),ae=Math.sqrt(gt*gt+P*P),ee=ve.x-vt/L,Re=ve.y+ze/L,fe=_e.x-P/ae,A=_e.y+gt/ae,D=((fe-ee)*P-(A-Re)*gt)/(ze*P-vt*gt);Ee=ee+ze*D-Ae.x,Te=Re+vt*D-Ae.y;const R=Ee*Ee+Te*Te;if(R<=2)return new Ne(Ee,Te);Ue=Math.sqrt(R/2)}else{let L=!1;ze>Number.EPSILON?gt>Number.EPSILON&&(L=!0):ze<-Number.EPSILON?gt<-Number.EPSILON&&(L=!0):Math.sign(vt)===Math.sign(P)&&(L=!0),L?(Ee=-vt,Te=ze,Ue=Math.sqrt(T)):(Ee=ze,Te=vt,Ue=Math.sqrt(T/2))}return new Ne(Ee/Ue,Te/Ue)}const Se=[];for(let Ae=0,ve=ue.length,_e=ve-1,Ee=Ae+1;Ae<ve;Ae++,_e++,Ee++)_e===ve&&(_e=0),Ee===ve&&(Ee=0),Se[Ae]=oe(ue[Ae],ue[_e],ue[Ee]);const Le=[];let Fe,Me=Se.concat();for(let Ae=0,ve=le;Ae<ve;Ae++){const _e=H[Ae];Fe=[];for(let Ee=0,Te=_e.length,Ue=Te-1,ze=Ee+1;Ee<Te;Ee++,Ue++,ze++)Ue===Te&&(Ue=0),ze===Te&&(ze=0),Fe[Ee]=oe(_e[Ee],_e[Ue],_e[ze]);Le.push(Fe),Me=Me.concat(Fe)}let Pe;if(x===0)Pe=is.triangulateShape(ue,H);else{const Ae=[],ve=[];for(let _e=0;_e<x;_e++){const Ee=_e/x,Te=d*Math.cos(Ee*Math.PI/2),Ue=m*Math.sin(Ee*Math.PI/2)+g;for(let ze=0,vt=ue.length;ze<vt;ze++){const gt=me(ue[ze],Se[ze],Ue);ye(gt.x,gt.y,-Te),Ee===0&&Ae.push(gt)}for(let ze=0,vt=le;ze<vt;ze++){const gt=H[ze];Fe=Le[ze];const P=[];for(let T=0,ie=gt.length;T<ie;T++){const L=me(gt[T],Fe[T],Ue);ye(L.x,L.y,-Te),Ee===0&&P.push(L)}Ee===0&&ve.push(P)}}Pe=is.triangulateShape(Ae,ve)}const nt=Pe.length,Ye=m+g;for(let Ae=0;Ae<Ie;Ae++){const ve=f?me(w[Ae],Me[Ae],Ye):w[Ae];y?(B.copy(U.normals[0]).multiplyScalar(ve.x),C.copy(U.binormals[0]).multiplyScalar(ve.y),I.copy(E[0]).add(B).add(C),ye(I.x,I.y,I.z)):ye(ve.x,ve.y,0)}for(let Ae=1;Ae<=l;Ae++)for(let ve=0;ve<Ie;ve++){const _e=f?me(w[ve],Me[ve],Ye):w[ve];y?(B.copy(U.normals[Ae]).multiplyScalar(_e.x),C.copy(U.binormals[Ae]).multiplyScalar(_e.y),I.copy(E[Ae]).add(B).add(C),ye(I.x,I.y,I.z)):ye(_e.x,_e.y,u/l*Ae)}for(let Ae=x-1;Ae>=0;Ae--){const ve=Ae/x,_e=d*Math.cos(ve*Math.PI/2),Ee=m*Math.sin(ve*Math.PI/2)+g;for(let Te=0,Ue=ue.length;Te<Ue;Te++){const ze=me(ue[Te],Se[Te],Ee);ye(ze.x,ze.y,u+_e)}for(let Te=0,Ue=H.length;Te<Ue;Te++){const ze=H[Te];Fe=Le[Te];for(let vt=0,gt=ze.length;vt<gt;vt++){const P=me(ze[vt],Fe[vt],Ee);y?ye(P.x,P.y+E[l-1].y,E[l-1].x+_e):ye(P.x,P.y,u+_e)}}}he(),de();function he(){const Ae=s.length/3;if(f){let ve=0,_e=Ie*ve;for(let Ee=0;Ee<nt;Ee++){const Te=Pe[Ee];Be(Te[2]+_e,Te[1]+_e,Te[0]+_e)}ve=l+x*2,_e=Ie*ve;for(let Ee=0;Ee<nt;Ee++){const Te=Pe[Ee];Be(Te[0]+_e,Te[1]+_e,Te[2]+_e)}}else{for(let ve=0;ve<nt;ve++){const _e=Pe[ve];Be(_e[2],_e[1],_e[0])}for(let ve=0;ve<nt;ve++){const _e=Pe[ve];Be(_e[0]+Ie*l,_e[1]+Ie*l,_e[2]+Ie*l)}}n.addGroup(Ae,s.length/3-Ae,0)}function de(){const Ae=s.length/3;let ve=0;Oe(ue,ve),ve+=ue.length;for(let _e=0,Ee=H.length;_e<Ee;_e++){const Te=H[_e];Oe(Te,ve),ve+=Te.length}n.addGroup(Ae,s.length/3-Ae,1)}function Oe(Ae,ve){let _e=Ae.length;for(;--_e>=0;){const Ee=_e;let Te=_e-1;Te<0&&(Te=Ae.length-1);for(let Ue=0,ze=l+x*2;Ue<ze;Ue++){const vt=Ie*Ue,gt=Ie*(Ue+1),P=ve+Ee+vt,T=ve+Te+vt,ie=ve+Te+gt,L=ve+Ee+gt;ct(P,T,ie,L)}}}function ye(Ae,ve,_e){h.push(Ae),h.push(ve),h.push(_e)}function Be(Ae,ve,_e){yt(Ae),yt(ve),yt(_e);const Ee=s.length/3,Te=S.generateTopUV(n,s,Ee-3,Ee-2,Ee-1);W(Te[0]),W(Te[1]),W(Te[2])}function ct(Ae,ve,_e,Ee){yt(Ae),yt(ve),yt(Ee),yt(ve),yt(_e),yt(Ee);const Te=s.length/3,Ue=S.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);W(Ue[0]),W(Ue[1]),W(Ue[3]),W(Ue[1]),W(Ue[2]),W(Ue[3])}function yt(Ae){s.push(h[Ae*3+0]),s.push(h[Ae*3+1]),s.push(h[Ae*3+2])}function W(Ae){r.push(Ae.x),r.push(Ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Io[s.type]().fromJSON(s)),new bi(n,e.options)}}const Mp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],h=e[n*3+1],c=e[s*3],l=e[s*3+1];return[new Ne(r,a),new Ne(o,h),new Ne(c,l)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],h=e[t*3+2],c=e[n*3],l=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],g=e[r*3],x=e[r*3+1],p=e[r*3+2];return Math.abs(o-l)<Math.abs(a-c)?[new Ne(a,1-h),new Ne(c,1-u),new Ne(f,1-m),new Ne(g,1-p)]:[new Ne(o,1-h),new Ne(l,1-u),new Ne(d,1-m),new Ne(x,1-p)]}};function Sp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Dr extends Or{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Dr(e.radius,e.detail)}}class Yc extends Or{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Yc(e.radius,e.detail)}}class sn extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),h=Math.floor(s),c=o+1,l=h+1,u=e/o,f=t/h,d=[],m=[],g=[],x=[];for(let p=0;p<l;p++){const S=p*f-a;for(let E=0;E<c;E++){const y=E*u-r;m.push(y,-S,0),g.push(0,0,1),x.push(E/o),x.push(1-p/h)}}for(let p=0;p<h;p++)for(let S=0;S<o;S++){const E=S+c*p,y=S+c*(p+1),U=S+1+c*(p+1),C=S+1+c*p;d.push(E,y,C),d.push(y,U,C)}this.setIndex(d),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(g,3)),this.setAttribute("uv",new wt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ir extends Vt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],h=[],c=[],l=[];let u=e;const f=(t-e)/s,d=new X,m=new Ne;for(let g=0;g<=s;g++){for(let x=0;x<=n;x++){const p=r+x/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),h.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,l.push(m.x,m.y)}u+=f}for(let g=0;g<s;g++){const x=g*(n+1);for(let p=0;p<n;p++){const S=p+x,E=S,y=S+n+1,U=S+n+2,C=S+1;o.push(E,y,C),o.push(y,U,C)}}this.setIndex(o),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ir(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ti extends Vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const h=Math.min(a+o,Math.PI);let c=0;const l=[],u=new X,f=new X,d=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){const S=[],E=p/n;let y=0;p===0&&a===0?y=.5/t:p===n&&h===Math.PI&&(y=-.5/t);for(let U=0;U<=t;U++){const C=U/t;u.x=-e*Math.cos(s+C*r)*Math.sin(a+E*o),u.y=e*Math.cos(a+E*o),u.z=e*Math.sin(s+C*r)*Math.sin(a+E*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),x.push(C+y,1-E),S.push(c++)}l.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){const E=l[p][S+1],y=l[p][S],U=l[p+1][S],C=l[p+1][S+1];(p!==0||a>0)&&d.push(E,y,C),(p!==n-1||h<Math.PI)&&d.push(y,U,C)}this.setIndex(d),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(g,3)),this.setAttribute("uv",new wt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ti(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Lr extends Vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],h=[],c=[],l=new X,u=new X,f=new X;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const g=m/s*r,x=d/n*Math.PI*2;u.x=(e+t*Math.cos(x))*Math.cos(g),u.y=(e+t*Math.cos(x))*Math.sin(g),u.z=t*Math.sin(x),o.push(u.x,u.y,u.z),l.x=e*Math.cos(g),l.y=e*Math.sin(g),f.subVectors(u,l).normalize(),h.push(f.x,f.y,f.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const g=(s+1)*d+m-1,x=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,S=(s+1)*d+m;a.push(g,x,S),a.push(x,p,S)}this.setIndex(a),this.setAttribute("position",new wt(o,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class jc extends Vt{constructor(e=new Xc(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new X,h=new X,c=new Ne;let l=new X;const u=[],f=[],d=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(d,2));function g(){for(let E=0;E<t;E++)x(E);x(r===!1?t:0),S(),p()}function x(E){l=e.getPointAt(E/t,l);const y=a.normals[E],U=a.binormals[E];for(let C=0;C<=s;C++){const B=C/s*Math.PI*2,I=Math.sin(B),b=-Math.cos(B);h.x=b*y.x+I*U.x,h.y=b*y.y+I*U.y,h.z=b*y.z+I*U.z,h.normalize(),f.push(h.x,h.y,h.z),o.x=l.x+n*h.x,o.y=l.y+n*h.y,o.z=l.z+n*h.z,u.push(o.x,o.y,o.z)}}function p(){for(let E=1;E<=t;E++)for(let y=1;y<=s;y++){const U=(s+1)*(E-1)+(y-1),C=(s+1)*E+(y-1),B=(s+1)*E+y,I=(s+1)*(E-1)+y;m.push(U,C,I),m.push(C,B,I)}}function S(){for(let E=0;E<=t;E++)for(let y=0;y<=s;y++)c.x=E/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new jc(new Io[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Cf extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qt extends si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nr,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gn extends Qt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Pf extends si{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nr,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Df extends si{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nr,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class If extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Lf extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class tl extends Jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class yp extends tl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const zl=new Ft,Gu=new X,Wu=new X;class Uf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $o,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gu),Wu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wu),t.updateMatrixWorld(),zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Xu=new Ft,cr=new X,Fl=new X;class Ep extends Uf{constructor(){super(new Fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ne(4,2),this._viewportCount=6,this._viewports=[new qt(2,1,1,1),new qt(0,1,1,1),new qt(3,1,1,1),new qt(1,1,1,1),new qt(3,0,1,1),new qt(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),cr.setFromMatrixPosition(e.matrixWorld),n.position.copy(cr),Fl.copy(n.position),Fl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Fl),n.updateMatrixWorld(),s.makeTranslation(-cr.x,-cr.y,-cr.z),Xu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xu,n.coordinateSystem,n.reversedDepth)}}class Zc extends tl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ep}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class nl extends Nc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,h=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=l*this.view.offsetY,h=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class bp extends Uf{constructor(){super(new nl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tp extends tl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new bp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Nf extends Fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class zf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const qu=new Ft;class wp{constructor(e,t,n=0,s=1/0){this.ray=new zr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Zo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return qu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qu),this}intersectObject(e,t=!0,n=[]){return oc(e,this,n,t),n.sort(Yu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)oc(e[s],this,n,t);return n.sort(Yu),n}}function Yu(i,e){return i.distance-e.distance}function oc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)oc(r[a],e,t,!0)}}class Ap{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ut(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ut(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Rp extends Ko{constructor(e=10,t=10,n=4473924,s=8947848){n=new pt(n),s=new pt(s);const r=t/2,a=e/t,o=e/2,h=[],c=[];for(let f=0,d=0,m=-o;f<=t;f++,m+=a){h.push(-o,0,m,o,0,m),h.push(m,0,-o,m,0,o);const g=f===r?n:s;g.toArray(c,d),d+=3,g.toArray(c,d),d+=3,g.toArray(c,d),d+=3,g.toArray(c,d),d+=3}const l=new Vt;l.setAttribute("position",new wt(h,3)),l.setAttribute("color",new wt(c,3));const u=new Fr({vertexColors:!0,toneMapped:!1});super(l,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const ba=new ii;class Cp extends Ko{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Vt;r.setIndex(new xn(n,1)),r.setAttribute("position",new xn(s,3)),super(r,new Fr({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&ba.setFromObject(this.object),ba.isEmpty())return;const e=ba.min,t=ba.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Pp extends Hi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function ju(i,e,t,n){const s=Dp(n);switch(t){case Ac:return i*e;case Wo:return i*e/s.components*s.byteLength;case Xo:return i*e/s.components*s.byteLength;case Cc:return i*e*2/s.components*s.byteLength;case qo:return i*e*2/s.components*s.byteLength;case Rc:return i*e*3/s.components*s.byteLength;case Cn:return i*e*4/s.components*s.byteLength;case Yo:return i*e*4/s.components*s.byteLength;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gr:case xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eo:case no:return Math.max(i,16)*Math.max(e,8)/4;case Qa:case to:return Math.max(i,8)*Math.max(e,8)/2;case io:case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case lo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case co:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ho:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case po:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case mo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _o:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case So:case yo:case Eo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bo:case To:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wo:case Ao:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dp(i){switch(i){case Wn:case Ec:return{byteLength:1,components:1};case ks:case bc:case Bn:return{byteLength:2,components:1};case Ho:case Go:return{byteLength:2,components:4};case Vi:case ko:case Hn:return{byteLength:4,components:1};case Tc:case wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ff(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ip(i){const e=new WeakMap;function t(o,h){const c=o.array,l=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,c,l),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,h,c){const l=h.array,u=h.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,l);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],g=u[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const g=u[d];i.bufferSubData(c,g.start*l.BYTES_PER_ELEMENT,l,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const h=e.get(o);h&&(i.deleteBuffer(h.buffer),e.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,h));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,h),c.version=o.version}}return{get:s,remove:r,update:a}}var Lp=`#ifdef USE_ALPHAHASH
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
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,om=`#ifdef USE_EMISSIVEMAP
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
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_m=`#ifdef USE_FOG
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
#endif`,e0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,t0=`#ifdef USE_NORMALMAP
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
#endif`,a0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_0=`#ifdef USE_SKINNING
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
}`,eg=`#define PHONG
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
}`,tg=`#define PHONG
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
}`,ag=`uniform float size;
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
}`,og=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:Lp,alphahash_pars_fragment:Up,alphamap_fragment:Np,alphamap_pars_fragment:zp,alphatest_fragment:Fp,alphatest_pars_fragment:Op,aomap_fragment:Bp,aomap_pars_fragment:Vp,batching_pars_vertex:kp,batching_vertex:Hp,begin_vertex:Gp,beginnormal_vertex:Wp,bsdfs:Xp,iridescence_fragment:qp,bumpmap_pars_fragment:Yp,clipping_planes_fragment:jp,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:$p,color_fragment:Kp,color_pars_fragment:Qp,color_pars_vertex:em,color_vertex:tm,common:nm,cube_uv_reflection_fragment:im,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:am,emissivemap_fragment:om,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:um,envmap_fragment:hm,envmap_common_pars_fragment:fm,envmap_pars_fragment:dm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:Tm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:xm,fog_fragment:vm,fog_pars_fragment:_m,gradientmap_pars_fragment:Mm,lightmap_pars_fragment:Sm,lights_lambert_fragment:ym,lights_lambert_pars_fragment:Em,lights_pars_begin:bm,lights_toon_fragment:wm,lights_toon_pars_fragment:Am,lights_phong_fragment:Rm,lights_phong_pars_fragment:Cm,lights_physical_fragment:Pm,lights_physical_pars_fragment:Dm,lights_fragment_begin:Im,lights_fragment_maps:Lm,lights_fragment_end:Um,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:Fm,logdepthbuf_vertex:Om,map_fragment:Bm,map_pars_fragment:Vm,map_particle_fragment:km,map_particle_pars_fragment:Hm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:Ym,morphtarget_pars_vertex:jm,morphtarget_vertex:Zm,normal_fragment_begin:Jm,normal_fragment_maps:$m,normal_pars_fragment:Km,normal_pars_vertex:Qm,normal_vertex:e0,normalmap_pars_fragment:t0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:s0,iridescence_pars_fragment:r0,opaque_fragment:a0,packing:o0,premultiplied_alpha_fragment:l0,project_vertex:c0,dithering_fragment:u0,dithering_pars_fragment:h0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:p0,shadowmap_pars_vertex:m0,shadowmap_vertex:g0,shadowmask_pars_fragment:x0,skinbase_vertex:v0,skinning_pars_vertex:_0,skinning_vertex:M0,skinnormal_vertex:S0,specularmap_fragment:y0,specularmap_pars_fragment:E0,tonemapping_fragment:b0,tonemapping_pars_fragment:T0,transmission_fragment:w0,transmission_pars_fragment:A0,uv_pars_fragment:R0,uv_pars_vertex:C0,uv_vertex:P0,worldpos_vertex:D0,background_vert:I0,background_frag:L0,backgroundCube_vert:U0,backgroundCube_frag:N0,cube_vert:z0,cube_frag:F0,depth_vert:O0,depth_frag:B0,distanceRGBA_vert:V0,distanceRGBA_frag:k0,equirect_vert:H0,equirect_frag:G0,linedashed_vert:W0,linedashed_frag:X0,meshbasic_vert:q0,meshbasic_frag:Y0,meshlambert_vert:j0,meshlambert_frag:Z0,meshmatcap_vert:J0,meshmatcap_frag:$0,meshnormal_vert:K0,meshnormal_frag:Q0,meshphong_vert:eg,meshphong_frag:tg,meshphysical_vert:ng,meshphysical_frag:ig,meshtoon_vert:sg,meshtoon_frag:rg,points_vert:ag,points_frag:og,shadow_vert:lg,shadow_frag:cg,sprite_vert:ug,sprite_frag:hg},at={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},Kn={basic:{uniforms:En([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:En([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new pt(0)}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:En([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:En([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:En([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new pt(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:En([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:En([at.points,at.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:En([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:En([at.common,at.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:En([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:En([at.sprite,at.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distanceRGBA:{uniforms:En([at.common,at.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distanceRGBA_vert,fragmentShader:Lt.distanceRGBA_frag},shadow:{uniforms:En([at.lights,at.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};Kn.physical={uniforms:En([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};const Ta={r:0,b:0,g:0},Zi=new Xn,fg=new Ft;function dg(i,e,t,n,s,r,a){const o=new pt(0);let h=r===!0?0:1,c,l,u=null,f=0,d=null;function m(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?t:e).get(y)),y}function g(E){let y=!1;const U=m(E);U===null?p(o,h):U&&U.isColor&&(p(U,1),y=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(E,y){const U=m(y);U&&(U.isCubeTexture||U.mapping===Ur)?(l===void 0&&(l=new Ge(new ri(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:Gs(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,B,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Zi.copy(y.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),l.material.uniforms.envMap.value=U,l.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(Zi)),l.material.toneMapped=Ot.getTransfer(U.colorSpace)!==Gt,(u!==U||f!==U.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=U,f=U.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):U&&U.isTexture&&(c===void 0&&(c=new Ge(new sn(2,2),new en({name:"BackgroundMaterial",uniforms:Gs(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=U,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ot.getTransfer(U.colorSpace)!==Gt,U.matrixAutoUpdate===!0&&U.updateMatrix(),c.material.uniforms.uvTransform.value.copy(U.matrix),(u!==U||f!==U.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=U,f=U.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,y){E.getRGB(Ta,hf(i)),n.buffers.color.setClear(Ta.r,Ta.g,Ta.b,y,a)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,y=1){o.set(E),h=y,p(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(E){h=E,p(o,h)},render:g,addToRenderList:x,dispose:S}}function pg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(w,H,Q,ne,le){let ue=!1;const me=u(ne,Q,H);r!==me&&(r=me,c(r.object)),ue=d(w,ne,Q,le),ue&&m(w,ne,Q,le),le!==null&&e.update(le,i.ELEMENT_ARRAY_BUFFER),(ue||a)&&(a=!1,y(w,H,Q,ne),le!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(le).buffer))}function h(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function l(w){return i.deleteVertexArray(w)}function u(w,H,Q){const ne=Q.wireframe===!0;let le=n[w.id];le===void 0&&(le={},n[w.id]=le);let ue=le[H.id];ue===void 0&&(ue={},le[H.id]=ue);let me=ue[ne];return me===void 0&&(me=f(h()),ue[ne]=me),me}function f(w){const H=[],Q=[],ne=[];for(let le=0;le<t;le++)H[le]=0,Q[le]=0,ne[le]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:Q,attributeDivisors:ne,object:w,attributes:{},index:null}}function d(w,H,Q,ne){const le=r.attributes,ue=H.attributes;let me=0;const Ie=Q.getAttributes();for(const oe in Ie)if(Ie[oe].location>=0){const Le=le[oe];let Fe=ue[oe];if(Fe===void 0&&(oe==="instanceMatrix"&&w.instanceMatrix&&(Fe=w.instanceMatrix),oe==="instanceColor"&&w.instanceColor&&(Fe=w.instanceColor)),Le===void 0||Le.attribute!==Fe||Fe&&Le.data!==Fe.data)return!0;me++}return r.attributesNum!==me||r.index!==ne}function m(w,H,Q,ne){const le={},ue=H.attributes;let me=0;const Ie=Q.getAttributes();for(const oe in Ie)if(Ie[oe].location>=0){let Le=ue[oe];Le===void 0&&(oe==="instanceMatrix"&&w.instanceMatrix&&(Le=w.instanceMatrix),oe==="instanceColor"&&w.instanceColor&&(Le=w.instanceColor));const Fe={};Fe.attribute=Le,Le&&Le.data&&(Fe.data=Le.data),le[oe]=Fe,me++}r.attributes=le,r.attributesNum=me,r.index=ne}function g(){const w=r.newAttributes;for(let H=0,Q=w.length;H<Q;H++)w[H]=0}function x(w){p(w,0)}function p(w,H){const Q=r.newAttributes,ne=r.enabledAttributes,le=r.attributeDivisors;Q[w]=1,ne[w]===0&&(i.enableVertexAttribArray(w),ne[w]=1),le[w]!==H&&(i.vertexAttribDivisor(w,H),le[w]=H)}function S(){const w=r.newAttributes,H=r.enabledAttributes;for(let Q=0,ne=H.length;Q<ne;Q++)H[Q]!==w[Q]&&(i.disableVertexAttribArray(Q),H[Q]=0)}function E(w,H,Q,ne,le,ue,me){me===!0?i.vertexAttribIPointer(w,H,Q,le,ue):i.vertexAttribPointer(w,H,Q,ne,le,ue)}function y(w,H,Q,ne){g();const le=ne.attributes,ue=Q.getAttributes(),me=H.defaultAttributeValues;for(const Ie in ue){const oe=ue[Ie];if(oe.location>=0){let Se=le[Ie];if(Se===void 0&&(Ie==="instanceMatrix"&&w.instanceMatrix&&(Se=w.instanceMatrix),Ie==="instanceColor"&&w.instanceColor&&(Se=w.instanceColor)),Se!==void 0){const Le=Se.normalized,Fe=Se.itemSize,Me=e.get(Se);if(Me===void 0)continue;const Pe=Me.buffer,nt=Me.type,Ye=Me.bytesPerElement,he=nt===i.INT||nt===i.UNSIGNED_INT||Se.gpuType===ko;if(Se.isInterleavedBufferAttribute){const de=Se.data,Oe=de.stride,ye=Se.offset;if(de.isInstancedInterleavedBuffer){for(let Be=0;Be<oe.locationSize;Be++)p(oe.location+Be,de.meshPerAttribute);w.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Be=0;Be<oe.locationSize;Be++)x(oe.location+Be);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let Be=0;Be<oe.locationSize;Be++)E(oe.location+Be,Fe/oe.locationSize,nt,Le,Oe*Ye,(ye+Fe/oe.locationSize*Be)*Ye,he)}else{if(Se.isInstancedBufferAttribute){for(let de=0;de<oe.locationSize;de++)p(oe.location+de,Se.meshPerAttribute);w.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let de=0;de<oe.locationSize;de++)x(oe.location+de);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let de=0;de<oe.locationSize;de++)E(oe.location+de,Fe/oe.locationSize,nt,Le,Fe*Ye,Fe/oe.locationSize*de*Ye,he)}}else if(me!==void 0){const Le=me[Ie];if(Le!==void 0)switch(Le.length){case 2:i.vertexAttrib2fv(oe.location,Le);break;case 3:i.vertexAttrib3fv(oe.location,Le);break;case 4:i.vertexAttrib4fv(oe.location,Le);break;default:i.vertexAttrib1fv(oe.location,Le)}}}}S()}function U(){I();for(const w in n){const H=n[w];for(const Q in H){const ne=H[Q];for(const le in ne)l(ne[le].object),delete ne[le];delete H[Q]}delete n[w]}}function C(w){if(n[w.id]===void 0)return;const H=n[w.id];for(const Q in H){const ne=H[Q];for(const le in ne)l(ne[le].object),delete ne[le];delete H[Q]}delete n[w.id]}function B(w){for(const H in n){const Q=n[H];if(Q[w.id]===void 0)continue;const ne=Q[w.id];for(const le in ne)l(ne[le].object),delete ne[le];delete Q[w.id]}}function I(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:b,dispose:U,releaseStatesOfGeometry:C,releaseStatesOfProgram:B,initAttributes:g,enableAttribute:x,disableUnusedAttributes:S}}function mg(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let m=0;m<u;m++)d+=l[m];t.update(d,n,1)}function h(c,l,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],l[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,l,0,f,0,u);let m=0;for(let g=0;g<u;g++)m+=l[g]*f[g];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=h}function gg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(B){return!(B!==Cn&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(B){const I=B===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==Wn&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==Hn&&!I)}function h(B){if(B==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const l=h(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=m>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:U,maxSamples:C}}function xg(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Fi,o=new Pt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=l(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!x)r?l(null):c();else{const S=r?0:n,E=S*4;let y=p.clippingState||null;h.value=y,y=l(m,f,E,d);for(let U=0;U!==E;++U)y[U]=t[U];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(u,f,d,m){const g=u!==null?u.length:0;let x=null;if(g!==0){if(x=h.value,m!==!0||x===null){const p=d+g*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(x===null||x.length<p)&&(x=new Float32Array(p));for(let E=0,y=d;E!==g;++E,y+=4)a.copy(u[E]).applyMatrix4(S,o),a.normal.toArray(x,y),x[y+3]=a.constant}h.value=x,h.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}}function vg(i){let e=new WeakMap;function t(a,o){return o===Sr?a.mapping=os:o===$a&&(a.mapping=ls),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Sr||o===$a)if(e.has(a)){const h=e.get(a).texture;return t(h,a.mapping)}else{const h=a.image;if(h&&h.height>0){const c=new df(h.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const h=e.get(o);h!==void 0&&(e.delete(o),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const zs=4,Zu=[.125,.215,.35,.446,.526,.582],es=20,Ol=new nl,Ju=new pt;let Bl=null,Vl=0,kl=0,Hl=!1;const Qi=(1+Math.sqrt(5))/2,Ls=1/Qi,$u=[new X(-Qi,Ls,0),new X(Qi,Ls,0),new X(-Ls,0,Qi),new X(Ls,0,Qi),new X(0,Qi,-Ls),new X(0,Qi,Ls),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],_g=new X;class Uo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=_g}=r;Bl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),kl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,o),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bl,Vl,kl),this._renderer.xr.enabled=Hl,e.scissorTest=!1,wa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===os||e.mapping===ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),kl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:Bn,format:Cn,colorSpace:ki,depthBuffer:!1},s=Ku(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ku(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mg(r)),this._blurMaterial=Sg(r,e,t)}return s}_compileMaterial(e){const t=new Ge(this._lodPlanes[0],e);this._renderer.compile(t,Ol)}_sceneToCubeUV(e,t,n,s,r){const h=new Fn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Ju),u.toneMapping=wi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const g=new pn({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),x=new Ge(new ri,g);let p=!1;const S=e.background;S?S.isColor&&(g.color.copy(S),e.background=null,p=!0):(g.color.copy(Ju),p=!0);for(let E=0;E<6;E++){const y=E%3;y===0?(h.up.set(0,c[E],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+l[E],r.y,r.z)):y===1?(h.up.set(0,0,c[E]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+l[E],r.z)):(h.up.set(0,c[E],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+l[E]));const U=this._cubeSize;wa(s,y*U,E>2?U:0,U,U),u.setRenderTarget(s),p&&u.render(x,h),u.render(e,h)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===os||e.mapping===ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qu());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ge(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const h=this._cubeSize;wa(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(a,Ol)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=$u[(s-r-1)%$u.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const h=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,u=new Ge(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*es-1),g=r/m,x=isFinite(r)?1+Math.floor(l*g):es;x>es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${es}`);const p=[];let S=0;for(let B=0;B<es;++B){const I=B/g,b=Math.exp(-I*I/2);p.push(b),B===0?S+=b:B<x&&(S+=2*b)}for(let B=0;B<p.length;B++)p[B]=p[B]/S;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:E}=this;f.dTheta.value=m,f.mipInt.value=E-n;const y=this._sizeLods[s],U=3*y*(s>E-zs?s-E+zs:0),C=4*(this._cubeSize-y);wa(t,U,C,3*y,2*y),h.setRenderTarget(t),h.render(u,Ol)}}function Mg(i){const e=[],t=[],n=[];let s=i;const r=i-zs+1+Zu.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let h=1/o;a>i-zs?h=Zu[a-i+zs-1]:a===0&&(h=0),n.push(h);const c=1/(o-2),l=-c,u=1+c,f=[l,l,u,l,u,u,l,l,u,u,l,u],d=6,m=6,g=3,x=2,p=1,S=new Float32Array(g*m*d),E=new Float32Array(x*m*d),y=new Float32Array(p*m*d);for(let C=0;C<d;C++){const B=C%3*2/3-1,I=C>2?0:-1,b=[B,I,0,B+2/3,I,0,B+2/3,I+1,0,B,I,0,B+2/3,I+1,0,B,I+1,0];S.set(b,g*m*C),E.set(f,x*m*C);const w=[C,C,C,C,C,C];y.set(w,p*m*C)}const U=new Vt;U.setAttribute("position",new xn(S,g)),U.setAttribute("uv",new xn(E,x)),U.setAttribute("faceIndex",new xn(y,p)),e.push(U),s>zs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ku(i,e,t){const n=new bn(i,e,t);return n.texture.mapping=Ur,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Sg(i,e,t){const n=new Float32Array(es),s=new X(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jc(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Qu(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jc(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function eh(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Jc(){return`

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
	`}function yg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const h=o.mapping,c=h===Sr||h===$a,l=h===os||h===ls;if(c||l){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Uo(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||l&&d&&s(d)?(t===null&&(t=new Uo(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let h=0;const c=6;for(let l=0;l<c;l++)o[l]!==void 0&&h++;return h===c}function r(o){const h=o.target;h.removeEventListener("dispose",r);const c=e.get(h);c!==void 0&&(e.delete(h),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Eg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&wr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function bg(i,e,t,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function h(u){const f=u.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,m=u.attributes.position;let g=0;if(d!==null){const S=d.array;g=d.version;for(let E=0,y=S.length;E<y;E+=3){const U=S[E+0],C=S[E+1],B=S[E+2];f.push(U,C,C,B,B,U)}}else if(m!==void 0){const S=m.array;g=m.version;for(let E=0,y=S.length/3-1;E<y;E+=3){const U=E+0,C=E+1,B=E+2;f.push(U,C,C,B,B,U)}}else return;const x=new(rf(f)?Uc:Lc)(f,1);x.version=g;const p=r.get(u);p&&e.remove(p),r.set(u,x)}function l(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:h,getWireframeAttribute:l}}function Tg(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function h(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*a,m),t.update(d,n,m))}function l(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];t.update(x,n,1)}function u(f,d,m,g){if(m===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,m);let p=0;for(let S=0;S<m;S++)p+=d[S]*g[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=h,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function wg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ag(i,e,t){const n=new WeakMap,s=new qt;function r(a,o,h){const c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l!==void 0?l.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let b=function(){B.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let E=0;d===!0&&(E=1),m===!0&&(E=2),g===!0&&(E=3);let y=o.attributes.position.count*E,U=1;y>e.maxTextureSize&&(U=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const C=new Float32Array(y*U*4*u),B=new Ic(C,y,U,u);B.type=Hn,B.needsUpdate=!0;const I=E*4;for(let w=0;w<u;w++){const H=x[w],Q=p[w],ne=S[w],le=y*U*4*w;for(let ue=0;ue<H.count;ue++){const me=ue*I;d===!0&&(s.fromBufferAttribute(H,ue),C[le+me+0]=s.x,C[le+me+1]=s.y,C[le+me+2]=s.z,C[le+me+3]=0),m===!0&&(s.fromBufferAttribute(Q,ue),C[le+me+4]=s.x,C[le+me+5]=s.y,C[le+me+6]=s.z,C[le+me+7]=0),g===!0&&(s.fromBufferAttribute(ne,ue),C[le+me+8]=s.x,C[le+me+9]=s.y,C[le+me+10]=s.z,C[le+me+11]=ne.itemSize===4?s.w:1)}}f={count:u,texture:B,size:new Ne(y,U)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];const m=o.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",m),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Rg(i,e,t,n){let s=new WeakMap;function r(h){const c=n.render.frame,l=h.geometry,u=e.get(h,l);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),s.get(h)!==c&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){const f=h.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(h){const c=h.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const Of=new gn,th=new Qo(1,1),Bf=new Ic,Vf=new cf,kf=new zc,nh=[],ih=[],sh=new Float32Array(16),rh=new Float32Array(9),ah=new Float32Array(4);function js(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=nh[s];if(r===void 0&&(r=new Float32Array(s),nh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function il(i,e){let t=ih[e];t===void 0&&(t=new Int32Array(e),ih[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function Dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function Ig(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function Lg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;ah.set(n),i.uniformMatrix2fv(this.addr,!1,ah),on(t,n)}}function Ug(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;rh.set(n),i.uniformMatrix3fv(this.addr,!1,rh),on(t,n)}}function Ng(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;sh.set(n),i.uniformMatrix4fv(this.addr,!1,sh),on(t,n)}}function zg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function Og(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function Bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function Vg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function kg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function Hg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function Gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function Wg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(th.compareFunction=Pc,r=th):r=Of,t.setTexture2D(e||r,s)}function Xg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vf,s)}function qg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||kf,s)}function Yg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Bf,s)}function jg(i){switch(i){case 5126:return Cg;case 35664:return Pg;case 35665:return Dg;case 35666:return Ig;case 35674:return Lg;case 35675:return Ug;case 35676:return Ng;case 5124:case 35670:return zg;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return Vg;case 36294:return kg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}function Zg(i,e){i.uniform1fv(this.addr,e)}function Jg(i,e){const t=js(e,this.size,2);i.uniform2fv(this.addr,t)}function $g(i,e){const t=js(e,this.size,3);i.uniform3fv(this.addr,t)}function Kg(i,e){const t=js(e,this.size,4);i.uniform4fv(this.addr,t)}function Qg(i,e){const t=js(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function e1(i,e){const t=js(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function t1(i,e){const t=js(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function n1(i,e){i.uniform1iv(this.addr,e)}function i1(i,e){i.uniform2iv(this.addr,e)}function s1(i,e){i.uniform3iv(this.addr,e)}function r1(i,e){i.uniform4iv(this.addr,e)}function a1(i,e){i.uniform1uiv(this.addr,e)}function o1(i,e){i.uniform2uiv(this.addr,e)}function l1(i,e){i.uniform3uiv(this.addr,e)}function c1(i,e){i.uniform4uiv(this.addr,e)}function u1(i,e,t){const n=this.cache,s=e.length,r=il(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Of,r[a])}function h1(i,e,t){const n=this.cache,s=e.length,r=il(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Vf,r[a])}function f1(i,e,t){const n=this.cache,s=e.length,r=il(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||kf,r[a])}function d1(i,e,t){const n=this.cache,s=e.length,r=il(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Bf,r[a])}function p1(i){switch(i){case 5126:return Zg;case 35664:return Jg;case 35665:return $g;case 35666:return Kg;case 35674:return Qg;case 35675:return e1;case 35676:return t1;case 5124:case 35670:return n1;case 35667:case 35671:return i1;case 35668:case 35672:return s1;case 35669:case 35673:return r1;case 5125:return a1;case 36294:return o1;case 36295:return l1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return d1}}class m1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jg(t.type)}}class g1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p1(t.type)}}class x1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Gl=/(\w+)(\])?(\[|\.)?/g;function oh(i,e){i.seq.push(e),i.map[e.id]=e}function v1(i,e,t){const n=i.name,s=n.length;for(Gl.lastIndex=0;;){const r=Gl.exec(n),a=Gl.lastIndex;let o=r[1];const h=r[2]==="]",c=r[3];if(h&&(o=o|0),c===void 0||c==="["&&a+2===s){oh(t,c===void 0?new m1(o,i,e):new g1(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new x1(o),oh(t,u)),t=u}}}class Fa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);v1(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(e,h.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function lh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const _1=37297;let M1=0;function S1(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const ch=new Pt;function y1(i){Ot._getMatrix(ch,Ot.workingColorSpace,i);const e=`mat3( ${ch.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(i)){case yr:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function uh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+S1(i.getShaderSource(e),o)}else return r}function E1(i,e){const t=y1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function b1(i,e){let t;switch(e){case gc:t="Linear";break;case xc:t="Reinhard";break;case vc:t="Cineon";break;case Vo:t="ACESFilmic";break;case Mc:t="AgX";break;case Sc:t="Neutral";break;case _c:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Aa=new X;function T1(){Ot.getLuminanceCoefficients(Aa);const i=Aa.x.toFixed(4),e=Aa.y.toFixed(4),t=Aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dr).join(`
`)}function A1(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function R1(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function dr(i){return i!==""}function hh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const C1=/^[ \t]*#include +<([\w\d./]+)>/gm;function lc(i){return i.replace(C1,D1)}const P1=new Map;function D1(i,e){let t=Lt[e];if(t===void 0){const n=P1.get(e);if(n!==void 0)t=Lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return lc(t)}const I1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(i){return i.replace(I1,L1)}function L1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ph(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function U1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===pc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ci&&(e="SHADOWMAP_TYPE_VSM"),e}function N1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case os:case ls:e="ENVMAP_TYPE_CUBE";break;case Ur:e="ENVMAP_TYPE_CUBE_UV";break}return e}function z1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ls:e="ENVMAP_MODE_REFRACTION";break}return e}function F1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bo:e="ENVMAP_BLENDING_MULTIPLY";break;case Wh:e="ENVMAP_BLENDING_MIX";break;case Xh:e="ENVMAP_BLENDING_ADD";break}return e}function O1(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function B1(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const h=U1(t),c=N1(t),l=z1(t),u=F1(t),f=O1(t),d=w1(t),m=A1(r),g=s.createProgram();let x,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(dr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(dr).join(`
`),p.length>0&&(p+=`
`)):(x=[ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),p=[ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wi?"#define TONE_MAPPING":"",t.toneMapping!==wi?Lt.tonemapping_pars_fragment:"",t.toneMapping!==wi?b1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,E1("linearToOutputTexel",t.outputColorSpace),T1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(dr).join(`
`)),a=lc(a),a=hh(a,t),a=fh(a,t),o=lc(o),o=hh(o,t),o=fh(o,t),a=dh(a),o=dh(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=S+x+a,y=S+p+o,U=lh(s,s.VERTEX_SHADER,E),C=lh(s,s.FRAGMENT_SHADER,y);s.attachShader(g,U),s.attachShader(g,C),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function B(H){if(i.debug.checkShaderErrors){const Q=s.getProgramInfoLog(g)||"",ne=s.getShaderInfoLog(U)||"",le=s.getShaderInfoLog(C)||"",ue=Q.trim(),me=ne.trim(),Ie=le.trim();let oe=!0,Se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(oe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,U,C);else{const Le=uh(s,U,"vertex"),Fe=uh(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+ue+`
`+Le+`
`+Fe)}else ue!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ue):(me===""||Ie==="")&&(Se=!1);Se&&(H.diagnostics={runnable:oe,programLog:ue,vertexShader:{log:me,prefix:x},fragmentShader:{log:Ie,prefix:p}})}s.deleteShader(U),s.deleteShader(C),I=new Fa(s,g),b=R1(s,g)}let I;this.getUniforms=function(){return I===void 0&&B(this),I};let b;this.getAttributes=function(){return b===void 0&&B(this),b};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(g,_1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=M1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=U,this.fragmentShader=C,this}let V1=0;class k1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new H1(e),t.set(e,n)),n}}class H1{constructor(e){this.id=V1++,this.code=e,this.usedTimes=0}}function G1(i,e,t,n,s,r,a){const o=new Zo,h=new k1,c=new Set,l=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function x(b,w,H,Q,ne){const le=Q.fog,ue=ne.geometry,me=b.isMeshStandardMaterial?Q.environment:null,Ie=(b.isMeshStandardMaterial?t:e).get(b.envMap||me),oe=Ie&&Ie.mapping===Ur?Ie.image.height:null,Se=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const Le=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Fe=Le!==void 0?Le.length:0;let Me=0;ue.morphAttributes.position!==void 0&&(Me=1),ue.morphAttributes.normal!==void 0&&(Me=2),ue.morphAttributes.color!==void 0&&(Me=3);let Pe,nt,Ye,he;if(Se){const Ve=Kn[Se];Pe=Ve.vertexShader,nt=Ve.fragmentShader}else Pe=b.vertexShader,nt=b.fragmentShader,h.update(b),Ye=h.getVertexShaderID(b),he=h.getFragmentShaderID(b);const de=i.getRenderTarget(),Oe=i.state.buffers.depth.getReversed(),ye=ne.isInstancedMesh===!0,Be=ne.isBatchedMesh===!0,ct=!!b.map,yt=!!b.matcap,W=!!Ie,Ae=!!b.aoMap,ve=!!b.lightMap,_e=!!b.bumpMap,Ee=!!b.normalMap,Te=!!b.displacementMap,Ue=!!b.emissiveMap,ze=!!b.metalnessMap,vt=!!b.roughnessMap,gt=b.anisotropy>0,P=b.clearcoat>0,T=b.dispersion>0,ie=b.iridescence>0,L=b.sheen>0,ae=b.transmission>0,ee=gt&&!!b.anisotropyMap,Re=P&&!!b.clearcoatMap,fe=P&&!!b.clearcoatNormalMap,A=P&&!!b.clearcoatRoughnessMap,D=ie&&!!b.iridescenceMap,R=ie&&!!b.iridescenceThicknessMap,N=L&&!!b.sheenColorMap,Z=L&&!!b.sheenRoughnessMap,te=!!b.specularMap,q=!!b.specularColorMap,v=!!b.specularIntensityMap,_=ae&&!!b.transmissionMap,z=ae&&!!b.thicknessMap,k=!!b.gradientMap,Y=!!b.alphaMap,G=b.alphaTest>0,K=!!b.alphaHash,xe=!!b.extensions;let ce=wi;b.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(ce=i.toneMapping);const it={shaderID:Se,shaderType:b.type,shaderName:b.name,vertexShader:Pe,fragmentShader:nt,defines:b.defines,customVertexShaderID:Ye,customFragmentShaderID:he,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Be,batchingColor:Be&&ne._colorsTexture!==null,instancing:ye,instancingColor:ye&&ne.instanceColor!==null,instancingMorph:ye&&ne.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:ki,alphaToCoverage:!!b.alphaToCoverage,map:ct,matcap:yt,envMap:W,envMapMode:W&&Ie.mapping,envMapCubeUVHeight:oe,aoMap:Ae,lightMap:ve,bumpMap:_e,normalMap:Ee,displacementMap:f&&Te,emissiveMap:Ue,normalMapObjectSpace:Ee&&b.normalMapType===Zh,normalMapTangentSpace:Ee&&b.normalMapType===Nr,metalnessMap:ze,roughnessMap:vt,anisotropy:gt,anisotropyMap:ee,clearcoat:P,clearcoatMap:Re,clearcoatNormalMap:fe,clearcoatRoughnessMap:A,dispersion:T,iridescence:ie,iridescenceMap:D,iridescenceThicknessMap:R,sheen:L,sheenColorMap:N,sheenRoughnessMap:Z,specularMap:te,specularColorMap:q,specularIntensityMap:v,transmission:ae,transmissionMap:_,thicknessMap:z,gradientMap:k,opaque:b.transparent===!1&&b.blending===ss&&b.alphaToCoverage===!1,alphaMap:Y,alphaTest:G,alphaHash:K,combine:b.combine,mapUv:ct&&g(b.map.channel),aoMapUv:Ae&&g(b.aoMap.channel),lightMapUv:ve&&g(b.lightMap.channel),bumpMapUv:_e&&g(b.bumpMap.channel),normalMapUv:Ee&&g(b.normalMap.channel),displacementMapUv:Te&&g(b.displacementMap.channel),emissiveMapUv:Ue&&g(b.emissiveMap.channel),metalnessMapUv:ze&&g(b.metalnessMap.channel),roughnessMapUv:vt&&g(b.roughnessMap.channel),anisotropyMapUv:ee&&g(b.anisotropyMap.channel),clearcoatMapUv:Re&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:fe&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:A&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:D&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:R&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:N&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Z&&g(b.sheenRoughnessMap.channel),specularMapUv:te&&g(b.specularMap.channel),specularColorMapUv:q&&g(b.specularColorMap.channel),specularIntensityMapUv:v&&g(b.specularIntensityMap.channel),transmissionMapUv:_&&g(b.transmissionMap.channel),thicknessMapUv:z&&g(b.thicknessMap.channel),alphaMapUv:Y&&g(b.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(Ee||gt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:ne.isPoints===!0&&!!ue.attributes.uv&&(ct||Y),fog:!!le,useFog:b.fog===!0,fogExp2:!!le&&le.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Oe,skinning:ne.isSkinnedMesh===!0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:Fe,morphTextureStride:Me,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:ct&&b.map.isVideoTexture===!0&&Ot.getTransfer(b.map.colorSpace)===Gt,decodeVideoTextureEmissive:Ue&&b.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(b.emissiveMap.colorSpace)===Gt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Zt,flipSided:b.side===mn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:xe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&b.extensions.multiDraw===!0||Be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it}function p(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const H in b.defines)w.push(H),w.push(b.defines[H]);return b.isRawShaderMaterial===!1&&(S(w,b),E(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function S(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function E(b,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){const w=m[b.type];let H;if(w){const Q=Kn[w];H=ei.clone(Q.uniforms)}else H=b.uniforms;return H}function U(b,w){let H;for(let Q=0,ne=l.length;Q<ne;Q++){const le=l[Q];if(le.cacheKey===w){H=le,++H.usedTimes;break}}return H===void 0&&(H=new B1(i,w,b,r),l.push(H)),H}function C(b){if(--b.usedTimes===0){const w=l.indexOf(b);l[w]=l[l.length-1],l.pop(),b.destroy()}}function B(b){h.remove(b)}function I(){h.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:y,acquireProgram:U,releaseProgram:C,releaseShaderCache:B,programs:l,dispose:I}}function W1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,h){i.get(a)[o]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function X1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function mh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,d,m,g,x){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:g,group:x},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=x),e++,p}function o(u,f,d,m,g,x){const p=a(u,f,d,m,g,x);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function h(u,f,d,m,g,x){const p=a(u,f,d,m,g,x);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||X1),n.length>1&&n.sort(f||mh),s.length>1&&s.sort(f||mh)}function l(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:h,finish:l,sort:c}}function q1(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new gh,i.set(n,[a])):s>=r.length?(a=new gh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Y1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new pt};break;case"SpotLight":t={position:new X,direction:new X,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":t={color:new pt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function j1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Z1=0;function J1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $1(i){const e=new Y1,t=j1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);const s=new X,r=new Ft,a=new Ft;function o(c){let l=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,g=0,x=0,p=0,S=0,E=0,y=0,U=0,C=0,B=0;c.sort(J1);for(let b=0,w=c.length;b<w;b++){const H=c[b],Q=H.color,ne=H.intensity,le=H.distance,ue=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)l+=Q.r*ne,u+=Q.g*ne,f+=Q.b*ne;else if(H.isLightProbe){for(let me=0;me<9;me++)n.probe[me].addScaledVector(H.sh.coefficients[me],ne);B++}else if(H.isDirectionalLight){const me=e.get(H);if(me.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const Ie=H.shadow,oe=t.get(H);oe.shadowIntensity=Ie.intensity,oe.shadowBias=Ie.bias,oe.shadowNormalBias=Ie.normalBias,oe.shadowRadius=Ie.radius,oe.shadowMapSize=Ie.mapSize,n.directionalShadow[d]=oe,n.directionalShadowMap[d]=ue,n.directionalShadowMatrix[d]=H.shadow.matrix,S++}n.directional[d]=me,d++}else if(H.isSpotLight){const me=e.get(H);me.position.setFromMatrixPosition(H.matrixWorld),me.color.copy(Q).multiplyScalar(ne),me.distance=le,me.coneCos=Math.cos(H.angle),me.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),me.decay=H.decay,n.spot[g]=me;const Ie=H.shadow;if(H.map&&(n.spotLightMap[U]=H.map,U++,Ie.updateMatrices(H),H.castShadow&&C++),n.spotLightMatrix[g]=Ie.matrix,H.castShadow){const oe=t.get(H);oe.shadowIntensity=Ie.intensity,oe.shadowBias=Ie.bias,oe.shadowNormalBias=Ie.normalBias,oe.shadowRadius=Ie.radius,oe.shadowMapSize=Ie.mapSize,n.spotShadow[g]=oe,n.spotShadowMap[g]=ue,y++}g++}else if(H.isRectAreaLight){const me=e.get(H);me.color.copy(Q).multiplyScalar(ne),me.halfWidth.set(H.width*.5,0,0),me.halfHeight.set(0,H.height*.5,0),n.rectArea[x]=me,x++}else if(H.isPointLight){const me=e.get(H);if(me.color.copy(H.color).multiplyScalar(H.intensity),me.distance=H.distance,me.decay=H.decay,H.castShadow){const Ie=H.shadow,oe=t.get(H);oe.shadowIntensity=Ie.intensity,oe.shadowBias=Ie.bias,oe.shadowNormalBias=Ie.normalBias,oe.shadowRadius=Ie.radius,oe.shadowMapSize=Ie.mapSize,oe.shadowCameraNear=Ie.camera.near,oe.shadowCameraFar=Ie.camera.far,n.pointShadow[m]=oe,n.pointShadowMap[m]=ue,n.pointShadowMatrix[m]=H.shadow.matrix,E++}n.point[m]=me,m++}else if(H.isHemisphereLight){const me=e.get(H);me.skyColor.copy(H.color).multiplyScalar(ne),me.groundColor.copy(H.groundColor).multiplyScalar(ne),n.hemi[p]=me,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==d||I.pointLength!==m||I.spotLength!==g||I.rectAreaLength!==x||I.hemiLength!==p||I.numDirectionalShadows!==S||I.numPointShadows!==E||I.numSpotShadows!==y||I.numSpotMaps!==U||I.numLightProbes!==B)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=y+U-C,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=B,I.directionalLength=d,I.pointLength=m,I.spotLength=g,I.rectAreaLength=x,I.hemiLength=p,I.numDirectionalShadows=S,I.numPointShadows=E,I.numSpotShadows=y,I.numSpotMaps=U,I.numLightProbes=B,n.version=Z1++)}function h(c,l){let u=0,f=0,d=0,m=0,g=0;const x=l.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const E=c[p];if(E.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),u++}else if(E.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),d++}else if(E.isRectAreaLight){const y=n.rectArea[m];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(x),a.identity(),r.copy(E.matrixWorld),r.premultiply(x),a.extractRotation(r),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(E.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(x),f++}else if(E.isHemisphereLight){const y=n.hemi[g];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:o,setupView:h,state:n}}function xh(i){const e=new $1(i),t=[],n=[];function s(l){c.camera=l,t.length=0,n.length=0}function r(l){t.push(l)}function a(l){n.push(l)}function o(){e.setup(t)}function h(l){e.setupView(t,l)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:h,pushLight:r,pushShadow:a}}function K1(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new xh(i),e.set(s,[o])):r>=a.length?(o=new xh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Q1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ex=`uniform sampler2D shadow_pass;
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
}`;function tx(i,e,t){let n=new $o;const s=new Ne,r=new Ne,a=new qt,o=new If({depthPacking:jh}),h=new Lf,c={},l=t.maxTextureSize,u={[fi]:mn,[mn]:fi,[Zt]:Zt},f=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:Q1,fragmentShader:ex}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Vt;m.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ge(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dc;let p=this.type;this.render=function(C,B,I){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;const b=i.getRenderTarget(),w=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),Q=i.state;Q.setBlending(dn),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const ne=p!==ci&&this.type===ci,le=p===ci&&this.type!==ci;for(let ue=0,me=C.length;ue<me;ue++){const Ie=C[ue],oe=Ie.shadow;if(oe===void 0){console.warn("THREE.WebGLShadowMap:",Ie,"has no shadow.");continue}if(oe.autoUpdate===!1&&oe.needsUpdate===!1)continue;s.copy(oe.mapSize);const Se=oe.getFrameExtents();if(s.multiply(Se),r.copy(oe.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/Se.x),s.x=r.x*Se.x,oe.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/Se.y),s.y=r.y*Se.y,oe.mapSize.y=r.y)),oe.map===null||ne===!0||le===!0){const Fe=this.type!==ci?{minFilter:Sn,magFilter:Sn}:{};oe.map!==null&&oe.map.dispose(),oe.map=new bn(s.x,s.y,Fe),oe.map.texture.name=Ie.name+".shadowMap",oe.camera.updateProjectionMatrix()}i.setRenderTarget(oe.map),i.clear();const Le=oe.getViewportCount();for(let Fe=0;Fe<Le;Fe++){const Me=oe.getViewport(Fe);a.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),Q.viewport(a),oe.updateMatrices(Ie,Fe),n=oe.getFrustum(),y(B,I,oe.camera,Ie,this.type)}oe.isPointLightShadow!==!0&&this.type===ci&&S(oe,I),oe.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(b,w,H)};function S(C,B){const I=e.update(g);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new bn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(B,null,I,f,g,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(B,null,I,d,g,null)}function E(C,B,I,b){let w=null;const H=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(H!==void 0)w=H;else if(w=I.isPointLight===!0?h:o,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const Q=w.uuid,ne=B.uuid;let le=c[Q];le===void 0&&(le={},c[Q]=le);let ue=le[ne];ue===void 0&&(ue=w.clone(),le[ne]=ue,B.addEventListener("dispose",U)),w=ue}if(w.visible=B.visible,w.wireframe=B.wireframe,b===ci?w.side=B.shadowSide!==null?B.shadowSide:B.side:w.side=B.shadowSide!==null?B.shadowSide:u[B.side],w.alphaMap=B.alphaMap,w.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,w.map=B.map,w.clipShadows=B.clipShadows,w.clippingPlanes=B.clippingPlanes,w.clipIntersection=B.clipIntersection,w.displacementMap=B.displacementMap,w.displacementScale=B.displacementScale,w.displacementBias=B.displacementBias,w.wireframeLinewidth=B.wireframeLinewidth,w.linewidth=B.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const Q=i.properties.get(w);Q.light=I}return w}function y(C,B,I,b,w){if(C.visible===!1)return;if(C.layers.test(B.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&w===ci)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);const ne=e.update(C),le=C.material;if(Array.isArray(le)){const ue=ne.groups;for(let me=0,Ie=ue.length;me<Ie;me++){const oe=ue[me],Se=le[oe.materialIndex];if(Se&&Se.visible){const Le=E(C,Se,b,w);C.onBeforeShadow(i,C,B,I,ne,Le,oe),i.renderBufferDirect(I,null,ne,Le,C,oe),C.onAfterShadow(i,C,B,I,ne,Le,oe)}}}else if(le.visible){const ue=E(C,le,b,w);C.onBeforeShadow(i,C,B,I,ne,ue,null),i.renderBufferDirect(I,null,ne,ue,C,null),C.onAfterShadow(i,C,B,I,ne,ue,null)}}const Q=C.children;for(let ne=0,le=Q.length;ne<le;ne++)y(Q[ne],B,I,b,w)}function U(C){C.target.removeEventListener("dispose",U);for(const I in c){const b=c[I],w=C.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}const nx={[Wa]:Xa,[qa]:Za,[Ya]:Ja,[as]:ja,[Xa]:Wa,[Za]:qa,[Ja]:Ya,[ja]:as};function ix(i,e){function t(){let _=!1;const z=new qt;let k=null;const Y=new qt(0,0,0,0);return{setMask:function(G){k!==G&&!_&&(i.colorMask(G,G,G,G),k=G)},setLocked:function(G){_=G},setClear:function(G,K,xe,ce,it){it===!0&&(G*=ce,K*=ce,xe*=ce),z.set(G,K,xe,ce),Y.equals(z)===!1&&(i.clearColor(G,K,xe,ce),Y.copy(z))},reset:function(){_=!1,k=null,Y.set(-1,0,0,0)}}}function n(){let _=!1,z=!1,k=null,Y=null,G=null;return{setReversed:function(K){if(z!==K){const xe=e.get("EXT_clip_control");K?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),z=K;const ce=G;G=null,this.setClear(ce)}},getReversed:function(){return z},setTest:function(K){K?de(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(K){k!==K&&!_&&(i.depthMask(K),k=K)},setFunc:function(K){if(z&&(K=nx[K]),Y!==K){switch(K){case Wa:i.depthFunc(i.NEVER);break;case Xa:i.depthFunc(i.ALWAYS);break;case qa:i.depthFunc(i.LESS);break;case as:i.depthFunc(i.LEQUAL);break;case Ya:i.depthFunc(i.EQUAL);break;case ja:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Y=K}},setLocked:function(K){_=K},setClear:function(K){G!==K&&(z&&(K=1-K),i.clearDepth(K),G=K)},reset:function(){_=!1,k=null,Y=null,G=null,z=!1}}}function s(){let _=!1,z=null,k=null,Y=null,G=null,K=null,xe=null,ce=null,it=null;return{setTest:function(Ve){_||(Ve?de(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(Ve){z!==Ve&&!_&&(i.stencilMask(Ve),z=Ve)},setFunc:function(Ve,bt,Rt){(k!==Ve||Y!==bt||G!==Rt)&&(i.stencilFunc(Ve,bt,Rt),k=Ve,Y=bt,G=Rt)},setOp:function(Ve,bt,Rt){(K!==Ve||xe!==bt||ce!==Rt)&&(i.stencilOp(Ve,bt,Rt),K=Ve,xe=bt,ce=Rt)},setLocked:function(Ve){_=Ve},setClear:function(Ve){it!==Ve&&(i.clearStencil(Ve),it=Ve)},reset:function(){_=!1,z=null,k=null,Y=null,G=null,K=null,xe=null,ce=null,it=null}}}const r=new t,a=new n,o=new s,h=new WeakMap,c=new WeakMap;let l={},u={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,S=null,E=null,y=null,U=null,C=null,B=new pt(0,0,0),I=0,b=!1,w=null,H=null,Q=null,ne=null,le=null;const ue=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let me=!1,Ie=0;const oe=i.getParameter(i.VERSION);oe.indexOf("WebGL")!==-1?(Ie=parseFloat(/^WebGL (\d)/.exec(oe)[1]),me=Ie>=1):oe.indexOf("OpenGL ES")!==-1&&(Ie=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),me=Ie>=2);let Se=null,Le={};const Fe=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),Pe=new qt().fromArray(Fe),nt=new qt().fromArray(Me);function Ye(_,z,k,Y){const G=new Uint8Array(4),K=i.createTexture();i.bindTexture(_,K),i.texParameteri(_,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(_,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<k;xe++)_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY?i.texImage3D(z,0,i.RGBA,1,1,Y,0,i.RGBA,i.UNSIGNED_BYTE,G):i.texImage2D(z+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,G);return K}const he={};he[i.TEXTURE_2D]=Ye(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=Ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=Ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=Ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(i.DEPTH_TEST),a.setFunc(as),_e(!1),Ee(Kl),de(i.CULL_FACE),Ae(dn);function de(_){l[_]!==!0&&(i.enable(_),l[_]=!0)}function Oe(_){l[_]!==!1&&(i.disable(_),l[_]=!1)}function ye(_,z){return u[_]!==z?(i.bindFramebuffer(_,z),u[_]=z,_===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=z),_===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=z),!0):!1}function Be(_,z){let k=d,Y=!1;if(_){k=f.get(z),k===void 0&&(k=[],f.set(z,k));const G=_.textures;if(k.length!==G.length||k[0]!==i.COLOR_ATTACHMENT0){for(let K=0,xe=G.length;K<xe;K++)k[K]=i.COLOR_ATTACHMENT0+K;k.length=G.length,Y=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,Y=!0);Y&&i.drawBuffers(k)}function ct(_){return m!==_?(i.useProgram(_),m=_,!0):!1}const yt={[kn]:i.FUNC_ADD,[Ph]:i.FUNC_SUBTRACT,[Dh]:i.FUNC_REVERSE_SUBTRACT};yt[Ih]=i.MIN,yt[Lh]=i.MAX;const W={[Ns]:i.ZERO,[Uh]:i.ONE,[Nh]:i.SRC_COLOR,[Va]:i.SRC_ALPHA,[Bh]:i.SRC_ALPHA_SATURATE,[Ga]:i.DST_COLOR,[Ha]:i.DST_ALPHA,[zh]:i.ONE_MINUS_SRC_COLOR,[ka]:i.ONE_MINUS_SRC_ALPHA,[Oh]:i.ONE_MINUS_DST_COLOR,[Fh]:i.ONE_MINUS_DST_ALPHA,[Vh]:i.CONSTANT_COLOR,[kh]:i.ONE_MINUS_CONSTANT_COLOR,[Hh]:i.CONSTANT_ALPHA,[Gh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ae(_,z,k,Y,G,K,xe,ce,it,Ve){if(_===dn){g===!0&&(Oe(i.BLEND),g=!1);return}if(g===!1&&(de(i.BLEND),g=!0),_!==mc){if(_!==x||Ve!==b){if((p!==kn||y!==kn)&&(i.blendEquation(i.FUNC_ADD),p=kn,y=kn),Ve)switch(_){case ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ba:i.blendFunc(i.ONE,i.ONE);break;case Ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ec:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",_);break}else switch(_){case ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ba:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ql:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ec:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",_);break}S=null,E=null,U=null,C=null,B.set(0,0,0),I=0,x=_,b=Ve}return}G=G||z,K=K||k,xe=xe||Y,(z!==p||G!==y)&&(i.blendEquationSeparate(yt[z],yt[G]),p=z,y=G),(k!==S||Y!==E||K!==U||xe!==C)&&(i.blendFuncSeparate(W[k],W[Y],W[K],W[xe]),S=k,E=Y,U=K,C=xe),(ce.equals(B)===!1||it!==I)&&(i.blendColor(ce.r,ce.g,ce.b,it),B.copy(ce),I=it),x=_,b=!1}function ve(_,z){_.side===Zt?Oe(i.CULL_FACE):de(i.CULL_FACE);let k=_.side===mn;z&&(k=!k),_e(k),_.blending===ss&&_.transparent===!1?Ae(dn):Ae(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),a.setFunc(_.depthFunc),a.setTest(_.depthTest),a.setMask(_.depthWrite),r.setMask(_.colorWrite);const Y=_.stencilWrite;o.setTest(Y),Y&&(o.setMask(_.stencilWriteMask),o.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),o.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),Ue(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(_){w!==_&&(_?i.frontFace(i.CW):i.frontFace(i.CCW),w=_)}function Ee(_){_!==Rh?(de(i.CULL_FACE),_!==H&&(_===Kl?i.cullFace(i.BACK):_===Ch?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),H=_}function Te(_){_!==Q&&(me&&i.lineWidth(_),Q=_)}function Ue(_,z,k){_?(de(i.POLYGON_OFFSET_FILL),(ne!==z||le!==k)&&(i.polygonOffset(z,k),ne=z,le=k)):Oe(i.POLYGON_OFFSET_FILL)}function ze(_){_?de(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function vt(_){_===void 0&&(_=i.TEXTURE0+ue-1),Se!==_&&(i.activeTexture(_),Se=_)}function gt(_,z,k){k===void 0&&(Se===null?k=i.TEXTURE0+ue-1:k=Se);let Y=Le[k];Y===void 0&&(Y={type:void 0,texture:void 0},Le[k]=Y),(Y.type!==_||Y.texture!==z)&&(Se!==k&&(i.activeTexture(k),Se=k),i.bindTexture(_,z||he[_]),Y.type=_,Y.texture=z)}function P(){const _=Le[Se];_!==void 0&&_.type!==void 0&&(i.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function ie(){try{i.compressedTexImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function L(){try{i.texSubImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function ae(){try{i.texSubImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function fe(){try{i.texStorage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function A(){try{i.texStorage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function D(){try{i.texImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function R(){try{i.texImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function N(_){Pe.equals(_)===!1&&(i.scissor(_.x,_.y,_.z,_.w),Pe.copy(_))}function Z(_){nt.equals(_)===!1&&(i.viewport(_.x,_.y,_.z,_.w),nt.copy(_))}function te(_,z){let k=c.get(z);k===void 0&&(k=new WeakMap,c.set(z,k));let Y=k.get(_);Y===void 0&&(Y=i.getUniformBlockIndex(z,_.name),k.set(_,Y))}function q(_,z){const Y=c.get(z).get(_);h.get(z)!==Y&&(i.uniformBlockBinding(z,Y,_.__bindingPointIndex),h.set(z,Y))}function v(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},Se=null,Le={},u={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,S=null,E=null,y=null,U=null,C=null,B=new pt(0,0,0),I=0,b=!1,w=null,H=null,Q=null,ne=null,le=null,Pe.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:Oe,bindFramebuffer:ye,drawBuffers:Be,useProgram:ct,setBlending:Ae,setMaterial:ve,setFlipSided:_e,setCullFace:Ee,setLineWidth:Te,setPolygonOffset:Ue,setScissorTest:ze,activeTexture:vt,bindTexture:gt,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:ie,texImage2D:D,texImage3D:R,updateUBOMapping:te,uniformBlockBinding:q,texStorage2D:fe,texStorage3D:A,texSubImage2D:L,texSubImage3D:ae,compressedTexSubImage2D:ee,compressedTexSubImage3D:Re,scissor:N,viewport:Z,reset:v}}function sx(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,l=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return d?new OffscreenCanvas(P,T):Co("canvas")}function g(P,T,ie){let L=1;const ae=gt(P);if((ae.width>ie||ae.height>ie)&&(L=ie/Math.max(ae.width,ae.height)),L<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ee=Math.floor(L*ae.width),Re=Math.floor(L*ae.height);u===void 0&&(u=m(ee,Re));const fe=T?m(ee,Re):u;return fe.width=ee,fe.height=Re,fe.getContext("2d").drawImage(P,0,0,ee,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ee+"x"+Re+")."),fe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),P;return P}function x(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(P,T,ie,L,ae=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ee=T;if(T===i.RED&&(ie===i.FLOAT&&(ee=i.R32F),ie===i.HALF_FLOAT&&(ee=i.R16F),ie===i.UNSIGNED_BYTE&&(ee=i.R8)),T===i.RED_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ee=i.R8UI),ie===i.UNSIGNED_SHORT&&(ee=i.R16UI),ie===i.UNSIGNED_INT&&(ee=i.R32UI),ie===i.BYTE&&(ee=i.R8I),ie===i.SHORT&&(ee=i.R16I),ie===i.INT&&(ee=i.R32I)),T===i.RG&&(ie===i.FLOAT&&(ee=i.RG32F),ie===i.HALF_FLOAT&&(ee=i.RG16F),ie===i.UNSIGNED_BYTE&&(ee=i.RG8)),T===i.RG_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ee=i.RG8UI),ie===i.UNSIGNED_SHORT&&(ee=i.RG16UI),ie===i.UNSIGNED_INT&&(ee=i.RG32UI),ie===i.BYTE&&(ee=i.RG8I),ie===i.SHORT&&(ee=i.RG16I),ie===i.INT&&(ee=i.RG32I)),T===i.RGB_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),ie===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),ie===i.UNSIGNED_INT&&(ee=i.RGB32UI),ie===i.BYTE&&(ee=i.RGB8I),ie===i.SHORT&&(ee=i.RGB16I),ie===i.INT&&(ee=i.RGB32I)),T===i.RGBA_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),ie===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),ie===i.UNSIGNED_INT&&(ee=i.RGBA32UI),ie===i.BYTE&&(ee=i.RGBA8I),ie===i.SHORT&&(ee=i.RGBA16I),ie===i.INT&&(ee=i.RGBA32I)),T===i.RGB&&(ie===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),ie===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),T===i.RGBA){const Re=ae?yr:Ot.getTransfer(L);ie===i.FLOAT&&(ee=i.RGBA32F),ie===i.HALF_FLOAT&&(ee=i.RGBA16F),ie===i.UNSIGNED_BYTE&&(ee=Re===Gt?i.SRGB8_ALPHA8:i.RGBA8),ie===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),ie===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(P,T){let ie;return P?T===null||T===Vi||T===cs?ie=i.DEPTH24_STENCIL8:T===Hn?ie=i.DEPTH32F_STENCIL8:T===ks&&(ie=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Vi||T===cs?ie=i.DEPTH_COMPONENT24:T===Hn?ie=i.DEPTH_COMPONENT32F:T===ks&&(ie=i.DEPTH_COMPONENT16),ie}function U(P,T){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==Sn&&P.minFilter!==On?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){const T=P.target;T.removeEventListener("dispose",C),I(T),T.isVideoTexture&&l.delete(T)}function B(P){const T=P.target;T.removeEventListener("dispose",B),w(T)}function I(P){const T=n.get(P);if(T.__webglInit===void 0)return;const ie=P.source,L=f.get(ie);if(L){const ae=L[T.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&b(P),Object.keys(L).length===0&&f.delete(ie)}n.remove(P)}function b(P){const T=n.get(P);i.deleteTexture(T.__webglTexture);const ie=P.source,L=f.get(ie);delete L[T.__cacheKey],a.memory.textures--}function w(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(T.__webglFramebuffer[L]))for(let ae=0;ae<T.__webglFramebuffer[L].length;ae++)i.deleteFramebuffer(T.__webglFramebuffer[L][ae]);else i.deleteFramebuffer(T.__webglFramebuffer[L]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[L])}else{if(Array.isArray(T.__webglFramebuffer))for(let L=0;L<T.__webglFramebuffer.length;L++)i.deleteFramebuffer(T.__webglFramebuffer[L]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let L=0;L<T.__webglColorRenderbuffer.length;L++)T.__webglColorRenderbuffer[L]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[L]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ie=P.textures;for(let L=0,ae=ie.length;L<ae;L++){const ee=n.get(ie[L]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(ie[L])}n.remove(P)}let H=0;function Q(){H=0}function ne(){const P=H;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),H+=1,P}function le(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ue(P,T){const ie=n.get(P);if(P.isVideoTexture&&ze(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&ie.__version!==P.version){const L=P.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(L.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{he(ie,P,T);return}}else P.isExternalTexture&&(ie.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture,i.TEXTURE0+T)}function me(P,T){const ie=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ie.__version!==P.version){he(ie,P,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ie.__webglTexture,i.TEXTURE0+T)}function Ie(P,T){const ie=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ie.__version!==P.version){he(ie,P,T);return}t.bindTexture(i.TEXTURE_3D,ie.__webglTexture,i.TEXTURE0+T)}function oe(P,T){const ie=n.get(P);if(P.version>0&&ie.__version!==P.version){de(ie,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture,i.TEXTURE0+T)}const Se={[Pn]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},Le={[Sn]:i.NEAREST,[qh]:i.NEAREST_MIPMAP_NEAREST,[hr]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[Na]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},Fe={[Jh]:i.NEVER,[nf]:i.ALWAYS,[$h]:i.LESS,[Pc]:i.LEQUAL,[Kh]:i.EQUAL,[tf]:i.GEQUAL,[Qh]:i.GREATER,[ef]:i.NOTEQUAL};function Me(P,T){if(T.type===Hn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===On||T.magFilter===Na||T.magFilter===hr||T.magFilter===Ei||T.minFilter===On||T.minFilter===Na||T.minFilter===hr||T.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Se[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Se[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Se[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Le[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Le[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Fe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Sn||T.minFilter!==hr&&T.minFilter!==Ei||T.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Pe(P,T){let ie=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",C));const L=T.source;let ae=f.get(L);ae===void 0&&(ae={},f.set(L,ae));const ee=le(T);if(ee!==P.__cacheKey){ae[ee]===void 0&&(ae[ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ie=!0),ae[ee].usedTimes++;const Re=ae[P.__cacheKey];Re!==void 0&&(ae[P.__cacheKey].usedTimes--,Re.usedTimes===0&&b(T)),P.__cacheKey=ee,P.__webglTexture=ae[ee].texture}return ie}function nt(P,T,ie){return Math.floor(Math.floor(P/ie)/T)}function Ye(P,T,ie,L){const ee=P.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,ie,L,T.data);else{ee.sort((R,N)=>R.start-N.start);let Re=0;for(let R=1;R<ee.length;R++){const N=ee[Re],Z=ee[R],te=N.start+N.count,q=nt(Z.start,T.width,4),v=nt(N.start,T.width,4);Z.start<=te+1&&q===v&&nt(Z.start+Z.count-1,T.width,4)===q?N.count=Math.max(N.count,Z.start+Z.count-N.start):(++Re,ee[Re]=Z)}ee.length=Re+1;const fe=i.getParameter(i.UNPACK_ROW_LENGTH),A=i.getParameter(i.UNPACK_SKIP_PIXELS),D=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let R=0,N=ee.length;R<N;R++){const Z=ee[R],te=Math.floor(Z.start/4),q=Math.ceil(Z.count/4),v=te%T.width,_=Math.floor(te/T.width),z=q,k=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,v),i.pixelStorei(i.UNPACK_SKIP_ROWS,_),t.texSubImage2D(i.TEXTURE_2D,0,v,_,z,k,ie,L,T.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,fe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,A),i.pixelStorei(i.UNPACK_SKIP_ROWS,D)}}function he(P,T,ie){let L=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(L=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(L=i.TEXTURE_3D);const ae=Pe(P,T),ee=T.source;t.bindTexture(L,P.__webglTexture,i.TEXTURE0+ie);const Re=n.get(ee);if(ee.version!==Re.__version||ae===!0){t.activeTexture(i.TEXTURE0+ie);const fe=Ot.getPrimaries(Ot.workingColorSpace),A=T.colorSpace===yi?null:Ot.getPrimaries(T.colorSpace),D=T.colorSpace===yi||fe===A?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,D);let R=g(T.image,!1,s.maxTextureSize);R=vt(T,R);const N=r.convert(T.format,T.colorSpace),Z=r.convert(T.type);let te=E(T.internalFormat,N,Z,T.colorSpace,T.isVideoTexture);Me(L,T);let q;const v=T.mipmaps,_=T.isVideoTexture!==!0,z=Re.__version===void 0||ae===!0,k=ee.dataReady,Y=U(T,R);if(T.isDepthTexture)te=y(T.format===us,T.type),z&&(_?t.texStorage2D(i.TEXTURE_2D,1,te,R.width,R.height):t.texImage2D(i.TEXTURE_2D,0,te,R.width,R.height,0,N,Z,null));else if(T.isDataTexture)if(v.length>0){_&&z&&t.texStorage2D(i.TEXTURE_2D,Y,te,v[0].width,v[0].height);for(let G=0,K=v.length;G<K;G++)q=v[G],_?k&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,q.width,q.height,N,Z,q.data):t.texImage2D(i.TEXTURE_2D,G,te,q.width,q.height,0,N,Z,q.data);T.generateMipmaps=!1}else _?(z&&t.texStorage2D(i.TEXTURE_2D,Y,te,R.width,R.height),k&&Ye(T,R,N,Z)):t.texImage2D(i.TEXTURE_2D,0,te,R.width,R.height,0,N,Z,R.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){_&&z&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Y,te,v[0].width,v[0].height,R.depth);for(let G=0,K=v.length;G<K;G++)if(q=v[G],T.format!==Cn)if(N!==null)if(_){if(k)if(T.layerUpdates.size>0){const xe=ju(q.width,q.height,T.format,T.type);for(const ce of T.layerUpdates){const it=q.data.subarray(ce*xe/q.data.BYTES_PER_ELEMENT,(ce+1)*xe/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,ce,q.width,q.height,1,N,it)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,q.width,q.height,R.depth,N,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,te,q.width,q.height,R.depth,0,q.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,q.width,q.height,R.depth,N,Z,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,G,te,q.width,q.height,R.depth,0,N,Z,q.data)}else{_&&z&&t.texStorage2D(i.TEXTURE_2D,Y,te,v[0].width,v[0].height);for(let G=0,K=v.length;G<K;G++)q=v[G],T.format!==Cn?N!==null?_?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,q.width,q.height,N,q.data):t.compressedTexImage2D(i.TEXTURE_2D,G,te,q.width,q.height,0,q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_?k&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,q.width,q.height,N,Z,q.data):t.texImage2D(i.TEXTURE_2D,G,te,q.width,q.height,0,N,Z,q.data)}else if(T.isDataArrayTexture)if(_){if(z&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Y,te,R.width,R.height,R.depth),k)if(T.layerUpdates.size>0){const G=ju(R.width,R.height,T.format,T.type);for(const K of T.layerUpdates){const xe=R.data.subarray(K*G/R.data.BYTES_PER_ELEMENT,(K+1)*G/R.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,R.width,R.height,1,N,Z,xe)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,R.width,R.height,R.depth,N,Z,R.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,R.width,R.height,R.depth,0,N,Z,R.data);else if(T.isData3DTexture)_?(z&&t.texStorage3D(i.TEXTURE_3D,Y,te,R.width,R.height,R.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,R.width,R.height,R.depth,N,Z,R.data)):t.texImage3D(i.TEXTURE_3D,0,te,R.width,R.height,R.depth,0,N,Z,R.data);else if(T.isFramebufferTexture){if(z)if(_)t.texStorage2D(i.TEXTURE_2D,Y,te,R.width,R.height);else{let G=R.width,K=R.height;for(let xe=0;xe<Y;xe++)t.texImage2D(i.TEXTURE_2D,xe,te,G,K,0,N,Z,null),G>>=1,K>>=1}}else if(v.length>0){if(_&&z){const G=gt(v[0]);t.texStorage2D(i.TEXTURE_2D,Y,te,G.width,G.height)}for(let G=0,K=v.length;G<K;G++)q=v[G],_?k&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,N,Z,q):t.texImage2D(i.TEXTURE_2D,G,te,N,Z,q);T.generateMipmaps=!1}else if(_){if(z){const G=gt(R);t.texStorage2D(i.TEXTURE_2D,Y,te,G.width,G.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,N,Z,R)}else t.texImage2D(i.TEXTURE_2D,0,te,N,Z,R);x(T)&&p(L),Re.__version=ee.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function de(P,T,ie){if(T.image.length!==6)return;const L=Pe(P,T),ae=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+ie);const ee=n.get(ae);if(ae.version!==ee.__version||L===!0){t.activeTexture(i.TEXTURE0+ie);const Re=Ot.getPrimaries(Ot.workingColorSpace),fe=T.colorSpace===yi?null:Ot.getPrimaries(T.colorSpace),A=T.colorSpace===yi||Re===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,A);const D=T.isCompressedTexture||T.image[0].isCompressedTexture,R=T.image[0]&&T.image[0].isDataTexture,N=[];for(let K=0;K<6;K++)!D&&!R?N[K]=g(T.image[K],!0,s.maxCubemapSize):N[K]=R?T.image[K].image:T.image[K],N[K]=vt(T,N[K]);const Z=N[0],te=r.convert(T.format,T.colorSpace),q=r.convert(T.type),v=E(T.internalFormat,te,q,T.colorSpace),_=T.isVideoTexture!==!0,z=ee.__version===void 0||L===!0,k=ae.dataReady;let Y=U(T,Z);Me(i.TEXTURE_CUBE_MAP,T);let G;if(D){_&&z&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Y,v,Z.width,Z.height);for(let K=0;K<6;K++){G=N[K].mipmaps;for(let xe=0;xe<G.length;xe++){const ce=G[xe];T.format!==Cn?te!==null?_?k&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,0,0,ce.width,ce.height,te,ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,v,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,0,0,ce.width,ce.height,te,q,ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,v,ce.width,ce.height,0,te,q,ce.data)}}}else{if(G=T.mipmaps,_&&z){G.length>0&&Y++;const K=gt(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Y,v,K.width,K.height)}for(let K=0;K<6;K++)if(R){_?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,N[K].width,N[K].height,te,q,N[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,v,N[K].width,N[K].height,0,te,q,N[K].data);for(let xe=0;xe<G.length;xe++){const it=G[xe].image[K].image;_?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,0,0,it.width,it.height,te,q,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,v,it.width,it.height,0,te,q,it.data)}}else{_?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,te,q,N[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,v,te,q,N[K]);for(let xe=0;xe<G.length;xe++){const ce=G[xe];_?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,0,0,te,q,ce.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,v,te,q,ce.image[K])}}}x(T)&&p(i.TEXTURE_CUBE_MAP),ee.__version=ae.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Oe(P,T,ie,L,ae,ee){const Re=r.convert(ie.format,ie.colorSpace),fe=r.convert(ie.type),A=E(ie.internalFormat,Re,fe,ie.colorSpace),D=n.get(T),R=n.get(ie);if(R.__renderTarget=T,!D.__hasExternalTextures){const N=Math.max(1,T.width>>ee),Z=Math.max(1,T.height>>ee);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,ee,A,N,Z,T.depth,0,Re,fe,null):t.texImage2D(ae,ee,A,N,Z,0,Re,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Ue(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,L,ae,R.__webglTexture,0,Te(T)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,L,ae,R.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(P,T,ie){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){const L=T.depthTexture,ae=L&&L.isDepthTexture?L.type:null,ee=y(T.stencilBuffer,ae),Re=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=Te(T);Ue(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,ee,T.width,T.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,ee,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ee,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,P)}else{const L=T.textures;for(let ae=0;ae<L.length;ae++){const ee=L[ae],Re=r.convert(ee.format,ee.colorSpace),fe=r.convert(ee.type),A=E(ee.internalFormat,Re,fe,ee.colorSpace),D=Te(T);ie&&Ue(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,D,A,T.width,T.height):Ue(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,D,A,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,A,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const L=n.get(T.depthTexture);L.__renderTarget=T,(!L.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ue(T.depthTexture,0);const ae=L.__webglTexture,ee=Te(T);if(T.depthTexture.format===Hs)Ue(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(T.depthTexture.format===us)Ue(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function ct(P){const T=n.get(P),ie=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const L=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),L){const ae=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,L.removeEventListener("dispose",ae)};L.addEventListener("dispose",ae),T.__depthDisposeCallback=ae}T.__boundDepthTexture=L}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");const L=P.texture.mipmaps;L&&L.length>0?Be(T.__webglFramebuffer[0],P):Be(T.__webglFramebuffer,P)}else if(ie){T.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[L]),T.__webglDepthbuffer[L]===void 0)T.__webglDepthbuffer[L]=i.createRenderbuffer(),ye(T.__webglDepthbuffer[L],P,!1);else{const ae=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer[L];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ee)}}else{const L=P.texture.mipmaps;if(L&&L.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ye(T.__webglDepthbuffer,P,!1);else{const ae=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(P,T,ie){const L=n.get(P);T!==void 0&&Oe(L.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ie!==void 0&&ct(P)}function W(P){const T=P.texture,ie=n.get(P),L=n.get(T);P.addEventListener("dispose",B);const ae=P.textures,ee=P.isWebGLCubeRenderTarget===!0,Re=ae.length>1;if(Re||(L.__webglTexture===void 0&&(L.__webglTexture=i.createTexture()),L.__version=T.version,a.memory.textures++),ee){ie.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(T.mipmaps&&T.mipmaps.length>0){ie.__webglFramebuffer[fe]=[];for(let A=0;A<T.mipmaps.length;A++)ie.__webglFramebuffer[fe][A]=i.createFramebuffer()}else ie.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){ie.__webglFramebuffer=[];for(let fe=0;fe<T.mipmaps.length;fe++)ie.__webglFramebuffer[fe]=i.createFramebuffer()}else ie.__webglFramebuffer=i.createFramebuffer();if(Re)for(let fe=0,A=ae.length;fe<A;fe++){const D=n.get(ae[fe]);D.__webglTexture===void 0&&(D.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Ue(P)===!1){ie.__webglMultisampledFramebuffer=i.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let fe=0;fe<ae.length;fe++){const A=ae[fe];ie.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ie.__webglColorRenderbuffer[fe]);const D=r.convert(A.format,A.colorSpace),R=r.convert(A.type),N=E(A.internalFormat,D,R,A.colorSpace,P.isXRRenderTarget===!0),Z=Te(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,N,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,ie.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(ie.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(ie.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture),Me(i.TEXTURE_CUBE_MAP,T);for(let fe=0;fe<6;fe++)if(T.mipmaps&&T.mipmaps.length>0)for(let A=0;A<T.mipmaps.length;A++)Oe(ie.__webglFramebuffer[fe][A],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,A);else Oe(ie.__webglFramebuffer[fe],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);x(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let fe=0,A=ae.length;fe<A;fe++){const D=ae[fe],R=n.get(D);let N=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,R.__webglTexture),Me(N,D),Oe(ie.__webglFramebuffer,P,D,i.COLOR_ATTACHMENT0+fe,N,0),x(D)&&p(N)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(fe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,L.__webglTexture),Me(fe,T),T.mipmaps&&T.mipmaps.length>0)for(let A=0;A<T.mipmaps.length;A++)Oe(ie.__webglFramebuffer[A],P,T,i.COLOR_ATTACHMENT0,fe,A);else Oe(ie.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,fe,0);x(T)&&p(fe),t.unbindTexture()}P.depthBuffer&&ct(P)}function Ae(P){const T=P.textures;for(let ie=0,L=T.length;ie<L;ie++){const ae=T[ie];if(x(ae)){const ee=S(P),Re=n.get(ae).__webglTexture;t.bindTexture(ee,Re),p(ee),t.unbindTexture()}}}const ve=[],_e=[];function Ee(P){if(P.samples>0){if(Ue(P)===!1){const T=P.textures,ie=P.width,L=P.height;let ae=i.COLOR_BUFFER_BIT;const ee=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(P),fe=T.length>1;if(fe)for(let D=0;D<T.length;D++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);const A=P.texture.mipmaps;A&&A.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let D=0;D<T.length;D++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[D]);const R=n.get(T[D]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,ie,L,0,0,ie,L,ae,i.NEAREST),h===!0&&(ve.length=0,_e.length=0,ve.push(i.COLOR_ATTACHMENT0+D),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ve.push(ee),_e.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,_e)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let D=0;D<T.length;D++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.RENDERBUFFER,Re.__webglColorRenderbuffer[D]);const R=n.get(T[D]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.TEXTURE_2D,R,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&h){const T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Te(P){return Math.min(s.maxSamples,P.samples)}function Ue(P){const T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ze(P){const T=a.render.frame;l.get(P)!==T&&(l.set(P,T),P.update())}function vt(P,T){const ie=P.colorSpace,L=P.format,ae=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||ie!==ki&&ie!==yi&&(Ot.getTransfer(ie)===Gt?(L!==Cn||ae!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),T}function gt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=Q,this.setTexture2D=ue,this.setTexture2DArray=me,this.setTexture3D=Ie,this.setTextureCube=oe,this.rebindTextures=yt,this.setupRenderTarget=W,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=Ue}function Hf(i,e){function t(n,s=yi){let r;const a=Ot.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===Ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Go)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ec)return i.BYTE;if(n===bc)return i.SHORT;if(n===ks)return i.UNSIGNED_SHORT;if(n===ko)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===Ac)return i.ALPHA;if(n===Rc)return i.RGB;if(n===Cn)return i.RGBA;if(n===Hs)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===Wo)return i.RED;if(n===Xo)return i.RED_INTEGER;if(n===Cc)return i.RG;if(n===qo)return i.RG_INTEGER;if(n===Yo)return i.RGBA_INTEGER;if(n===pr||n===mr||n===gr||n===xr)if(a===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===eo||n===to||n===no)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===no)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===io||n===so||n===ro)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===io||n===so)return a===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ro)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ao||n===oo||n===lo||n===co||n===uo||n===ho||n===fo||n===po||n===mo||n===go||n===xo||n===vo||n===_o||n===Mo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ao)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oo)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lo)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===co)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uo)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ho)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fo)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===po)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mo)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===go)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xo)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vo)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_o)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mo)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===So||n===yo||n===Eo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===So)return a===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Eo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bo||n===To||n===wo||n===Ao)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===To)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ax=`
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

}`;class ox{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Bc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new en({vertexShader:rx,fragmentShader:ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lx extends Hi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",h=1,c=null,l=null,u=null,f=null,d=null,m=null;const g=typeof XRWebGLBinding<"u",x=new ox,p={},S=t.getContextAttributes();let E=null,y=null;const U=[],C=[],B=new Ne;let I=null;const b=new Fn;b.viewport=new qt;const w=new Fn;w.viewport=new qt;const H=[b,w],Q=new Nf;let ne=null,le=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(he){let de=U[he];return de===void 0&&(de=new za,U[he]=de),de.getTargetRaySpace()},this.getControllerGrip=function(he){let de=U[he];return de===void 0&&(de=new za,U[he]=de),de.getGripSpace()},this.getHand=function(he){let de=U[he];return de===void 0&&(de=new za,U[he]=de),de.getHandSpace()};function ue(he){const de=C.indexOf(he.inputSource);if(de===-1)return;const Oe=U[de];Oe!==void 0&&(Oe.update(he.inputSource,he.frame,c||a),Oe.dispatchEvent({type:he.type,data:he.inputSource}))}function me(){s.removeEventListener("select",ue),s.removeEventListener("selectstart",ue),s.removeEventListener("selectend",ue),s.removeEventListener("squeeze",ue),s.removeEventListener("squeezestart",ue),s.removeEventListener("squeezeend",ue),s.removeEventListener("end",me),s.removeEventListener("inputsourceschange",Ie);for(let he=0;he<U.length;he++){const de=C[he];de!==null&&(C[he]=null,U[he].disconnect(de))}ne=null,le=null,x.reset();for(const he in p)delete p[he];e.setRenderTarget(E),d=null,f=null,u=null,s=null,y=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(he){r=he,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(he){o=he,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(he){c=he},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(he){if(s=he,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",ue),s.addEventListener("selectstart",ue),s.addEventListener("selectend",ue),s.addEventListener("squeeze",ue),s.addEventListener("squeezestart",ue),s.addEventListener("squeezeend",ue),s.addEventListener("end",me),s.addEventListener("inputsourceschange",Ie),S.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(B),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Oe=null,ye=null,Be=null;S.depth&&(Be=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Oe=S.stencil?us:Hs,ye=S.stencil?cs:Vi);const ct={colorFormat:t.RGBA8,depthFormat:Be,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ct),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new bn(f.textureWidth,f.textureHeight,{format:Cn,type:Wn,depthTexture:new Qo(f.textureWidth,f.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,Oe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Oe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new bn(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),c=null,a=await s.requestReferenceSpace(o),Ye.setContext(s),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Ie(he){for(let de=0;de<he.removed.length;de++){const Oe=he.removed[de],ye=C.indexOf(Oe);ye>=0&&(C[ye]=null,U[ye].disconnect(Oe))}for(let de=0;de<he.added.length;de++){const Oe=he.added[de];let ye=C.indexOf(Oe);if(ye===-1){for(let ct=0;ct<U.length;ct++)if(ct>=C.length){C.push(Oe),ye=ct;break}else if(C[ct]===null){C[ct]=Oe,ye=ct;break}if(ye===-1)break}const Be=U[ye];Be&&Be.connect(Oe)}}const oe=new X,Se=new X;function Le(he,de,Oe){oe.setFromMatrixPosition(de.matrixWorld),Se.setFromMatrixPosition(Oe.matrixWorld);const ye=oe.distanceTo(Se),Be=de.projectionMatrix.elements,ct=Oe.projectionMatrix.elements,yt=Be[14]/(Be[10]-1),W=Be[14]/(Be[10]+1),Ae=(Be[9]+1)/Be[5],ve=(Be[9]-1)/Be[5],_e=(Be[8]-1)/Be[0],Ee=(ct[8]+1)/ct[0],Te=yt*_e,Ue=yt*Ee,ze=ye/(-_e+Ee),vt=ze*-_e;if(de.matrixWorld.decompose(he.position,he.quaternion,he.scale),he.translateX(vt),he.translateZ(ze),he.matrixWorld.compose(he.position,he.quaternion,he.scale),he.matrixWorldInverse.copy(he.matrixWorld).invert(),Be[10]===-1)he.projectionMatrix.copy(de.projectionMatrix),he.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{const gt=yt+ze,P=W+ze,T=Te-vt,ie=Ue+(ye-vt),L=Ae*W/P*gt,ae=ve*W/P*gt;he.projectionMatrix.makePerspective(T,ie,L,ae,gt,P),he.projectionMatrixInverse.copy(he.projectionMatrix).invert()}}function Fe(he,de){de===null?he.matrixWorld.copy(he.matrix):he.matrixWorld.multiplyMatrices(de.matrixWorld,he.matrix),he.matrixWorldInverse.copy(he.matrixWorld).invert()}this.updateCamera=function(he){if(s===null)return;let de=he.near,Oe=he.far;x.texture!==null&&(x.depthNear>0&&(de=x.depthNear),x.depthFar>0&&(Oe=x.depthFar)),Q.near=w.near=b.near=de,Q.far=w.far=b.far=Oe,(ne!==Q.near||le!==Q.far)&&(s.updateRenderState({depthNear:Q.near,depthFar:Q.far}),ne=Q.near,le=Q.far),Q.layers.mask=he.layers.mask|6,b.layers.mask=Q.layers.mask&3,w.layers.mask=Q.layers.mask&5;const ye=he.parent,Be=Q.cameras;Fe(Q,ye);for(let ct=0;ct<Be.length;ct++)Fe(Be[ct],ye);Be.length===2?Le(Q,b,w):Q.projectionMatrix.copy(b.projectionMatrix),Me(he,Q,ye)};function Me(he,de,Oe){Oe===null?he.matrix.copy(de.matrixWorld):(he.matrix.copy(Oe.matrixWorld),he.matrix.invert(),he.matrix.multiply(de.matrixWorld)),he.matrix.decompose(he.position,he.quaternion,he.scale),he.updateMatrixWorld(!0),he.projectionMatrix.copy(de.projectionMatrix),he.projectionMatrixInverse.copy(de.projectionMatrixInverse),he.isPerspectiveCamera&&(he.fov=br*2*Math.atan(1/he.projectionMatrix.elements[5]),he.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(f===null&&d===null))return h},this.setFoveation=function(he){h=he,f!==null&&(f.fixedFoveation=he),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=he)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(Q)},this.getCameraTexture=function(he){return p[he]};let Pe=null;function nt(he,de){if(l=de.getViewerPose(c||a),m=de,l!==null){const Oe=l.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ye=!1;Oe.length!==Q.cameras.length&&(Q.cameras.length=0,ye=!0);for(let W=0;W<Oe.length;W++){const Ae=Oe[W];let ve=null;if(d!==null)ve=d.getViewport(Ae);else{const Ee=u.getViewSubImage(f,Ae);ve=Ee.viewport,W===0&&(e.setRenderTargetTextures(y,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(y))}let _e=H[W];_e===void 0&&(_e=new Fn,_e.layers.enable(W),_e.viewport=new qt,H[W]=_e),_e.matrix.fromArray(Ae.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(Ae.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(ve.x,ve.y,ve.width,ve.height),W===0&&(Q.matrix.copy(_e.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),ye===!0&&Q.cameras.push(_e)}const Be=s.enabledFeatures;if(Be&&Be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();const W=u.getDepthInformation(Oe[0]);W&&W.isValid&&W.texture&&x.init(W,s.renderState)}if(Be&&Be.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let W=0;W<Oe.length;W++){const Ae=Oe[W].camera;if(Ae){let ve=p[Ae];ve||(ve=new Bc,p[Ae]=ve);const _e=u.getCameraImage(Ae);ve.sourceTexture=_e}}}}for(let Oe=0;Oe<U.length;Oe++){const ye=C[Oe],Be=U[Oe];ye!==null&&Be!==void 0&&Be.update(ye,de,c||a)}Pe&&Pe(he,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),m=null}const Ye=new Ff;Ye.setAnimationLoop(nt),this.setAnimationLoop=function(he){Pe=he},this.dispose=function(){}}}const Ji=new Xn,cx=new Ft;function ux(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,hf(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,S,E,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),l(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,y)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?h(x,p,S,E):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===mn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===mn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const S=e.get(p),E=S.envMap,y=S.envMapRotation;E&&(x.envMap.value=E,Ji.copy(y),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),x.envMapRotation.value.setFromMatrix4(cx.makeRotationFromEuler(Ji)),x.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function h(x,p,S,E){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*S,x.scale.value=E*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,S){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){const S=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hx(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(S,E){const y=E.program;n.uniformBlockBinding(S,y)}function c(S,E){let y=s[S.id];y===void 0&&(m(S),y=l(S),s[S.id]=y,S.addEventListener("dispose",x));const U=E.program;n.updateUBOMapping(S,U);const C=e.render.frame;r[S.id]!==C&&(f(S),r[S.id]=C)}function l(S){const E=u();S.__bindingPointIndex=E;const y=i.createBuffer(),U=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,U,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,y),y}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const E=s[S.id],y=S.uniforms,U=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let C=0,B=y.length;C<B;C++){const I=Array.isArray(y[C])?y[C]:[y[C]];for(let b=0,w=I.length;b<w;b++){const H=I[b];if(d(H,C,b,U)===!0){const Q=H.__offset,ne=Array.isArray(H.value)?H.value:[H.value];let le=0;for(let ue=0;ue<ne.length;ue++){const me=ne[ue],Ie=g(me);typeof me=="number"||typeof me=="boolean"?(H.__data[0]=me,i.bufferSubData(i.UNIFORM_BUFFER,Q+le,H.__data)):me.isMatrix3?(H.__data[0]=me.elements[0],H.__data[1]=me.elements[1],H.__data[2]=me.elements[2],H.__data[3]=0,H.__data[4]=me.elements[3],H.__data[5]=me.elements[4],H.__data[6]=me.elements[5],H.__data[7]=0,H.__data[8]=me.elements[6],H.__data[9]=me.elements[7],H.__data[10]=me.elements[8],H.__data[11]=0):(me.toArray(H.__data,le),le+=Ie.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Q,H.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,E,y,U){const C=S.value,B=E+"_"+y;if(U[B]===void 0)return typeof C=="number"||typeof C=="boolean"?U[B]=C:U[B]=C.clone(),!0;{const I=U[B];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return U[B]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function m(S){const E=S.uniforms;let y=0;const U=16;for(let B=0,I=E.length;B<I;B++){const b=Array.isArray(E[B])?E[B]:[E[B]];for(let w=0,H=b.length;w<H;w++){const Q=b[w],ne=Array.isArray(Q.value)?Q.value:[Q.value];for(let le=0,ue=ne.length;le<ue;le++){const me=ne[le],Ie=g(me),oe=y%U,Se=oe%Ie.boundary,Le=oe+Se;y+=Se,Le!==0&&U-Le<Ie.storage&&(y+=U-Le),Q.__data=new Float32Array(Ie.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=y,y+=Ie.storage}}}const C=y%U;return C>0&&(y+=U-C),S.__size=y,S.__cache={},this}function g(S){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),E}function x(S){const E=S.target;E.removeEventListener("dispose",x);const y=a.indexOf(E.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:h,update:c,dispose:p}}class fx{constructor(e={}){const{canvas:t=af(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),g=new Int32Array(4);let x=null,p=null;const S=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let U=!1;this._outputColorSpace=Xt;let C=0,B=0,I=null,b=-1,w=null;const H=new qt,Q=new qt;let ne=null;const le=new pt(0);let ue=0,me=t.width,Ie=t.height,oe=1,Se=null,Le=null;const Fe=new qt(0,0,me,Ie),Me=new qt(0,0,me,Ie);let Pe=!1;const nt=new $o;let Ye=!1,he=!1;const de=new Ft,Oe=new X,ye=new qt,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function yt(){return I===null?oe:1}let W=n;function Ae(M,F){return t.getContext(M,F)}try{const M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",k,!1),t.addEventListener("webglcontextrestored",Y,!1),t.addEventListener("webglcontextcreationerror",G,!1),W===null){const F="webgl2";if(W=Ae(F,M),W===null)throw Ae(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let ve,_e,Ee,Te,Ue,ze,vt,gt,P,T,ie,L,ae,ee,Re,fe,A,D,R,N,Z,te,q,v;function _(){ve=new Eg(W),ve.init(),te=new Hf(W,ve),_e=new gg(W,ve,e,te),Ee=new ix(W,ve),_e.reversedDepthBuffer&&f&&Ee.buffers.depth.setReversed(!0),Te=new wg(W),Ue=new W1,ze=new sx(W,ve,Ee,Ue,_e,te,Te),vt=new vg(y),gt=new yg(y),P=new Ip(W),q=new pg(W,P),T=new bg(W,P,Te,q),ie=new Rg(W,T,P,Te),R=new Ag(W,_e,ze),fe=new xg(Ue),L=new G1(y,vt,gt,ve,_e,q,fe),ae=new ux(y,Ue),ee=new q1,Re=new K1(ve),D=new dg(y,vt,gt,Ee,ie,d,h),A=new tx(y,ie,_e),v=new hx(W,Te,_e,Ee),N=new mg(W,ve,Te),Z=new Tg(W,ve,Te),Te.programs=L.programs,y.capabilities=_e,y.extensions=ve,y.properties=Ue,y.renderLists=ee,y.shadowMap=A,y.state=Ee,y.info=Te}_();const z=new lx(y,W);this.xr=z,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const M=ve.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=ve.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(M){M!==void 0&&(oe=M,this.setSize(me,Ie,!1))},this.getSize=function(M){return M.set(me,Ie)},this.setSize=function(M,F,J=!0){if(z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}me=M,Ie=F,t.width=Math.floor(M*oe),t.height=Math.floor(F*oe),J===!0&&(t.style.width=M+"px",t.style.height=F+"px"),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(me*oe,Ie*oe).floor()},this.setDrawingBufferSize=function(M,F,J){me=M,Ie=F,oe=J,t.width=Math.floor(M*J),t.height=Math.floor(F*J),this.setViewport(0,0,M,F)},this.getCurrentViewport=function(M){return M.copy(H)},this.getViewport=function(M){return M.copy(Fe)},this.setViewport=function(M,F,J,j){M.isVector4?Fe.set(M.x,M.y,M.z,M.w):Fe.set(M,F,J,j),Ee.viewport(H.copy(Fe).multiplyScalar(oe).round())},this.getScissor=function(M){return M.copy(Me)},this.setScissor=function(M,F,J,j){M.isVector4?Me.set(M.x,M.y,M.z,M.w):Me.set(M,F,J,j),Ee.scissor(Q.copy(Me).multiplyScalar(oe).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(M){Ee.setScissorTest(Pe=M)},this.setOpaqueSort=function(M){Se=M},this.setTransparentSort=function(M){Le=M},this.getClearColor=function(M){return M.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,J=!0){let j=0;if(M){let V=!1;if(I!==null){const O=I.texture.format;V=O===Yo||O===qo||O===Xo}if(V){const O=I.texture.type,$=O===Wn||O===Vi||O===ks||O===cs||O===Ho||O===Go,se=D.getClearColor(),re=D.getClearAlpha(),be=se.r,we=se.g,De=se.b;$?(m[0]=be,m[1]=we,m[2]=De,m[3]=re,W.clearBufferuiv(W.COLOR,0,m)):(g[0]=be,g[1]=we,g[2]=De,g[3]=re,W.clearBufferiv(W.COLOR,0,g))}else j|=W.COLOR_BUFFER_BIT}F&&(j|=W.DEPTH_BUFFER_BIT),J&&(j|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",k,!1),t.removeEventListener("webglcontextrestored",Y,!1),t.removeEventListener("webglcontextcreationerror",G,!1),D.dispose(),ee.dispose(),Re.dispose(),Ue.dispose(),vt.dispose(),gt.dispose(),ie.dispose(),q.dispose(),v.dispose(),L.dispose(),z.dispose(),z.removeEventListener("sessionstart",Rt),z.removeEventListener("sessionend",Dt),Bt.stop()};function k(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Y(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const M=Te.autoReset,F=A.enabled,J=A.autoUpdate,j=A.needsUpdate,V=A.type;_(),Te.autoReset=M,A.enabled=F,A.autoUpdate=J,A.needsUpdate=j,A.type=V}function G(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function K(M){const F=M.target;F.removeEventListener("dispose",K),xe(F)}function xe(M){ce(M),Ue.remove(M)}function ce(M){const F=Ue.get(M).programs;F!==void 0&&(F.forEach(function(J){L.releaseProgram(J)}),M.isShaderMaterial&&L.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,J,j,V,O){F===null&&(F=Be);const $=V.isMesh&&V.matrixWorld.determinant()<0,se=ht(M,F,J,j,V);Ee.setMaterial(j,$);let re=J.index,be=1;if(j.wireframe===!0){if(re=T.getWireframeAttribute(J),re===void 0)return;be=2}const we=J.drawRange,De=J.attributes.position;let ke=we.start*be,ut=(we.start+we.count)*be;O!==null&&(ke=Math.max(ke,O.start*be),ut=Math.min(ut,(O.start+O.count)*be)),re!==null?(ke=Math.max(ke,0),ut=Math.min(ut,re.count)):De!=null&&(ke=Math.max(ke,0),ut=Math.min(ut,De.count));const Mt=ut-ke;if(Mt<0||Mt===1/0)return;q.setup(V,j,se,J,re);let xt,mt=N;if(re!==null&&(xt=P.get(re),mt=Z,mt.setIndex(xt)),V.isMesh)j.wireframe===!0?(Ee.setLineWidth(j.wireframeLinewidth*yt()),mt.setMode(W.LINES)):mt.setMode(W.TRIANGLES);else if(V.isLine){let rt=j.linewidth;rt===void 0&&(rt=1),Ee.setLineWidth(rt*yt()),V.isLineSegments?mt.setMode(W.LINES):V.isLineLoop?mt.setMode(W.LINE_LOOP):mt.setMode(W.LINE_STRIP)}else V.isPoints?mt.setMode(W.POINTS):V.isSprite&&mt.setMode(W.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ve.get("WEBGL_multi_draw"))mt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const rt=V._multiDrawStarts,Et=V._multiDrawCounts,st=V._multiDrawCount,ge=re?P.get(re).bytesPerElement:1,Qe=Ue.get(j).currentProgram.getUniforms();for(let $e=0;$e<st;$e++)Qe.setValue(W,"_gl_DrawID",$e),mt.render(rt[$e]/ge,Et[$e])}else if(V.isInstancedMesh)mt.renderInstances(ke,Mt,V.count);else if(J.isInstancedBufferGeometry){const rt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Et=Math.min(J.instanceCount,rt);mt.renderInstances(ke,Mt,Et)}else mt.render(ke,Mt)};function it(M,F,J){M.transparent===!0&&M.side===Zt&&M.forceSinglePass===!1?(M.side=mn,M.needsUpdate=!0,je(M,F,J),M.side=fi,M.needsUpdate=!0,je(M,F,J),M.side=Zt):je(M,F,J)}this.compile=function(M,F,J=null){J===null&&(J=M),p=Re.get(J),p.init(F),E.push(p),J.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),M!==J&&M.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const j=new Set;return M.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const O=V.material;if(O)if(Array.isArray(O))for(let $=0;$<O.length;$++){const se=O[$];it(se,J,V),j.add(se)}else it(O,J,V),j.add(O)}),p=E.pop(),j},this.compileAsync=function(M,F,J=null){const j=this.compile(M,F,J);return new Promise(V=>{function O(){if(j.forEach(function($){Ue.get($).currentProgram.isReady()&&j.delete($)}),j.size===0){V(M);return}setTimeout(O,10)}ve.get("KHR_parallel_shader_compile")!==null?O():setTimeout(O,10)})};let Ve=null;function bt(M){Ve&&Ve(M)}function Rt(){Bt.stop()}function Dt(){Bt.start()}const Bt=new Ff;Bt.setAnimationLoop(bt),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(M){Ve=M,z.setAnimationLoop(M),M===null?Bt.stop():Bt.start()},z.addEventListener("sessionstart",Rt),z.addEventListener("sessionend",Dt),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(z.cameraAutoUpdate===!0&&z.updateCamera(F),F=z.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,F,I),p=Re.get(M,E.length),p.init(F),E.push(p),de.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),nt.setFromProjectionMatrix(de,ti,F.reversedDepth),he=this.localClippingEnabled,Ye=fe.init(this.clippingPlanes,he),x=ee.get(M,S.length),x.init(),S.push(x),z.enabled===!0&&z.isPresenting===!0){const O=y.xr.getDepthSensingMesh();O!==null&&_t(O,F,-1/0,y.sortObjects)}_t(M,F,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(Se,Le),ct=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,ct&&D.addToRenderList(x,M),this.info.render.frame++,Ye===!0&&fe.beginShadows();const J=p.state.shadowsArray;A.render(J,M,F),Ye===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=x.opaque,V=x.transmissive;if(p.setupLights(),F.isArrayCamera){const O=F.cameras;if(V.length>0)for(let $=0,se=O.length;$<se;$++){const re=O[$];pe(j,V,M,re)}ct&&D.render(M);for(let $=0,se=O.length;$<se;$++){const re=O[$];Ke(x,M,re,re.viewport)}}else V.length>0&&pe(j,V,M,F),ct&&D.render(M),Ke(x,M,F);I!==null&&B===0&&(ze.updateMultisampleRenderTarget(I),ze.updateRenderTargetMipmap(I)),M.isScene===!0&&M.onAfterRender(y,M,F),q.resetDefaultState(),b=-1,w=null,E.pop(),E.length>0?(p=E[E.length-1],Ye===!0&&fe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function _t(M,F,J,j){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)J=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||nt.intersectsSprite(M)){j&&ye.setFromMatrixPosition(M.matrixWorld).applyMatrix4(de);const $=ie.update(M),se=M.material;se.visible&&x.push(M,$,se,J,ye.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||nt.intersectsObject(M))){const $=ie.update(M),se=M.material;if(j&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ye.copy(M.boundingSphere.center)):($.boundingSphere===null&&$.computeBoundingSphere(),ye.copy($.boundingSphere.center)),ye.applyMatrix4(M.matrixWorld).applyMatrix4(de)),Array.isArray(se)){const re=$.groups;for(let be=0,we=re.length;be<we;be++){const De=re[be],ke=se[De.materialIndex];ke&&ke.visible&&x.push(M,$,ke,J,ye.z,De)}}else se.visible&&x.push(M,$,se,J,ye.z,null)}}const O=M.children;for(let $=0,se=O.length;$<se;$++)_t(O[$],F,J,j)}function Ke(M,F,J,j){const V=M.opaque,O=M.transmissive,$=M.transparent;p.setupLightsView(J),Ye===!0&&fe.setGlobalState(y.clippingPlanes,J),j&&Ee.viewport(H.copy(j)),V.length>0&&Ce(V,F,J),O.length>0&&Ce(O,F,J),$.length>0&&Ce($,F,J),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function pe(M,F,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new bn(1,1,{generateMipmaps:!0,type:ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float")?Bn:Wn,minFilter:Ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ot.workingColorSpace}));const O=p.state.transmissionRenderTarget[j.id],$=j.viewport||H;O.setSize($.z*y.transmissionResolutionScale,$.w*y.transmissionResolutionScale);const se=y.getRenderTarget(),re=y.getActiveCubeFace(),be=y.getActiveMipmapLevel();y.setRenderTarget(O),y.getClearColor(le),ue=y.getClearAlpha(),ue<1&&y.setClearColor(16777215,.5),y.clear(),ct&&D.render(J);const we=y.toneMapping;y.toneMapping=wi;const De=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),Ye===!0&&fe.setGlobalState(y.clippingPlanes,j),Ce(M,J,j),ze.updateMultisampleRenderTarget(O),ze.updateRenderTargetMipmap(O),ve.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let ut=0,Mt=F.length;ut<Mt;ut++){const xt=F[ut],mt=xt.object,rt=xt.geometry,Et=xt.material,st=xt.group;if(Et.side===Zt&&mt.layers.test(j.layers)){const ge=Et.side;Et.side=mn,Et.needsUpdate=!0,qe(mt,J,j,rt,Et,st),Et.side=ge,Et.needsUpdate=!0,ke=!0}}ke===!0&&(ze.updateMultisampleRenderTarget(O),ze.updateRenderTargetMipmap(O))}y.setRenderTarget(se,re,be),y.setClearColor(le,ue),De!==void 0&&(j.viewport=De),y.toneMapping=we}function Ce(M,F,J){const j=F.isScene===!0?F.overrideMaterial:null;for(let V=0,O=M.length;V<O;V++){const $=M[V],se=$.object,re=$.geometry,be=$.group;let we=$.material;we.allowOverride===!0&&j!==null&&(we=j),se.layers.test(J.layers)&&qe(se,F,J,re,we,be)}}function qe(M,F,J,j,V,O){M.onBeforeRender(y,F,J,j,V,O),M.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),V.onBeforeRender(y,F,J,j,M,O),V.transparent===!0&&V.side===Zt&&V.forceSinglePass===!1?(V.side=mn,V.needsUpdate=!0,y.renderBufferDirect(J,F,j,V,M,O),V.side=fi,V.needsUpdate=!0,y.renderBufferDirect(J,F,j,V,M,O),V.side=Zt):y.renderBufferDirect(J,F,j,V,M,O),M.onAfterRender(y,F,J,j,V,O)}function je(M,F,J){F.isScene!==!0&&(F=Be);const j=Ue.get(M),V=p.state.lights,O=p.state.shadowsArray,$=V.state.version,se=L.getParameters(M,V.state,O,F,J),re=L.getProgramCacheKey(se);let be=j.programs;j.environment=M.isMeshStandardMaterial?F.environment:null,j.fog=F.fog,j.envMap=(M.isMeshStandardMaterial?gt:vt).get(M.envMap||j.environment),j.envMapRotation=j.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,be===void 0&&(M.addEventListener("dispose",K),be=new Map,j.programs=be);let we=be.get(re);if(we!==void 0){if(j.currentProgram===we&&j.lightsStateVersion===$)return We(M,se),we}else se.uniforms=L.getUniforms(M),M.onBeforeCompile(se,y),we=L.acquireProgram(se,re),be.set(re,we),j.uniforms=se.uniforms;const De=j.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(De.clippingPlanes=fe.uniform),We(M,se),j.needsLights=Ct(M),j.lightsStateVersion=$,j.needsLights&&(De.ambientLightColor.value=V.state.ambient,De.lightProbe.value=V.state.probe,De.directionalLights.value=V.state.directional,De.directionalLightShadows.value=V.state.directionalShadow,De.spotLights.value=V.state.spot,De.spotLightShadows.value=V.state.spotShadow,De.rectAreaLights.value=V.state.rectArea,De.ltc_1.value=V.state.rectAreaLTC1,De.ltc_2.value=V.state.rectAreaLTC2,De.pointLights.value=V.state.point,De.pointLightShadows.value=V.state.pointShadow,De.hemisphereLights.value=V.state.hemi,De.directionalShadowMap.value=V.state.directionalShadowMap,De.directionalShadowMatrix.value=V.state.directionalShadowMatrix,De.spotShadowMap.value=V.state.spotShadowMap,De.spotLightMatrix.value=V.state.spotLightMatrix,De.spotLightMap.value=V.state.spotLightMap,De.pointShadowMap.value=V.state.pointShadowMap,De.pointShadowMatrix.value=V.state.pointShadowMatrix),j.currentProgram=we,j.uniformsList=null,we}function Xe(M){if(M.uniformsList===null){const F=M.currentProgram.getUniforms();M.uniformsList=Fa.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function We(M,F){const J=Ue.get(M);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function ht(M,F,J,j,V){F.isScene!==!0&&(F=Be),ze.resetTextureUnits();const O=F.fog,$=j.isMeshStandardMaterial?F.environment:null,se=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ki,re=(j.isMeshStandardMaterial?gt:vt).get(j.envMap||$),be=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,we=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),De=!!J.morphAttributes.position,ke=!!J.morphAttributes.normal,ut=!!J.morphAttributes.color;let Mt=wi;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Mt=y.toneMapping);const xt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,mt=xt!==void 0?xt.length:0,rt=Ue.get(j),Et=p.state.lights;if(Ye===!0&&(he===!0||M!==w)){const Nt=M===w&&j.id===b;fe.setState(j,M,Nt)}let st=!1;j.version===rt.__version?(rt.needsLights&&rt.lightsStateVersion!==Et.state.version||rt.outputColorSpace!==se||V.isBatchedMesh&&rt.batching===!1||!V.isBatchedMesh&&rt.batching===!0||V.isBatchedMesh&&rt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&rt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&rt.instancing===!1||!V.isInstancedMesh&&rt.instancing===!0||V.isSkinnedMesh&&rt.skinning===!1||!V.isSkinnedMesh&&rt.skinning===!0||V.isInstancedMesh&&rt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&rt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&rt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&rt.instancingMorph===!1&&V.morphTexture!==null||rt.envMap!==re||j.fog===!0&&rt.fog!==O||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==fe.numPlanes||rt.numIntersection!==fe.numIntersection)||rt.vertexAlphas!==be||rt.vertexTangents!==we||rt.morphTargets!==De||rt.morphNormals!==ke||rt.morphColors!==ut||rt.toneMapping!==Mt||rt.morphTargetsCount!==mt)&&(st=!0):(st=!0,rt.__version=j.version);let ge=rt.currentProgram;st===!0&&(ge=je(j,F,V));let Qe=!1,$e=!1,dt=!1;const tt=ge.getUniforms(),Tt=rt.uniforms;if(Ee.useProgram(ge.program)&&(Qe=!0,$e=!0,dt=!0),j.id!==b&&(b=j.id,$e=!0),Qe||w!==M){Ee.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),tt.setValue(W,"projectionMatrix",M.projectionMatrix),tt.setValue(W,"viewMatrix",M.matrixWorldInverse);const Yt=tt.map.cameraPosition;Yt!==void 0&&Yt.setValue(W,Oe.setFromMatrixPosition(M.matrixWorld)),_e.logarithmicDepthBuffer&&tt.setValue(W,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&tt.setValue(W,"isOrthographic",M.isOrthographicCamera===!0),w!==M&&(w=M,$e=!0,dt=!0)}if(V.isSkinnedMesh){tt.setOptional(W,V,"bindMatrix"),tt.setOptional(W,V,"bindMatrixInverse");const Nt=V.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),tt.setValue(W,"boneTexture",Nt.boneTexture,ze))}V.isBatchedMesh&&(tt.setOptional(W,V,"batchingTexture"),tt.setValue(W,"batchingTexture",V._matricesTexture,ze),tt.setOptional(W,V,"batchingIdTexture"),tt.setValue(W,"batchingIdTexture",V._indirectTexture,ze),tt.setOptional(W,V,"batchingColorTexture"),V._colorsTexture!==null&&tt.setValue(W,"batchingColorTexture",V._colorsTexture,ze));const It=J.morphAttributes;if((It.position!==void 0||It.normal!==void 0||It.color!==void 0)&&R.update(V,J,ge),($e||rt.receiveShadow!==V.receiveShadow)&&(rt.receiveShadow=V.receiveShadow,tt.setValue(W,"receiveShadow",V.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Tt.envMap.value=re,Tt.flipEnvMap.value=re.isCubeTexture&&re.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&F.environment!==null&&(Tt.envMapIntensity.value=F.environmentIntensity),$e&&(tt.setValue(W,"toneMappingExposure",y.toneMappingExposure),rt.needsLights&&St(Tt,dt),O&&j.fog===!0&&ae.refreshFogUniforms(Tt,O),ae.refreshMaterialUniforms(Tt,j,oe,Ie,p.state.transmissionRenderTarget[M.id]),Fa.upload(W,Xe(rt),Tt,ze)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Fa.upload(W,Xe(rt),Tt,ze),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&tt.setValue(W,"center",V.center),tt.setValue(W,"modelViewMatrix",V.modelViewMatrix),tt.setValue(W,"normalMatrix",V.normalMatrix),tt.setValue(W,"modelMatrix",V.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Nt=j.uniformsGroups;for(let Yt=0,rn=Nt.length;Yt<rn;Yt++){const kt=Nt[Yt];v.update(kt,ge),v.bind(kt,ge)}}return ge}function St(M,F){M.ambientLightColor.needsUpdate=F,M.lightProbe.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function Ct(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(M,F,J){const j=Ue.get(M);j.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ue.get(M.texture).__webglTexture=F,Ue.get(M.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:J,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){const J=Ue.get(M);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0};const et=W.createFramebuffer();this.setRenderTarget=function(M,F=0,J=0){I=M,C=F,B=J;let j=!0,V=null,O=!1,$=!1;if(M){const re=Ue.get(M);if(re.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(W.FRAMEBUFFER,null),j=!1;else if(re.__webglFramebuffer===void 0)ze.setupRenderTarget(M);else if(re.__hasExternalTextures)ze.rebindTextures(M,Ue.get(M.texture).__webglTexture,Ue.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const De=M.depthTexture;if(re.__boundDepthTexture!==De){if(De!==null&&Ue.has(De)&&(M.width!==De.image.width||M.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(M)}}const be=M.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&($=!0);const we=Ue.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(we[F])?V=we[F][J]:V=we[F],O=!0):M.samples>0&&ze.useMultisampledRTT(M)===!1?V=Ue.get(M).__webglMultisampledFramebuffer:Array.isArray(we)?V=we[J]:V=we,H.copy(M.viewport),Q.copy(M.scissor),ne=M.scissorTest}else H.copy(Fe).multiplyScalar(oe).floor(),Q.copy(Me).multiplyScalar(oe).floor(),ne=Pe;if(J!==0&&(V=et),Ee.bindFramebuffer(W.FRAMEBUFFER,V)&&j&&Ee.drawBuffers(M,V),Ee.viewport(H),Ee.scissor(Q),Ee.setScissorTest(ne),O){const re=Ue.get(M.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+F,re.__webglTexture,J)}else if($){const re=F;for(let be=0;be<M.textures.length;be++){const we=Ue.get(M.textures[be]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+be,we.__webglTexture,J,re)}}else if(M!==null&&J!==0){const re=Ue.get(M.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,re.__webglTexture,J)}b=-1},this.readRenderTargetPixels=function(M,F,J,j,V,O,$,se=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let re=Ue.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&$!==void 0&&(re=re[$]),re){Ee.bindFramebuffer(W.FRAMEBUFFER,re);try{const be=M.textures[se],we=be.format,De=be.type;if(!_e.textureFormatReadable(we)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-j&&J>=0&&J<=M.height-V&&(M.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+se),W.readPixels(F,J,j,V,te.convert(we),te.convert(De),O))}finally{const be=I!==null?Ue.get(I).__webglFramebuffer:null;Ee.bindFramebuffer(W.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(M,F,J,j,V,O,$,se=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let re=Ue.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&$!==void 0&&(re=re[$]),re)if(F>=0&&F<=M.width-j&&J>=0&&J<=M.height-V){Ee.bindFramebuffer(W.FRAMEBUFFER,re);const be=M.textures[se],we=be.format,De=be.type;if(!_e.textureFormatReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ke=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,ke),W.bufferData(W.PIXEL_PACK_BUFFER,O.byteLength,W.STREAM_READ),M.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+se),W.readPixels(F,J,j,V,te.convert(we),te.convert(De),0);const ut=I!==null?Ue.get(I).__webglFramebuffer:null;Ee.bindFramebuffer(W.FRAMEBUFFER,ut);const Mt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await bd(W,Mt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,ke),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,O),W.deleteBuffer(ke),W.deleteSync(Mt),O}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,J=0){const j=Math.pow(2,-J),V=Math.floor(M.image.width*j),O=Math.floor(M.image.height*j),$=F!==null?F.x:0,se=F!==null?F.y:0;ze.setTexture2D(M,0),W.copyTexSubImage2D(W.TEXTURE_2D,J,0,0,$,se,V,O),Ee.unbindTexture()};const ft=W.createFramebuffer(),ot=W.createFramebuffer();this.copyTextureToTexture=function(M,F,J=null,j=null,V=0,O=null){O===null&&(V!==0?(wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),O=V,V=0):O=0);let $,se,re,be,we,De,ke,ut,Mt;const xt=M.isCompressedTexture?M.mipmaps[O]:M.image;if(J!==null)$=J.max.x-J.min.x,se=J.max.y-J.min.y,re=J.isBox3?J.max.z-J.min.z:1,be=J.min.x,we=J.min.y,De=J.isBox3?J.min.z:0;else{const It=Math.pow(2,-V);$=Math.floor(xt.width*It),se=Math.floor(xt.height*It),M.isDataArrayTexture?re=xt.depth:M.isData3DTexture?re=Math.floor(xt.depth*It):re=1,be=0,we=0,De=0}j!==null?(ke=j.x,ut=j.y,Mt=j.z):(ke=0,ut=0,Mt=0);const mt=te.convert(F.format),rt=te.convert(F.type);let Et;F.isData3DTexture?(ze.setTexture3D(F,0),Et=W.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ze.setTexture2DArray(F,0),Et=W.TEXTURE_2D_ARRAY):(ze.setTexture2D(F,0),Et=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,F.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,F.unpackAlignment);const st=W.getParameter(W.UNPACK_ROW_LENGTH),ge=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Qe=W.getParameter(W.UNPACK_SKIP_PIXELS),$e=W.getParameter(W.UNPACK_SKIP_ROWS),dt=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,xt.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,xt.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,be),W.pixelStorei(W.UNPACK_SKIP_ROWS,we),W.pixelStorei(W.UNPACK_SKIP_IMAGES,De);const tt=M.isDataArrayTexture||M.isData3DTexture,Tt=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){const It=Ue.get(M),Nt=Ue.get(F),Yt=Ue.get(It.__renderTarget),rn=Ue.get(Nt.__renderTarget);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,Yt.__webglFramebuffer),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let kt=0;kt<re;kt++)tt&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ue.get(M).__webglTexture,V,De+kt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ue.get(F).__webglTexture,O,Mt+kt)),W.blitFramebuffer(be,we,$,se,ke,ut,$,se,W.DEPTH_BUFFER_BIT,W.NEAREST);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(V!==0||M.isRenderTargetTexture||Ue.has(M)){const It=Ue.get(M),Nt=Ue.get(F);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,ft),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,ot);for(let Yt=0;Yt<re;Yt++)tt?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,It.__webglTexture,V,De+Yt):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,It.__webglTexture,V),Tt?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Nt.__webglTexture,O,Mt+Yt):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Nt.__webglTexture,O),V!==0?W.blitFramebuffer(be,we,$,se,ke,ut,$,se,W.COLOR_BUFFER_BIT,W.NEAREST):Tt?W.copyTexSubImage3D(Et,O,ke,ut,Mt+Yt,be,we,$,se):W.copyTexSubImage2D(Et,O,ke,ut,be,we,$,se);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Tt?M.isDataTexture||M.isData3DTexture?W.texSubImage3D(Et,O,ke,ut,Mt,$,se,re,mt,rt,xt.data):F.isCompressedArrayTexture?W.compressedTexSubImage3D(Et,O,ke,ut,Mt,$,se,re,mt,xt.data):W.texSubImage3D(Et,O,ke,ut,Mt,$,se,re,mt,rt,xt):M.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,O,ke,ut,$,se,mt,rt,xt.data):M.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,O,ke,ut,xt.width,xt.height,mt,xt.data):W.texSubImage2D(W.TEXTURE_2D,O,ke,ut,$,se,mt,rt,xt);W.pixelStorei(W.UNPACK_ROW_LENGTH,st),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ge),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Qe),W.pixelStorei(W.UNPACK_SKIP_ROWS,$e),W.pixelStorei(W.UNPACK_SKIP_IMAGES,dt),O===0&&F.generateMipmaps&&W.generateMipmap(Et),Ee.unbindTexture()},this.initRenderTarget=function(M){Ue.get(M).__webglFramebuffer===void 0&&ze.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?ze.setTextureCube(M,0):M.isData3DTexture?ze.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?ze.setTexture2DArray(M,0):ze.setTexture2D(M,0),Ee.unbindTexture()},this.resetState=function(){C=0,B=0,I=null,Ee.reset(),q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}}const bv=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Vo,AddEquation:kn,AddOperation:Xh,AdditiveBlending:Ba,AgXToneMapping:Mc,AlphaFormat:Ac,AlwaysCompare:nf,AlwaysDepth:Xa,AlwaysStencilFunc:tc,ArcCurve:Mf,ArrayCamera:Nf,BackSide:mn,BasicDepthPacking:Yh,Box3:ii,BoxGeometry:ri,BoxHelper:Cp,BufferAttribute:xn,BufferGeometry:Vt,ByteType:Ec,Camera:Nc,CanvasTexture:Mn,CapsuleGeometry:Vc,CatmullRomCurve3:Sf,CineonToneMapping:vc,CircleGeometry:Bs,ClampToEdgeWrapping:Oi,Clock:zf,Color:pt,ColorManagement:Ot,ConeGeometry:ns,ConstantAlphaFactor:Hh,ConstantColorFactor:Vh,Controls:Pp,CubeCamera:ff,CubeReflectionMapping:os,CubeRefractionMapping:ls,CubeTexture:zc,CubeUVReflectionMapping:Ur,CubicBezierCurve:Hc,CubicBezierCurve3:yf,CullFaceBack:Kl,CullFaceFront:Ch,CullFaceNone:Rh,Curve:ai,CurvePath:bf,CustomBlending:mc,CustomToneMapping:_c,CylinderGeometry:nn,Data3DTexture:cf,DataArrayTexture:Ic,DataTexture:Ys,DepthFormat:Hs,DepthStencilFormat:us,DepthTexture:Qo,DirectionalLight:Tp,DoubleSide:Zt,DstAlphaFactor:Ha,DstColorFactor:Ga,DynamicDrawUsage:sf,EdgesGeometry:jd,EllipseCurve:el,EqualCompare:Kh,EqualDepth:Ya,EquirectangularReflectionMapping:Sr,EquirectangularRefractionMapping:$a,Euler:Xn,EventDispatcher:Hi,ExternalTexture:Bc,ExtrudeGeometry:bi,Float32BufferAttribute:wt,FloatType:Hn,Fog:Fc,FogExp2:Jo,FrontSide:fi,Frustum:$o,GLSL3:nc,GreaterCompare:Qh,GreaterDepth:Za,GreaterEqualCompare:tf,GreaterEqualDepth:ja,GridHelper:Rp,Group:At,HalfFloatType:Bn,HemisphereLight:yp,IcosahedronGeometry:Dr,ImageUtils:of,InstancedBufferAttribute:ic,InstancedMesh:Jn,IntType:ko,InterleavedBuffer:mf,InterleavedBufferAttribute:Ar,KeepStencilOp:Ki,Layers:Zo,LessCompare:$h,LessDepth:qa,LessEqualCompare:Pc,LessEqualDepth:as,Light:tl,Line:vf,LineBasicMaterial:Fr,LineCurve:Gc,LineCurve3:Ef,LineSegments:Ko,LinearFilter:On,LinearMipmapLinearFilter:Ei,LinearMipmapNearestFilter:Na,LinearSRGBColorSpace:ki,LinearToneMapping:gc,LinearTransfer:yr,MOUSE:ad,Material:si,MathUtils:Tr,Matrix3:Pt,Matrix4:Ft,MaxEquation:Lh,Mesh:Ge,MeshBasicMaterial:pn,MeshDepthMaterial:If,MeshDistanceMaterial:Lf,MeshLambertMaterial:Df,MeshNormalMaterial:Pf,MeshPhysicalMaterial:Gn,MeshStandardMaterial:Qt,MinEquation:Ih,MirroredRepeatWrapping:Ka,MixOperation:Wh,MultiplyBlending:ec,MultiplyOperation:Bo,NearestFilter:Sn,NearestMipmapLinearFilter:hr,NearestMipmapNearestFilter:qh,NeutralToneMapping:Sc,NeverCompare:Jh,NeverDepth:Wa,NoBlending:dn,NoColorSpace:yi,NoToneMapping:wi,NormalBlending:ss,NotEqualCompare:ef,NotEqualDepth:Ja,Object3D:Jt,ObjectSpaceNormalMap:Zh,OctahedronGeometry:Yc,OneFactor:Uh,OneMinusConstantAlphaFactor:Gh,OneMinusConstantColorFactor:kh,OneMinusDstAlphaFactor:Fh,OneMinusDstColorFactor:Oh,OneMinusSrcAlphaFactor:ka,OneMinusSrcColorFactor:zh,OrthographicCamera:nl,PCFShadowMap:dc,PCFSoftShadowMap:pc,PMREMGenerator:Uo,Path:Lo,PerspectiveCamera:Fn,Plane:Fi,PlaneGeometry:sn,PointLight:Zc,Points:_f,PointsMaterial:Oc,PolyhedronGeometry:Or,QuadraticBezierCurve:Wc,QuadraticBezierCurve3:Xc,Quaternion:qs,RED_GREEN_RGTC2_Format:wo,RED_RGTC1_Format:bo,REVISION:"180",RGBADepthPacking:jh,RGBAFormat:Cn,RGBAIntegerFormat:Yo,RGBA_ASTC_10x10_Format:vo,RGBA_ASTC_10x5_Format:mo,RGBA_ASTC_10x6_Format:go,RGBA_ASTC_10x8_Format:xo,RGBA_ASTC_12x10_Format:_o,RGBA_ASTC_12x12_Format:Mo,RGBA_ASTC_4x4_Format:ao,RGBA_ASTC_5x4_Format:oo,RGBA_ASTC_5x5_Format:lo,RGBA_ASTC_6x5_Format:co,RGBA_ASTC_6x6_Format:uo,RGBA_ASTC_8x5_Format:ho,RGBA_ASTC_8x6_Format:fo,RGBA_ASTC_8x8_Format:po,RGBA_BPTC_Format:So,RGBA_ETC2_EAC_Format:ro,RGBA_PVRTC_2BPPV1_Format:no,RGBA_PVRTC_4BPPV1_Format:to,RGBA_S3TC_DXT1_Format:mr,RGBA_S3TC_DXT3_Format:gr,RGBA_S3TC_DXT5_Format:xr,RGBFormat:Rc,RGB_BPTC_SIGNED_Format:yo,RGB_BPTC_UNSIGNED_Format:Eo,RGB_ETC1_Format:io,RGB_ETC2_Format:so,RGB_PVRTC_2BPPV1_Format:eo,RGB_PVRTC_4BPPV1_Format:Qa,RGB_S3TC_DXT1_Format:pr,RGFormat:Cc,RGIntegerFormat:qo,RawShaderMaterial:Cf,Ray:zr,Raycaster:wp,RedFormat:Wo,RedIntegerFormat:Xo,ReinhardToneMapping:xc,RenderTarget:lf,RepeatWrapping:Pn,ReverseSubtractEquation:Dh,RingGeometry:Ir,SIGNED_RED_GREEN_RGTC2_Format:Ao,SIGNED_RED_RGTC1_Format:To,SRGBColorSpace:Xt,SRGBTransfer:Gt,Scene:pf,ShaderChunk:Lt,ShaderLib:Kn,ShaderMaterial:en,Shape:Bi,ShapeUtils:is,ShortType:bc,Source:jo,Sphere:Gi,SphereGeometry:Ti,Spherical:Ap,SplineCurve:qc,Sprite:Gd,SpriteMaterial:gf,SrcAlphaFactor:Va,SrcAlphaSaturateFactor:Bh,SrcColorFactor:Nh,StaticDrawUsage:Ro,SubtractEquation:Ph,SubtractiveBlending:Ql,TOUCH:od,TangentSpaceNormalMap:Nr,Texture:gn,TorusGeometry:Lr,Triangle:Rn,TubeGeometry:jc,UVMapping:yc,Uint16BufferAttribute:Lc,Uint32BufferAttribute:Uc,UniformsLib:at,UniformsUtils:ei,UnsignedByteType:Wn,UnsignedInt101111Type:wc,UnsignedInt248Type:cs,UnsignedInt5999Type:Tc,UnsignedIntType:Vi,UnsignedShort4444Type:Ho,UnsignedShort5551Type:Go,UnsignedShortType:ks,VSMShadowMap:ci,Vector2:Ne,Vector3:X,Vector4:qt,WebGLCoordinateSystem:ti,WebGLCubeRenderTarget:df,WebGLRenderTarget:bn,WebGLRenderer:fx,WebGLUtils:Hf,WebGPUCoordinateSystem:Er,WebXRController:za,ZeroFactor:Ns,createCanvasElement:af},Symbol.toStringTag,{value:"Module"})),cc=56,uc=38,dx=3.8,px=(i=cc,e=uc)=>({x:i/cc,z:e/uc});function mx(){const i=[],e=[],t=[],n=[],s=new Set,r=(c,l,u,f,d,m,g,x,p)=>Object.freeze({id:c,label:l,x0:u,x1:f,z0:d,z1:m,pcs:g,side:x,kind:p});for(let c=0;c<5;c++){let l=-13.7+5.8*c,u=-13.7+5.8*(c+1);i.push(r("N"+(c+1),"Aula "+(c+1),l,u,-14.5,-6.5,4,"upper","classroom"),r("S"+(c+1),"Aula "+(c+6),l,u,6.5,14.5,4,"lower","classroom"))}e.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function a(c,l,u,f,d){const m=[c,l,u,f,d].map(g=>typeof g=="number"?g.toFixed(6):g).join(":");s.has(m)||(s.add(m),t.push(Object.freeze({axis:c,x0:l,z0:u,x1:f,z1:d})))}for(const c of[...i,...e]){const{x0:l,x1:u,z0:f,z1:d,side:m}=c,g=(l+u)/2,x=m==="upper"?d:f,p=m==="upper"?f:d;a("z",l,p,u,p),a("x",l,f,l,d),a("x",u,f,u,d),a("z",l,x,g-.72,x),a("z",g+.72,x,u,x),n.push(Object.freeze({id:(c.kind==="bathroom"?"bano-":"aula-")+c.id,label:c.label,x:g,z:x,side:"z",roomSide:m,kind:c.kind}))}const o=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],h=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(e),walls:Object.freeze(t),doors:Object.freeze(n),stairs:Object.freeze(o.map(Object.freeze)),elevators:Object.freeze(h.map(Object.freeze))}}const Zs=mx(),Gf=Zs.rooms,gx=Zs.bathrooms,xx=Zs.walls,vx=Zs.doors,_x=Zs.stairs,$c=Zs.elevators;$c[0];function Mx(){const i=[],e=[],t=[],n=[],s=new Set;function r(d,m,g,x,p){const S=[d,m,g,x,p].join(":");s.has(S)||(s.add(S),n.push({axis:d,x0:m,z0:g,x1:x,z1:p}))}const a=Object.freeze({w:1.9,A:{x0:-10.2,x1:-8.3,zStart:-2.45},B:{z0:-6.4,z1:-4.5,xEnd:-13.3},C:{x0:-13.3,x1:-11.4},D:{z0:-10.2,z1:-8.3,xEnd:-19.8},back:-15.3,divider:-15.4,left:-21.2,right:-8}),o=a.D.z0,h=[{id:"S110",label:"Laboratorio 110",sign:"LAB. 110",x0:a.divider,x1:a.right,doorX:(a.C.x0+a.C.x1)/2,aforo:25},{id:"S210",label:"Salón 210",sign:"SALÓN 210",x0:a.left,x1:a.divider,doorX:-18,aforo:20}];for(const d of h)i.push({id:d.id,label:d.label,x0:d.x0,x1:d.x1,z0:a.back,z1:o,pcs:4,side:"upper",kind:"classroom",aforo:d.aforo}),r("z",d.x0,a.back,d.x1,a.back),r("x",d.x0,a.back,d.x0,o),r("x",d.x1,a.back,d.x1,o),r("z",d.x0,o,d.doorX-.72,o),r("z",d.doorX+.72,o,d.x1,o),t.push({id:"p1-"+d.id,label:d.label,sign:d.sign,aforo:d.aforo,x:d.doorX,z:o,side:"z",roomSide:"upper",kind:"classroom"});e.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),e.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const c=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],l=$c.map(d=>({...d}));return{rooms:i,bathrooms:e,doors:t,walls:n,stairs:c,elevators:l,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4},zigzag:a}}const Si=Mx(),Sx=(i=1)=>i===0?Si.rooms:Gf;function Tv(i=1,e=1,t=1){const n=[];for(const s of Sx(t).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,a=(s.z0+s.z1)/2;for(const o of[-1.35,1.05])for(const h of t===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+h)*i,z:(a+o)*e,room:s.id})}return n}const Ze=Si.atrium,Nn=10.2;function ni(i,e,t,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const a=new Mn(r);return a.colorSpace=Xt,a.anisotropy=8,s&&(a.wrapS=a.wrapT=Pn,a.repeat.set(...s)),n?new pn({map:a,toneMapped:!1,side:Zt}):new Qt({map:a,roughness:.8,side:Zt})}function Kc(i,e,t,n,s,r){let a=7;const o=()=>(a=a*16807%2147483647)/2147483647;for(let h=0;h<n;h++)i.fillStyle=s[h%s.length],i.fillRect(o()*e,o()*t,r*(.5+o()),r*(.5+o()))}function _i(i,e){return ni(256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),Kc(t,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:e})}function Wl(i,e,t){return ni(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),Kc(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let a=0;a<70;a++)n.fillStyle="#8b857b1a",n.fillRect(a*67%s,a*37%r,2,22+a%5*7);n.strokeStyle=e,n.lineWidth=2;for(let a=0;a<=2;a++)n.beginPath(),n.moveTo(a*128,0),n.lineTo(a*128,r),n.moveTo(0,a*128),n.lineTo(s,a*128),n.stroke()},{lit:!1,repeat:t})}function Wf(i,e,t,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const a=Math.PI/3*r,o=e+n*Math.cos(a),h=t+n*Math.sin(a);r?i.lineTo(o,h):i.moveTo(o,h)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(e+n*.45,t-n*.34),i.lineTo(e-n*.3,t-n*.34),i.lineTo(e-n*.42,t-n*.05),i.lineTo(e+n*.42,t+n*.05),i.lineTo(e+n*.3,t+n*.34),i.lineTo(e-n*.45,t+n*.34),i.stroke()}function ts(i,e,t,n,s,r){e.forEach((a,o)=>i.fillText(a,t,n+o*s,r))}function vh(i,e,t){const s=Math.round(512*t/e);return ni(512,s,r=>{const a=i==="idiomas",o=s*.58;r.fillStyle=a?"#5aa9d6":"#17306f",r.fillRect(0,0,512,o),r.fillStyle="#f4f5f6",r.fillRect(0,o,512,s-o),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const h=s*.19;if(a){r.strokeRect(150,h-135,105,75),r.strokeRect(255,h-155,105,75);for(const c of[170,342])r.beginPath(),r.arc(c,h,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(c-55,h+135),r.lineTo(c-45,h+70),r.lineTo(c+45,h+70),r.lineTo(c+55,h+135),r.stroke()}else r.strokeRect(165,h-70,182,128),r.beginPath(),r.moveTo(165,h+20),r.lineTo(347,h+20),r.moveTo(256,h+58),r.lineTo(256,h+105),r.moveTo(205,h+108),r.lineTo(307,h+108),r.stroke();r.textAlign="center",r.textBaseline="middle",a?(r.font="900 76px Arial",r.fillStyle="#fff",ts(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",ts(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",ts(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",ts(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${a?60:52}px Arial`,ts(r,a?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,a?s*.675:s*.637,s*(a?.03:.027),420),Wf(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(a?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(a?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function Kt(i,e,t,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:a=800}={}){const h=Math.max(64,Math.round(768*e/i));return ni(768,h,c=>{c.fillStyle=n,c.fillRect(0,0,768,h),c.fillStyle=s,c.textAlign="center",c.textBaseline="middle";const l=h/t.length;c.font=`${a} ${Math.round(l*r)}px Arial`,t.forEach((u,f)=>c.fillText(u,768/2,l*(f+.53),744))})}function zi(){return ni(512,320,(i,e,t)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,e,t),i.fillStyle="#1b4a8c",i.fillRect(0,0,e,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let a=0;a<6;a++)i.fillRect(s+7,r+52+a*9,50+a*13%18,3)}})}function Xl(i,e,t){return ni(256,Math.round(256*e/i),(n,s,r)=>{n.fillStyle=t?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),Wf(n,52,r*.55,30,t?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=t?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function _h(i,e){return ni(256,Math.round(256*e/i),(t,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,a)=>{t.fillStyle=r,t.fillRect(0,a*s/6,n,s/6+1)}),t.fillStyle="#fff",t.fillRect(55,12,146,40),t.fillStyle="#10295c",t.textAlign="center",t.textBaseline="middle",t.font="800 24px Arial",t.fillText("SENATI",n/2,33),t.fillStyle="#fff",t.font="900 43px Arial",ts(t,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),t.fillStyle="#ffd23f",t.font="900 31px Arial",ts(t,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),t.fillStyle="#fff",t.fillRect(n/2-34,s*.79,68,68),t.fillStyle="#111";for(let r=0;r<30;r++)t.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function yx({parent:i,levelHeight:e,levels:t,X:n,Z:s,floorWallBoxes:r,put:a,mat:o}){const h=new At;h.name="Hall central SENATI · primer piso según fotos",i.add(h);const c=e*t;r[0];const l=(v,_,z,k,Y,G,K)=>a(h,n(_-v),k-z,s(G-Y),n((v+_)/2),(z+k)/2,s((Y+G)/2),K,!1),u=(v,_,z,k,Y)=>r[v].push({x0:n(_),x1:n(z),z0:s(k),z1:s(Y)}),f=(v,_,z,k,Y,G,K)=>{l(v,_,z,k,Y,G,K),u(0,v,_,Y,G)},d={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function m(v,_,z,k,Y,G,K,xe){const ce=v[1]==="x"?s(1):n(1),it=new Ge(new sn(Y*ce,G),K);return it.position.set(n(_),z,s(k)),it.rotation.y=d[v],xe&&(it.name=xe),h.add(it),it}const g=new pn({color:16645360,toneMapped:!1}),x=o("#e9eae6",.88),p=o("#ece9df",.9),S=o("#1750a4",.62),E=o("#132e63",.7),y=o("#a5262a",.55,.2),U=o("#8f989e",.42,.5),C=o("#202429",.55,.25),B=o("#dfe3e4",.4,.3),I=o("#8c3a28",.65),b=o("#4a4f55",.8),w=new Qt({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),H=new Qt({color:13622493,roughness:.7,emissive:3161150}),Q=new Qt({color:15986650,roughness:.9,emissive:6972752}),ne=_i("#7d6c5c",[3,7]),le=_i("#8b7a69",[8,1]),ue=_i("#7f8b8d",[1,8]),me=_i("#aa9a83",[5,2]),Ie=_i("#8e8a82",[1,2]),oe=Wl("#bcb9b1","#8f8c84",[28,18]);function Se(v,_,z,k,Y,G){const K=new Ge(new sn(n(_-v),s(k-z)),Y);K.rotation.x=-Math.PI/2,K.position.set(n((v+_)/2),G,s((z+k)/2)),h.add(K)}Se(-21.43,23.8,-15,13.5,oe,.081),Se(-7.4,Ze.x1,5.35,Nn,Wl("#ae9a80","#877560",[18,5]),.084);const Le=e-.09,Fe=(v,_,z,k,Y=p)=>f(v,_,0,Le,z,k,Y),Me=Si.zigzag;Fe(-21.43,Me.A.x0,-2.57,-2.45,me),Fe(Me.A.x1,-7.65,-2.57,-2.45,me),Fe(-21.43,-16.06,.95,1.07,S),Fe(-12.74,-7.65,.95,1.07,p),l(-12.74,-7.65,0,1.05,.935,.95,S);const Pe=.12,nt=(v,_,z,k,Y=p)=>Fe(v,_,z,k,Y);nt(Me.A.x0-Pe,Me.A.x0,Me.B.z1,-2.45),nt(Me.A.x1,Me.A.x1+Pe,Me.B.z0-Pe,-2.45),nt(Me.C.x0-Pe,Me.A.x0,Me.B.z1,Me.B.z1+Pe),nt(Me.C.x1,Me.A.x1,Me.B.z0-Pe,Me.B.z0),nt(Me.C.x0-Pe,Me.C.x0,Me.D.z1,Me.B.z1),nt(Me.C.x1,Me.C.x1+Pe,Me.D.z0,Me.B.z0),nt(Me.D.xEnd-Pe,Me.C.x0,Me.D.z1,Me.D.z1+Pe),nt(Me.D.xEnd-Pe,Me.D.xEnd,Me.D.z0,Me.D.z1+Pe);for(const v of Si.doors){const _=v.id==="p1-S110";m("+z",v.x,2.76,v.z+.075,1.15,.42,Kt(1.15,.42,[v.sign||v.label.toUpperCase()]),"Rótulo "+v.label),m("+z",v.x-.95,1.9,v.z+.07,.34,.3,Kt(.34,.3,["AFORO",String(v.aforo)],{bg:"#142a78",size:.32}),"Aforo "+v.label),_&&m("+z",v.x-.95,1.55,v.z+.07,.34,.18,Kt(.34,.18,["ETI Lab. 110"],{bg:"#4a6fa8",size:.4}),"Placa ETI Laboratorio 110")}{const v=Si.doors[0].x,_=Si.doors[0].z;l(v-.76,v+.76,2.38,2.5,_-.07,_+.07,B);for(const z of[v-.76,v,v+.76])l(z-.035,z+.035,0,2.5,_-.07,_+.07,B)}{const _=Me.D.z1;l(-16.2-.5,-16.2+.5,0,2.2,_-.035,_,o("#8d9195",.55,.2)),m("-z",-16.2+.2,1.55,_-.04,.3,.42,Kt(.3,.42,["PROHIBIDO","EL INGRESO"],{bg:"#fff",fg:"#b01820",size:.3}),"Cartel prohibido"),m("-z",-16.2-.2,1.2,_-.04,.34,.28,Kt(.34,.28,["AFORO","4"],{bg:"#142a78",size:.32}),"Aforo cuarto técnico")}{const v=Me.D.xEnd,_=(Me.D.z0+Me.D.z1)/2;l(v+.005,v+.05,0,2.15,_-.45,_+.45,B),l(v+.045,v+.06,.1,2.08,_-.38,_+.38,H)}m("-x",Me.A.x1-.01,1.9,-3.6,.5,.7,Kt(.5,.7,["+","CAMILLA"],{bg:"#17824a",size:.3}),"Señal de camilla"),m("+z",-15,2.76,Me.D.z0+.075,.95,.28,Kt(.95,.28,["► SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA"),m("+z",Me.A.x1-.9,1.72,Me.B.z0+.01,1.1,.8,zi(),"Panel de avisos (zigzag)"),l(Me.A.x0+.1,Me.A.x0+.19,3,3.09,Me.B.z1,-2.45,y),l(Me.C.x0,Me.A.x0,3,3.09,Me.B.z1-.19,Me.B.z1-.1,y),l(Me.C.x0+.1,Me.C.x0+.19,3,3.09,Me.D.z1,Me.B.z1,y),l(Me.D.xEnd,Me.C.x0,3,3.09,Me.D.z1-.19,Me.D.z1-.1,y);for(const[v,_]of[[.95,4.4],[5.6,9.8],[11,13.5]])Fe(-16.06,-15.94,v,_);for(const[v,_]of[[1.07,6.4],[7.8,13.5]])Fe(-12.86,-12.74,v,_);Fe(-16.06,-12.74,13.5,13.62),m("-z",-14.4,1.75,13.485,1.5,1,zi());for(const v of[4.4,9.8,6.4]){const _=v===6.4?-12.8:-16,z=v===6.4?1.4:1.2;l(_-.09,_+.09,2.5,Le,v,v+z,p);for(const k of[v,v+z])l(_-.1,_+.1,0,2.5,k-.045,k+.045,S)}m("-x",-12.875,2.85,7.1,1.35,.5,Kt(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),l(-12.97,-12.89,.02,2.42,7.84,9.1,o("#b9c4c9",.5,.3)),Fe(-12.86,-7.65,7.8,7.92),Fe(-7.65,-7.4,4.6,7.92,ne);for(const v of Si.stairs)for(const _ of[v.xMin-.08,v.xMax+.08])f(_-.05,_+.05,0,1.1,v.zTop,v.zBottom,o("#d5d9da",.8));const Ye=o("#f6f7f4",.3),he=Wl("#bcd3d6","#8fadb3",[4,4]);for(const v of Si.bathrooms){const _=v.id==="WC1",z=(v.z0+v.z1)/2;Se(v.x0,v.x1,v.z0,v.z1,he,.086),Fe(v.x0-.12,v.x0,v.z0,v.z1),Fe(v.x0,-16.06,v.z0-.06,v.z0+.06),Fe(v.x0,-16.06,v.z1-.06,v.z1+.06);for(const Y of[v.z0+.65,v.z1-.65])f(v.x0+.2,v.x0+.85,.1,.52,Y-.24,Y+.24,Ye),l(v.x0+.05,v.x0+.24,.4,.95,Y-.26,Y+.26,Ye);f(v.x0,v.x0+1.6,0,2,z-.05,z+.05,o("#cdd7da",.7));for(const Y of[-18.2,-17.1])f(Y-.3,Y+.3,.78,.92,v.z0+.06,v.z0+.5,Ye),m("+z",Y,1.65,v.z0+.075,.62,.7,o("#9fc0cc",.12,.7));const k=_?5:10.4;m("+x",-15.925,2.76,k,1.3,.42,Kt(1.3,.42,[_?"♂  HOMBRES":"♀  MUJERES"],{bg:_?"#1251a8":"#9b2c63"}),"SS. HH. "+(_?"Hombres":"Mujeres")),m("+x",-15.925,1.6,k-.92,.34,.5,Kt(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[v,_,z]of[[-9.25,-1.7,"◄ LAB. 110 · SALÓN 210"],[-14.4,.2,"ESCALERAS · SS. HH. ►"]])m("-x",v,2.98,_,1.75,.34,Kt(1.75,.34,[z]),z);l(-20.55,-20.3,2.78,Le,-2.45,.95,S),m("-x",-20.57,3.22,-.75,2.6,.72,Kt(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),f(-19.4,-18.55,0,1.02,-2.45,-2.08,S),l(-19.42,-18.53,.5,.56,-2.1,-2.05,E);for(const v of[-17.5,-11.4])l(v-.52,v+.52,.02,2.42,-2.45,-2.4,B),l(v-.45,v+.45,.1,2.34,-2.4,-2.385,o("#b7c3c5",.6)),l(v+.26,v+.34,1.1,1.16,-2.385,-2.34,U);l(-16.72,-16.52,.55,1.18,-2.45,-2.28,y),f(-17.05,-16.55,0,Le,.62,.95,me),m("-z",-18.15,1.72,.935,1.35,1.15,zi()),m("-z",-20,1.65,.935,.72,1,Kt(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),m("-z",-10.1,1.72,.92,1.7,1.1,zi());for(const v of[-2.2,.65]){l(-21.2,-7.6,3.36,3.45,v,v+.09,y);for(let _=-20;_<-8;_+=2.4)l(_,_+.07,3.36,Le,v-.02,v+.11,y)}l(-21,-7.7,3.5,3.56,.2,.32,U);for(const v of[-19,-16.9,-14.4,-11.8,-9.4])l(v-.12,v+.12,3.59,3.63,-1.35,-.15,g);for(const v of[3,10])l(-15,-13.8,3.59,3.63,v-.1,v+.1,g);for(const[v,_]of[[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])l(v-.3,v+.3,3.59,3.63,_-.1,_+.1,g);const de=Ze.x0-.25;l(de,Ze.x0,0,c-.05,Ze.z0,-2.45,ne),l(de,Ze.x0,0,c-.05,.95,Ze.z1,ne),l(de,Ze.x0,3.12,c-.05,-2.45,.95,ne),u(0,de,Ze.x0,Ze.z0,-2.45),u(0,de,Ze.x0,.95,Ze.z1),f(de,Ze.x0,0,Le,Ze.z1,4.6,ne),f(de,Ze.x0,0,Le,7.92,Nn,ne),f(de,Ze.x0,0,Le,-Nn,Ze.z0,ne),f(Ze.x0,-6.55,0,c-.7,1.35,3.85,ue);for(const v of[6.4,19.4])m("+x",-6.53,v,2.6,.62,.46,Kt(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");m("+x",Ze.x0+.02,3.36,-.75,1.25,.36,Kt(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const Oe=(v,_,z,k,Y,G)=>{f(v-.06,v,.12,k+.12,_-z/2,_+z/2,C),m("+x",v+.006,k/2+.12,_,z,k,Y,G),u(0,v-.25,v+.06,_-z/2,_+z/2),l(v-.28,v+.14,.08,.13,_-z/2,_+z/2,U)};Oe(-6.15,4.35,.86,2.15,Xl(.86,2.15,!1),"Roll-up ETI SENATI"),Oe(-6.15,3.18,.9,2.2,_h(.9,2.2),"Roll-up Dale play 1"),Oe(-6.15,2.16,.9,2.2,_h(.9,2.2),"Roll-up Dale play 2"),m("+x",Ze.x0+.02,1.72,5.75,1.3,1.05,zi()),l(Ze.x0,Ze.x0+.015,1.1,2.35,1.02,1.34,g),m("+x",Ze.x0+.02,2.65,1.16,.3,.34,Kt(.3,.34,["S"],{bg:"#17824a",size:.75}));const ye=Ze.x1,Be=Ze.x1+.28,ct=-.45,yt=.85;l(ye,Be,0,c-.05,Ze.z0,ct,ne),l(ye,Be,0,c-.05,yt,Ze.z1,ne),l(ye,Be,2.55,c-.05,ct,yt,ne),u(0,ye,Be,Ze.z0,ct),u(0,ye,Be,yt,Ze.z1);for(const v of[ct,yt])l(ye-.035,ye+.1,0,2.55,v-.05,v+.05,B);for(const v of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])l(ye-.07,ye,v-.62,v+.62,-.31,.71,B),l(ye-.085,ye-.07,v-.52,v+.52,-.21,.61,Q),l(ye-.095,ye-.085,v-.52,v-.46,-.21,.61,U),l(ye-.1,ye-.09,v+.2,v+.46,.2,.52,g),l(ye-.05,ye,v+.9,v+1.04,-.36,.76,B);m("-x",ye-.09,11.25,-2.4,2.65,13.6,vh("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),m("-x",ye-.09,10.85,2.8,2.65,13.4,vh("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),l(ye-.26,ye-.12,3.25,3.38,-Nn+.2,Nn-.2,y);for(let v=-9;v<10;v+=1.65)l(ye-.2,ye,3.2,3.43,v,v+.08,y);const W=Kt(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});f(ye-.68,ye-.02,0,2.05,-3.55,-2.55,o("#b8161d",.5)),m("-x",ye-.69,1.08,-3.05,.88,1.82,W,"Máquina Coca-Cola"),f(ye-.68,ye-.02,0,2.05,-2.45,-1.4,C),m("-x",ye-.69,1.12,-1.93,.92,1.7,Kt(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),m("-x",ye-.015,1.7,-4.05,.85,1.05,zi()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((v,_)=>{const z=1.14+_*.37;f(ye-.52,ye-.14,.08,.88,z,z+.31,o(v,.65)),l(ye-.54,ye-.13,.88,.95,z-.01,z+.32,b),m("-x",ye-.528,.52,z+.155,.19,.2,Kt(.19,.2,["♻"],{bg:v,fg:_?"#fff":"#26603c",size:.9}))}),m("-x",ye-.02,1.2,1.87,1.55,.24,Kt(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),f(ye-.55,ye-.1,0,1.45,2.68,3.14,o("#16806d",.6)),m("-x",ye-.56,1.16,2.91,.4,.45,Kt(.4,.45,["♻"],{bg:"#5aa646",size:.8})),f(ye-.35,ye-.24,.08,2.05,3.22,3.86,C),m("-x",ye-.36,1.06,3.54,.64,1.96,Xl(.64,1.96,!0),"Roll-up negro ETI"),m("-x",ye-.02,1.68,4.22,.68,1.55,zi());function Ae(v){const _=v*Nn,z=v>0?"-z":"+z";f(Ze.x0,Ze.x1,0,Le,Math.min(_,_+v*.14),Math.max(_,_+v*.14),p);const k=_-v*.025,Y=(G,K,xe,ce,it,Ve=.05)=>l(G,K,xe,ce,Math.min(k,k-v*Ve),Math.max(k,k-v*Ve),it);for(let G=Ze.x0+.15,K=0;G<Ze.x1-1.5;G+=1.55,K++)K%5===3?Y(G+.12,G+1.43,0,2.38,Q,.02):(Y(G+.06,G+1.49,.08,.98,o("#dfe3dd",.85),.02),Y(G+.06,G+1.49,1.05,2.34,w,.025),Y(G+.75,G+.79,1.02,2.36,B,.05)),Y(G-.045,G+.045,0,2.45,S,.07),Y(G,G+1.55,1,1.06,B,.055);Y(Ze.x0,Ze.x1,2.42,2.72,S,.11),Y(Ze.x0,Ze.x1,2.72,Le,x,.03);for(const G of[-5.2,1.1,7.4])m(z,G,1.72,_-v*.12,1.05,.72,zi());for(const G of[-2.6,4.9]){const K=v*(Nn-.58);for(let xe=0;xe<4;xe++){const ce=G+xe*.55;l(ce,ce+.49,.43,.5,K-.24,K+.24,C),l(ce,ce+.49,.54,.98,K+v*.22-.035,K+v*.22+.035,C)}for(const xe of[G+.1,G+2.06])l(xe,xe+.07,.08,.43,K-.2,K+.2,U);l(G,G+2.14,.34,.4,K-.04,K+.04,U),u(0,G,G+2.14,K-.28,K+.28)}for(const G of[-3.5,8.1]){const K=v*(Nn-.4);f(G-.17,G+.17,0,.9,K-.17,K+.17,o("#5d3f2c",.7)),l(G-.15,G+.15,.92,1.34,K-.15,K+.15,new Qt({color:7127272,transparent:!0,opacity:.7}))}for(const G of[-6.9,2.9])l(G,G+.2,.85,1.45,Math.min(k,k-v*.2),Math.max(k,k-v*.2),y);m(z,0,2.92,_-v*.16,.95,.28,Kt(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}Ae(1),Ae(-1);for(const[v,_]of[[Ze.z1,Nn],[-Nn,Ze.z0]])f(ye,Be,0,Le,v,_,ne);f(-5.6,8.2,0,.43,4.82,5.34,E),l(-5.62,8.22,.43,.5,4.76,5.4,o("#1c2d52",.65)),l(-5.6,8.2,.1,.19,4.74,4.82,S);for(const[v,_]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])f(v-.06,v+.06,0,1.02,_-.06,_+.06,C);l(-5.9,-4.6,.91,.96,6.485,6.515,C),l(-4.615,-4.585,.91,.96,6.5,7.7,C),f(-6.75,-6.45,.1,1.7,6.3,6.9,U);for(let v=0;v<4;v++)l(-6.45,-6.43,.35+v*.34,.62+v*.34,6.35,6.85,S);const ve=Ze.x0,_e=Ze.x1,Ee=(ve+_e)/2,Te=(v,_,z,k,Y=0,G=.12,K=ve,xe=_e)=>{const ce=v*Ze.z1,it=ce-v*Y,Ve=ce+v*G;l(K,xe,_,z,Math.min(it,Ve),Math.max(it,Ve),k)},Ue=[ve+.2,Ee,_e-.2];function ze(v,_,z,k,Y,G){Te(v,_,z,G,.02,.03);const K=(_e-ve)/k;for(let xe=0;xe<=k;xe++){const ce=Math.min(_e-.08,ve+xe*K);Te(v,_,z,Y,.09,0,ce,ce+.08)}for(const xe of[_,z-.07])Te(v,xe,xe+.07,Y,.1,0)}function vt(v,_){Te(v,_+.98,_+1.05,U,.07,0),Te(v,_+.55,_+.59,U,.06,-.01);for(let z=ve+.1;z<_e;z+=1.15)Te(v,_,_+1,U,.06,-.01,z,z+.045)}Te(1,3.12,3.92,x,.1),Te(1,2.94,3.05,y,.3,-.18);for(let v=ve+.9;v<_e;v+=2.5){Te(1,2.98,3.2,y,.3,0,v,v+.07);const _=new Ge(new Ti(.15,12,8),g);_.position.set(n(v+.7),3.5,s(Ze.z1-.2)),h.add(_)}ze(1,3.95,4.28,14,B,H),Te(1,4.3,5.12,S,.34),vt(1,5.12),Te(1,6.5,6.57,y,.05,0);for(let v=ve+1.2;v<_e;v+=2.8){const _=new Ge(new Ti(.14,10,8),o("#f3f4f2",.4));_.position.set(n(v),6.75,s(Ze.z1-.1)),h.add(_)}Te(1,6.9,7.62,S,.16),Te(1,7.62,8.02,x,.12),ze(1,8.05,9.25,12,B,H),Te(1,9.3,10.05,le,.2),Te(1,10.7,11.55,le,.28),ze(1,12.15,13.55,16,I,w);for(let v=ve+.8;v<_e;v+=2.35)Te(1,12.55,13.15,x,.04,-.01,v,v+.48);Te(1,13.6,14.4,le,.22),Te(1,14.9,15.75,le,.34),vt(1,15.75),Te(1,18.55,19.5,le,.26),vt(1,19.5),Te(1,22,22.65,le,.2);for(let v=ve+2;v<_e;v+=3.6)Te(1,18.3,18.38,g,0,.2,v,v+1.3);Te(-1,3.15,3.98,x,.14);for(const v of[Ee-2.5,Ee+2.5])Te(-1,3.4,3.68,g,.2,-.13,v,v+.34);Te(-1,3.98,4.62,S,.3),Te(-1,4.62,6.82,x,.2),Te(-1,6.82,6.96,b,.34);for(let v=0;v<6;v++){const _=(_e-ve)/6,z=ve+v*_+.26,k=z+_-.52;Te(-1,5.1,6.28,H,.225,-.2,z,k);for(const Y of[z,(z+k)/2,k])Te(-1,5.06,6.32,B,.25,-.2,Y-.035,Y+.035)}for(const v of[8.2,12,15.8,19.55])Te(-1,v-.85,v+.12,le,.22),Te(-1,v+.75,v+.98,le,.12),v===12||v===19.55?vt(-1,v+.12):ze(-1,v+1.55,v+2.55,12,B,H);Te(-1,22.1,22.7,le,.2);for(const v of[-1,1])for(const _ of Ue)Te(v,7.95,c-.1,le,.42,-.02,_-.19,_+.19);for(const v of Ue)Te(1,5.12,7.95,S,.14,0,v-.17,v+.17);l(ve,-3.1,2.62,3.14,Ze.z0-1.7,Ze.z0+.75,S),l(ve,-3.12,3.14,4.92,Ze.z0+.68,Ze.z0+.72,w),l(-3.14,-3.12,3.14,4.92,Ze.z0-.2,Ze.z0+.72,w);for(let v=ve+.1;v<=-3.1;v+=.7)l(v,v+.05,3.14,4.92,Ze.z0+.7,Ze.z0+.76,B);for(const v of[3.14,4.1,4.9])l(ve,-3.09,v,v+.06,Ze.z0+.7,Ze.z0+.76,B);l(ve,-3.05,4.96,5.08,Ze.z0-.2,Ze.z0+.82,x);for(const v of[-.9,6.1])f(v-.16,v+.16,0,Le,Ze.z0-.2,Ze.z0+.14,S),v>0&&f(v-.58,v-.16,0,Le,Ze.z0-.2,Ze.z0+.14,Ie);for(const v of[-1,1]){for(let _=ve+1.4;_<_e;_+=2.3)l(_,_+.16,3.42,Le,Math.min(v*4.75,v*Nn),Math.max(v*4.75,v*Nn),Ie);for(const _ of[6.4,8.3])l(ve,_e,3.5,Le,v*_-.08,v*_+.08,Ie);for(let _=ve+2.2;_<_e-1;_+=4.6)for(const z of[5.7,9.1])l(_,_+1.35,3.37,3.42,v*z-.07,v*z+.07,g)}const gt=new pn({color:15332340,side:Zt,toneMapped:!1});l(ve,_e,c-.12,c-.09,-2.15,2.15,gt);for(let v=ve;v<=_e;v+=2.325)l(v-.045,v+.045,c-.2,c-.12,-2.15,2.15,S);for(const v of[-2.15,0,2.15])l(ve,_e,c-.2,c-.12,v-.05,v+.05,U);for(const v of[-1,1]){l(ve,_e,c-.35,c-.08,Math.min(v*2.2,v*4.6),Math.max(v*2.2,v*4.6),le);for(let _=ve+1;_<_e;_+=2.1)l(_,_+.18,c-.58,c-.35,Math.min(v*2.2,v*4.6),Math.max(v*2.2,v*4.6),le)}for(let v=1;v<t;v++){for(const _ of[Ze.z0,Ze.z1])u(v,de,Be,_-.14,_+.14);u(v,de,Ze.x0,Ze.z0,Ze.z1),u(v,Ze.x1,Be,Ze.z0,Ze.z1)}h.userData.visualRevision="ATRIO-R3";const P=_i("#796253",[4,8]),T=_i("#6b5d50",[8,2]),ie=_i("#8d999a",[2,9]);P.roughness=.91,T.roughness=.88,ie.roughness=.86;for(const v of[P,T,ie])v.bumpMap=v.map,v.bumpScale=.025,v.userData.senatiAuthored=!0;const L=o("#0B3B8C",.46),ae=o("#d5d1c9",.75),ee=_i("#79746c",[6,2]);ee.bumpMap=ee.map,ee.bumpScale=.018;const Re=new Gn({color:"#b8c7c8",roughness:.16,metalness:.04,transparent:!0,opacity:.55,depthWrite:!1,side:Zt,clearcoat:.45,ior:1.5,envMapIntensity:1.15}),fe=ni(512,512,(v,_,z)=>{v.fillStyle="#b9b2a6",v.fillRect(0,0,_,z);let k=923;const Y=()=>(k=Math.imul(k,1664525)+1013904223>>>0)/4294967296;for(let G=0;G<220;G++){const K=Y()*_,xe=Y()*z;v.strokeStyle=G%3?"#827b7045":"#f5efe366",v.lineWidth=.7+Y()*2,v.beginPath(),v.moveTo(K,xe),v.lineTo(K+Y()*10-5,xe+40+Y()*120),v.stroke()}Kc(v,_,z,3500,["#b1a99d35","#eae5da32","#71695b18"],2),v.strokeStyle="#827a70",v.lineWidth=2.2,v.strokeRect(0,0,_,z),v.beginPath(),v.moveTo(_/2,0),v.lineTo(_/2,z),v.stroke(),v.strokeStyle="#e0d9cb",v.lineWidth=1,v.strokeRect(2,2,_-4,z-4)},{lit:!1,repeat:[(Ze.x1-Ze.x0)/1.2,(Ze.z1-Ze.z0)/1.2]});fe.roughness=.42,fe.metalness=.02,fe.envMapIntensity=.95,fe.bumpMap=fe.map,fe.bumpScale=.012,fe.userData.senatiAuthored=!0;const A=new Ge(new sn(n(Ze.x1-Ze.x0),s(Ze.z1-Ze.z0)),fe);A.name="Atrio · porcelanato pulido de referencia",A.rotation.x=-Math.PI/2,A.position.set(n((Ze.x0+Ze.x1)/2),.093,0),A.receiveShadow=!0,h.add(A);for(const v of h.children){if(!v.isMesh||v===A)continue;const _=v.position;v.geometry.parameters;const z=_.x/n(1),k=_.z/s(1);z<Ze.x0-.4||z>Ze.x1+.4||Math.abs(k)>Nn+.25||(v.material===ne&&_.y>3.15?v.material=P:v.material===le&&_.y>7.5?v.material=T:v.material===ue&&_.y>3?v.material=ie:v.material===S&&_.y>3.8?v.material=L:v.material===x&&_.y>3.8?v.material=ae:v.material===w&&_.y>3.1?v.material=Re:v.material===Ie&&_.y>3.35&&_.y<e&&(v.material=ee),[P,T,ie,ee,L,ae].includes(v.material)&&(v.receiveShadow=!0,v.castShadow=v.material!==ae))}for(const[v,_,z,k,Y]of[[Ze.x0+3,c-4,0,220,22],[Ze.x1-3,c-4,0,190,22],[Ze.x0+2.7,3.15,0,55,9],[Ze.x1-2.7,3.15,0,55,9]]){const G=new Zc(16771795,k,Y,2);G.position.set(n(v),_,s(z)),G.castShadow=!1,h.add(G)}const D=ni(64,64,(v,_,z)=>{const k=v.createLinearGradient(0,0,0,z);k&&(k.addColorStop(0,"#30251f40"),k.addColorStop(1,"#30251f00"),v.fillStyle=k,v.fillRect(0,0,_,z))});D.transparent=!0,D.depthWrite=!1,D.side=Zt;for(const v of[-1,1]){const _=new Ge(new sn(n(Ze.x1-Ze.x0),s(.8)),D);_.rotation.x=-Math.PI/2,_.rotation.z=v===1?0:Math.PI,_.position.set(n((Ze.x0+Ze.x1)/2),.096,s(v*(Ze.z1-.4))),h.add(_)}for(const v of h.children)v.isMesh&&v.material===gt&&(v.material=new pn({color:16050648,side:Zt,toneMapped:!1}));const R=[];function N(v,_,z,k,Y={}){return v.userData.hallAction={kind:_,title:z,body:k,...Y},R.push(v),v}function Z(v){return ni(512,1024,(_,z,k)=>{_.fillStyle=v?"#ae2026":"#15191d",_.fillRect(0,0,z,k),_.fillStyle="#edf2f5",_.fillRect(24,24,464,118),_.fillStyle=v?"#b21f26":"#1a2838",_.textAlign="center",_.font="900 52px Arial",_.fillText(v?"BEBIDAS":"SNACKS",256,100),_.fillStyle="#111c25",_.fillRect(32,158,350,620);const Y=["#da3838","#3e92cf","#f2bb45","#6aae55","#e4e2d1","#a65aaa"];for(let G=0;G<4;G++){for(let K=0;K<3;K++){const xe=46+K*110,ce=180+G*148;_.fillStyle=Y[(G*3+K)%6],_.fillRect(xe,ce,76,98),_.fillStyle="#ffffffbd",_.fillRect(xe+10,ce+32,56,24),_.fillStyle="#111a22",_.font="bold 18px Arial",_.fillText(String(G*3+K+1),xe+38,ce+88)}_.fillStyle="#89949a",_.fillRect(37,292+G*148,337,6)}_.fillStyle="#8496a22b",_.fillRect(32,158,350,620),_.fillStyle="#242c32",_.fillRect(395,198,91,230),_.fillStyle="#63d7a6",_.fillRect(407,215,67,48),_.fillStyle="#f0f3f4";for(let G=0;G<9;G++)_.fillRect(408+G%3*23,290+Math.floor(G/3)*24,16,16);_.fillStyle="#090e12",_.fillRect(88,831,335,115),_.fillStyle="#8a9499",_.fillRect(96,831,318,13),_.fillStyle="#eef2f3",_.font="bold 26px Arial",_.fillText("RECOGE AQUÍ",256,991)})}for(const v of h.children.slice())if(v.isMesh)if(v.name==="Máquina Coca-Cola"||v.name==="Máquina de snacks"){const _=v.name==="Máquina Coca-Cola",z=Z(_);v.material=new Qt({map:z.map,emissiveMap:z.map,emissive:16777215,emissiveIntensity:.65,roughness:.34,metalness:.1,side:Zt}),v.name=_?"Máquina Coca-Cola":"Máquina de snacks";const k=new Ge(_?new nn(.055,.055,.18,10):new ri(.12,.16,.045),o(_?"#247bbc":"#e3ad34",.53));k.visible=!1,k.position.copy(v.position),k.position.x-=.12,k.position.y=.4,h.add(k);let Y=0;N(v,"vending",_?"Comprar bebida":"Comprar snack","Elige un producto con créditos virtuales.",{machine:_?"drink":"snack",use:()=>{const G=++Y;k.visible=!0;const K=performance.now();function xe(ce){if(G!==Y)return;const it=Math.min(1,(ce-K)/420);k.position.y=.68-.35*it,k.rotation.z=it*.85,it<1?requestAnimationFrame(xe):setTimeout(()=>{G===Y&&(k.visible=!1)},1200)}requestAnimationFrame(xe)}})}else v.name==="Roll-up ETI SENATI"?N(v,"brochure","Tomar folleto ETI","Recoge o devuelve un folleto de orientación académica."):(v.name==="Roll-up Dale play 1"||v.name==="Roll-up Dale play 2")&&N(v,"activity","Reto tecnológico","Completa una pregunta sobre redes o programación.",{activity:v.name.endsWith("1")?"network":"code"});const te=ni(256,512,(v,_,z)=>{v.clearRect(0,0,_,z),v.fillStyle="#285c39",v.fillRect(83,40,90,78),v.fillStyle="#548e49",v.fillRect(44,115,168,168),v.fillRect(18,131,42,167),v.fillRect(196,131,42,167),v.fillStyle="#273b3c",v.fillRect(73,280,46,165),v.fillRect(137,280,46,165),v.fillStyle="#b12329",v.fillRect(26,460,204,38)});te.transparent=!0,te.alphaTest=.4,te.depthWrite=!0;for(const v of[.85,1.46]){const _=m("+x",-6.1,1.03,v,.58,2.06,te,"Figura promocional del atrio");N(_,"activity","Reto de orientación","Pon a prueba lo que sabes del campus.",{activity:"orientation"})}const q=m("+x",-6.41,1.35,6.6,.31,.4,Xl(.31,.4,!1),"Folleto ETI manipulable");return N(q,"brochure","Recoger folleto del exhibidor","Puedes recogerlo y devolverlo.",{use:v=>{q.visible=!v}}),h.userData.hallActions=R,h}function Ex(i,e){const{sx:t,sz:n,root:s,M:r,surface:a,box:o,rail:h,stairs:c,ramp:l,tree:u,planter:f,bench:d,collisions:m}=e,g=oe=>oe/t,x=oe=>oe/n,p=i.frontX+3.6*t,S=i.baseX,E=i.z0-1*n,y=i.z1+1*n,U=(oe,Se,Le,Fe,Me,Pe=0,nt="brick")=>a(oe,g((Se+Le)/2),x((Fe+Me)/2),g(Le-Se),x(Me-Fe),Pe,nt);U("Atrio posterior elevado V20",S,p,E,y);const C=3.4*n,B=3.6*n,I=3.6;c("Escalera posterior hacia estacionamiento",g(p+I/2),x(C),B,I,-1.15,0,Math.PI/2);const b=1.85,w=.38,H=p+b/2+.18,Q=H+b+w,ne=Math.min(y-2.1,20*n),le=ne-8,ue=(ne+le)/2;l("Rampa posterior superior",g(H),x(ue),b,ne-le,-.575,0,Math.PI),l("Rampa posterior inferior",g(Q),x(ue),b,ne-le,-1.15,-.575,0),U("Descanso intermedio de rampas",H-b/2-.06,Q+b/2+.06,le-1.85,le,-.575),U("Descanso superior de rampa",p,H+b/2+.06,ne,ne+1.85),U("Descanso inferior hacia estacionamiento",Q-b/2-.08,Q+b/2+.08,ne,ne+1.85,-1.15);const me=[[E,C-B/2-.12],[C+B/2+.12,ne-.08],[ne+1.93,y]];for(const[oe,Se]of me)Se-oe<.25||(o(s,.24,.62,Se-oe,p-.12,.31,(oe+Se)/2,r.blue,!0),o(s,.28,.06,Se-oe,p-.12,.65,(oe+Se)/2,r.white),h(s,[p-.12,.68,oe],[p-.12,.68,Se]),o(s,.04,.045,Se-oe,p-.12,1.18,(oe+Se)/2,r.steel));function Ie(oe,Se,Le){const Fe=i.frontX+.2,Me=p-1.2*t,Pe=Se*i.leftBlockZ/9.5,nt=Le*i.leftBlockZ/9.5,Ye=.12;U(oe,Fe+Ye,Me-Ye,Pe+Ye,nt-Ye,.025,"grass");for(const[he,de,Oe,ye]of[[Fe,Fe+Ye,Pe,nt],[Me-Ye,Me,Pe,nt],[Fe+Ye,Me-Ye,Pe,Pe+Ye],[Fe+Ye,Me-Ye,nt-Ye,nt]]){const Be=o(s,de-he,.1,ye-Oe,(he+de)/2,.05,(Oe+ye)/2,r.white,!0);Be.name="Bordillo blanco · "+oe;const ct=o(s,de-he,.025,ye-Oe,(he+de)/2,.0125,(Oe+ye)/2,r.blue,!0);ct.name="Zócalo azul · "+oe}}Ie("Césped superior frente al bloque blanco",7.1,11.9),Ie("Césped superior al costado del portal",-1.65,.75);for(const oe of[E+2.05,y-2.05]){const Se=p-1.25*t;f(g(Se),x(oe),1.45,2.4,0),oe>0&&u(g(Se),x(oe),.02,!0,!1,3);const Le=oe>0?oe-3.1:oe+3.1;Math.abs(Le-C)>B/2+1.8&&d(g(p-1.45),x(Le),Math.PI/2)}return{edge:p,center:C,rHigh:ne,rLow:le,uX:H,lX:Q}}const wv=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],He=(i,e=.83,t=0)=>new Qt({color:i,roughness:e,metalness:t}),bx=Tr.clamp;function Av(i,e){const t={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return t?Math.abs(Number(i.pos_x)-t.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2+t.frontOffset))<.03:!1}function Rv(i,e){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2-1.5))<.03}function ur(i,e,t,n,s,r){const a=i/2,o=e/2,h=new Vt;h.setAttribute("position",new wt([-a,r,-o,a,r,-o,a,s,o,-a,s,o,-a,n,-o,a,n,-o,a,t,o,-a,t,o],3)),h.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const c=h.toNonIndexed();return c.computeVertexNormals(),c}function Tx(i,{width:e=56,depth:t=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:a}={}){var Re,fe;const o=new At;o.name="Exterior · recorrido del video 1–7",i.add(o);const h=e/56,c=t/38,l=A=>A*h,u=A=>A*c,f=[...r],d=[],m=[],g={blue:He(n),white:He("#ecece6"),concrete:He("#aaa79e"),stone:He("#6c706e"),yellow:He("#d6ad59"),steel:He("#adb7b9",.29,.75),black:He("#232e34"),red:He("#a53b34"),green:He("#78a349"),grass:He("#648c40"),foliage:He("#34633d"),leaf:He("#487a44"),trunk:He("#75634d"),glass:He("#253d42",.26,.3),orange:He("#ed783a"),bag:He("#40ac69"),violet:He("#a29dc4"),lilac:He("#c0badb")},x=new ri(1,1,1),p=new Dr(1,1);function S(A,D,R,N,Z,te,q,v,_=!1){const z=new Ge(x,v);if(z.scale.set(D,R,N),z.position.set(Z,te,q),z.castShadow=R>.15,z.receiveShadow=!0,A.add(z),_){z.updateWorldMatrix(!0,!1);const k=new ii().setFromObject(z);f.push({x0:k.min.x,x1:k.max.x,z0:k.min.z,z1:k.max.z})}return z}function E(A,D=0,R=0,N=0){const Z=new At;return Z.name=A,Z.position.set(D,R,N),o.add(Z),m.push(A),Z}function y(A,D,R,N=.035,Z=g.steel){const te=new X(...D),q=new X(...R),v=q.clone().sub(te),_=new Ge(new nn(N,N,v.length(),6),Z);return _.position.copy(te.add(q).multiplyScalar(.5)),_.quaternion.setFromUnitVectors(new X(0,1,0),v.normalize()),A.add(_),_}function U(A){const D=document.createElement("canvas");D.width=D.height=256;const R=D.getContext("2d");R.fillStyle=A==="asphalt"?"#26292c":A==="road"?"#a8a9a6":A==="brick"?"#8d9290":A==="grass"?"#6f9245":A==="tile"?"#bcbeb9":"#b5b4ad",R.fillRect(0,0,256,256);let N=78;const Z=()=>(N=N*1664525+1013904223>>>0,N/4294967296);for(let q=0;q<2400;q++){const v=Z();R.fillStyle=`rgba(${v>.5?"255,255,230":"40,48,30"},.09)`,R.fillRect(Z()*256,Z()*256,1+Z()*3,1+Z()*3)}if(R.strokeStyle=A==="brick"?"#616a68":"#92948e",R.lineWidth=1,A==="brick")for(let q=-32;q<288;q+=32)for(let v=-64;v<288;v+=64)R.strokeRect(v+(q%64?32:0),q,64,32);else if(A==="tile")for(let q=0;q<4;q++)R.strokeRect(q*64,0,64,256);else if(A==="road"){R.strokeStyle="#7f817e",R.lineWidth=2,R.strokeRect(0,0,256,256),R.lineWidth=1,R.strokeStyle="#8d8f8b";for(let q=0;q<3;q++){R.beginPath();let v=Z()*256,_=Z()*256;R.moveTo(v,_);for(let z=0;z<7;z++)v+=(Z()-.5)*60,_+=(Z()-.2)*40,R.lineTo(v,_);R.stroke()}}else A!=="grass"&&A!=="asphalt"&&R.strokeRect(0,0,256,256);const te=new Mn(D);return te.colorSpace=Xt,te.wrapS=te.wrapT=Pn,A==="brick"&&(te.center.set(.5,.5),te.rotation=Math.PI/4),te}const C={road:U("road"),asphalt:U("asphalt"),brick:U("brick"),concrete:U("concrete"),grass:U("grass"),tile:U("tile")},B=new Map;function I(A,D,R,N,Z,te=0,q="concrete"){D=l(D),R=u(R),N=l(N),Z=u(Z);const v=`${q}:${N}:${Z}`;if(!B.has(v)){const z=C[q].clone(),k=q==="tile"?4:q==="brick"?2:q==="road"?6:4,Y=q==="tile"?1.18:k;z.repeat.set(N/k,Z/Y),B.set(v,new Qt({map:z,roughness:.97}))}const _=S(o,N,.12,Z,D,te-.06+(d.length+1)*15e-5,R,B.get(v));if(_.name=A,te>-1.1){const z=te-.1,k=S(o,N-.02,z+1.31,Z-.02,D,(z-1.31)/2,R,g.concrete);k.name="Relleno · "+A}return d.push({x0:D-N/2,x1:D+N/2,z0:R-Z/2,z1:R+Z/2,y:te}),_}function b(A,D,R,N,Z,te,q,v="#1251cb",_=0){const z=document.createElement("canvas");z.width=1024,z.height=512;const k=z.getContext("2d");k.fillStyle=v,k.fillRect(0,0,1024,512),k.fillStyle="#fff",k.textAlign="center",k.textBaseline="middle";const Y=D.split(`
`);k.font=`bold ${Y.length>3?49:68}px Arial`,Y.forEach((xe,ce)=>k.fillText(xe,512,256+(ce-(Y.length-1)/2)*86,970));const G=new Mn(z);G.colorSpace=Xt;const K=new Ge(new sn(R,N),new pn({map:G,side:Zt}));return K.position.set(Z,te,q),K.rotation.y=_,A.add(K),K}function w(A,D,R){y(A,[D[0],D[1]+1,D[2]],[R[0],R[1]+1,R[2]]);const N=Math.ceil(Math.hypot(R[0]-D[0],R[2]-D[2])/1.8);for(let Z=0;Z<=N;Z++){let te=Z/N;const q=D.map((v,_)=>v+(R[_]-v)*te);y(A,q,[q[0],q[1]+1,q[2]],.027)}}function H(A,D,R,N,Z,te,q,v=0,_=!1){const z=E(A,l(D),0,u(R));z.rotation.y=v;const k=8;for(let Y=0;Y<k;Y++){const G=(q-te)*(Y+1)/k;S(z,N,G,Z/k,0,te+G/2,Z/2-(Y+.5)*Z/k,_?g.yellow:g.stone),S(z,N,.022,.055,0,te+G+.012,Z/2-Y*Z/k-.04,g.steel)}for(const Y of[-N/2+.16,0,N/2-.16])w(z,[Y,te,Z/2],[Y,q,-Z/2]);d.push({x0:l(D)-N/2,x1:l(D)+N/2,z0:u(R)-Z/2,z1:u(R)+Z/2,stairs:!0,x:l(D),z:u(R),rot:v,w:N,run:Z,low:te,high:q})}function Q(A,D,R,N,Z,te,q,v=0,_){const z=E(A,l(D),0,u(R));z.rotation.y=v;const k=new Ge(ur(N,Z,te,q,_??te-.13,_??q-.13),g.concrete);k.name="Superficie de la rampa",k.receiveShadow=!0,z.add(k);for(const Y of[-1,1]){const G=Y*N/2,K=new Ge(ur(.16,Z,te+.69,q+.69,te-.05,q-.05),Y<0?g.blue:g.white);K.position.x=G,K.castShadow=K.receiveShadow=!0,z.add(K),w(z,[G,te,Z/2],[G,q,-Z/2]),K.updateWorldMatrix(!0,!1);const xe=new ii().setFromObject(K);f.push({x0:xe.min.x,x1:xe.max.x,z0:xe.min.z,z1:xe.max.z})}if(_===void 0)for(let Y=.18;Y<Z;Y+=.18){const G=te+(q-te)*Y/Z;S(z,N,.012,.018,0,G+.012,Z/2-Y,g.stone)}d.push({ramp:!0,x:l(D),z:u(R),rot:v,w:N,run:Z,low:te,high:q})}function ne(A,D,R=0,N=!1,Z=!1,te=N?6.3:4.1){A=l(A),D=u(D);const q=E(N?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",A,R,D),v=te,_=N?v/6.3:1;if(y(q,[0,0,0],[.13*_,v,0],N?.21*_:.15,g.trunk),y(q,[0,0,0],[.025*_,1.1*_,0],N?.22*_:.16,g.white),N)for(let z=0;z<9;z++){let k=z*Math.PI*2/9;const Y=new Ge(p,g.leaf);Y.scale.set(.46*_,.18*_,2.1*_),Y.position.set(Math.sin(k)*1.2*_,v-.25*_,Math.cos(k)*1.2*_),Y.rotation.set(-.25,k,0),q.add(Y)}else for(let z=0;z<5;z++){let k=z*2.4;y(q,[.06,2.1,0],[Math.cos(k),v-.5,Math.sin(k)],.055,g.trunk);const Y=new Ge(p,z%2?g.foliage:g.leaf);if(Y.scale.set(1.45,.9,1.35),Y.position.set(Math.cos(k)*.65,v-.2+z%2*.35,Math.sin(k)*.65),Y.castShadow=!0,q.add(Y),Z){const G=new Ge(p,He("#bc684c"));G.scale.set(.9,.18,.7),G.position.copy(Y.position).add(new X(0,.8,0)),q.add(G)}}return f.push({x0:A-.25,x1:A+.25,z0:D-.25,z1:D+.25}),q}function le(A,D,R,N,Z=0,te=!1){const q=l(A),v=u(D),_=l(R),z=u(N),k=E("Jardinera elevada · piedra y césped");if(S(k,_,.45,z,q,Z-.22,v,g.stone,!0),I("Césped",A,D,R-.16,N-.16,Z+.02,"grass"),te)for(let Y=0;Y<Math.ceil(R/.9);Y++){const G=l(A-R/2+(Y+.5)*R/Math.ceil(R/.9)),K=new Ge(p,g.foliage);K.scale.set(.75,.9,.72),K.position.set(G,Z+.8,v),k.add(K);for(let xe=0;xe<3;xe++){const ce=new Ge(p,xe%2?g.violet:g.lilac);ce.scale.set(.1,.08,.1),ce.position.set(G+.35*Math.cos(Y+xe*2),Z+1+xe*.15,v+.6),k.add(ce)}}return k}function ue(A,D,R=0){const N=E("Agave",l(A),R,u(D));for(let Z=0;Z<9;Z++){const te=Z*2.4,q=new Ge(new ns(.11,.85,4),g.leaf);q.position.set(Math.cos(te)*.22,.32,Math.sin(te)*.22),q.rotation.set(Math.cos(te)*.5,0,Math.sin(te)*.5),N.add(q)}}function me(A,D,R=0,N=0){const Z=E("Banca de granito oscuro",l(A),N,u(D));Z.rotation.y=R,S(Z,3.3,.16,.72,0,.47,0,g.black,!0);for(const te of[-1.2,1.2])S(Z,.24,.4,.62,te,.2,0,g.stone)}function Ie(A,D,R=!1){const N=E(R?"Farola doble":"Poste rojo con luminaria",l(A),-1.15,u(D));S(N,.3,.3,.3,0,.15,0,g.red),y(N,[0,0,0],[0,6,0],.065,R?g.steel:g.red);for(const Z of R?[-1,1]:[1])y(N,[0,5.5,0],[Z*.95,6.2,0],.045),S(N,.43,.09,.22,Z*1,6.2,0,g.white)}function oe(A,D,R=-1.15){const N=E("Cono naranja",l(A),R,u(D));S(N,.45,.045,.45,0,.025,0,g.orange);const Z=new Ge(new ns(.19,.67,10),g.orange);Z.position.y=.36,N.add(Z);const te=new Ge(new nn(.1,.13,.11,10),g.white);te.position.y=.4,N.add(te)}function Se(A,D,R,N,Z=0,te=!1){const q=E(A,l(D),0,u(R));q.rotation.y=Z;for(let v=-N/2;v<=N/2;v+=te?.2:.35)S(q,.035,2.45,.035,v,1.23,0,g.black);for(const v of[.2,1.2,2.4])S(q,N,.055,.065,0,v,0,g.black);for(const v of[-N/2,N/2])S(q,.12,2.65,.12,v,1.32,0,g.black);te&&w(q,[-N/2,0,0],[N/2,0,0])}function Le(A,D,R="#d9dfe0",N=0,Z=!1,te=!1){const q=E(Z?"Camión de prácticas":te?"Furgón estacionado":"Auto estacionado",l(A),-1.15,u(D));q.rotation.y=N;const v=He(R,.4,.25);S(q,1.85,.57,Z?5.8:4.1,0,.68,0,v,!0),S(q,1.67,te?1.55:.82,Z?1.7:te?3.4:2.25,0,te?1.7:1.28,Z?1.85:-.1,v),S(q,1.52,.52,.035,0,te?1.95:1.48,Z?2.72:te?1.72:1.04,g.glass);for(const _ of[-1,1]){S(q,.03,.49,Z?1.38:1.9,_*.85,1.45,Z?1.85:-.1,g.glass);for(const z of[-1.36,1.36]){const k=new Ge(new nn(.35,.35,.18,12),g.black);k.rotation.z=Math.PI/2,k.position.set(_*.91,.36,z),q.add(k)}S(q,.39,.15,.04,_*.55,.75,Z?2.93:2.07,g.white)}if(Z){S(q,1.88,.16,4,0,1.02,-.9,g.stone);for(const _ of[-2.7,-.9,.8])S(q,1.85,.43,.07,0,1.3,_,g.white)}}I("Suelo general",4,0,144,112,-1.3),I("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),I("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),I("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const Fe=s?s.westX/h:-29;I("Plaza de las zonas de seguridad 3 y 4",(Fe-49)/2,0,Fe+49,46,0),I("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),a||I("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),I("Vereda junto a talleres",0,-30.1,88,2.2,-.96),I("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),I("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const Me=-23.2,Pe=37.2,nt=32.45,Ye=1.3;I("Base del seto (junto al edificio)",(Me+Pe)/2/h,31.3/c,(Pe-Me)/h,2.2/c,0,"concrete"),I("Vereda adoquinada de la pista",(Me+Pe)/2/h,35/c,(Pe-Me)/h,2.2/c,-.96,"brick"),a||I("Terraza trasera",32.3/h,0,3.9/h,59/c,0,"concrete"),S(o,l(87),.18,.16,0,-1.08,u(31.6),g.yellow),S(o,Pe-Me,.3,.2,(Me+Pe)/2,-1,36.2,g.yellow);for(const A of[-28.2,-22.55])S(o,l(89),.16,.14,0,-1.08,u(A),g.yellow);const he=E("Acceso 2 · muro azul y escalinata"),de=-34.4;S(he,Pe-Me,Ye+1.2,.3,(Me+Pe)/2,(Ye-1.2)/2,nt,g.blue,!0),S(he,Pe-Me,.12,.42,(Me+Pe)/2,Ye+.06,nt,g.white);{const A=E("Seto recortado junto al muro azul"),D=He("#3f7d3a",.95),R=Math.round((Pe-Me)/3);for(let N=0;N<R;N++){const Z=(Pe-Me)/R,te=Me+Z*(N+.5);S(A,Z-.12,Ye+.56,1,te,(Ye-1.36)/2,33.2,D,!0);for(let q=0;q<5;q++){const v=new Ge(p,He(q%2?"#4c8c45":"#386f35",.95));v.scale.set(.42,.32,.55),v.position.set(te-Z/2+.35+q*(Z-.7)/4,Ye-.35,33.2),A.add(v)}}for(const N of[-14,-2,10,22,33])ne(N/h,33.2/c,-.96,!1,!1,5.4);for(const N of[-8,4,16,28]){const Z=E("Palma cica",N,-.96,34.4);for(let te=0;te<10;te++){const q=te*Math.PI*2/10,v=new Ge(new ns(.09,1.5,4),g.leaf);v.position.set(Math.cos(q)*.5,.8,Math.sin(q)*.5),v.rotation.set(Math.sin(q)*1,0,-Math.cos(q)*1),Z.add(v)}S(Z,.14,.8,.14,0,.4,0,g.trunk)}}H("Escalinata amarilla del inicio",de,24.8,l(5.8),u(3.6),-1.15,0,0,!0);for(let A=0;A<8;A++)S(o,l(.45),.012,u(4.8),l(de+A*.75-2.625),-1.135,u(29),g.white);for(const A of[-8,14])for(let D=0;D<9;D++)S(o,3.2,.012,.5,A,-1.135,37+D*1,g.white);const Oe=-29,ye=-18.8,Be=24.35;Q("Rampa junto al acceso 2",(Oe+ye)/2,Be,u(2.2),l(ye-Oe),-1.15,0,Math.PI/2,-1.27),I("Descanso inferior de la rampa frontal",ye+.9,Be,1.8,2.2,-1.15),S(he,l(2.3),1.03,u(3.25),l(Oe-1.15),-.635,u(23.825),g.concrete),I("Descanso superior de la rampa frontal",Oe-1.15,23.825,2.3,3.25,0,"brick"),S(he,l(2.3),.69,.16,l(Oe-1.15),.345,u(25.45),g.blue,!0);for(const A of[8,-8]){const D=E("Zona de seguridad circular",l(-39),.022,u(A)),R=new Ge(new Bs(4.3,64),He("#83b3a2"));R.rotation.x=-Math.PI/2,D.add(R);const N=new Ge(new Ir(4.25,4.36,64),g.yellow);N.rotation.x=-Math.PI/2,N.position.y=.005,D.add(N);const Z=b(D,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");Z.rotation.x=-Math.PI/2}for(const A of[12,-13]){const D=le(-30.1,A,3.4,5.8,0);ue(-30.5,A-1),ue(-29.4,A+1),ne(-30,A,0),me(-32.9,A,Math.PI/2),b(D,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,l(-28.25),2,u(A),"#147faa",-Math.PI/2)}if(s){const{westX:A,blueX:D,recessStart:R,recessEnd:N,blueStart:Z,doorX:te,doorZ:q,halfWidth:v}=s,_=l(-31.8),z=te-_;I("Atrio de concreto de la entrada",(_+te)/(2*h),(R+N)/(2*c),z/h,(N-R)/c,0,"concrete");const k=l(3.6);I("Losetas grises bajo el pórtico",(te-k/2)/h,q/c,k/h,(2*v+.36)/c,0,"tile");const Y=E("Borde amarillo y rejilla frente al acceso");S(Y,.065,.016,u(2.55),te-l(2.5),.016,q,g.yellow);const G=A-l(1.6);S(Y,.58,.018,2*v+.17,G,.014,q,g.stone);for(let Dt=0;Dt<9;Dt++)S(Y,.021,.008,2*v+.11,G-.25+Dt*.062,.026,q,g.black);const K=.18,xe=A-l(2.6),ce=q-v-.55,it=Z-.05,Ve=(Dt,Bt,_t,Ke,pe)=>I(Dt,(Bt+_t)/(2*h),(Ke+pe)/(2*c),(_t-Bt)/h,(pe-Ke)/c,K,"concrete");Ve("Vereda elevada izquierda",xe,A,-u(19),ce),Ve("Vereda elevada derecha",xe,A,it,u(19)),Ve("Vereda elevada bajo el pórtico",A,D,it,N);for(const[Dt,Bt]of[[-u(19),ce],[it,u(19)]])S(o,.18,K+.012,Bt-Dt,xe+.07,(K+.012)/2,(Dt+Bt)/2,g.yellow);for(const Dt of[ce,it])S(o,A-xe,.02,.12,(A+xe)/2,K+.008,Dt,g.yellow);const bt=(D-l(.75))/h,Rt=(Z+(N-Z)*.57)/c;le(bt,Rt,1.1,2.3,K),ne(bt,Rt,K,!0,!1,2.68),ue(bt-.2,Rt+.72,K);for(const Dt of[.34,.82])me((A-l(.75))/h,(Z+(N-Z)*Dt)/c,Math.PI/2,K)}{let ce=function(O,$,se,re,be,we,De,ke,ut=!1){const Mt=S(A,l($),se,u(re),l(be),we,u(De),ke,ut);return Mt.name=O,Mt},it=function(O,$,se,re,be,we){const De=re-se,ke=we-be,ut=(se+re)/2,Mt=(be+we)/2;ce(O,.028,ke,De,$,Mt,ut,Y,!0);for(const xt of[se,re])ce("Montante de mampara",.075,ke+.06,.065,$+.018,Mt,xt,te);for(const xt of[be,we])ce("Marco horizontal",.075,.065,De,$+.018,xt,ut,te);ce("Travesaño negro superior",.06,.048,De,$+.026,we-.56,ut,te);for(const xt of[1.1,1.29])ce("Franja ámbar del vidrio",.014,.064,De-.1,$+.029,xt,ut,v)},ft=function(O,$,se,re,be){const we=new At;return we.name=O,we.position.set(l($),se,u(re)),we.userData.campusAction=be,A.add(we),we},ot=function(O,$,se,re,be,we){const De=new Ge($,se);return De.name=O,De.position.set(l(re),be,u(we)),De.castShadow=De.receiveShadow=!0,A.add(De),De},M=function(O,$,se=!1){ce("Mesa rectangular de cafetería",.72,.065,1.12,O,.76,$,se?k:N);for(const we of[-.27,.27])for(const De of[-.46,.46])ce("Pata metálica de mesa",.045,.72,.045,O+we,.36,$+De,te);const re=l(-52+O),be=u(3+$);f.push({x0:re-.46,x1:re+.46,z0:be-.46,z1:be+.46});for(const we of[-1,1]){ce("Asiento de silla",.38,.09,.38,O+.74*we,.45,$,k),ft("Asiento cafetería",O+.74*we,0,$,{kind:"bench",title:"Sentarse · silla de cafetería",seatTop:.495,yaw:we>0?Math.PI/2:-Math.PI/2,range:1.2,priority:-1}),ce("Respaldo de silla",.065,.37,.39,O+.93*we,.68,$,k);for(const De of[-.14,.14])for(const ke of[-.14,.14])ce("Pata de silla",.032,.43,.032,O+.74*we+De,.22,$+ke,te)}},J=function(O,$,se,re,be){ce(O,re,.36,be,$,.23,se,z,!0),ce("Base rojiza de banca",re+.025,.08,be+.025,$,.04,se,_),ce("Coronación rojiza de banca",re+.09,.075,be+.09,$,.4125,se,_)};const A=E("Cafetería y caseta técnica",l(-52),0,u(3));A.userData.photoReference="CAFETERIA-R13",A.userData.visualRevision="CAFE-R18";const D=He("#123b79",.96),R=He("#103366",.92),N=He("#898276",.96),Z=He("#b7b7ac",.87),te=He("#242b30",.43,.52),q=He("#bfc4c5",.3,.72),v=He("#ce8d36",.57),_=He("#843f36",.8),z=He("#a39c90",.96),k=He("#bda078",.82);k.name="Madera cafetería",k.userData.senatiSurface="wood";const Y=new Gn({color:"#a9c1bf",metalness:0,roughness:.21,transparent:!0,opacity:.24,depthWrite:!1,side:Zt,envMapIntensity:.8,clearcoat:.25});Y.userData.senatiAuthored=!0;const G=He("#eeebe0",.9),K=He("#535753",.88),xe=new Qt({color:"#f0e5c7",emissive:"#fff0c8",emissiveIntensity:.65,roughness:.7});N.userData.senatiSurface="concrete",D.userData.senatiSurface="concrete",te.userData.senatiSurface="metal",z.userData.senatiSurface="concrete",I("Cafetería · piso y paso lateral",-52,3,7.6,12.2,0,"road"),I("Cafetería · terraza de concreto",-50.5,-5.65,10.1,6.5,0,"tile"),I("Salida posterior pasadizo R17",-55.05,7.55,1.75,2.3,0,"road"),I("Conexión posterior al patio R17",-54.8,9.18,1.95,1.05,0,"road"),ce("Muro superior rugoso del edificio lateral",5.9,2.75,.34,-.55,6.5,5.68,N),ce("Canto superior del edificio lateral",5.9,.25,.62,-.55,7.94,5.62,N);for(const O of[-2.95,-.85,1.25,2.35])ce("Pilar estructural izquierdo",.24,2.65,.48,O,6.47,5.42,N),ce("Viga estructural izquierda",1.72,.2,.36,O+.62,5.44,5.4,N);for(const O of[-1.9,.2,1.85])ce("Vano oscuro retranqueado nivel superior",1.32,1.54,.055,O,6.55,5.48,K);ce("Techo bajo continuo del pasadizo",5.75,.16,2.25,-.38,2.8,4.39,Z);for(const O of[-2.25,-.65,.95])ce("Luz del pasadizo",.28,.035,.46,O,2.7,4.36,xe);const Ve=He("#a7282b",.78,.15);for(const O of[1.75,2.15]){y(A,[l(O),.1,u(5.31)],[l(O),2.68,u(5.31)],.055,Ve);for(const $ of[.55,1.75,2.45])ce("Abrazadera contra incendios",.15,.085,.12,O,$,5.31,Ve)}ce("Gabinete rojo pasadizo",.48,.83,.19,1.25,1.15,5.3,Ve),ce("Visor gabinete pasadizo",.31,.55,.025,1.25,1.15,5.19,Y);const bt=b(A,`INFORMACIÓN
SEGURIDAD`,l(1),.68,l(.05),1.85,u(5.36),"#245184",Math.PI);bt.name="Panel de avisos del pasadizo",ce("Muro posterior de cafetería",.18,3.15,8.1,-2.4,1.575,-.95,K,!0),ce("Muro lateral derecho azul",4.75,3.15,.18,0,1.575,-5.03,D,!0),ce("Muro lateral del salón hacia pasillo",4.75,3.15,.18,0,1.575,3.12,R,!0),ce("Muro alto del corredor izquierdo",5,5.15,.3,-.05,2.575,5.65,N,!0),ce("Zócalo azul del corredor",5.05,1.05,.34,-.05,.525,5.46,D);for(const O of[-1.65,-.1,1.45]){ce("Ventana lateral del corredor",1.25,1.34,.06,O,1.83,5.44,Y);for(const $ of[O-.625,O+.625])ce("Marco lateral del corredor",.065,1.44,.085,$,1.83,5.39,te);for(const $ of[1.16,2.5])ce("Marco horizontal lateral",1.28,.065,.085,O,$,5.39,te)}for(const[O,[$,se]]of[[-4.88,-3.72],[-3.67,-2.46],[-1.8,-.36],[-.31,1.13]].entries())it("Mampara cafetería "+(O+1),2.42,$,se,.09,2.77);ce("Jamba azul central",.34,2.91,.66,2.44,1.455,-2.13,D,!0),ce("Inserto beige vertical de columna",.035,1.58,.29,2.635,1.25,-2.13,N),ce("Jamba azul derecha",.27,2.91,.32,2.44,1.455,-5.02,D,!0),ce("Jamba azul izquierda del acceso",.28,2.91,.24,2.44,1.455,3.11,D,!0);const Rt=[];for(const O of[-1,1]){const $=new At;$.name="Puerta corredera de acceso "+O,$.userData.photoReference="CAFETERIA-R13",A.add($);const se=2.04+O*.43;S($,l(.045),2.5,u(.83),0,1.28,0,Y);for(const re of[-.415,.415])S($,l(.085),2.59,u(.048),0,1.29,u(re),te);for(const re of[.035,2.54])S($,l(.085),.065,u(.86),0,re,0,te);for(const re of[1.1,1.29])S($,l(.052),.058,u(.77),0,re,0,v);S($,l(.12),.38,.045,l(.04),1.22,u(-O*.31),q),$.position.set(l(2.32),0,u(se+O*.83)),Rt.push({g:$,z:se,side:O})}const Dt={x0:l(-49.73),x1:l(-49.63),z0:u(4.18),z1:u(5.96)};let Bt=1,_t=null,Ke=!1;A.userData.updateDoors=(O,$)=>{const se=!$||Math.hypot(($.x-l(-49.68))/h,($.z-u(5.04))/c)<2.05,re=_t===null?.03:Math.max(0,Math.min(.08,(O-_t)/1e3));_t=O,Bt=Tr.clamp(Bt+(se?1:-1)*re*2.7,0,1);for(const{g:be,z:we,side:De}of Rt)be.position.z=u(we+De*.83*Bt);if(se&&Ke){const be=f.indexOf(Dt);be>=0&&f.splice(be,1),Ke=!1}else!se&&Bt<.03&&!Ke&&(f.push(Dt),Ke=!0)},ce("Carril superior puertas",.14,.075,3.24,2.31,2.67,2.04,te),ce("Dintel de acceso",.16,.12,1.68,2.46,2.8,2.06,te),ce("Umbral sin desnivel",.48,.024,1.55,2.43,.012,2.01,q),ce("Marquesina azul frontal",.68,.78,10.55,2.69,3.1,.19,D),ce("Techo y volado de cafetería",5.83,.2,10.66,.04,3.43,.19,R),ce("Sofito claro del volado",.94,.12,10.46,2.5,2.71,.19,Z),ce("Remate superior azul",.73,.075,10.59,2.69,3.53,.19,R);for(const O of[-4.77,4.72])ce("Luminaria exterior de marquesina",.19,.29,.38,3.09,3.23,O,N),ce("Difusor luminaria exterior",.05,.2,.29,3.2,3.22,O,xe);for(const O of[-4.15,-2.1,.15,2.12,4.35])ce("Luminaria bajo marquesina",.32,.035,.48,2.53,2.63,O,xe);const pe=document.createElement("canvas");pe.width=2048,pe.height=192;const Ce=pe.getContext("2d");Ce.clearRect(0,0,2048,192),Ce.textAlign="center",Ce.textBaseline="middle",Ce.font="700 126px Arial",Ce.lineJoin="round",Ce.lineWidth=8,Ce.strokeStyle="#102346",Ce.fillStyle="#e6e2d5",Ce.strokeText("CAFETERÍA",760,100,900),Ce.fillText("CAFETERÍA",760,96,900);const qe=1300,je=96,Xe=69;Ce.beginPath();for(let O=0;O<6;O++){const $=O*Math.PI/3,se=qe+Xe*Math.cos($),re=je+Xe*Math.sin($);O?Ce.lineTo(se,re):Ce.moveTo(se,re)}Ce.closePath(),Ce.fill(),Ce.strokeStyle="#17396d",Ce.lineWidth=14,Ce.lineCap="square",Ce.beginPath(),Ce.moveTo(qe+Xe*.45,je-Xe*.34),Ce.lineTo(qe-Xe*.3,je-Xe*.34),Ce.lineTo(qe-Xe*.42,je-Xe*.05),Ce.lineTo(qe+Xe*.42,je+Xe*.05),Ce.lineTo(qe+Xe*.3,je+Xe*.34),Ce.lineTo(qe-Xe*.45,je+Xe*.34),Ce.stroke(),Ce.font="700 108px Arial",Ce.fillStyle="#e6e2d5",Ce.strokeStyle="#102346",Ce.lineWidth=7,Ce.strokeText("SENATI",1660,100,620),Ce.fillText("SENATI",1660,96,620);const We=new Mn(pe);We.colorSpace=Xt;const ht=new Ge(new sn(u(10.2),.64),new Qt({map:We,transparent:!0,depthWrite:!1,alphaTest:.08,roughness:.56,metalness:.35}));ht.name="Letrero CAFETERÍA · isotipo · SENATI",ht.position.set(l(3.043),3.1,u(.19)),ht.rotation.y=Math.PI/2,A.add(ht);const St=document.createElement("canvas");St.width=512,St.height=48;const Ct=St.getContext("2d");Ct.drawImage(pe,0,0,512,48);const et=(Re=Ct.getImageData(0,0,512,48))==null?void 0:Re.data;if(et){let we=function(De,ke,ut,Mt){const xt=[De,ke,0],mt=[ut,Mt,0],rt=[ut,Mt,-re],Et=[De,ke,-re];O.push(...xt,...mt,...rt,...xt,...rt,...Et)};const O=[],$=u(10.2)/512,se=.64/48,re=l(.055),be=(De,ke)=>De>=0&&De<512&&ke>=0&&ke<48&&et[(ke*512+De)*4+3]>110;for(let De=0;De<48;De++)for(let ke=0;ke<512;ke++)if(be(ke,De)){const ut=ke*$-u(10.2)/2,Mt=ut+$,xt=.32-De*se,mt=xt-se;be(ke-1,De)||we(ut,mt,ut,xt),be(ke+1,De)||we(Mt,xt,Mt,mt),be(ke,De-1)||we(ut,xt,Mt,xt),be(ke,De+1)||we(Mt,mt,ut,mt)}if(O.length){const De=new Vt;De.setAttribute("position",new wt(O,3)),De.computeVertexNormals();const ke=new Ge(De,new Qt({color:"#c7c5bb",roughness:.65,side:Zt}));ke.name="Relieve tridimensional de letras cafetería",ke.position.copy(ht.position),ke.position.x+=re,ke.rotation.y=Math.PI/2,ke.castShadow=!0,A.add(ke),ht.position.x+=re+.002}}for(const O of[-3.15,-.05]){const $=ce("Cubierta inclinada posterior",4.25,.12,3.2,-.62,4.02,O,R);$.rotation.x=.27;const se=new Bi;se.moveTo(-u(1.55),0),se.lineTo(u(1.55),0),se.lineTo(u(1.55),.84),se.closePath();const re=new Ge(new bi(se,{depth:l(.1),bevelEnabled:!1}),N);re.rotation.y=Math.PI/2,re.position.set(l(1.48),3.48,u(O)),A.add(re),re.name="Tímpano metálico de cubierta";for(let we=0;we<15;we++){const De=-1.45+we*.2,ke=(1.55-De)*.27;ce("Nervadura de tímpano",.035,ke,.038,1.59,3.48+ke/2,O+De,te)}const be=ce("Remate azul de cubierta",.14,.13,3.25,1.57,4.02,O,D);be.rotation.x=.27}ce("Mostrador de atención",.72,1,3.8,-1.38,.5,-2.35,k,!0),ce("Encimera del mostrador",.86,.12,3.95,-1.38,1.06,-2.35,K),ce("Mueble del fondo",.27,1.92,2.8,-2.2,1.09,-2.5,K);for(const O of[-3.65,-2.55,-1.45])ce("Panel del menú interior",.055,.56,.95,-1.98,2.22,O,N);ft("Avisos del pasadizo",.25,0,4.85,{kind:"info",title:"Información del pasadizo",body:"Avisos de cafetería y seguridad. Consulta los canales oficiales.",range:1.05,priority:-2}),ft("Atención cafetería",-.5,0,-1.35,{kind:"vending",machine:"cafe",title:"Menú de cafetería",range:1.3,priority:-3});for(const O of[-3.65,-2.55,-1.45]){const $=b(A,`CAFETERÍA
MENÚ VIRTUAL`,u(.84),.42,l(-1.95),2.22,u(O),"#26384a",Math.PI/2);$.name="Menú sobre mostrador"}for(const[O,$,se]of[[1.55,"drink","#245b9f"],[.78,"snack","#56626a"]]){ce("Expendedora "+$,.56,1.75,.66,-1.95,.875,O,He(se,.82),!0),ce("Vidrio expendedora "+$,.035,.94,.52,-1.64,1.15,O,Y);for(let re=0;re<3;re++)for(let be=0;be<3;be++)ce("Producto en vitrina",.075,.15,.1,-1.68,.82+re*.28,O-.17+be*.17,[v,G,D][(re+be)%3]);ce("Bandeja de entrega",.045,.2,.43,-1.63,.31,O,te),ft("Comprar en expendedora "+$,-1.3,0,O,{kind:"vending",machine:$,title:$==="drink"?"Expendedora de bebidas":"Expendedora de snacks",range:1.1,priority:-2})}new nn(.51,.51,.1,16),new nn(.045,.045,.75,10),M(.25,-3.65),M(.25,-.38);const F=He("#804e43",.94);F.userData.senatiSurface="concrete",ce("Pavimento rojizo de descanso",1.3,.035,3.3,4.05,.018,-6.45,F),ce("Pavimento rojizo de descanso · segundo tramo",2.1,.035,3.4,4.45,.018,-9.52,F),J("Murete frontal de terraza · piedra",4.95,-6.45,.55,3.3),J("Giro angular de banca",5.35,-8.1,1.35,.55),J("Banca continua derecha",5.75,-9.52,.55,2.84),J("Retorno lateral del murete",3.48,-10.95,4.54,.55);for(const O of[-5.25,-6.3,-7.35])ft("Banca arquitectónica R17",4.95,0,O,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});for(const O of[-8.85,-9.85])ft("Banca arquitectónica R17",5.75,0,O,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});ft("Banca arquitectónica R17",3.15,0,-10.95,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:Math.PI,range:1.2}),ce("Base azul bajo baranda del ventanal",.37,.26,3.5,3.48,.13,-2.25,D,!0);for(const O of[-.58,-1.7,-2.8,-3.9])ce("Poste acero inoxidable",.045,.69,.045,3.48,.605,O,q);ce("Pasamanos de acero inoxidable",.07,.06,3.5,3.48,.97,-2.25,q);for(const O of[.18,2.68])for(const $ of[-6.6,-9.2])M(O,$,!0);for(const[O,$,se]of[[1.43,-7.9,3.2],[-.55,-8,2.2]]){ce("Mástil de sombrilla",.055,2.35,.055,O,1.175,$,te);const re=[-se/2,0,-se/2,se/2,0,-se/2,se/2,0,se/2,-se/2,0,se/2,0,.4,0],be=new Vt;be.setAttribute("position",new wt(re,3)),be.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]),be.computeVertexNormals();const we=new Ge(be,new Qt({color:"#e7e2d1",roughness:.96,side:Zt}));we.name="Sombrilla cuadrangular crema",we.position.set(l(O),2.35,u($)),we.castShadow=!0,A.add(we);for(const De of[-1,1])for(const ke of[-1,1])y(A,[l(O),2.48,u($)],[l(O+De*se/2),2.35,u($+ke*se/2)],.018,te);ot("Remate superior de sombrilla",new Ti(.05,8,6),G,O,2.8,$)}ce("Jardinera rectangular integrada",.8,.025,1.1,6.1,.016,-5.05,He("#77664d",.96));const j=new Jn(p,g.leaf,22),V=new Jt;for(let O=0;O<22;O++)V.position.set(l(6.1+(O%4-1.5)*.16),.11+O%3*.04,u(-5.5+Math.floor(O/4)*.18)),V.scale.set(.12,.13,.12),V.updateMatrix(),j.setMatrixAt(O,V.matrix);j.instanceMatrix.needsUpdate=!0,A.add(j);for(const[O,$,se]of[[3.1,4.15,.66],[5.1,3.8,.62]])ce("Marco de registro técnico",se,.016,.58,O,.009,$,te),ce("Tapa de registro técnico",se-.06,.018,.52,O,.017,$,N);ce("Jardinera pequeña de la terraza",.65,.32,.93,3.62,.16,-5.25,_,!0);for(let O=0;O<6;O++){const $=new Ge(p,g.leaf);$.name="Vegetación de jardinera cafetería",$.position.set(l(3.62+(O%2-.5)*.24),.45+O%3*.035,u(-5.58+O*.13)),$.scale.set(.16,.22,.13),A.add($)}for(const O of[-4.82,-4.29])ce("Papelera azul frente a cafetería",.37,.66,.38,3.03,.33,O,D,!0)}{let _=function(_t,Ke,pe,Ce,qe,je,Xe,We,ht=!1){const St=S(A,l(Ke),pe,u(Ce),l(qe),je,u(Xe),We,ht);return St.name=_t,St},Rt=function(_t,Ke,pe,Ce,qe,je,Xe,We="center"){const ht=document.createElement("canvas");ht.width=2048,ht.height=Math.round(2048*Ce/pe);const St=ht.getContext("2d");St.clearRect(0,0,ht.width,ht.height),St.font="900 "+Math.round(ht.height*Xe)+"px Arial",St.textAlign=We,St.textBaseline="middle";const Ct=We==="left"?42:ht.width/2,et=ht.height/Ke.length;for(const[M,F]of Ke.entries()){const J=et*(M+.5);St.fillStyle="#142741",St.fillText(F,Ct+13,J+17,ht.width-85),St.fillStyle="#a7a393",St.fillText(F,Ct+6,J+8,ht.width-85),St.fillStyle="#eee8d6",St.fillText(F,Ct,J,ht.width-85)}const ft=new Mn(ht);ft.colorSpace=Xt;const ot=new Ge(new sn(u(pe),Ce),new pn({map:ft,transparent:!0,alphaTest:.08,depthWrite:!1}));ot.name=_t,ot.rotation.y=Math.PI/2,ot.position.set(l(.43),je,u(qe)),A.add(ot)};const A=E("Escuela de Administración Industrial",l(-47.2),0,u(15.8));A.userData.photoReference="CAFETERIA-R13",A.userData.visualRevision="ADMIN-R14";const D=He("#00469b",.88),R=He("#103478",.84);He("#8d8273",.94);const N=He("#9fa7a9",.38,.65),Z=He("#e7e2cf",.54,.12),te=He("#b31d29",.52,.15),q=He("#20242a",.67),v=He("#557d9b",.61,.15);I("Administración · vereda local",-50,15.8,8.8,12.2,0,"road");const z=[[-5.5,0],[5.5,0],[4.28,5.4],[4.15,6.18],[-4.62,6.18],[-4.72,5.78],[-5.36,5.42]],k=new Bi;z.forEach(([_t,Ke],pe)=>pe?k.lineTo(u(_t),Ke):k.moveTo(u(_t),Ke)),k.closePath();const Y=new bi(k,{depth:l(.42),bevelEnabled:!1}),G=new Ge(Y,D);G.name="Muro azul principal trapezoidal",G.rotation.y=Math.PI/2,G.castShadow=G.receiveShadow=!0,A.add(G),f.push({x0:l(-47.2),x1:l(-46.78),z0:u(10.3),z1:u(21.3)}),_("Zócalo azul inferior",.44,.12,10.85,.2,.06,0,R);const K=new Bi;for(let _t=0;_t<6;_t++){const Ke=_t*Math.PI/3,pe=u(.57*Math.cos(Ke)),Ce=.57*Math.sin(Ke);_t?K.lineTo(pe,Ce):K.moveTo(pe,Ce)}K.closePath();const xe=new Ge(new bi(K,{depth:.075,bevelEnabled:!1}),Z);xe.name="Isotipo SENATI en relieve",xe.rotation.y=Math.PI/2,xe.position.set(l(.425),4.96,u(3.04)),xe.castShadow=!0,A.add(xe);const ce=document.createElement("canvas");ce.width=ce.height=256;const it=ce.getContext("2d");it.clearRect(0,0,256,256),it.strokeStyle="#123478",it.lineWidth=22,it.lineCap="square",it.lineJoin="miter",it.beginPath();for(const[_t,[Ke,pe]]of[[190,76],[87,76],[65,117],[181,137],[159,180],[66,180]].entries())_t?it.lineTo(Ke,pe):it.moveTo(Ke,pe);it.stroke();const Ve=new Mn(ce);Ve.colorSpace=Xt;const bt=new Ge(new sn(u(1.1),1.1),new pn({map:Ve,transparent:!0,alphaTest:.08,depthWrite:!1}));bt.name="Marca azul del isotipo",bt.rotation.y=Math.PI/2,bt.position.set(l(.425)+.079,4.96,u(3.04)),A.add(bt),Rt("Texto SENATI",["SENATI"],3.1,.67,3.04,3.92,.81),Rt("Texto Escuela de Administración Industrial",["Escuela de","Administración","Industrial"],5.55,2,-1.3,4.68,.29,"left"),_("Hueco oscuro bajo toldo",.045,.56,2.52,.435,2.15,1.9,q);for(const _t of[.95,1.9,2.85])_("Marco de ventana bajo toldo",.065,.59,.055,.46,2.15,_t,R);const Dt=_("Toldo azul inclinado",.75,.14,2.73,.82,2.48,1.9,v);Dt.rotation.z=-.17;for(const _t of[.65,1.9,3.15])y(A,[l(.45),1.77,u(_t)],[l(1.16),2.42,u(_t)],.055,R);_("Gabinete rojo de extintor",.25,.87,.5,.55,1.15,-3.72,te),_("Hueco negro del gabinete",.025,.67,.35,.687,1.15,-3.72,q);const Bt=new Ge(new nn(.09,.09,.47,12),te);Bt.name="Extintor de la escuela",Bt.position.set(l(.7),1.12,u(-3.72)),A.add(Bt),_("Etiqueta del extintor",.03,.16,.14,.79,1.19,-3.72,Z),_("Visor transparente del gabinete",.018,.68,.36,.81,1.15,-3.72,new Gn({color:"#c9d7df",roughness:.27,transparent:!0,opacity:.18,depthWrite:!1}));for(const _t of[-3.72,-4.15])_("Placa de seguridad",.03,.3,.22,.45,2.13,_t,Z);_("Placa eléctrica lateral",.035,.37,.34,.45,2.34,4.32,N),_("Murete azul hacia cafetería",.43,.79,1.62,.2,.395,-6.28,D,!0),_("Remate del murete",.47,.06,1.66,.2,.82,-6.28,R);for(const _t of[.95,2.25,3.5])y(A,[l(_t),0,u(5.82)],[l(_t),.94,u(5.82)],.036,N);y(A,[l(.95),.94,u(5.82)],[l(3.5),.94,u(5.82)],.044,N);for(const _t of[2.3,-1.9])y(A,[l(-.12),6.16,u(_t)],[l(-.12),6.96,u(_t)],.035,N),_("Foco sobre fachada",.27,.18,.36,.02,6.98,_t,q),_("Difusor de foco",.025,.12,.27,.17,6.97,_t,Z)}{let G=function(et,ft,ot,M,F,J,j,V,O=!1){const[$,se]=Y(F,j),re=S(A,l(ft),ot,u(M),$,J,se,V,O);return re.name=et,re},K=function(et,ft,ot=.035,M=v){const[F,J]=Y(et[0],et[2]),[j,V]=Y(ft[0],ft[2]);return y(A,[F,et[1],J],[j,ft[1],V],ot,M)},xe=function(et,ft,ot,M,F,J,j,V="#245583",O=Math.PI){const[$,se]=Y(F,j),re=b(A,ft,u(ot),M,$,J,se,V,O);return re.name=et,re},ce=function(et,ft,ot,M,F,J){G(et+" marco",F,J+.09,.065,ft,M,ot,N),G(et+" vidrio",F-.08,J,.025,ft,M,ot-.048,k);for(let j=-F/2+.2;j<F/2;j+=.43)G("Montante ventana alta",.034,J,.035,ft+j,M,ot-.068,N)},qe=function(et,ft,ot){for(let M=0;M<9;M++){const F=ot+(M+1)*Dt;G(et+" · peldaño "+(M+1),bt,F,Rt,Ve,F/2,ft+(M+.5)*Rt,te),G("Nariz de peldaño",bt,.026,.045,Ve,F+.009,ft+M*Rt+.025,q)}d.push({stairs:!0,x:l(Ve),z:u(ft+9*Rt/2),rot:Math.PI,w:l(bt),run:u(9*Rt),low:ot,high:ot+9*Dt})},je=function(et,ft,ot,M){G(et,bt,M,ot-ft,Ve,M/2,(ft+ot)/2,R),d.push({x0:l(Ve-bt/2),x1:l(Ve+bt/2),z0:u(ft),z1:u(ot),y:M})};const A=E("Patio interior junto a cafetería",l(-51.35),0,u(15.4));A.userData.photoReference="CAFETERIA-R13",A.userData.visualRevision="PATIO-R15";const D=He("#888078",.96),R=He("#b8b4aa",.93),N=He("#343a3c",.84),Z=He("#00469b",.88),te=He("#e6ac25",.81),q=He("#783d33",.81),v=He("#aab2b6",.36,.65),_=He("#e5e1d5",.84);He("#776752",.98);const z=He("#4b773e",.94);D.userData.senatiSurface="concrete",R.userData.senatiSurface="concrete";const k=new Gn({color:"#607b83",roughness:.26,metalness:0,transparent:!0,opacity:.65,depthWrite:!1}),Y=(et,ft)=>[l(et+51.35),u(ft-15.4)];I("Patio R15 · pavimento de concreto",-51.6,15.35,8,11.6,0,"road"),I("Acceso al patio R15",-51.35,9.65,5.9,2.2,0,"road"),G("Muro alto derecho de concreto",.25,5.8,10.9,-55.43,2.9,15.6,D,!0),G("Revestimiento interior del muro azul",.08,5.55,10.3,-47.29,2.775,15.75,D),G("Muro posterior izquierdo",3.48,5.68,.25,-49.08,2.84,21.08,D,!0),G("Muro posterior derecho",2.84,5.68,.25,-54,2.84,21.08,D,!0),G("Dintel posterior",1.76,3.16,.25,-51.72,4.1,21.08,D),I("Umbral posterior del patio",-51.72,21.61,1.7,1.24,0,"tile"),G("Fondo del acceso inferior",1.76,2.62,.16,-51.72,1.31,22.18,N,!0);for(const et of[-52.56,-50.88])G("Lateral del vano posterior",.13,2.55,1.12,et,1.275,21.65,Z,!0);G("Marco superior acceso azul",1.82,.11,.18,-51.72,2.5,20.9,Z),G("Losa superior y voladizo posterior",8.14,.24,2.55,-51.38,5.66,19.97,R),G("Canto superior de concreto",8.17,.47,.22,-51.38,5.82,18.7,D),G("Columna central blanca",.29,5.54,.29,-50.15,2.77,18.8,_,!0),G("Columna lateral del pórtico",.28,5.54,.28,-54.8,2.77,18.8,D,!0);for(const et of[-53.9,-51.5,-49.15])G("Luminaria bajo losa",.35,.025,.2,et,5.525,19.45,_);ce("Ventanal horizontal superior",-51.35,20.91,5.03,7.55,.47),ce("Ventanal inferior izquierdo",-49.1,20.91,2.2,3.15,.33),ce("Ventanal inferior derecho",-54.05,20.91,2.2,2.65,.33),G("Vierteaguas rojizo superior",7.7,.075,.12,-51.36,4.73,20.79,q);const it=ne(-48.62,10.65,.6,!1,!0,6.15);it.name="Árbol central del patio R15";for(let et=0;et<7;et++){const ft=new Ge(p,z);ft.name="Follaje bajo del árbol",ft.scale.set(.52,.38,.52),ft.position.set(l(-48.62)+Math.cos(et*2.4)*.62,3.95+et%3*.28,u(10.65)+Math.sin(et*2.4)*.52),ft.castShadow=!0,o.add(ft)}const Ve=-54.22,bt=1.55,Rt=.29,Dt=.17,Bt=11.15,_t=Bt+9*Rt,Ke=_t+1.12,pe=Ke+9*Rt,Ce=18*Dt;qe("Tramo inferior",Bt,0),je("Descanso intermedio",_t,Ke,9*Dt),qe("Tramo superior",Ke,9*Dt),je("Descanso superior",pe,19.35,Ce);const Xe=Ve+bt/2+.11,We=.82,ht=[[Bt,0],[_t,9*Dt],[Ke,9*Dt],[pe,Ce],[19.35,Ce]];for(let et=0;et<ht.length-1;et++){const[ft,ot]=ht[et],[M,F]=ht[et+1],J=new Ge(ur(l(.2),u(M-ft),F+We,ot+We,0,0),Z);J.name="Parapeto azul escalonado";const[j,V]=Y(Xe,(ft+M)/2);J.position.set(j,0,V),J.castShadow=J.receiveShadow=!0,A.add(J),K([Xe,ot+We,ft],[Xe,F+We,M],.063,q),f.push({x0:l(Xe-.1),x1:l(Xe+.1),z0:u(ft),z1:u(M)})}const St=-55.14;for(let et=0;et<ht.length-1;et++){const[ft,ot]=ht[et],[M,F]=ht[et+1];K([St,ot+1,ft],[St,F+1,M],.035),K([St,ot+.78,ft],[St,ot+1,ft],.027)}G("Protección final del descanso superior",bt,.96,.12,Ve,Ce+.48,19.38,Z,!0),G("Remate de la protección superior",bt,.075,.17,Ve,Ce+1,19.38,q),G("Puerta superior cerrada",1.03,2.15,.12,-54.2,4.15,20.85,N),G("Marco superior azul",1.15,.1,.14,-54.2,5.25,20.82,Z),G("Banco murete izquierdo",.57,.46,5.15,-47.87,.23,17,D,!0),G("Coronación rojiza del banco",.63,.085,5.18,-47.87,.505,17,q),G("Banco de fondo",2.75,.46,.6,-49.16,.23,20.44,D,!0),G("Asiento de fondo",2.79,.085,.64,-49.16,.505,20.44,q),G("Marco de comunicados",1.64,1.02,.08,-49.4,1.52,20.75,_),xe("Cartelera COMUNICADOS",`COMUNICADOS
HORARIOS · AVISOS`,1.48,.88,-49.4,1.52,20.69,"#31577d");for(let et=0;et<6;et++)G("Hoja de comunicado",.17,.18,.012,-49.98+et*.21,1.31,20.676,_);G("Tablero azul bajo escalera",.075,1.18,1.63,-53.22,1.5,15.12,Z);for(let et=0;et<8;et++)G("Aviso en tablero azul",.02,.31,.24,-53.17,1.28+Math.floor(et/4)*.44,14.53+et%4*.37,_);const Ct=["#2459af","#deded7","#9fa4a5","#785343","#353a3d"];for(let et=0;et<5;et++){const ft=12.9+et*.46,ot=He(Ct[et],.72);G("Contenedor reciclaje "+(et+1),.43,.73,.4,-52.77,.365,ft,ot,!0),G("Tapa contenedor",.46,.12,.43,-52.77,.79,ft,ot),G("Etiqueta reciclaje",.016,.21,.23,-52.54,.45,ft,_)}xe("Señal de salida del patio","SALIDA",.65,.34,-54.85,3.7,20.69,"#2c8054");for(const et of[12.1,18.1])G("Canaleta de pavimento",4.1,.008,.038,-50.6,.012,et,N)}{let Y=function(M,F,J,j,V,O,$,se,re=!1){const be=S(A,l(F),J,u(j),l(V),O,u($),se,re);return be.name=M,be},G=function(M,F,J,j){const V=new At;return V.name=M,V.position.set(l(F),0,u(J)),V.userData.campusAction=j,A.add(V),V},Dt=function(M,F,J,j,V,O=!1){const $=new Jn(bt,V,F);$.name=O?"Flores anaranjadas":"Follaje irregular instanciado";for(let se=0;se<F;se++){const re=se*2.399963,be=j*Math.sqrt((se+.5)/F);Ve.position.set(J[0]+Math.cos(re)*be,J[1]+Math.sin(se*3.1)*j*.42,J[2]+Math.sin(re)*be);const we=(O?.09:.31)*(1+se%5*.12);Ve.scale.set(we*1.4,we,we*1.15),Ve.rotation.set(se*.13,re,se*.07),Ve.updateMatrix(),$.setMatrixAt(se,Ve.matrix)}return $.instanceMatrix.needsUpdate=!0,$.castShadow=!O,$.receiveShadow=!0,$.computeBoundingSphere(),M.add($),$},Bt=function(M,F,J){const j=new At;j.name="Palmera de hojas tridimensionales",j.position.set(l(M),.53,u(F)),A.add(j);const V=new Ge(new nn(.16,.25,J,10,10),k);V.position.y=J/2,V.castShadow=!0,j.add(V);const O=new Jn(new Lr(.19,.025,4,10),k,Math.floor(J/.32));for(let se=0;se<O.count;se++)Ve.position.set(0,.25+se*.32,0),Ve.rotation.set(Math.PI/2,0,0),Ve.scale.setScalar(1.12-se/O.count*.27),Ve.updateMatrix(),O.setMatrixAt(se,Ve.matrix);O.instanceMatrix.needsUpdate=!0,j.add(O);const $=new At;$.position.y=J,j.add($),it.push($);for(let se=0;se<12;se++){const re=se*Math.PI/6,be=1.55+se%3*.24,we=[],De=[];for(let Mt=0;Mt<=8;Mt++){const xt=Mt/8,mt=be*xt,rt=.65*Math.sin(Math.PI*xt)-.75*xt*xt,Et=.27*Math.sin(Math.PI*xt)+.018;for(const st of[-1,0,1])we.push(Math.cos(re)*mt+Math.sin(re)*st*Et,rt+(st===0?.065:0),Math.sin(re)*mt-Math.cos(re)*st*Et);if(Mt<8){const st=Mt*3;De.push(st,st+3,st+1,st+1,st+3,st+4,st+1,st+4,st+2,st+2,st+4,st+5)}}const ke=new Vt;ke.setAttribute("position",new wt(we,3)),ke.setIndex(De),ke.computeVertexNormals();const ut=new Ge(ke,new Qt({color:se%3===0?"#657942":"#3f6b35",roughness:.94,side:Zt}));ut.castShadow=!0,$.add(ut)}},et=function(M,F,J,j){const V=new At;V.name=M,V.position.set(l(F),0,u(J)),V.rotation.y=j,A.add(V),S(V,.39,.52,.24,0,1.12,0,ht);const O=new Ge(new Ti(.17,12,8),We);O.position.y=1.52,V.add(O);const $=new Ge(new Ti(.172,12,8,0,Math.PI*2,0,Math.PI*.52),Ct);$.position.y=1.55,V.add($);const se=[];for(const re of[-1,1]){const be=new At;be.position.set(re*.25,1.34,0),V.add(be),S(be,.12,.43,.13,0,-.21,0,We);const we=new At;we.position.set(re*.105,.86,0),V.add(we),S(we,.17,.72,.19,0,-.36,0,St),S(we,.18,.11,.25,0,-.75,.03,te),se.push(be,we)}return V.traverse(re=>{re.isGroup&&(re.userData.photoReference="CAFETERIA-R13")}),{g:V,limbs:se}};const A=E("Plaza cafetería · reconstrucción R16");A.userData.photoReference="CAFETERIA-R13",A.userData.visualRevision="PLAZA-R16";const D=He("#00469b",.89),R=He("#898276",.97),N=He("#783e35",.83),Z=He("#777f83",.83,.35),te=He("#252a2e",.68,.35),q=He("#b52630",.64,.25),v=He("#d2aa4d",.88),_=He("#71654d",.96),z=He("#496b37",.94),k=He("#71604d",.98);R.userData.senatiSurface="concrete",D.userData.senatiSurface="concrete",Z.userData.senatiSurface="metal",k.userData.senatiSurface="bark",Y("Remate de cubierta del pasaje",1.05,.18,2.24,-55.1,2.81,7.55,Z);const K=new Bi;K.moveTo(u(0),0),K.lineTo(u(2.1),0),K.lineTo(u(2.1),.7),K.lineTo(0,2.42),K.closePath();const xe=new Ge(new bi(K,{depth:l(.12),bevelEnabled:!1}),D);xe.name="Zócalo azul diagonal junto a cafetería",xe.rotation.y=Math.PI/2,xe.position.set(l(-54.36),0,u(11.12)),A.add(xe),Y("Jardinera azul frontal",.88,.58,1.52,-48.62,.29,10.65,D,!0),Y("Tierra jardinera azul",.68,.035,1.32,-48.62,.6,10.65,_);const ce=o.getObjectByName("Árbol central del patio R15"),it=[],Ve=new Jt,bt=new Dr(1,1),Rt=He("#bc683f",.88);if(ce){const M=new At;M.name="Copa natural R16",ce.add(M),Dt(M,62,[0,5.55,0],1.65,z),Dt(M,26,[0,6.15,.12],1.55,Rt,!0),it.push(M),ce.traverse(F=>{F.isMesh&&F.material===g.trunk&&(F.material=k)})}Y("Jardinera de palmeras",3.3,.48,4,-49.15,.24,-10.72,R,!0),Y("Tierra de jardinera de palmeras",3.07,.055,3.75,-49.15,.505,-10.72,_),Y("Borde de jardinera de palmeras",.14,.09,4,-47.45,.52,-10.72,N),Bt(-49.9,-11.6,7.8),Bt(-48.7,-9.55,6.65),Dt(A,42,[l(-48.55),2.1,u(-10.8)],.89,z),Y("Edificio azul posterior terraza",1.35,4.55,6,-55.965,2.275,-6.55,D,!0),Y("Zócalo beige edificio posterior",.36,1.15,6,-55.42,.575,-6.55,R),Y("Remate superior edificio posterior",.65,.2,6.15,-55.36,4.59,-6.55,D);for(const M of[-8.45,-6.85,-5.25])Y("Marco negro ventana posterior",.09,.9,.88,-55.24,3.25,M,te),Y("Cristal ventana posterior",.035,.76,.72,-55.18,3.25,M,g.glass),Y("Montante ventana posterior",.06,.78,.04,-55.15,3.25,M,te);for(let M=0;M<14;M++){const F=-9.4+M*.43;y(A,[l(-55.37),4.69,u(F)],[l(-55.37),5.05,u(F+.21)],.014,Z),y(A,[l(-55.37),5.05,u(F+.21)],[l(-55.37),4.69,u(F+.43)],.014,Z)}const _t=new At;_t.name="Árbol denso extremo derecho R17",_t.position.set(l(-49.55),.53,u(-12.1)),_t.userData.photoReference="CAFETERIA-R13",A.add(_t),y(_t,[0,0,0],[.14,4.5,.08],.17,k);for(let M=0;M<7;M++){const F=M*2.4,J=Math.cos(F),j=Math.sin(F);y(_t,[.1,2+M*.27,0],[J*1.1,4.4+M*.2,j*.85],.065,k),Dt(_t,23,[J*.85,4.5+M*.2,j*.7],.75,z)}const Ke=new At;Ke.name="Árbol posterior de ramas finas",Ke.position.set(l(-54.4),0,u(-8.7)),Ke.userData.photoReference="CAFETERIA-R13",A.add(Ke),y(Ke,[0,0,0],[.18,3.75,0],.1,k);for(let M=0;M<11;M++){const F=M*2.399963,J=Math.cos(F),j=Math.sin(F),V=2.15+M*.12;y(Ke,[.1,V,0],[J*.95,V+1.2,j*.82],.035,k);for(let O=0;O<3;O++)y(Ke,[J*.67,V+.82,j*.57],[J*(1.1+O*.12)+j*.24,V+1.25+O*.15,j*(1+O*.08)-J*.24],.015,k)}I("Plataforma industrial junto a cafetería",-53.48,-14.65,4.8,11,0,"road"),Y("Cerramiento posterior industrial",.2,3.4,10.6,-55.15,1.7,-14.75,R,!0);const pe=Y("Cubierta industrial inclinada",3.25,.15,10.7,-53.57,4.04,-14.75,Z);pe.rotation.z=.09;for(const M of[-19.8,-16.45,-13.1,-9.75])Y("Columna metálica industrial",.17,3.8,.17,-52.05,1.9,M,te,!0),Y("Viga transversal industrial",3.14,.16,.17,-53.5,3.76,M,te);Y("Viga longitudinal industrial",.18,.27,10.55,-52.05,3.74,-14.75,te);const Ce=new Jn(x,Z,18);Ce.name="Nervaduras de cerramiento metálico";for(let M=0;M<18;M++)Ve.position.set(l(-49)+2.78,1.4,u(-15)-1.25+M*.147),Ve.scale.set(.065,2.57,.035),Ve.rotation.set(0,0,0),Ve.updateMatrix(),Ce.setMatrixAt(M,Ve.matrix);Ce.instanceMatrix.needsUpdate=!0,Ce.receiveShadow=!0,A.add(Ce);const qe=b(A,`SEGURIDAD INDUSTRIAL
USAR EPP
ACCESO AUTORIZADO`,.94,.72,l(-49)+2.83,2.32,u(-15),"#345c80",Math.PI/2);qe.name="Cartel de seguridad industrial",G("Información de seguridad industrial",-45.65,-15,{kind:"info",title:"Seguridad industrial",body:"En los talleres, utiliza el equipo de protección indicado y sigue las instrucciones del responsable. Simulación educativa.",range:1.4,priority:-2}),Y("Banca de descanso industrial",.55,.45,2.5,-45.7,.225,-17.2,R,!0),Y("Asiento banca industrial",.58,.08,2.53,-45.7,.49,-17.2,N);for(const M of[-17.95,-17.2,-16.45])G("Asiento descanso industrial",-45.7,M,{kind:"bench",title:"Sentarse · banca exterior",seatTop:.53,yaw:-Math.PI/2,range:1.35});I("Vereda elevada cafetería R16",-44.9,-.5,1,8.7,.13,"road");for(const[M,F]of[[-3.65,2.2],[2.7,2.25]])Y("Bordillo amarillo de vereda",.12,.13,F,-44.38,.065,M,v);const je=new At;je.name="Hidrante rojo cafetería",je.position.set(l(-44.75),0,u(4.1)),A.add(je);for(const[M,F,J,j]of[[.23,.25,.12,.06],[.12,.14,.95,.59],[.18,.15,.16,1.12]]){const V=new Ge(new nn(M,F,J,16),q);V.position.y=j,V.castShadow=!0,je.add(V)}for(const M of[-1,1]){const F=new Ge(new nn(.1,.1,.18,12),q);F.rotation.z=Math.PI/2,F.position.set(M*.19,.82,0),je.add(F)}f.push({x0:l(-44.75)-.24,x1:l(-44.75)+.24,z0:u(4.1)-.24,z1:u(4.1)+.24}),G("Hidrante · información",-44.2,4.1,{kind:"info",title:"Hidrante contra incendios",body:"Equipo de emergencia. No manipular sin autorización y capacitación.",range:1.25});for(const M of o.children.filter(F=>F.name==="Zona de seguridad circular")){const F=M.children.find(V=>{var O;return((O=V.geometry)==null?void 0:O.type)==="CircleGeometry"}),J=M.children.find(V=>{var O;return((O=V.geometry)==null?void 0:O.type)==="RingGeometry"});F&&(F.material=He("#679b89",.94)),J&&(J.material=v);const j=M.children.find(V=>{var O;return((O=V.geometry)==null?void 0:O.type)==="PlaneGeometry"});if(j){M.remove(j),j.geometry.dispose(),(fe=j.material.map)==null||fe.dispose(),j.material.dispose();const V=document.createElement("canvas");V.width=1024,V.height=512;const O=V.getContext("2d");O.clearRect(0,0,1024,512),O.fillStyle="#f0f0e8",O.textAlign="center",O.textBaseline="middle",O.font="bold 156px Arial",O.fillText("ZONA",512,156,940),O.fillText("SEGURA",512,345,940);const $=new Mn(V);$.colorSpace=Xt;const se=new Ge(new sn(5.45,2.72),new pn({map:$,transparent:!0,alphaTest:.1,depthWrite:!1}));se.name="Pintura ZONA SEGURA",se.position.y=.012,se.rotation.x=-Math.PI/2,se.rotateZ(Math.PI/2),M.add(se)}}for(let M=0;M<5;M++)G("Reciclaje "+M,-52.25,12.9+M*.46,{kind:"recycle",title:"Separar residuos",range:1,priority:-2});G("Panel de comunicados",-49.4,19.45,{kind:"info",title:"Comunicados de Administración Industrial",body:"Consulta los avisos y horarios en los canales oficiales de tu escuela. Panel de simulación.",range:1.35,priority:-2});for(const M of[15.5,17,18.5])G("Banco patio",-47.87,M,{kind:"bench",title:"Sentarse · banco del patio",seatTop:.55,yaw:Math.PI/2,range:1.4});const Xe=E("Relieve lejano de Lima R16",l(-187),-1.3,0);Xe.userData.visualOnly=!0;for(let M=0;M<2;M++){const F=[],J=[];for(let $=0;$<=90;$++){const se=-160+$*320/90,re=12+5*Math.sin($*.17+M)+2.5*Math.cos($*.34)+1.4*Math.sin($*.69);if(F.push(-M*26,0,u(se),-M*26-l(6+5*Math.sin($*.45)),Math.max(4,re+M*6),u(se)),$<90){const be=$*2;J.push(be,be+1,be+2,be+1,be+3,be+2)}}const V=new Vt;V.setAttribute("position",new wt(F,3)),V.setIndex(J),V.computeVertexNormals();const O=new Ge(V,new Qt({color:M?"#a6a8ae":"#92969e",roughness:1,side:Zt}));Xe.add(O)}const We=He("#ba8e6b",.85),ht=He("#145395",.87),St=He("#26323d",.89),Ct=He("#3a3029",.94),ft=et("NPC atención de cafetería",-54.02,.3,Math.PI/2),ot=et("NPC estudiante del patio",-45.3,.1,0);o.userData.tickCafeR16=(M,F)=>{var O,$,se;(se=(O=o.getObjectByName("Cafetería y caseta técnica"))==null?void 0:($=O.userData).updateDoors)==null||se.call($,M,F);const J=M*.001;for(let re=0;re<it.length;re++)it[re].rotation.z=.022*Math.sin(J*1.15+re),it[re].rotation.x=.013*Math.cos(J*.92+re);ft.limbs[0].rotation.x=-.2-.18*Math.sin(J*2);const j=J*.42;ot.g.position.z=u(.4+1.65*Math.sin(j)),ot.g.rotation.y=Math.cos(j)>0?0:Math.PI;const V=.45*Math.sin(J*7);ot.limbs[0].rotation.x=V,ot.limbs[1].rotation.x=-V,ot.limbs[2].rotation.x=-V,ot.limbs[3].rotation.x=V}}const ct=E("Caseta con puertas grises y avisos",l(-28.7),0,u(16.2));S(ct,4.3,2.8,3.1,0,1.4,0,g.white),S(ct,4.5,.16,3.3,0,2.9,0,g.white);for(const A of[-.8,.8])S(ct,.04,2.25,1.3,-2.17,1.16,A,g.stone),b(ct,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,A,"#9b7625",-Math.PI/2);const yt=E("ETI y patio de circulación R19");yt.userData.photoReference="CAFETERIA-R13",yt.userData.visualRevision="ETI-R19",yt.userData.accessRevision="ETI-ACCESS-R19.3";{let Y=function(ge,Qe,$e,dt,tt,Tt,It,Nt,Yt=!1){const rn=S(yt,l(Qe),$e,u(dt),l(tt),Tt,u(It),Nt,Yt);return rn.name=ge,rn},G=function(ge,Qe,$e,dt){const tt=new At;return tt.name=ge,tt.position.set(l(Qe),0,u($e)),tt.userData.campusAction={kind:"info",title:ge,body:dt,range:1.45,priority:-2},yt.add(tt),tt},K=function(ge,Qe,$e,dt=yt){const tt=new Jn(x,$e,Qe.length);tt.name=ge;for(let Tt=0;Tt<Qe.length;Tt++){const[It,Nt,Yt,rn,kt,ln]=Qe[Tt];k.position.set(l(It),Nt,u(Yt)),k.scale.set(l(rn),kt,u(ln)),k.rotation.set(0,0,0),k.updateMatrix(),tt.setMatrixAt(Tt,k.matrix)}return tt.instanceMatrix.needsUpdate=!0,tt.computeBoundingSphere(),tt.castShadow=tt.receiveShadow=!0,dt.add(tt),tt},ce=function(ge,Qe){const $e=new At;$e.name=Qe,$e.userData.photoReference="CAFETERIA-R13",xe.add($e),S($e,l(5.5),2.65,u(2.7),0,ge+1.325,0,A,ge===0);for(const dt of[-1.37,1.37]){const tt=[];for(let Tt=0;Tt<28;Tt++)tt.push([-2.61+Tt*.193,ge+1.33,dt,.055,2.39,.085]);K("Corrugado longitudinal de acero",tt,A,$e)}for(const dt of[-2.77,2.77])for(const tt of[-1.31,1.31])S($e,l(.12),2.69,u(.13),l(dt),ge+1.325,u(tt),D);for(const dt of[-1.37,1.37])for(const tt of[.09,2.55])S($e,l(5.6),.15,u(.12),0,ge+tt,u(dt),D);for(const dt of[-.67,.67]){S($e,l(.06),2.35,u(1.23),l(2.78),ge+1.33,u(dt),A);for(const tt of[.28,2.35])S($e,l(.1),.16,u(.21),l(2.83),ge+tt,u(dt),D);for(const tt of[-.36,.36])S($e,l(.09),2.09,u(.045),l(2.85),ge+1.32,u(dt+tt),g.steel);S($e,l(.12),.07,u(.28),l(2.91),ge+1.14,u(dt),D)}for(const dt of[-2.55,2.55])for(const tt of[-1.15,1.15])S($e,l(.35),.15,u(.35),l(dt),ge+.075,u(tt),D);return $e},Ve=function(ge,Qe,$e,dt,tt,Tt,It,Nt,Yt=!1){const rn=S(it,l(Qe),$e,u(dt),l(tt),Tt,u(It),Nt,Yt);return rn.name=ge,rn},St=function(ge,Qe){const $e=[];for(let dt=0;dt<=Qe+.001;dt+=.25)$e.push([dt,1.2,0,.035,2.38,.035]);for(let dt=.15;dt<2.4;dt+=.27)$e.push([Qe/2,dt,0,Qe,.028,.035]);K("Malla negra cuadriculada",$e,D,ge),S(ge,l(Qe),.075,.065,l(Qe/2),2.43,0,D),S(ge,l(Qe),.075,.065,l(Qe/2),.08,0,D)},se=function(ge,Qe,$e,dt,tt,Tt=0){const It=E(ge,l(Qe),Tt,u($e));It.userData.photoReference="CAFETERIA-R13";const Nt=He(dt,.65,.18),Yt=new nn(.36,.36,.19,16);S(It,1.9,.28,tt,0,.62,0,D,!0),S(It,1.83,1.5,1.55,0,1.49,-tt/2+.79,Nt),S(It,1.56,.62,.035,0,1.79,-tt/2-.002,g.glass);for(const kt of[-1,1]){S(It,.035,.57,1.05,kt*.926,1.8,-tt/2+.78,g.glass);for(const ln of[-tt/2+.82,tt/2-.92]){const ds=new Ge(Yt,q);ds.rotation.z=Math.PI/2,ds.position.set(kt*.94,.36,ln),It.add(ds);const oi=new Ge(new nn(.17,.17,.205,12),A);oi.rotation.z=Math.PI/2,oi.position.copy(ds.position),It.add(oi)}S(It,.31,.18,.05,kt*.66,.69,tt/2+.02,te)}const rn=tt-1.64;S(It,1.9,.15,rn,0,.91,.76,Nt);for(const kt of[-1,1])for(let ln=0;ln<5;ln++)S(It,.045,.055,rn,kt*.92,1.2+ln*.32,.76,Nt);for(const kt of[-1,1])for(const ln of[-.7,.75,tt/2-.1])S(It,.065,1.72,.065,kt*.93,1.75,ln,A);for(let kt=0;kt<6;kt++)S(It,1.88,.06,.065,0,1.12+kt*.29,tt/2-.055,Nt);for(const kt of[-.93,0,.93])S(It,.065,1.74,.07,kt,1.74,tt/2-.07,A);return S(It,1.98,.12,.14,0,.48,tt/2+.09,D),It};const A=He("#737d80",.84,.34),D=He("#292f34",.82,.25),R=He("#d9d9d3",.94),N=He("#16447b",.9),Z=He("#898276",.96),te=He("#a32d38",.83),q=He("#292b2c",.96),v=He("#a98054",.96),_=He("#3f6136",.95),z=He("#d2aa4d",.92);for(const ge of[R,Z,N])ge.userData.senatiSurface="concrete";A.userData.senatiSurface="metal";const k=new Jt,xe=E("Contenedor gris de apoyo",l(-49),0,u(-15));xe.userData.photoReference="CAFETERIA-R13",ce(0,"Contenedor inferior R19"),ce(2.65,"Contenedor superior R19");const it=E("Escuela de Tecnologías de la Información",l(-46.3),0,u(-23.5));it.userData.photoReference="CAFETERIA-R13",it.userData.visualRevision="ETI-R19",I("Planta baja ETI y acceso",-46.3,-23.5,5.7,9.5,0,"road"),I("Galería peatonal y estacionamiento ETI",-43.25,-23.85,2.5,8.6,0,"road"),Ve("Muro frontal ETI soporte del banner",5.65,6.18,.25,0,3.09,4.62,N,!0),Ve("Muro posterior ETI",5.65,6.18,.24,0,3.09,-4.62,R,!0),Ve("Muro izquierdo ETI",.25,6.18,9.05,-2.72,3.09,0,R,!0),Ve("Losa entre niveles ETI",5.67,.23,9.32,0,3.1,0,R),Ve("Fachada superior blanca ETI",.2,2.84,9.25,2.73,4.63,0,R);for(const[ge,Qe]of[[-3.25,2.65],[1.95,5.05]])Ve("Muro retranqueado planta inferior",.2,2.88,Qe,1.95,1.44,ge,Z,!0);for(const ge of[-4.42,0,4.39])Ve("Pilar inferior ETI",.25,3,.25,2.65,1.5,ge,R,!0);Ve("Dintel acceso ETI",.3,.4,1.48,1.95,2.68,-1.25,N);const bt=new Gn({color:"#526c76",roughness:.27,transparent:!0,opacity:.75,depthWrite:!1});for(let ge=0;ge<7;ge++){const Qe=-3.75+ge*1.25;Ve("Marco ventana superior ETI "+(ge+1),.065,1.55,1.12,2.86,4.73,Qe,D),Ve("Vidrio ventana superior ETI",.035,1.4,.96,2.905,4.73,Qe,bt),Ve("Montante ventana ETI",.06,1.42,.05,2.94,4.73,Qe,D)}Ve("Jardinera longitudinal ETI",.57,.4,8.85,2.96,3.61,0,R),Ve("Tierra de jardinera ETI",.43,.045,8.7,2.99,3.83,0,v);const Rt=new Jn(p,_,60);Rt.name="Vegetación jardinera segundo nivel";for(let ge=0;ge<60;ge++)k.position.set(l(2.98)+(ge%2-.5)*.13,3.95+ge%3*.05,u(-4.22+ge*.143)),k.scale.set(.17,.22,.15),k.rotation.set(ge*.27,ge*.41,0),k.updateMatrix(),Rt.setMatrixAt(ge,k.matrix);Rt.instanceMatrix.needsUpdate=!0,Rt.computeBoundingSphere(),it.add(Rt);const Dt=Ve("Cubierta metálica inclinada ETI",6.12,.17,9.78,0,6.29,0,N);Dt.rotation.z=-.065;const Bt=Ve("Alero sobresaliente ETI",6.16,.16,.35,0,6.29,4.84,D);Bt.rotation.z=-.065;const _t=document.createElement("canvas");_t.width=1024,_t.height=1280;const Ke=_t.getContext("2d");Ke.fillStyle="#071c3b",Ke.fillRect(0,0,1024,1280),Ke.fillStyle="#092a56",Ke.fillRect(0,0,1024,800);for(let ge=0;ge<9;ge++){const Qe=32+ge*113;Ke.fillStyle=ge%2?"#123d6c":"#0a2449",Ke.fillRect(Qe,45,86,650);for(let $e=0;$e<19;$e++)Ke.fillStyle=($e+ge)%4===0?"#45b8ed":"#1a5589",Ke.fillRect(Qe+8,70+$e*30,65,4),Ke.fillStyle="#7ed0f4",Ke.fillRect(Qe+13,75+$e*30,5,5)}Ke.fillStyle="#e5edf5",Ke.textAlign="left",Ke.font="bold 58px Arial",Ke.fillText("ETI",735,90,230),Ke.font="bold 44px Arial",Ke.fillText("SENATI",735,145,255),Ke.beginPath();for(let ge=0;ge<6;ge++){const Qe=ge*Math.PI/3,$e=678+38*Math.cos(Qe),dt=91+38*Math.sin(Qe);ge?Ke.lineTo($e,dt):Ke.moveTo($e,dt)}Ke.closePath(),Ke.fill(),Ke.strokeStyle="#12355c",Ke.lineWidth=8,Ke.beginPath(),Ke.moveTo(695,76),Ke.lineTo(667,76),Ke.lineTo(660,90),Ke.lineTo(695,96),Ke.lineTo(688,108),Ke.lineTo(662,108),Ke.stroke(),Ke.fillStyle="#06152b",Ke.fillRect(0,520,1024,285),Ke.fillStyle="#f2f4f4",Ke.font="bold 62px Arial";for(const[ge,Qe]of["ESCUELA DE","TECNOLOGÍAS DE","LA INFORMACIÓN"].entries())Ke.fillText(Qe,50,598+ge*72,930);Ke.fillStyle="#07529a",Ke.fillRect(0,805,1024,305),Ke.fillStyle="#93b9d8";for(let ge=0;ge<10;ge++)for(let Qe=0;Qe<2;Qe++)Ke.fillRect(54+Qe*492,844+ge*22,250+ge*71%150,3);Ke.fillStyle="#e7e9e6",Ke.fillRect(0,1110,1024,170),Ke.fillStyle="#8d9ca9";for(let ge=0;ge<5;ge++)Ke.fillRect(70+ge*192,1180,85,8);const pe=new Mn(_t);pe.colorSpace=Xt;const Ce=new Ge(new sn(l(5.4),5.94),new pn({map:pe}));Ce.name="Banner institucional ETI R19",Ce.position.set(0,3.1,u(4.76)),it.add(Ce),G("Información Escuela de Tecnologías de la Información",-43,-19.1,"Escuela de Tecnologías de la Información (ETI) · SENATI. Consulta la oferta académica vigente en los canales oficiales. El banner reproduce únicamente el texto identificable en la referencia."),G("Acceso planta baja ETI",-43,-24.75,"Acceso al espacio de recepción recreado. Las aulas superiores no se modelan sin fotografías adicionales.");const qe={x:-39,z:-25,w:5.5,run:4,low:-1.15,high:0},je=E("Rampa continua de acceso industrial R19.3",l(qe.x),0,u(qe.z));je.userData.photoReference="CAFETERIA-R13",je.userData.accessRevision="ETI-ACCESS-R19.3",je.rotation.y=Math.PI;const Xe=l(qe.w),We=u(qe.run),ht=new Ge(ur(Xe,We,qe.low,qe.high,-1.3,-1.3),Z);ht.name="Pavimento transitable de acceso ETI",ht.receiveShadow=!0,je.add(ht),d.push({ramp:!0,x:l(qe.x),z:u(qe.z),rot:Math.PI,w:Xe,run:We,low:qe.low,high:qe.high});for(const ge of[-1,1]){const Qe=ge*(Xe/2+.07),$e=new Ge(ur(.14,We,qe.low+.16,qe.high+.16,-1.3,-1.3),Z);$e.name="Bordillo lateral rampa ETI",$e.position.x=Qe,$e.receiveShadow=!0,je.add($e),w(je,[Qe,qe.low,We/2],[Qe,qe.high,-We/2]);const dt=l(qe.x)-Qe;f.push({x0:dt-.075,x1:dt+.075,z0:u(-27),z1:u(-23)})}const Ct=E("Reja junto a los contenedores",l(-43.55),0,u(-20.5));Ct.userData.photoReference="CAFETERIA-R13",St(Ct,1.35),S(Ct,l(1.35),.1,u(.1),l(.675),.08,0,D,!0);for(const ge of[-42.05,-35.95])Y("Columna de portón central",.16,2.65,.16,ge,1.325,-20.5,D,!0);const et=E("Portón abierto de paso al taller",l(-42.05),0,u(-20.5)),ft=E("Portón abierto de paso al taller",l(-35.95),0,u(-20.5));for(const ge of[et,ft])ge.userData.photoReference="CAFETERIA-R13",St(ge,2.85);et.rotation.y=Math.PI/2,ft.rotation.y=Math.PI/2;for(const ge of[-42.05,-35.95])f.push({x0:l(ge)-.05,x1:l(ge)+.05,z0:u(-23.35),z1:u(-20.5)});G("Portón de acceso industrial",-41,-19.4,"Portón mantenido abierto para el recorrido. Circula por la zona central y respeta la señalización. En el campus real, el acceso a talleres depende del personal autorizado.");const ot=E("Zona de seguridad ETI R19",l(-43),.023,u(-17));ot.userData.photoReference="CAFETERIA-R13";const M=new Ge(new Bs(Math.min(l(1.13),u(1.13)),48),He("#679b89",.94));M.rotation.x=-Math.PI/2,ot.add(M);const F=Math.min(l(1.13),u(1.13)),J=new Ge(new Ir(F-.08,F+.025,48),z);J.rotation.x=-Math.PI/2,J.position.y=.003,ot.add(J);const j=document.createElement("canvas");j.width=512,j.height=256;const V=j.getContext("2d");V.clearRect(0,0,512,256),V.font="bold 80px Arial",V.textAlign="center",V.textBaseline="middle",V.fillStyle="#f4f2e8",V.fillText("ZONA",256,79,480),V.fillText("SEGURA",256,176,480);const O=new Mn(j);O.colorSpace=Xt;const $=new Ge(new sn(F*1.65,F*.85),new pn({map:O,transparent:!0,alphaTest:.1,depthWrite:!1}));$.rotation.x=-Math.PI/2,$.rotation.z=Math.PI,$.position.y=.007,ot.add($),se("Camión blanco de carga con rejillas",-34.1,-18.1,"#d4d3cb",5.5),se("Vehículo azul detrás del portón",-43,-26.65,"#315674",2.65);const re=E("Carretilla de carga R19",l(-32.4),0,u(-18.2));re.userData.photoReference="CAFETERIA-R13",S(re,.82,.095,1.15,0,.19,0,D,!0);for(const ge of[-1,1])for(const Qe of[-.43,.43]){const $e=new Ge(new nn(.11,.11,.08,10),q);$e.rotation.z=Math.PI/2,$e.position.set(ge*.35,.11,Qe),re.add($e)}y(re,[.34,.24,.5],[.34,1.05,.5],.032,A),y(re,[-.34,.24,.5],[-.34,1.05,.5],.032,A),y(re,[-.34,1.05,.5],[.34,1.05,.5],.032,A);for(let ge=0;ge<3;ge++)for(let Qe=0;Qe<2;Qe++)S(re,.35,.32,.52,(Qe-.5)*.37,.4+ge*.32,-.04,v),S(re,.045,.012,.52,(Qe-.5)*.37,.565+ge*.32,-.04,Z);G("Zona de carga y descarga",-35.65,-16.3,"Zona de carga recreada. Mantén libre el carril central y evita el área de maniobra. Vehículos estacionados de ambientación, no conducibles."),I("Vereda de carga ETI R19",-31.8,-18.65,1.65,7.15,.12,"brick");for(const ge of[-15.45,-21.6])Y("Bordillo amarillo vereda ETI",.12,.12,1.2,-32.67,.06,ge,z);const be=[];for(let ge=0;ge<18;ge++)be.push([-32.65,.017,-14.4+ge*.08,.38,.02,.035]);K("Rejilla de drenaje ETI",be,D);const we=o.children.find(ge=>ge.name==="Árbol de tronco blanqueado"&&Math.abs(ge.position.x-l(-30))<.2&&Math.abs(ge.position.z-u(-13))<.2);if(we){const ge=new At;ge.name="Copa irregular ETI",ge.userData.photoReference="CAFETERIA-R13",we.add(ge);const Qe=new Jn(p,_,85);for(let $e=0;$e<85;$e++){const dt=$e*2.399963,tt=1.6*Math.sqrt(($e+.5)/85);k.position.set(Math.cos(dt)*tt,4+Math.sin($e*2.1)*.72,Math.sin(dt)*tt),k.scale.set(.31+$e%4*.055,.29,.36),k.rotation.set($e*.18,dt,0),k.updateMatrix(),Qe.setMatrixAt($e,k.matrix)}Qe.instanceMatrix.needsUpdate=!0,Qe.computeBoundingSphere(),Qe.castShadow=!0,ge.add(Qe),we.userData.etiCrown=ge}const De=ne(-30,-14.8,.02,!0,!1,7.2);De.name="Palmera alta junto a ETI R19",De.userData.photoReference="CAFETERIA-R13";const ke=E("Farola doble patio ETI",l(-36),0,u(-22));ke.userData.photoReference="CAFETERIA-R13",y(ke,[0,0,0],[0,5.7,0],.055,A);for(const ge of[-1,1])y(ke,[0,5.3,0],[ge*.95,5.85,0],.038,A),S(ke,.3,.085,.16,ge*.95,5.85,0,R);for(let ge=0;ge<3;ge++)y(yt,[l(-50),5.8+ge*.45,u(-24.5)],[l(-28),5.6+ge*.45,u(-24.5)],.009,D);const ut=E("NPC mantenimiento ETI R19",l(-35.35),0,u(-15.65));ut.userData.photoReference="CAFETERIA-R13";const Mt=He("#e56d22",.89),xt=He("#aa795b",.9),mt=He("#e9d99a",.85);S(ut,.39,.52,.24,0,1.08,0,Mt),S(ut,.41,.075,.25,0,1.04,0,mt);for(const ge of[-.11,.11])S(ut,.065,.49,.252,ge,1.08,0,mt);const rt=new Ge(new Ti(.16,12,8),xt);rt.position.y=1.49,ut.add(rt);const Et=[];for(const ge of[-1,1]){const Qe=new At;Qe.userData.photoReference="CAFETERIA-R13",Qe.position.set(ge*.105,.83,0),ut.add(Qe),S(Qe,.17,.7,.18,0,-.35,0,D),S(Qe,.18,.11,.25,0,-.75,.04,q),Et.push(Qe),S(ut,.13,.44,.14,ge*.27,1.08,0,xt)}const st=o.userData.tickCafeR16;o.userData.tickCafeR16=(ge,Qe)=>{st==null||st(ge,Qe);const $e=ge*.001;ut.position.z=u(-15.1+.65*Math.sin($e*.7)),ut.rotation.y=Math.cos($e*.7)>0?0:Math.PI,Et[0].rotation.x=.28*Math.sin($e*6),Et[1].rotation.x=-Et[0].rotation.x,we!=null&&we.userData.etiCrown&&(we.userData.etiCrown.rotation.z=.012*Math.sin($e*1.1))}}const W=E("Taller longitudinal de vidrio y portones azules",0,-1.15,u(-37));S(W,l(83),.9,u(11),0,.45,0,g.white,!0),S(W,l(83),4.9,u(10.5),0,3.35,0,g.glass),S(W,l(85),.45,u(12),0,6,0,g.stone);for(let A=-40;A<=40;A+=4)S(W,.1,5.2,.13,l(A),3.1,u(5.3),g.black);for(const A of[-31,-20,12,27]){S(W,6,4.7,.14,l(A),3,u(5.35),g.blue);for(let D=.9;D<5.3;D+=.14)S(W,5.94,.019,.04,l(A),D,u(5.44),g.black);b(W,"TALLER",2.6,.45,l(A),5.6,u(5.45))}for(const A of[-32,-5,31])Le(A,-26.2,"#e5e7df",Math.PI/2,!0),oe(A-3,-23.4),oe(A+3,-23.4);Se("Vallado móvil naranja",-35.5,-26,1.8,Math.PI/2);{const A=o.getObjectByName("Vallado móvil naranja");A.position.y=-1.15,f.push({x0:l(-35.5)-.07,x1:l(-35.5)+.07,z0:u(-26)-.9,z1:u(-26)+.9})}for(const A of[-35.25,-34.85,-34.45,-34.05])oe(A,-27.85);le(-9,34.2,40,3.4,-1);for(const A of[-26,-19,-12,-5,2,9])ne(A,34.2,-1,A===-26||A===-12||A===2,A===-5),ue(A+3.2,34.2,-.95);const Ae=E("Gabinete rojo e hidrante",l(17),-1.15,u(-28.1));S(Ae,.7,1.45,.28,0,1,0,g.red,!0),b(Ae,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const A of[-.26,.26])S(Ae,.05,.35,.06,A,.18,0,g.red);y(o,[l(24),0,u(-18.8)],[l(24),3,u(-18.8)],.075,g.red),y(o,[l(24),.4,u(-18.8)],[l(25),.4,u(-18.8)],.075,g.red);for(const A of[-28.1]){S(o,l(82),.02,.2,0,-1.132,u(A),g.black);for(let D=-40;D<=40;D+=1)S(o,.05,.025,.23,l(D),-1.12,u(A),g.steel)}for(const A of[-25,-8,10,26,40])for(const D of[-25.3,26.4])S(o,.75,.012,.75,l(A),-1.132,u(D),g.stone);for(let A=0;A<10;A++){const D=-27+A*5.8;S(o,7,.012,.08,l(49),-1.135,u(D),g.white),Le(49,D+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][A%4],-Math.PI/2,!1,A===4)}for(let A=0;A<7;A++)S(o,5,.012,.45,l(39),-1.13,u(-17+A*.8),g.white);for(let A=0;A<12;A++){const D=S(o,4,.012,.08,l(38),-1.13,u(3+A*1.2),g.yellow);D.rotation.y=-.6}for(const A of[-8,10]){const D=E("Zona de seguridad del estacionamiento",l(42),-1.13,u(A)),R=new Ge(new Bs(3.3,48),He("#83b3a2"));R.rotation.x=-Math.PI/2,D.add(R);const N=b(D,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");N.rotation.x=-Math.PI/2}const ve=a?Ex(a,{sx:h,sz:c,root:o,M:g,surface:I,box:S,rail:w,stairs:H,ramp:Q,tree:ne,planter:le,bench:me,collisions:f}):null;if(!a){H("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),H("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),Q("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),Q("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),I("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),I("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),I("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),le(36,-15.5,4,6,0),ne(36,-17,0,!0),ne(36,-14,0,!1,!0);for(const D of[-8,-3])me(35.4,D,Math.PI/2);const A=E("Monolito rojizo con pedestal azul",l(36),0,u(-1));S(A,.9,.45,.9,0,.22,0,g.blue,!0),S(A,.65,2.05,.65,0,1.47,0,He("#bc7259"));for(let D=0;D<4;D++){const R=new Ge(new Lr(.17,.025,5,12),g.trunk);R.position.set(0,.82+D*.43,.333),A.add(R)}}const _e=E("Toldo azul del jardín exterior",l(37),-1.15,u(39));S(_e,15,.12,6,0,3,0,He("#478e9f"));for(const A of[-7,0,7])for(const D of[-2.8,2.8])y(_e,[A,0,D],[A,3,D],.055,g.black),S(_e,.4,.25,.4,A,.12,D,g.yellow);for(const A of[16,24,33])ne(A,34,-1,!1);for(const A of[17,23,30])ue(A,34,-.95);const Ee=E("Mantenimiento de jardines · bolsas y carretilla");for(let A=0;A<13;A++){const D=new Ge(p,g.bag);D.scale.set(.35+A%3*.05,.32,.3),D.position.set(l(15+A*1.38),-.65,u(32.4+A%2*2.7)),Ee.add(D);const R=new Ge(new ns(.1,.15,5),g.bag);R.position.copy(D.position).add(new X(0,.35,0)),Ee.add(R)}const Te=E("Carretilla de jardinería",l(17),-1.05,u(29));S(Te,1.3,.15,.85,0,.35,0,g.trunk);for(const A of[-.5,.5]){y(Te,[A,.1,0],[A,1,-.7],.028,g.black);const D=new Ge(new nn(.16,.16,.08,10),g.black);D.rotation.z=Math.PI/2,D.position.set(A,.16,.3),Te.add(D)}for(let A=0;A<3;A++)S(Te,.25,.4,.25,-.4+A*.38,.64,0,[g.red,g.yellow,g.green][A]);for(const A of[-15,-3,9,21,31])Ie(A/h,36/c);for(const A of[-25,-7,15,31])Ie(A,-28);Ie(42,-20,!0),Ie(-44,22,!0);for(const A of[-14,12]){const D=E("Papelera exterior",l(-32),0,u(A));S(D,.48,.82,.48,0,.41,0,g.black)}const Ue=E("Señal de salida y punto de reunión",l(37),-1.15,u(-25));y(Ue,[0,0,0],[0,3,0],.045),b(Ue,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const ze=E("Pabellón colindante blanco y rojo",0,-1.15,u(-53));ze.userData.photoReference="CAFETERIA-R13";{const A=He("#d2d3d1",.87,.16),D=He("#51595c",.9),R=He("#a63039",.87),N=He("#303b42",.9);A.userData.senatiSurface="metal",S(ze,l(100),8.6,u(5),0,4.3,0,A),S(ze,l(100.2),.55,u(5.2),0,8.52,0,D);const Z=new Jn(x,D,29),te=new Jt;for(let q=0;q<29;q++)te.position.set(0,.4+q*.28,u(2.525)),te.scale.set(l(100),.025,.04),te.updateMatrix(),Z.setMatrixAt(q,te.matrix);Z.instanceMatrix.needsUpdate=!0,ze.add(Z);for(let q=0;q<24;q++){const v=-46+q*4,_=3.8+q*7%5*.82;S(ze,l(2.8),.92,.045,l(v),_,u(2.57),q%4===3?D:R)}for(let q=-46;q<49;q+=8)S(ze,l(4.4),2.75,.055,l(q),1.5,u(2.58),N),S(ze,l(4.65),.15,.12,l(q),2.94,u(2.64),D)}const vt=E("Pabellón colindante del inicio",0,-1.15,u(46));S(vt,48,6,8,-6,3,0,g.white);for(let A=0;A<11;A++)S(vt,2.8,1.4,.06,-27+A*4,4.2,-4.04,g.glass);const gt={left:l(-56),right:l(65),back:u(-44),front:u(43)},P=[{n:1,x:l(de),z:u(29),time:"00:00"},{n:2,x:l(de),z:u(21),time:"00:24"},{n:3,x:l(-39),z:u(8),time:"00:51"},{n:4,x:l(-39),z:u(-8),time:"01:12"},{n:5,x:l(0),z:u(-25),time:"02:03"},{n:6,x:l(42),z:u(-21),time:"03:18"},{n:7,x:l(33),z:u(29),time:"04:54"}];function T(A,D,R){const N=D-A.x,Z=R-A.z;return{x:Math.cos(A.rot)*N-Math.sin(A.rot)*Z,z:Math.sin(A.rot)*N+Math.cos(A.rot)*Z}}function ie(A,D){for(const N of d.filter(Z=>Z.ramp||Z.stairs)){const Z=T(N,A,D);if(Math.abs(Z.x)<=N.w/2+.025&&Math.abs(Z.z)<=N.run/2+.025)return N.low+(N.high-N.low)*bx((N.run/2-Z.z)/N.run,0,1)}let R=-1.15;for(const N of d)N.ramp||N.stairs||A>=N.x0&&A<=N.x1&&D>=N.z0&&D<=N.z1&&(R=Math.max(R,N.y));return R}function L(A,D,R=.18){const{x:N,z:Z}=D;return N<gt.left+R||N>gt.right-R||Z<gt.back+R||Z>gt.front-R||f.some(te=>N>te.x0-R&&N<te.x1+R&&Z>te.z0-R&&Z<te.z1+R)?!1:Math.abs(ie(N,Z)-ie(A.x,A.z))<=.3}const ae=new Map;o.updateWorldMatrix(!0,!0);const ee=o.matrixWorld.clone().invert();o.traverse(A=>{var R;if(!A.isMesh||!A.geometry.parameters||A.material.map||Array.isArray(A.material)||((R=A.parent)==null?void 0:R.userData.photoReference)==="CAFETERIA-R13")return;const D=JSON.stringify(A.geometry.parameters)+"/"+A.geometry.type+"/"+A.material.uuid;ae.has(D)||ae.set(D,[]),ae.get(D).push(A)});for(const A of ae.values()){if(A.length<3)continue;const D=A[0],R=new Jn(D.geometry,D.material,A.length);R.name="Mobiliario exterior repetido",R.castShadow=A.some(N=>N.castShadow),R.receiveShadow=!0,A.forEach((N,Z)=>{R.setMatrixAt(Z,ee.clone().multiply(N.matrixWorld)),N.removeFromParent()}),R.instanceMatrix.needsUpdate=!0,o.add(R)}return{root:o,bounds:gt,route:P,collisions:f,heightAt:ie,canWalk:L,inventory:m,rearAtrium:ve}}const Ri=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1,reflections:!1,particles:0,post:!1,ao:!1,bloom:!1,msaa:0}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:2048,enabled:!0,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:23e5,bump:!0,reflections:!0,particles:100,post:!1,ao:!1,bloom:!1,msaa:2}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:3072,enabled:!0,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:36e5,bump:!0,reflections:!0,particles:180,post:!0,ao:!0,bloom:!1,msaa:2}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0,reflections:!0,particles:320,post:!0,ao:!0,bloom:!0,msaa:4})});function Qc(i,e="alto"){return Object.hasOwn(Ri,i)?i:Object.hasOwn(Ri,e)?e:"alto"}function wx(i,e,t,n,s=1){return Math.max(.55,Math.min(e,i.dpr,Math.sqrt(i.pixels/Math.max(1,t*n)))*Math.max(.65,Math.min(1,s)))}function Ax(i,e){return e<48?Math.max(.65,i-.1):e<54?Math.max(.65,i-.05):e>=59?Math.min(1,i+.025):i}const No=Object.freeze({day:{sky:13889023,ground:11314074,hemi:1.48,sun:2.28,fill:.36,sunColor:16774630,environment:1.18},sunset:{sky:15841680,ground:9269353,hemi:1.15,sun:1.68,fill:.4,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1582915,ground:5464445,hemi:.75,sun:.24,fill:.42,sunColor:10863862,environment:.32}}),Rx=Object.freeze(["shadows","reflections","particles","post","ao","bloom"]);function eu(i={}){const e={};for(const t of Rx)typeof(i==null?void 0:i[t])=="boolean"&&(e[t]=i[t]);return typeof(i==null?void 0:i.resolution)=="number"&&Number.isFinite(i.resolution)&&(e.resolution=Math.max(.65,Math.min(1,i.resolution))),typeof(i==null?void 0:i.cycle)=="number"&&Number.isFinite(i.cycle)&&(e.cycle=Math.max(60,Math.min(1800,i.cycle))),e}function Br(i,e={}){const t=Ri[Qc(i)],n=eu(e);return{shadows:n.shadows??t.enabled,reflections:n.reflections??t.reflections,particles:n.particles===!1?0:n.particles===!0?Math.max(100,t.particles):t.particles,post:n.post??t.post,ao:n.ao??t.ao,bloom:n.bloom??t.bloom,resolution:n.resolution??1,cycle:n.cycle??360}}function Cx(i={}){return{exposure:Math.max(.65,Math.min(1.65,Number.isFinite(i.exposure)?i.exposure:1)),fov:Math.max(32,Math.min(85,Number.isFinite(i.fov)?i.fov:55)),hideParticles:i.hideParticles===!0}}const Mh=360;function Px(i,e=Mh){e=Math.max(60,Number(e)||Mh);const t=(i%e+e)%e/e*4,n=Math.floor(t),s=t-n,r=["day","sunset","night","sunset"];return{from:r[n],to:r[(n+1)%4],mix:s*s*(3-2*s)}}const Sh={rain:["#60788d","#adbfce","#c0cbd3"],day:["#4b9cec","#d3edff","#f4f9ff"],sunset:["#7967ab","#f3bb83","#ffe0b3"],night:["#111c43","#263f66","#667c9b"]};function hc(i){return{...No[i]||No.day,hemiColor:i==="night"?11192056:11917055,palette:Sh[i]||Sh.day,night:i==="night"?1:0,cloudAmount:i==="rain"?.96:i==="night"?.27:.69}}function Xf(i,e,t){const n=(a,o)=>a+(o-a)*t,s=(a,o)=>new pt(a).lerp(new pt(o),t),r={};for(const a of["hemi","sun","fill","environment","night","cloudAmount"])r[a]=n(i[a],e[a]);for(const a of["sky","ground","hemiColor","sunColor"])r[a]=s(i[a],e[a]);return r.palette=i.palette.map((a,o)=>s(a,e.palette[o])),r}function zo(i,e,t){var h,c;const{scene:n,hemi:s,sun:r,fill:a}=i;e.currentClimate=t,(h=n.background)!=null&&h.isColor?n.background.set(t.sky):n.background=new pt(t.sky),(c=n.fog)==null||c.color.copy(n.background);const o=e.preview?0:e.interiorBlend||0;if(s&&(s.intensity=t.hemi+(Math.max(.95,t.hemi)-t.hemi)*o,s.groundColor.set(t.ground),s.color.set(t.hemiColor)),r&&(r.color.set(t.sunColor),r.intensity=t.sun),a&&(a.intensity=t.fill+.16*o),n.environmentIntensity=e.environmentBase*t.environment,e.sky){e.sky.visible=!e.preview;const l=e.sky.material.uniforms;for(const[u,f]of["zenith","horizon","cloud"].entries())l[f].value.set(t.palette[u]);l.night.value=t.night,l.cloudAmount.value=t.cloudAmount}}function Dx(i,e,t){var a;const{from:n,to:s,mix:r}=Px(t,(a=e.features)==null?void 0:a.cycle);zo(i,e,Xf(hc(n),hc(s),r))}function Ix(i=320){const e=new Vt,t=new Float32Array(i*6),n=[];let s=71;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296);for(let h=0;h<i;h++)n.push([(r()-.5)*24,r()*12,(r()-.5)*24,7+r()*4]);e.setAttribute("position",new xn(t,3).setUsage(sf)),e.setDrawRange(0,i*2);const a=new Fr({color:12049407,transparent:!0,opacity:.28,depthWrite:!1}),o=new Ko(e,a);return o.name="Lluvia visual de sesión",o.frustumCulled=!1,o.visible=!1,o.userData.visualOnly=!0,{mesh:o,update(h,c,l=i){o.position.set(c.x,c.y-3,c.z);const u=Math.min(i,l);e.setDrawRange(0,u*2);for(let f=0;f<u;f++){const d=n[f];d[1]-=d[3]*Math.min(.05,Math.max(0,h)),d[1]<0&&(d[1]+=12);const m=f*6;t.set([d[0],d[1],d[2],d[0]+.055,d[1]+.36,d[2]+.035],m)}e.attributes.position.needsUpdate=!0},dispose(){o.removeFromParent(),e.dispose(),a.dispose()}}}function Lx(i=64){const e=new Vt,t=new Float32Array(i*3);for(let r=0;r<i;r++){const a=r*2.399963,o=4+r%17*.78;t.set([Math.cos(a)*o,r%11*.6,Math.sin(a)*o],r*3)}e.setAttribute("position",new xn(t,3));const n=new Oc({color:16769968,size:.045,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0}),s=new _f(e,n);return s.name="Partículas ambientales · solo visual",s.userData.visualOnly=!0,s.frustumCulled=!1,s.visible=!1,{mesh:s,update(r,a,o){s.position.set(a.x,a.y-3+Math.sin(r*4e-4)*.4,a.z),s.rotation.y=r*35e-6,e.setDrawRange(0,Math.min(i,o))}}}function Ux(){const i=new en({uniforms:{zenith:{value:new pt("#4b9cec")},horizon:{value:new pt("#d3edff")},cloud:{value:new pt("#f4f9ff")},time:{value:0},night:{value:0},cloudAmount:{value:.7}},vertexShader:`varying vec3 vDirection;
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
   }`,side:mn,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),e=new Ge(new ri(1,1,1),i);return e.name="Cielo atmosférico · solo visual",e.scale.setScalar(450),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.visualRevision="R6.1-CAMPUS",e}function Nx(i,e){const t=Math.max(6,Math.min(180,Number(e)||56));return i?{left:-t,right:t,top:t,bottom:-t,near:.2,far:35}:{left:-t,right:t,top:t*.83,bottom:-t*.83,near:1,far:t*3.6}}class zx extends pf{constructor(){super();const e=new ri;e.deleteAttribute("uv");const t=new Qt({side:mn}),n=new Qt,s=new Zc(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Ge(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Jn(e,n,6),o=new Jt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const h=new Ge(e,Us(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const c=new Ge(e,Us(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const l=new Ge(e,Us(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);const u=new Ge(e,Us(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const f=new Ge(e,Us(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new Ge(e,Us(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Us(i){return new Df({color:0,emissive:16777215,emissiveIntensity:i})}const Oa=new X(Math.cos(48*Math.PI/180)*Math.sin(46*Math.PI/180),Math.sin(48*Math.PI/180),Math.cos(48*Math.PI/180)*Math.cos(46*Math.PI/180)).normalize();let Mi=null;function Fx(){if(Mi)return Mi;const i=512,e=256,t=new Float32Array(i*e*4);for(let n=0;n<e;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,a=(n+.5)/e,o=Math.PI*a,h=(r-.5)*2*Math.PI,c=Math.cos(o),l=Math.sin(o)*Math.cos(h),u=Math.sin(o)*Math.sin(h),f=Math.exp(-Math.abs(c)*5),d=Math.max(0,l*Oa.x+c*Oa.y+u*Oa.z),m=24*Math.pow(d,1800)+1.7*Math.pow(d,48),g=(n*i+s)*4,x=c>0;t.set([(x?.32+.42*f:.19)+m,(x?.57+.26*f:.17)+m*.89,(x?.98+.04*f:.14)+m*.73,1],g)}return Mi=new Ys(t,i,e,Cn,Hn),Mi.mapping=Sr,Mi.colorSpace=ki,Mi.minFilter=Mi.magFilter=On,Mi.needsUpdate=!0,Mi}function Ox(i,e=!1){const t=new Uo(i);let n;try{return e?(n=new zx,t.fromScene(n,.05)):t.fromEquirectangular(Fx())}finally{n==null||n.dispose(),t.dispose()}}function qf(i,e,t,n=!1){var s;if(!e.sky){const r=Ux();i.add(r),e.sky=r}e.sky.visible=!n,n||(i.fog||(i.fog=new Jo(13623541,.0028)),i.fog.isFogExp2&&(i.fog.density=t==="rain"?.005:t==="night"?.0032:.0016),i.fog.color.copy((s=i.background)!=null&&s.isColor?i.background:new pt(13889023)))}function Bx(i,e,t){if(!i)return;e?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(Oa).multiplyScalar(Math.max(65,t*1.65)),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,Nx(e,t)),n.updateProjectionMatrix(),i.shadow.bias=-3e-4,i.shadow.normalBias=.028,i.shadow.radius=2.5,i.shadow.needsUpdate=!0}const rs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class fs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Vx=new nl(-1,1,1,-1,0,1);class kx extends Vt{constructor(){super(),this.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new wt([0,2,0,0,2,0],2))}}const Hx=new kx;class sl{constructor(e){this._mesh=new Ge(Hx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Vx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Gx extends fs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof en?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ei.clone(e.uniforms),this.material=new en({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new sl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class yh extends fs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Wx extends fs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Xx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ne);this._width=n.width,this._height=n.height,t=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Bn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gx(rs),this.copyPass.material.blending=dn,this.clock=new zf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}yh!==void 0&&(a instanceof yh?n=!0:a instanceof Wx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class qx extends fs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pt}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const Ra={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ne},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ft},cameraProjectionMatrixInverse:{value:new Ft},cameraWorldMatrix:{value:new Ft},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new X(-1,-1,-1)},sceneBoxMax:{value:new X(1,1,1)}},vertexShader:`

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
		}`},Ca={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},ql={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Yx(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=jx(e),n=t.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){const o=t[a],h=2*Math.PI*o/n,c=new X(Math.cos(h),Math.sin(h),0).normalize();s[a*4]=(c.x*.5+.5)*255,s[a*4+1]=(c.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}const r=new Ys(s,e,e);return r.wrapS=Pn,r.wrapT=Pn,r.needsUpdate=!0,r}function jx(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=a++;r++,s--}return n}const Pa={defines:{SAMPLES:16,SAMPLE_VECTORS:Yf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ne},cameraProjectionMatrixInverse:{value:new Ft},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Yf(i,e,t){const n=Zx(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function Zx(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,a=Math.pow(s/(i-1),t);n.push(new X(Math.cos(r),Math.sin(r),a))}return n}class Jx{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const a=.5*(Math.sqrt(3)-1),o=(e+t)*a,h=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(h+c)*l,f=h-u,d=c-u,m=e-f,g=t-d;let x,p;m>g?(x=1,p=0):(x=0,p=1);const S=m-x+l,E=g-p+l,y=m-1+2*l,U=g-1+2*l,C=h&255,B=c&255,I=this.perm[C+this.perm[B]]%12,b=this.perm[C+x+this.perm[B+p]]%12,w=this.perm[C+1+this.perm[B+1]]%12;let H=.5-m*m-g*g;H<0?n=0:(H*=H,n=H*H*this._dot(this.grad3[I],m,g));let Q=.5-S*S-E*E;Q<0?s=0:(Q*=Q,s=Q*Q*this._dot(this.grad3[b],S,E));let ne=.5-y*y-U*U;return ne<0?r=0:(ne*=ne,r=ne*ne*this._dot(this.grad3[w],y,U)),70*(n+s+r)}noise3d(e,t,n){let s,r,a,o;const c=(e+t+n)*.3333333333333333,l=Math.floor(e+c),u=Math.floor(t+c),f=Math.floor(n+c),d=1/6,m=(l+u+f)*d,g=l-m,x=u-m,p=f-m,S=e-g,E=t-x,y=n-p;let U,C,B,I,b,w;S>=E?E>=y?(U=1,C=0,B=0,I=1,b=1,w=0):S>=y?(U=1,C=0,B=0,I=1,b=0,w=1):(U=0,C=0,B=1,I=1,b=0,w=1):E<y?(U=0,C=0,B=1,I=0,b=1,w=1):S<y?(U=0,C=1,B=0,I=0,b=1,w=1):(U=0,C=1,B=0,I=1,b=1,w=0);const H=S-U+d,Q=E-C+d,ne=y-B+d,le=S-I+2*d,ue=E-b+2*d,me=y-w+2*d,Ie=S-1+3*d,oe=E-1+3*d,Se=y-1+3*d,Le=l&255,Fe=u&255,Me=f&255,Pe=this.perm[Le+this.perm[Fe+this.perm[Me]]]%12,nt=this.perm[Le+U+this.perm[Fe+C+this.perm[Me+B]]]%12,Ye=this.perm[Le+I+this.perm[Fe+b+this.perm[Me+w]]]%12,he=this.perm[Le+1+this.perm[Fe+1+this.perm[Me+1]]]%12;let de=.6-S*S-E*E-y*y;de<0?s=0:(de*=de,s=de*de*this._dot3(this.grad3[Pe],S,E,y));let Oe=.6-H*H-Q*Q-ne*ne;Oe<0?r=0:(Oe*=Oe,r=Oe*Oe*this._dot3(this.grad3[nt],H,Q,ne));let ye=.6-le*le-ue*ue-me*me;ye<0?a=0:(ye*=ye,a=ye*ye*this._dot3(this.grad3[Ye],le,ue,me));let Be=.6-Ie*Ie-oe*oe-Se*Se;return Be<0?o=0:(Be*=Be,o=Be*Be*this._dot3(this.grad3[he],Ie,oe,Se)),32*(s+r+a+o)}noise4d(e,t,n,s){const r=this.grad4,a=this.simplex,o=this.perm,h=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let l,u,f,d,m;const g=(e+t+n+s)*h,x=Math.floor(e+g),p=Math.floor(t+g),S=Math.floor(n+g),E=Math.floor(s+g),y=(x+p+S+E)*c,U=x-y,C=p-y,B=S-y,I=E-y,b=e-U,w=t-C,H=n-B,Q=s-I,ne=b>w?32:0,le=b>H?16:0,ue=w>H?8:0,me=b>Q?4:0,Ie=w>Q?2:0,oe=H>Q?1:0,Se=ne+le+ue+me+Ie+oe,Le=a[Se][0]>=3?1:0,Fe=a[Se][1]>=3?1:0,Me=a[Se][2]>=3?1:0,Pe=a[Se][3]>=3?1:0,nt=a[Se][0]>=2?1:0,Ye=a[Se][1]>=2?1:0,he=a[Se][2]>=2?1:0,de=a[Se][3]>=2?1:0,Oe=a[Se][0]>=1?1:0,ye=a[Se][1]>=1?1:0,Be=a[Se][2]>=1?1:0,ct=a[Se][3]>=1?1:0,yt=b-Le+c,W=w-Fe+c,Ae=H-Me+c,ve=Q-Pe+c,_e=b-nt+2*c,Ee=w-Ye+2*c,Te=H-he+2*c,Ue=Q-de+2*c,ze=b-Oe+3*c,vt=w-ye+3*c,gt=H-Be+3*c,P=Q-ct+3*c,T=b-1+4*c,ie=w-1+4*c,L=H-1+4*c,ae=Q-1+4*c,ee=x&255,Re=p&255,fe=S&255,A=E&255,D=o[ee+o[Re+o[fe+o[A]]]]%32,R=o[ee+Le+o[Re+Fe+o[fe+Me+o[A+Pe]]]]%32,N=o[ee+nt+o[Re+Ye+o[fe+he+o[A+de]]]]%32,Z=o[ee+Oe+o[Re+ye+o[fe+Be+o[A+ct]]]]%32,te=o[ee+1+o[Re+1+o[fe+1+o[A+1]]]]%32;let q=.6-b*b-w*w-H*H-Q*Q;q<0?l=0:(q*=q,l=q*q*this._dot4(r[D],b,w,H,Q));let v=.6-yt*yt-W*W-Ae*Ae-ve*ve;v<0?u=0:(v*=v,u=v*v*this._dot4(r[R],yt,W,Ae,ve));let _=.6-_e*_e-Ee*Ee-Te*Te-Ue*Ue;_<0?f=0:(_*=_,f=_*_*this._dot4(r[N],_e,Ee,Te,Ue));let z=.6-ze*ze-vt*vt-gt*gt-P*P;z<0?d=0:(z*=z,d=z*z*this._dot4(r[Z],ze,vt,gt,P));let k=.6-T*T-ie*ie-L*L-ae*ae;return k<0?m=0:(k*=k,m=k*k*this._dot4(r[te],T,ie,L,ae)),27*(l+u+f+d+m)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class $n extends fs{constructor(e,t,n=512,s=512,r,a,o){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Yx(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new bn(this.width,this.height,{type:Bn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new en({defines:Object.assign({},Ra.defines),uniforms:ei.clone(Ra.uniforms),vertexShader:Ra.vertexShader,fragmentShader:Ra.fragmentShader,blending:dn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Pf,this.normalMaterial.blending=dn,this.pdMaterial=new en({defines:Object.assign({},Pa.defines),uniforms:ei.clone(Pa.uniforms),vertexShader:Pa.vertexShader,fragmentShader:Pa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new en({defines:Object.assign({},Ca.defines),uniforms:ei.clone(Ca.uniforms),vertexShader:Ca.vertexShader,fragmentShader:Ca.fragmentShader,blending:dn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new en({uniforms:ei.clone(rs.uniforms),vertexShader:rs.vertexShader,fragmentShader:rs.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ga,blendDst:Ns,blendEquation:kn,blendSrcAlpha:Ha,blendDstAlpha:Ns,blendEquationAlpha:kn}),this.blendMaterial=new en({uniforms:ei.clone(ql.uniforms),vertexShader:ql.vertexShader,fragmentShader:ql.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:mc,blendSrc:Ga,blendDst:Ns,blendEquation:kn,blendSrcAlpha:Ha,blendDstAlpha:Ns,blendEquationAlpha:kn}),this._fsQuad=new sl(null),this._originalClearColor=new pt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Qo,this.depthTexture.format=us,this.depthTexture.type=cs,this.normalRenderTarget=new bn(this.width,this.height,{minFilter:Sn,magFilter:Sn,type:Bn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Yf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case $n.OUTPUT.Off:break;case $n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case $n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case $n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case $n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case $n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case $n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new Jx,n=e*e*4,s=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){const h=a,c=o;s[(a*e+o)*4]=(t.noise(h,c)*.5+.5)*255,s[(a*e+o)*4+1]=(t.noise(h+e,c)*.5+.5)*255,s[(a*e+o)*4+2]=(t.noise(h,c+e)*.5+.5)*255,s[(a*e+o)*4+3]=(t.noise(h+e,c+e)*.5+.5)*255}const r=new Ys(s,e,e,Cn,Wn);return r.wrapS=Pn,r.wrapT=Pn,r.needsUpdate=!0,r}}$n.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const $x={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Xs extends fs{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ne(e.x,e.y):new Ne(256,256),this.clearColor=new pt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new bn(r,a,{type:Bn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const u=new bn(r,a,{type:Bn});u.texture.name="UnrealBloomPass.h"+l,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new bn(r,a,{type:Bn});f.texture.name="UnrealBloomPass.v"+l,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=$x;this.highPassUniforms=ei.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new en({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const h=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(h[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new Ne(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ei.clone(rs.uniforms),this.blendMaterial=new en({uniforms:this.copyUniforms,vertexShader:rs.vertexShader,fragmentShader:rs.fragmentShader,blending:Ba,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new pt,this._oldClearAlpha=1,this._basic=new pn,this._fsQuad=new sl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ne(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this._fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[h].uniforms.direction.value=Xs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=Xs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[h];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new en({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ne(.5,.5)},direction:{value:new Ne(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new en({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Xs.BlurDirectionX=new Ne(1,0);Xs.BlurDirectionY=new Ne(0,1);const Da={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Kx extends fs{constructor(){super(),this.uniforms=ei.clone(Da.uniforms),this.material=new Cf({name:Da.name,uniforms:this.uniforms,vertexShader:Da.vertexShader,fragmentShader:Da.fragmentShader}),this._fsQuad=new sl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ot.getTransfer(this._outputColorSpace)===Gt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===gc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Vo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Mc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Sc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===_c&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Qx{constructor(e,t,n){const s=e.getSize(new Ne),r=new bn(Math.max(1,s.x),Math.max(1,s.y),{type:Bn,depthBuffer:!0,samples:Math.min(4,e.capabilities.maxSamples||0)});this.composer=new Xx(e,r),this.renderPass=new qx(t,n),this.ao=new $n(t,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=$n.OUTPUT.Default,this.ao.blendIntensity=.4,this.ao.updateGtaoMaterial({radius:.46,distanceExponent:1.35,thickness:.23,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new Xs(s,.1,.28,1.15),this.output=new Kx;for(const a of[this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(a);this.size=new Ne,this.ratio=0}render(e,t,n,{ao:s=!0,bloom:r=!0,msaa:a=2,aoScale:o=.5}={}){const h=e.getSize(new Ne),c=e.getPixelRatio(),l=Math.min(a,e.capabilities.maxSamples||0);this.composer.renderTarget1.samples!==l&&(this.composer.renderTarget1.samples=l,this.composer.renderTarget2.samples=l,this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.ratio=0),(!h.equals(this.size)||this.ratio!==c||this.aoScale!==o)&&(this.aoScale=o,this.size.copy(h),this.ratio=c,this.composer.setPixelRatio(c),this.composer.setSize(h.x,h.y),this.ao.setSize(Math.max(1,Math.floor(h.x*c*o)),Math.max(1,Math.floor(h.y*c*o)))),this.renderPass.scene=t,this.renderPass.camera=n,this.ao.scene=t,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const u=[],f=this.ao.render;this.ao.render=function(...d){t.traverseVisible(m=>{var g,x;m.isMesh&&(m.name==="Cielo atmosférico · solo visual"||(Array.isArray(m.material)?m.material.some(p=>p.transparent||p.alphaTest>0):(g=m.material)!=null&&g.transparent||((x=m.material)==null?void 0:x.alphaTest)>0)||m.userData.visualOnly)&&(u.push(m),m.visible=!1)});try{return f.apply(this,d)}finally{for(const m of u)m.visible=!0;u.length=0}};try{this.composer.render()}finally{this.ao.render=f}}dispose(){var e;for(const t of[this.renderPass,this.ao,this.bloom,this.output])(e=t.dispose)==null||e.call(t);this.composer.dispose()}}const Yl=new Map;function Ia(i,e){let t=Math.imul(i+61,374761393)+Math.imul(e+97,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function zn(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s;r=r*r*(3-2*r),a=a*a*(3-2*a);const o=f=>(f%t+t)%t,h=Ia(o(n),o(s)),c=Ia(o(n+1),o(s)),l=Ia(o(n),o(s+1)),u=Ia(o(n+1),o(s+1));return(h+(c-h)*r)*(1-a)+(l+(u-l)*r)*a}function ev(i,e,t){if(i==="tile"){const n=Math.min(e%.25,.25-e%.25,t%.25,.25-t%.25);return Math.min(1,n/.009)*.8+zn(e*16,t*16,16)*.025}return i==="asphalt"?.5+.16*(zn(e*128,t*128,128)-.5)+.12*(zn(e*64,t*64,64)-.5):i==="bark"?.5+.15*Math.sin(e*2*Math.PI*18+zn(e*8,t*8,8)*2)+.12*zn(e*64,t*8,8):i==="wood"?.5+.12*Math.sin(t*2*Math.PI*18+zn(e*8,t*8,8)*1.7)+.04*zn(e*32,t*32,32):i==="metal"?.5+.045*zn(e*64,t*64,64)+.026*Math.sin(t*2*Math.PI*64):i==="plastic"?.5+.025*zn(e*32,t*32,32):i==="fabric"?.5+.08*Math.sin(e*2*Math.PI*48)*Math.sin(t*2*Math.PI*48)+.05*zn(e*16,t*16,16):.5+.2*(zn(e*8,t*8,8)-.5)+.13*(zn(e*32,t*32,32)-.5)+.06*(zn(e*128,t*128,128)-.5)}function jl(i,e,t){const n=new Ys(i,e,e);return n.wrapS=n.wrapT=Pn,n.repeat.set(t,t),n.magFilter=On,n.minFilter=Ei,n.generateMipmaps=!0,n.needsUpdate=!0,n}function jf(i){if(Yl.has(i))return Yl.get(i);const e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(e*e*4),r=new Uint8Array(e*e*4);for(let c=0;c<e;c++)for(let l=0;l<e;l++)t[c*e+l]=ev(i,l/e,c/e);const a=(c,l)=>t[(l+e)%e*e+(c+e)%e];for(let c=0;c<e;c++)for(let l=0;l<e;l++){const u=(c*e+l)*4,f=(a(l+1,c)-a(l-1,c))*2,d=(a(l,c+1)-a(l,c-1))*2,m=Math.hypot(f,d,1);n.set([Math.round(127.5*(1-f/m)),Math.round(127.5*(1-d/m)),Math.round(127.5*(1+1/m)),255],u);const g=Math.round(Tr.clamp((i==="tile"?.62:i==="wood"?.66:i==="metal"?.4:i==="plastic"?.52:i==="fabric"?.9:i==="asphalt"?.78:.85)+(a(l,c)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([g,g,g,255],u);const x=Math.round(255*(.76+.24*Tr.clamp(a(l,c),0,1)));r.set([x,x,x,255],u)}const o=i==="tile"?5:i==="fabric"?1:3,h={normal:jl(n,e,o),rough:jl(s,e,o),ao:jl(r,e,o)};return Yl.set(i,h),h}function tv(i){var t,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(t=i.userData)!=null&&t.senatiAuthored)return null;if(["fabric","wood","metal","plastic","concrete","tile","asphalt","bark"].includes((n=i.userData)==null?void 0:n.senatiSurface))return i.userData.senatiSurface;if(i.metalness>=.45&&!i.map)return"metal";if(!i.map&&/madera|wood/i.test(i.name))return"wood";if(!i.map&&/pl[aá]stico|plastic/i.test(i.name))return"plastic";const e=i.map;return e?((s=e.image)==null?void 0:s.width)===128&&e.image.height===128&&e.repeat.x===3&&e.repeat.y===3&&i.roughness>=.85?"concrete":((r=e.image)==null?void 0:r.width)===256&&e.image.height===256&&e.repeat.x===5&&e.repeat.y===5?"tile":null:null}function nv(i,e,t,n){const s=t?jf(e):null,r=s&&!n.normalMap?s.normal:n.normalMap,a=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===a||(i.normalMap=r,i.roughnessMap=a,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(e==="concrete"?.28:e==="tile"?.18:e==="metal"?.08:e==="plastic"?.07:e==="wood"?.16:.2),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const Vs=new Map,Zl=new Map;function iv(i,e=3,t=3){const n=i+":"+e+":"+t;if(Zl.has(n))return Zl.get(n);const s=jf(i),r=o=>{const h=o.clone();return h.repeat.set(e,t),h.needsUpdate=!0,h},a={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return Zl.set(n,a),a}function sv(i,e,t=3,n=3){const s=iv(e,t,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.75,i.normalScale.setScalar(e==="asphalt"?.45:e==="concrete"?.23:e==="bark"?.3:.18),i.roughness=1,i.metalness=0,i.userData.senatiSurface=e,i.userData.senatiAuthored=!0,i}function rv(i="#0047BA"){return new Gn({color:i,metalness:.35,roughness:.32,clearcoat:.4,clearcoatRoughness:.22})}function av(){if(Vs.has("office"))return Vs.get("office");const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#111820",e.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)e.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",e.fillRect(s*32+4,n*42+4,24,13),e.fillStyle="#202831",e.fillRect(s*32+6,n*42+21,20,17);const t=new Mn(i);return t.colorSpace=Xt,t.wrapS=t.wrapT=Pn,Vs.set("office",t),t}function ov({color:i="#1e2d38",opacity:e=1,office:t=!0}={}){return new Gn({color:i,roughness:.2,metalness:.05,ior:1.46,reflectivity:.55,clearcoat:.48,clearcoatRoughness:.16,envMapIntensity:1.05,transparent:e<1,opacity:e,depthWrite:e===1,side:e<1?Zt:fi,emissive:t?13030627:0,emissiveMap:t?av():null,emissiveIntensity:t?.12:0})}function lv(i){const e="paint:"+i;return Vs.has(e)||Vs.set(e,new Gn({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),Vs.get(e)}const Eh=new WeakMap,Jl=new WeakMap;function cv(i){var n;if(Jl.has(i))return Jl.get(i);let e=i,t=!1;for(;e;){if((n=e.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){t=!0;break}e=e.parent}return Jl.set(i,t),t}function uv(i,e){var c,l,u,f,d;if(!(e!=null&&e.isMeshStandardMaterial)&&!(e!=null&&e.isMeshBasicMaterial)||(c=e.userData)!=null&&c.senatiV20RenderMaterial||(l=e.userData)!=null&&l.senatiAuthored||e.transparent&&e.opacity<=.21)return null;const t=i.name||"",n=(u=e.color)==null?void 0:u.getHexString(),s=e.map;let r=i,a=!1,o=!1,h=!1;for(;r;){const m=r.name||"";a||(a=m.startsWith("Fachada larga")),o||(o=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(m)),h||(h=/^(Árbol de tronco|Palmera de tronco)/.test(m)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(t)?"letters":/^Luz de vestíbulo$/.test(t)?"lamp":/^Texto posterior completo$/.test(t)?"sign":/Mampara posterior| · ventana \d+$/.test(t)||a&&["2d434d","455860","5b727b","27333a"].includes(n)||e.isMeshPhysicalMaterial&&e.transparent&&e.opacity>.21&&!s?"glass":e.isMeshStandardMaterial&&((f=s==null?void 0:s.image)==null?void 0:f.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&e.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(t)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(t)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(t)?"tile":"concrete":((d=s==null?void 0:s.image)==null?void 0:d.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&e.roughness>=.8?"tile":h&&n==="75634d"?"bark":h&&["34633d","487a44","78a349","648c40"].includes(n)?"foliage":!s&&["253d42","2d434d","455860","5b727b","27333a"].includes(n)?"glass":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(t)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":o&&!s&&e.metalness===.25&&e.roughness===.4?"paint":null}function hv(i,e){var s;let t=Eh.get(i);if(t||(t=new Map,Eh.set(i,t)),t.has(e))return t.get(e);let n;if(["concrete","tile","asphalt","bark"].includes(e)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(sv(n,e,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),e==="concrete"&&(n.normalScale.setScalar(.16),n.aoMapIntensity=.38),e==="tile"&&(n.normalScale.setScalar(.18),n.aoMapIntensity=.42),i.map&&i.map.rotation)for(const a of["normalMap","roughnessMap","aoMap"]){const o=n[a].clone();o.rotation=i.map.rotation,o.center.copy(i.map.center),o.offset.copy(i.map.offset),o.needsUpdate=!0,n[a]=o}}else e==="glass"?(n=ov({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity,n.roughness=.23,n.envMapIntensity=1.12,n.clearcoat=.4,n.clearcoatRoughness=.18):e==="panel"?n=rv(i.color.clone()):e==="paint"?n=lv(i.color.getHexString().replace(/^/,"#")).clone():e==="foliage"?(n=i.clone(),n.roughness=.82,n.metalness=0,n.emissive.copy(i.color),n.emissiveIntensity=.075):e==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(e==="letters"||e==="lamp"||e==="sign")&&(n=new Qt({color:i.color.clone(),map:i.map||null,roughness:e==="letters"?.25:.55,metalness:0,emissive:e==="lamp"?16768936:14412542,emissiveIntensity:e==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},t.set(e,n),n):i}function fv(i){if(!i.isMesh||Array.isArray(i.material)||!cv(i))return;const e=i.material,t=uv(i,e);t&&(i.material=hv(e,t))}const Zf="senati3d.calidad-grafica",Jf="senati3d.resolucion-adaptativa",$l=new WeakMap,rl="senati3d.visual-fase1";function fc(){try{return eu(JSON.parse(tu(rl,"{}")))}catch{return{}}}function bh(i){return{...Dn(i).features}}function Th(i,e,t){const n=Dn(i);return n.overrides=eu({...n.overrides,[e]:t}),n.features=Br(n.key,n.overrides),Vr(rl,JSON.stringify(n.overrides)),n.context&&nu(n.context,n.key,{persist:!1}),{...n.features}}function dv(i){const e=Dn(i);return e.overrides={},Vr(rl,"{}"),e.context&&nu(e.context,e.key,{persist:!1}),{...e.features}}function Cv(i,e=null){Dn(i).photo=e?Cx(e):null}function Pv(i,e){Dn(i).interior=e}function pv({mobile:i=!1}={}){return i?"equilibrado":"alto"}function tu(i,e){try{return localStorage.getItem(i)??e}catch{return e}}function Vr(i,e){try{localStorage.setItem(i,e)}catch{}}function $f(){var i;return Qc(tu(Zf,pv({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function Kf(){return tu(Jf,"true")==="true"}function Qf(){return fc().ao??Br($f()).ao}function mv(i,e){const t=Dn(i);t.overrides={...t.overrides,ao:!!e,...e?{post:!0}:{}},t.features=Br(t.key,t.overrides),t.postFailed=!1,Vr(rl,JSON.stringify(t.overrides))}function Dn(i){return $l.has(i)||$l.set(i,{key:"alto",adaptive:1,auto:Kf(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,overrides:fc(),features:Br("alto",fc()),contact:Qf(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),$l.get(i)}function Fo(i,e){const t=i.getSize(new Ne),n=wx(Ri[e.key],window.devicePixelRatio||1,t.x,t.y,e.auto?e.adaptive:1)*e.features.resolution,s=Math.max(.55,n);Math.abs(s-i.getPixelRatio())>.015&&i.setPixelRatio(s),e.lastDpr=s}function gv(i,e,t){const n=e.preview?"preview":"campus";if(e.environments??(e.environments={}),!e.environments[n])try{e.environments[n]=Ox(i,e.preview)}catch(s){console.warn("IBL no disponible",s)}e.environment=e.environments[n]??null}function xv(i,e,t){const n=Ri[e.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,a=new Set;t.traverseVisible(o=>{var h;if(!(!o.isMesh||!o.material)){fv(o);for(const c of Array.isArray(o.material)?o.material:[o.material]){if(!c||r.has(c))continue;r.add(c);const l=tv(c);let u=e.materialState.get(c);if((h=c.userData)!=null&&h.senatiAuthored){u||(u={authored:!0,normalMap:c.normalMap,roughnessMap:c.roughnessMap,aoMap:c.aoMap,roughness:c.roughness},e.materialState.set(c,u));const f=n.bump?u.normalMap:null,d=n.bump?u.roughnessMap:null,m=n.bump?u.aoMap:null;(c.normalMap!==f||c.roughnessMap!==d||c.aoMap!==m)&&(c.normalMap=f,c.roughnessMap=d,c.aoMap=m,c.roughness=n.bump?u.roughness:.85,c.needsUpdate=!0)}l&&!u&&(u={kind:l,normalMap:c.normalMap,roughnessMap:c.roughnessMap,normalScale:c.normalScale.clone(),roughness:c.roughness},e.materialState.set(c,u)),u&&!u.authored&&nv(c,u.kind,n.bump,u);for(const f of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const d=c[f];if(!d||d.isRenderTargetTexture||a.has(d))continue;a.add(d);const m=Math.min(s,n.anisotropy);d.anisotropy!==m&&(d.anisotropy=m,d.needsUpdate=!0)}}}})}function Dv(i,e="day"){const{renderer:t,scene:n}=i,s=Dn(t),r=Object.hasOwn(No,e)?e:"day";s.climate=r,s.autoClimate=e==="auto",s.climateContext=i,s.cycleStart=performance.now(),s.lastClimate=-1/0,qf(n,s,r,s.preview),s.environmentBase=Ri[s.key].environment;const a=hc(r);s.currentClimate&&!s.preview&&!s.autoClimate?s.climateTransition={from:s.currentClimate,to:a,start:performance.now()}:(s.climateTransition=null,zo(i,s,a)),t.shadowMap.needsUpdate=!0}function nu(i,e,{persist:t=!0}={}){var l,u,f;const{renderer:n,sun:s,scene:r,shadowRadius:a=54}=i,o=Qc(e),h=Ri[o],c=Dn(n);if(c.context=i,c.key=o,c.adaptive=1,c.lastScan=-1/0,c.preview=a<10,c.features=Br(o,c.overrides),c.postFailed=!1,n.outputColorSpace=Xt,n.toneMapping=Vo,n.toneMappingExposure=h.exposure,n.shadowMap.enabled=c.features.shadows,n.shadowMap.type=pc,n.shadowMap.autoUpdate=!1,s){s.castShadow=c.features.shadows;const d=n.capabilities.maxTextureSize||4096,m=Math.max(512,Math.min(h.shadow,d));(s.shadow.mapSize.x!==m||s.shadow.mapSize.y!==m)&&((l=s.shadow.map)==null||l.dispose(),s.shadow.map=null,s.shadow.mapSize.set(m,m)),Bx(s,c.preview,a),s.shadow.needsUpdate=!0}c.features.reflections&&gv(n,c),r.environment=c.features.reflections?((u=c.environment)==null?void 0:u.texture)??null:null,qf(r,c,c.climate,c.preview),c.environmentBase=h.environment,r.environmentIntensity=h.environment*(((f=c.currentClimate)==null?void 0:f.environment)??No[c.climate].environment),Fo(n,c),n.shadowMap.needsUpdate=!0,t&&Vr(Zf,o);for(const d of c.controlSync||[])d();return o}function vv(i,e){const t=Dn(i);t.auto=!!e,t.adaptive=1,Vr(Jf,String(t.auto)),Fo(i,t)}function Iv(i,e,t){const n=Dn(i);n.weatherOutside=t,n.weatherScene=e}function Lv(i,e,t){var m,g,x,p,S,E,y;const n=Dn(i),s=performance.now(),r=Ri[n.key],a=Math.min(.05,Math.max(0,(s-(n.lastWeatherFrame??s))/1e3));if(n.lastWeatherFrame=s,(m=n.sky)!=null&&m.visible&&n.sky.material.uniforms.time&&(n.sky.material.uniforms.time.value=s/1e3),n.climateContext){const U=!n.preview&&((g=n.interior)==null?void 0:g.call(n))===!0?1:0;if(n.interiorBlend=(n.interiorBlend||0)+(U-(n.interiorBlend||0))*Math.min(1,a*3),s-n.lastClimate>=80){if(n.autoClimate&&!n.preview)Dx(n.climateContext,n,(s-n.cycleStart)/1e3);else if(n.climateTransition){const C=Math.min(1,(s-n.climateTransition.start)/1400);zo(n.climateContext,n,Xf(n.climateTransition.from,n.climateTransition.to,C*C*(3-2*C))),C===1&&(n.climateTransition=null)}else n.interior&&n.currentClimate&&Math.abs((n.lastInteriorBlend??-1)-n.interiorBlend)>.005&&(zo(n.climateContext,n,n.currentClimate),n.lastInteriorBlend=n.interiorBlend);n.lastClimate=s}}const o=n.climate==="rain"&&!n.autoClimate&&!n.preview&&n.weatherScene===e&&((x=n.weatherOutside)==null?void 0:x.call(n))&&n.features.particles>0&&!((p=n.photo)!=null&&p.hideParticles);o&&!n.rain&&(n.rain=Ix(),e.add(n.rain.mesh)),n.rain&&(n.rain.mesh.visible=!!o,o&&n.rain.update(a,t.position,n.features.particles));const h=!o&&!n.preview&&n.weatherScene===e&&((S=n.weatherOutside)==null?void 0:S.call(n))&&n.features.particles>0&&!((E=n.photo)!=null&&E.hideParticles);if(h&&!n.motes&&(n.motes=Lx(),e.add(n.motes.mesh)),n.motes&&(n.motes.mesh.visible=!!h,h&&n.motes.update(s,t.position,Math.ceil(n.features.particles/5))),n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=Ax(n.adaptive,n.fps),Fo(i,n)),n.stats)){const U=i.getDrawingBufferSize(new Ne);n.stats.textContent=n.fps+" FPS · "+U.x+" × "+U.y+" px · escala "+Math.round(n.adaptive*100)+"%"}s-n.lastScan>=3500&&(xv(i,n,e),Fo(i,n),n.lastScan=s);const c=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%c===0&&(i.shadowMap.needsUpdate=!0);const l=n.features.post&&(n.features.ao||n.features.bloom)&&!n.postFailed&&!n.preview&&n.adaptive>=.79&&t.isPerspectiveCamera,u=i.toneMappingExposure,f=t.fov;n.photo&&(i.toneMappingExposure=n.photo.exposure,t.isPerspectiveCamera&&(t.fov=n.photo.fov,t.updateProjectionMatrix()));let d=!1;try{if(l)try{n.post||(n.post=new Qx(i,e,t)),n.post.render(i,e,t,{ao:n.features.ao,bloom:n.features.bloom,msaa:r.msaa,aoScale:n.key==="ultra"?.7:.5}),d=n.features.ao}catch(U){n.postFailed=!0,(y=n.post)==null||y.dispose(),n.post=null,console.warn("Oclusión desactivada:",U),i.setRenderTarget(null),i.render(e,t)}else i.render(e,t)}finally{n.photo&&(i.toneMappingExposure=u,t.isPerspectiveCamera&&(t.fov=f,t.updateProjectionMatrix()))}return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:d,quality:n.key,features:{...n.features},calls:i.info.render.calls,triangles:i.info.render.triangles}}function Uv({container:i,renderer:e,sun:t,scene:n,shadowRadius:s=54,onChange:r}){const a={renderer:e,sun:t,scene:n,shadowRadius:s};let o=$f();const h=document.createElement("label");h.className="graphics-quality-control",h.htmlFor="senati-graphics-quality";const c=document.createElement("span");c.className="graphics-quality-title",c.textContent="Calidad visual · FASE 1";const l=document.createElement("select");l.id="senati-graphics-quality",l.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[S,E]of Object.entries(Ri)){const y=document.createElement("option");y.value=S,y.textContent=E.label,l.append(y)}const u=document.createElement("small");u.className="graphics-quality-caption",u.textContent="Iluminación estilizada, PBR, reflejos y calidad configurable en vivo.";const f=document.createElement("label");f.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const d=document.createElement("input");d.type="checkbox",d.checked=Kf(),f.append(d,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const m=document.createElement("label");m.style.cssText=f.style.cssText;const g=document.createElement("input");g.type="checkbox",g.checked=Qf(),g.id="senati-contact-visual",m.append(g,document.createTextNode("Oclusión ambiental · GTAO"));const x=document.createElement("small");x.className="graphics-quality-caption",x.textContent="Midiendo FPS · objetivo 60",Dn(e).stats=x,h.append(c,l,u,x),i&&(i.append(h,f,m),Mv(i,e,{excludeAO:!0})),g.addEventListener("change",()=>mv(e,g.checked));const p=S=>(o=nu(a,S),l.value=o,g.checked=Dn(e).features.ao,r&&r(o),o);return l.addEventListener("change",()=>p(l.value)),d.addEventListener("change",()=>vv(e,d.checked)),p(o),{select:l,apply:p,get value(){return o}}}let La=null;function _v(){if(typeof document>"u")return null;if(La)return La;const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");if(!e)return null;e.fillStyle="#e8edf3",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)e.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",e.fillRect(s+2,n+2,60,60),e.fillStyle="rgba(255,255,255,0.17)",e.fillRect(s+3,n+3,58,2);e.strokeStyle="rgba(74,97,123,.19)",e.lineWidth=2;for(let n=0;n<=256;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();const t=new Mn(i);return t.colorSpace=Xt,t.wrapS=t.wrapT=Pn,t.repeat.set(5,5),t.anisotropy=8,La=t,La}function Mv(i,e,{excludeAO:t=!1}={}){var h;const n=document.createElement("details");n.className="graphics-quality-control";const s=document.createElement("summary");s.textContent="Ajustes gráficos avanzados",n.append(s);const r=[];for(const[c,l]of[["shadows","Sombras dinámicas"],["reflections","Reflejos ambientales"],["particles","Partículas y lluvia"],["post","Posprocesamiento"],["ao","Oclusión ambiental"],["bloom","Brillo suave"]]){if(c==="ao"&&t)continue;const u=document.createElement("label"),f=document.createElement("input");u.style.cssText="display:flex;gap:7px;align-items:center;font-size:11px",f.type="checkbox",f.onchange=()=>Th(e,c,f.checked),u.append(f,document.createTextNode(l)),n.append(u),r.push(()=>{f.checked=!!bh(e)[c]})}for(const[c,l,u,f,d]of[["resolution","Escala manual",.65,1,.05],["cycle","Duración ciclo (s)",60,1800,60]]){const m=document.createElement("label"),g=document.createElement("input"),x=document.createElement("small");m.textContent=l,g.type="range",g.min=u,g.max=f,g.step=d,g.oninput=()=>{x.textContent=g.value},g.onchange=()=>Th(e,c,Number(g.value)),m.append(g,x),n.append(m),r.push(()=>{g.value=bh(e)[c],x.textContent=g.value})}const a=document.createElement("button");a.type="button",a.textContent="Restaurar valores del perfil",a.onclick=()=>{dv(e),o()},n.append(a);const o=()=>r.forEach(c=>c());return((h=Dn(e)).controlSync??(h.controlSync=[])).push(o),n.addEventListener("toggle",o),n.addEventListener("focusin",o),i.append(n),o(),n}const zt=(i,e=.77,t=0)=>new Qt({color:i,roughness:e,metalness:t});function lt(i,e,t,n,s,r,a,o,h=!0){const c=new Ge(new ri(Math.max(.005,e),Math.max(.005,t),Math.max(.005,n)),o);return c.position.set(s,r,a),c.castShadow=h,c.receiveShadow=!0,i.add(c),c}function ui(i,e,t,n,s){const r=new X(...e),a=new X(...t),o=a.clone().sub(r),h=new Ge(new nn(n*.87,n,o.length(),10),s);return h.position.copy(r).add(a).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new X(0,1,0),o.normalize()),h.castShadow=!0,i.add(h),h}function $i(i,e,t,n,s,r){const a=new Bi;s.forEach(([c,l],u)=>u?a.lineTo(-c,l):a.moveTo(-c,l)),a.closePath();const o=new bi(a,{depth:n-t,bevelEnabled:!1});o.rotateY(Math.PI/2),o.translate(t,0,0);const h=new Ge(o,r);return h.name=e,h.castShadow=h.receiveShadow=!0,i.add(h),h}function Oo(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,a],o)=>o?i.lineTo(r,a):i.moveTo(r,a)),i.closePath(),i.fill(),i.restore()}function wh(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#f0efec",e.fillRect(0,0,128,128);let t=812;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let r=0;r<2100;r++)e.fillStyle=r%3===0?"#ffffff60":"#60564c23",e.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new Mn(i);return s.colorSpace=Xt,s.wrapS=s.wrapT=Pn,s.repeat.set(3,3),s}function Ua(i,{width:e,height:t,x:n,y:s,z:r,rotation:a=0,color:o,lines:h=[]}){const c=document.createElement("canvas");c.width=1600,c.height=Math.min(1600,Math.max(140,Math.round(1600*t/e)));const l=c.getContext("2d"),u=c.width,f=c.height;if(o&&(l.fillStyle=o,l.fillRect(0,0,u,f)),l.textBaseline="middle",h.length){const x=f*.135;Oo(l,u*.14,f*.16,x),l.fillStyle="white",l.font=`800 ${x}px Arial`,l.textAlign="left",l.fillText("SENATI",u*.23,f*.16,u*.68),l.font=`600 ${f*.087}px Arial`,h.forEach((p,S)=>l.fillText(p,u*.095,f*(.35+.109*S),u*.83))}else Oo(l,u*.25,f*.5,f*.7),l.fillStyle="white",l.font=`900 ${f*.92}px Arial`,l.textAlign="center",l.fillText("SENATI",u*.56,f*.51,u*.61);const d=new Mn(c);d.colorSpace=Xt;const m=new pn({map:d,transparent:!o,depthWrite:!!o}),g=new Ge(new sn(e,t),m);return g.position.set(n,s,r),g.rotation.y=a,i.add(g),g}function Sv({shell:i,envelope:e,structure:t,roof:n,width:s,depth:r,levelHeight:a,levels:o,front:h,back:c,walkBounds:l,facadeColor:u,signColor:f}){const d=pe=>pe*s/56,m=pe=>pe*r/38,g=a*o,x=s*(27.8/34),p=d(1.15),S=p-x/2,E=p+x/2,y=zt(u,.91),U=zt(new pt(u).lerp(new pt("#d5d0c7"),.3),.87);y.map=U.map=wh();const C=zt("#242c2e",.94),B=zt("#a8aba9",.56,.25),I=zt("#d4d9da",.4,.38),b=zt("#e5e7e7",.74),w=zt(f,.65),H=zt(new pt(f).multiplyScalar(.64),.7),Q=["#2d434d","#455860","#5b727b","#27333a"].map(pe=>zt(pe,.29,.13)),ne=new Gn({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:Zt}),le=new Qt({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),ue=[],me=m(6.2),Ie=me/o,oe=.6,Se=(pe,Ce)=>(pe>0?h:c)+pe*(m(.14)+me*(1-Ce/g)),Le=(pe,Ce)=>Se(pe,Ce*a)-pe*Ie*.4,Fe=(pe,Ce)=>Le(pe,Ce)+pe*.45,Me=pe=>E-pe*oe;lt(e,x,.48,r-2.4,p,-.18,0,U);for(const pe of[1,-1]){const Ce=new At;Ce.name=pe>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add(Ce);const qe=15;for(let ot=0;ot<o;ot++){const M=ot*a,F=Le(pe,ot),J=Me(ot),j=J-S,V=(S+J)/2,O=j/qe,$=M+a*.52,se=a*.42;lt(Ce,j,a,.5,V,M+a/2,F-pe*.25,C),lt(Ce,j,a*.3,.34,V,M+a*.15,F+pe*.13,U),lt(Ce,j,a*.26,.62,V,M+a*.87,F+pe*.14,y);for(let re=0;re<qe;re++){const be=S+O*(re+.5),we=Q[(ot*3+re*7+(pe>0?0:2))%Q.length];lt(Ce,O-.085,se,.05,be,$,F+pe*.03,we,!1),lt(Ce,.045,se,.11,be+O/2-.025,$,F+pe*.07,B,!1),lt(Ce,O-.04,.055,.11,be,$+se*.26,F+pe*.07,B,!1),(re+ot)%3===0&&lt(Ce,.038,se*.74,.085,be,$-se*.11,F+pe*.065,B,!1);for(const De of[.33,.66])lt(Ce,.03,se,.05,be-O/2+O*De,$,F+pe*.06,C,!1)}for(const re of[$-se/2,$+se/2])lt(Ce,j,.075,.2,V,re,F+pe*.06,B,!1);for(let re=0;re<=5;re++){const be=S+j*re/5,we=F+pe*.27,De=F+pe*.3;$i(t,"Contrafuerte escalonado",be-d(.38),be+d(.38),[[we-.48,M],[we+.48,M],[De+.25,M+a*.74],[De-.25,M+a*.74]],y)}for(const[re,be]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(be!==ot)continue;const we=S+O*(re+.5),De=M+a*.3+.25;lt(Ce,.88,.49,.36,we,De,F+pe*.11,b);const ke=new Ge(new nn(.17,.17,.024,14),C);ke.rotation.x=Math.PI/2,ke.position.set(we-.13,De,F+pe*.3),Ce.add(ke);for(let ut=0;ut<4;ut++)lt(Ce,.19,.018,.026,we+.22,De-.12+.08*ut,F+pe*.3,B,!1)}}const je=Le(pe,o-1)+pe*.1,Xe=Me(o-1),We=(Xe-S)*.97,ht=(S+Xe)/2,St=Math.min(5.6,a*1.45),Ct=g+St/2+.17;lt(i,We,St,.28,ht,Ct,je,w),Ua(i,{width:We-.16,height:St-.14,x:ht,y:Ct,z:je+pe*.151,rotation:pe>0?0:Math.PI,color:f});for(let ot=0;ot<10;ot++){const M=ht+(ot/9-.5)*We*.94;lt(i,.09,.27,.13,M,g+.14,je,C),ui(i,[M,g+.08,je-pe*1.2],[M,Ct+.18,je-pe*.15],.028,C)}const et=zt("#7d848a",.62,.3);for(const ot of[ht-We/2+.08,ht+We/2-.08]){const M=je-pe*m(3.6),F=je-pe*.16;$i(i,"Armazón lateral del letrero",ot-.05,ot+.05,[[M,g+.2],[F,g+.2],[F,Ct+St/2]],et);for(const J of[.33,.66])ui(i,[ot,g+.2,M+(F-M)*J],[ot,g+.2+(St+.1)*J,M+(F-M)*J],.055,C)}const ft=Fe(pe,0)+pe*.3;ue.push({x0:S,x1:E,z0:Math.min(pe>0?h:c,ft),z1:Math.max(pe>0?h:c,ft)})}const Pe=l.left,nt=Math.min(Pe-d(4),S-d(.12)),Ye=m(-3.25),he=m(10.6),de=he-Ye,Oe=(Ye+he)/2,ye=m(-.75),Be=Math.min(1.32,de*.113),ct=Math.min(3.2,a*.67),yt=a*1.29,W=yt-.29,Ae=Be*2+Math.min(.85,de*.067),ve=ye-Ae/2,_e=ye+Ae/2,Ee=Se(-1,0),Te=Se(1,0),Ue=zt(new pt(u).multiplyScalar(.79),.94);Ue.map=y.map,Ue.color.set(u).multiplyScalar(.92);const ze=zt(new pt(f).multiplyScalar(.58),.72),vt=[[Ee,0],[Ye,0],[Ye,g+.21],[Math.min(Ye-m(2),Se(-1,g)-m(.16)),g+.21]],gt=[[he,0],[Te,0],[Math.max(he+m(1.8),Se(1,g-a*.82)+m(.16)),g-a*.82],[he,g-a*.82]];$i(e,"Muro lateral de concreto junto a la entrada",nt,Pe+.1,vt,Ue),$i(e,"Volumen inclinado a la derecha de la entrada",nt,Pe+.1,gt,Ue),ue.push({x0:nt,x1:Pe,z0:Ee,z1:Ye},{x0:nt,x1:Pe,z0:he,z1:Te});const P=new At;P.name="Entrada principal · plaza lateral",P.position.set(Pe,0,ye),P.rotation.y=-Math.PI/2,i.add(P);const T=new At;T.name="Puerta principal de vidrio de dos hojas",P.add(T);const ie=[];for(const pe of[-1,1]){const Ce=new At;Ce.name=pe<0?"Hoja izquierda":"Hoja derecha",Ce.position.x=pe*Be,T.add(Ce),ie.push(Ce);const qe=-pe*(Be-.027)/2,je=Be-.035;lt(Ce,je-.075,ct-.11,.043,qe,ct/2,0,ne,!1);for(const We of[-1,1])lt(Ce,.047,ct,.071,qe+We*je/2,ct/2,0,I,!1);for(const We of[.035,ct-.025])lt(Ce,je,.054,.071,qe,We,0,I,!1);lt(Ce,je-.087,.29,.015,qe,1.08,.027,le,!1);const Xe=-pe*(Be-.16);ui(Ce,[Xe,.93,.075],[Xe,1.3,.075],.018,I);for(const We of[.96,1.27])lt(Ce,.028,.025,.063,Xe,We,.05,I,!1)}function L(){ie[0].rotation.y=-Math.PI*.49,ie[1].rotation.y=Math.PI*.49}L();const ae=Ae/2-Be;for(const pe of[-1,1])lt(T,ae-.035,ct,.049,pe*(Be+ae/2),ct/2,0,ne,!1),lt(T,.063,W,.094,pe*Ae/2,W/2,0,I,!1),lt(T,.061,ct,.097,pe*(Be+.04),ct/2,0,I,!1);const ee=W-ct;lt(T,Ae,ee,.06,0,ct+ee/2,0,ne,!1);for(let pe=1;pe<4;pe++)lt(T,.052,ee,.1,-Ae/2+Ae*pe/4,ct+ee/2,.01,I,!1);for(let pe=0;pe<=3;pe++)lt(T,Ae,.055,.1,0,ct+ee*pe/3,.01,I,!1);const Re=Math.min(.53,ee*.29);lt(T,2*Be,Re,.075,0,ct+Re/2+.09,.058,H);{const pe=2*Be-.045,Ce=Re-.03,qe=Ua(T,{width:pe,height:Ce,x:0,y:ct+Re/2+.09,z:.099,color:f}),je=qe.material.map.image,Xe=je.getContext("2d"),We=je.width,ht=We*Ce/pe;Xe.save(),Xe.scale(1,je.height/ht),Xe.fillStyle=f,Xe.fillRect(0,0,We,ht),Oo(Xe,We*.17,ht*.5,ht*.68),Xe.fillStyle="#fff",Xe.textAlign="left",Xe.textBaseline="middle",Xe.font=`800 ${ht*.62}px Arial`,Xe.fillText("SENATI",We*.34,ht*.53,We*.58),Xe.restore(),qe.material.map.needsUpdate=!0}const fe=_e+.045,A=he-fe,D=fe+A*.5,R=Math.min(1.05,A*.085),N=yt-.22,Z=N*.6,te=new At;te.name="Muro azul y directorio de escuelas",i.add(te);const q=Pe-Math.min(d(2.3),Pe-nt-1),v=Pe+.1-q,_=q+v/2;lt(te,v,N,D-R/2-fe,_,N/2,(fe+D-R/2)/2,ze),lt(te,v,N,he-D-R/2,_,N/2,(he+D+R/2)/2,ze),lt(te,v,Z,R,_,Z/2,D,ze),lt(te,.09,N-Z,R,q+.55,(Z+N)/2,D,C),ue.push({x0:q,x1:Pe,z0:fe,z1:he}),lt(te,.28,N,ve-Ye,Pe-.04,N/2,(ve+Ye)/2,y);const z=(D-R/2-fe)*.91;Ua(te,{width:z,height:N*.69,x:q-.014,y:N*.6,z:fe+z*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const k=Pe-nt,Y=new At;Y.name="Vuelos, barandas y paños azules del lateral",e.add(Y);const G=[yt,a*1.72,a*3.52];for(const pe of G){if(pe>=g-.55||pe===yt)continue;if(pe>a*2.5){const We=k-.9;lt(Y,We,.3,de,Pe+.1-We/2,pe,Oe,Ue),lt(Y,We,.055,de,Pe+.1-We/2,pe-.18,Oe,ze);continue}const Ce=yt-.22,qe=pe-.2,je=nt+.3;lt(Y,Pe+.1-je,qe-Ce,de,(Pe+.1+je)/2,(qe+Ce)/2,Oe,y),lt(Y,Pe+.1-je,.07,de,(Pe+.1+je)/2,Ce-.03,Oe,b);const Xe=je+.08;for(const We of[qe+.32,qe+.55])ui(Y,[Xe,We,Ye+.12],[Xe,We,he-.12],.024,I);for(let We=0;We<=16;We++){const ht=Ye+.12+(de-.24)*We/16;ui(Y,[Xe,qe,ht],[Xe,qe+.58,ht],.027,I)}}const K=a*1.72-.2,xe=Math.min(g-.55,a*3.52-.33);if(xe>K){const pe=xe-K,Ce=(xe+K)/2,qe=D-R/2-fe,je=he-(D+R/2);lt(Y,.3,pe,qe,Pe-.22,Ce,fe+qe/2,ze),lt(Y,.3,pe,je,Pe-.22,Ce,he-je/2,ze),lt(Y,.09,pe,R,Pe+.03,Ce,D,C);const Xe=fe-Ye,We=zt(new pt(u).multiplyScalar(.4),.95);lt(Y,.12,pe,Xe,Pe+.05,Ce,Ye+Xe/2,We);const ht=Math.min(1.3,k-.4),St=4,Ct=M=>Ye+Xe*M/St,et=M=>K+pe*M/St,ft=[[Ye,K],[fe,K]];for(let M=St-1;M>=0;M--)ft.push([Ct(M+1),et(M+1)],[Ct(M),et(M+1)]);$i(Y,"Escalera de concreto pegada a la pared sobre la puerta",Pe+.1-ht,Pe+.1,ft,zt(new pt(u).multiplyScalar(.5),.95));const ot=zt(new pt(u).lerp(new pt("#e4e0d8"),.35),.97);ot.map=y.map;for(let M=1;M<=St;M++){const F=(Ct(M)+Ct(M-1))/2,J=Xe/St;lt(Y,ht+.22,.1,J+.08,Pe+.1-(ht+.22)/2,et(M)+.05,F,ot,!1),lt(Y,.1,.26,J,Pe+.1-ht-.12,et(M)-.1,F,zt(new pt(u).multiplyScalar(.62),.95),!1),lt(Y,.05,pe/St-.3,J-.04,Pe+.1-ht-.1,et(M)-.28-(pe/St-.3)/2,F,b,!1)}}lt(Y,.24,g-xe,de,Pe+.06,(g+xe)/2,Oe,y);for(const pe of[a*3.98,a*4.62]){if(pe>=g-.65)continue;const Ce=12,qe=de/Ce,je=a*.3;for(let Xe=0;Xe<Ce;Xe++){const We=Ye+(Xe+.5)*qe;lt(Y,.085,je,qe-.05,Pe-.25,pe,We,Q[Xe%Q.length],!1),lt(Y,.12,je,.055,Pe-.29,pe,We+qe/2,b,!1)}for(const Xe of[-1,1])lt(Y,.14,.08,de,Pe-.3,pe+Xe*je/2,Oe,b,!1)}ce();function ce(){const pe=new At;pe.name="Fachada SENATI · volúmenes de la referencia",i.add(pe);const Ce=zt("#d9dcda",.78),qe=zt("#b4b8b6",.85),je=Pe-nt,Xe=a*1.02,We=g-Xe/2+.4,ht=je+1.35,St=Pe-ht/2+.1;lt(pe,ht,Xe,de*.97,St,We,Oe,Ce);for(let $=1;$<12;$++)lt(pe,.025,Xe-.12,.05,St-ht/2-.012,We,Oe+de*.97*($/12-.5),qe,!1);const Ct=g-a*.82;$i(pe,"Cierre superior del paño derecho",Pe+.9,Pe+1.25,[[he,Ct-.1],[Se(1,Ct),Ct-.1],[Se(1,g),g+.2],[he,g+.2]],y);const et=Math.min(m(3.5),de*.27),ft=g+a*.86,ot=Pe+.8,M=nt-1.45,F=Ue.clone();F.color.multiplyScalar(1.08),lt(pe,ot-M,ft+1.35,et,(ot+M)/2,(ft-1.35)/2,he+et/2-.12,F),ue.push({x0:M,x1:nt,z0:he-.12,z1:he+et-.12});for(let $=0;$<6;$++){const se=Ye-m(2.6)+$*(de+m(1.6))/6;ui(pe,[nt+.35,g,se],[nt+.35,g+1.55,se],.03,I),lt(pe,.22,.24,.3,nt+.28,g+1.6,se,b)}const J=Math.min(m(2.7),de*.2),j=a*1.18,V=.55,O=($,se,re,be,we,De,ke,ut)=>{const Mt=Ua(pe,{width:se,height:re,x:be,y:we,z:De,rotation:ke,color:ut}),xt=Mt.material.map.image,mt=xt.getContext("2d"),rt=xt.width,Et=rt*re/se;mt.save(),mt.scale(1,xt.height/Et),mt.fillStyle=ut,mt.fillRect(0,0,rt,Et),Oo(mt,rt*.22,Et*.075,rt*.17),mt.fillStyle="#fff",mt.textAlign="left",mt.textBaseline="middle",mt.font=`800 ${rt*.14}px Arial`,mt.fillText("SENATI",rt*.35,Et*.075,rt*.55),mt.textAlign="center",mt.font=`800 ${rt*.13}px Arial`,$.forEach(($e,dt)=>mt.fillText($e,rt*.5,Et*(.18+.095*dt),rt*.9)),mt.fillStyle="#35b8e8",mt.fillRect(rt*.08,Et*.43,rt*.84,Et*.012);for(let $e=0;$e<7;$e++)mt.fillRect(rt*.12,Et*(.5+.06*$e),rt*(.76-.07*($e%3)),Et*.009);mt.restore(),Mt.material.map.needsUpdate=!0,Mt.name="Banderola · "+$.join(" ");const st={x:Math.sin(ke),z:Math.cos(ke)},ge={x:Math.cos(ke),z:-Math.sin(ke)},Qe=lt(pe,se+.1,re+.1,.12,be-st.x*.07,we,De-st.z*.07,I);Qe.rotation.y=ke;for(const $e of[-.32,.32])for(const dt of[-.3,.3]){const tt=be+ge.x*se*dt,Tt=De+ge.z*se*dt;ui(pe,[tt-st.x*.12,we+re*$e,Tt-st.z*.12],[tt-st.x*V,we+re*$e,Tt-st.z*V],.035,I)}};O(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],J,j,nt-V,j/2+.62,Ye-J/2-m(.35),-Math.PI/2,"#0b3f9c"),O(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,je*.8),j*.9,nt+(Pe-nt)*.42,j*.45+.62,Ye+V,0,"#0a6f9e")}const it=1.35,Ve=-.012,bt=Se(-1,0)-.86,Rt=Se(1,0)+.86,Dt=(pe,Ce,qe,je,Xe,We,ht=Ve)=>{const St=lt(i,qe-Ce,it+ht,Xe-je,(Ce+qe)/2,(ht-it)/2,(je+Xe)/2,We);St.name=pe};Dt("Relleno de la base",Pe,E+.3,bt+.2,Rt-.2,y,-.4),Dt("Base del paño izquierdo",nt+.02,Pe,bt+.2,Ye,y),Dt("Base del paño derecho",nt+.02,Pe,he,Rt-.2,y);for(const[pe,Ce]of[[bt-.08,bt+.22],[Rt-.22,Rt+.08]])Dt("Muro azul de la base",nt,E+.55,pe,Ce,w,.1);Dt("Muro azul del extremo",E+.25,E+.55,bt+.22,Rt-.22,w,.1);for(let pe=0;pe<o;pe++){const Ce=Le(-1,pe)-.2,qe=Le(1,pe)+.2,je=Me(pe);lt(e,.43,a,qe-Ce,je+.115,pe*a+a/2,(Ce+qe)/2,y),lt(e,.9,a*.26,qe-Ce+.5,je+.1,pe*a+a*.87,(Ce+qe)/2,y)}const Bt=(()=>{const pe=new At;pe.name="Posterior V17 · volúmenes y portal abierto",e.add(pe);const Ce=E,qe=Je=>Ce+d(Je),je=m,Xe=g,We=a,ht=zt("#eaeae4",.78),St=zt("#f3f4f0",.66),Ct=zt("#BFA78F",.91),et=zt("#8A7B6E",.96),ft=wh();Ct.map=et.map=ft,Ct.bumpMap=et.bumpMap=ft,Ct.bumpScale=.045,et.bumpScale=.035;const ot=zt("#0047AB",.62),M=zt("#162631",.26,.23),F=zt("#17467A",.21,.2),J=new Gn({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:Zt}),j=(Je,Ht,jt,cn,un,hn,wn,An,qn=!0)=>{const li=lt(pe,jt-Ht,un-cn,wn-hn,(Ht+jt)/2,(cn+un)/2,(hn+wn)/2,An,qn);return li.name=Je,li},V=(Je,Ht,jt,cn,un,hn,wn,An)=>{const qn=j(Je,Ht,jt,cn,un,hn,wn,An);return un>1&&ue.push({x0:Ht,x1:jt,z0:hn,z1:wn}),qn},O=qe(10),$=O-4,se=$-.24,re=O-.7,be=re-1.35,we=O+3.2,De=je(-14.6);for(const Je of[1,-1]){const Ht=Je>0?je(14.65):De,jt=Se(Je,0),cn=Se(Je,Xe),un=Je>0?be-.18:$;$i(pe,Je>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",qe(-4.1),un,[[Ht,0],[jt,0],[cn,Xe+.12],[Ht,Xe+.12]],Ct),ue.push({x0:qe(-4.1),x1:un,z0:Math.min(Ht,jt),z1:Math.max(Ht,jt)})}V("Aleta azul SENATI",qe(-.2),be,0,Xe+2.85,je(12.7),je(15.05),ot);function ke({name:Je,x0:Ht,x1:jt,y0:cn,y1:un,z0:hn,z1:wn,winY0:An,winY1:qn,count:li,gap:Wi,material:In,glass:ms=M}){const di=jt-.24,ou=(wn-hn)/li;j(Je+" · fondo",Ht,di,cn,un,hn,wn,In),j(Je+" · antepecho",di,jt,cn,An,hn,wn,In),j(Je+" · dintel",di,jt,qn,un,hn,wn,In);for(let qr=0;qr<li;qr++){const ll=hn+qr*ou,lu=ll+ou,cu=ll+Wi/2,uu=lu-Wi/2;j(Je+" · machón",di,jt,An,qn,ll,cu,In),j(Je+" · ventana "+(qr+1),di+.025,di+.065,An+.035,qn-.035,cu+.035,uu-.035,ms,!1),j(Je+" · machón",di,jt,An,qn,uu,lu,In)}}const ut=je(6.9),Mt=je(12.2);for(let Je=0;Je<2;Je++)ke({name:"Bloque blanco inferior N"+(Je+1),x0:qe(.05),x1:re,y0:Je*We,y1:(Je+1)*We,z0:ut,z1:Mt,winY0:Je*We+We*.3,winY1:Je*We+We*.72,count:1,gap:(Mt-ut)*.58,material:ht});ue.push({x0:qe(.05),x1:re,z0:ut,z1:Mt});const xt=je(.65),mt=je(12.55),rt=Xe-.13,Et=Xe-We*1.85;ke({name:"Voladizo superior blanco",x0:qe(-.85),x1:we,y0:Et,y1:rt,z0:xt,z1:mt,winY0:Et+We*.47,winY1:Et+We*.88,count:7,gap:(mt-xt)/7*.48,material:ht}),j("Sofito del gran voladizo blanco",O,we-.015,Et-.1,Et-.008,xt,mt,St),j("Paño oscuro bajo voladizo blanco",qe(.1),be-.28,2*We,Et-.11,ut,Mt,M);for(const Je of[2*We+.11,2*We+.61])j("Baranda de bloque blanco",re-.1,re-.055,Je,Je+.045,ut,Mt,I,!1);for(let Je=ut+.12;Je<Mt;Je+=.9)j("Poste de baranda de bloque blanco",re-.12,re-.045,2*We,2*We+.66,Je,Je+.045,I,!1);for(let Je=1;Je<7;Je++)j("Junta de revestimiento blanco",we+.002,we+.008,Et+We*.91,rt-.08,xt+(mt-xt)*Je/7-.009,xt+(mt-xt)*Je/7+.009,St,!1);const st=je(-9.65),ge=je(-1.1),Qe=(st+ge)/2,$e=ge-st,dt=Math.min(We*2-.18,Xe*.45),tt=O+.55,Tt=tt-3.5,It=qe(.65),Nt=m(.56),Yt=je(-10.65),rn=je(.6);V("Jamba estructural posterior derecha",qe(-.25),O,0,dt,Yt,st-Nt,Ct),V("Jamba estructural posterior izquierda",qe(-.25),O,0,dt,ge+Nt,rn,Ct);for(const[Je,Ht,jt]of[["derecha",st-Nt,st],["izquierda",ge,ge+Nt]])V("Marco blanco lateral "+Je,It,tt,0,dt+.38,Ht,jt,St);j("Gran marquesina de concreto",Tt-.65,tt+.22,dt,dt+.55,st-Nt,ge+Nt,Ct),j("Sofito blanco del portal",Tt-.65,tt+.2,dt-.065,dt-.008,st-Nt,ge+Nt,St,!1),j("Cielo raso del portal",It,Tt-.65,dt-.09,dt,st,ge,ht),j("Pavimento del vestíbulo",It,tt+.22,-.09,.035,st-Nt,ge+Nt,ht,!1);const kt=[.035,Math.min(2.5,dt*.32),dt*.53,dt*.765,dt-.025],ln=$e/4;for(let Je=0;Je<4;Je++)for(let Ht=0;Ht<4;Ht++){const jt=st+Ht*ln,cn=jt+ln,un=kt[Je]+.055,hn=kt[Je+1]-.055,wn=j("Mampara posterior "+(Je+1)+"×"+(Ht+1),Tt-.035,Tt+.015,un,hn,jt+.055,cn-.055,Je===0?J:Je===1&&Ht%2===0?F:Ht===1?M:F,!1);Je===0&&[1,2].includes(Ht)&&(wn.name+=" · hoja corrediza")}for(let Je=0;Je<=4;Je++)j("Montante aluminio",Tt+.025,Tt+.13,kt[0],dt,st+ln*Je-.045,st+ln*Je+.045,I,!1);for(const Je of kt)j("Travesaño aluminio",Tt+.025,Tt+.13,Je-.035,Je+.035,st,ge,I,!1);for(const Je of[Qe-.22,Qe+.22])j("Tirador de puerta",Tt+.15,Tt+.22,.92,1.52,Je-.027,Je+.027,I,!1);j("Carril de puertas corredizas",Tt-.12,Tt+.2,kt[1]-.045,kt[1]+.045,st+ln,ge-ln,I,!1),j("Fondo del vestíbulo posterior",It,It+.2,0,dt-.09,st,ge,zt("#364954",.85),!1);const ds=new pn({color:"#fff4d9"});for(const Je of[Qe-ln,Qe,Qe+ln])j("Luz de vestíbulo",It+.55,Tt-.8,dt-.15,dt-.11,Je-.12,Je+.12,ds,!1);const oi=dt+.55,al=Math.max(oi+.9,Xe-We*1.72);j("Cuerpo beige del logotipo SENATI",qe(-.3),O,oi,al,Yt,rn,Ct),j("Remate vertical del cuerpo central",qe(-.3),O,al,Xe,Yt,rn,Ct);const kr=je(-14.6),Hr=Yt;V("Zócalo del ala posterior derecha",qe(-.3),$,0,We,kr,Hr,Ct);for(let Je=1;Je<o;Je++){const Ht=Je*We,jt=(Je+1)*We,cn=se-Je*.1;ke({name:"Concreto escalonado alto "+Je,x0:qe(-.3),x1:cn,y0:Ht,y1:jt,z0:kr,z1:Hr,winY0:Ht+We*.27,winY1:Ht+We*.66,count:2,gap:(Hr-kr)*.07,material:Ct,glass:Je===o-2?F:M}),j("Fascia de concreto "+Je,cn,$,jt-.21,jt,kr,Hr,et)}for(let Je=oi+We;Je<Xe-.2;Je+=We)j("Junta horizontal de concreto",O+.003,O+.009,Je,Je+.023,Yt+.05,rn-.05,et,!1);function iu(Je,Ht,jt,cn,un,hn,wn=[]){const An=new Bi;Ht.forEach(([Wi,In],ms)=>ms?An.lineTo(Wi*un,In*hn):An.moveTo(Wi*un,In*hn)),An.closePath();for(const Wi of wn){const In=new Lo;Wi.forEach(([ms,ol],di)=>di?In.lineTo(ms*un,ol*hn):In.moveTo(ms*un,ol*hn)),In.closePath(),An.holes.push(In)}const qn=new bi(An,{depth:.1,bevelEnabled:!1});qn.rotateY(Math.PI/2);const li=new Ge(qn,St);li.position.set(O+.035,cn,jt),li.name=Je,li.castShadow=!0,pe.add(li)}const Js=al-oi,ed=oi+Js*.7,td=Math.min(m(2.7),Js*.56),nd=Js*.44;iu("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],Qe,ed,td,nd);const id={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},sd=Math.min(m(6.8),$e*.83),su=sd/7.1,rd=Math.min(We*.45,Js*.27);[..."SENATI"].forEach((Je,Ht)=>iu("Letra "+Je,id[Je].map(([jt,cn])=>[jt-.5,cn-.5]),Qe+(2.5-Ht)*su*1.18,oi+Js*.245,su,rd,Je==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const $s=je(-15.1),Ks=je(12.25),ps=Math.min(2.65,We*.73),Gr=Xe+.4+ps/2,Wr=O+.35,ru=Ks-$s;j("Cartel azul posterior completo",Wr-.22,Wr,Gr-ps/2,Gr+ps/2,$s,Ks,ot);const Tn=document.createElement("canvas");Tn.width=3072,Tn.height=Math.round(Tn.width*ps/ru);const Ci=Tn.getContext("2d");Ci.fillStyle="#0047AB",Ci.fillRect(0,0,Tn.width,Tn.height),Ci.fillStyle="#fff",Ci.font=`700 ${Math.floor(Tn.height*.38)}px Arial`,Ci.textBaseline="middle",Ci.textAlign="center",Ci.fillText("Excelencia en",Tn.width/2,Tn.height*.28,Tn.width*.93),Ci.fillText("Formación Tecnológica",Tn.width/2,Tn.height*.72,Tn.width*.93);const au=new Mn(Tn);au.colorSpace=Xt;const Xr=new Ge(new sn(ru-.06,ps-.06),new pn({map:au}));Xr.name="Texto posterior completo",Xr.rotation.y=Math.PI/2,Xr.position.set(Wr+.018,Gr,($s+Ks)/2),pe.add(Xr);for(const Je of[$s+.3,Ks-.3,($s+Ks)/2])ui(pe,[qe(.7),Xe+.18,Je],[Wr-.23,Gr-ps*.34,Je],.09,B);return ue.push({x0:qe(-.25),x1:Tt+.03,z0:st,z1:ge}),{baseX:qe(-.35),frontX:Math.max(tt+.22,re,O),lowFace:re,logoFace:O,cantFace:we,wingFace:$,blueFace:be,doorX:Tt,doorZ:Qe,doorZ0:st,doorZ1:ge,z0:Se(-1,0),z1:Se(1,0),leftBlockZ:je(9.5)}})(),_t=Pe-.06,Ke=E+1.35;return lt(n,Ke-_t,.45,Le(1,o-1)-Le(-1,o-1)+1,(_t+Ke)/2,g+.15,(Le(1,o-1)+Le(-1,o-1))/2,U),{entry:{side:"left",x:Pe,z:ye,halfWidth:Be,frontZ:h,approach:{x:nt-d(6.6),z:ye,yaw:-Math.PI/2}},entranceLayout:{westX:nt,blueX:q,recessStart:Ye,recessEnd:he,blueStart:fe,doorX:Pe,doorZ:ye,halfWidth:Be},rightBoundary:E+.7,obstacles:ue,rear:Bt,setDoorOpen:L}}function Ah({shell:i,envelope:e,roof:t,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const a of[i,e])a.traverse(o=>{o.isMesh&&o.userData.originalMaterial&&(o.material=s==="transparente"?o.userData.ghostMaterial:o.userData.originalMaterial)});i.visible=s!=="estructura",e.visible=s!=="estructura",n.visible=s!=="exterior",t.visible=!!r&&s!=="estructura"}function yv(i,e,t){const n=r=>({...r,x0:e(r.x0),x1:e(r.x1),z0:t(r.z0),z1:t(r.z1)}),s=r=>({...r,x:e(r.x),xMin:e(r.xMin),xMax:e(r.xMax),zTop:t(r.zTop),zBottom:t(r.zBottom),...r.accessZ===void 0?{}:{z:t(r.z),accessZ:t(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:e(r.x),z:t(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function Nv(i,{width:e=cc,depth:t=uc,levelHeight:n=dx,levels:s=6,mode:r="exterior",roofVisible:a=!1,facadeColor:o="#988e83",signColor:h="#1251cb"}={}){const c=new At;c.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(c);const{x:l,z:u}=px(e,t);c.scale.set(1,1,1);const f=L=>L*l,d=L=>L*u,m=yv(Si,f,d),g=Gf.map(L=>({...L,x0:f(L.x0),x1:f(L.x1),z0:d(L.z0),z1:d(L.z1)})),x=vx.map(L=>({...L,x:f(L.x),z:d(L.z)})),p=xx.map(L=>({axis:L.axis,x0:f(L.x0),x1:f(L.x1),z0:d(L.z0),z1:d(L.z1)})),S=_x.map(L=>({...L,x:f(L.x),xMin:f(L.xMin),xMax:f(L.xMax),zTop:d(L.zTop),zBottom:d(L.zBottom)})),E=$c.map(L=>({...L,x:f(L.x),xMin:f(L.xMin),xMax:f(L.xMax),z:d(L.z),zTop:d(L.zTop),zBottom:d(L.zBottom),accessZ:d(L.accessZ)})),y=E[0],U=gx.map(L=>({...L,x0:f(L.x0),x1:f(L.x1),z0:d(L.z0),z1:d(L.z1)})),C=new At;C.name="Fachada",c.add(C);const B=new At;B.name="Soportes inclinados visibles",c.add(B);const I=new At;I.name="Muros envolventes",c.add(I);const b=new At;b.name="Losas esquemáticas (no verificadas)",c.add(b);const w=new At;w.name="Azotea",c.add(w);const H=new At;H.name="Acceso y entorno referencial",c.add(H);const Q=zt(h,.48),ne=new Gn({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:Zt}),le=n*s,ue={left:f(-13.02*56/34),right:f(14.48*56/34),back:d(-8.7*38/20),front:d(8.7*38/20)},me=Math.max(t/2-2.2,ue.front+.2),Ie=Math.min(-t/2+1.16,ue.back-.2),oe=Sv({shell:C,envelope:I,structure:B,roof:w,width:e,depth:t,levelHeight:n,levels:s,front:me,back:Ie,walkBounds:ue,facadeColor:o,signColor:h}),Se=new Qt({color:16777215,roughness:.82,map:_v()}),Le=zt(5268851,.58,.26),Fe=zt(15001835,.63),Me=zt(15921386,.88),Pe=zt(16317179,.43),nt=zt(9727050,.77);zt(4685223,.73);const Ye=zt(5465979,.34,.62),he=new At;he.name="Dos escaleras · comunicación vertical",b.add(he);const de=new At;de.name="Ascensor didáctico · cabina y puertas",b.add(de);const Oe=[],ye=Array.from({length:s},()=>[]),Be=.12,ct=n-.17,yt=[...S.map(L=>({x0:L.xMin,x1:L.xMax,z0:L.zTop,z1:L.zBottom})),...E.map(L=>({x0:L.xMin,x1:L.xMax,z0:L.zTop,z1:L.zBottom}))];function W(L,ae){const ee=m.atrium,Re={x0:ee.x0,x1:ee.x1,z0:ee.z0,z1:ee.z1},fe=ae?[...yt,Re,...Math.abs(L-n)<.001?m.stairs.map(R=>({x0:R.xMin,x1:R.xMax,z0:R.zTop,z1:R.zBottom})):[]]:[],A=[ue.left,ue.right,...ae?fe.flatMap(R=>[R.x0,R.x1]):[]].sort((R,N)=>R-N),D=[ue.back,ue.front,...ae?fe.flatMap(R=>[R.z0,R.z1]):[]].sort((R,N)=>R-N);for(let R=0;R<A.length-1;R++)for(let N=0;N<D.length-1;N++){const Z=A[R],te=A[R+1],q=D[N],v=D[N+1],_=(Z+te)/2,z=(q+v)/2;ae&&fe.some(k=>_>k.x0&&_<k.x1&&z>k.z0&&z<k.z1)||te-Z<.01||v-q<.01||lt(b,te-Z,.15,v-q,_,L,(q+v)/2,Se,!1)}}const Ae=(L,ae,ee,Re,fe,A=ct)=>{Re-ee>.04&&lt(L,Be,A,Re-ee,ae,fe+A/2,(ee+Re)/2,Me,!1)},ve=(L,ae,ee,Re,fe,A=ct)=>{Re-ee>.04&&lt(L,Re-ee,A,Be,(ee+Re)/2,fe+A/2,ae,Me,!1)};function _e(L,ae="#24527a"){const ee=document.createElement("canvas");ee.width=1024,ee.height=192;const Re=ee.getContext("2d");Re.fillStyle=ae,Re.fillRect(0,0,ee.width,ee.height),Re.fillStyle="#fff",Re.textAlign="center",Re.textBaseline="middle",Re.font="bold 79px Arial",Re.fillText(L,512,96,996);const fe=new Mn(ee);return fe.colorSpace=Xt,new pn({map:fe,side:Zt})}function Ee(L,ae,ee,Re,fe=2.7,A="#24527a",D=.06){const R=new Ge(new sn(fe,.36),_e(ae,A));R.rotation.x=-Math.PI/2,R.position.set(ee,D,Re),L.add(R)}function Te(L,ae,ee,Re){const fe=.72*l,A=2*fe-.04,D=new At;D.position.set(ae.x-fe+.02,Re,ae.z),L.add(D),lt(D,A,2.4,.052,A/2,1.22,0,ae.kind==="bathroom"?Me:ne,!1),lt(D,.04,2.4,.07,A-.02,1.22,0,Ye,!1),Oe.push({floor:ee,id:ae.id,label:ae.label,x:ae.x,z:ae.z,side:"z",pivot:D,rotation:(ae.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:fe}),ve(L,ae.z,ae.x-fe,ae.x+fe,Re+2.44,Math.max(.05,ct-2.44))}function Ue(L,ae,ee,Re,fe,A){const D=A("#506573",.58,.26);function R(N,Z,te,q){fe(L,N,1.05,Z,te,Re+.6,q,D,!1),ee.push({x0:te-N/2,x1:te+N/2,z0:q-Z/2,z1:q+Z/2})}for(const N of ae){for(const Z of[N.xMin-.07,N.xMax+.07])R(.1,N.zBottom-N.zTop,Z,(N.zTop+N.zBottom)/2);R(N.xMax-N.xMin+.2,.1,N.x,N.zBottom+.07)}}function ze(L,ae,ee,Re,fe,A,D,R,N){const Z=R("#f7f8f4",.34),te=R("#b8d7db",.67),q=R("#e0e7e8",.81),v=R("#7a8994",.45,.35);function _(z,k,Y,G,K,xe,ce){D(L,z,k,Y,G,fe+K,xe,ce,!1),Re.push({x0:G-z/2,x1:G+z/2,z0:xe-Y/2,z1:xe+Y/2})}for(const z of ae){const k=(z.x0+z.x1)/2,Y=(z.z0+z.z1)/2,G=z.x1-z.x0,K=z.z1-z.z0,xe=z.side==="upper"?-1:1,ce=xe<0?z.z0:z.z1;D(L,G-.16,.018,K-.16,k,fe+.09,Y,te,!1),N(L,z.label,k,Y,Math.min(G-.3,3.2),"#17677b",fe+.113);const it=ce-xe*.83;for(const Ve of[-G*.24,G*.24]){const bt=k+Ve;_(.48,.39,.66,bt,.25,it,Z),_(.48,.44,.22,bt,.65,it+xe*.25,Z),D(L,.44,.045,.46,bt,fe+.48,it-xe*.05,Z,!1)}_(.1,2.02,Math.min(2,K*.27),k,1.02,ce-xe*Math.min(1,K*.135),q);for(const Ve of[Y-.55,Y+.55]){const bt=z.x0+.43;_(.64,.1,.78,bt,.82,Ve,Z),_(.28,.65,.26,bt,.41,Ve,Z),D(L,.045,.19,.045,bt-.16,fe+.96,Ve,v,!1)}D(L,.035,.8,1.65,z.x0+.07,fe+1.49,Y,v,!1)}for(const z of ee){for(const k of[z.xMin-.075,z.xMax+.075])_(.12,A-.17,z.zBottom-z.zTop,k,(A-.17)/2,(z.zTop+z.zBottom)/2,q);N(L,z.name,z.x,z.zBottom+.85,3.25,"#20684b",fe+.101),N(L,"ESCALERA / SALIDA",z.x,z.zTop-.85,3.1,"#20684b",fe+.101)}}for(let L=0;L<s;L++){const ae=L*n;W(ae,L!==0);const ee=new At;ee.name=`Planta ${L+1} · salas, pasillos, dos escaleras y ascensor`,b.add(ee);const Re=L===0?m.rooms:g,fe=L===0?m.bathrooms:U,A=L===0?m.stairs:S,D=L===0?m.elevators:E;for(const R of L===0?m.walls:p)R.axis==="z"?ve(ee,R.z0,R.x0,R.x1,ae):Ae(ee,R.x0,R.z0,R.z1,ae),ye[L].push({x0:Math.min(R.x0,R.x1)-.11,x1:Math.max(R.x0,R.x1)+.11,z0:Math.min(R.z0,R.z1)-.11,z1:Math.max(R.z0,R.z1)+.11});for(const R of D)ye[L].push({x0:R.xMin-.12,x1:R.xMin+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMax-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zTop+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zBottom-.12,z1:R.zBottom+.12});for(const R of L===0?m.doors:x)Te(ee,R,L,ae);L!==0&&ze(ee,fe,A,ye[L],ae,n,lt,zt,Ee);for(const R of Re){const N=(R.x0+R.x1)/2,Z=(R.z0+R.z1)/2;if(L!==0&&Ee(ee,`${L+1} · ${R.label}`,N,Z,Math.min(2.8,R.x1-R.x0-.2),"#2e5680",ae+.09),R.pcs){const te=N+(R.side==="lower"?-1.7*l:0),q=R.z0+.75;lt(ee,Math.min(1.6,R.x1-R.x0-.22),.8,.07,te,ae+1.69,R.z0+.18,Pe,!1),lt(ee,1.05,.08,.56,te,ae+.78,q,nt);for(const v of[-.44,.44])lt(ee,.07,.74,.45,te+v,ae+.39,q,nt,!1);ye[L].push({x0:te-.525,x1:te+.525,z0:q-.28,z1:q+.28})}}L!==0&&Ee(ee,"GALERÍA · PISO "+(L+1),0,d(5.55),4.1,"#246a61",ae+.092),L===1&&Ue(ee,m.stairs,ye[L],ae,lt,zt);for(const R of D){Ee(ee,R.id.toUpperCase(),R.x,R.accessZ+.2,1.85,"#126f7a",ae+.075);const N=new Ge(new sn(1.65,.4),_e(R.id.toUpperCase()+" · "+(L+1),"#125b71"));N.position.set(R.x,ae+2.9,R.zBottom+.08),ee.add(N)}}yx({parent:b,levelHeight:n,levels:s,X:f,Z:d,floorWallBoxes:ye,put:lt,mat:zt});for(const[L,ae,ee]of[...m.stairs.map(Re=>[Re,0,Math.min(1,s-1)]),...S.map(Re=>[Re,1,s-1])]){const fe=(L.zBottom-L.zTop)/21;for(let A=ae;A<ee;A++)for(let D=0;D<21;D++){const R=(D+1)*n/21,N=L.zBottom-(D+.5)*fe;if(lt(he,L.xMax-L.xMin-.16,.13,fe+.02,L.x,A*n+R-.06,N,Fe,!1),D%4===0)for(const Z of[L.xMin+.1,L.xMax-.1])ui(he,[Z,A*n+R+.06,N],[Z,A*n+R+1.03,N],.019,Le)}for(let A=ae;A<ee;A++)for(const D of[L.xMin+.1,L.xMax-.1])ui(he,[D,A*n+1.11,L.zBottom],[D,(A+1)*n+1.11,L.zTop],.03,Le)}for(const[L,ae,ee]of[...m.elevators.map(Re=>[Re,0,1]),...E.map(Re=>[Re,1,s])]){if(ee<=ae)continue;const Re=(ee-ae)*n,fe=(ae+ee)*n/2;for(const A of[L.xMin,L.xMax])lt(de,.11,Re,L.zBottom-L.zTop,A,fe,(L.zBottom+L.zTop)/2,Ye,!1);lt(de,L.xMax-L.xMin,Re,.11,L.x,fe,L.zTop,Ye,!1);for(let A=ae;A<ee;A++){const D=A*n;for(const R of[L.x-.5,L.x+.5])lt(de,.96,2.48,.07,R,D+1.28,L.zBottom,ne,!1);lt(de,L.xMax-L.xMin,.12,.08,L.x,D+2.57,L.zBottom,Ye,!1),lt(de,.14,.38,.1,L.xMax+.12,D+1.35,L.zBottom+.22,Q,!1)}}function vt(L,ae,ee){const Re=Oe.find(fe=>fe.floor===L&&fe.id===ae);return Re?(Re.open=!!ee,Re.pivot.rotation.y=Re.open?Re.rotation:0,!0):!1}const gt=S,P=y,T={left:f(-8.7*56/34),right:f(8.45*56/34),back:d(-3.15*38/20),front:d(2.3*38/20)},ie=Tx(H,{width:e,depth:t*1.14,signColor:h,entrance:oe.entranceLayout,buildingObstacles:oe.obstacles,rear:oe.rear});for(const L of[C,I])L.traverse(ae=>{if(ae.isMesh&&ae.material){if(ae.position.y>le+.45)return;ae.userData.originalMaterial=ae.material;const ee=ae.material.clone();ee.transparent=!0,ee.opacity=.2,ee.depthWrite=!1,ae.userData.ghostMaterial=ee}});return Ah({shell:C,envelope:I,roof:w,interior:b,mode:r,roofVisible:a}),{root:c,roof:w,shell:C,envelope:I,interior:b,structure:B,environment:H,campus:ie,footprint:{left:ue.left,right:oe.rightBoundary,back:Ie,front:me},classroomDoors:Oe,setClassroomDoorOpen:vt,classroomBounds:T,scaleX:l,scaleZ:u,width:e,depth:t,setDoorOpen:oe.setDoorOpen,entry:oe.entry,stairs:gt[1],staircases:gt,elevator:P,elevators:E,rooms:g,bathrooms:U,ground:m,roomsByFloor:L=>L===0?m.rooms:g,stairsByFloor:L=>L===0?m.stairs:L===1?[...m.stairs,...S]:S,elevatorsByFloor:L=>L===0?m.elevators:E,firstFloorWalls:ye[0],floorWallBoxes:ye,firstFloorIsEV52:!0,walkBounds:{left:ue.left,right:ue.right,back:ue.back,front:ue.front},setMode(L,ae){Ah({shell:C,envelope:I,roof:w,interior:b,mode:L,roofVisible:ae})}}}export{px as $,Vo as A,ii as B,pt as C,Tp as D,jd as E,Fc as F,At as G,yp as H,ri as I,Fr as J,Ti as K,gc as L,Gn as M,Bi as N,bi as O,Fn as P,Zc as Q,wp as R,pf as S,Lr as T,Mn as U,X as V,fx as W,pn as X,Jn as Y,Jt as Z,Pn as _,pc as a,Tv as a0,Sx as a1,nn as a2,jc as a3,Sf as a4,ns as a5,Vc as a6,bv as a7,Iv as a8,wv as a9,vf as aa,Gd as ab,gf as ac,Si as ad,Gf as ae,nu as af,Pv as ag,Kf as ah,Qf as ai,$f as aj,bh as ak,Mv as al,vv as am,mv as an,Cv as ao,Yc as ap,Pp as aq,ad as ar,od as as,qs as at,Ap as au,zr as av,Xn as aw,Xt as b,Fi as c,Zt as d,Tr as e,dx as f,uc as g,cc as h,Ne as i,Av as j,Rv as k,zf as l,Uv as m,Qt as n,Ge as o,Cp as p,Dv as q,Lv as r,Vt as s,xn as t,_f as u,Oc as v,sn as w,Rp as x,Nv as y,Ko as z};
