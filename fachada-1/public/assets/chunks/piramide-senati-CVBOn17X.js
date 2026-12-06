/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const od={ROTATE:0,DOLLY:1,PAN:2},ad={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Rh=0,Kl=1,Ch=2,dc=1,pc=2,ui=3,pi=0,pn=1,Yt=2,fn=0,os=1,ko=2,Ql=3,ec=4,mc=5,Hn=100,Ph=101,Dh=102,Ih=103,Lh=104,Fs=200,Uh=201,Nh=202,zh=203,Ho=204,Go=205,Wo=206,Fh=207,Xo=208,Oh=209,Bh=210,Vh=211,kh=212,Hh=213,Gh=214,qo=0,jo=1,Yo=2,ls=3,Zo=4,Jo=5,$o=6,Ko=7,Va=0,Wh=1,Xh=2,Ai=0,gc=1,xc=2,vc=3,ka=4,_c=5,Mc=6,Sc=7,yc=300,cs=301,us=302,yr=303,Qo=304,Nr=306,Pn=1e3,Bi=1001,ea=1002,Sn=1003,qh=1004,fr=1005,Bn=1006,Fo=1007,Ti=1008,Xn=1009,Ec=1010,bc=1011,Gs=1012,Ha=1013,ki=1014,Gn=1015,Vn=1016,Ga=1017,Wa=1018,hs=1020,Tc=35902,wc=35899,Ac=1021,Rc=1022,Cn=1023,Ws=1026,fs=1027,Xa=1028,qa=1029,Cc=1030,ja=1031,Ya=1033,mr=33776,gr=33777,xr=33778,vr=33779,ta=35840,na=35841,ia=35842,sa=35843,ra=36196,oa=37492,aa=37496,la=37808,ca=37809,ua=37810,ha=37811,fa=37812,da=37813,pa=37814,ma=37815,ga=37816,xa=37817,va=37818,_a=37819,Ma=37820,Sa=37821,ya=36492,Ea=36494,ba=36495,Ta=36283,wa=36284,Aa=36285,Ra=36286,jh=3200,Yh=3201,zr=0,Zh=1,bi="",Xt="srgb",Hi="srgb-linear",Er="linear",Gt="srgb",es=7680,tc=519,Jh=512,$h=513,Kh=514,Pc=515,Qh=516,ef=517,tf=518,nf=519,Ca=35044,sf=35048,nc="300 es",ii=2e3,br=2001;class Gi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hu=1234567;const Bs=Math.PI/180,Tr=180/Math.PI;function di(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function Ut(i,e,t){return Math.max(e,Math.min(t,i))}function Dc(i,e){return(i%e+e)%e}function ld(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function cd(i,e,t){return i!==e?(t-i)/(e-i):0}function _r(i,e,t){return(1-t)*i+t*e}function ud(i,e,t,n){return _r(i,e,1-Math.exp(-t*n))}function hd(i,e=1){return e-Math.abs(Dc(i,e*2)-e)}function fd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function dd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function pd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function md(i,e){return i+Math.random()*(e-i)}function gd(i){return i*(.5-Math.random())}function xd(i){i!==void 0&&(hu=i);let e=hu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vd(i){return i*Bs}function _d(i){return i*Tr}function Md(i){return(i&i-1)===0&&i!==0}function Sd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ed(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),h=o(t/2),c=r((e+n)/2),l=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*l,h*u,h*f,a*c);break;case"YZY":i.set(h*f,a*l,h*u,a*c);break;case"ZXZ":i.set(h*u,h*f,a*l,a*c);break;case"XZX":i.set(a*l,h*m,h*d,a*c);break;case"YXY":i.set(h*d,a*l,h*m,a*c);break;case"ZYZ":i.set(h*m,h*d,a*l,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ti(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const wr={DEG2RAD:Bs,RAD2DEG:Tr,generateUUID:di,clamp:Ut,euclideanModulo:Dc,mapLinear:ld,inverseLerp:cd,lerp:_r,damp:ud,pingpong:hd,smoothstep:fd,smootherstep:dd,randInt:pd,randFloat:md,randFloatSpread:gd,seededRandom:xd,degToRad:vd,radToDeg:_d,isPowerOfTwo:Md,ceilPowerOfTwo:Sd,floorPowerOfTwo:yd,setQuaternionFromProperEuler:Ed,normalize:Wt,denormalize:ti};class Ve{constructor(e=0,t=0){Ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ys{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let h=n[s+0],c=n[s+1],l=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],m=r[o+2],g=r[o+3];if(a===0){e[t+0]=h,e[t+1]=c,e[t+2]=l,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(u!==g||h!==f||c!==d||l!==m){let v=1-a;const p=h*f+c*d+l*m+u*g,M=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const N=Math.sqrt(E),P=Math.atan2(N,p*M);v=Math.sin(v*P)/N,a=Math.sin(a*P)/N}const S=a*M;if(h=h*v+f*S,c=c*v+d*S,l=l*v+m*S,u=u*v+g*S,v===1-a){const N=1/Math.sqrt(h*h+c*c+l*l+u*u);h*=N,c*=N,l*=N,u*=N}}e[t]=h,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],h=n[s+1],c=n[s+2],l=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+l*u+h*d-c*f,e[t+1]=h*m+l*f+c*u-a*d,e[t+2]=c*m+l*d+a*f-h*u,e[t+3]=l*m-a*u-h*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,h=Math.sin,c=a(n/2),l=a(s/2),u=a(r/2),f=h(n/2),d=h(s/2),m=h(r/2);switch(o){case"XYZ":this._x=f*l*u+c*d*m,this._y=c*d*u-f*l*m,this._z=c*l*m+f*d*u,this._w=c*l*u-f*d*m;break;case"YXZ":this._x=f*l*u+c*d*m,this._y=c*d*u-f*l*m,this._z=c*l*m-f*d*u,this._w=c*l*u+f*d*m;break;case"ZXY":this._x=f*l*u-c*d*m,this._y=c*d*u+f*l*m,this._z=c*l*m+f*d*u,this._w=c*l*u-f*d*m;break;case"ZYX":this._x=f*l*u-c*d*m,this._y=c*d*u+f*l*m,this._z=c*l*m-f*d*u,this._w=c*l*u+f*d*m;break;case"YZX":this._x=f*l*u+c*d*m,this._y=c*d*u+f*l*m,this._z=c*l*m-f*d*u,this._w=c*l*u-f*d*m;break;case"XZY":this._x=f*l*u-c*d*m,this._y=c*d*u-f*l*m,this._z=c*l*m+f*d*u,this._w=c*l*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],h=t[9],c=t[2],l=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(l-h)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(l-h)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(h+l)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(h+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,h=t._y,c=t._z,l=t._w;return this._x=n*l+o*a+s*c-r*h,this._y=s*l+o*h+r*a-n*c,this._z=r*l+o*c+n*h-s*a,this._w=o*l-n*a-s*h-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const h=1-a*a;if(h<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const c=Math.sqrt(h),l=Math.atan2(c,a),u=Math.sin((1-t)*l)/c,f=Math.sin(t*l)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(e=0,t=0,n=0){Z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,h=e.w,c=2*(o*s-a*n),l=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+h*c+o*u-a*l,this.y=n+h*l+a*c-r*u,this.z=s+h*u+r*l-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,h=t.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cl.copy(this).projectOnVector(e),this.sub(cl)}reflect(e){return this.sub(cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const cl=new Z,fu=new Ys;class It{constructor(e,t,n,s,r,o,a,h,c){It.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,c)}set(e,t,n,s,r,o,a,h,c){const l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=h,l[6]=n,l[7]=o,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],h=n[6],c=n[1],l=n[4],u=n[7],f=n[2],d=n[5],m=n[8],g=s[0],v=s[3],p=s[6],M=s[1],E=s[4],S=s[7],N=s[2],P=s[5],O=s[8];return r[0]=o*g+a*M+h*N,r[3]=o*v+a*E+h*P,r[6]=o*p+a*S+h*O,r[1]=c*g+l*M+u*N,r[4]=c*v+l*E+u*P,r[7]=c*p+l*S+u*O,r[2]=f*g+d*M+m*N,r[5]=f*v+d*E+m*P,r[8]=f*p+d*S+m*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],l=e[8];return t*o*l-t*a*c-n*r*l+n*a*h+s*r*c-s*o*h}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],l=e[8],u=l*o-a*c,f=a*h-l*r,d=c*r-o*h,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return e[0]=u*g,e[1]=(s*c-l*n)*g,e[2]=(a*n-s*o)*g,e[3]=f*g,e[4]=(l*t-s*h)*g,e[5]=(s*r-a*t)*g,e[6]=d*g,e[7]=(n*h-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*o+c*a)+o+e,-s*c,s*h,-s*(-c*o+h*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ul.makeScale(e,t)),this}rotate(e){return this.premultiply(ul.makeRotation(-e)),this}translate(e,t){return this.premultiply(ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ul=new It;function rf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function of(){const i=Pa("canvas");return i.style.display="block",i}const du={};function Ar(i){i in du||(du[i]=!0,console.warn(i))}function bd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const pu=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){const i={enabled:!0,workingColorSpace:Hi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Gt&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Gt&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hi]:{primaries:e,whitePoint:n,transfer:Er,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:Gt,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}const Ot=Td();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let xs;class af{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xs===void 0&&(xs=Pa("canvas")),xs.width=e.width,xs.height=e.height;const s=xs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Pa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ri(t[n]/255)*255):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let wd=0;class Za{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hl(s[o].image)):r.push(hl(s[o]))}else r=hl(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?af.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ad=0;const fl=new Z;class mn extends Gi{constructor(e=mn.DEFAULT_IMAGE,t=mn.DEFAULT_MAPPING,n=Bi,s=Bi,r=Bn,o=Ti,a=Cn,h=Xn,c=mn.DEFAULT_ANISOTROPY,l=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=di(),this.name="",this.source=new Za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fl).x}get height(){return this.source.getSize(fl).y}get depth(){return this.source.getSize(fl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pn:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pn:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=yc;mn.DEFAULT_ANISOTROPY=1;class qt{constructor(e=0,t=0,n=0,s=1){qt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const h=e.elements,c=h[0],l=h[4],u=h[8],f=h[1],d=h[5],m=h[9],g=h[2],v=h[6],p=h[10];if(Math.abs(l-f)<.01&&Math.abs(u-g)<.01&&Math.abs(m-v)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+g)<.1&&Math.abs(m+v)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,S=(d+1)/2,N=(p+1)/2,P=(l+f)/4,O=(u+g)/4,L=(m+v)/4;return E>S&&E>N?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=P/n,r=O/n):S>N?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=P/s,r=L/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=O/r,s=L/r),this.set(n,s,r,t),this}let M=Math.sqrt((v-m)*(v-m)+(u-g)*(u-g)+(f-l)*(f-l));return Math.abs(M)<.001&&(M=1),this.x=(v-m)/M,this.y=(u-g)/M,this.z=(f-l)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this.w=Ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this.w=Ut(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lf extends Gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new mn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Za(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends lf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ic extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cf extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ri{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yr.copy(n.boundingBox)),Yr.applyMatrix4(e.matrixWorld),this.union(Yr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tr),Zr.subVectors(this.max,tr),vs.subVectors(e.a,tr),_s.subVectors(e.b,tr),Ms.subVectors(e.c,tr),Di.subVectors(_s,vs),Ii.subVectors(Ms,_s),ji.subVectors(vs,Ms);let t=[0,-Di.z,Di.y,0,-Ii.z,Ii.y,0,-ji.z,ji.y,Di.z,0,-Di.x,Ii.z,0,-Ii.x,ji.z,0,-ji.x,-Di.y,Di.x,0,-Ii.y,Ii.x,0,-ji.y,ji.x,0];return!dl(t,vs,_s,Ms,Zr)||(t=[1,0,0,0,1,0,0,0,1],!dl(t,vs,_s,Ms,Zr))?!1:(Jr.crossVectors(Di,Ii),t=[Jr.x,Jr.y,Jr.z],dl(t,vs,_s,Ms,Zr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const gi=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Jn=new Z,Yr=new ri,vs=new Z,_s=new Z,Ms=new Z,Di=new Z,Ii=new Z,ji=new Z,tr=new Z,Zr=new Z,Jr=new Z,Yi=new Z;function dl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Yi.fromArray(i,r);const a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),h=e.dot(Yi),c=t.dot(Yi),l=n.dot(Yi);if(Math.max(-Math.max(h,c,l),Math.min(h,c,l))>a)return!1}return!0}const Rd=new ri,nr=new Z,pl=new Z;class Wi{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Rd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);const t=nr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(nr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(pl)),this.expandByPoint(nr.copy(e.center).sub(pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const xi=new Z,ml=new Z,$r=new Z,Li=new Z,gl=new Z,Kr=new Z,xl=new Z;class Fr{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ml.copy(e).add(t).multiplyScalar(.5),$r.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(ml);const r=e.distanceTo(t)*.5,o=-this.direction.dot($r),a=Li.dot(this.direction),h=-Li.dot($r),c=Li.lengthSq(),l=Math.abs(1-o*o);let u,f,d,m;if(l>0)if(u=o*h-a,f=o*a-h,m=r*l,u>=0)if(f>=-m)if(f<=m){const g=1/l;u*=g,f*=g,d=u*(u+o*f+2*a)+f*(o*u+f+2*h)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*h)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*h)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-h),r),d=-u*u+f*(f+2*h)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-h),r),d=f*(f+2*h)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-h),r),d=-u*u+f*(f+2*h)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ml).addScaledVector($r,f),d}intersectSphere(e,t){xi.subVectors(e.center,this.origin);const n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,h;const c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),l>=0?(r=(e.min.y-f.y)*l,o=(e.max.y-f.y)*l):(r=(e.max.y-f.y)*l,o=(e.min.y-f.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,h=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,h=(e.min.z-f.z)*u),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,s,r){gl.subVectors(t,e),Kr.subVectors(n,e),xl.crossVectors(gl,Kr);let o=this.direction.dot(xl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,e);const h=a*this.direction.dot(Kr.crossVectors(Li,Kr));if(h<0)return null;const c=a*this.direction.dot(gl.cross(Li));if(c<0||h+c>o)return null;const l=-a*Li.dot(xl);return l<0?null:this.at(l/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class zt{constructor(e,t,n,s,r,o,a,h,c,l,u,f,d,m,g,v){zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,c,l,u,f,d,m,g,v)}set(e,t,n,s,r,o,a,h,c,l,u,f,d,m,g,v){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=h,p[2]=c,p[6]=l,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=g,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ss.setFromMatrixColumn(e,0).length(),r=1/Ss.setFromMatrixColumn(e,1).length(),o=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),c=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*l,d=o*u,m=a*l,g=a*u;t[0]=h*l,t[4]=-h*u,t[8]=c,t[1]=d+m*c,t[5]=f-g*c,t[9]=-a*h,t[2]=g-f*c,t[6]=m+d*c,t[10]=o*h}else if(e.order==="YXZ"){const f=h*l,d=h*u,m=c*l,g=c*u;t[0]=f+g*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*l,t[9]=-a,t[2]=d*a-m,t[6]=g+f*a,t[10]=o*h}else if(e.order==="ZXY"){const f=h*l,d=h*u,m=c*l,g=c*u;t[0]=f-g*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*l,t[9]=g-f*a,t[2]=-o*c,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){const f=o*l,d=o*u,m=a*l,g=a*u;t[0]=h*l,t[4]=m*c-d,t[8]=f*c+g,t[1]=h*u,t[5]=g*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){const f=o*h,d=o*c,m=a*h,g=a*c;t[0]=h*l,t[4]=g-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*l,t[9]=-a*l,t[2]=-c*l,t[6]=d*u+m,t[10]=f-g*u}else if(e.order==="XZY"){const f=o*h,d=o*c,m=a*h,g=a*c;t[0]=h*l,t[4]=-u,t[8]=c*l,t[1]=f*u+g,t[5]=o*l,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*l,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cd,e,Pd)}lookAt(e,t,n){const s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Ui.crossVectors(n,Ln),Ui.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Ui.crossVectors(n,Ln)),Ui.normalize(),Qr.crossVectors(Ln,Ui),s[0]=Ui.x,s[4]=Qr.x,s[8]=Ln.x,s[1]=Ui.y,s[5]=Qr.y,s[9]=Ln.y,s[2]=Ui.z,s[6]=Qr.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],h=n[8],c=n[12],l=n[1],u=n[5],f=n[9],d=n[13],m=n[2],g=n[6],v=n[10],p=n[14],M=n[3],E=n[7],S=n[11],N=n[15],P=s[0],O=s[4],L=s[8],T=s[12],A=s[1],H=s[5],ne=s[9],se=s[13],ce=s[2],ue=s[6],me=s[10],Le=s[14],ae=s[3],ye=s[7],Ue=s[11],Ge=s[15];return r[0]=o*P+a*A+h*ce+c*ae,r[4]=o*O+a*H+h*ue+c*ye,r[8]=o*L+a*ne+h*me+c*Ue,r[12]=o*T+a*se+h*Le+c*Ge,r[1]=l*P+u*A+f*ce+d*ae,r[5]=l*O+u*H+f*ue+d*ye,r[9]=l*L+u*ne+f*me+d*Ue,r[13]=l*T+u*se+f*Le+d*Ge,r[2]=m*P+g*A+v*ce+p*ae,r[6]=m*O+g*H+v*ue+p*ye,r[10]=m*L+g*ne+v*me+p*Ue,r[14]=m*T+g*se+v*Le+p*Ge,r[3]=M*P+E*A+S*ce+N*ae,r[7]=M*O+E*H+S*ue+N*ye,r[11]=M*L+E*ne+S*me+N*Ue,r[15]=M*T+E*se+S*Le+N*Ge,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],h=e[9],c=e[13],l=e[2],u=e[6],f=e[10],d=e[14],m=e[3],g=e[7],v=e[11],p=e[15];return m*(+r*h*u-s*c*u-r*a*f+n*c*f+s*a*d-n*h*d)+g*(+t*h*d-t*c*f+r*o*f-s*o*d+s*c*l-r*h*l)+v*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*l-n*c*l)+p*(-s*a*l-t*h*u+t*a*f+s*o*u-n*o*f+n*h*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],l=e[8],u=e[9],f=e[10],d=e[11],m=e[12],g=e[13],v=e[14],p=e[15],M=u*v*c-g*f*c+g*h*d-a*v*d-u*h*p+a*f*p,E=m*f*c-l*v*c-m*h*d+o*v*d+l*h*p-o*f*p,S=l*g*c-m*u*c+m*a*d-o*g*d-l*a*p+o*u*p,N=m*u*h-l*g*h-m*a*f+o*g*f+l*a*v-o*u*v,P=t*M+n*E+s*S+r*N;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/P;return e[0]=M*O,e[1]=(g*f*r-u*v*r-g*s*d+n*v*d+u*s*p-n*f*p)*O,e[2]=(a*v*r-g*h*r+g*s*c-n*v*c-a*s*p+n*h*p)*O,e[3]=(u*h*r-a*f*r-u*s*c+n*f*c+a*s*d-n*h*d)*O,e[4]=E*O,e[5]=(l*v*r-m*f*r+m*s*d-t*v*d-l*s*p+t*f*p)*O,e[6]=(m*h*r-o*v*r-m*s*c+t*v*c+o*s*p-t*h*p)*O,e[7]=(o*f*r-l*h*r+l*s*c-t*f*c-o*s*d+t*h*d)*O,e[8]=S*O,e[9]=(m*u*r-l*g*r-m*n*d+t*g*d+l*n*p-t*u*p)*O,e[10]=(o*g*r-m*a*r+m*n*c-t*g*c-o*n*p+t*a*p)*O,e[11]=(l*a*r-o*u*r-l*n*c+t*u*c+o*n*d-t*a*d)*O,e[12]=N*O,e[13]=(l*g*s-m*u*s+m*n*f-t*g*f-l*n*v+t*u*v)*O,e[14]=(m*a*s-o*g*s-m*n*h+t*g*h+o*n*v-t*a*v)*O,e[15]=(o*u*s-l*a*s+l*n*h-t*u*h-o*n*f+t*a*f)*O,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,h=e.z,c=r*o,l=r*a;return this.set(c*o+n,c*a-s*h,c*h+s*a,0,c*a+s*h,l*a+n,l*h-s*o,0,c*h-s*a,l*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,h=t._w,c=r+r,l=o+o,u=a+a,f=r*c,d=r*l,m=r*u,g=o*l,v=o*u,p=a*u,M=h*c,E=h*l,S=h*u,N=n.x,P=n.y,O=n.z;return s[0]=(1-(g+p))*N,s[1]=(d+S)*N,s[2]=(m-E)*N,s[3]=0,s[4]=(d-S)*P,s[5]=(1-(f+p))*P,s[6]=(v+M)*P,s[7]=0,s[8]=(m+E)*O,s[9]=(v-M)*O,s[10]=(1-(f+g))*O,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ss.set(s[0],s[1],s[2]).length();const o=Ss.set(s[4],s[5],s[6]).length(),a=Ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],$n.copy(this);const c=1/r,l=1/o,u=1/a;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=l,$n.elements[5]*=l,$n.elements[6]*=l,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,t.setFromRotationMatrix($n),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ii,h=!1){const c=this.elements,l=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let m,g;if(h)m=r/(o-r),g=o*r/(o-r);else if(a===ii)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===br)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ii,h=!1){const c=this.elements,l=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let m,g;if(h)m=1/(o-r),g=o/(o-r);else if(a===ii)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===br)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ss=new Z,$n=new zt,Cd=new Z(0,0,0),Pd=new Z(1,1,1),Ui=new Z,Qr=new Z,Ln=new Z,gu=new zt,xu=new Ys;class qn{constructor(e=0,t=0,n=0,s=qn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],h=s[1],c=s[5],l=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xu.setFromEuler(this),this.setFromQuaternion(xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qn.DEFAULT_ORDER="XYZ";class Ja{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Dd=0;const vu=new Z,ys=new Ys,vi=new zt,eo=new Z,ir=new Z,Id=new Z,Ld=new Ys,_u=new Z(1,0,0),Mu=new Z(0,1,0),Su=new Z(0,0,1),yu={type:"added"},Ud={type:"removed"},Es={type:"childadded",child:null},vl={type:"childremoved",child:null};class Zt extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zt.DEFAULT_UP.clone();const e=new Z,t=new qn,n=new Ys,s=new Z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zt},normalMatrix:{value:new It}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=Zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(_u,e)}rotateY(e){return this.rotateOnAxis(Mu,e)}rotateZ(e){return this.rotateOnAxis(Su,e)}translateOnAxis(e,t){return vu.copy(e).applyQuaternion(this.quaternion),this.position.add(vu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_u,e)}translateY(e){return this.translateOnAxis(Mu,e)}translateZ(e){return this.translateOnAxis(Su,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?eo.copy(e):eo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(ir,eo,this.up):vi.lookAt(eo,ir,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(vi),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yu),Es.child=e,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ud),vl.child=e,this.dispatchEvent(vl),vl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yu),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,Id),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,Ld,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const h=a.shapes;if(Array.isArray(h))for(let c=0,l=h.length;c<l;c++){const u=h[c];r(e.shapes,u)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(r(e.materials,this.material[h]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const h=this.animations[a];s.animations.push(r(e.animations,h))}}if(t){const a=o(e.geometries),h=o(e.materials),c=o(e.textures),l=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const h=[];for(const c in a){const l=a[c];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Zt.DEFAULT_UP=new Z(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kn=new Z,_i=new Z,_l=new Z,Mi=new Z,bs=new Z,Ts=new Z,Eu=new Z,Ml=new Z,Sl=new Z,yl=new Z,El=new qt,bl=new qt,Tl=new qt;class Rn{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),_i.subVectors(n,t),_l.subVectors(e,t);const o=Kn.dot(Kn),a=Kn.dot(_i),h=Kn.dot(_l),c=_i.dot(_i),l=_i.dot(_l),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*h-a*l)*f,m=(o*l-a*h)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,s,r,o,a,h){return this.getBarycoord(e,t,n,s,Mi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Mi.x),h.addScaledVector(o,Mi.y),h.addScaledVector(a,Mi.z),h)}static getInterpolatedAttribute(e,t,n,s,r,o){return El.setScalar(0),bl.setScalar(0),Tl.setScalar(0),El.fromBufferAttribute(e,t),bl.fromBufferAttribute(e,n),Tl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(El,r.x),o.addScaledVector(bl,r.y),o.addScaledVector(Tl,r.z),o}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),_i.subVectors(e,t),Kn.cross(_i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Kn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Rn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;bs.subVectors(s,n),Ts.subVectors(r,n),Ml.subVectors(e,n);const h=bs.dot(Ml),c=Ts.dot(Ml);if(h<=0&&c<=0)return t.copy(n);Sl.subVectors(e,s);const l=bs.dot(Sl),u=Ts.dot(Sl);if(l>=0&&u<=l)return t.copy(s);const f=h*u-l*c;if(f<=0&&h>=0&&l<=0)return o=h/(h-l),t.copy(n).addScaledVector(bs,o);yl.subVectors(e,r);const d=bs.dot(yl),m=Ts.dot(yl);if(m>=0&&d<=m)return t.copy(r);const g=d*c-h*m;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Ts,a);const v=l*m-d*u;if(v<=0&&u-l>=0&&d-m>=0)return Eu.subVectors(r,s),a=(u-l)/(u-l+(d-m)),t.copy(s).addScaledVector(Eu,a);const p=1/(v+g+f);return o=g*p,a=f*p,t.copy(n).addScaledVector(bs,o).addScaledVector(Ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},to={h:0,s:0,l:0};function wl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class pt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ot.workingColorSpace){if(e=Dc(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=wl(o,r,e+1/3),this.g=wl(o,r,e),this.b=wl(o,r,e-1/3)}return Ot.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){const n=uf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return Ot.workingToColorSpace(_n.copy(this),e),Math.round(Ut(_n.r*255,0,255))*65536+Math.round(Ut(_n.g*255,0,255))*256+Math.round(Ut(_n.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(_n.copy(this),t);const n=_n.r,s=_n.g,r=_n.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let h,c;const l=(a+o)/2;if(a===o)h=0,c=0;else{const u=o-a;switch(c=l<=.5?u/(o+a):u/(2-o-a),o){case n:h=(s-r)/u+(s<r?6:0);break;case s:h=(r-n)/u+2;break;case r:h=(n-s)/u+4;break}h/=6}return e.h=h,e.s=c,e.l=l,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Xt){Ot.workingToColorSpace(_n.copy(this),e);const t=_n.r,n=_n.g,s=_n.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(to);const n=_r(Ni.h,to.h,t),s=_r(Ni.s,to.s,t),r=_r(Ni.l,to.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new pt;pt.NAMES=uf;let Nd=0;class oi extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=di(),this.name="",this.type="Material",this.blending=os,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=Go,this.blendEquation=Hn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ho&&(n.blendSrc=this.blendSrc),this.blendDst!==Go&&(n.blendDst=this.blendDst),this.blendEquation!==Hn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const h=r[a];delete h.metadata,o.push(h)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class dn extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const sn=new Z,no=new Ve;let zd=0;class gn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ca,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array),r=Wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ca&&(e.usage=this.usage),e}}class Lc extends gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Uc extends gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Pt extends gn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Fd=0;const kn=new zt,Al=new Zt,ws=new Z,Un=new ri,sr=new ri,hn=new Z;class kt extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rf(e)?Uc:Lc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new It().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return Al.lookAt(e),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){const n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];sr.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(Un.min,sr.min),Un.expandByPoint(hn),hn.addVectors(Un.max,sr.max),Un.expandByPoint(hn)):(Un.expandByPoint(sr.min),Un.expandByPoint(sr.max))}Un.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(hn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],h=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++)hn.fromBufferAttribute(a,c),h&&(ws.fromBufferAttribute(e,c),hn.add(ws)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],h=[];for(let L=0;L<n.count;L++)a[L]=new Z,h[L]=new Z;const c=new Z,l=new Z,u=new Z,f=new Ve,d=new Ve,m=new Ve,g=new Z,v=new Z;function p(L,T,A){c.fromBufferAttribute(n,L),l.fromBufferAttribute(n,T),u.fromBufferAttribute(n,A),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,A),l.sub(c),u.sub(c),d.sub(f),m.sub(f);const H=1/(d.x*m.y-m.x*d.y);isFinite(H)&&(g.copy(l).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(H),v.copy(u).multiplyScalar(d.x).addScaledVector(l,-m.x).multiplyScalar(H),a[L].add(g),a[T].add(g),a[A].add(g),h[L].add(v),h[T].add(v),h[A].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,T=M.length;L<T;++L){const A=M[L],H=A.start,ne=A.count;for(let se=H,ce=H+ne;se<ce;se+=3)p(e.getX(se+0),e.getX(se+1),e.getX(se+2))}const E=new Z,S=new Z,N=new Z,P=new Z;function O(L){N.fromBufferAttribute(s,L),P.copy(N);const T=a[L];E.copy(T),E.sub(N.multiplyScalar(N.dot(T))).normalize(),S.crossVectors(P,T);const H=S.dot(h[L])<0?-1:1;o.setXYZW(L,E.x,E.y,E.z,H)}for(let L=0,T=M.length;L<T;++L){const A=M[L],H=A.start,ne=A.count;for(let se=H,ce=H+ne;se<ce;se+=3)O(e.getX(se+0)),O(e.getX(se+1)),O(e.getX(se+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new Z,r=new Z,o=new Z,a=new Z,h=new Z,c=new Z,l=new Z,u=new Z;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),g=e.getX(f+1),v=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,v),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),a.fromBufferAttribute(n,m),h.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),a.add(l),h.add(l),c.add(l),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,h.x,h.y,h.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(a,h){const c=a.array,l=a.itemSize,u=a.normalized,f=new c.constructor(h.length*l);let d=0,m=0;for(let g=0,v=h.length;g<v;g++){a.isInterleavedBufferAttribute?d=h[g]*a.data.stride+a.offset:d=h[g]*l;for(let p=0;p<l;p++)f[m++]=c[d++]}return new gn(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new kt,n=this.index.array,s=this.attributes;for(const a in s){const h=s[a],c=e(h,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const h=[],c=r[a];for(let l=0,u=c.length;l<u;l++){const f=c[l],d=e(f,n);h.push(d)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,h=o.length;a<h;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const c=n[h];e.data.attributes[h]=c.toJSON(e.data)}const s={};let r=!1;for(const h in this.morphAttributes){const c=this.morphAttributes[h],l=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];l.push(d.toJSON(e.data))}l.length>0&&(s[h]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const l=s[c];this.setAttribute(c,l.clone(t))}const r=e.morphAttributes;for(const c in r){const l=[],u=r[c];for(let f=0,d=u.length;f<d;f++)l.push(u[f].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,l=o.length;c<l;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bu=new zt,Zi=new Fr,io=new Wi,Tu=new Z,so=new Z,ro=new Z,oo=new Z,Rl=new Z,ao=new Z,wu=new Z,lo=new Z;class Ye extends Zt{constructor(e=new kt,t=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){ao.set(0,0,0);for(let h=0,c=r.length;h<c;h++){const l=a[h],u=r[h];l!==0&&(Rl.fromBufferAttribute(u,e),o?ao.addScaledVector(Rl,l):ao.addScaledVector(Rl.sub(t),l))}t.add(ao)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(r),Zi.copy(e.ray).recast(e.near),!(io.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(io,Tu)===null||Zi.origin.distanceToSquared(Tu)>(e.far-e.near)**2))&&(bu.copy(r).invert(),Zi.copy(e.ray).applyMatrix4(bu),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,c=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){const v=f[m],p=o[v.materialIndex],M=Math.max(v.start,d.start),E=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let S=M,N=E;S<N;S+=3){const P=a.getX(S),O=a.getX(S+1),L=a.getX(S+2);s=co(this,p,e,n,c,l,u,P,O,L),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let v=m,p=g;v<p;v+=3){const M=a.getX(v),E=a.getX(v+1),S=a.getX(v+2);s=co(this,o,e,n,c,l,u,M,E,S),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){const v=f[m],p=o[v.materialIndex],M=Math.max(v.start,d.start),E=Math.min(h.count,Math.min(v.start+v.count,d.start+d.count));for(let S=M,N=E;S<N;S+=3){const P=S,O=S+1,L=S+2;s=co(this,p,e,n,c,l,u,P,O,L),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),g=Math.min(h.count,d.start+d.count);for(let v=m,p=g;v<p;v+=3){const M=v,E=v+1,S=v+2;s=co(this,o,e,n,c,l,u,M,E,S),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}}function Od(i,e,t,n,s,r,o,a){let h;if(e.side===pn?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,e.side===pi,a),h===null)return null;lo.copy(a),lo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(lo);return c<t.near||c>t.far?null:{distance:c,point:lo.clone(),object:i}}function co(i,e,t,n,s,r,o,a,h,c){i.getVertexPosition(a,so),i.getVertexPosition(h,ro),i.getVertexPosition(c,oo);const l=Od(i,e,t,n,so,ro,oo,wu);if(l){const u=new Z;Rn.getBarycoord(wu,so,ro,oo,u),s&&(l.uv=Rn.getInterpolatedAttribute(s,a,h,c,u,new Ve)),r&&(l.uv1=Rn.getInterpolatedAttribute(r,a,h,c,u,new Ve)),o&&(l.normal=Rn.getInterpolatedAttribute(o,a,h,c,u,new Z),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const f={a,b:h,c,normal:new Z,materialIndex:0};Rn.getNormal(so,ro,oo,f.normal),l.face=f,l.barycoord=u}return l}class ai extends kt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const h=[],c=[],l=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(l,3)),this.setAttribute("uv",new Pt(u,2));function m(g,v,p,M,E,S,N,P,O,L,T){const A=S/O,H=N/L,ne=S/2,se=N/2,ce=P/2,ue=O+1,me=L+1;let Le=0,ae=0;const ye=new Z;for(let Ue=0;Ue<me;Ue++){const Ge=Ue*H-se;for(let Me=0;Me<ue;Me++){const De=Me*A-ne;ye[g]=De*M,ye[v]=Ge*E,ye[p]=ce,c.push(ye.x,ye.y,ye.z),ye[g]=0,ye[v]=0,ye[p]=P>0?1:-1,l.push(ye.x,ye.y,ye.z),u.push(Me/O),u.push(1-Ue/L),Le+=1}}for(let Ue=0;Ue<L;Ue++)for(let Ge=0;Ge<O;Ge++){const Me=f+Ge+ue*Ue,De=f+Ge+ue*(Ue+1),ot=f+(Ge+1)+ue*(Ue+1),Qe=f+(Ge+1)+ue*Ue;h.push(Me,De,Qe),h.push(De,ot,Qe),ae+=6}a.addGroup(d,ae,T),d+=ae,f+=Le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ai(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Xs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function En(i){const e={};for(let t=0;t<i.length;t++){const n=Xs(i[t]);for(const s in n)e[s]=n[s]}return e}function Bd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}const ni={clone:Xs,merge:En};var Vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vd,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=Bd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Nc extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zi=new Z,Au=new Ve,Ru=new Ve;class On extends Nc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(Bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,Au,Ru),t.subVectors(Ru,Au)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Bs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const h=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*n/c,s*=o.width/h,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const As=-90,Rs=1;class ff extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new On(As,Rs,e,t);s.layers=this.layers,this.add(s);const r=new On(As,Rs,e,t);r.layers=this.layers,this.add(r);const o=new On(As,Rs,e,t);o.layers=this.layers,this.add(o);const a=new On(As,Rs,e,t);a.layers=this.layers,this.add(a);const h=new On(As,Rs,e,t);h.layers=this.layers,this.add(h);const c=new On(As,Rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,h]=t;for(const c of t)this.remove(c);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,h,c,l]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,l),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class zc extends mn{constructor(e=[],t=cs,n,s,r,o,a,h,c,l){super(e,t,n,s,r,o,a,h,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class df extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:fn});r.uniforms.tEquirect.value=t;const o=new Ye(s,r),a=t.minFilter;return t.minFilter===Ti&&(t.minFilter=Bn),new ff(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Ct extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hd={type:"move"};class Oo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const g of e.hand.values()){const v=t.getJointPose(g,n),p=this._getHandJoint(c,g);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}const l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=l.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hd)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class $a{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(e),this.density=t}clone(){return new $a(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Fc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new pt(e),this.near=t,this.far=n}clone(){return new Fc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class pf extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class mf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ca,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const yn=new Z;class Rr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ti(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array),r=Wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Rr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class gf extends oi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Cs;const rr=new Z,Ps=new Z,Ds=new Z,Is=new Ve,or=new Ve,xf=new zt,uo=new Z,ar=new Z,ho=new Z,Cu=new Ve,Cl=new Ve,Pu=new Ve;class Gd extends Zt{constructor(e=new gf){if(super(),this.isSprite=!0,this.type="Sprite",Cs===void 0){Cs=new kt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mf(t,5);Cs.setIndex([0,1,2,0,2,3]),Cs.setAttribute("position",new Rr(n,3,0,!1)),Cs.setAttribute("uv",new Rr(n,2,3,!1))}this.geometry=Cs,this.material=e,this.center=new Ve(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ps.setFromMatrixScale(this.matrixWorld),xf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ds.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ps.multiplyScalar(-Ds.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;fo(uo.set(-.5,-.5,0),Ds,o,Ps,s,r),fo(ar.set(.5,-.5,0),Ds,o,Ps,s,r),fo(ho.set(.5,.5,0),Ds,o,Ps,s,r),Cu.set(0,0),Cl.set(1,0),Pu.set(1,1);let a=e.ray.intersectTriangle(uo,ar,ho,!1,rr);if(a===null&&(fo(ar.set(-.5,.5,0),Ds,o,Ps,s,r),Cl.set(0,1),a=e.ray.intersectTriangle(uo,ho,ar,!1,rr),a===null))return;const h=e.ray.origin.distanceTo(rr);h<e.near||h>e.far||t.push({distance:h,point:rr.clone(),uv:Rn.getInterpolation(rr,uo,ar,ho,Cu,Cl,Pu,new Ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function fo(i,e,t,n,s,r){Is.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(or.x=r*Is.x-s*Is.y,or.y=s*Is.x+r*Is.y):or.copy(Is),i.copy(e),i.x+=or.x,i.y+=or.y,i.applyMatrix4(xf)}class Zs extends mn{constructor(e=null,t=1,n=1,s,r,o,a,h,c=Sn,l=Sn,u,f){super(null,o,a,h,c,l,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ic extends gn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ls=new zt,Du=new zt,po=[],Iu=new ri,Wd=new zt,lr=new Ye,cr=new Wi;class Fn extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ic(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),Iu.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(Iu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),cr.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(n),e.ray.intersectsSphere(cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),Du.multiplyMatrices(n,Ls),lr.matrixWorld=Du,lr.raycast(e,po);for(let o=0,a=po.length;o<a;o++){const h=po[o];h.instanceId=r,h.object=this,t.push(h)}po.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zs(new Float32Array(s*this.count),s,this.count,Xa,Gn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,h=s*e;r[h]=a,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Pl=new Z,Xd=new Z,qd=new It;class Oi{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Pl.subVectors(n,t).cross(Xd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Pl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||qd.getNormalMatrix(e),s=this.coplanarPoint(Pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ji=new Wi,jd=new Ve(.5,.5),mo=new Z;class Ka{constructor(e=new Oi,t=new Oi,n=new Oi,s=new Oi,r=new Oi,o=new Oi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],h=r[2],c=r[3],l=r[4],u=r[5],f=r[6],d=r[7],m=r[8],g=r[9],v=r[10],p=r[11],M=r[12],E=r[13],S=r[14],N=r[15];if(s[0].setComponents(c-o,d-l,p-m,N-M).normalize(),s[1].setComponents(c+o,d+l,p+m,N+M).normalize(),s[2].setComponents(c+a,d+u,p+g,N+E).normalize(),s[3].setComponents(c-a,d-u,p-g,N-E).normalize(),n)s[4].setComponents(h,f,v,S).normalize(),s[5].setComponents(c-h,d-f,p-v,N-S).normalize();else if(s[4].setComponents(c-h,d-f,p-v,N-S).normalize(),t===ii)s[5].setComponents(c+h,d+f,p+v,N+S).normalize();else if(t===br)s[5].setComponents(h,f,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);const t=jd.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(mo.x=s.normal.x>0?e.max.x:e.min.x,mo.y=s.normal.y>0?e.max.y:e.min.y,mo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Or extends oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Da=new Z,Ia=new Z,Lu=new zt,ur=new Fr,go=new Wi,Dl=new Z,Uu=new Z;class vf extends Zt{constructor(e=new kt,t=new Or){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Da.fromBufferAttribute(t,s-1),Ia.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Da.distanceTo(Ia);e.setAttribute("lineDistance",new Pt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(s),go.radius+=r,e.ray.intersectsSphere(go)===!1)return;Lu.copy(s).invert(),ur.copy(e.ray).applyMatrix4(Lu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,c=this.isLineSegments?2:1,l=n.index,f=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let g=d,v=m-1;g<v;g+=c){const p=l.getX(g),M=l.getX(g+1),E=xo(this,e,ur,h,p,M,g);E&&t.push(E)}if(this.isLineLoop){const g=l.getX(m-1),v=l.getX(d),p=xo(this,e,ur,h,g,v,m-1);p&&t.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=d,v=m-1;g<v;g+=c){const p=xo(this,e,ur,h,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=xo(this,e,ur,h,m-1,d,m-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function xo(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(Da.fromBufferAttribute(a,s),Ia.fromBufferAttribute(a,r),t.distanceSqToSegment(Da,Ia,Dl,Uu)>n)return;Dl.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Dl);if(!(c<e.near||c>e.far))return{distance:c,point:Uu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Nu=new Z,zu=new Z;class Qa extends vf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Nu.fromBufferAttribute(t,s),zu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Nu.distanceTo(zu);e.setAttribute("lineDistance",new Pt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Oc extends oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Fu=new zt,sc=new Fr,vo=new Wi,_o=new Z;class _f extends Zt{constructor(e=new kt,t=new Oc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,e.ray.intersectsSphere(vo)===!1)return;Fu.copy(s).invert(),sc.copy(e.ray).applyMatrix4(Fu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,g=d;m<g;m++){const v=c.getX(m);_o.fromBufferAttribute(u,v),Ou(_o,v,h,s,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,g=d;m<g;m++)_o.fromBufferAttribute(u,m),Ou(_o,m,h,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ou(i,e,t,n,s,r,o){const a=sc.distanceSqToPoint(i);if(a<t){const h=new Z;sc.closestPointToPoint(i,h),h.applyMatrix4(n);const c=s.ray.origin.distanceTo(h);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Mn extends mn{constructor(e,t,n,s,r,o,a,h,c){super(e,t,n,s,r,o,a,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class el extends mn{constructor(e,t,n=ki,s,r,o,a=Sn,h=Sn,c,l=Ws,u=1){if(l!==Ws&&l!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,s,r,o,a,h,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Za(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Bc extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Vc extends kt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],h=[],c=[],l=t/2,u=Math.PI/2*e,f=t,d=2*u+f,m=n*2+r,g=s+1,v=new Z,p=new Z;for(let M=0;M<=m;M++){let E=0,S=0,N=0,P=0;if(M<=n){const T=M/n,A=T*Math.PI/2;S=-l-e*Math.cos(A),N=e*Math.sin(A),P=-e*Math.cos(A),E=T*u}else if(M<=n+r){const T=(M-n)/r;S=-l+T*t,N=e,P=0,E=u+T*f}else{const T=(M-n-r)/n,A=T*Math.PI/2;S=l+e*Math.sin(A),N=e*Math.cos(A),P=e*Math.sin(A),E=u+f+T*u}const O=Math.max(0,Math.min(1,E/d));let L=0;M===0?L=.5/s:M===m&&(L=-.5/s);for(let T=0;T<=s;T++){const A=T/s,H=A*Math.PI*2,ne=Math.sin(H),se=Math.cos(H);p.x=-N*se,p.y=S,p.z=N*ne,a.push(p.x,p.y,p.z),v.set(-N*se,P,N*ne),v.normalize(),h.push(v.x,v.y,v.z),c.push(A+L,O)}if(M>0){const T=(M-1)*g;for(let A=0;A<s;A++){const H=T+A,ne=T+A+1,se=M*g+A,ce=M*g+A+1;o.push(H,ne,se),o.push(ne,ce,se)}}}this.setIndex(o),this.setAttribute("position",new Pt(a,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ks extends kt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],h=[],c=new Z,l=new Ve;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),l.x=(o[f]/e+1)/2,l.y=(o[f+1]/e+1)/2,h.push(l.x,l.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Pt(o,3)),this.setAttribute("normal",new Pt(a,3)),this.setAttribute("uv",new Pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ks(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class nn extends kt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};const c=this;s=Math.floor(s),r=Math.floor(r);const l=[],u=[],f=[],d=[];let m=0;const g=[],v=n/2;let p=0;M(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(l),this.setAttribute("position",new Pt(u,3)),this.setAttribute("normal",new Pt(f,3)),this.setAttribute("uv",new Pt(d,2));function M(){const S=new Z,N=new Z;let P=0;const O=(t-e)/n;for(let L=0;L<=r;L++){const T=[],A=L/r,H=A*(t-e)+e;for(let ne=0;ne<=s;ne++){const se=ne/s,ce=se*h+a,ue=Math.sin(ce),me=Math.cos(ce);N.x=H*ue,N.y=-A*n+v,N.z=H*me,u.push(N.x,N.y,N.z),S.set(ue,O,me).normalize(),f.push(S.x,S.y,S.z),d.push(se,1-A),T.push(m++)}g.push(T)}for(let L=0;L<s;L++)for(let T=0;T<r;T++){const A=g[T][L],H=g[T+1][L],ne=g[T+1][L+1],se=g[T][L+1];(e>0||T!==0)&&(l.push(A,H,se),P+=3),(t>0||T!==r-1)&&(l.push(H,ne,se),P+=3)}c.addGroup(p,P,0),p+=P}function E(S){const N=m,P=new Ve,O=new Z;let L=0;const T=S===!0?e:t,A=S===!0?1:-1;for(let ne=1;ne<=s;ne++)u.push(0,v*A,0),f.push(0,A,0),d.push(.5,.5),m++;const H=m;for(let ne=0;ne<=s;ne++){const ce=ne/s*h+a,ue=Math.cos(ce),me=Math.sin(ce);O.x=T*me,O.y=v*A,O.z=T*ue,u.push(O.x,O.y,O.z),f.push(0,A,0),P.x=ue*.5+.5,P.y=me*.5*A+.5,d.push(P.x,P.y),m++}for(let ne=0;ne<s;ne++){const se=N+ne,ce=H+ne;S===!0?l.push(ce,ce+1,se):l.push(ce+1,ce,se),L+=3}c.addGroup(p,L,S===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ss extends nn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new ss(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Br extends kt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),c(n),l(),this.setAttribute("position",new Pt(r,3)),this.setAttribute("normal",new Pt(r.slice(),3)),this.setAttribute("uv",new Pt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const E=new Z,S=new Z,N=new Z;for(let P=0;P<t.length;P+=3)d(t[P+0],E),d(t[P+1],S),d(t[P+2],N),h(E,S,N,M)}function h(M,E,S,N){const P=N+1,O=[];for(let L=0;L<=P;L++){O[L]=[];const T=M.clone().lerp(S,L/P),A=E.clone().lerp(S,L/P),H=P-L;for(let ne=0;ne<=H;ne++)ne===0&&L===P?O[L][ne]=T:O[L][ne]=T.clone().lerp(A,ne/H)}for(let L=0;L<P;L++)for(let T=0;T<2*(P-L)-1;T++){const A=Math.floor(T/2);T%2===0?(f(O[L][A+1]),f(O[L+1][A]),f(O[L][A])):(f(O[L][A+1]),f(O[L+1][A+1]),f(O[L+1][A]))}}function c(M){const E=new Z;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(M),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function l(){const M=new Z;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];const S=v(M)/2/Math.PI+.5,N=p(M)/Math.PI+.5;o.push(S,1-N)}m(),u()}function u(){for(let M=0;M<o.length;M+=6){const E=o[M+0],S=o[M+2],N=o[M+4],P=Math.max(E,S,N),O=Math.min(E,S,N);P>.9&&O<.1&&(E<.2&&(o[M+0]+=1),S<.2&&(o[M+2]+=1),N<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,E){const S=M*3;E.x=e[S+0],E.y=e[S+1],E.z=e[S+2]}function m(){const M=new Z,E=new Z,S=new Z,N=new Z,P=new Ve,O=new Ve,L=new Ve;for(let T=0,A=0;T<r.length;T+=9,A+=6){M.set(r[T+0],r[T+1],r[T+2]),E.set(r[T+3],r[T+4],r[T+5]),S.set(r[T+6],r[T+7],r[T+8]),P.set(o[A+0],o[A+1]),O.set(o[A+2],o[A+3]),L.set(o[A+4],o[A+5]),N.copy(M).add(E).add(S).divideScalar(3);const H=v(N);g(P,A+0,M,H),g(O,A+2,E,H),g(L,A+4,S,H)}}function g(M,E,S,N){N<0&&M.x===1&&(o[E]=M.x-1),S.x===0&&S.z===0&&(o[E]=N/2/Math.PI+.5)}function v(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Br(e.vertices,e.indices,e.radius,e.details)}}const Mo=new Z,So=new Z,Il=new Z,yo=new Rn;class Yd extends kt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(Bs*t),o=e.getIndex(),a=e.getAttribute("position"),h=o?o.count:a.count,c=[0,0,0],l=["a","b","c"],u=new Array(3),f={},d=[];for(let m=0;m<h;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);const{a:g,b:v,c:p}=yo;if(g.fromBufferAttribute(a,c[0]),v.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),yo.getNormal(Il),u[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){const E=(M+1)%3,S=u[M],N=u[E],P=yo[l[M]],O=yo[l[E]],L=`${S}_${N}`,T=`${N}_${S}`;T in f&&f[T]?(Il.dot(f[T].normal)<=r&&(d.push(P.x,P.y,P.z),d.push(O.x,O.y,O.z)),f[T]=null):L in f||(f[L]={index0:c[M],index1:c[E],normal:Il.clone()})}}for(const m in f)if(f[m]){const{index0:g,index1:v}=f[m];Mo.fromBufferAttribute(a,g),So.fromBufferAttribute(a,v),d.push(Mo.x,Mo.y,Mo.z),d.push(So.x,So.y,So.z)}this.setAttribute("position",new Pt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class li{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,h=r-1,c;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);const l=n[s],f=n[s+1]-l,d=(o-l)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),h=t||(o.isVector2?new Ve:new Z);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new Z,s=[],r=[],o=[],a=new Z,h=new zt;for(let d=0;d<=e;d++){const m=d/e;s[d]=this.getTangentAt(m,new Z)}r[0]=new Z,o[0]=new Z;let c=Number.MAX_VALUE;const l=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Ut(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ut(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(h.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class tl extends li{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(e,t=new Ve){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let h=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=h-this.aX,d=c-this.aY;h=f*l-d*u+this.aX,c=f*u+d*l+this.aY}return n.set(h,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Mf extends tl{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function kc(){let i=0,e=0,t=0,n=0;function s(r,o,a,h){i=r,e=a,t=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,c){s(o,a,c*(a-r),c*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,c,l,u){let f=(o-r)/c-(a-r)/(c+l)+(a-o)/l,d=(a-o)/l-(h-o)/(l+u)+(h-a)/u;f*=l,d*=l,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Eo=new Z,Ll=new kc,Ul=new kc,Nl=new kc;class Sf extends li{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new Z){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let c,l;this.closed||a>0?c=s[(a-1)%r]:(Eo.subVectors(s[0],s[1]).add(s[0]),c=Eo);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(Eo.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Eo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(l),d);g<1e-4&&(g=1),m<1e-4&&(m=g),v<1e-4&&(v=g),Ll.initNonuniformCatmullRom(c.x,u.x,f.x,l.x,m,g,v),Ul.initNonuniformCatmullRom(c.y,u.y,f.y,l.y,m,g,v),Nl.initNonuniformCatmullRom(c.z,u.z,f.z,l.z,m,g,v)}else this.curveType==="catmullrom"&&(Ll.initCatmullRom(c.x,u.x,f.x,l.x,this.tension),Ul.initCatmullRom(c.y,u.y,f.y,l.y,this.tension),Nl.initCatmullRom(c.z,u.z,f.z,l.z,this.tension));return n.set(Ll.calc(h),Ul.calc(h),Nl.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Bu(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,h=i*a;return(2*t-2*n+r+o)*h+(-3*t+3*n-2*r-o)*a+r*i+t}function Zd(i,e){const t=1-i;return t*t*e}function Jd(i,e){return 2*(1-i)*i*e}function $d(i,e){return i*i*e}function Mr(i,e,t,n){return Zd(i,e)+Jd(i,t)+$d(i,n)}function Kd(i,e){const t=1-i;return t*t*t*e}function Qd(i,e){const t=1-i;return 3*t*t*i*e}function ep(i,e){return 3*(1-i)*i*i*e}function tp(i,e){return i*i*i*e}function Sr(i,e,t,n,s){return Kd(i,e)+Qd(i,t)+ep(i,n)+tp(i,s)}class Hc extends li{constructor(e=new Ve,t=new Ve,n=new Ve,s=new Ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ve){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(e,s.x,r.x,o.x,a.x),Sr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yf extends li{constructor(e=new Z,t=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Z){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(e,s.x,r.x,o.x,a.x),Sr(e,s.y,r.y,o.y,a.y),Sr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Gc extends li{constructor(e=new Ve,t=new Ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ve){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ef extends li{constructor(e=new Z,t=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Z){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wc extends li{constructor(e=new Ve,t=new Ve,n=new Ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ve){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Mr(e,s.x,r.x,o.x),Mr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xc extends li{constructor(e=new Z,t=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Z){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Mr(e,s.x,r.x,o.x),Mr(e,s.y,r.y,o.y),Mr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qc extends li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ve){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,h=s[o===0?o:o-1],c=s[o],l=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Bu(a,h.x,c.x,l.x,u.x),Bu(a,h.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ve().fromArray(s))}return this}}var La=Object.freeze({__proto__:null,ArcCurve:Mf,CatmullRomCurve3:Sf,CubicBezierCurve:Hc,CubicBezierCurve3:yf,EllipseCurve:tl,LineCurve:Gc,LineCurve3:Ef,QuadraticBezierCurve:Wc,QuadraticBezierCurve3:Xc,SplineCurve:qc});class bf extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new La[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],h=a.getLength(),c=h===0?0:1-o/h;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,h=o.getPoints(a);for(let c=0;c<h.length;c++){const l=h[c];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new La[s.type]().fromJSON(s))}return this}}class Ua extends bf{constructor(e){super(),this.type="Path",this.currentPoint=new Ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Gc(this.currentPoint.clone(),new Ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Wc(this.currentPoint.clone(),new Ve(e,t),new Ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new Hc(this.currentPoint.clone(),new Ve(e,t),new Ve(n,s),new Ve(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new qc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+a,t+h,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,h){const c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,s,r,o,a,h),this}absellipse(e,t,n,s,r,o,a,h){const c=new tl(e,t,n,s,r,o,a,h);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Vi extends Ua{constructor(e){super(e),this.uuid=di(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Ua().fromJSON(s))}return this}}function np(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Tf(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,h,c;if(n&&(r=ap(i,e,r,t)),i.length>80*t){a=1/0,h=1/0;let l=-1/0,u=-1/0;for(let f=t;f<s;f+=t){const d=i[f],m=i[f+1];d<a&&(a=d),m<h&&(h=m),d>l&&(l=d),m>u&&(u=m)}c=Math.max(l-a,u-h),c=c!==0?32767/c:0}return Cr(r,o,t,a,h,c,0),o}function Tf(i,e,t,n,s){let r;if(s===vp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Vu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Vu(o/n|0,i[o],i[o+1],r);return r&&qs(r,r.next)&&(Dr(r),r=r.next),r}function ds(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(qs(t,t.next)||Kt(t.prev,t,t.next)===0)){if(Dr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Cr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&fp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const h=i.prev,c=i.next;if(r?sp(i,n,s,r):ip(i)){e.push(h.i,i.i,c.i),Dr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=rp(ds(i),e),Cr(i,e,t,n,s,r,2)):o===2&&op(i,e,t,n,s,r):Cr(ds(i),e,t,n,s,r,1);break}}}function ip(i){const e=i.prev,t=i,n=i.next;if(Kt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,h=t.y,c=n.y,l=Math.min(s,r,o),u=Math.min(a,h,c),f=Math.max(s,r,o),d=Math.max(a,h,c);let m=n.next;for(;m!==e;){if(m.x>=l&&m.x<=f&&m.y>=u&&m.y<=d&&dr(s,a,r,h,o,c,m.x,m.y)&&Kt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function sp(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Kt(s,r,o)>=0)return!1;const a=s.x,h=r.x,c=o.x,l=s.y,u=r.y,f=o.y,d=Math.min(a,h,c),m=Math.min(l,u,f),g=Math.max(a,h,c),v=Math.max(l,u,f),p=rc(d,m,e,t,n),M=rc(g,v,e,t,n);let E=i.prevZ,S=i.nextZ;for(;E&&E.z>=p&&S&&S.z<=M;){if(E.x>=d&&E.x<=g&&E.y>=m&&E.y<=v&&E!==s&&E!==o&&dr(a,l,h,u,c,f,E.x,E.y)&&Kt(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=d&&S.x<=g&&S.y>=m&&S.y<=v&&S!==s&&S!==o&&dr(a,l,h,u,c,f,S.x,S.y)&&Kt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=p;){if(E.x>=d&&E.x<=g&&E.y>=m&&E.y<=v&&E!==s&&E!==o&&dr(a,l,h,u,c,f,E.x,E.y)&&Kt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=M;){if(S.x>=d&&S.x<=g&&S.y>=m&&S.y<=v&&S!==s&&S!==o&&dr(a,l,h,u,c,f,S.x,S.y)&&Kt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function rp(i,e){let t=i;do{const n=t.prev,s=t.next.next;!qs(n,s)&&Af(n,t,t.next,s)&&Pr(n,s)&&Pr(s,n)&&(e.push(n.i,t.i,s.i),Dr(t),Dr(t.next),t=i=s),t=t.next}while(t!==i);return ds(t)}function op(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mp(o,a)){let h=Rf(o,a);o=ds(o,o.next),h=ds(h,h.next),Cr(o,e,t,n,s,r,0),Cr(h,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ap(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,h=r<o-1?e[r+1]*n:i.length,c=Tf(i,a,h,n,!1);c===c.next&&(c.steiner=!0),s.push(pp(c))}s.sort(lp);for(let r=0;r<s.length;r++)t=cp(s[r],t);return t}function lp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function cp(i,e){const t=up(i,e);if(!t)return e;const n=Rf(t,i);return ds(n,n.next),ds(t,t.next)}function up(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(qs(i,t))return t;do{if(qs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,h=o.x,c=o.y;let l=1/0;t=o;do{if(n>=t.x&&t.x>=h&&n!==t.x&&wf(s<c?n:r,s,h,c,s<c?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);Pr(t,i)&&(u<l||u===l&&(t.x>o.x||t.x===o.x&&hp(o,t)))&&(o=t,l=u)}t=t.next}while(t!==a);return o}function hp(i,e){return Kt(i.prev,i,e.prev)<0&&Kt(e.next,i,i.next)<0}function fp(i,e,t,n){let s=i;do s.z===0&&(s.z=rc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dp(s)}function dp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let h=t;for(;a>0||h>0&&o;)a!==0&&(h===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function rc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function pp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function wf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function dr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&wf(i,e,t,n,s,r,o,a)}function mp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!gp(i,e)&&(Pr(i,e)&&Pr(e,i)&&xp(i,e)&&(Kt(i.prev,i,e.prev)||Kt(i,e.prev,e))||qs(i,e)&&Kt(i.prev,i,i.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function qs(i,e){return i.x===e.x&&i.y===e.y}function Af(i,e,t,n){const s=To(Kt(i,e,t)),r=To(Kt(i,e,n)),o=To(Kt(t,n,i)),a=To(Kt(t,n,e));return!!(s!==r&&o!==a||s===0&&bo(i,t,e)||r===0&&bo(i,n,e)||o===0&&bo(t,i,n)||a===0&&bo(t,e,n))}function bo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function To(i){return i>0?1:i<0?-1:0}function gp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Af(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Pr(i,e){return Kt(i.prev,i,i.next)<0?Kt(i,e,i.next)>=0&&Kt(i,i.prev,e)>=0:Kt(i,e,i.prev)<0||Kt(i,i.next,e)<0}function xp(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Rf(i,e){const t=oc(i.i,i.x,i.y),n=oc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Vu(i,e,t,n){const s=oc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Dr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function oc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class _p{static triangulate(e,t,n=2){return np(e,t,n)}}class rs{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return rs.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];ku(e),Hu(n,e);let o=e.length;t.forEach(ku);for(let h=0;h<t.length;h++)s.push(o),o+=t[h].length,Hu(n,t[h]);const a=_p.triangulate(n,s);for(let h=0;h<a.length;h+=3)r.push(a.slice(h,h+3));return r}}function ku(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Hu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class wi extends kt{constructor(e=new Vi([new Ve(.5,.5),new Ve(-.5,.5),new Ve(-.5,-.5),new Ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,h=e.length;a<h;a++){const c=e[a];o(c)}this.setAttribute("position",new Pt(s,3)),this.setAttribute("uv",new Pt(r,2)),this.computeVertexNormals();function o(a){const h=[],c=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Mp;let E,S=!1,N,P,O,L;p&&(E=p.getSpacedPoints(l),S=!0,f=!1,N=p.computeFrenetFrames(l,!1),P=new Z,O=new Z,L=new Z),f||(v=0,d=0,m=0,g=0);const T=a.extractPoints(c);let A=T.shape;const H=T.holes;if(!rs.isClockWise(A)){A=A.reverse();for(let Ae=0,ge=H.length;Ae<ge;Ae++){const ve=H[Ae];rs.isClockWise(ve)&&(H[Ae]=ve.reverse())}}function se(Ae){const ve=10000000000000001e-36;let be=Ae[0];for(let Re=1;Re<=Ae.length;Re++){const Fe=Re%Ae.length,We=Ae[Fe],mt=We.x-be.x,vt=We.y-be.y,I=mt*mt+vt*vt,w=Math.max(Math.abs(We.x),Math.abs(We.y),Math.abs(be.x),Math.abs(be.y)),re=ve*w*w;if(I<=re){Ae.splice(Fe,1),Re--;continue}be=We}}se(A),H.forEach(se);const ce=H.length,ue=A;for(let Ae=0;Ae<ce;Ae++){const ge=H[Ae];A=A.concat(ge)}function me(Ae,ge,ve){return ge||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ae.clone().addScaledVector(ge,ve)}const Le=A.length;function ae(Ae,ge,ve){let be,Re,Fe;const We=Ae.x-ge.x,mt=Ae.y-ge.y,vt=ve.x-Ae.x,I=ve.y-Ae.y,w=We*We+mt*mt,re=We*I-mt*vt;if(Math.abs(re)>Number.EPSILON){const U=Math.sqrt(w),oe=Math.sqrt(vt*vt+I*I),ee=ge.x-mt/U,Pe=ge.y+We/U,de=ve.x-I/oe,Ie=ve.y+vt/oe,b=((de-ee)*I-(Ie-Pe)*vt)/(We*I-mt*vt);be=ee+We*b-Ae.x,Re=Pe+mt*b-Ae.y;const R=be*be+Re*Re;if(R<=2)return new Ve(be,Re);Fe=Math.sqrt(R/2)}else{let U=!1;We>Number.EPSILON?vt>Number.EPSILON&&(U=!0):We<-Number.EPSILON?vt<-Number.EPSILON&&(U=!0):Math.sign(mt)===Math.sign(I)&&(U=!0),U?(be=-mt,Re=We,Fe=Math.sqrt(w)):(be=We,Re=mt,Fe=Math.sqrt(w/2))}return new Ve(be/Fe,Re/Fe)}const ye=[];for(let Ae=0,ge=ue.length,ve=ge-1,be=Ae+1;Ae<ge;Ae++,ve++,be++)ve===ge&&(ve=0),be===ge&&(be=0),ye[Ae]=ae(ue[Ae],ue[ve],ue[be]);const Ue=[];let Ge,Me=ye.concat();for(let Ae=0,ge=ce;Ae<ge;Ae++){const ve=H[Ae];Ge=[];for(let be=0,Re=ve.length,Fe=Re-1,We=be+1;be<Re;be++,Fe++,We++)Fe===Re&&(Fe=0),We===Re&&(We=0),Ge[be]=ae(ve[be],ve[Fe],ve[We]);Ue.push(Ge),Me=Me.concat(Ge)}let De;if(v===0)De=rs.triangulateShape(ue,H);else{const Ae=[],ge=[];for(let ve=0;ve<v;ve++){const be=ve/v,Re=d*Math.cos(be*Math.PI/2),Fe=m*Math.sin(be*Math.PI/2)+g;for(let We=0,mt=ue.length;We<mt;We++){const vt=me(ue[We],ye[We],Fe);Se(vt.x,vt.y,-Re),be===0&&Ae.push(vt)}for(let We=0,mt=ce;We<mt;We++){const vt=H[We];Ge=Ue[We];const I=[];for(let w=0,re=vt.length;w<re;w++){const U=me(vt[w],Ge[w],Fe);Se(U.x,U.y,-Re),be===0&&I.push(U)}be===0&&ge.push(I)}}De=rs.triangulateShape(Ae,ge)}const ot=De.length,Qe=m+g;for(let Ae=0;Ae<Le;Ae++){const ge=f?me(A[Ae],Me[Ae],Qe):A[Ae];S?(O.copy(N.normals[0]).multiplyScalar(ge.x),P.copy(N.binormals[0]).multiplyScalar(ge.y),L.copy(E[0]).add(O).add(P),Se(L.x,L.y,L.z)):Se(ge.x,ge.y,0)}for(let Ae=1;Ae<=l;Ae++)for(let ge=0;ge<Le;ge++){const ve=f?me(A[ge],Me[ge],Qe):A[ge];S?(O.copy(N.normals[Ae]).multiplyScalar(ve.x),P.copy(N.binormals[Ae]).multiplyScalar(ve.y),L.copy(E[Ae]).add(O).add(P),Se(L.x,L.y,L.z)):Se(ve.x,ve.y,u/l*Ae)}for(let Ae=v-1;Ae>=0;Ae--){const ge=Ae/v,ve=d*Math.cos(ge*Math.PI/2),be=m*Math.sin(ge*Math.PI/2)+g;for(let Re=0,Fe=ue.length;Re<Fe;Re++){const We=me(ue[Re],ye[Re],be);Se(We.x,We.y,u+ve)}for(let Re=0,Fe=H.length;Re<Fe;Re++){const We=H[Re];Ge=Ue[Re];for(let mt=0,vt=We.length;mt<vt;mt++){const I=me(We[mt],Ge[mt],be);S?Se(I.x,I.y+E[l-1].y,E[l-1].x+ve):Se(I.x,I.y,u+ve)}}}fe(),pe();function fe(){const Ae=s.length/3;if(f){let ge=0,ve=Le*ge;for(let be=0;be<ot;be++){const Re=De[be];Xe(Re[2]+ve,Re[1]+ve,Re[0]+ve)}ge=l+v*2,ve=Le*ge;for(let be=0;be<ot;be++){const Re=De[be];Xe(Re[0]+ve,Re[1]+ve,Re[2]+ve)}}else{for(let ge=0;ge<ot;ge++){const ve=De[ge];Xe(ve[2],ve[1],ve[0])}for(let ge=0;ge<ot;ge++){const ve=De[ge];Xe(ve[0]+Le*l,ve[1]+Le*l,ve[2]+Le*l)}}n.addGroup(Ae,s.length/3-Ae,0)}function pe(){const Ae=s.length/3;let ge=0;ke(ue,ge),ge+=ue.length;for(let ve=0,be=H.length;ve<be;ve++){const Re=H[ve];ke(Re,ge),ge+=Re.length}n.addGroup(Ae,s.length/3-Ae,1)}function ke(Ae,ge){let ve=Ae.length;for(;--ve>=0;){const be=ve;let Re=ve-1;Re<0&&(Re=Ae.length-1);for(let Fe=0,We=l+v*2;Fe<We;Fe++){const mt=Le*Fe,vt=Le*(Fe+1),I=ge+be+mt,w=ge+Re+mt,re=ge+Re+vt,U=ge+be+vt;ft(I,w,re,U)}}}function Se(Ae,ge,ve){h.push(Ae),h.push(ge),h.push(ve)}function Xe(Ae,ge,ve){At(Ae),At(ge),At(ve);const be=s.length/3,Re=M.generateTopUV(n,s,be-3,be-2,be-1);q(Re[0]),q(Re[1]),q(Re[2])}function ft(Ae,ge,ve,be){At(Ae),At(ge),At(be),At(ge),At(ve),At(be);const Re=s.length/3,Fe=M.generateSideWallUV(n,s,Re-6,Re-3,Re-2,Re-1);q(Fe[0]),q(Fe[1]),q(Fe[3]),q(Fe[1]),q(Fe[2]),q(Fe[3])}function At(Ae){s.push(h[Ae*3+0]),s.push(h[Ae*3+1]),s.push(h[Ae*3+2])}function q(Ae){r.push(Ae.x),r.push(Ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new La[s.type]().fromJSON(s)),new wi(n,e.options)}}const Mp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],h=e[n*3+1],c=e[s*3],l=e[s*3+1];return[new Ve(r,o),new Ve(a,h),new Ve(c,l)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],h=e[t*3+2],c=e[n*3],l=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],g=e[r*3],v=e[r*3+1],p=e[r*3+2];return Math.abs(a-l)<Math.abs(o-c)?[new Ve(o,1-h),new Ve(c,1-u),new Ve(f,1-m),new Ve(g,1-p)]:[new Ve(a,1-h),new Ve(l,1-u),new Ve(d,1-m),new Ve(v,1-p)]}};function Sp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ir extends Br{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ir(e.radius,e.detail)}}class jc extends Br{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new jc(e.radius,e.detail)}}class rn extends kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),h=Math.floor(s),c=a+1,l=h+1,u=e/a,f=t/h,d=[],m=[],g=[],v=[];for(let p=0;p<l;p++){const M=p*f-o;for(let E=0;E<c;E++){const S=E*u-r;m.push(S,-M,0),g.push(0,0,1),v.push(E/a),v.push(1-p/h)}}for(let p=0;p<h;p++)for(let M=0;M<a;M++){const E=M+c*p,S=M+c*(p+1),N=M+1+c*(p+1),P=M+1+c*p;d.push(E,S,P),d.push(S,N,P)}this.setIndex(d),this.setAttribute("position",new Pt(m,3)),this.setAttribute("normal",new Pt(g,3)),this.setAttribute("uv",new Pt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Lr extends kt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],h=[],c=[],l=[];let u=e;const f=(t-e)/s,d=new Z,m=new Ve;for(let g=0;g<=s;g++){for(let v=0;v<=n;v++){const p=r+v/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),h.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,l.push(m.x,m.y)}u+=f}for(let g=0;g<s;g++){const v=g*(n+1);for(let p=0;p<n;p++){const M=p+v,E=M,S=M+n+1,N=M+n+2,P=M+1;a.push(E,S,P),a.push(S,N,P)}}this.setIndex(a),this.setAttribute("position",new Pt(h,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class fi extends kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const h=Math.min(o+a,Math.PI);let c=0;const l=[],u=new Z,f=new Z,d=[],m=[],g=[],v=[];for(let p=0;p<=n;p++){const M=[],E=p/n;let S=0;p===0&&o===0?S=.5/t:p===n&&h===Math.PI&&(S=-.5/t);for(let N=0;N<=t;N++){const P=N/t;u.x=-e*Math.cos(s+P*r)*Math.sin(o+E*a),u.y=e*Math.cos(o+E*a),u.z=e*Math.sin(s+P*r)*Math.sin(o+E*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),v.push(P+S,1-E),M.push(c++)}l.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const E=l[p][M+1],S=l[p][M],N=l[p+1][M],P=l[p+1][M+1];(p!==0||o>0)&&d.push(E,S,P),(p!==n-1||h<Math.PI)&&d.push(S,N,P)}this.setIndex(d),this.setAttribute("position",new Pt(m,3)),this.setAttribute("normal",new Pt(g,3)),this.setAttribute("uv",new Pt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ur extends kt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],h=[],c=[],l=new Z,u=new Z,f=new Z;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const g=m/s*r,v=d/n*Math.PI*2;u.x=(e+t*Math.cos(v))*Math.cos(g),u.y=(e+t*Math.cos(v))*Math.sin(g),u.z=t*Math.sin(v),a.push(u.x,u.y,u.z),l.x=e*Math.cos(g),l.y=e*Math.sin(g),f.subVectors(u,l).normalize(),h.push(f.x,f.y,f.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const g=(s+1)*d+m-1,v=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,M=(s+1)*d+m;o.push(g,v,M),o.push(v,p,M)}this.setIndex(o),this.setAttribute("position",new Pt(a,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ur(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Yc extends kt{constructor(e=new Xc(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new Z,h=new Z,c=new Ve;let l=new Z;const u=[],f=[],d=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new Pt(u,3)),this.setAttribute("normal",new Pt(f,3)),this.setAttribute("uv",new Pt(d,2));function g(){for(let E=0;E<t;E++)v(E);v(r===!1?t:0),M(),p()}function v(E){l=e.getPointAt(E/t,l);const S=o.normals[E],N=o.binormals[E];for(let P=0;P<=s;P++){const O=P/s*Math.PI*2,L=Math.sin(O),T=-Math.cos(O);h.x=T*S.x+L*N.x,h.y=T*S.y+L*N.y,h.z=T*S.z+L*N.z,h.normalize(),f.push(h.x,h.y,h.z),a.x=l.x+n*h.x,a.y=l.y+n*h.y,a.z=l.z+n*h.z,u.push(a.x,a.y,a.z)}}function p(){for(let E=1;E<=t;E++)for(let S=1;S<=s;S++){const N=(s+1)*(E-1)+(S-1),P=(s+1)*E+(S-1),O=(s+1)*E+S,L=(s+1)*(E-1)+S;m.push(N,P,L),m.push(P,O,L)}}function M(){for(let E=0;E<=t;E++)for(let S=0;S<=s;S++)c.x=E/t,c.y=S/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Yc(new La[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Cf extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class en extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zr,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wn extends en{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Pf extends oi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zr,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Df extends oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zr,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class If extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Lf extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class nl extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class yp extends nl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const zl=new zt,Gu=new Z,Wu=new Z;class Uf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ka,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gu),Wu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wu),t.updateMatrixWorld(),zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Xu=new zt,hr=new Z,Fl=new Z;class Ep extends Uf{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ve(4,2),this._viewportCount=6,this._viewports=[new qt(2,1,1,1),new qt(0,1,1,1),new qt(3,1,1,1),new qt(1,1,1,1),new qt(3,0,1,1),new qt(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),hr.setFromMatrixPosition(e.matrixWorld),n.position.copy(hr),Fl.copy(n.position),Fl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Fl),n.updateMatrixWorld(),s.makeTranslation(-hr.x,-hr.y,-hr.z),Xu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xu,n.coordinateSystem,n.reversedDepth)}}class Zc extends nl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ep}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class il extends Nc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,h=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=l*this.view.offsetY,h=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class bp extends Uf{constructor(){super(new il(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tp extends nl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new bp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Nf extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class zf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const qu=new zt;class wp{constructor(e,t,n=0,s=1/0){this.ray=new Fr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ja,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return qu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qu),this}intersectObject(e,t=!0,n=[]){return ac(e,this,n,t),n.sort(ju),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ac(e[s],this,n,t);return n.sort(ju),n}}function ju(i,e){return i.distance-e.distance}function ac(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)ac(r[o],e,t,!0)}}class Ap{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ut(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ut(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Rp extends Qa{constructor(e=10,t=10,n=4473924,s=8947848){n=new pt(n),s=new pt(s);const r=t/2,o=e/t,a=e/2,h=[],c=[];for(let f=0,d=0,m=-a;f<=t;f++,m+=o){h.push(-a,0,m,a,0,m),h.push(m,0,-a,m,0,a);const g=f===r?n:s;g.toArray(c,d),d+=3,g.toArray(c,d),d+=3,g.toArray(c,d),d+=3,g.toArray(c,d),d+=3}const l=new kt;l.setAttribute("position",new Pt(h,3)),l.setAttribute("color",new Pt(c,3));const u=new Or({vertexColors:!0,toneMapped:!1});super(l,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const wo=new ri;class Cp extends Qa{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new kt;r.setIndex(new gn(n,1)),r.setAttribute("position",new gn(s,3)),super(r,new Or({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&wo.setFromObject(this.object),wo.isEmpty())return;const e=wo.min,t=wo.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Pp extends Gi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Yu(i,e,t,n){const s=Dp(n);switch(t){case Ac:return i*e;case Xa:return i*e/s.components*s.byteLength;case qa:return i*e/s.components*s.byteLength;case Cc:return i*e*2/s.components*s.byteLength;case ja:return i*e*2/s.components*s.byteLength;case Rc:return i*e*3/s.components*s.byteLength;case Cn:return i*e*4/s.components*s.byteLength;case Ya:return i*e*4/s.components*s.byteLength;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xr:case vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case na:case sa:return Math.max(i,16)*Math.max(e,8)/4;case ta:case ia:return Math.max(i,8)*Math.max(e,8)/2;case ra:case oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ca:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ua:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ha:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case da:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ma:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ga:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case va:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _a:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ma:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ya:case Ea:case ba:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ta:case wa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Aa:case Ra:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dp(i){switch(i){case Xn:case Ec:return{byteLength:1,components:1};case Gs:case bc:case Vn:return{byteLength:2,components:1};case Ga:case Wa:return{byteLength:2,components:4};case ki:case Ha:case Gn:return{byteLength:4,components:1};case Tc:case wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ff(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ip(i){const e=new WeakMap;function t(a,h){const c=a.array,l=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,c,l),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,h,c){const l=h.array,u=h.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,l);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],g=u[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const g=u[d];i.bufferSubData(c,g.start*l.BYTES_PER_ELEMENT,l,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const h=e.get(a);h&&(i.deleteBuffer(h.buffer),e.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=e.get(a);(!l||l.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,h));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,h),c.version=a.version}}return{get:s,remove:r,update:o}}var Lp=`#ifdef USE_ALPHAHASH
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
#endif`,jp=`#ifdef USE_BUMPMAP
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`#ifdef USE_MORPHTARGETS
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
}`,j0=`uniform vec3 diffuse;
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
}`,Y0=`#define LAMBERT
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
}`,e1=`#define PHONG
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
}`,t1=`#define PHONG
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
}`,n1=`#define STANDARD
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
}`,i1=`#define STANDARD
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
}`,s1=`#define TOON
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
}`,r1=`#define TOON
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
}`,o1=`uniform float size;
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
}`,a1=`uniform vec3 diffuse;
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
}`,l1=`#include <common>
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
}`,c1=`uniform vec3 color;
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
}`,u1=`uniform float rotation;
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
}`,h1=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:Lp,alphahash_pars_fragment:Up,alphamap_fragment:Np,alphamap_pars_fragment:zp,alphatest_fragment:Fp,alphatest_pars_fragment:Op,aomap_fragment:Bp,aomap_pars_fragment:Vp,batching_pars_vertex:kp,batching_vertex:Hp,begin_vertex:Gp,beginnormal_vertex:Wp,bsdfs:Xp,iridescence_fragment:qp,bumpmap_pars_fragment:jp,clipping_planes_fragment:Yp,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:$p,color_fragment:Kp,color_pars_fragment:Qp,color_pars_vertex:em,color_vertex:tm,common:nm,cube_uv_reflection_fragment:im,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:om,emissivemap_fragment:am,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:um,envmap_fragment:hm,envmap_common_pars_fragment:fm,envmap_pars_fragment:dm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:Tm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:xm,fog_fragment:vm,fog_pars_fragment:_m,gradientmap_pars_fragment:Mm,lightmap_pars_fragment:Sm,lights_lambert_fragment:ym,lights_lambert_pars_fragment:Em,lights_pars_begin:bm,lights_toon_fragment:wm,lights_toon_pars_fragment:Am,lights_phong_fragment:Rm,lights_phong_pars_fragment:Cm,lights_physical_fragment:Pm,lights_physical_pars_fragment:Dm,lights_fragment_begin:Im,lights_fragment_maps:Lm,lights_fragment_end:Um,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:Fm,logdepthbuf_vertex:Om,map_fragment:Bm,map_pars_fragment:Vm,map_particle_fragment:km,map_particle_pars_fragment:Hm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:jm,morphtarget_pars_vertex:Ym,morphtarget_vertex:Zm,normal_fragment_begin:Jm,normal_fragment_maps:$m,normal_pars_fragment:Km,normal_pars_vertex:Qm,normal_vertex:e0,normalmap_pars_fragment:t0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:s0,iridescence_pars_fragment:r0,opaque_fragment:o0,packing:a0,premultiplied_alpha_fragment:l0,project_vertex:c0,dithering_fragment:u0,dithering_pars_fragment:h0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:p0,shadowmap_pars_vertex:m0,shadowmap_vertex:g0,shadowmask_pars_fragment:x0,skinbase_vertex:v0,skinning_pars_vertex:_0,skinning_vertex:M0,skinnormal_vertex:S0,specularmap_fragment:y0,specularmap_pars_fragment:E0,tonemapping_fragment:b0,tonemapping_pars_fragment:T0,transmission_fragment:w0,transmission_pars_fragment:A0,uv_pars_fragment:R0,uv_pars_vertex:C0,uv_vertex:P0,worldpos_vertex:D0,background_vert:I0,background_frag:L0,backgroundCube_vert:U0,backgroundCube_frag:N0,cube_vert:z0,cube_frag:F0,depth_vert:O0,depth_frag:B0,distanceRGBA_vert:V0,distanceRGBA_frag:k0,equirect_vert:H0,equirect_frag:G0,linedashed_vert:W0,linedashed_frag:X0,meshbasic_vert:q0,meshbasic_frag:j0,meshlambert_vert:Y0,meshlambert_frag:Z0,meshmatcap_vert:J0,meshmatcap_frag:$0,meshnormal_vert:K0,meshnormal_frag:Q0,meshphong_vert:e1,meshphong_frag:t1,meshphysical_vert:n1,meshphysical_frag:i1,meshtoon_vert:s1,meshtoon_frag:r1,points_vert:o1,points_frag:a1,shadow_vert:l1,shadow_frag:c1,sprite_vert:u1,sprite_frag:h1},lt={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},ei={basic:{uniforms:En([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:En([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new pt(0)}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:En([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:En([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:En([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new pt(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:En([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:En([lt.points,lt.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:En([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:En([lt.common,lt.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:En([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:En([lt.sprite,lt.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distanceRGBA:{uniforms:En([lt.common,lt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distanceRGBA_vert,fragmentShader:Lt.distanceRGBA_frag},shadow:{uniforms:En([lt.lights,lt.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};ei.physical={uniforms:En([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};const Ao={r:0,b:0,g:0},$i=new qn,f1=new zt;function d1(i,e,t,n,s,r,o){const a=new pt(0);let h=r===!0?0:1,c,l,u=null,f=0,d=null;function m(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?t:e).get(S)),S}function g(E){let S=!1;const N=m(E);N===null?p(a,h):N&&N.isColor&&(p(N,1),S=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,S){const N=m(S);N&&(N.isCubeTexture||N.mapping===Nr)?(l===void 0&&(l=new Ye(new ai(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Xs(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(P,O,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),$i.copy(S.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),l.material.uniforms.envMap.value=N,l.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(f1.makeRotationFromEuler($i)),l.material.toneMapped=Ot.getTransfer(N.colorSpace)!==Gt,(u!==N||f!==N.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=N,f=N.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):N&&N.isTexture&&(c===void 0&&(c=new Ye(new rn(2,2),new tn({name:"BackgroundMaterial",uniforms:Xs(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=N,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Ot.getTransfer(N.colorSpace)!==Gt,N.matrixAutoUpdate===!0&&N.updateMatrix(),c.material.uniforms.uvTransform.value.copy(N.matrix),(u!==N||f!==N.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=N,f=N.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,S){E.getRGB(Ao,hf(i)),n.buffers.color.setClear(Ao.r,Ao.g,Ao.b,S,o)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),h=S,p(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(E){h=E,p(a,h)},render:g,addToRenderList:v,dispose:M}}function p1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(A,H,ne,se,ce){let ue=!1;const me=u(se,ne,H);r!==me&&(r=me,c(r.object)),ue=d(A,se,ne,ce),ue&&m(A,se,ne,ce),ce!==null&&e.update(ce,i.ELEMENT_ARRAY_BUFFER),(ue||o)&&(o=!1,S(A,H,ne,se),ce!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ce).buffer))}function h(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function l(A){return i.deleteVertexArray(A)}function u(A,H,ne){const se=ne.wireframe===!0;let ce=n[A.id];ce===void 0&&(ce={},n[A.id]=ce);let ue=ce[H.id];ue===void 0&&(ue={},ce[H.id]=ue);let me=ue[se];return me===void 0&&(me=f(h()),ue[se]=me),me}function f(A){const H=[],ne=[],se=[];for(let ce=0;ce<t;ce++)H[ce]=0,ne[ce]=0,se[ce]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:ne,attributeDivisors:se,object:A,attributes:{},index:null}}function d(A,H,ne,se){const ce=r.attributes,ue=H.attributes;let me=0;const Le=ne.getAttributes();for(const ae in Le)if(Le[ae].location>=0){const Ue=ce[ae];let Ge=ue[ae];if(Ge===void 0&&(ae==="instanceMatrix"&&A.instanceMatrix&&(Ge=A.instanceMatrix),ae==="instanceColor"&&A.instanceColor&&(Ge=A.instanceColor)),Ue===void 0||Ue.attribute!==Ge||Ge&&Ue.data!==Ge.data)return!0;me++}return r.attributesNum!==me||r.index!==se}function m(A,H,ne,se){const ce={},ue=H.attributes;let me=0;const Le=ne.getAttributes();for(const ae in Le)if(Le[ae].location>=0){let Ue=ue[ae];Ue===void 0&&(ae==="instanceMatrix"&&A.instanceMatrix&&(Ue=A.instanceMatrix),ae==="instanceColor"&&A.instanceColor&&(Ue=A.instanceColor));const Ge={};Ge.attribute=Ue,Ue&&Ue.data&&(Ge.data=Ue.data),ce[ae]=Ge,me++}r.attributes=ce,r.attributesNum=me,r.index=se}function g(){const A=r.newAttributes;for(let H=0,ne=A.length;H<ne;H++)A[H]=0}function v(A){p(A,0)}function p(A,H){const ne=r.newAttributes,se=r.enabledAttributes,ce=r.attributeDivisors;ne[A]=1,se[A]===0&&(i.enableVertexAttribArray(A),se[A]=1),ce[A]!==H&&(i.vertexAttribDivisor(A,H),ce[A]=H)}function M(){const A=r.newAttributes,H=r.enabledAttributes;for(let ne=0,se=H.length;ne<se;ne++)H[ne]!==A[ne]&&(i.disableVertexAttribArray(ne),H[ne]=0)}function E(A,H,ne,se,ce,ue,me){me===!0?i.vertexAttribIPointer(A,H,ne,ce,ue):i.vertexAttribPointer(A,H,ne,se,ce,ue)}function S(A,H,ne,se){g();const ce=se.attributes,ue=ne.getAttributes(),me=H.defaultAttributeValues;for(const Le in ue){const ae=ue[Le];if(ae.location>=0){let ye=ce[Le];if(ye===void 0&&(Le==="instanceMatrix"&&A.instanceMatrix&&(ye=A.instanceMatrix),Le==="instanceColor"&&A.instanceColor&&(ye=A.instanceColor)),ye!==void 0){const Ue=ye.normalized,Ge=ye.itemSize,Me=e.get(ye);if(Me===void 0)continue;const De=Me.buffer,ot=Me.type,Qe=Me.bytesPerElement,fe=ot===i.INT||ot===i.UNSIGNED_INT||ye.gpuType===Ha;if(ye.isInterleavedBufferAttribute){const pe=ye.data,ke=pe.stride,Se=ye.offset;if(pe.isInstancedInterleavedBuffer){for(let Xe=0;Xe<ae.locationSize;Xe++)p(ae.location+Xe,pe.meshPerAttribute);A.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Xe=0;Xe<ae.locationSize;Xe++)v(ae.location+Xe);i.bindBuffer(i.ARRAY_BUFFER,De);for(let Xe=0;Xe<ae.locationSize;Xe++)E(ae.location+Xe,Ge/ae.locationSize,ot,Ue,ke*Qe,(Se+Ge/ae.locationSize*Xe)*Qe,fe)}else{if(ye.isInstancedBufferAttribute){for(let pe=0;pe<ae.locationSize;pe++)p(ae.location+pe,ye.meshPerAttribute);A.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let pe=0;pe<ae.locationSize;pe++)v(ae.location+pe);i.bindBuffer(i.ARRAY_BUFFER,De);for(let pe=0;pe<ae.locationSize;pe++)E(ae.location+pe,Ge/ae.locationSize,ot,Ue,Ge*Qe,Ge/ae.locationSize*pe*Qe,fe)}}else if(me!==void 0){const Ue=me[Le];if(Ue!==void 0)switch(Ue.length){case 2:i.vertexAttrib2fv(ae.location,Ue);break;case 3:i.vertexAttrib3fv(ae.location,Ue);break;case 4:i.vertexAttrib4fv(ae.location,Ue);break;default:i.vertexAttrib1fv(ae.location,Ue)}}}}M()}function N(){L();for(const A in n){const H=n[A];for(const ne in H){const se=H[ne];for(const ce in se)l(se[ce].object),delete se[ce];delete H[ne]}delete n[A]}}function P(A){if(n[A.id]===void 0)return;const H=n[A.id];for(const ne in H){const se=H[ne];for(const ce in se)l(se[ce].object),delete se[ce];delete H[ne]}delete n[A.id]}function O(A){for(const H in n){const ne=n[H];if(ne[A.id]===void 0)continue;const se=ne[A.id];for(const ce in se)l(se[ce].object),delete se[ce];delete ne[A.id]}}function L(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:T,dispose:N,releaseStatesOfGeometry:P,releaseStatesOfProgram:O,initAttributes:g,enableAttribute:v,disableUnusedAttributes:M}}function m1(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let m=0;m<u;m++)d+=l[m];t.update(d,n,1)}function h(c,l,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],l[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,l,0,f,0,u);let m=0;for(let g=0;g<u;g++)m+=l[g]*f[g];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function g1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(O){return!(O!==Cn&&n.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(O){const L=O===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==Xn&&n.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Gn&&!L)}function h(O){if(O==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const l=h(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=m>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:S,vertexTextures:N,maxSamples:P}}function x1(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Oi,a=new It,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=l(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,g=u.clipIntersection,v=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!v)r?l(null):c();else{const M=r?0:n,E=M*4;let S=p.clippingState||null;h.value=S,S=l(m,f,E,d);for(let N=0;N!==E;++N)S[N]=t[N];p.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(u,f,d,m){const g=u!==null?u.length:0;let v=null;if(g!==0){if(v=h.value,m!==!0||v===null){const p=d+g*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(v===null||v.length<p)&&(v=new Float32Array(p));for(let E=0,S=d;E!==g;++E,S+=4)o.copy(u[E]).applyMatrix4(M,a),o.normal.toArray(v,S),v[S+3]=o.constant}h.value=v,h.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,v}}function v1(i){let e=new WeakMap;function t(o,a){return a===yr?o.mapping=cs:a===Qo&&(o.mapping=us),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===yr||a===Qo)if(e.has(o)){const h=e.get(o).texture;return t(h,o.mapping)}else{const h=o.image;if(h&&h.height>0){const c=new df(h.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const h=e.get(a);h!==void 0&&(e.delete(a),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Os=4,Zu=[.125,.215,.35,.446,.526,.582],ns=20,Ol=new il,Ju=new pt;let Bl=null,Vl=0,kl=0,Hl=!1;const ts=(1+Math.sqrt(5))/2,Us=1/ts,$u=[new Z(-ts,Us,0),new Z(ts,Us,0),new Z(-Us,0,ts),new Z(Us,0,ts),new Z(0,ts,-Us),new Z(0,ts,Us),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],_1=new Z;class Na{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=_1}=r;Bl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),kl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,a),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bl,Vl,kl),this._renderer.xr.enabled=Hl,e.scissorTest=!1,Ro(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cs||e.mapping===us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),kl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:Vn,format:Cn,colorSpace:Hi,depthBuffer:!1},s=Ku(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ku(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=M1(r)),this._blurMaterial=S1(r,e,t)}return s}_compileMaterial(e){const t=new Ye(this._lodPlanes[0],e);this._renderer.compile(t,Ol)}_sceneToCubeUV(e,t,n,s,r){const h=new On(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Ju),u.toneMapping=Ai,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const g=new dn({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),v=new Ye(new ai,g);let p=!1;const M=e.background;M?M.isColor&&(g.color.copy(M),e.background=null,p=!0):(g.color.copy(Ju),p=!0);for(let E=0;E<6;E++){const S=E%3;S===0?(h.up.set(0,c[E],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+l[E],r.y,r.z)):S===1?(h.up.set(0,0,c[E]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+l[E],r.z)):(h.up.set(0,c[E],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+l[E]));const N=this._cubeSize;Ro(s,S*N,E>2?N:0,N,N),u.setRenderTarget(s),p&&u.render(v,h),u.render(e,h)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===cs||e.mapping===us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const h=this._cubeSize;Ro(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(o,Ol)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=$u[(s-r-1)%$u.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const h=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,u=new Ye(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ns-1),g=r/m,v=isFinite(r)?1+Math.floor(l*g):ns;v>ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${ns}`);const p=[];let M=0;for(let O=0;O<ns;++O){const L=O/g,T=Math.exp(-L*L/2);p.push(T),O===0?M+=T:O<v&&(M+=2*T)}for(let O=0;O<p.length;O++)p[O]=p[O]/M;f.envMap.value=e.texture,f.samples.value=v,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:E}=this;f.dTheta.value=m,f.mipInt.value=E-n;const S=this._sizeLods[s],N=3*S*(s>E-Os?s-E+Os:0),P=4*(this._cubeSize-S);Ro(t,N,P,3*S,2*S),h.setRenderTarget(t),h.render(u,Ol)}}function M1(i){const e=[],t=[],n=[];let s=i;const r=i-Os+1+Zu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let h=1/a;o>i-Os?h=Zu[o-i+Os-1]:o===0&&(h=0),n.push(h);const c=1/(a-2),l=-c,u=1+c,f=[l,l,u,l,u,u,l,l,u,u,l,u],d=6,m=6,g=3,v=2,p=1,M=new Float32Array(g*m*d),E=new Float32Array(v*m*d),S=new Float32Array(p*m*d);for(let P=0;P<d;P++){const O=P%3*2/3-1,L=P>2?0:-1,T=[O,L,0,O+2/3,L,0,O+2/3,L+1,0,O,L,0,O+2/3,L+1,0,O,L+1,0];M.set(T,g*m*P),E.set(f,v*m*P);const A=[P,P,P,P,P,P];S.set(A,p*m*P)}const N=new kt;N.setAttribute("position",new gn(M,g)),N.setAttribute("uv",new gn(E,v)),N.setAttribute("faceIndex",new gn(S,p)),e.push(N),s>Os&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ku(i,e,t){const n=new bn(i,e,t);return n.texture.mapping=Nr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ro(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function S1(i,e,t){const n=new Float32Array(ns),s=new Z(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jc(),fragmentShader:`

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
		`,blending:fn,depthTest:!1,depthWrite:!1})}function Qu(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jc(),fragmentShader:`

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
		`,blending:fn,depthTest:!1,depthWrite:!1})}function eh(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fn,depthTest:!1,depthWrite:!1})}function Jc(){return`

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
	`}function y1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const h=a.mapping,c=h===yr||h===Qo,l=h===cs||h===us;if(c||l){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Na(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||l&&d&&s(d)?(t===null&&(t=new Na(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let h=0;const c=6;for(let l=0;l<c;l++)a[l]!==void 0&&h++;return h===c}function r(a){const h=a.target;h.removeEventListener("dispose",r);const c=e.get(h);c!==void 0&&(e.delete(h),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function E1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ar("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function b1(i,e,t,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function h(u){const f=u.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,m=u.attributes.position;let g=0;if(d!==null){const M=d.array;g=d.version;for(let E=0,S=M.length;E<S;E+=3){const N=M[E+0],P=M[E+1],O=M[E+2];f.push(N,P,P,O,O,N)}}else if(m!==void 0){const M=m.array;g=m.version;for(let E=0,S=M.length/3-1;E<S;E+=3){const N=E+0,P=E+1,O=E+2;f.push(N,P,P,O,O,N)}}else return;const v=new(rf(f)?Uc:Lc)(f,1);v.version=g;const p=r.get(u);p&&e.remove(p),r.set(u,v)}function l(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:h,getWireframeAttribute:l}}function T1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function h(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function l(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let v=0;for(let p=0;p<m;p++)v+=d[p];t.update(v,n,1)}function u(f,d,m,g){if(m===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],g[p]);else{v.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,m);let p=0;for(let M=0;M<m;M++)p+=d[M]*g[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function w1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function A1(i,e,t){const n=new WeakMap,s=new qt;function r(o,a,h){const c=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=l!==void 0?l.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let T=function(){O.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let E=0;d===!0&&(E=1),m===!0&&(E=2),g===!0&&(E=3);let S=a.attributes.position.count*E,N=1;S>e.maxTextureSize&&(N=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const P=new Float32Array(S*N*4*u),O=new Ic(P,S,N,u);O.type=Gn,O.needsUpdate=!0;const L=E*4;for(let A=0;A<u;A++){const H=v[A],ne=p[A],se=M[A],ce=S*N*4*A;for(let ue=0;ue<H.count;ue++){const me=ue*L;d===!0&&(s.fromBufferAttribute(H,ue),P[ce+me+0]=s.x,P[ce+me+1]=s.y,P[ce+me+2]=s.z,P[ce+me+3]=0),m===!0&&(s.fromBufferAttribute(ne,ue),P[ce+me+4]=s.x,P[ce+me+5]=s.y,P[ce+me+6]=s.z,P[ce+me+7]=0),g===!0&&(s.fromBufferAttribute(se,ue),P[ce+me+8]=s.x,P[ce+me+9]=s.y,P[ce+me+10]=s.z,P[ce+me+11]=se.itemSize===4?s.w:1)}}f={count:u,texture:O,size:new Ve(S,N)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];const m=a.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",m),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function R1(i,e,t,n){let s=new WeakMap;function r(h){const c=n.render.frame,l=h.geometry,u=e.get(h,l);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==c&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){const f=h.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(h){const c=h.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const Of=new mn,th=new el(1,1),Bf=new Ic,Vf=new cf,kf=new zc,nh=[],ih=[],sh=new Float32Array(16),rh=new Float32Array(9),oh=new Float32Array(4);function Js(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=nh[s];if(r===void 0&&(r=new Float32Array(s),nh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sl(i,e){let t=ih[e];t===void 0&&(t=new Int32Array(e),ih[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function C1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function P1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function D1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function I1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function L1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;oh.set(n),i.uniformMatrix2fv(this.addr,!1,oh),an(t,n)}}function U1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;rh.set(n),i.uniformMatrix3fv(this.addr,!1,rh),an(t,n)}}function N1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;sh.set(n),i.uniformMatrix4fv(this.addr,!1,sh),an(t,n)}}function z1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function F1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function O1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function B1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function V1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function k1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function H1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function G1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function W1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(th.compareFunction=Pc,r=th):r=Of,t.setTexture2D(e||r,s)}function X1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vf,s)}function q1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||kf,s)}function j1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Bf,s)}function Y1(i){switch(i){case 5126:return C1;case 35664:return P1;case 35665:return D1;case 35666:return I1;case 35674:return L1;case 35675:return U1;case 35676:return N1;case 5124:case 35670:return z1;case 35667:case 35671:return F1;case 35668:case 35672:return O1;case 35669:case 35673:return B1;case 5125:return V1;case 36294:return k1;case 36295:return H1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return j1}}function Z1(i,e){i.uniform1fv(this.addr,e)}function J1(i,e){const t=Js(e,this.size,2);i.uniform2fv(this.addr,t)}function $1(i,e){const t=Js(e,this.size,3);i.uniform3fv(this.addr,t)}function K1(i,e){const t=Js(e,this.size,4);i.uniform4fv(this.addr,t)}function Q1(i,e){const t=Js(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function eg(i,e){const t=Js(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tg(i,e){const t=Js(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ng(i,e){i.uniform1iv(this.addr,e)}function ig(i,e){i.uniform2iv(this.addr,e)}function sg(i,e){i.uniform3iv(this.addr,e)}function rg(i,e){i.uniform4iv(this.addr,e)}function og(i,e){i.uniform1uiv(this.addr,e)}function ag(i,e){i.uniform2uiv(this.addr,e)}function lg(i,e){i.uniform3uiv(this.addr,e)}function cg(i,e){i.uniform4uiv(this.addr,e)}function ug(i,e,t){const n=this.cache,s=e.length,r=sl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Of,r[o])}function hg(i,e,t){const n=this.cache,s=e.length,r=sl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Vf,r[o])}function fg(i,e,t){const n=this.cache,s=e.length,r=sl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||kf,r[o])}function dg(i,e,t){const n=this.cache,s=e.length,r=sl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Bf,r[o])}function pg(i){switch(i){case 5126:return Z1;case 35664:return J1;case 35665:return $1;case 35666:return K1;case 35674:return Q1;case 35675:return eg;case 35676:return tg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return og;case 36294:return ag;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return dg}}class mg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Y1(t.type)}}class gg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pg(t.type)}}class xg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Gl=/(\w+)(\])?(\[|\.)?/g;function ah(i,e){i.seq.push(e),i.map[e.id]=e}function vg(i,e,t){const n=i.name,s=n.length;for(Gl.lastIndex=0;;){const r=Gl.exec(n),o=Gl.lastIndex;let a=r[1];const h=r[2]==="]",c=r[3];if(h&&(a=a|0),c===void 0||c==="["&&o+2===s){ah(t,c===void 0?new mg(a,i,e):new gg(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new xg(a),ah(t,u)),t=u}}}class Bo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);vg(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function lh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const _g=37297;let Mg=0;function Sg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const ch=new It;function yg(i){Ot._getMatrix(ch,Ot.workingColorSpace,i);const e=`mat3( ${ch.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(i)){case Er:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function uh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Sg(i.getShaderSource(e),a)}else return r}function Eg(i,e){const t=yg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bg(i,e){let t;switch(e){case gc:t="Linear";break;case xc:t="Reinhard";break;case vc:t="Cineon";break;case ka:t="ACESFilmic";break;case Mc:t="AgX";break;case Sc:t="Neutral";break;case _c:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Co=new Z;function Tg(){Ot.getLuminanceCoefficients(Co);const i=Co.x.toFixed(4),e=Co.y.toFixed(4),t=Co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function Ag(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function pr(i){return i!==""}function hh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Cg=/^[ \t]*#include +<([\w\d./]+)>/gm;function lc(i){return i.replace(Cg,Dg)}const Pg=new Map;function Dg(i,e){let t=Lt[e];if(t===void 0){const n=Pg.get(e);if(n!==void 0)t=Lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return lc(t)}const Ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(i){return i.replace(Ig,Lg)}function Lg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ph(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ug(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===pc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ui&&(e="SHADOWMAP_TYPE_VSM"),e}function Ng(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cs:case us:e="ENVMAP_TYPE_CUBE";break;case Nr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case us:e="ENVMAP_MODE_REFRACTION";break}return e}function Fg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Va:e="ENVMAP_BLENDING_MULTIPLY";break;case Wh:e="ENVMAP_BLENDING_MIX";break;case Xh:e="ENVMAP_BLENDING_ADD";break}return e}function Og(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Bg(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const h=Ug(t),c=Ng(t),l=zg(t),u=Fg(t),f=Og(t),d=wg(t),m=Ag(r),g=s.createProgram();let v,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(pr).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(pr).join(`
`),p.length>0&&(p+=`
`)):(v=[ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),p=[ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?Lt.tonemapping_pars_fragment:"",t.toneMapping!==Ai?bg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,Eg("linearToOutputTexel",t.outputColorSpace),Tg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pr).join(`
`)),o=lc(o),o=hh(o,t),o=fh(o,t),a=lc(a),a=hh(a,t),a=fh(a,t),o=dh(o),a=dh(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=M+v+o,S=M+p+a,N=lh(s,s.VERTEX_SHADER,E),P=lh(s,s.FRAGMENT_SHADER,S);s.attachShader(g,N),s.attachShader(g,P),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function O(H){if(i.debug.checkShaderErrors){const ne=s.getProgramInfoLog(g)||"",se=s.getShaderInfoLog(N)||"",ce=s.getShaderInfoLog(P)||"",ue=ne.trim(),me=se.trim(),Le=ce.trim();let ae=!0,ye=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(ae=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,N,P);else{const Ue=uh(s,N,"vertex"),Ge=uh(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+ue+`
`+Ue+`
`+Ge)}else ue!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ue):(me===""||Le==="")&&(ye=!1);ye&&(H.diagnostics={runnable:ae,programLog:ue,vertexShader:{log:me,prefix:v},fragmentShader:{log:Le,prefix:p}})}s.deleteShader(N),s.deleteShader(P),L=new Bo(s,g),T=Rg(s,g)}let L;this.getUniforms=function(){return L===void 0&&O(this),L};let T;this.getAttributes=function(){return T===void 0&&O(this),T};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(g,_g)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=N,this.fragmentShader=P,this}let Vg=0;class kg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Hg(e),t.set(e,n)),n}}class Hg{constructor(e){this.id=Vg++,this.code=e,this.usedTimes=0}}function Gg(i,e,t,n,s,r,o){const a=new Ja,h=new kg,c=new Set,l=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(T){return c.add(T),T===0?"uv":`uv${T}`}function v(T,A,H,ne,se){const ce=ne.fog,ue=se.geometry,me=T.isMeshStandardMaterial?ne.environment:null,Le=(T.isMeshStandardMaterial?t:e).get(T.envMap||me),ae=Le&&Le.mapping===Nr?Le.image.height:null,ye=m[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));const Ue=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Ge=Ue!==void 0?Ue.length:0;let Me=0;ue.morphAttributes.position!==void 0&&(Me=1),ue.morphAttributes.normal!==void 0&&(Me=2),ue.morphAttributes.color!==void 0&&(Me=3);let De,ot,Qe,fe;if(ye){const at=ei[ye];De=at.vertexShader,ot=at.fragmentShader}else De=T.vertexShader,ot=T.fragmentShader,h.update(T),Qe=h.getVertexShaderID(T),fe=h.getFragmentShaderID(T);const pe=i.getRenderTarget(),ke=i.state.buffers.depth.getReversed(),Se=se.isInstancedMesh===!0,Xe=se.isBatchedMesh===!0,ft=!!T.map,At=!!T.matcap,q=!!Le,Ae=!!T.aoMap,ge=!!T.lightMap,ve=!!T.bumpMap,be=!!T.normalMap,Re=!!T.displacementMap,Fe=!!T.emissiveMap,We=!!T.metalnessMap,mt=!!T.roughnessMap,vt=T.anisotropy>0,I=T.clearcoat>0,w=T.dispersion>0,re=T.iridescence>0,U=T.sheen>0,oe=T.transmission>0,ee=vt&&!!T.anisotropyMap,Pe=I&&!!T.clearcoatMap,de=I&&!!T.clearcoatNormalMap,Ie=I&&!!T.clearcoatRoughnessMap,b=re&&!!T.iridescenceMap,R=re&&!!T.iridescenceThicknessMap,z=U&&!!T.sheenColorMap,j=U&&!!T.sheenRoughnessMap,G=!!T.specularMap,$=!!T.specularColorMap,x=!!T.specularIntensityMap,_=oe&&!!T.transmissionMap,D=oe&&!!T.thicknessMap,J=!!T.gradientMap,B=!!T.alphaMap,V=T.alphaTest>0,X=!!T.alphaHash,he=!!T.extensions;let Ne=Ai;T.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(Ne=i.toneMapping);const xe={shaderID:ye,shaderType:T.type,shaderName:T.name,vertexShader:De,fragmentShader:ot,defines:T.defines,customVertexShaderID:Qe,customFragmentShaderID:fe,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:Xe,batchingColor:Xe&&se._colorsTexture!==null,instancing:Se,instancingColor:Se&&se.instanceColor!==null,instancingMorph:Se&&se.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:Hi,alphaToCoverage:!!T.alphaToCoverage,map:ft,matcap:At,envMap:q,envMapMode:q&&Le.mapping,envMapCubeUVHeight:ae,aoMap:Ae,lightMap:ge,bumpMap:ve,normalMap:be,displacementMap:f&&Re,emissiveMap:Fe,normalMapObjectSpace:be&&T.normalMapType===Zh,normalMapTangentSpace:be&&T.normalMapType===zr,metalnessMap:We,roughnessMap:mt,anisotropy:vt,anisotropyMap:ee,clearcoat:I,clearcoatMap:Pe,clearcoatNormalMap:de,clearcoatRoughnessMap:Ie,dispersion:w,iridescence:re,iridescenceMap:b,iridescenceThicknessMap:R,sheen:U,sheenColorMap:z,sheenRoughnessMap:j,specularMap:G,specularColorMap:$,specularIntensityMap:x,transmission:oe,transmissionMap:_,thicknessMap:D,gradientMap:J,opaque:T.transparent===!1&&T.blending===os&&T.alphaToCoverage===!1,alphaMap:B,alphaTest:V,alphaHash:X,combine:T.combine,mapUv:ft&&g(T.map.channel),aoMapUv:Ae&&g(T.aoMap.channel),lightMapUv:ge&&g(T.lightMap.channel),bumpMapUv:ve&&g(T.bumpMap.channel),normalMapUv:be&&g(T.normalMap.channel),displacementMapUv:Re&&g(T.displacementMap.channel),emissiveMapUv:Fe&&g(T.emissiveMap.channel),metalnessMapUv:We&&g(T.metalnessMap.channel),roughnessMapUv:mt&&g(T.roughnessMap.channel),anisotropyMapUv:ee&&g(T.anisotropyMap.channel),clearcoatMapUv:Pe&&g(T.clearcoatMap.channel),clearcoatNormalMapUv:de&&g(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&g(T.clearcoatRoughnessMap.channel),iridescenceMapUv:b&&g(T.iridescenceMap.channel),iridescenceThicknessMapUv:R&&g(T.iridescenceThicknessMap.channel),sheenColorMapUv:z&&g(T.sheenColorMap.channel),sheenRoughnessMapUv:j&&g(T.sheenRoughnessMap.channel),specularMapUv:G&&g(T.specularMap.channel),specularColorMapUv:$&&g(T.specularColorMap.channel),specularIntensityMapUv:x&&g(T.specularIntensityMap.channel),transmissionMapUv:_&&g(T.transmissionMap.channel),thicknessMapUv:D&&g(T.thicknessMap.channel),alphaMapUv:B&&g(T.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(be||vt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:se.isPoints===!0&&!!ue.attributes.uv&&(ft||B),fog:!!ce,useFog:T.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ke,skinning:se.isSkinnedMesh===!0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:Ge,morphTextureStride:Me,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ne,decodeVideoTexture:ft&&T.map.isVideoTexture===!0&&Ot.getTransfer(T.map.colorSpace)===Gt,decodeVideoTextureEmissive:Fe&&T.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(T.emissiveMap.colorSpace)===Gt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Yt,flipSided:T.side===pn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:he&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&T.extensions.multiDraw===!0||Xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function p(T){const A=[];if(T.shaderID?A.push(T.shaderID):(A.push(T.customVertexShaderID),A.push(T.customFragmentShaderID)),T.defines!==void 0)for(const H in T.defines)A.push(H),A.push(T.defines[H]);return T.isRawShaderMaterial===!1&&(M(A,T),E(A,T),A.push(i.outputColorSpace)),A.push(T.customProgramCacheKey),A.join()}function M(T,A){T.push(A.precision),T.push(A.outputColorSpace),T.push(A.envMapMode),T.push(A.envMapCubeUVHeight),T.push(A.mapUv),T.push(A.alphaMapUv),T.push(A.lightMapUv),T.push(A.aoMapUv),T.push(A.bumpMapUv),T.push(A.normalMapUv),T.push(A.displacementMapUv),T.push(A.emissiveMapUv),T.push(A.metalnessMapUv),T.push(A.roughnessMapUv),T.push(A.anisotropyMapUv),T.push(A.clearcoatMapUv),T.push(A.clearcoatNormalMapUv),T.push(A.clearcoatRoughnessMapUv),T.push(A.iridescenceMapUv),T.push(A.iridescenceThicknessMapUv),T.push(A.sheenColorMapUv),T.push(A.sheenRoughnessMapUv),T.push(A.specularMapUv),T.push(A.specularColorMapUv),T.push(A.specularIntensityMapUv),T.push(A.transmissionMapUv),T.push(A.thicknessMapUv),T.push(A.combine),T.push(A.fogExp2),T.push(A.sizeAttenuation),T.push(A.morphTargetsCount),T.push(A.morphAttributeCount),T.push(A.numDirLights),T.push(A.numPointLights),T.push(A.numSpotLights),T.push(A.numSpotLightMaps),T.push(A.numHemiLights),T.push(A.numRectAreaLights),T.push(A.numDirLightShadows),T.push(A.numPointLightShadows),T.push(A.numSpotLightShadows),T.push(A.numSpotLightShadowsWithMaps),T.push(A.numLightProbes),T.push(A.shadowMapType),T.push(A.toneMapping),T.push(A.numClippingPlanes),T.push(A.numClipIntersection),T.push(A.depthPacking)}function E(T,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),A.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),T.push(a.mask)}function S(T){const A=m[T.type];let H;if(A){const ne=ei[A];H=ni.clone(ne.uniforms)}else H=T.uniforms;return H}function N(T,A){let H;for(let ne=0,se=l.length;ne<se;ne++){const ce=l[ne];if(ce.cacheKey===A){H=ce,++H.usedTimes;break}}return H===void 0&&(H=new Bg(i,A,T,r),l.push(H)),H}function P(T){if(--T.usedTimes===0){const A=l.indexOf(T);l[A]=l[l.length-1],l.pop(),T.destroy()}}function O(T){h.remove(T)}function L(){h.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:S,acquireProgram:N,releaseProgram:P,releaseShaderCache:O,programs:l,dispose:L}}function Wg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Xg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function mh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,m,g,v){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:g,group:v},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=v),e++,p}function a(u,f,d,m,g,v){const p=o(u,f,d,m,g,v);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function h(u,f,d,m,g,v){const p=o(u,f,d,m,g,v);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||Xg),n.length>1&&n.sort(f||mh),s.length>1&&s.sort(f||mh)}function l(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:l,sort:c}}function qg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new gh,i.set(n,[o])):s>=r.length?(o=new gh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function jg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Z,color:new pt};break;case"SpotLight":t={position:new Z,direction:new Z,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":t={color:new pt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[e.id]=t,t}}}function Yg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Zg=0;function Jg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $g(i){const e=new jg,t=Yg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Z);const s=new Z,r=new zt,o=new zt;function a(c){let l=0,u=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,m=0,g=0,v=0,p=0,M=0,E=0,S=0,N=0,P=0,O=0;c.sort(Jg);for(let T=0,A=c.length;T<A;T++){const H=c[T],ne=H.color,se=H.intensity,ce=H.distance,ue=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)l+=ne.r*se,u+=ne.g*se,f+=ne.b*se;else if(H.isLightProbe){for(let me=0;me<9;me++)n.probe[me].addScaledVector(H.sh.coefficients[me],se);O++}else if(H.isDirectionalLight){const me=e.get(H);if(me.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const Le=H.shadow,ae=t.get(H);ae.shadowIntensity=Le.intensity,ae.shadowBias=Le.bias,ae.shadowNormalBias=Le.normalBias,ae.shadowRadius=Le.radius,ae.shadowMapSize=Le.mapSize,n.directionalShadow[d]=ae,n.directionalShadowMap[d]=ue,n.directionalShadowMatrix[d]=H.shadow.matrix,M++}n.directional[d]=me,d++}else if(H.isSpotLight){const me=e.get(H);me.position.setFromMatrixPosition(H.matrixWorld),me.color.copy(ne).multiplyScalar(se),me.distance=ce,me.coneCos=Math.cos(H.angle),me.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),me.decay=H.decay,n.spot[g]=me;const Le=H.shadow;if(H.map&&(n.spotLightMap[N]=H.map,N++,Le.updateMatrices(H),H.castShadow&&P++),n.spotLightMatrix[g]=Le.matrix,H.castShadow){const ae=t.get(H);ae.shadowIntensity=Le.intensity,ae.shadowBias=Le.bias,ae.shadowNormalBias=Le.normalBias,ae.shadowRadius=Le.radius,ae.shadowMapSize=Le.mapSize,n.spotShadow[g]=ae,n.spotShadowMap[g]=ue,S++}g++}else if(H.isRectAreaLight){const me=e.get(H);me.color.copy(ne).multiplyScalar(se),me.halfWidth.set(H.width*.5,0,0),me.halfHeight.set(0,H.height*.5,0),n.rectArea[v]=me,v++}else if(H.isPointLight){const me=e.get(H);if(me.color.copy(H.color).multiplyScalar(H.intensity),me.distance=H.distance,me.decay=H.decay,H.castShadow){const Le=H.shadow,ae=t.get(H);ae.shadowIntensity=Le.intensity,ae.shadowBias=Le.bias,ae.shadowNormalBias=Le.normalBias,ae.shadowRadius=Le.radius,ae.shadowMapSize=Le.mapSize,ae.shadowCameraNear=Le.camera.near,ae.shadowCameraFar=Le.camera.far,n.pointShadow[m]=ae,n.pointShadowMap[m]=ue,n.pointShadowMatrix[m]=H.shadow.matrix,E++}n.point[m]=me,m++}else if(H.isHemisphereLight){const me=e.get(H);me.skyColor.copy(H.color).multiplyScalar(se),me.groundColor.copy(H.groundColor).multiplyScalar(se),n.hemi[p]=me,p++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==d||L.pointLength!==m||L.spotLength!==g||L.rectAreaLength!==v||L.hemiLength!==p||L.numDirectionalShadows!==M||L.numPointShadows!==E||L.numSpotShadows!==S||L.numSpotMaps!==N||L.numLightProbes!==O)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=v,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=S+N-P,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=O,L.directionalLength=d,L.pointLength=m,L.spotLength=g,L.rectAreaLength=v,L.hemiLength=p,L.numDirectionalShadows=M,L.numPointShadows=E,L.numSpotShadows=S,L.numSpotMaps=N,L.numLightProbes=O,n.version=Zg++)}function h(c,l){let u=0,f=0,d=0,m=0,g=0;const v=l.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const E=c[p];if(E.isDirectionalLight){const S=n.directional[u];S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(v),u++}else if(E.isSpotLight){const S=n.spot[d];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(v),S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(v),d++}else if(E.isRectAreaLight){const S=n.rectArea[m];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(v),o.identity(),r.copy(E.matrixWorld),r.premultiply(v),o.extractRotation(r),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),m++}else if(E.isPointLight){const S=n.point[f];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(v),f++}else if(E.isHemisphereLight){const S=n.hemi[g];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(v),g++}}}return{setup:a,setupView:h,state:n}}function xh(i){const e=new $g(i),t=[],n=[];function s(l){c.camera=l,t.length=0,n.length=0}function r(l){t.push(l)}function o(l){n.push(l)}function a(){e.setup(t)}function h(l){e.setupView(t,l)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function Kg(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new xh(i),e.set(s,[a])):r>=o.length?(a=new xh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Qg=`void main() {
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
}`;function tx(i,e,t){let n=new Ka;const s=new Ve,r=new Ve,o=new qt,a=new If({depthPacking:Yh}),h=new Lf,c={},l=t.maxTextureSize,u={[pi]:pn,[pn]:pi,[Yt]:Yt},f=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:Qg,fragmentShader:ex}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new kt;m.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ye(m,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dc;let p=this.type;this.render=function(P,O,L){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||P.length===0)return;const T=i.getRenderTarget(),A=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),ne=i.state;ne.setBlending(fn),ne.buffers.depth.getReversed()===!0?ne.buffers.color.setClear(0,0,0,0):ne.buffers.color.setClear(1,1,1,1),ne.buffers.depth.setTest(!0),ne.setScissorTest(!1);const se=p!==ui&&this.type===ui,ce=p===ui&&this.type!==ui;for(let ue=0,me=P.length;ue<me;ue++){const Le=P[ue],ae=Le.shadow;if(ae===void 0){console.warn("THREE.WebGLShadowMap:",Le,"has no shadow.");continue}if(ae.autoUpdate===!1&&ae.needsUpdate===!1)continue;s.copy(ae.mapSize);const ye=ae.getFrameExtents();if(s.multiply(ye),r.copy(ae.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/ye.x),s.x=r.x*ye.x,ae.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/ye.y),s.y=r.y*ye.y,ae.mapSize.y=r.y)),ae.map===null||se===!0||ce===!0){const Ge=this.type!==ui?{minFilter:Sn,magFilter:Sn}:{};ae.map!==null&&ae.map.dispose(),ae.map=new bn(s.x,s.y,Ge),ae.map.texture.name=Le.name+".shadowMap",ae.camera.updateProjectionMatrix()}i.setRenderTarget(ae.map),i.clear();const Ue=ae.getViewportCount();for(let Ge=0;Ge<Ue;Ge++){const Me=ae.getViewport(Ge);o.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),ne.viewport(o),ae.updateMatrices(Le,Ge),n=ae.getFrustum(),S(O,L,ae.camera,Le,this.type)}ae.isPointLightShadow!==!0&&this.type===ui&&M(ae,L),ae.needsUpdate=!1}p=this.type,v.needsUpdate=!1,i.setRenderTarget(T,A,H)};function M(P,O){const L=e.update(g);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new bn(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(O,null,L,f,g,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(O,null,L,d,g,null)}function E(P,O,L,T){let A=null;const H=L.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(H!==void 0)A=H;else if(A=L.isPointLight===!0?h:a,i.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const ne=A.uuid,se=O.uuid;let ce=c[ne];ce===void 0&&(ce={},c[ne]=ce);let ue=ce[se];ue===void 0&&(ue=A.clone(),ce[se]=ue,O.addEventListener("dispose",N)),A=ue}if(A.visible=O.visible,A.wireframe=O.wireframe,T===ui?A.side=O.shadowSide!==null?O.shadowSide:O.side:A.side=O.shadowSide!==null?O.shadowSide:u[O.side],A.alphaMap=O.alphaMap,A.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,A.map=O.map,A.clipShadows=O.clipShadows,A.clippingPlanes=O.clippingPlanes,A.clipIntersection=O.clipIntersection,A.displacementMap=O.displacementMap,A.displacementScale=O.displacementScale,A.displacementBias=O.displacementBias,A.wireframeLinewidth=O.wireframeLinewidth,A.linewidth=O.linewidth,L.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const ne=i.properties.get(A);ne.light=L}return A}function S(P,O,L,T,A){if(P.visible===!1)return;if(P.layers.test(O.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&A===ui)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,P.matrixWorld);const se=e.update(P),ce=P.material;if(Array.isArray(ce)){const ue=se.groups;for(let me=0,Le=ue.length;me<Le;me++){const ae=ue[me],ye=ce[ae.materialIndex];if(ye&&ye.visible){const Ue=E(P,ye,T,A);P.onBeforeShadow(i,P,O,L,se,Ue,ae),i.renderBufferDirect(L,null,se,Ue,P,ae),P.onAfterShadow(i,P,O,L,se,Ue,ae)}}}else if(ce.visible){const ue=E(P,ce,T,A);P.onBeforeShadow(i,P,O,L,se,ue,null),i.renderBufferDirect(L,null,se,ue,P,null),P.onAfterShadow(i,P,O,L,se,ue,null)}}const ne=P.children;for(let se=0,ce=ne.length;se<ce;se++)S(ne[se],O,L,T,A)}function N(P){P.target.removeEventListener("dispose",N);for(const L in c){const T=c[L],A=P.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}const nx={[qo]:jo,[Yo]:$o,[Zo]:Ko,[ls]:Jo,[jo]:qo,[$o]:Yo,[Ko]:Zo,[Jo]:ls};function ix(i,e){function t(){let _=!1;const D=new qt;let J=null;const B=new qt(0,0,0,0);return{setMask:function(V){J!==V&&!_&&(i.colorMask(V,V,V,V),J=V)},setLocked:function(V){_=V},setClear:function(V,X,he,Ne,xe){xe===!0&&(V*=Ne,X*=Ne,he*=Ne),D.set(V,X,he,Ne),B.equals(D)===!1&&(i.clearColor(V,X,he,Ne),B.copy(D))},reset:function(){_=!1,J=null,B.set(-1,0,0,0)}}}function n(){let _=!1,D=!1,J=null,B=null,V=null;return{setReversed:function(X){if(D!==X){const he=e.get("EXT_clip_control");X?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT),D=X;const Ne=V;V=null,this.setClear(Ne)}},getReversed:function(){return D},setTest:function(X){X?pe(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(X){J!==X&&!_&&(i.depthMask(X),J=X)},setFunc:function(X){if(D&&(X=nx[X]),B!==X){switch(X){case qo:i.depthFunc(i.NEVER);break;case jo:i.depthFunc(i.ALWAYS);break;case Yo:i.depthFunc(i.LESS);break;case ls:i.depthFunc(i.LEQUAL);break;case Zo:i.depthFunc(i.EQUAL);break;case Jo:i.depthFunc(i.GEQUAL);break;case $o:i.depthFunc(i.GREATER);break;case Ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}B=X}},setLocked:function(X){_=X},setClear:function(X){V!==X&&(D&&(X=1-X),i.clearDepth(X),V=X)},reset:function(){_=!1,J=null,B=null,V=null,D=!1}}}function s(){let _=!1,D=null,J=null,B=null,V=null,X=null,he=null,Ne=null,xe=null;return{setTest:function(at){_||(at?pe(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(at){D!==at&&!_&&(i.stencilMask(at),D=at)},setFunc:function(at,st,Et){(J!==at||B!==st||V!==Et)&&(i.stencilFunc(at,st,Et),J=at,B=st,V=Et)},setOp:function(at,st,Et){(X!==at||he!==st||Ne!==Et)&&(i.stencilOp(at,st,Et),X=at,he=st,Ne=Et)},setLocked:function(at){_=at},setClear:function(at){xe!==at&&(i.clearStencil(at),xe=at)},reset:function(){_=!1,D=null,J=null,B=null,V=null,X=null,he=null,Ne=null,xe=null}}}const r=new t,o=new n,a=new s,h=new WeakMap,c=new WeakMap;let l={},u={},f=new WeakMap,d=[],m=null,g=!1,v=null,p=null,M=null,E=null,S=null,N=null,P=null,O=new pt(0,0,0),L=0,T=!1,A=null,H=null,ne=null,se=null,ce=null;const ue=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let me=!1,Le=0;const ae=i.getParameter(i.VERSION);ae.indexOf("WebGL")!==-1?(Le=parseFloat(/^WebGL (\d)/.exec(ae)[1]),me=Le>=1):ae.indexOf("OpenGL ES")!==-1&&(Le=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),me=Le>=2);let ye=null,Ue={};const Ge=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),De=new qt().fromArray(Ge),ot=new qt().fromArray(Me);function Qe(_,D,J,B){const V=new Uint8Array(4),X=i.createTexture();i.bindTexture(_,X),i.texParameteri(_,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(_,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let he=0;he<J;he++)_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY?i.texImage3D(D,0,i.RGBA,1,1,B,0,i.RGBA,i.UNSIGNED_BYTE,V):i.texImage2D(D+he,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,V);return X}const fe={};fe[i.TEXTURE_2D]=Qe(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=Qe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=Qe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=Qe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(i.DEPTH_TEST),o.setFunc(ls),ve(!1),be(Kl),pe(i.CULL_FACE),Ae(fn);function pe(_){l[_]!==!0&&(i.enable(_),l[_]=!0)}function ke(_){l[_]!==!1&&(i.disable(_),l[_]=!1)}function Se(_,D){return u[_]!==D?(i.bindFramebuffer(_,D),u[_]=D,_===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=D),_===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=D),!0):!1}function Xe(_,D){let J=d,B=!1;if(_){J=f.get(D),J===void 0&&(J=[],f.set(D,J));const V=_.textures;if(J.length!==V.length||J[0]!==i.COLOR_ATTACHMENT0){for(let X=0,he=V.length;X<he;X++)J[X]=i.COLOR_ATTACHMENT0+X;J.length=V.length,B=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,B=!0);B&&i.drawBuffers(J)}function ft(_){return m!==_?(i.useProgram(_),m=_,!0):!1}const At={[Hn]:i.FUNC_ADD,[Ph]:i.FUNC_SUBTRACT,[Dh]:i.FUNC_REVERSE_SUBTRACT};At[Ih]=i.MIN,At[Lh]=i.MAX;const q={[Fs]:i.ZERO,[Uh]:i.ONE,[Nh]:i.SRC_COLOR,[Ho]:i.SRC_ALPHA,[Bh]:i.SRC_ALPHA_SATURATE,[Xo]:i.DST_COLOR,[Wo]:i.DST_ALPHA,[zh]:i.ONE_MINUS_SRC_COLOR,[Go]:i.ONE_MINUS_SRC_ALPHA,[Oh]:i.ONE_MINUS_DST_COLOR,[Fh]:i.ONE_MINUS_DST_ALPHA,[Vh]:i.CONSTANT_COLOR,[kh]:i.ONE_MINUS_CONSTANT_COLOR,[Hh]:i.CONSTANT_ALPHA,[Gh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ae(_,D,J,B,V,X,he,Ne,xe,at){if(_===fn){g===!0&&(ke(i.BLEND),g=!1);return}if(g===!1&&(pe(i.BLEND),g=!0),_!==mc){if(_!==v||at!==T){if((p!==Hn||S!==Hn)&&(i.blendEquation(i.FUNC_ADD),p=Hn,S=Hn),at)switch(_){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ko:i.blendFunc(i.ONE,i.ONE);break;case Ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ec:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",_);break}else switch(_){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ko:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ql:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ec:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",_);break}M=null,E=null,N=null,P=null,O.set(0,0,0),L=0,v=_,T=at}return}V=V||D,X=X||J,he=he||B,(D!==p||V!==S)&&(i.blendEquationSeparate(At[D],At[V]),p=D,S=V),(J!==M||B!==E||X!==N||he!==P)&&(i.blendFuncSeparate(q[J],q[B],q[X],q[he]),M=J,E=B,N=X,P=he),(Ne.equals(O)===!1||xe!==L)&&(i.blendColor(Ne.r,Ne.g,Ne.b,xe),O.copy(Ne),L=xe),v=_,T=!1}function ge(_,D){_.side===Yt?ke(i.CULL_FACE):pe(i.CULL_FACE);let J=_.side===pn;D&&(J=!J),ve(J),_.blending===os&&_.transparent===!1?Ae(fn):Ae(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),o.setFunc(_.depthFunc),o.setTest(_.depthTest),o.setMask(_.depthWrite),r.setMask(_.colorWrite);const B=_.stencilWrite;a.setTest(B),B&&(a.setMask(_.stencilWriteMask),a.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),a.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),Fe(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(_){A!==_&&(_?i.frontFace(i.CW):i.frontFace(i.CCW),A=_)}function be(_){_!==Rh?(pe(i.CULL_FACE),_!==H&&(_===Kl?i.cullFace(i.BACK):_===Ch?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),H=_}function Re(_){_!==ne&&(me&&i.lineWidth(_),ne=_)}function Fe(_,D,J){_?(pe(i.POLYGON_OFFSET_FILL),(se!==D||ce!==J)&&(i.polygonOffset(D,J),se=D,ce=J)):ke(i.POLYGON_OFFSET_FILL)}function We(_){_?pe(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function mt(_){_===void 0&&(_=i.TEXTURE0+ue-1),ye!==_&&(i.activeTexture(_),ye=_)}function vt(_,D,J){J===void 0&&(ye===null?J=i.TEXTURE0+ue-1:J=ye);let B=Ue[J];B===void 0&&(B={type:void 0,texture:void 0},Ue[J]=B),(B.type!==_||B.texture!==D)&&(ye!==J&&(i.activeTexture(J),ye=J),i.bindTexture(_,D||fe[_]),B.type=_,B.texture=D)}function I(){const _=Ue[ye];_!==void 0&&_.type!==void 0&&(i.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function U(){try{i.texSubImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function oe(){try{i.texSubImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function Pe(){try{i.compressedTexSubImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function de(){try{i.texStorage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function Ie(){try{i.texStorage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function b(){try{i.texImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function R(){try{i.texImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function z(_){De.equals(_)===!1&&(i.scissor(_.x,_.y,_.z,_.w),De.copy(_))}function j(_){ot.equals(_)===!1&&(i.viewport(_.x,_.y,_.z,_.w),ot.copy(_))}function G(_,D){let J=c.get(D);J===void 0&&(J=new WeakMap,c.set(D,J));let B=J.get(_);B===void 0&&(B=i.getUniformBlockIndex(D,_.name),J.set(_,B))}function $(_,D){const B=c.get(D).get(_);h.get(D)!==B&&(i.uniformBlockBinding(D,B,_.__bindingPointIndex),h.set(D,B))}function x(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},ye=null,Ue={},u={},f=new WeakMap,d=[],m=null,g=!1,v=null,p=null,M=null,E=null,S=null,N=null,P=null,O=new pt(0,0,0),L=0,T=!1,A=null,H=null,ne=null,se=null,ce=null,De.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pe,disable:ke,bindFramebuffer:Se,drawBuffers:Xe,useProgram:ft,setBlending:Ae,setMaterial:ge,setFlipSided:ve,setCullFace:be,setLineWidth:Re,setPolygonOffset:Fe,setScissorTest:We,activeTexture:mt,bindTexture:vt,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:re,texImage2D:b,texImage3D:R,updateUBOMapping:G,uniformBlockBinding:$,texStorage2D:de,texStorage3D:Ie,texSubImage2D:U,texSubImage3D:oe,compressedTexSubImage2D:ee,compressedTexSubImage3D:Pe,scissor:z,viewport:j,reset:x}}function sx(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,l=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,w){return d?new OffscreenCanvas(I,w):Pa("canvas")}function g(I,w,re){let U=1;const oe=vt(I);if((oe.width>re||oe.height>re)&&(U=re/Math.max(oe.width,oe.height)),U<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ee=Math.floor(U*oe.width),Pe=Math.floor(U*oe.height);u===void 0&&(u=m(ee,Pe));const de=w?m(ee,Pe):u;return de.width=ee,de.height=Pe,de.getContext("2d").drawImage(I,0,0,ee,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ee+"x"+Pe+")."),de}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),I;return I}function v(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(I,w,re,U,oe=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ee=w;if(w===i.RED&&(re===i.FLOAT&&(ee=i.R32F),re===i.HALF_FLOAT&&(ee=i.R16F),re===i.UNSIGNED_BYTE&&(ee=i.R8)),w===i.RED_INTEGER&&(re===i.UNSIGNED_BYTE&&(ee=i.R8UI),re===i.UNSIGNED_SHORT&&(ee=i.R16UI),re===i.UNSIGNED_INT&&(ee=i.R32UI),re===i.BYTE&&(ee=i.R8I),re===i.SHORT&&(ee=i.R16I),re===i.INT&&(ee=i.R32I)),w===i.RG&&(re===i.FLOAT&&(ee=i.RG32F),re===i.HALF_FLOAT&&(ee=i.RG16F),re===i.UNSIGNED_BYTE&&(ee=i.RG8)),w===i.RG_INTEGER&&(re===i.UNSIGNED_BYTE&&(ee=i.RG8UI),re===i.UNSIGNED_SHORT&&(ee=i.RG16UI),re===i.UNSIGNED_INT&&(ee=i.RG32UI),re===i.BYTE&&(ee=i.RG8I),re===i.SHORT&&(ee=i.RG16I),re===i.INT&&(ee=i.RG32I)),w===i.RGB_INTEGER&&(re===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),re===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),re===i.UNSIGNED_INT&&(ee=i.RGB32UI),re===i.BYTE&&(ee=i.RGB8I),re===i.SHORT&&(ee=i.RGB16I),re===i.INT&&(ee=i.RGB32I)),w===i.RGBA_INTEGER&&(re===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),re===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),re===i.UNSIGNED_INT&&(ee=i.RGBA32UI),re===i.BYTE&&(ee=i.RGBA8I),re===i.SHORT&&(ee=i.RGBA16I),re===i.INT&&(ee=i.RGBA32I)),w===i.RGB&&(re===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),re===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),w===i.RGBA){const Pe=oe?Er:Ot.getTransfer(U);re===i.FLOAT&&(ee=i.RGBA32F),re===i.HALF_FLOAT&&(ee=i.RGBA16F),re===i.UNSIGNED_BYTE&&(ee=Pe===Gt?i.SRGB8_ALPHA8:i.RGBA8),re===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),re===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function S(I,w){let re;return I?w===null||w===ki||w===hs?re=i.DEPTH24_STENCIL8:w===Gn?re=i.DEPTH32F_STENCIL8:w===Gs&&(re=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ki||w===hs?re=i.DEPTH_COMPONENT24:w===Gn?re=i.DEPTH_COMPONENT32F:w===Gs&&(re=i.DEPTH_COMPONENT16),re}function N(I,w){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==Sn&&I.minFilter!==Bn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function P(I){const w=I.target;w.removeEventListener("dispose",P),L(w),w.isVideoTexture&&l.delete(w)}function O(I){const w=I.target;w.removeEventListener("dispose",O),A(w)}function L(I){const w=n.get(I);if(w.__webglInit===void 0)return;const re=I.source,U=f.get(re);if(U){const oe=U[w.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&T(I),Object.keys(U).length===0&&f.delete(re)}n.remove(I)}function T(I){const w=n.get(I);i.deleteTexture(w.__webglTexture);const re=I.source,U=f.get(re);delete U[w.__cacheKey],o.memory.textures--}function A(I){const w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(w.__webglFramebuffer[U]))for(let oe=0;oe<w.__webglFramebuffer[U].length;oe++)i.deleteFramebuffer(w.__webglFramebuffer[U][oe]);else i.deleteFramebuffer(w.__webglFramebuffer[U]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[U])}else{if(Array.isArray(w.__webglFramebuffer))for(let U=0;U<w.__webglFramebuffer.length;U++)i.deleteFramebuffer(w.__webglFramebuffer[U]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let U=0;U<w.__webglColorRenderbuffer.length;U++)w.__webglColorRenderbuffer[U]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[U]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const re=I.textures;for(let U=0,oe=re.length;U<oe;U++){const ee=n.get(re[U]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(re[U])}n.remove(I)}let H=0;function ne(){H=0}function se(){const I=H;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),H+=1,I}function ce(I){const w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function ue(I,w){const re=n.get(I);if(I.isVideoTexture&&We(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&re.__version!==I.version){const U=I.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{fe(re,I,w);return}}else I.isExternalTexture&&(re.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,re.__webglTexture,i.TEXTURE0+w)}function me(I,w){const re=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&re.__version!==I.version){fe(re,I,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,re.__webglTexture,i.TEXTURE0+w)}function Le(I,w){const re=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&re.__version!==I.version){fe(re,I,w);return}t.bindTexture(i.TEXTURE_3D,re.__webglTexture,i.TEXTURE0+w)}function ae(I,w){const re=n.get(I);if(I.version>0&&re.__version!==I.version){pe(re,I,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture,i.TEXTURE0+w)}const ye={[Pn]:i.REPEAT,[Bi]:i.CLAMP_TO_EDGE,[ea]:i.MIRRORED_REPEAT},Ue={[Sn]:i.NEAREST,[qh]:i.NEAREST_MIPMAP_NEAREST,[fr]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[Fo]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},Ge={[Jh]:i.NEVER,[nf]:i.ALWAYS,[$h]:i.LESS,[Pc]:i.LEQUAL,[Kh]:i.EQUAL,[tf]:i.GEQUAL,[Qh]:i.GREATER,[ef]:i.NOTEQUAL};function Me(I,w){if(w.type===Gn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Bn||w.magFilter===Fo||w.magFilter===fr||w.magFilter===Ti||w.minFilter===Bn||w.minFilter===Fo||w.minFilter===fr||w.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ye[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ye[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ye[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ue[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ue[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ge[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Sn||w.minFilter!==fr&&w.minFilter!==Ti||w.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function De(I,w){let re=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",P));const U=w.source;let oe=f.get(U);oe===void 0&&(oe={},f.set(U,oe));const ee=ce(w);if(ee!==I.__cacheKey){oe[ee]===void 0&&(oe[ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,re=!0),oe[ee].usedTimes++;const Pe=oe[I.__cacheKey];Pe!==void 0&&(oe[I.__cacheKey].usedTimes--,Pe.usedTimes===0&&T(w)),I.__cacheKey=ee,I.__webglTexture=oe[ee].texture}return re}function ot(I,w,re){return Math.floor(Math.floor(I/re)/w)}function Qe(I,w,re,U){const ee=I.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,re,U,w.data);else{ee.sort((R,z)=>R.start-z.start);let Pe=0;for(let R=1;R<ee.length;R++){const z=ee[Pe],j=ee[R],G=z.start+z.count,$=ot(j.start,w.width,4),x=ot(z.start,w.width,4);j.start<=G+1&&$===x&&ot(j.start+j.count-1,w.width,4)===$?z.count=Math.max(z.count,j.start+j.count-z.start):(++Pe,ee[Pe]=j)}ee.length=Pe+1;const de=i.getParameter(i.UNPACK_ROW_LENGTH),Ie=i.getParameter(i.UNPACK_SKIP_PIXELS),b=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let R=0,z=ee.length;R<z;R++){const j=ee[R],G=Math.floor(j.start/4),$=Math.ceil(j.count/4),x=G%w.width,_=Math.floor(G/w.width),D=$,J=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,x),i.pixelStorei(i.UNPACK_SKIP_ROWS,_),t.texSubImage2D(i.TEXTURE_2D,0,x,_,D,J,re,U,w.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,de),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),i.pixelStorei(i.UNPACK_SKIP_ROWS,b)}}function fe(I,w,re){let U=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(U=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(U=i.TEXTURE_3D);const oe=De(I,w),ee=w.source;t.bindTexture(U,I.__webglTexture,i.TEXTURE0+re);const Pe=n.get(ee);if(ee.version!==Pe.__version||oe===!0){t.activeTexture(i.TEXTURE0+re);const de=Ot.getPrimaries(Ot.workingColorSpace),Ie=w.colorSpace===bi?null:Ot.getPrimaries(w.colorSpace),b=w.colorSpace===bi||de===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,b);let R=g(w.image,!1,s.maxTextureSize);R=mt(w,R);const z=r.convert(w.format,w.colorSpace),j=r.convert(w.type);let G=E(w.internalFormat,z,j,w.colorSpace,w.isVideoTexture);Me(U,w);let $;const x=w.mipmaps,_=w.isVideoTexture!==!0,D=Pe.__version===void 0||oe===!0,J=ee.dataReady,B=N(w,R);if(w.isDepthTexture)G=S(w.format===fs,w.type),D&&(_?t.texStorage2D(i.TEXTURE_2D,1,G,R.width,R.height):t.texImage2D(i.TEXTURE_2D,0,G,R.width,R.height,0,z,j,null));else if(w.isDataTexture)if(x.length>0){_&&D&&t.texStorage2D(i.TEXTURE_2D,B,G,x[0].width,x[0].height);for(let V=0,X=x.length;V<X;V++)$=x[V],_?J&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,$.width,$.height,z,j,$.data):t.texImage2D(i.TEXTURE_2D,V,G,$.width,$.height,0,z,j,$.data);w.generateMipmaps=!1}else _?(D&&t.texStorage2D(i.TEXTURE_2D,B,G,R.width,R.height),J&&Qe(w,R,z,j)):t.texImage2D(i.TEXTURE_2D,0,G,R.width,R.height,0,z,j,R.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){_&&D&&t.texStorage3D(i.TEXTURE_2D_ARRAY,B,G,x[0].width,x[0].height,R.depth);for(let V=0,X=x.length;V<X;V++)if($=x[V],w.format!==Cn)if(z!==null)if(_){if(J)if(w.layerUpdates.size>0){const he=Yu($.width,$.height,w.format,w.type);for(const Ne of w.layerUpdates){const xe=$.data.subarray(Ne*he/$.data.BYTES_PER_ELEMENT,(Ne+1)*he/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,Ne,$.width,$.height,1,z,xe)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,$.width,$.height,R.depth,z,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,G,$.width,$.height,R.depth,0,$.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _?J&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,$.width,$.height,R.depth,z,j,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,V,G,$.width,$.height,R.depth,0,z,j,$.data)}else{_&&D&&t.texStorage2D(i.TEXTURE_2D,B,G,x[0].width,x[0].height);for(let V=0,X=x.length;V<X;V++)$=x[V],w.format!==Cn?z!==null?_?J&&t.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,$.width,$.height,z,$.data):t.compressedTexImage2D(i.TEXTURE_2D,V,G,$.width,$.height,0,$.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_?J&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,$.width,$.height,z,j,$.data):t.texImage2D(i.TEXTURE_2D,V,G,$.width,$.height,0,z,j,$.data)}else if(w.isDataArrayTexture)if(_){if(D&&t.texStorage3D(i.TEXTURE_2D_ARRAY,B,G,R.width,R.height,R.depth),J)if(w.layerUpdates.size>0){const V=Yu(R.width,R.height,w.format,w.type);for(const X of w.layerUpdates){const he=R.data.subarray(X*V/R.data.BYTES_PER_ELEMENT,(X+1)*V/R.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,X,R.width,R.height,1,z,j,he)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,R.width,R.height,R.depth,z,j,R.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,G,R.width,R.height,R.depth,0,z,j,R.data);else if(w.isData3DTexture)_?(D&&t.texStorage3D(i.TEXTURE_3D,B,G,R.width,R.height,R.depth),J&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,R.width,R.height,R.depth,z,j,R.data)):t.texImage3D(i.TEXTURE_3D,0,G,R.width,R.height,R.depth,0,z,j,R.data);else if(w.isFramebufferTexture){if(D)if(_)t.texStorage2D(i.TEXTURE_2D,B,G,R.width,R.height);else{let V=R.width,X=R.height;for(let he=0;he<B;he++)t.texImage2D(i.TEXTURE_2D,he,G,V,X,0,z,j,null),V>>=1,X>>=1}}else if(x.length>0){if(_&&D){const V=vt(x[0]);t.texStorage2D(i.TEXTURE_2D,B,G,V.width,V.height)}for(let V=0,X=x.length;V<X;V++)$=x[V],_?J&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,z,j,$):t.texImage2D(i.TEXTURE_2D,V,G,z,j,$);w.generateMipmaps=!1}else if(_){if(D){const V=vt(R);t.texStorage2D(i.TEXTURE_2D,B,G,V.width,V.height)}J&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,z,j,R)}else t.texImage2D(i.TEXTURE_2D,0,G,z,j,R);v(w)&&p(U),Pe.__version=ee.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function pe(I,w,re){if(w.image.length!==6)return;const U=De(I,w),oe=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+re);const ee=n.get(oe);if(oe.version!==ee.__version||U===!0){t.activeTexture(i.TEXTURE0+re);const Pe=Ot.getPrimaries(Ot.workingColorSpace),de=w.colorSpace===bi?null:Ot.getPrimaries(w.colorSpace),Ie=w.colorSpace===bi||Pe===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const b=w.isCompressedTexture||w.image[0].isCompressedTexture,R=w.image[0]&&w.image[0].isDataTexture,z=[];for(let X=0;X<6;X++)!b&&!R?z[X]=g(w.image[X],!0,s.maxCubemapSize):z[X]=R?w.image[X].image:w.image[X],z[X]=mt(w,z[X]);const j=z[0],G=r.convert(w.format,w.colorSpace),$=r.convert(w.type),x=E(w.internalFormat,G,$,w.colorSpace),_=w.isVideoTexture!==!0,D=ee.__version===void 0||U===!0,J=oe.dataReady;let B=N(w,j);Me(i.TEXTURE_CUBE_MAP,w);let V;if(b){_&&D&&t.texStorage2D(i.TEXTURE_CUBE_MAP,B,x,j.width,j.height);for(let X=0;X<6;X++){V=z[X].mipmaps;for(let he=0;he<V.length;he++){const Ne=V[he];w.format!==Cn?G!==null?_?J&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,he,0,0,Ne.width,Ne.height,G,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,he,x,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,he,0,0,Ne.width,Ne.height,G,$,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,he,x,Ne.width,Ne.height,0,G,$,Ne.data)}}}else{if(V=w.mipmaps,_&&D){V.length>0&&B++;const X=vt(z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,B,x,X.width,X.height)}for(let X=0;X<6;X++)if(R){_?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,z[X].width,z[X].height,G,$,z[X].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,x,z[X].width,z[X].height,0,G,$,z[X].data);for(let he=0;he<V.length;he++){const xe=V[he].image[X].image;_?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,he+1,0,0,xe.width,xe.height,G,$,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,he+1,x,xe.width,xe.height,0,G,$,xe.data)}}else{_?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,G,$,z[X]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,x,G,$,z[X]);for(let he=0;he<V.length;he++){const Ne=V[he];_?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,he+1,0,0,G,$,Ne.image[X]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,he+1,x,G,$,Ne.image[X])}}}v(w)&&p(i.TEXTURE_CUBE_MAP),ee.__version=oe.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ke(I,w,re,U,oe,ee){const Pe=r.convert(re.format,re.colorSpace),de=r.convert(re.type),Ie=E(re.internalFormat,Pe,de,re.colorSpace),b=n.get(w),R=n.get(re);if(R.__renderTarget=w,!b.__hasExternalTextures){const z=Math.max(1,w.width>>ee),j=Math.max(1,w.height>>ee);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,ee,Ie,z,j,w.depth,0,Pe,de,null):t.texImage2D(oe,ee,Ie,z,j,0,Pe,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Fe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,oe,R.__webglTexture,0,Re(w)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,U,oe,R.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(I,w,re){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){const U=w.depthTexture,oe=U&&U.isDepthTexture?U.type:null,ee=S(w.stencilBuffer,oe),Pe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=Re(w);Fe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,ee,w.width,w.height):re?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,ee,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ee,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,I)}else{const U=w.textures;for(let oe=0;oe<U.length;oe++){const ee=U[oe],Pe=r.convert(ee.format,ee.colorSpace),de=r.convert(ee.type),Ie=E(ee.internalFormat,Pe,de,ee.colorSpace),b=Re(w);re&&Fe(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,b,Ie,w.width,w.height):Fe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,b,Ie,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xe(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const U=n.get(w.depthTexture);U.__renderTarget=w,(!U.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ue(w.depthTexture,0);const oe=U.__webglTexture,ee=Re(w);if(w.depthTexture.format===Ws)Fe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(w.depthTexture.format===fs)Fe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function ft(I){const w=n.get(I),re=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){const U=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),U){const oe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,U.removeEventListener("dispose",oe)};U.addEventListener("dispose",oe),w.__depthDisposeCallback=oe}w.__boundDepthTexture=U}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(re)throw new Error("target.depthTexture not supported in Cube render targets");const U=I.texture.mipmaps;U&&U.length>0?Xe(w.__webglFramebuffer[0],I):Xe(w.__webglFramebuffer,I)}else if(re){w.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[U]),w.__webglDepthbuffer[U]===void 0)w.__webglDepthbuffer[U]=i.createRenderbuffer(),Se(w.__webglDepthbuffer[U],I,!1);else{const oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=w.__webglDepthbuffer[U];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ee)}}else{const U=I.texture.mipmaps;if(U&&U.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Se(w.__webglDepthbuffer,I,!1);else{const oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function At(I,w,re){const U=n.get(I);w!==void 0&&ke(U.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),re!==void 0&&ft(I)}function q(I){const w=I.texture,re=n.get(I),U=n.get(w);I.addEventListener("dispose",O);const oe=I.textures,ee=I.isWebGLCubeRenderTarget===!0,Pe=oe.length>1;if(Pe||(U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture()),U.__version=w.version,o.memory.textures++),ee){re.__webglFramebuffer=[];for(let de=0;de<6;de++)if(w.mipmaps&&w.mipmaps.length>0){re.__webglFramebuffer[de]=[];for(let Ie=0;Ie<w.mipmaps.length;Ie++)re.__webglFramebuffer[de][Ie]=i.createFramebuffer()}else re.__webglFramebuffer[de]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){re.__webglFramebuffer=[];for(let de=0;de<w.mipmaps.length;de++)re.__webglFramebuffer[de]=i.createFramebuffer()}else re.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let de=0,Ie=oe.length;de<Ie;de++){const b=n.get(oe[de]);b.__webglTexture===void 0&&(b.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Fe(I)===!1){re.__webglMultisampledFramebuffer=i.createFramebuffer(),re.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let de=0;de<oe.length;de++){const Ie=oe[de];re.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,re.__webglColorRenderbuffer[de]);const b=r.convert(Ie.format,Ie.colorSpace),R=r.convert(Ie.type),z=E(Ie.internalFormat,b,R,Ie.colorSpace,I.isXRRenderTarget===!0),j=Re(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,z,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,re.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(re.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(re.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture),Me(i.TEXTURE_CUBE_MAP,w);for(let de=0;de<6;de++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ie=0;Ie<w.mipmaps.length;Ie++)ke(re.__webglFramebuffer[de][Ie],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie);else ke(re.__webglFramebuffer[de],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);v(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let de=0,Ie=oe.length;de<Ie;de++){const b=oe[de],R=n.get(b);let z=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(z=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,R.__webglTexture),Me(z,b),ke(re.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0+de,z,0),v(b)&&p(z)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(de=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,U.__webglTexture),Me(de,w),w.mipmaps&&w.mipmaps.length>0)for(let Ie=0;Ie<w.mipmaps.length;Ie++)ke(re.__webglFramebuffer[Ie],I,w,i.COLOR_ATTACHMENT0,de,Ie);else ke(re.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,de,0);v(w)&&p(de),t.unbindTexture()}I.depthBuffer&&ft(I)}function Ae(I){const w=I.textures;for(let re=0,U=w.length;re<U;re++){const oe=w[re];if(v(oe)){const ee=M(I),Pe=n.get(oe).__webglTexture;t.bindTexture(ee,Pe),p(ee),t.unbindTexture()}}}const ge=[],ve=[];function be(I){if(I.samples>0){if(Fe(I)===!1){const w=I.textures,re=I.width,U=I.height;let oe=i.COLOR_BUFFER_BIT;const ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(I),de=w.length>1;if(de)for(let b=0;b<w.length;b++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+b,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+b,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const Ie=I.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let b=0;b<w.length;b++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[b]);const R=n.get(w[b]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,re,U,0,0,re,U,oe,i.NEAREST),h===!0&&(ge.length=0,ve.length=0,ge.push(i.COLOR_ATTACHMENT0+b),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ge.push(ee),ve.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ve)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let b=0;b<w.length;b++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+b,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[b]);const R=n.get(w[b]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+b,i.TEXTURE_2D,R,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&h){const w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Re(I){return Math.min(s.maxSamples,I.samples)}function Fe(I){const w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function We(I){const w=o.render.frame;l.get(I)!==w&&(l.set(I,w),I.update())}function mt(I,w){const re=I.colorSpace,U=I.format,oe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||re!==Hi&&re!==bi&&(Ot.getTransfer(re)===Gt?(U!==Cn||oe!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",re)),w}function vt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=ne,this.setTexture2D=ue,this.setTexture2DArray=me,this.setTexture3D=Le,this.setTextureCube=ae,this.rebindTextures=At,this.setupRenderTarget=q,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=Fe}function Hf(i,e){function t(n,s=bi){let r;const o=Ot.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Ga)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ec)return i.BYTE;if(n===bc)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===Ha)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===Ac)return i.ALPHA;if(n===Rc)return i.RGB;if(n===Cn)return i.RGBA;if(n===Ws)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===Xa)return i.RED;if(n===qa)return i.RED_INTEGER;if(n===Cc)return i.RG;if(n===ja)return i.RG_INTEGER;if(n===Ya)return i.RGBA_INTEGER;if(n===mr||n===gr||n===xr||n===vr)if(o===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ta||n===na||n===ia||n===sa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===na)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ia)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ra||n===oa||n===aa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ra||n===oa)return o===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===aa)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===la||n===ca||n===ua||n===ha||n===fa||n===da||n===pa||n===ma||n===ga||n===xa||n===va||n===_a||n===Ma||n===Sa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===la)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ca)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ua)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ha)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fa)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===da)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pa)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ma)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ga)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xa)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===va)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_a)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ma)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sa)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ya||n===Ea||n===ba)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ya)return o===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ea)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ba)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ta||n===wa||n===Aa||n===Ra)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ta)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ox=`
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

}`;class ax{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Bc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new tn({vertexShader:rx,fragmentShader:ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lx extends Gi{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",h=1,c=null,l=null,u=null,f=null,d=null,m=null;const g=typeof XRWebGLBinding<"u",v=new ax,p={},M=t.getContextAttributes();let E=null,S=null;const N=[],P=[],O=new Ve;let L=null;const T=new On;T.viewport=new qt;const A=new On;A.viewport=new qt;const H=[T,A],ne=new Nf;let se=null,ce=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(fe){let pe=N[fe];return pe===void 0&&(pe=new Oo,N[fe]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(fe){let pe=N[fe];return pe===void 0&&(pe=new Oo,N[fe]=pe),pe.getGripSpace()},this.getHand=function(fe){let pe=N[fe];return pe===void 0&&(pe=new Oo,N[fe]=pe),pe.getHandSpace()};function ue(fe){const pe=P.indexOf(fe.inputSource);if(pe===-1)return;const ke=N[pe];ke!==void 0&&(ke.update(fe.inputSource,fe.frame,c||o),ke.dispatchEvent({type:fe.type,data:fe.inputSource}))}function me(){s.removeEventListener("select",ue),s.removeEventListener("selectstart",ue),s.removeEventListener("selectend",ue),s.removeEventListener("squeeze",ue),s.removeEventListener("squeezestart",ue),s.removeEventListener("squeezeend",ue),s.removeEventListener("end",me),s.removeEventListener("inputsourceschange",Le);for(let fe=0;fe<N.length;fe++){const pe=P[fe];pe!==null&&(P[fe]=null,N[fe].disconnect(pe))}se=null,ce=null,v.reset();for(const fe in p)delete p[fe];e.setRenderTarget(E),d=null,f=null,u=null,s=null,S=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(fe){r=fe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(fe){a=fe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(fe){c=fe},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(fe){if(s=fe,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",ue),s.addEventListener("selectstart",ue),s.addEventListener("selectend",ue),s.addEventListener("squeeze",ue),s.addEventListener("squeezestart",ue),s.addEventListener("squeezeend",ue),s.addEventListener("end",me),s.addEventListener("inputsourceschange",Le),M.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(O),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ke=null,Se=null,Xe=null;M.depth&&(Xe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ke=M.stencil?fs:Ws,Se=M.stencil?hs:ki);const ft={colorFormat:t.RGBA8,depthFormat:Xe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ft),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new bn(f.textureWidth,f.textureHeight,{format:Cn,type:Xn,depthTexture:new el(f.textureWidth,f.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ke),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ke={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ke),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new bn(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await s.requestReferenceSpace(a),Qe.setContext(s),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Le(fe){for(let pe=0;pe<fe.removed.length;pe++){const ke=fe.removed[pe],Se=P.indexOf(ke);Se>=0&&(P[Se]=null,N[Se].disconnect(ke))}for(let pe=0;pe<fe.added.length;pe++){const ke=fe.added[pe];let Se=P.indexOf(ke);if(Se===-1){for(let ft=0;ft<N.length;ft++)if(ft>=P.length){P.push(ke),Se=ft;break}else if(P[ft]===null){P[ft]=ke,Se=ft;break}if(Se===-1)break}const Xe=N[Se];Xe&&Xe.connect(ke)}}const ae=new Z,ye=new Z;function Ue(fe,pe,ke){ae.setFromMatrixPosition(pe.matrixWorld),ye.setFromMatrixPosition(ke.matrixWorld);const Se=ae.distanceTo(ye),Xe=pe.projectionMatrix.elements,ft=ke.projectionMatrix.elements,At=Xe[14]/(Xe[10]-1),q=Xe[14]/(Xe[10]+1),Ae=(Xe[9]+1)/Xe[5],ge=(Xe[9]-1)/Xe[5],ve=(Xe[8]-1)/Xe[0],be=(ft[8]+1)/ft[0],Re=At*ve,Fe=At*be,We=Se/(-ve+be),mt=We*-ve;if(pe.matrixWorld.decompose(fe.position,fe.quaternion,fe.scale),fe.translateX(mt),fe.translateZ(We),fe.matrixWorld.compose(fe.position,fe.quaternion,fe.scale),fe.matrixWorldInverse.copy(fe.matrixWorld).invert(),Xe[10]===-1)fe.projectionMatrix.copy(pe.projectionMatrix),fe.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const vt=At+We,I=q+We,w=Re-mt,re=Fe+(Se-mt),U=Ae*q/I*vt,oe=ge*q/I*vt;fe.projectionMatrix.makePerspective(w,re,U,oe,vt,I),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert()}}function Ge(fe,pe){pe===null?fe.matrixWorld.copy(fe.matrix):fe.matrixWorld.multiplyMatrices(pe.matrixWorld,fe.matrix),fe.matrixWorldInverse.copy(fe.matrixWorld).invert()}this.updateCamera=function(fe){if(s===null)return;let pe=fe.near,ke=fe.far;v.texture!==null&&(v.depthNear>0&&(pe=v.depthNear),v.depthFar>0&&(ke=v.depthFar)),ne.near=A.near=T.near=pe,ne.far=A.far=T.far=ke,(se!==ne.near||ce!==ne.far)&&(s.updateRenderState({depthNear:ne.near,depthFar:ne.far}),se=ne.near,ce=ne.far),ne.layers.mask=fe.layers.mask|6,T.layers.mask=ne.layers.mask&3,A.layers.mask=ne.layers.mask&5;const Se=fe.parent,Xe=ne.cameras;Ge(ne,Se);for(let ft=0;ft<Xe.length;ft++)Ge(Xe[ft],Se);Xe.length===2?Ue(ne,T,A):ne.projectionMatrix.copy(T.projectionMatrix),Me(fe,ne,Se)};function Me(fe,pe,ke){ke===null?fe.matrix.copy(pe.matrixWorld):(fe.matrix.copy(ke.matrixWorld),fe.matrix.invert(),fe.matrix.multiply(pe.matrixWorld)),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.updateMatrixWorld(!0),fe.projectionMatrix.copy(pe.projectionMatrix),fe.projectionMatrixInverse.copy(pe.projectionMatrixInverse),fe.isPerspectiveCamera&&(fe.fov=Tr*2*Math.atan(1/fe.projectionMatrix.elements[5]),fe.zoom=1)}this.getCamera=function(){return ne},this.getFoveation=function(){if(!(f===null&&d===null))return h},this.setFoveation=function(fe){h=fe,f!==null&&(f.fixedFoveation=fe),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=fe)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(ne)},this.getCameraTexture=function(fe){return p[fe]};let De=null;function ot(fe,pe){if(l=pe.getViewerPose(c||o),m=pe,l!==null){const ke=l.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let Se=!1;ke.length!==ne.cameras.length&&(ne.cameras.length=0,Se=!0);for(let q=0;q<ke.length;q++){const Ae=ke[q];let ge=null;if(d!==null)ge=d.getViewport(Ae);else{const be=u.getViewSubImage(f,Ae);ge=be.viewport,q===0&&(e.setRenderTargetTextures(S,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(S))}let ve=H[q];ve===void 0&&(ve=new On,ve.layers.enable(q),ve.viewport=new qt,H[q]=ve),ve.matrix.fromArray(Ae.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(Ae.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(ge.x,ge.y,ge.width,ge.height),q===0&&(ne.matrix.copy(ve.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale)),Se===!0&&ne.cameras.push(ve)}const Xe=s.enabledFeatures;if(Xe&&Xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();const q=u.getDepthInformation(ke[0]);q&&q.isValid&&q.texture&&v.init(q,s.renderState)}if(Xe&&Xe.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let q=0;q<ke.length;q++){const Ae=ke[q].camera;if(Ae){let ge=p[Ae];ge||(ge=new Bc,p[Ae]=ge);const ve=u.getCameraImage(Ae);ge.sourceTexture=ve}}}}for(let ke=0;ke<N.length;ke++){const Se=P[ke],Xe=N[ke];Se!==null&&Xe!==void 0&&Xe.update(Se,pe,c||o)}De&&De(fe,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),m=null}const Qe=new Ff;Qe.setAnimationLoop(ot),this.setAnimationLoop=function(fe){De=fe},this.dispose=function(){}}}const Ki=new qn,cx=new zt;function ux(i,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function n(v,p){p.color.getRGB(v.fogColor.value,hf(i)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function s(v,p,M,E,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(v,p):p.isMeshToonMaterial?(r(v,p),u(v,p)):p.isMeshPhongMaterial?(r(v,p),l(v,p)):p.isMeshStandardMaterial?(r(v,p),f(v,p),p.isMeshPhysicalMaterial&&d(v,p,S)):p.isMeshMatcapMaterial?(r(v,p),m(v,p)):p.isMeshDepthMaterial?r(v,p):p.isMeshDistanceMaterial?(r(v,p),g(v,p)):p.isMeshNormalMaterial?r(v,p):p.isLineBasicMaterial?(o(v,p),p.isLineDashedMaterial&&a(v,p)):p.isPointsMaterial?h(v,p,M,E):p.isSpriteMaterial?c(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===pn&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===pn&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);const M=e.get(p),E=M.envMap,S=M.envMapRotation;E&&(v.envMap.value=E,Ki.copy(S),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),v.envMapRotation.value.setFromMatrix4(cx.makeRotationFromEuler(Ki)),v.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function o(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function a(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function h(v,p,M,E){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*M,v.scale.value=E*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function c(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function l(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function u(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function f(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function d(v,p,M){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=M.texture,v.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,p){p.matcap&&(v.matcap.value=p.matcap)}function g(v,p){const M=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(M.matrixWorld),v.nearDistance.value=M.shadow.camera.near,v.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hx(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(M,E){const S=E.program;n.uniformBlockBinding(M,S)}function c(M,E){let S=s[M.id];S===void 0&&(m(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",v));const N=E.program;n.updateUBOMapping(M,N);const P=e.render.frame;r[M.id]!==P&&(f(M),r[M.id]=P)}function l(M){const E=u();M.__bindingPointIndex=E;const S=i.createBuffer(),N=M.__size,P=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,N,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,S),S}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const E=s[M.id],S=M.uniforms,N=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let P=0,O=S.length;P<O;P++){const L=Array.isArray(S[P])?S[P]:[S[P]];for(let T=0,A=L.length;T<A;T++){const H=L[T];if(d(H,P,T,N)===!0){const ne=H.__offset,se=Array.isArray(H.value)?H.value:[H.value];let ce=0;for(let ue=0;ue<se.length;ue++){const me=se[ue],Le=g(me);typeof me=="number"||typeof me=="boolean"?(H.__data[0]=me,i.bufferSubData(i.UNIFORM_BUFFER,ne+ce,H.__data)):me.isMatrix3?(H.__data[0]=me.elements[0],H.__data[1]=me.elements[1],H.__data[2]=me.elements[2],H.__data[3]=0,H.__data[4]=me.elements[3],H.__data[5]=me.elements[4],H.__data[6]=me.elements[5],H.__data[7]=0,H.__data[8]=me.elements[6],H.__data[9]=me.elements[7],H.__data[10]=me.elements[8],H.__data[11]=0):(me.toArray(H.__data,ce),ce+=Le.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,ne,H.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,E,S,N){const P=M.value,O=E+"_"+S;if(N[O]===void 0)return typeof P=="number"||typeof P=="boolean"?N[O]=P:N[O]=P.clone(),!0;{const L=N[O];if(typeof P=="number"||typeof P=="boolean"){if(L!==P)return N[O]=P,!0}else if(L.equals(P)===!1)return L.copy(P),!0}return!1}function m(M){const E=M.uniforms;let S=0;const N=16;for(let O=0,L=E.length;O<L;O++){const T=Array.isArray(E[O])?E[O]:[E[O]];for(let A=0,H=T.length;A<H;A++){const ne=T[A],se=Array.isArray(ne.value)?ne.value:[ne.value];for(let ce=0,ue=se.length;ce<ue;ce++){const me=se[ce],Le=g(me),ae=S%N,ye=ae%Le.boundary,Ue=ae+ye;S+=ye,Ue!==0&&N-Ue<Le.storage&&(S+=N-Ue),ne.__data=new Float32Array(Le.storage/Float32Array.BYTES_PER_ELEMENT),ne.__offset=S,S+=Le.storage}}}const P=S%N;return P>0&&(S+=N-P),M.__size=S,M.__cache={},this}function g(M){const E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=48,E.storage=48):M.isMatrix4?(E.boundary=64,E.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),E}function v(M){const E=M.target;E.removeEventListener("dispose",v);const S=o.indexOf(E.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:h,update:c,dispose:p}}class fx{constructor(e={}){const{canvas:t=of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),g=new Int32Array(4);let v=null,p=null;const M=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let N=!1;this._outputColorSpace=Xt;let P=0,O=0,L=null,T=-1,A=null;const H=new qt,ne=new qt;let se=null;const ce=new pt(0);let ue=0,me=t.width,Le=t.height,ae=1,ye=null,Ue=null;const Ge=new qt(0,0,me,Le),Me=new qt(0,0,me,Le);let De=!1;const ot=new Ka;let Qe=!1,fe=!1;const pe=new zt,ke=new Z,Se=new qt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ft=!1;function At(){return L===null?ae:1}let q=n;function Ae(y,C){return t.getContext(y,C)}try{const y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",B,!1),t.addEventListener("webglcontextcreationerror",V,!1),q===null){const C="webgl2";if(q=Ae(C,y),q===null)throw Ae(C)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let ge,ve,be,Re,Fe,We,mt,vt,I,w,re,U,oe,ee,Pe,de,Ie,b,R,z,j,G,$,x;function _(){ge=new E1(q),ge.init(),G=new Hf(q,ge),ve=new g1(q,ge,e,G),be=new ix(q,ge),ve.reversedDepthBuffer&&f&&be.buffers.depth.setReversed(!0),Re=new w1(q),Fe=new Wg,We=new sx(q,ge,be,Fe,ve,G,Re),mt=new v1(S),vt=new y1(S),I=new Ip(q),$=new p1(q,I),w=new b1(q,I,Re,$),re=new R1(q,w,I,Re),R=new A1(q,ve,We),de=new x1(Fe),U=new Gg(S,mt,vt,ge,ve,$,de),oe=new ux(S,Fe),ee=new qg,Pe=new Kg(ge),b=new d1(S,mt,vt,be,re,d,h),Ie=new tx(S,re,ve),x=new hx(q,Re,ve,be),z=new m1(q,ge,Re),j=new T1(q,ge,Re),Re.programs=U.programs,S.capabilities=ve,S.extensions=ge,S.properties=Fe,S.renderLists=ee,S.shadowMap=Ie,S.state=be,S.info=Re}_();const D=new lx(S,q);this.xr=D,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const y=ge.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=ge.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(y){y!==void 0&&(ae=y,this.setSize(me,Le,!1))},this.getSize=function(y){return y.set(me,Le)},this.setSize=function(y,C,Y=!0){if(D.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}me=y,Le=C,t.width=Math.floor(y*ae),t.height=Math.floor(C*ae),Y===!0&&(t.style.width=y+"px",t.style.height=C+"px"),this.setViewport(0,0,y,C)},this.getDrawingBufferSize=function(y){return y.set(me*ae,Le*ae).floor()},this.setDrawingBufferSize=function(y,C,Y){me=y,Le=C,ae=Y,t.width=Math.floor(y*Y),t.height=Math.floor(C*Y),this.setViewport(0,0,y,C)},this.getCurrentViewport=function(y){return y.copy(H)},this.getViewport=function(y){return y.copy(Ge)},this.setViewport=function(y,C,Y,k){y.isVector4?Ge.set(y.x,y.y,y.z,y.w):Ge.set(y,C,Y,k),be.viewport(H.copy(Ge).multiplyScalar(ae).round())},this.getScissor=function(y){return y.copy(Me)},this.setScissor=function(y,C,Y,k){y.isVector4?Me.set(y.x,y.y,y.z,y.w):Me.set(y,C,Y,k),be.scissor(ne.copy(Me).multiplyScalar(ae).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(y){be.setScissorTest(De=y)},this.setOpaqueSort=function(y){ye=y},this.setTransparentSort=function(y){Ue=y},this.getClearColor=function(y){return y.copy(b.getClearColor())},this.setClearColor=function(){b.setClearColor(...arguments)},this.getClearAlpha=function(){return b.getClearAlpha()},this.setClearAlpha=function(){b.setClearAlpha(...arguments)},this.clear=function(y=!0,C=!0,Y=!0){let k=0;if(y){let W=!1;if(L!==null){const Q=L.texture.format;W=Q===Ya||Q===ja||Q===qa}if(W){const Q=L.texture.type,F=Q===Xn||Q===ki||Q===Gs||Q===hs||Q===Ga||Q===Wa,K=b.getClearColor(),te=b.getClearAlpha(),le=K.r,Te=K.g,we=K.b;F?(m[0]=le,m[1]=Te,m[2]=we,m[3]=te,q.clearBufferuiv(q.COLOR,0,m)):(g[0]=le,g[1]=Te,g[2]=we,g[3]=te,q.clearBufferiv(q.COLOR,0,g))}else k|=q.COLOR_BUFFER_BIT}C&&(k|=q.DEPTH_BUFFER_BIT),Y&&(k|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",B,!1),t.removeEventListener("webglcontextcreationerror",V,!1),b.dispose(),ee.dispose(),Pe.dispose(),Fe.dispose(),mt.dispose(),vt.dispose(),re.dispose(),$.dispose(),x.dispose(),U.dispose(),D.dispose(),D.removeEventListener("sessionstart",Et),D.removeEventListener("sessionend",Tt),Dt.stop()};function J(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function B(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const y=Re.autoReset,C=Ie.enabled,Y=Ie.autoUpdate,k=Ie.needsUpdate,W=Ie.type;_(),Re.autoReset=y,Ie.enabled=C,Ie.autoUpdate=Y,Ie.needsUpdate=k,Ie.type=W}function V(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function X(y){const C=y.target;C.removeEventListener("dispose",X),he(C)}function he(y){Ne(y),Fe.remove(y)}function Ne(y){const C=Fe.get(y).programs;C!==void 0&&(C.forEach(function(Y){U.releaseProgram(Y)}),y.isShaderMaterial&&U.releaseShaderCache(y))}this.renderBufferDirect=function(y,C,Y,k,W,Q){C===null&&(C=Xe);const F=W.isMesh&&W.matrixWorld.determinant()<0,K=Mt(y,C,Y,k,W);be.setMaterial(k,F);let te=Y.index,le=1;if(k.wireframe===!0){if(te=w.getWireframeAttribute(Y),te===void 0)return;le=2}const Te=Y.drawRange,we=Y.attributes.position;let He=Te.start*le,tt=(Te.start+Te.count)*le;Q!==null&&(He=Math.max(He,Q.start*le),tt=Math.min(tt,(Q.start+Q.count)*le)),te!==null?(He=Math.max(He,0),tt=Math.min(tt,te.count)):we!=null&&(He=Math.max(He,0),tt=Math.min(tt,we.count));const xt=tt-He;if(xt<0||xt===1/0)return;$.setup(W,k,K,Y,te);let yt,ct=z;if(te!==null&&(yt=I.get(te),ct=j,ct.setIndex(yt)),W.isMesh)k.wireframe===!0?(be.setLineWidth(k.wireframeLinewidth*At()),ct.setMode(q.LINES)):ct.setMode(q.TRIANGLES);else if(W.isLine){let it=k.linewidth;it===void 0&&(it=1),be.setLineWidth(it*At()),W.isLineSegments?ct.setMode(q.LINES):W.isLineLoop?ct.setMode(q.LINE_LOOP):ct.setMode(q.LINE_STRIP)}else W.isPoints?ct.setMode(q.POINTS):W.isSprite&&ct.setMode(q.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ge.get("WEBGL_multi_draw"))ct.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const it=W._multiDrawStarts,wt=W._multiDrawCounts,dt=W._multiDrawCount,bt=te?I.get(te).bytesPerElement:1,Ee=Fe.get(k).currentProgram.getUniforms();for(let Ze=0;Ze<dt;Ze++)Ee.setValue(q,"_gl_DrawID",Ze),ct.render(it[Ze]/bt,wt[Ze])}else if(W.isInstancedMesh)ct.renderInstances(He,xt,W.count);else if(Y.isInstancedBufferGeometry){const it=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,wt=Math.min(Y.instanceCount,it);ct.renderInstances(He,xt,wt)}else ct.render(He,xt)};function xe(y,C,Y){y.transparent===!0&&y.side===Yt&&y.forceSinglePass===!1?(y.side=pn,y.needsUpdate=!0,je(y,C,Y),y.side=pi,y.needsUpdate=!0,je(y,C,Y),y.side=Yt):je(y,C,Y)}this.compile=function(y,C,Y=null){Y===null&&(Y=y),p=Pe.get(Y),p.init(C),E.push(p),Y.traverseVisible(function(W){W.isLight&&W.layers.test(C.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),y!==Y&&y.traverseVisible(function(W){W.isLight&&W.layers.test(C.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();const k=new Set;return y.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const Q=W.material;if(Q)if(Array.isArray(Q))for(let F=0;F<Q.length;F++){const K=Q[F];xe(K,Y,W),k.add(K)}else xe(Q,Y,W),k.add(Q)}),p=E.pop(),k},this.compileAsync=function(y,C,Y=null){const k=this.compile(y,C,Y);return new Promise(W=>{function Q(){if(k.forEach(function(F){Fe.get(F).currentProgram.isReady()&&k.delete(F)}),k.size===0){W(y);return}setTimeout(Q,10)}ge.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let at=null;function st(y){at&&at(y)}function Et(){Dt.stop()}function Tt(){Dt.start()}const Dt=new Ff;Dt.setAnimationLoop(st),typeof self<"u"&&Dt.setContext(self),this.setAnimationLoop=function(y){at=y,D.setAnimationLoop(y),y===null?Dt.stop():Dt.start()},D.addEventListener("sessionstart",Et),D.addEventListener("sessionend",Tt),this.render=function(y,C){if(C!==void 0&&C.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),D.enabled===!0&&D.isPresenting===!0&&(D.cameraAutoUpdate===!0&&D.updateCamera(C),C=D.getCamera()),y.isScene===!0&&y.onBeforeRender(S,y,C,L),p=Pe.get(y,E.length),p.init(C),E.push(p),pe.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),ot.setFromProjectionMatrix(pe,ii,C.reversedDepth),fe=this.localClippingEnabled,Qe=de.init(this.clippingPlanes,fe),v=ee.get(y,M.length),v.init(),M.push(v),D.enabled===!0&&D.isPresenting===!0){const Q=S.xr.getDepthSensingMesh();Q!==null&&Bt(Q,C,-1/0,S.sortObjects)}Bt(y,C,0,S.sortObjects),v.finish(),S.sortObjects===!0&&v.sort(ye,Ue),ft=D.enabled===!1||D.isPresenting===!1||D.hasDepthSensing()===!1,ft&&b.addToRenderList(v,y),this.info.render.frame++,Qe===!0&&de.beginShadows();const Y=p.state.shadowsArray;Ie.render(Y,y,C),Qe===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=v.opaque,W=v.transmissive;if(p.setupLights(),C.isArrayCamera){const Q=C.cameras;if(W.length>0)for(let F=0,K=Q.length;F<K;F++){const te=Q[F];ie(k,W,y,te)}ft&&b.render(y);for(let F=0,K=Q.length;F<K;F++){const te=Q[F];_t(v,y,te,te.viewport)}}else W.length>0&&ie(k,W,y,C),ft&&b.render(y),_t(v,y,C);L!==null&&O===0&&(We.updateMultisampleRenderTarget(L),We.updateRenderTargetMipmap(L)),y.isScene===!0&&y.onAfterRender(S,y,C),$.resetDefaultState(),T=-1,A=null,E.pop(),E.length>0?(p=E[E.length-1],Qe===!0&&de.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?v=M[M.length-1]:v=null};function Bt(y,C,Y,k){if(y.visible===!1)return;if(y.layers.test(C.layers)){if(y.isGroup)Y=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(C);else if(y.isLight)p.pushLight(y),y.castShadow&&p.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||ot.intersectsSprite(y)){k&&Se.setFromMatrixPosition(y.matrixWorld).applyMatrix4(pe);const F=re.update(y),K=y.material;K.visible&&v.push(y,F,K,Y,Se.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||ot.intersectsObject(y))){const F=re.update(y),K=y.material;if(k&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Se.copy(y.boundingSphere.center)):(F.boundingSphere===null&&F.computeBoundingSphere(),Se.copy(F.boundingSphere.center)),Se.applyMatrix4(y.matrixWorld).applyMatrix4(pe)),Array.isArray(K)){const te=F.groups;for(let le=0,Te=te.length;le<Te;le++){const we=te[le],He=K[we.materialIndex];He&&He.visible&&v.push(y,F,He,Y,Se.z,we)}}else K.visible&&v.push(y,F,K,Y,Se.z,null)}}const Q=y.children;for(let F=0,K=Q.length;F<K;F++)Bt(Q[F],C,Y,k)}function _t(y,C,Y,k){const W=y.opaque,Q=y.transmissive,F=y.transparent;p.setupLightsView(Y),Qe===!0&&de.setGlobalState(S.clippingPlanes,Y),k&&be.viewport(H.copy(k)),W.length>0&&qe(W,C,Y),Q.length>0&&qe(Q,C,Y),F.length>0&&qe(F,C,Y),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function ie(y,C,Y,k){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[k.id]===void 0&&(p.state.transmissionRenderTarget[k.id]=new bn(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float")?Vn:Xn,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ot.workingColorSpace}));const Q=p.state.transmissionRenderTarget[k.id],F=k.viewport||H;Q.setSize(F.z*S.transmissionResolutionScale,F.w*S.transmissionResolutionScale);const K=S.getRenderTarget(),te=S.getActiveCubeFace(),le=S.getActiveMipmapLevel();S.setRenderTarget(Q),S.getClearColor(ce),ue=S.getClearAlpha(),ue<1&&S.setClearColor(16777215,.5),S.clear(),ft&&b.render(Y);const Te=S.toneMapping;S.toneMapping=Ai;const we=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),p.setupLightsView(k),Qe===!0&&de.setGlobalState(S.clippingPlanes,k),qe(y,Y,k),We.updateMultisampleRenderTarget(Q),We.updateRenderTargetMipmap(Q),ge.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let tt=0,xt=C.length;tt<xt;tt++){const yt=C[tt],ct=yt.object,it=yt.geometry,wt=yt.material,dt=yt.group;if(wt.side===Yt&&ct.layers.test(k.layers)){const bt=wt.side;wt.side=pn,wt.needsUpdate=!0,Ce(ct,Y,k,it,wt,dt),wt.side=bt,wt.needsUpdate=!0,He=!0}}He===!0&&(We.updateMultisampleRenderTarget(Q),We.updateRenderTargetMipmap(Q))}S.setRenderTarget(K,te,le),S.setClearColor(ce,ue),we!==void 0&&(k.viewport=we),S.toneMapping=Te}function qe(y,C,Y){const k=C.isScene===!0?C.overrideMaterial:null;for(let W=0,Q=y.length;W<Q;W++){const F=y[W],K=F.object,te=F.geometry,le=F.group;let Te=F.material;Te.allowOverride===!0&&k!==null&&(Te=k),K.layers.test(Y.layers)&&Ce(K,C,Y,te,Te,le)}}function Ce(y,C,Y,k,W,Q){y.onBeforeRender(S,C,Y,k,W,Q),y.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),W.onBeforeRender(S,C,Y,k,y,Q),W.transparent===!0&&W.side===Yt&&W.forceSinglePass===!1?(W.side=pn,W.needsUpdate=!0,S.renderBufferDirect(Y,C,k,W,y,Q),W.side=pi,W.needsUpdate=!0,S.renderBufferDirect(Y,C,k,W,y,Q),W.side=Yt):S.renderBufferDirect(Y,C,k,W,y,Q),y.onAfterRender(S,C,Y,k,W,Q)}function je(y,C,Y){C.isScene!==!0&&(C=Xe);const k=Fe.get(y),W=p.state.lights,Q=p.state.shadowsArray,F=W.state.version,K=U.getParameters(y,W.state,Q,C,Y),te=U.getProgramCacheKey(K);let le=k.programs;k.environment=y.isMeshStandardMaterial?C.environment:null,k.fog=C.fog,k.envMap=(y.isMeshStandardMaterial?vt:mt).get(y.envMap||k.environment),k.envMapRotation=k.environment!==null&&y.envMap===null?C.environmentRotation:y.envMapRotation,le===void 0&&(y.addEventListener("dispose",X),le=new Map,k.programs=le);let Te=le.get(te);if(Te!==void 0){if(k.currentProgram===Te&&k.lightsStateVersion===F)return Oe(y,K),Te}else K.uniforms=U.getUniforms(y),y.onBeforeCompile(K,S),Te=U.acquireProgram(K,te),le.set(te,Te),k.uniforms=K.uniforms;const we=k.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(we.clippingPlanes=de.uniform),Oe(y,K),k.needsLights=St(y),k.lightsStateVersion=F,k.needsLights&&(we.ambientLightColor.value=W.state.ambient,we.lightProbe.value=W.state.probe,we.directionalLights.value=W.state.directional,we.directionalLightShadows.value=W.state.directionalShadow,we.spotLights.value=W.state.spot,we.spotLightShadows.value=W.state.spotShadow,we.rectAreaLights.value=W.state.rectArea,we.ltc_1.value=W.state.rectAreaLTC1,we.ltc_2.value=W.state.rectAreaLTC2,we.pointLights.value=W.state.point,we.pointLightShadows.value=W.state.pointShadow,we.hemisphereLights.value=W.state.hemi,we.directionalShadowMap.value=W.state.directionalShadowMap,we.directionalShadowMatrix.value=W.state.directionalShadowMatrix,we.spotShadowMap.value=W.state.spotShadowMap,we.spotLightMatrix.value=W.state.spotLightMatrix,we.spotLightMap.value=W.state.spotLightMap,we.pointShadowMap.value=W.state.pointShadowMap,we.pointShadowMatrix.value=W.state.pointShadowMatrix),k.currentProgram=Te,k.uniformsList=null,Te}function $e(y){if(y.uniformsList===null){const C=y.currentProgram.getUniforms();y.uniformsList=Bo.seqWithValue(C.seq,y.uniforms)}return y.uniformsList}function Oe(y,C){const Y=Fe.get(y);Y.outputColorSpace=C.outputColorSpace,Y.batching=C.batching,Y.batchingColor=C.batchingColor,Y.instancing=C.instancing,Y.instancingColor=C.instancingColor,Y.instancingMorph=C.instancingMorph,Y.skinning=C.skinning,Y.morphTargets=C.morphTargets,Y.morphNormals=C.morphNormals,Y.morphColors=C.morphColors,Y.morphTargetsCount=C.morphTargetsCount,Y.numClippingPlanes=C.numClippingPlanes,Y.numIntersection=C.numClipIntersection,Y.vertexAlphas=C.vertexAlphas,Y.vertexTangents=C.vertexTangents,Y.toneMapping=C.toneMapping}function Mt(y,C,Y,k,W){C.isScene!==!0&&(C=Xe),We.resetTextureUnits();const Q=C.fog,F=k.isMeshStandardMaterial?C.environment:null,K=L===null?S.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Hi,te=(k.isMeshStandardMaterial?vt:mt).get(k.envMap||F),le=k.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Te=!!Y.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),we=!!Y.morphAttributes.position,He=!!Y.morphAttributes.normal,tt=!!Y.morphAttributes.color;let xt=Ai;k.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(xt=S.toneMapping);const yt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ct=yt!==void 0?yt.length:0,it=Fe.get(k),wt=p.state.lights;if(Qe===!0&&(fe===!0||y!==A)){const Rt=y===A&&k.id===T;de.setState(k,y,Rt)}let dt=!1;k.version===it.__version?(it.needsLights&&it.lightsStateVersion!==wt.state.version||it.outputColorSpace!==K||W.isBatchedMesh&&it.batching===!1||!W.isBatchedMesh&&it.batching===!0||W.isBatchedMesh&&it.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&it.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&it.instancing===!1||!W.isInstancedMesh&&it.instancing===!0||W.isSkinnedMesh&&it.skinning===!1||!W.isSkinnedMesh&&it.skinning===!0||W.isInstancedMesh&&it.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&it.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&it.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&it.instancingMorph===!1&&W.morphTexture!==null||it.envMap!==te||k.fog===!0&&it.fog!==Q||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==de.numPlanes||it.numIntersection!==de.numIntersection)||it.vertexAlphas!==le||it.vertexTangents!==Te||it.morphTargets!==we||it.morphNormals!==He||it.morphColors!==tt||it.toneMapping!==xt||it.morphTargetsCount!==ct)&&(dt=!0):(dt=!0,it.__version=k.version);let bt=it.currentProgram;dt===!0&&(bt=je(k,C,W));let Ee=!1,Ze=!1,Ke=!1;const ut=bt.getUniforms(),rt=it.uniforms;if(be.useProgram(bt.program)&&(Ee=!0,Ze=!0,Ke=!0),k.id!==T&&(T=k.id,Ze=!0),Ee||A!==y){be.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ut.setValue(q,"projectionMatrix",y.projectionMatrix),ut.setValue(q,"viewMatrix",y.matrixWorldInverse);const Vt=ut.map.cameraPosition;Vt!==void 0&&Vt.setValue(q,ke.setFromMatrixPosition(y.matrixWorld)),ve.logarithmicDepthBuffer&&ut.setValue(q,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ut.setValue(q,"isOrthographic",y.isOrthographicCamera===!0),A!==y&&(A=y,Ze=!0,Ke=!0)}if(W.isSkinnedMesh){ut.setOptional(q,W,"bindMatrix"),ut.setOptional(q,W,"bindMatrixInverse");const Rt=W.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),ut.setValue(q,"boneTexture",Rt.boneTexture,We))}W.isBatchedMesh&&(ut.setOptional(q,W,"batchingTexture"),ut.setValue(q,"batchingTexture",W._matricesTexture,We),ut.setOptional(q,W,"batchingIdTexture"),ut.setValue(q,"batchingIdTexture",W._indirectTexture,We),ut.setOptional(q,W,"batchingColorTexture"),W._colorsTexture!==null&&ut.setValue(q,"batchingColorTexture",W._colorsTexture,We));const Ft=Y.morphAttributes;if((Ft.position!==void 0||Ft.normal!==void 0||Ft.color!==void 0)&&R.update(W,Y,bt),(Ze||it.receiveShadow!==W.receiveShadow)&&(it.receiveShadow=W.receiveShadow,ut.setValue(q,"receiveShadow",W.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(rt.envMap.value=te,rt.flipEnvMap.value=te.isCubeTexture&&te.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&C.environment!==null&&(rt.envMapIntensity.value=C.environmentIntensity),Ze&&(ut.setValue(q,"toneMappingExposure",S.toneMappingExposure),it.needsLights&&gt(rt,Ke),Q&&k.fog===!0&&oe.refreshFogUniforms(rt,Q),oe.refreshMaterialUniforms(rt,k,ae,Le,p.state.transmissionRenderTarget[y.id]),Bo.upload(q,$e(it),rt,We)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Bo.upload(q,$e(it),rt,We),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ut.setValue(q,"center",W.center),ut.setValue(q,"modelViewMatrix",W.modelViewMatrix),ut.setValue(q,"normalMatrix",W.normalMatrix),ut.setValue(q,"modelMatrix",W.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const Rt=k.uniformsGroups;for(let Vt=0,xn=Rt.length;Vt<xn;Vt++){const Jt=Rt[Vt];x.update(Jt,bt),x.bind(Jt,bt)}}return bt}function gt(y,C){y.ambientLightColor.needsUpdate=C,y.lightProbe.needsUpdate=C,y.directionalLights.needsUpdate=C,y.directionalLightShadows.needsUpdate=C,y.pointLights.needsUpdate=C,y.pointLightShadows.needsUpdate=C,y.spotLights.needsUpdate=C,y.spotLightShadows.needsUpdate=C,y.rectAreaLights.needsUpdate=C,y.hemisphereLights.needsUpdate=C}function St(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(y,C,Y){const k=Fe.get(y);k.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Fe.get(y.texture).__webglTexture=C,Fe.get(y.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:Y,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,C){const Y=Fe.get(y);Y.__webglFramebuffer=C,Y.__useDefaultFramebuffer=C===void 0};const Je=q.createFramebuffer();this.setRenderTarget=function(y,C=0,Y=0){L=y,P=C,O=Y;let k=!0,W=null,Q=!1,F=!1;if(y){const te=Fe.get(y);if(te.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(q.FRAMEBUFFER,null),k=!1;else if(te.__webglFramebuffer===void 0)We.setupRenderTarget(y);else if(te.__hasExternalTextures)We.rebindTextures(y,Fe.get(y.texture).__webglTexture,Fe.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const we=y.depthTexture;if(te.__boundDepthTexture!==we){if(we!==null&&Fe.has(we)&&(y.width!==we.image.width||y.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(y)}}const le=y.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(F=!0);const Te=Fe.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Te[C])?W=Te[C][Y]:W=Te[C],Q=!0):y.samples>0&&We.useMultisampledRTT(y)===!1?W=Fe.get(y).__webglMultisampledFramebuffer:Array.isArray(Te)?W=Te[Y]:W=Te,H.copy(y.viewport),ne.copy(y.scissor),se=y.scissorTest}else H.copy(Ge).multiplyScalar(ae).floor(),ne.copy(Me).multiplyScalar(ae).floor(),se=De;if(Y!==0&&(W=Je),be.bindFramebuffer(q.FRAMEBUFFER,W)&&k&&be.drawBuffers(y,W),be.viewport(H),be.scissor(ne),be.setScissorTest(se),Q){const te=Fe.get(y.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+C,te.__webglTexture,Y)}else if(F){const te=C;for(let le=0;le<y.textures.length;le++){const Te=Fe.get(y.textures[le]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+le,Te.__webglTexture,Y,te)}}else if(y!==null&&Y!==0){const te=Fe.get(y.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,te.__webglTexture,Y)}T=-1},this.readRenderTargetPixels=function(y,C,Y,k,W,Q,F,K=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let te=Fe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&F!==void 0&&(te=te[F]),te){be.bindFramebuffer(q.FRAMEBUFFER,te);try{const le=y.textures[K],Te=le.format,we=le.type;if(!ve.textureFormatReadable(Te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ve.textureTypeReadable(we)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=y.width-k&&Y>=0&&Y<=y.height-W&&(y.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+K),q.readPixels(C,Y,k,W,G.convert(Te),G.convert(we),Q))}finally{const le=L!==null?Fe.get(L).__webglFramebuffer:null;be.bindFramebuffer(q.FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(y,C,Y,k,W,Q,F,K=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let te=Fe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&F!==void 0&&(te=te[F]),te)if(C>=0&&C<=y.width-k&&Y>=0&&Y<=y.height-W){be.bindFramebuffer(q.FRAMEBUFFER,te);const le=y.textures[K],Te=le.format,we=le.type;if(!ve.textureFormatReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ve.textureTypeReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const He=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,He),q.bufferData(q.PIXEL_PACK_BUFFER,Q.byteLength,q.STREAM_READ),y.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+K),q.readPixels(C,Y,k,W,G.convert(Te),G.convert(we),0);const tt=L!==null?Fe.get(L).__webglFramebuffer:null;be.bindFramebuffer(q.FRAMEBUFFER,tt);const xt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await bd(q,xt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,He),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Q),q.deleteBuffer(He),q.deleteSync(xt),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,C=null,Y=0){const k=Math.pow(2,-Y),W=Math.floor(y.image.width*k),Q=Math.floor(y.image.height*k),F=C!==null?C.x:0,K=C!==null?C.y:0;We.setTexture2D(y,0),q.copyTexSubImage2D(q.TEXTURE_2D,Y,0,0,F,K,W,Q),be.unbindTexture()};const _e=q.createFramebuffer(),ze=q.createFramebuffer();this.copyTextureToTexture=function(y,C,Y=null,k=null,W=0,Q=null){Q===null&&(W!==0?(Ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=W,W=0):Q=0);let F,K,te,le,Te,we,He,tt,xt;const yt=y.isCompressedTexture?y.mipmaps[Q]:y.image;if(Y!==null)F=Y.max.x-Y.min.x,K=Y.max.y-Y.min.y,te=Y.isBox3?Y.max.z-Y.min.z:1,le=Y.min.x,Te=Y.min.y,we=Y.isBox3?Y.min.z:0;else{const Ft=Math.pow(2,-W);F=Math.floor(yt.width*Ft),K=Math.floor(yt.height*Ft),y.isDataArrayTexture?te=yt.depth:y.isData3DTexture?te=Math.floor(yt.depth*Ft):te=1,le=0,Te=0,we=0}k!==null?(He=k.x,tt=k.y,xt=k.z):(He=0,tt=0,xt=0);const ct=G.convert(C.format),it=G.convert(C.type);let wt;C.isData3DTexture?(We.setTexture3D(C,0),wt=q.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(We.setTexture2DArray(C,0),wt=q.TEXTURE_2D_ARRAY):(We.setTexture2D(C,0),wt=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,C.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,C.unpackAlignment);const dt=q.getParameter(q.UNPACK_ROW_LENGTH),bt=q.getParameter(q.UNPACK_IMAGE_HEIGHT),Ee=q.getParameter(q.UNPACK_SKIP_PIXELS),Ze=q.getParameter(q.UNPACK_SKIP_ROWS),Ke=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,yt.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,yt.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,le),q.pixelStorei(q.UNPACK_SKIP_ROWS,Te),q.pixelStorei(q.UNPACK_SKIP_IMAGES,we);const ut=y.isDataArrayTexture||y.isData3DTexture,rt=C.isDataArrayTexture||C.isData3DTexture;if(y.isDepthTexture){const Ft=Fe.get(y),Rt=Fe.get(C),Vt=Fe.get(Ft.__renderTarget),xn=Fe.get(Rt.__renderTarget);be.bindFramebuffer(q.READ_FRAMEBUFFER,Vt.__webglFramebuffer),be.bindFramebuffer(q.DRAW_FRAMEBUFFER,xn.__webglFramebuffer);for(let Jt=0;Jt<te;Jt++)ut&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Fe.get(y).__webglTexture,W,we+Jt),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Fe.get(C).__webglTexture,Q,xt+Jt)),q.blitFramebuffer(le,Te,F,K,He,tt,F,K,q.DEPTH_BUFFER_BIT,q.NEAREST);be.bindFramebuffer(q.READ_FRAMEBUFFER,null),be.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(W!==0||y.isRenderTargetTexture||Fe.has(y)){const Ft=Fe.get(y),Rt=Fe.get(C);be.bindFramebuffer(q.READ_FRAMEBUFFER,_e),be.bindFramebuffer(q.DRAW_FRAMEBUFFER,ze);for(let Vt=0;Vt<te;Vt++)ut?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ft.__webglTexture,W,we+Vt):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ft.__webglTexture,W),rt?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Rt.__webglTexture,Q,xt+Vt):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Rt.__webglTexture,Q),W!==0?q.blitFramebuffer(le,Te,F,K,He,tt,F,K,q.COLOR_BUFFER_BIT,q.NEAREST):rt?q.copyTexSubImage3D(wt,Q,He,tt,xt+Vt,le,Te,F,K):q.copyTexSubImage2D(wt,Q,He,tt,le,Te,F,K);be.bindFramebuffer(q.READ_FRAMEBUFFER,null),be.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else rt?y.isDataTexture||y.isData3DTexture?q.texSubImage3D(wt,Q,He,tt,xt,F,K,te,ct,it,yt.data):C.isCompressedArrayTexture?q.compressedTexSubImage3D(wt,Q,He,tt,xt,F,K,te,ct,yt.data):q.texSubImage3D(wt,Q,He,tt,xt,F,K,te,ct,it,yt):y.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Q,He,tt,F,K,ct,it,yt.data):y.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Q,He,tt,yt.width,yt.height,ct,yt.data):q.texSubImage2D(q.TEXTURE_2D,Q,He,tt,F,K,ct,it,yt);q.pixelStorei(q.UNPACK_ROW_LENGTH,dt),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,bt),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Ee),q.pixelStorei(q.UNPACK_SKIP_ROWS,Ze),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Ke),Q===0&&C.generateMipmaps&&q.generateMipmap(wt),be.unbindTexture()},this.initRenderTarget=function(y){Fe.get(y).__webglFramebuffer===void 0&&We.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?We.setTextureCube(y,0):y.isData3DTexture?We.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?We.setTexture2DArray(y,0):We.setTexture2D(y,0),be.unbindTexture()},this.resetState=function(){P=0,O=0,L=null,be.reset(),$.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}}const bv=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:ka,AddEquation:Hn,AddOperation:Xh,AdditiveBlending:ko,AgXToneMapping:Mc,AlphaFormat:Ac,AlwaysCompare:nf,AlwaysDepth:jo,AlwaysStencilFunc:tc,ArcCurve:Mf,ArrayCamera:Nf,BackSide:pn,BasicDepthPacking:jh,Box3:ri,BoxGeometry:ai,BoxHelper:Cp,BufferAttribute:gn,BufferGeometry:kt,ByteType:Ec,Camera:Nc,CanvasTexture:Mn,CapsuleGeometry:Vc,CatmullRomCurve3:Sf,CineonToneMapping:vc,CircleGeometry:ks,ClampToEdgeWrapping:Bi,Clock:zf,Color:pt,ColorManagement:Ot,ConeGeometry:ss,ConstantAlphaFactor:Hh,ConstantColorFactor:Vh,Controls:Pp,CubeCamera:ff,CubeReflectionMapping:cs,CubeRefractionMapping:us,CubeTexture:zc,CubeUVReflectionMapping:Nr,CubicBezierCurve:Hc,CubicBezierCurve3:yf,CullFaceBack:Kl,CullFaceFront:Ch,CullFaceNone:Rh,Curve:li,CurvePath:bf,CustomBlending:mc,CustomToneMapping:_c,CylinderGeometry:nn,Data3DTexture:cf,DataArrayTexture:Ic,DataTexture:Zs,DepthFormat:Ws,DepthStencilFormat:fs,DepthTexture:el,DirectionalLight:Tp,DoubleSide:Yt,DstAlphaFactor:Wo,DstColorFactor:Xo,DynamicDrawUsage:sf,EdgesGeometry:Yd,EllipseCurve:tl,EqualCompare:Kh,EqualDepth:Zo,EquirectangularReflectionMapping:yr,EquirectangularRefractionMapping:Qo,Euler:qn,EventDispatcher:Gi,ExternalTexture:Bc,ExtrudeGeometry:wi,Float32BufferAttribute:Pt,FloatType:Gn,Fog:Fc,FogExp2:$a,FrontSide:pi,Frustum:Ka,GLSL3:nc,GreaterCompare:Qh,GreaterDepth:$o,GreaterEqualCompare:tf,GreaterEqualDepth:Jo,GridHelper:Rp,Group:Ct,HalfFloatType:Vn,HemisphereLight:yp,IcosahedronGeometry:Ir,ImageUtils:af,InstancedBufferAttribute:ic,InstancedMesh:Fn,IntType:Ha,InterleavedBuffer:mf,InterleavedBufferAttribute:Rr,KeepStencilOp:es,Layers:Ja,LessCompare:$h,LessDepth:Yo,LessEqualCompare:Pc,LessEqualDepth:ls,Light:nl,Line:vf,LineBasicMaterial:Or,LineCurve:Gc,LineCurve3:Ef,LineSegments:Qa,LinearFilter:Bn,LinearMipmapLinearFilter:Ti,LinearMipmapNearestFilter:Fo,LinearSRGBColorSpace:Hi,LinearToneMapping:gc,LinearTransfer:Er,MOUSE:od,Material:oi,MathUtils:wr,Matrix3:It,Matrix4:zt,MaxEquation:Lh,Mesh:Ye,MeshBasicMaterial:dn,MeshDepthMaterial:If,MeshDistanceMaterial:Lf,MeshLambertMaterial:Df,MeshNormalMaterial:Pf,MeshPhysicalMaterial:Wn,MeshStandardMaterial:en,MinEquation:Ih,MirroredRepeatWrapping:ea,MixOperation:Wh,MultiplyBlending:ec,MultiplyOperation:Va,NearestFilter:Sn,NearestMipmapLinearFilter:fr,NearestMipmapNearestFilter:qh,NeutralToneMapping:Sc,NeverCompare:Jh,NeverDepth:qo,NoBlending:fn,NoColorSpace:bi,NoToneMapping:Ai,NormalBlending:os,NotEqualCompare:ef,NotEqualDepth:Ko,Object3D:Zt,ObjectSpaceNormalMap:Zh,OctahedronGeometry:jc,OneFactor:Uh,OneMinusConstantAlphaFactor:Gh,OneMinusConstantColorFactor:kh,OneMinusDstAlphaFactor:Fh,OneMinusDstColorFactor:Oh,OneMinusSrcAlphaFactor:Go,OneMinusSrcColorFactor:zh,OrthographicCamera:il,PCFShadowMap:dc,PCFSoftShadowMap:pc,PMREMGenerator:Na,Path:Ua,PerspectiveCamera:On,Plane:Oi,PlaneGeometry:rn,PointLight:Zc,Points:_f,PointsMaterial:Oc,PolyhedronGeometry:Br,QuadraticBezierCurve:Wc,QuadraticBezierCurve3:Xc,Quaternion:Ys,RED_GREEN_RGTC2_Format:Aa,RED_RGTC1_Format:Ta,REVISION:"180",RGBADepthPacking:Yh,RGBAFormat:Cn,RGBAIntegerFormat:Ya,RGBA_ASTC_10x10_Format:_a,RGBA_ASTC_10x5_Format:ga,RGBA_ASTC_10x6_Format:xa,RGBA_ASTC_10x8_Format:va,RGBA_ASTC_12x10_Format:Ma,RGBA_ASTC_12x12_Format:Sa,RGBA_ASTC_4x4_Format:la,RGBA_ASTC_5x4_Format:ca,RGBA_ASTC_5x5_Format:ua,RGBA_ASTC_6x5_Format:ha,RGBA_ASTC_6x6_Format:fa,RGBA_ASTC_8x5_Format:da,RGBA_ASTC_8x6_Format:pa,RGBA_ASTC_8x8_Format:ma,RGBA_BPTC_Format:ya,RGBA_ETC2_EAC_Format:aa,RGBA_PVRTC_2BPPV1_Format:sa,RGBA_PVRTC_4BPPV1_Format:ia,RGBA_S3TC_DXT1_Format:gr,RGBA_S3TC_DXT3_Format:xr,RGBA_S3TC_DXT5_Format:vr,RGBFormat:Rc,RGB_BPTC_SIGNED_Format:Ea,RGB_BPTC_UNSIGNED_Format:ba,RGB_ETC1_Format:ra,RGB_ETC2_Format:oa,RGB_PVRTC_2BPPV1_Format:na,RGB_PVRTC_4BPPV1_Format:ta,RGB_S3TC_DXT1_Format:mr,RGFormat:Cc,RGIntegerFormat:ja,RawShaderMaterial:Cf,Ray:Fr,Raycaster:wp,RedFormat:Xa,RedIntegerFormat:qa,ReinhardToneMapping:xc,RenderTarget:lf,RepeatWrapping:Pn,ReverseSubtractEquation:Dh,RingGeometry:Lr,SIGNED_RED_GREEN_RGTC2_Format:Ra,SIGNED_RED_RGTC1_Format:wa,SRGBColorSpace:Xt,SRGBTransfer:Gt,Scene:pf,ShaderChunk:Lt,ShaderLib:ei,ShaderMaterial:tn,Shape:Vi,ShapeUtils:rs,ShortType:bc,Source:Za,Sphere:Wi,SphereGeometry:fi,Spherical:Ap,SplineCurve:qc,Sprite:Gd,SpriteMaterial:gf,SrcAlphaFactor:Ho,SrcAlphaSaturateFactor:Bh,SrcColorFactor:Nh,StaticDrawUsage:Ca,SubtractEquation:Ph,SubtractiveBlending:Ql,TOUCH:ad,TangentSpaceNormalMap:zr,Texture:mn,TorusGeometry:Ur,Triangle:Rn,TubeGeometry:Yc,UVMapping:yc,Uint16BufferAttribute:Lc,Uint32BufferAttribute:Uc,UniformsLib:lt,UniformsUtils:ni,UnsignedByteType:Xn,UnsignedInt101111Type:wc,UnsignedInt248Type:hs,UnsignedInt5999Type:Tc,UnsignedIntType:ki,UnsignedShort4444Type:Ga,UnsignedShort5551Type:Wa,UnsignedShortType:Gs,VSMShadowMap:ui,Vector2:Ve,Vector3:Z,Vector4:qt,WebGLCoordinateSystem:ii,WebGLCubeRenderTarget:df,WebGLRenderTarget:bn,WebGLRenderer:fx,WebGLUtils:Hf,WebGPUCoordinateSystem:br,WebXRController:Oo,ZeroFactor:Fs,createCanvasElement:of},Symbol.toStringTag,{value:"Module"})),cc=56,uc=38,dx=3.8,px=(i=cc,e=uc)=>({x:i/cc,z:e/uc});function mx(){const i=[],e=[],t=[],n=[],s=new Set,r=(c,l,u,f,d,m,g,v,p)=>Object.freeze({id:c,label:l,x0:u,x1:f,z0:d,z1:m,pcs:g,side:v,kind:p});for(let c=0;c<5;c++){let l=-13.7+5.8*c,u=-13.7+5.8*(c+1);i.push(r("N"+(c+1),"Aula "+(c+1),l,u,-14.5,-6.5,4,"upper","classroom"),r("S"+(c+1),"Aula "+(c+6),l,u,6.5,14.5,4,"lower","classroom"))}e.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function o(c,l,u,f,d){const m=[c,l,u,f,d].map(g=>typeof g=="number"?g.toFixed(6):g).join(":");s.has(m)||(s.add(m),t.push(Object.freeze({axis:c,x0:l,z0:u,x1:f,z1:d})))}for(const c of[...i,...e]){const{x0:l,x1:u,z0:f,z1:d,side:m}=c,g=(l+u)/2,v=m==="upper"?d:f,p=m==="upper"?f:d;o("z",l,p,u,p),o("x",l,f,l,d),o("x",u,f,u,d),o("z",l,v,g-.72,v),o("z",g+.72,v,u,v),n.push(Object.freeze({id:(c.kind==="bathroom"?"bano-":"aula-")+c.id,label:c.label,x:g,z:v,side:"z",roomSide:m,kind:c.kind}))}const a=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],h=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(e),walls:Object.freeze(t),doors:Object.freeze(n),stairs:Object.freeze(a.map(Object.freeze)),elevators:Object.freeze(h.map(Object.freeze))}}const $s=mx(),Gf=$s.rooms,gx=$s.bathrooms,xx=$s.walls,vx=$s.doors,_x=$s.stairs,$c=$s.elevators;$c[0];function Mx(){const i=[],e=[],t=[],n=[],s=new Set;function r(d,m,g,v,p){const M=[d,m,g,v,p].join(":");s.has(M)||(s.add(M),n.push({axis:d,x0:m,z0:g,x1:v,z1:p}))}const o=Object.freeze({w:1.9,A:{x0:-10.2,x1:-8.3,zStart:-2.45},B:{z0:-6.4,z1:-4.5,xEnd:-13.3},C:{x0:-13.3,x1:-11.4},D:{z0:-10.2,z1:-8.3,xEnd:-19.8},back:-15.3,divider:-15.4,left:-21.2,right:-8}),a=o.D.z0,h=[{id:"S110",label:"Laboratorio 110",sign:"LAB. 110",x0:o.divider,x1:o.right,doorX:(o.C.x0+o.C.x1)/2,aforo:25},{id:"S210",label:"Salón 210",sign:"SALÓN 210",x0:o.left,x1:o.divider,doorX:-18,aforo:20}];for(const d of h)i.push({id:d.id,label:d.label,x0:d.x0,x1:d.x1,z0:o.back,z1:a,pcs:4,side:"upper",kind:"classroom",aforo:d.aforo}),r("z",d.x0,o.back,d.x1,o.back),r("x",d.x0,o.back,d.x0,a),r("x",d.x1,o.back,d.x1,a),r("z",d.x0,a,d.doorX-.72,a),r("z",d.doorX+.72,a,d.x1,a),t.push({id:"p1-"+d.id,label:d.label,sign:d.sign,aforo:d.aforo,x:d.doorX,z:a,side:"z",roomSide:"upper",kind:"classroom"});e.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),e.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const c=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],l=$c.map(d=>({...d}));return{rooms:i,bathrooms:e,doors:t,walls:n,stairs:c,elevators:l,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4},zigzag:o}}const Ei=Mx(),Sx=(i=1)=>i===0?Ei.rooms:Gf;function Tv(i=1,e=1,t=1){const n=[];for(const s of Sx(t).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,o=(s.z0+s.z1)/2;for(const a of[-1.35,1.05])for(const h of t===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+h)*i,z:(o+a)*e,room:s.id})}return n}const et=Ei.atrium,Nn=10.2;function si(i,e,t,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const o=new Mn(r);return o.colorSpace=Xt,o.anisotropy=8,s&&(o.wrapS=o.wrapT=Pn,o.repeat.set(...s)),n?new dn({map:o,toneMapped:!1,side:Yt}):new en({map:o,roughness:.8,side:Yt})}function Kc(i,e,t,n,s,r){let o=7;const a=()=>(o=o*16807%2147483647)/2147483647;for(let h=0;h<n;h++)i.fillStyle=s[h%s.length],i.fillRect(a()*e,a()*t,r*(.5+a()),r*(.5+a()))}function Si(i,e){return si(256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),Kc(t,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:e})}function Wl(i,e,t){return si(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),Kc(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let o=0;o<70;o++)n.fillStyle="#8b857b1a",n.fillRect(o*67%s,o*37%r,2,22+o%5*7);n.strokeStyle=e,n.lineWidth=2;for(let o=0;o<=2;o++)n.beginPath(),n.moveTo(o*128,0),n.lineTo(o*128,r),n.moveTo(0,o*128),n.lineTo(s,o*128),n.stroke()},{lit:!1,repeat:t})}function Wf(i,e,t,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r,a=e+n*Math.cos(o),h=t+n*Math.sin(o);r?i.lineTo(a,h):i.moveTo(a,h)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(e+n*.45,t-n*.34),i.lineTo(e-n*.3,t-n*.34),i.lineTo(e-n*.42,t-n*.05),i.lineTo(e+n*.42,t+n*.05),i.lineTo(e+n*.3,t+n*.34),i.lineTo(e-n*.45,t+n*.34),i.stroke()}function is(i,e,t,n,s,r){e.forEach((o,a)=>i.fillText(o,t,n+a*s,r))}function vh(i,e,t){const s=Math.round(512*t/e);return si(512,s,r=>{const o=i==="idiomas",a=s*.58;r.fillStyle=o?"#5aa9d6":"#17306f",r.fillRect(0,0,512,a),r.fillStyle="#f4f5f6",r.fillRect(0,a,512,s-a),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const h=s*.19;if(o){r.strokeRect(150,h-135,105,75),r.strokeRect(255,h-155,105,75);for(const c of[170,342])r.beginPath(),r.arc(c,h,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(c-55,h+135),r.lineTo(c-45,h+70),r.lineTo(c+45,h+70),r.lineTo(c+55,h+135),r.stroke()}else r.strokeRect(165,h-70,182,128),r.beginPath(),r.moveTo(165,h+20),r.lineTo(347,h+20),r.moveTo(256,h+58),r.lineTo(256,h+105),r.moveTo(205,h+108),r.lineTo(307,h+108),r.stroke();r.textAlign="center",r.textBaseline="middle",o?(r.font="900 76px Arial",r.fillStyle="#fff",is(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",is(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",is(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",is(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${o?60:52}px Arial`,is(r,o?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,o?s*.675:s*.637,s*(o?.03:.027),420),Wf(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(o?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(o?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function Qt(i,e,t,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:o=800}={}){const h=Math.max(64,Math.round(768*e/i));return si(768,h,c=>{c.fillStyle=n,c.fillRect(0,0,768,h),c.fillStyle=s,c.textAlign="center",c.textBaseline="middle";const l=h/t.length;c.font=`${o} ${Math.round(l*r)}px Arial`,t.forEach((u,f)=>c.fillText(u,768/2,l*(f+.53),744))})}function Fi(){return si(512,320,(i,e,t)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,e,t),i.fillStyle="#1b4a8c",i.fillRect(0,0,e,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let o=0;o<6;o++)i.fillRect(s+7,r+52+o*9,50+o*13%18,3)}})}function Xl(i,e,t){return si(256,Math.round(256*e/i),(n,s,r)=>{n.fillStyle=t?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),Wf(n,52,r*.55,30,t?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=t?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function _h(i,e){return si(256,Math.round(256*e/i),(t,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,o)=>{t.fillStyle=r,t.fillRect(0,o*s/6,n,s/6+1)}),t.fillStyle="#fff",t.fillRect(55,12,146,40),t.fillStyle="#10295c",t.textAlign="center",t.textBaseline="middle",t.font="800 24px Arial",t.fillText("SENATI",n/2,33),t.fillStyle="#fff",t.font="900 43px Arial",is(t,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),t.fillStyle="#ffd23f",t.font="900 31px Arial",is(t,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),t.fillStyle="#fff",t.fillRect(n/2-34,s*.79,68,68),t.fillStyle="#111";for(let r=0;r<30;r++)t.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function yx({parent:i,levelHeight:e,levels:t,X:n,Z:s,floorWallBoxes:r,put:o,mat:a}){const h=new Ct;h.name="Hall central SENATI · primer piso según fotos",i.add(h);const c=e*t;r[0];const l=(x,_,D,J,B,V,X)=>o(h,n(_-x),J-D,s(V-B),n((x+_)/2),(D+J)/2,s((B+V)/2),X,!1),u=(x,_,D,J,B)=>r[x].push({x0:n(_),x1:n(D),z0:s(J),z1:s(B)}),f=(x,_,D,J,B,V,X)=>{l(x,_,D,J,B,V,X),u(0,x,_,B,V)},d={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function m(x,_,D,J,B,V,X,he){const Ne=x[1]==="x"?s(1):n(1),xe=new Ye(new rn(B*Ne,V),X);return xe.position.set(n(_),D,s(J)),xe.rotation.y=d[x],he&&(xe.name=he),h.add(xe),xe}const g=new dn({color:16645360,toneMapped:!1}),v=a("#e9eae6",.88),p=a("#ece9df",.9),M=a("#1750a4",.62),E=a("#132e63",.7),S=a("#a5262a",.55,.2),N=a("#8f989e",.42,.5),P=a("#202429",.55,.25),O=a("#dfe3e4",.4,.3),L=a("#8c3a28",.65),T=a("#4a4f55",.8),A=new en({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),H=new en({color:13622493,roughness:.7,emissive:3161150}),ne=new en({color:15986650,roughness:.9,emissive:6972752}),se=Si("#7d6c5c",[3,7]),ce=Si("#8b7a69",[8,1]),ue=Si("#7f8b8d",[1,8]),me=Si("#aa9a83",[5,2]),Le=Si("#8e8a82",[1,2]),ae=Wl("#bcb9b1","#8f8c84",[28,18]);function ye(x,_,D,J,B,V){const X=new Ye(new rn(n(_-x),s(J-D)),B);X.rotation.x=-Math.PI/2,X.position.set(n((x+_)/2),V,s((D+J)/2)),h.add(X)}ye(-21.43,23.8,-15,13.5,ae,.081),ye(-7.4,et.x1,5.35,Nn,Wl("#ae9a80","#877560",[18,5]),.084);const Ue=e-.09,Ge=(x,_,D,J,B=p)=>f(x,_,0,Ue,D,J,B),Me=Ei.zigzag;Ge(-21.43,Me.A.x0,-2.57,-2.45,me),Ge(Me.A.x1,-7.65,-2.57,-2.45,me),Ge(-21.43,-16.06,.95,1.07,M),Ge(-12.74,-7.65,.95,1.07,p),l(-12.74,-7.65,0,1.05,.935,.95,M);const De=.12,ot=(x,_,D,J,B=p)=>Ge(x,_,D,J,B);ot(Me.A.x0-De,Me.A.x0,Me.B.z1,-2.45),ot(Me.A.x1,Me.A.x1+De,Me.B.z0-De,-2.45),ot(Me.C.x0-De,Me.A.x0,Me.B.z1,Me.B.z1+De),ot(Me.C.x1,Me.A.x1,Me.B.z0-De,Me.B.z0),ot(Me.C.x0-De,Me.C.x0,Me.D.z1,Me.B.z1),ot(Me.C.x1,Me.C.x1+De,Me.D.z0,Me.B.z0),ot(Me.D.xEnd-De,Me.C.x0,Me.D.z1,Me.D.z1+De),ot(Me.D.xEnd-De,Me.D.xEnd,Me.D.z0,Me.D.z1+De);for(const x of Ei.doors){const _=x.id==="p1-S110";m("+z",x.x,2.76,x.z+.075,1.15,.42,Qt(1.15,.42,[x.sign||x.label.toUpperCase()]),"Rótulo "+x.label),m("+z",x.x-.95,1.9,x.z+.07,.34,.3,Qt(.34,.3,["AFORO",String(x.aforo)],{bg:"#142a78",size:.32}),"Aforo "+x.label),_&&m("+z",x.x-.95,1.55,x.z+.07,.34,.18,Qt(.34,.18,["ETI Lab. 110"],{bg:"#4a6fa8",size:.4}),"Placa ETI Laboratorio 110")}{const x=Ei.doors[0].x,_=Ei.doors[0].z;l(x-.76,x+.76,2.38,2.5,_-.07,_+.07,O);for(const D of[x-.76,x,x+.76])l(D-.035,D+.035,0,2.5,_-.07,_+.07,O)}{const _=Me.D.z1;l(-16.2-.5,-16.2+.5,0,2.2,_-.035,_,a("#8d9195",.55,.2)),m("-z",-16.2+.2,1.55,_-.04,.3,.42,Qt(.3,.42,["PROHIBIDO","EL INGRESO"],{bg:"#fff",fg:"#b01820",size:.3}),"Cartel prohibido"),m("-z",-16.2-.2,1.2,_-.04,.34,.28,Qt(.34,.28,["AFORO","4"],{bg:"#142a78",size:.32}),"Aforo cuarto técnico")}{const x=Me.D.xEnd,_=(Me.D.z0+Me.D.z1)/2;l(x+.005,x+.05,0,2.15,_-.45,_+.45,O),l(x+.045,x+.06,.1,2.08,_-.38,_+.38,H)}m("-x",Me.A.x1-.01,1.9,-3.6,.5,.7,Qt(.5,.7,["+","CAMILLA"],{bg:"#17824a",size:.3}),"Señal de camilla"),m("+z",-15,2.76,Me.D.z0+.075,.95,.28,Qt(.95,.28,["► SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA"),m("+z",Me.A.x1-.9,1.72,Me.B.z0+.01,1.1,.8,Fi(),"Panel de avisos (zigzag)"),l(Me.A.x0+.1,Me.A.x0+.19,3,3.09,Me.B.z1,-2.45,S),l(Me.C.x0,Me.A.x0,3,3.09,Me.B.z1-.19,Me.B.z1-.1,S),l(Me.C.x0+.1,Me.C.x0+.19,3,3.09,Me.D.z1,Me.B.z1,S),l(Me.D.xEnd,Me.C.x0,3,3.09,Me.D.z1-.19,Me.D.z1-.1,S);for(const[x,_]of[[.95,4.4],[5.6,9.8],[11,13.5]])Ge(-16.06,-15.94,x,_);for(const[x,_]of[[1.07,6.4],[7.8,13.5]])Ge(-12.86,-12.74,x,_);Ge(-16.06,-12.74,13.5,13.62),m("-z",-14.4,1.75,13.485,1.5,1,Fi());for(const x of[4.4,9.8,6.4]){const _=x===6.4?-12.8:-16,D=x===6.4?1.4:1.2;l(_-.09,_+.09,2.5,Ue,x,x+D,p);for(const J of[x,x+D])l(_-.1,_+.1,0,2.5,J-.045,J+.045,M)}m("-x",-12.875,2.85,7.1,1.35,.5,Qt(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),l(-12.97,-12.89,.02,2.42,7.84,9.1,a("#b9c4c9",.5,.3)),Ge(-12.86,-7.65,7.8,7.92),Ge(-7.65,-7.4,4.6,7.92,se);for(const x of Ei.stairs)for(const _ of[x.xMin-.08,x.xMax+.08])f(_-.05,_+.05,0,1.1,x.zTop,x.zBottom,a("#d5d9da",.8));const Qe=a("#f6f7f4",.3),fe=Wl("#bcd3d6","#8fadb3",[4,4]);for(const x of Ei.bathrooms){const _=x.id==="WC1",D=(x.z0+x.z1)/2;ye(x.x0,x.x1,x.z0,x.z1,fe,.086),Ge(x.x0-.12,x.x0,x.z0,x.z1),Ge(x.x0,-16.06,x.z0-.06,x.z0+.06),Ge(x.x0,-16.06,x.z1-.06,x.z1+.06);for(const B of[x.z0+.65,x.z1-.65])f(x.x0+.2,x.x0+.85,.1,.52,B-.24,B+.24,Qe),l(x.x0+.05,x.x0+.24,.4,.95,B-.26,B+.26,Qe);f(x.x0,x.x0+1.6,0,2,D-.05,D+.05,a("#cdd7da",.7));for(const B of[-18.2,-17.1])f(B-.3,B+.3,.78,.92,x.z0+.06,x.z0+.5,Qe),m("+z",B,1.65,x.z0+.075,.62,.7,a("#9fc0cc",.12,.7));const J=_?5:10.4;m("+x",-15.925,2.76,J,1.3,.42,Qt(1.3,.42,[_?"♂  HOMBRES":"♀  MUJERES"],{bg:_?"#1251a8":"#9b2c63"}),"SS. HH. "+(_?"Hombres":"Mujeres")),m("+x",-15.925,1.6,J-.92,.34,.5,Qt(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[x,_,D]of[[-9.25,-1.7,"◄ LAB. 110 · SALÓN 210"],[-14.4,.2,"ESCALERAS · SS. HH. ►"]])m("-x",x,2.98,_,1.75,.34,Qt(1.75,.34,[D]),D);l(-20.55,-20.3,2.78,Ue,-2.45,.95,M),m("-x",-20.57,3.22,-.75,2.6,.72,Qt(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),f(-19.4,-18.55,0,1.02,-2.45,-2.08,M),l(-19.42,-18.53,.5,.56,-2.1,-2.05,E);for(const x of[-17.5,-11.4])l(x-.52,x+.52,.02,2.42,-2.45,-2.4,O),l(x-.45,x+.45,.1,2.34,-2.4,-2.385,a("#b7c3c5",.6)),l(x+.26,x+.34,1.1,1.16,-2.385,-2.34,N);l(-16.72,-16.52,.55,1.18,-2.45,-2.28,S),f(-17.05,-16.55,0,Ue,.62,.95,me),m("-z",-18.15,1.72,.935,1.35,1.15,Fi()),m("-z",-20,1.65,.935,.72,1,Qt(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),m("-z",-10.1,1.72,.92,1.7,1.1,Fi());for(const x of[-2.2,.65]){l(-21.2,-7.6,3.36,3.45,x,x+.09,S);for(let _=-20;_<-8;_+=2.4)l(_,_+.07,3.36,Ue,x-.02,x+.11,S)}l(-21,-7.7,3.5,3.56,.2,.32,N);for(const x of[-19,-16.9,-14.4,-11.8,-9.4])l(x-.12,x+.12,3.59,3.63,-1.35,-.15,g);for(const x of[3,10])l(-15,-13.8,3.59,3.63,x-.1,x+.1,g);for(const[x,_]of[[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])l(x-.3,x+.3,3.59,3.63,_-.1,_+.1,g);const pe=et.x0-.25;l(pe,et.x0,0,c-.05,et.z0,-2.45,se),l(pe,et.x0,0,c-.05,.95,et.z1,se),l(pe,et.x0,3.12,c-.05,-2.45,.95,se),u(0,pe,et.x0,et.z0,-2.45),u(0,pe,et.x0,.95,et.z1),f(pe,et.x0,0,Ue,et.z1,4.6,se),f(pe,et.x0,0,Ue,7.92,Nn,se),f(pe,et.x0,0,Ue,-Nn,et.z0,se),f(et.x0,-6.55,0,c-.7,1.35,3.85,ue);for(const x of[6.4,19.4])m("+x",-6.53,x,2.6,.62,.46,Qt(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");m("+x",et.x0+.02,3.36,-.75,1.25,.36,Qt(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const ke=(x,_,D,J,B,V)=>{f(x-.06,x,.12,J+.12,_-D/2,_+D/2,P),m("+x",x+.006,J/2+.12,_,D,J,B,V),u(0,x-.25,x+.06,_-D/2,_+D/2),l(x-.28,x+.14,.08,.13,_-D/2,_+D/2,N)};ke(-6.15,4.35,.86,2.15,Xl(.86,2.15,!1),"Roll-up ETI SENATI"),ke(-6.15,3.18,.9,2.2,_h(.9,2.2),"Roll-up Dale play 1"),ke(-6.15,2.16,.9,2.2,_h(.9,2.2),"Roll-up Dale play 2"),m("+x",et.x0+.02,1.72,5.75,1.3,1.05,Fi()),l(et.x0,et.x0+.015,1.1,2.35,1.02,1.34,g),m("+x",et.x0+.02,2.65,1.16,.3,.34,Qt(.3,.34,["S"],{bg:"#17824a",size:.75}));const Se=et.x1,Xe=et.x1+.28,ft=-.45,At=.85;l(Se,Xe,0,c-.05,et.z0,ft,se),l(Se,Xe,0,c-.05,At,et.z1,se),l(Se,Xe,2.55,c-.05,ft,At,se),u(0,Se,Xe,et.z0,ft),u(0,Se,Xe,At,et.z1);for(const x of[ft,At])l(Se-.035,Se+.1,0,2.55,x-.05,x+.05,O);for(const x of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])l(Se-.07,Se,x-.62,x+.62,-.31,.71,O),l(Se-.085,Se-.07,x-.52,x+.52,-.21,.61,ne),l(Se-.095,Se-.085,x-.52,x-.46,-.21,.61,N),l(Se-.1,Se-.09,x+.2,x+.46,.2,.52,g),l(Se-.05,Se,x+.9,x+1.04,-.36,.76,O);m("-x",Se-.09,11.25,-2.4,2.65,13.6,vh("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),m("-x",Se-.09,10.85,2.8,2.65,13.4,vh("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),l(Se-.26,Se-.12,3.25,3.38,-Nn+.2,Nn-.2,S);for(let x=-9;x<10;x+=1.65)l(Se-.2,Se,3.2,3.43,x,x+.08,S);const q=Qt(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});f(Se-.68,Se-.02,0,2.05,-3.55,-2.55,a("#b8161d",.5)),m("-x",Se-.69,1.08,-3.05,.88,1.82,q,"Máquina Coca-Cola"),f(Se-.68,Se-.02,0,2.05,-2.45,-1.4,P),m("-x",Se-.69,1.12,-1.93,.92,1.7,Qt(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),m("-x",Se-.015,1.7,-4.05,.85,1.05,Fi()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((x,_)=>{const D=1.14+_*.37;f(Se-.52,Se-.14,.08,.88,D,D+.31,a(x,.65)),l(Se-.54,Se-.13,.88,.95,D-.01,D+.32,T),m("-x",Se-.528,.52,D+.155,.19,.2,Qt(.19,.2,["♻"],{bg:x,fg:_?"#fff":"#26603c",size:.9}))}),m("-x",Se-.02,1.2,1.87,1.55,.24,Qt(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),f(Se-.55,Se-.1,0,1.45,2.68,3.14,a("#16806d",.6)),m("-x",Se-.56,1.16,2.91,.4,.45,Qt(.4,.45,["♻"],{bg:"#5aa646",size:.8})),f(Se-.35,Se-.24,.08,2.05,3.22,3.86,P),m("-x",Se-.36,1.06,3.54,.64,1.96,Xl(.64,1.96,!0),"Roll-up negro ETI"),m("-x",Se-.02,1.68,4.22,.68,1.55,Fi());function Ae(x){const _=x*Nn,D=x>0?"-z":"+z";f(et.x0,et.x1,0,Ue,Math.min(_,_+x*.14),Math.max(_,_+x*.14),p);const J=_-x*.025,B=(V,X,he,Ne,xe,at=.05)=>l(V,X,he,Ne,Math.min(J,J-x*at),Math.max(J,J-x*at),xe);for(let V=et.x0+.15,X=0;V<et.x1-1.5;V+=1.55,X++)X%5===3?B(V+.12,V+1.43,0,2.38,ne,.02):(B(V+.06,V+1.49,.08,.98,a("#dfe3dd",.85),.02),B(V+.06,V+1.49,1.05,2.34,A,.025),B(V+.75,V+.79,1.02,2.36,O,.05)),B(V-.045,V+.045,0,2.45,M,.07),B(V,V+1.55,1,1.06,O,.055);B(et.x0,et.x1,2.42,2.72,M,.11),B(et.x0,et.x1,2.72,Ue,v,.03);for(const V of[-5.2,1.1,7.4])m(D,V,1.72,_-x*.12,1.05,.72,Fi());for(const V of[-2.6,4.9]){const X=x*(Nn-.58);for(let he=0;he<4;he++){const Ne=V+he*.55;l(Ne,Ne+.49,.43,.5,X-.24,X+.24,P),l(Ne,Ne+.49,.54,.98,X+x*.22-.035,X+x*.22+.035,P)}for(const he of[V+.1,V+2.06])l(he,he+.07,.08,.43,X-.2,X+.2,N);l(V,V+2.14,.34,.4,X-.04,X+.04,N),u(0,V,V+2.14,X-.28,X+.28)}for(const V of[-3.5,8.1]){const X=x*(Nn-.4);f(V-.17,V+.17,0,.9,X-.17,X+.17,a("#5d3f2c",.7)),l(V-.15,V+.15,.92,1.34,X-.15,X+.15,new en({color:7127272,transparent:!0,opacity:.7}))}for(const V of[-6.9,2.9])l(V,V+.2,.85,1.45,Math.min(J,J-x*.2),Math.max(J,J-x*.2),S);m(D,0,2.92,_-x*.16,.95,.28,Qt(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}Ae(1),Ae(-1);for(const[x,_]of[[et.z1,Nn],[-Nn,et.z0]])f(Se,Xe,0,Ue,x,_,se);f(-5.6,8.2,0,.43,4.82,5.34,E),l(-5.62,8.22,.43,.5,4.76,5.4,a("#1c2d52",.65)),l(-5.6,8.2,.1,.19,4.74,4.82,M);for(const[x,_]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])f(x-.06,x+.06,0,1.02,_-.06,_+.06,P);l(-5.9,-4.6,.91,.96,6.485,6.515,P),l(-4.615,-4.585,.91,.96,6.5,7.7,P),f(-6.75,-6.45,.1,1.7,6.3,6.9,N);for(let x=0;x<4;x++)l(-6.45,-6.43,.35+x*.34,.62+x*.34,6.35,6.85,M);const ge=et.x0,ve=et.x1,be=(ge+ve)/2,Re=(x,_,D,J,B=0,V=.12,X=ge,he=ve)=>{const Ne=x*et.z1,xe=Ne-x*B,at=Ne+x*V;l(X,he,_,D,Math.min(xe,at),Math.max(xe,at),J)},Fe=[ge+.2,be,ve-.2];function We(x,_,D,J,B,V){Re(x,_,D,V,.02,.03);const X=(ve-ge)/J;for(let he=0;he<=J;he++){const Ne=Math.min(ve-.08,ge+he*X);Re(x,_,D,B,.09,0,Ne,Ne+.08)}for(const he of[_,D-.07])Re(x,he,he+.07,B,.1,0)}function mt(x,_){Re(x,_+.98,_+1.05,N,.07,0),Re(x,_+.55,_+.59,N,.06,-.01);for(let D=ge+.1;D<ve;D+=1.15)Re(x,_,_+1,N,.06,-.01,D,D+.045)}Re(1,3.12,3.92,v,.1),Re(1,2.94,3.05,S,.3,-.18);for(let x=ge+.9;x<ve;x+=2.5){Re(1,2.98,3.2,S,.3,0,x,x+.07);const _=new Ye(new fi(.15,12,8),g);_.position.set(n(x+.7),3.5,s(et.z1-.2)),h.add(_)}We(1,3.95,4.28,14,O,H),Re(1,4.3,5.12,M,.34),mt(1,5.12),Re(1,6.5,6.57,S,.05,0);for(let x=ge+1.2;x<ve;x+=2.8){const _=new Ye(new fi(.14,10,8),a("#f3f4f2",.4));_.position.set(n(x),6.75,s(et.z1-.1)),h.add(_)}Re(1,6.9,7.62,M,.16),Re(1,7.62,8.02,v,.12),We(1,8.05,9.25,12,O,H),Re(1,9.3,10.05,ce,.2),Re(1,10.7,11.55,ce,.28),We(1,12.15,13.55,16,L,A);for(let x=ge+.8;x<ve;x+=2.35)Re(1,12.55,13.15,v,.04,-.01,x,x+.48);Re(1,13.6,14.4,ce,.22),Re(1,14.9,15.75,ce,.34),mt(1,15.75),Re(1,18.55,19.5,ce,.26),mt(1,19.5),Re(1,22,22.65,ce,.2);for(let x=ge+2;x<ve;x+=3.6)Re(1,18.3,18.38,g,0,.2,x,x+1.3);Re(-1,3.15,3.98,v,.14);for(const x of[be-2.5,be+2.5])Re(-1,3.4,3.68,g,.2,-.13,x,x+.34);Re(-1,3.98,4.62,M,.3),Re(-1,4.62,6.82,v,.2),Re(-1,6.82,6.96,T,.34);for(let x=0;x<6;x++){const _=(ve-ge)/6,D=ge+x*_+.26,J=D+_-.52;Re(-1,5.1,6.28,H,.225,-.2,D,J);for(const B of[D,(D+J)/2,J])Re(-1,5.06,6.32,O,.25,-.2,B-.035,B+.035)}for(const x of[8.2,12,15.8,19.55])Re(-1,x-.85,x+.12,ce,.22),Re(-1,x+.75,x+.98,ce,.12),x===12||x===19.55?mt(-1,x+.12):We(-1,x+1.55,x+2.55,12,O,H);Re(-1,22.1,22.7,ce,.2);for(const x of[-1,1])for(const _ of Fe)Re(x,7.95,c-.1,ce,.42,-.02,_-.19,_+.19);for(const x of Fe)Re(1,5.12,7.95,M,.14,0,x-.17,x+.17);l(ge,-3.1,2.62,3.14,et.z0-1.7,et.z0+.75,M),l(ge,-3.12,3.14,4.92,et.z0+.68,et.z0+.72,A),l(-3.14,-3.12,3.14,4.92,et.z0-.2,et.z0+.72,A);for(let x=ge+.1;x<=-3.1;x+=.7)l(x,x+.05,3.14,4.92,et.z0+.7,et.z0+.76,O);for(const x of[3.14,4.1,4.9])l(ge,-3.09,x,x+.06,et.z0+.7,et.z0+.76,O);l(ge,-3.05,4.96,5.08,et.z0-.2,et.z0+.82,v);for(const x of[-.9,6.1])f(x-.16,x+.16,0,Ue,et.z0-.2,et.z0+.14,M),x>0&&f(x-.58,x-.16,0,Ue,et.z0-.2,et.z0+.14,Le);for(const x of[-1,1]){for(let _=ge+1.4;_<ve;_+=2.3)l(_,_+.16,3.42,Ue,Math.min(x*4.75,x*Nn),Math.max(x*4.75,x*Nn),Le);for(const _ of[6.4,8.3])l(ge,ve,3.5,Ue,x*_-.08,x*_+.08,Le);for(let _=ge+2.2;_<ve-1;_+=4.6)for(const D of[5.7,9.1])l(_,_+1.35,3.37,3.42,x*D-.07,x*D+.07,g)}const vt=new dn({color:15332340,side:Yt,toneMapped:!1});l(ge,ve,c-.12,c-.09,-2.15,2.15,vt);for(let x=ge;x<=ve;x+=2.325)l(x-.045,x+.045,c-.2,c-.12,-2.15,2.15,M);for(const x of[-2.15,0,2.15])l(ge,ve,c-.2,c-.12,x-.05,x+.05,N);for(const x of[-1,1]){l(ge,ve,c-.35,c-.08,Math.min(x*2.2,x*4.6),Math.max(x*2.2,x*4.6),ce);for(let _=ge+1;_<ve;_+=2.1)l(_,_+.18,c-.58,c-.35,Math.min(x*2.2,x*4.6),Math.max(x*2.2,x*4.6),ce)}for(let x=1;x<t;x++){for(const _ of[et.z0,et.z1])u(x,pe,Xe,_-.14,_+.14);u(x,pe,et.x0,et.z0,et.z1),u(x,et.x1,Xe,et.z0,et.z1)}h.userData.visualRevision="ATRIO-R3";const I=Si("#796253",[4,8]),w=Si("#6b5d50",[8,2]),re=Si("#8d999a",[2,9]);I.roughness=.91,w.roughness=.88,re.roughness=.86;for(const x of[I,w,re])x.bumpMap=x.map,x.bumpScale=.025,x.userData.senatiAuthored=!0;const U=a("#0B3B8C",.46),oe=a("#d5d1c9",.75),ee=Si("#79746c",[6,2]);ee.bumpMap=ee.map,ee.bumpScale=.018;const Pe=new Wn({color:"#b8c7c8",roughness:.16,metalness:.04,transparent:!0,opacity:.55,depthWrite:!1,side:Yt,clearcoat:.45,ior:1.5,envMapIntensity:1.15}),de=si(512,512,(x,_,D)=>{x.fillStyle="#b9b2a6",x.fillRect(0,0,_,D);let J=923;const B=()=>(J=Math.imul(J,1664525)+1013904223>>>0)/4294967296;for(let V=0;V<220;V++){const X=B()*_,he=B()*D;x.strokeStyle=V%3?"#827b7045":"#f5efe366",x.lineWidth=.7+B()*2,x.beginPath(),x.moveTo(X,he),x.lineTo(X+B()*10-5,he+40+B()*120),x.stroke()}Kc(x,_,D,3500,["#b1a99d35","#eae5da32","#71695b18"],2),x.strokeStyle="#827a70",x.lineWidth=2.2,x.strokeRect(0,0,_,D),x.beginPath(),x.moveTo(_/2,0),x.lineTo(_/2,D),x.stroke(),x.strokeStyle="#e0d9cb",x.lineWidth=1,x.strokeRect(2,2,_-4,D-4)},{lit:!1,repeat:[(et.x1-et.x0)/1.2,(et.z1-et.z0)/1.2]});de.roughness=.42,de.metalness=.02,de.envMapIntensity=.95,de.bumpMap=de.map,de.bumpScale=.012,de.userData.senatiAuthored=!0;const Ie=new Ye(new rn(n(et.x1-et.x0),s(et.z1-et.z0)),de);Ie.name="Atrio · porcelanato pulido de referencia",Ie.rotation.x=-Math.PI/2,Ie.position.set(n((et.x0+et.x1)/2),.093,0),Ie.receiveShadow=!0,h.add(Ie);for(const x of h.children){if(!x.isMesh||x===Ie)continue;const _=x.position;x.geometry.parameters;const D=_.x/n(1),J=_.z/s(1);D<et.x0-.4||D>et.x1+.4||Math.abs(J)>Nn+.25||(x.material===se&&_.y>3.15?x.material=I:x.material===ce&&_.y>7.5?x.material=w:x.material===ue&&_.y>3?x.material=re:x.material===M&&_.y>3.8?x.material=U:x.material===v&&_.y>3.8?x.material=oe:x.material===A&&_.y>3.1?x.material=Pe:x.material===Le&&_.y>3.35&&_.y<e&&(x.material=ee),[I,w,re,ee,U,oe].includes(x.material)&&(x.receiveShadow=!0,x.castShadow=x.material!==oe))}for(const[x,_,D,J,B]of[[et.x0+3,c-4,0,220,22],[et.x1-3,c-4,0,190,22],[et.x0+2.7,3.15,0,55,9],[et.x1-2.7,3.15,0,55,9]]){const V=new Zc(16771795,J,B,2);V.position.set(n(x),_,s(D)),V.castShadow=!1,h.add(V)}const b=si(64,64,(x,_,D)=>{const J=x.createLinearGradient(0,0,0,D);J&&(J.addColorStop(0,"#30251f40"),J.addColorStop(1,"#30251f00"),x.fillStyle=J,x.fillRect(0,0,_,D))});b.transparent=!0,b.depthWrite=!1,b.side=Yt;for(const x of[-1,1]){const _=new Ye(new rn(n(et.x1-et.x0),s(.8)),b);_.rotation.x=-Math.PI/2,_.rotation.z=x===1?0:Math.PI,_.position.set(n((et.x0+et.x1)/2),.096,s(x*(et.z1-.4))),h.add(_)}for(const x of h.children)x.isMesh&&x.material===vt&&(x.material=new dn({color:16050648,side:Yt,toneMapped:!1}));const R=[];function z(x,_,D,J,B={}){return x.userData.hallAction={kind:_,title:D,body:J,...B},R.push(x),x}function j(x){return si(512,1024,(_,D,J)=>{_.fillStyle=x?"#ae2026":"#15191d",_.fillRect(0,0,D,J),_.fillStyle="#edf2f5",_.fillRect(24,24,464,118),_.fillStyle=x?"#b21f26":"#1a2838",_.textAlign="center",_.font="900 52px Arial",_.fillText(x?"BEBIDAS":"SNACKS",256,100),_.fillStyle="#111c25",_.fillRect(32,158,350,620);const B=["#da3838","#3e92cf","#f2bb45","#6aae55","#e4e2d1","#a65aaa"];for(let V=0;V<4;V++){for(let X=0;X<3;X++){const he=46+X*110,Ne=180+V*148;_.fillStyle=B[(V*3+X)%6],_.fillRect(he,Ne,76,98),_.fillStyle="#ffffffbd",_.fillRect(he+10,Ne+32,56,24),_.fillStyle="#111a22",_.font="bold 18px Arial",_.fillText(String(V*3+X+1),he+38,Ne+88)}_.fillStyle="#89949a",_.fillRect(37,292+V*148,337,6)}_.fillStyle="#8496a22b",_.fillRect(32,158,350,620),_.fillStyle="#242c32",_.fillRect(395,198,91,230),_.fillStyle="#63d7a6",_.fillRect(407,215,67,48),_.fillStyle="#f0f3f4";for(let V=0;V<9;V++)_.fillRect(408+V%3*23,290+Math.floor(V/3)*24,16,16);_.fillStyle="#090e12",_.fillRect(88,831,335,115),_.fillStyle="#8a9499",_.fillRect(96,831,318,13),_.fillStyle="#eef2f3",_.font="bold 26px Arial",_.fillText("RECOGE AQUÍ",256,991)})}for(const x of h.children.slice())if(x.isMesh)if(x.name==="Máquina Coca-Cola"||x.name==="Máquina de snacks"){const _=x.name==="Máquina Coca-Cola",D=j(_);x.material=new en({map:D.map,emissiveMap:D.map,emissive:16777215,emissiveIntensity:.65,roughness:.34,metalness:.1,side:Yt}),x.name=_?"Máquina Coca-Cola":"Máquina de snacks";const J=new Ye(_?new nn(.055,.055,.18,10):new ai(.12,.16,.045),a(_?"#247bbc":"#e3ad34",.53));J.visible=!1,J.position.copy(x.position),J.position.x-=.12,J.position.y=.4,h.add(J);let B=0;z(x,"vending",_?"Comprar bebida":"Comprar snack","Elige un producto con créditos virtuales.",{machine:_?"drink":"snack",use:()=>{const V=++B;J.visible=!0;const X=performance.now();function he(Ne){if(V!==B)return;const xe=Math.min(1,(Ne-X)/420);J.position.y=.68-.35*xe,J.rotation.z=xe*.85,xe<1?requestAnimationFrame(he):setTimeout(()=>{V===B&&(J.visible=!1)},1200)}requestAnimationFrame(he)}})}else x.name==="Roll-up ETI SENATI"?z(x,"brochure","Tomar folleto ETI","Recoge o devuelve un folleto de orientación académica."):(x.name==="Roll-up Dale play 1"||x.name==="Roll-up Dale play 2")&&z(x,"activity","Reto tecnológico","Completa una pregunta sobre redes o programación.",{activity:x.name.endsWith("1")?"network":"code"});const G=si(256,512,(x,_,D)=>{x.clearRect(0,0,_,D),x.fillStyle="#285c39",x.fillRect(83,40,90,78),x.fillStyle="#548e49",x.fillRect(44,115,168,168),x.fillRect(18,131,42,167),x.fillRect(196,131,42,167),x.fillStyle="#273b3c",x.fillRect(73,280,46,165),x.fillRect(137,280,46,165),x.fillStyle="#b12329",x.fillRect(26,460,204,38)});G.transparent=!0,G.alphaTest=.4,G.depthWrite=!0;for(const x of[.85,1.46]){const _=m("+x",-6.1,1.03,x,.58,2.06,G,"Figura promocional del atrio");z(_,"activity","Reto de orientación","Pon a prueba lo que sabes del campus.",{activity:"orientation"})}const $=m("+x",-6.41,1.35,6.6,.31,.4,Xl(.31,.4,!1),"Folleto ETI manipulable");return z($,"brochure","Recoger folleto del exhibidor","Puedes recogerlo y devolverlo.",{use:x=>{$.visible=!x}}),h.userData.hallActions=R,h}function Ex(i,e){const{sx:t,sz:n,root:s,M:r,surface:o,box:a,rail:h,stairs:c,ramp:l,tree:u,planter:f,bench:d,collisions:m}=e,g=ae=>ae/t,v=ae=>ae/n,p=i.frontX+3.6*t,M=i.baseX,E=i.z0-1*n,S=i.z1+1*n,N=(ae,ye,Ue,Ge,Me,De=0,ot="brick")=>o(ae,g((ye+Ue)/2),v((Ge+Me)/2),g(Ue-ye),v(Me-Ge),De,ot);N("Atrio posterior elevado V20",M,p,E,S);const P=3.4*n,O=3.6*n,L=3.6;c("Escalera posterior hacia estacionamiento",g(p+L/2),v(P),O,L,-1.15,0,Math.PI/2);const T=1.85,A=.38,H=p+T/2+.18,ne=H+T+A,se=Math.min(S-2.1,20*n),ce=se-8,ue=(se+ce)/2;l("Rampa posterior superior",g(H),v(ue),T,se-ce,-.575,0,Math.PI),l("Rampa posterior inferior",g(ne),v(ue),T,se-ce,-1.15,-.575,0),N("Descanso intermedio de rampas",H-T/2-.06,ne+T/2+.06,ce-1.85,ce,-.575),N("Descanso superior de rampa",p,H+T/2+.06,se,se+1.85),N("Descanso inferior hacia estacionamiento",ne-T/2-.08,ne+T/2+.08,se,se+1.85,-1.15);const me=[[E,P-O/2-.12],[P+O/2+.12,se-.08],[se+1.93,S]];for(const[ae,ye]of me)ye-ae<.25||(a(s,.24,.62,ye-ae,p-.12,.31,(ae+ye)/2,r.blue,!0),a(s,.28,.06,ye-ae,p-.12,.65,(ae+ye)/2,r.white),h(s,[p-.12,.68,ae],[p-.12,.68,ye]),a(s,.04,.045,ye-ae,p-.12,1.18,(ae+ye)/2,r.steel));function Le(ae,ye,Ue){const Ge=i.frontX+.2,Me=p-1.2*t,De=ye*i.leftBlockZ/9.5,ot=Ue*i.leftBlockZ/9.5,Qe=.12;N(ae,Ge+Qe,Me-Qe,De+Qe,ot-Qe,.025,"grass");for(const[fe,pe,ke,Se]of[[Ge,Ge+Qe,De,ot],[Me-Qe,Me,De,ot],[Ge+Qe,Me-Qe,De,De+Qe],[Ge+Qe,Me-Qe,ot-Qe,ot]]){const Xe=a(s,pe-fe,.1,Se-ke,(fe+pe)/2,.05,(ke+Se)/2,r.white,!0);Xe.name="Bordillo blanco · "+ae;const ft=a(s,pe-fe,.025,Se-ke,(fe+pe)/2,.0125,(ke+Se)/2,r.blue,!0);ft.name="Zócalo azul · "+ae}}Le("Césped superior frente al bloque blanco",7.1,11.9),Le("Césped superior al costado del portal",-1.65,.75);for(const ae of[E+2.05,S-2.05]){const ye=p-1.25*t;f(g(ye),v(ae),1.45,2.4,0),ae>0&&u(g(ye),v(ae),.02,!0,!1,3);const Ue=ae>0?ae-3.1:ae+3.1;Math.abs(Ue-P)>O/2+1.8&&d(g(p-1.45),v(Ue),Math.PI/2)}return{edge:p,center:P,rHigh:se,rLow:ce,uX:H,lX:ne}}const wv=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],Be=(i,e=.83,t=0)=>new en({color:i,roughness:e,metalness:t}),bx=wr.clamp;function Av(i,e){const t={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return t?Math.abs(Number(i.pos_x)-t.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2+t.frontOffset))<.03:!1}function Rv(i,e){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2-1.5))<.03}function Ns(i,e,t,n,s,r){const o=i/2,a=e/2,h=new kt;h.setAttribute("position",new Pt([-o,r,-a,o,r,-a,o,s,a,-o,s,a,-o,n,-a,o,n,-a,o,t,a,-o,t,a],3)),h.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const c=h.toNonIndexed();return c.computeVertexNormals(),c}function Tx(i,{width:e=56,depth:t=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:o}={}){var de,Ie;const a=new Ct;a.name="Exterior · recorrido del video 1–7",i.add(a);const h=e/56,c=t/38,l=b=>b*h,u=b=>b*c,f=[...r],d=[],m=[],g={blue:Be(n),white:Be("#ecece6"),concrete:Be("#aaa79e"),stone:Be("#6c706e"),yellow:Be("#d6ad59"),steel:Be("#adb7b9",.29,.75),black:Be("#232e34"),red:Be("#a53b34"),green:Be("#78a349"),grass:Be("#648c40"),foliage:Be("#34633d"),leaf:Be("#487a44"),trunk:Be("#75634d"),glass:Be("#253d42",.26,.3),orange:Be("#ed783a"),bag:Be("#40ac69"),violet:Be("#a29dc4"),lilac:Be("#c0badb")},v=new ai(1,1,1),p=new Ir(1,1);function M(b,R,z,j,G,$,x,_,D=!1){const J=new Ye(v,_);if(J.scale.set(R,z,j),J.position.set(G,$,x),J.castShadow=z>.15,J.receiveShadow=!0,b.add(J),D){J.updateWorldMatrix(!0,!1);const B=new ri().setFromObject(J);f.push({x0:B.min.x,x1:B.max.x,z0:B.min.z,z1:B.max.z})}return J}function E(b,R=0,z=0,j=0){const G=new Ct;return G.name=b,G.position.set(R,z,j),a.add(G),m.push(b),G}function S(b,R,z,j=.035,G=g.steel){const $=new Z(...R),x=new Z(...z),_=x.clone().sub($),D=new Ye(new nn(j,j,_.length(),6),G);return D.position.copy($.add(x).multiplyScalar(.5)),D.quaternion.setFromUnitVectors(new Z(0,1,0),_.normalize()),b.add(D),D}function N(b){const R=document.createElement("canvas");R.width=R.height=256;const z=R.getContext("2d");z.fillStyle=b==="asphalt"?"#26292c":b==="road"?"#a8a9a6":b==="brick"?"#8d9290":b==="grass"?"#6f9245":b==="tile"?"#bcbeb9":"#b5b4ad",z.fillRect(0,0,256,256);let j=78;const G=()=>(j=j*1664525+1013904223>>>0,j/4294967296);for(let x=0;x<2400;x++){const _=G();z.fillStyle=`rgba(${_>.5?"255,255,230":"40,48,30"},.09)`,z.fillRect(G()*256,G()*256,1+G()*3,1+G()*3)}if(z.strokeStyle=b==="brick"?"#616a68":"#92948e",z.lineWidth=1,b==="brick")for(let x=-32;x<288;x+=32)for(let _=-64;_<288;_+=64)z.strokeRect(_+(x%64?32:0),x,64,32);else if(b==="tile")for(let x=0;x<4;x++)z.strokeRect(x*64,0,64,256);else if(b==="road"){z.strokeStyle="#7f817e",z.lineWidth=2,z.strokeRect(0,0,256,256),z.lineWidth=1,z.strokeStyle="#8d8f8b";for(let x=0;x<3;x++){z.beginPath();let _=G()*256,D=G()*256;z.moveTo(_,D);for(let J=0;J<7;J++)_+=(G()-.5)*60,D+=(G()-.2)*40,z.lineTo(_,D);z.stroke()}}else b!=="grass"&&b!=="asphalt"&&z.strokeRect(0,0,256,256);const $=new Mn(R);return $.colorSpace=Xt,$.wrapS=$.wrapT=Pn,b==="brick"&&($.center.set(.5,.5),$.rotation=Math.PI/4),$}const P={road:N("road"),asphalt:N("asphalt"),brick:N("brick"),concrete:N("concrete"),grass:N("grass"),tile:N("tile")},O=new Map;function L(b,R,z,j,G,$=0,x="concrete"){R=l(R),z=u(z),j=l(j),G=u(G);const _=`${x}:${j}:${G}`;if(!O.has(_)){const J=P[x].clone(),B=x==="tile"?4:x==="brick"?2:x==="road"?6:4,V=x==="tile"?1.18:B;J.repeat.set(j/B,G/V),O.set(_,new en({map:J,roughness:.97}))}const D=M(a,j,.12,G,R,$-.06+(d.length+1)*15e-5,z,O.get(_));if(D.name=b,$>-1.1){const J=$-.1,B=M(a,j-.02,J+1.31,G-.02,R,(J-1.31)/2,z,g.concrete);B.name="Relleno · "+b}return d.push({x0:R-j/2,x1:R+j/2,z0:z-G/2,z1:z+G/2,y:$}),D}function T(b,R,z,j,G,$,x,_="#1251cb",D=0){const J=document.createElement("canvas");J.width=1024,J.height=512;const B=J.getContext("2d");B.fillStyle=_,B.fillRect(0,0,1024,512),B.fillStyle="#fff",B.textAlign="center",B.textBaseline="middle";const V=R.split(`
`);B.font=`bold ${V.length>3?49:68}px Arial`,V.forEach((Ne,xe)=>B.fillText(Ne,512,256+(xe-(V.length-1)/2)*86,970));const X=new Mn(J);X.colorSpace=Xt;const he=new Ye(new rn(z,j),new dn({map:X,side:Yt}));return he.position.set(G,$,x),he.rotation.y=D,b.add(he),he}function A(b,R,z){S(b,[R[0],R[1]+1,R[2]],[z[0],z[1]+1,z[2]]);const j=Math.ceil(Math.hypot(z[0]-R[0],z[2]-R[2])/1.8);for(let G=0;G<=j;G++){let $=G/j;const x=R.map((_,D)=>_+(z[D]-_)*$);S(b,x,[x[0],x[1]+1,x[2]],.027)}}function H(b,R,z,j,G,$,x,_=0,D=!1){const J=E(b,l(R),0,u(z));J.rotation.y=_;const B=8;for(let V=0;V<B;V++){const X=(x-$)*(V+1)/B;M(J,j,X,G/B,0,$+X/2,G/2-(V+.5)*G/B,D?g.yellow:g.stone),M(J,j,.022,.055,0,$+X+.012,G/2-V*G/B-.04,g.steel)}for(const V of[-j/2+.16,0,j/2-.16])A(J,[V,$,G/2],[V,x,-G/2]);d.push({x0:l(R)-j/2,x1:l(R)+j/2,z0:u(z)-G/2,z1:u(z)+G/2,stairs:!0,x:l(R),z:u(z),rot:_,w:j,run:G,low:$,high:x})}function ne(b,R,z,j,G,$,x,_=0,D){const J=E(b,l(R),0,u(z));J.rotation.y=_;const B=new Ye(Ns(j,G,$,x,D??$-.13,D??x-.13),g.concrete);B.name="Superficie de la rampa",B.receiveShadow=!0,J.add(B);for(const V of[-1,1]){const X=V*j/2,he=new Ye(Ns(.16,G,$+.69,x+.69,$-.05,x-.05),V<0?g.blue:g.white);he.position.x=X,he.castShadow=he.receiveShadow=!0,J.add(he),A(J,[X,$,G/2],[X,x,-G/2]),he.updateWorldMatrix(!0,!1);const Ne=new ri().setFromObject(he);f.push({x0:Ne.min.x,x1:Ne.max.x,z0:Ne.min.z,z1:Ne.max.z})}if(D===void 0)for(let V=.18;V<G;V+=.18){const X=$+(x-$)*V/G;M(J,j,.012,.018,0,X+.012,G/2-V,g.stone)}d.push({ramp:!0,x:l(R),z:u(z),rot:_,w:j,run:G,low:$,high:x})}function se(b,R,z=0,j=!1,G=!1,$=j?6.3:4.1){b=l(b),R=u(R);const x=E(j?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",b,z,R),_=$,D=j?_/6.3:1;if(S(x,[0,0,0],[.13*D,_,0],j?.21*D:.15,g.trunk),S(x,[0,0,0],[.025*D,1.1*D,0],j?.22*D:.16,g.white),j)for(let J=0;J<9;J++){let B=J*Math.PI*2/9;const V=new Ye(p,g.leaf);V.scale.set(.46*D,.18*D,2.1*D),V.position.set(Math.sin(B)*1.2*D,_-.25*D,Math.cos(B)*1.2*D),V.rotation.set(-.25,B,0),x.add(V)}else for(let J=0;J<5;J++){let B=J*2.4;S(x,[.06,2.1,0],[Math.cos(B),_-.5,Math.sin(B)],.055,g.trunk);const V=new Ye(p,J%2?g.foliage:g.leaf);if(V.scale.set(1.45,.9,1.35),V.position.set(Math.cos(B)*.65,_-.2+J%2*.35,Math.sin(B)*.65),V.castShadow=!0,x.add(V),G){const X=new Ye(p,Be("#bc684c"));X.scale.set(.9,.18,.7),X.position.copy(V.position).add(new Z(0,.8,0)),x.add(X)}}return f.push({x0:b-.25,x1:b+.25,z0:R-.25,z1:R+.25}),x}function ce(b,R,z,j,G=0,$=!1){const x=l(b),_=u(R),D=l(z),J=u(j),B=E("Jardinera elevada · piedra y césped");if(M(B,D,.45,J,x,G-.22,_,g.stone,!0),L("Césped",b,R,z-.16,j-.16,G+.02,"grass"),$)for(let V=0;V<Math.ceil(z/.9);V++){const X=l(b-z/2+(V+.5)*z/Math.ceil(z/.9)),he=new Ye(p,g.foliage);he.scale.set(.75,.9,.72),he.position.set(X,G+.8,_),B.add(he);for(let Ne=0;Ne<3;Ne++){const xe=new Ye(p,Ne%2?g.violet:g.lilac);xe.scale.set(.1,.08,.1),xe.position.set(X+.35*Math.cos(V+Ne*2),G+1+Ne*.15,_+.6),B.add(xe)}}return B}function ue(b,R,z=0){const j=E("Agave",l(b),z,u(R));for(let G=0;G<9;G++){const $=G*2.4,x=new Ye(new ss(.11,.85,4),g.leaf);x.position.set(Math.cos($)*.22,.32,Math.sin($)*.22),x.rotation.set(Math.cos($)*.5,0,Math.sin($)*.5),j.add(x)}}function me(b,R,z=0,j=0){const G=E("Banca de granito oscuro",l(b),j,u(R));G.rotation.y=z,M(G,3.3,.16,.72,0,.47,0,g.black,!0);for(const $ of[-1.2,1.2])M(G,.24,.4,.62,$,.2,0,g.stone)}function Le(b,R,z=!1){const j=E(z?"Farola doble":"Poste rojo con luminaria",l(b),-1.15,u(R));M(j,.3,.3,.3,0,.15,0,g.red),S(j,[0,0,0],[0,6,0],.065,z?g.steel:g.red);for(const G of z?[-1,1]:[1])S(j,[0,5.5,0],[G*.95,6.2,0],.045),M(j,.43,.09,.22,G*1,6.2,0,g.white)}function ae(b,R,z=-1.15){const j=E("Cono naranja",l(b),z,u(R));M(j,.45,.045,.45,0,.025,0,g.orange);const G=new Ye(new ss(.19,.67,10),g.orange);G.position.y=.36,j.add(G);const $=new Ye(new nn(.1,.13,.11,10),g.white);$.position.y=.4,j.add($)}function ye(b,R,z,j,G=0,$=!1){const x=E(b,l(R),0,u(z));x.rotation.y=G;for(let _=-j/2;_<=j/2;_+=$?.2:.35)M(x,.035,2.45,.035,_,1.23,0,g.black);for(const _ of[.2,1.2,2.4])M(x,j,.055,.065,0,_,0,g.black);for(const _ of[-j/2,j/2])M(x,.12,2.65,.12,_,1.32,0,g.black);$&&A(x,[-j/2,0,0],[j/2,0,0])}function Ue(b,R,z="#d9dfe0",j=0,G=!1,$=!1){const x=E(G?"Camión de prácticas":$?"Furgón estacionado":"Auto estacionado",l(b),-1.15,u(R));x.rotation.y=j;const _=Be(z,.4,.25);M(x,1.85,.57,G?5.8:4.1,0,.68,0,_,!0),M(x,1.67,$?1.55:.82,G?1.7:$?3.4:2.25,0,$?1.7:1.28,G?1.85:-.1,_),M(x,1.52,.52,.035,0,$?1.95:1.48,G?2.72:$?1.72:1.04,g.glass);for(const D of[-1,1]){M(x,.03,.49,G?1.38:1.9,D*.85,1.45,G?1.85:-.1,g.glass);for(const J of[-1.36,1.36]){const B=new Ye(new nn(.35,.35,.18,12),g.black);B.rotation.z=Math.PI/2,B.position.set(D*.91,.36,J),x.add(B)}M(x,.39,.15,.04,D*.55,.75,G?2.93:2.07,g.white)}if(G){M(x,1.88,.16,4,0,1.02,-.9,g.stone);for(const D of[-2.7,-.9,.8])M(x,1.85,.43,.07,0,1.3,D,g.white)}}L("Suelo general",4,0,144,112,-1.3),L("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),L("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),L("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const Ge=s?s.westX/h:-29;L("Plaza de las zonas de seguridad 3 y 4",(Ge-49)/2,0,Ge+49,46,0),L("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),o||L("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),L("Vereda junto a talleres",0,-30.1,88,2.2,-.96),L("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),L("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const Me=-23.2,De=37.2,ot=32.45,Qe=1.3;L("Base del seto (junto al edificio)",(Me+De)/2/h,31.3/c,(De-Me)/h,2.2/c,0,"concrete"),L("Vereda adoquinada de la pista",(Me+De)/2/h,35/c,(De-Me)/h,2.2/c,-.96,"brick"),o||L("Terraza trasera",32.3/h,0,3.9/h,59/c,0,"concrete"),M(a,l(87),.18,.16,0,-1.08,u(31.6),g.yellow),M(a,De-Me,.3,.2,(Me+De)/2,-1,36.2,g.yellow);for(const b of[-28.2,-22.55])M(a,l(89),.16,.14,0,-1.08,u(b),g.yellow);const fe=E("Acceso 2 · muro azul y escalinata"),pe=-34.4;M(fe,De-Me,Qe+1.2,.3,(Me+De)/2,(Qe-1.2)/2,ot,g.blue,!0),M(fe,De-Me,.12,.42,(Me+De)/2,Qe+.06,ot,g.white);{const b=E("Seto recortado junto al muro azul"),R=Be("#3f7d3a",.95),z=Math.round((De-Me)/3);for(let j=0;j<z;j++){const G=(De-Me)/z,$=Me+G*(j+.5);M(b,G-.12,Qe+.56,1,$,(Qe-1.36)/2,33.2,R,!0);for(let x=0;x<5;x++){const _=new Ye(p,Be(x%2?"#4c8c45":"#386f35",.95));_.scale.set(.42,.32,.55),_.position.set($-G/2+.35+x*(G-.7)/4,Qe-.35,33.2),b.add(_)}}for(const j of[-14,-2,10,22,33])se(j/h,33.2/c,-.96,!1,!1,5.4);for(const j of[-8,4,16,28]){const G=E("Palma cica",j,-.96,34.4);for(let $=0;$<10;$++){const x=$*Math.PI*2/10,_=new Ye(new ss(.09,1.5,4),g.leaf);_.position.set(Math.cos(x)*.5,.8,Math.sin(x)*.5),_.rotation.set(Math.sin(x)*1,0,-Math.cos(x)*1),G.add(_)}M(G,.14,.8,.14,0,.4,0,g.trunk)}}const ke=E("Patio de circulación y corredores R20");ke.userData.photoReference="CAFETERIA-R13",ke.userData.visualRevision="CIRCULATION-R20";{let B=function(Je,_e,ze,y,C,Y,k,W,Q=!1){const F=M(ke,l(_e),ze,u(y),l(C),Y,u(k),W,Q);return F.name=Je,F},V=function(Je,_e,ze=.035,y=x){return S(ke,[l(Je[0]),Je[1],u(Je[2])],[l(_e[0]),_e[1],u(_e[2])],ze,y)},X=function(Je,_e,ze,y){const C=new Ct;C.name=Je,C.position.set(l(_e),-1.15,u(ze)),C.userData.campusAction={kind:"info",title:Je,body:y,range:1.5,priority:-2},ke.add(C)},st=function(Je,_e,ze,y){const C=E(Je,l(_e),0,u(24.8));C.userData.photoReference="CAFETERIA-R13",C.userData.circulationR20=!0;const Y=l(ze),k=u(at),W=(xe-Ne)/he;for(let Q=0;Q<he;Q++){const F=(Q+1)*W,K=M(C,Y,F,k/he,0,Ne+F/2,k/2-(Q+.5)*k/he,j);K.name="Peldaño R20 "+(Q+1);const te=M(C,Y,.012,.025,0,Ne+F+.006,k/2-Q*k/he-.021,x);te.name="Nariz de peldaño"}d.push({stairs:!0,stepCount:he,x:l(_e),z:u(24.8),rot:0,w:Y,run:k,low:Ne,high:xe});for(const Q of[-1,1]){const F=Q*(Y/2+.07),K=l(_e)+F,te=y?.65:.12,le=new Ye(Ns(.14,k,Ne+te,xe+te,-1.3,-1.3),y?b:j);le.name="Protección lateral inclinada R20",le.position.x=F,le.castShadow=le.receiveShadow=!0,C.add(le),A(C,[F,Ne,k/2],[F,xe,-k/2]),f.push({x0:K-.075,x1:K+.075,z0:u(23),z1:u(26.6)})}return C},$e=function(Je,_e,ze,y,C,Y){const k=E(Je,l(_e),Et,u(ze));k.userData.photoReference="CAFETERIA-R13",S(k,[0,0,0],[.22,y*.58,.1],.16,D),S(k,[.22,y*.58,.1],[.65,y*.88,.12],.105,D);const W=new Ct;W.position.set(.3,y*.7,0),W.userData.photoReference="CAFETERIA-R13",k.add(W),qe.push(W);for(let F=0;F<7;F++){const K=F*2.399963,te=Math.cos(K),le=Math.sin(K);S(k,[.18,y*.43,0],[te*C*.72,y*.84,le*C*.58],.045,D)}const Q=new Fn(p,J,78);Q.name="Follaje irregular R20";for(let F=0;F<78;F++){const K=F*2.399963,te=C*Math.sqrt((F+.5)/78);Ce.position.set(Math.cos(K)*te,y*.16+Math.sin(F*1.9)*.38,Math.sin(K)*te*.77);const le=.27+F%5*.065;Ce.scale.set(le*1.6,le*.72,le*1.25),Ce.rotation.set(F*.22,K,0),Ce.updateMatrix(),Q.setMatrixAt(F,Ce.matrix)}if(Q.instanceMatrix.needsUpdate=!0,Q.computeBoundingSphere(),Q.castShadow=!0,W.add(Q),Y){const F=new Fn(p,je,33);for(let K=0;K<33;K++){const te=K*2.399963,le=C*.9*Math.sqrt((K+.5)/33);Ce.position.set(Math.cos(te)*le,y*.16+.42+Math.sin(K)*.19,Math.sin(te)*le*.7),Ce.scale.set(.18,.13,.2),Ce.updateMatrix(),F.setMatrixAt(K,Ce.matrix)}F.instanceMatrix.needsUpdate=!0,F.computeBoundingSphere(),W.add(F)}return f.push({x0:l(_e)-.24,x1:l(_e)+.24,z0:u(ze)-.24,z1:u(ze)+.24}),k};const b=Be("#12468e",.94),R=Be("#16365d",.91),z=Be("#cbc7ba",.96),j=Be("#a29e94",.95);Be("#87393e",.92);const G=Be("#263238",.89),$=Be("#d1a249",.88),x=Be("#b3b9b9",.37,.65),_=Be("#79674e",.97),D=Be("#736047",.96),J=Be("#3e6237",.96);for(const Je of[b,z,j])Je.userData.senatiSurface="concrete";x.userData.senatiSurface="metal",L("Corredor inferior R20 · pavimento",-39.3,32.65,19.4,12.1,-1.15,"road"),L("Descanso inferior derecho R20",-47.05,27.35,3.8,1.5,-1.15,"road");const he=8,Ne=-1.15,xe=0,at=3.6;st("Escalinata amarilla del inicio",pe,5.8,!0),st("Escalera central del patio R20",-40.9,3.6,!1),st("Escalera junto a Administración R20",-46.3,2.5,!1);for(const[Je,_e]of[[-49,-47.72],[-44.88,-42.84],[-38.96,-37.44],[-31.34,-30.3]]){B("Borde macizo del patio superior",_e-Je,.18,.18,(Je+_e)/2,.09,23,b,!0),V([Je,.94,23],[_e,.94,23],.035);for(const ze of[Je,_e])V([ze,.08,23],[ze,.94,23],.028)}const Et=-1.15,Tt=2.12,Dt=32.1,Bt=37.75;B("Losa superior terraza R20",19.4,.24,5.9,-39.3,Tt-.12,34.95,j),B("Viga azul longitudinal continua",19.5,.48,.33,-39.3,Tt-.34,Dt,b);for(const Je of[-48.85,-44.5,-40.2,-35.9,-31.65,-29.7])B("Columna azul corredor inferior",.24,Tt-Et-.3,.26,Je,(Tt+Et-.3)/2,Dt,b,!0);for(const[Je,_e]of[[-43.25,-40.85],[-39.55,-37.35],[-36.05,-33.85],[-32.55,-29.65]]){const ze=(Je+_e)/2,y=_e-Je;B("Muro modular de bloques claros",y,2.26,.24,ze,Et+1.13,35.7,z,!0),B("Franja inferior azul oscuro",y,.62,.07,ze,Et+.31,35.55,R);for(let Y=Et+.72;Y<Et+2.2;Y+=.2)B("Junta horizontal de bloques",y,.012,.012,ze,Y,35.5,j);B("Ventana horizontal bajo cubierta",y,.36,.065,ze,1.43,35.52,G);const C=T(ke,`INFORMACIÓN
AVISOS`,l(Math.min(1.3,y-.2)),.6,l(ze),Et+1.48,u(35.48),"#813e43");C.name="Panel informativo corredor R20"}for(const Je of[-40.2,-36.7,-33.2])B("Dintel de acceso modular",1.24,.38,.24,Je,1.3,35.7,R),B("Marco lateral de acceso",.09,2.18,.12,Je-.57,Et+1.09,35.56,G),B("Marco lateral de acceso",.09,2.18,.12,Je+.57,Et+1.09,35.56,G);B("Límite posterior del pabellón",13.9,2.95,.24,-36.55,Et+1.475,Bt,z,!0);for(const Je of[-48.9,-44.6])for(const _e of[34.9,37.55])B("Columna del pasadizo abierto derecho",.15,2.92,.16,Je,Et+1.46,_e,G,!0);for(const Je of[-46.65,-42,-37.7,-33.4])B("Luminaria bajo corredor",.72,.045,.18,Je,1.84,33.25,g.white);for(const Je of[32.03,37.87]){for(let _e=-48.9;_e<=-29.65;_e+=1.6)V([_e,Tt,Je],[_e,Tt+1.03,Je],.027);for(const _e of[.26,.57,1.02])V([-48.9,Tt+_e,Je],[-29.65,Tt+_e,Je],.028)}for(const Je of[-48.9,-29.65]){for(const _e of[32.03,34,36,37.87])V([Je,Tt,_e],[Je,Tt+1.03,_e],.027);for(const _e of[.26,.57,1.02])V([Je,Tt+_e,32.03],[Je,Tt+_e,37.87],.028)}B("Caseta técnica blanca de terraza",3.25,1.35,1.95,-39.5,Tt+.675,36.25,z),B("Cubierta de caseta técnica",3.45,.12,2.12,-39.5,Tt+1.41,36.25,G);for(const Je of[-40.2,-38.8])B("Conducto de ventilación",.24,.68,.24,Je,Tt+1.67,36.25,x);const _t=new nn(.065,.079,.73,12),ie=[-47.85,-44.2,-42.85,-38.8,-37.6,-35.7,-33.9,-31.8,-30.2];for(const Je of ie){const _e=new Ye(_t,$);_e.name="Bolardo amarillo R20",_e.position.set(l(Je),Et+.365,u(30.45)),_e.castShadow=!0,ke.add(_e),f.push({x0:l(Je)-.08,x1:l(Je)+.08,z0:u(30.45)-.08,z1:u(30.45)+.08})}const qe=[],Ce=new Zt,je=Be("#bd542d",.93);for(const[Je,_e,ze,y]of[[-37.8,30.95,1.05,.85],[-48.15,29.15,1.15,1.5]])B("Jardinera inferior de concreto",ze,.22,y,Je,Et+.11,_e,z,!0),B("Tierra jardinera inferior",ze-.14,.025,y-.14,Je,Et+.23,_e,_);$e("Árbol florido de circulación R20",-37.8,30.95,4.1,2.2,!0),$e("Árbol denso junto a Administración R20",-48.15,29.15,5.9,1.65,!1);for(const[Je,_e,ze,y]of[[-43.3,21.9,1.35,.8],[-44.7,22.4,.85,.85],[-42,20.7,1.1,.65]])B("Reparación de pavimento patio superior",ze,.012,y,Je,.017,_e,j);B("Marco de registro técnico R20",.74,.012,.56,-43.3,.024,21.9,G),B("Tapa de registro técnico R20",.66,.012,.48,-43.3,.032,21.9,z),X("Panel de circulación académica",-41,34.6,"Corredor inferior del campus. Las conexiones de la terraza superior se mantienen pendientes de referencia fotográfica."),X("Información de seguridad del desnivel",-45,31.35,"Utiliza las escaleras y pasamanos. Los bolardos separan las áreas de circulación.");const Oe=E("NPC corredor inferior R20",l(-39),Et,u(33.55));Oe.userData.photoReference="CAFETERIA-R13";const Mt=Be("#ba9073",.9);M(Oe,.38,.51,.23,0,1.09,0,b);const gt=new Ye(new fi(.16,12,8),Mt);gt.position.y=1.5,Oe.add(gt);const St=[];for(const Je of[-1,1]){const _e=new Ct;_e.position.set(Je*.105,.85,0),_e.userData.photoReference="CAFETERIA-R13",Oe.add(_e),M(_e,.16,.72,.18,0,-.36,0,G),M(_e,.18,.1,.24,0,-.76,.04,G),St.push(_e),M(Oe,.12,.43,.13,Je*.25,1.07,0,Mt)}ke.userData.animate=Je=>{const _e=Je*.001;Oe.position.x=l(-39+2.2*Math.sin(_e*.36)),Oe.rotation.y=Math.cos(_e*.36)>0?Math.PI/2:-Math.PI/2,St[0].rotation.x=.32*Math.sin(_e*6),St[1].rotation.x=-St[0].rotation.x;for(let ze=0;ze<qe.length;ze++)qe[ze].rotation.z=.015*Math.sin(_e*1.2+ze)}}for(let b=0;b<8;b++)M(a,l(.45),.012,u(4.8),l(pe+b*.75-2.625),-1.135,u(29),g.white);for(const b of[-8,14])for(let R=0;R<9;R++)M(a,3.2,.012,.5,b,-1.135,37+R*1,g.white);const Se=-29,Xe=-18.8,ft=24.35;ne("Rampa junto al acceso 2",(Se+Xe)/2,ft,u(2.2),l(Xe-Se),-1.15,0,Math.PI/2,-1.27),L("Descanso inferior de la rampa frontal",Xe+.9,ft,1.8,2.2,-1.15),M(fe,l(2.3),1.03,u(3.25),l(Se-1.15),-.635,u(23.825),g.concrete),L("Descanso superior de la rampa frontal",Se-1.15,23.825,2.3,3.25,0,"brick"),M(fe,l(2.3),.69,.16,l(Se-1.15),.345,u(25.45),g.blue,!0);for(const b of[8,-8]){const R=E("Zona de seguridad circular",l(-39),.022,u(b)),z=new Ye(new ks(4.3,64),Be("#83b3a2"));z.rotation.x=-Math.PI/2,R.add(z);const j=new Ye(new Lr(4.25,4.36,64),g.yellow);j.rotation.x=-Math.PI/2,j.position.y=.005,R.add(j);const G=T(R,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");G.rotation.x=-Math.PI/2}for(const b of[12,-13]){const R=ce(-30.1,b,3.4,5.8,0);ue(-30.5,b-1),ue(-29.4,b+1),se(-30,b,0),me(-32.9,b,Math.PI/2),T(R,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,l(-28.25),2,u(b),"#147faa",-Math.PI/2)}if(s){const{westX:b,blueX:R,recessStart:z,recessEnd:j,blueStart:G,doorX:$,doorZ:x,halfWidth:_}=s,D=l(-31.8),J=$-D;L("Atrio de concreto de la entrada",(D+$)/(2*h),(z+j)/(2*c),J/h,(j-z)/c,0,"concrete");const B=l(3.6);L("Losetas grises bajo el pórtico",($-B/2)/h,x/c,B/h,(2*_+.36)/c,0,"tile");const V=E("Borde amarillo y rejilla frente al acceso");M(V,.065,.016,u(2.55),$-l(2.5),.016,x,g.yellow);const X=b-l(1.6);M(V,.58,.018,2*_+.17,X,.014,x,g.stone);for(let Dt=0;Dt<9;Dt++)M(V,.021,.008,2*_+.11,X-.25+Dt*.062,.026,x,g.black);const he=.18,Ne=b-l(2.6),xe=x-_-.55,at=G-.05,st=(Dt,Bt,_t,ie,qe)=>L(Dt,(Bt+_t)/(2*h),(ie+qe)/(2*c),(_t-Bt)/h,(qe-ie)/c,he,"concrete");st("Vereda elevada izquierda",Ne,b,-u(19),xe),st("Vereda elevada derecha",Ne,b,at,u(19)),st("Vereda elevada bajo el pórtico",b,R,at,j);for(const[Dt,Bt]of[[-u(19),xe],[at,u(19)]])M(a,.18,he+.012,Bt-Dt,Ne+.07,(he+.012)/2,(Dt+Bt)/2,g.yellow);for(const Dt of[xe,at])M(a,b-Ne,.02,.12,(b+Ne)/2,he+.008,Dt,g.yellow);const Et=(R-l(.75))/h,Tt=(G+(j-G)*.57)/c;ce(Et,Tt,1.1,2.3,he),se(Et,Tt,he,!0,!1,2.68),ue(Et-.2,Tt+.72,he);for(const Dt of[.34,.82])me((b-l(.75))/h,(G+(j-G)*Dt)/c,Math.PI/2,he)}{let xe=function(F,K,te,le,Te,we,He,tt,xt=!1){const yt=M(b,l(K),te,u(le),l(Te),we,u(He),tt,xt);return yt.name=F,yt},at=function(F,K,te,le,Te,we){const He=le-te,tt=we-Te,xt=(te+le)/2,yt=(Te+we)/2;xe(F,.028,tt,He,K,yt,xt,V,!0);for(const ct of[te,le])xe("Montante de mampara",.075,tt+.06,.065,K+.018,yt,ct,$);for(const ct of[Te,we])xe("Marco horizontal",.075,.065,He,K+.018,ct,xt,$);xe("Travesaño negro superior",.06,.048,He,K+.026,we-.56,xt,$);for(const ct of[1.1,1.29])xe("Franja ámbar del vidrio",.014,.064,He-.1,K+.029,ct,xt,_)},ze=function(F,K,te,le,Te){const we=new Ct;return we.name=F,we.position.set(l(K),te,u(le)),we.userData.campusAction=Te,b.add(we),we},y=function(F,K,te,le,Te,we){const He=new Ye(K,te);return He.name=F,He.position.set(l(le),Te,u(we)),He.castShadow=He.receiveShadow=!0,b.add(He),He},C=function(F,K,te=!1){xe("Mesa rectangular de cafetería",.72,.065,1.12,F,.76,K,te?B:j);for(const we of[-.27,.27])for(const He of[-.46,.46])xe("Pata metálica de mesa",.045,.72,.045,F+we,.36,K+He,$);const le=l(-52+F),Te=u(3+K);f.push({x0:le-.46,x1:le+.46,z0:Te-.46,z1:Te+.46});for(const we of[-1,1]){xe("Asiento de silla",.38,.09,.38,F+.74*we,.45,K,B),ze("Asiento cafetería",F+.74*we,0,K,{kind:"bench",title:"Sentarse · silla de cafetería",seatTop:.495,yaw:we>0?Math.PI/2:-Math.PI/2,range:1.2,priority:-1}),xe("Respaldo de silla",.065,.37,.39,F+.93*we,.68,K,B);for(const He of[-.14,.14])for(const tt of[-.14,.14])xe("Pata de silla",.032,.43,.032,F+.74*we+He,.22,K+tt,$)}},k=function(F,K,te,le,Te){xe(F,le,.36,Te,K,.23,te,J,!0),xe("Base rojiza de banca",le+.025,.08,Te+.025,K,.04,te,D),xe("Coronación rojiza de banca",le+.09,.075,Te+.09,K,.4125,te,D)};const b=E("Cafetería y caseta técnica",l(-52),0,u(3));b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="CAFE-R18";const R=Be("#123b79",.96),z=Be("#103366",.92),j=Be("#898276",.96),G=Be("#b7b7ac",.87),$=Be("#242b30",.43,.52),x=Be("#bfc4c5",.3,.72),_=Be("#ce8d36",.57),D=Be("#843f36",.8),J=Be("#a39c90",.96),B=Be("#bda078",.82);B.name="Madera cafetería",B.userData.senatiSurface="wood";const V=new Wn({color:"#a9c1bf",metalness:0,roughness:.21,transparent:!0,opacity:.24,depthWrite:!1,side:Yt,envMapIntensity:.8,clearcoat:.25});V.userData.senatiAuthored=!0;const X=Be("#eeebe0",.9),he=Be("#535753",.88),Ne=new en({color:"#f0e5c7",emissive:"#fff0c8",emissiveIntensity:.65,roughness:.7});j.userData.senatiSurface="concrete",R.userData.senatiSurface="concrete",$.userData.senatiSurface="metal",J.userData.senatiSurface="concrete",L("Cafetería · piso y paso lateral",-52,3,7.6,12.2,0,"road"),L("Cafetería · terraza de concreto",-50.5,-5.65,10.1,6.5,0,"tile"),L("Salida posterior pasadizo R17",-55.05,7.55,1.75,2.3,0,"road"),L("Conexión posterior al patio R17",-54.8,9.18,1.95,1.05,0,"road"),xe("Muro superior rugoso del edificio lateral",5.9,2.75,.34,-.55,6.5,5.68,j),xe("Canto superior del edificio lateral",5.9,.25,.62,-.55,7.94,5.62,j);for(const F of[-2.95,-.85,1.25,2.35])xe("Pilar estructural izquierdo",.24,2.65,.48,F,6.47,5.42,j),xe("Viga estructural izquierda",1.72,.2,.36,F+.62,5.44,5.4,j);for(const F of[-1.9,.2,1.85])xe("Vano oscuro retranqueado nivel superior",1.32,1.54,.055,F,6.55,5.48,he);xe("Techo bajo continuo del pasadizo",5.75,.16,2.25,-.38,2.8,4.39,G);for(const F of[-2.25,-.65,.95])xe("Luz del pasadizo",.28,.035,.46,F,2.7,4.36,Ne);const st=Be("#a7282b",.78,.15);for(const F of[1.75,2.15]){S(b,[l(F),.1,u(5.31)],[l(F),2.68,u(5.31)],.055,st);for(const K of[.55,1.75,2.45])xe("Abrazadera contra incendios",.15,.085,.12,F,K,5.31,st)}xe("Gabinete rojo pasadizo",.48,.83,.19,1.25,1.15,5.3,st),xe("Visor gabinete pasadizo",.31,.55,.025,1.25,1.15,5.19,V);const Et=T(b,`INFORMACIÓN
SEGURIDAD`,l(1),.68,l(.05),1.85,u(5.36),"#245184",Math.PI);Et.name="Panel de avisos del pasadizo",xe("Muro posterior de cafetería",.18,3.15,8.1,-2.4,1.575,-.95,he,!0),xe("Muro lateral derecho azul",4.75,3.15,.18,0,1.575,-5.03,R,!0),xe("Muro lateral del salón hacia pasillo",4.75,3.15,.18,0,1.575,3.12,z,!0),xe("Muro alto del corredor izquierdo",5,5.15,.3,-.05,2.575,5.65,j,!0),xe("Zócalo azul del corredor",5.05,1.05,.34,-.05,.525,5.46,R);for(const F of[-1.65,-.1,1.45]){xe("Ventana lateral del corredor",1.25,1.34,.06,F,1.83,5.44,V);for(const K of[F-.625,F+.625])xe("Marco lateral del corredor",.065,1.44,.085,K,1.83,5.39,$);for(const K of[1.16,2.5])xe("Marco horizontal lateral",1.28,.065,.085,F,K,5.39,$)}for(const[F,[K,te]]of[[-4.88,-3.72],[-3.67,-2.46],[-1.8,-.36],[-.31,1.13]].entries())at("Mampara cafetería "+(F+1),2.42,K,te,.09,2.77);xe("Jamba azul central",.34,2.91,.66,2.44,1.455,-2.13,R,!0),xe("Inserto beige vertical de columna",.035,1.58,.29,2.635,1.25,-2.13,j),xe("Jamba azul derecha",.27,2.91,.32,2.44,1.455,-5.02,R,!0),xe("Jamba azul izquierda del acceso",.28,2.91,.24,2.44,1.455,3.11,R,!0);const Tt=[];for(const F of[-1,1]){const K=new Ct;K.name="Puerta corredera de acceso "+F,K.userData.photoReference="CAFETERIA-R13",b.add(K);const te=2.04+F*.43;M(K,l(.045),2.5,u(.83),0,1.28,0,V);for(const le of[-.415,.415])M(K,l(.085),2.59,u(.048),0,1.29,u(le),$);for(const le of[.035,2.54])M(K,l(.085),.065,u(.86),0,le,0,$);for(const le of[1.1,1.29])M(K,l(.052),.058,u(.77),0,le,0,_);M(K,l(.12),.38,.045,l(.04),1.22,u(-F*.31),x),K.position.set(l(2.32),0,u(te+F*.83)),Tt.push({g:K,z:te,side:F})}const Dt={x0:l(-49.73),x1:l(-49.63),z0:u(4.18),z1:u(5.96)};let Bt=1,_t=null,ie=!1;b.userData.updateDoors=(F,K)=>{const te=!K||Math.hypot((K.x-l(-49.68))/h,(K.z-u(5.04))/c)<2.05,le=_t===null?.03:Math.max(0,Math.min(.08,(F-_t)/1e3));_t=F,Bt=wr.clamp(Bt+(te?1:-1)*le*2.7,0,1);for(const{g:Te,z:we,side:He}of Tt)Te.position.z=u(we+He*.83*Bt);if(te&&ie){const Te=f.indexOf(Dt);Te>=0&&f.splice(Te,1),ie=!1}else!te&&Bt<.03&&!ie&&(f.push(Dt),ie=!0)},xe("Carril superior puertas",.14,.075,3.24,2.31,2.67,2.04,$),xe("Dintel de acceso",.16,.12,1.68,2.46,2.8,2.06,$),xe("Umbral sin desnivel",.48,.024,1.55,2.43,.012,2.01,x),xe("Marquesina azul frontal",.68,.78,10.55,2.69,3.1,.19,R),xe("Techo y volado de cafetería",5.83,.2,10.66,.04,3.43,.19,z),xe("Sofito claro del volado",.94,.12,10.46,2.5,2.71,.19,G),xe("Remate superior azul",.73,.075,10.59,2.69,3.53,.19,z);for(const F of[-4.77,4.72])xe("Luminaria exterior de marquesina",.19,.29,.38,3.09,3.23,F,j),xe("Difusor luminaria exterior",.05,.2,.29,3.2,3.22,F,Ne);for(const F of[-4.15,-2.1,.15,2.12,4.35])xe("Luminaria bajo marquesina",.32,.035,.48,2.53,2.63,F,Ne);const qe=document.createElement("canvas");qe.width=2048,qe.height=192;const Ce=qe.getContext("2d");Ce.clearRect(0,0,2048,192),Ce.textAlign="center",Ce.textBaseline="middle",Ce.font="700 126px Arial",Ce.lineJoin="round",Ce.lineWidth=8,Ce.strokeStyle="#102346",Ce.fillStyle="#e6e2d5",Ce.strokeText("CAFETERÍA",760,100,900),Ce.fillText("CAFETERÍA",760,96,900);const je=1300,$e=96,Oe=69;Ce.beginPath();for(let F=0;F<6;F++){const K=F*Math.PI/3,te=je+Oe*Math.cos(K),le=$e+Oe*Math.sin(K);F?Ce.lineTo(te,le):Ce.moveTo(te,le)}Ce.closePath(),Ce.fill(),Ce.strokeStyle="#17396d",Ce.lineWidth=14,Ce.lineCap="square",Ce.beginPath(),Ce.moveTo(je+Oe*.45,$e-Oe*.34),Ce.lineTo(je-Oe*.3,$e-Oe*.34),Ce.lineTo(je-Oe*.42,$e-Oe*.05),Ce.lineTo(je+Oe*.42,$e+Oe*.05),Ce.lineTo(je+Oe*.3,$e+Oe*.34),Ce.lineTo(je-Oe*.45,$e+Oe*.34),Ce.stroke(),Ce.font="700 108px Arial",Ce.fillStyle="#e6e2d5",Ce.strokeStyle="#102346",Ce.lineWidth=7,Ce.strokeText("SENATI",1660,100,620),Ce.fillText("SENATI",1660,96,620);const Mt=new Mn(qe);Mt.colorSpace=Xt;const gt=new Ye(new rn(u(10.2),.64),new en({map:Mt,transparent:!0,depthWrite:!1,alphaTest:.08,roughness:.56,metalness:.35}));gt.name="Letrero CAFETERÍA · isotipo · SENATI",gt.position.set(l(3.043),3.1,u(.19)),gt.rotation.y=Math.PI/2,b.add(gt);const St=document.createElement("canvas");St.width=512,St.height=48;const Je=St.getContext("2d");Je.drawImage(qe,0,0,512,48);const _e=(de=Je.getImageData(0,0,512,48))==null?void 0:de.data;if(_e){let we=function(He,tt,xt,yt){const ct=[He,tt,0],it=[xt,yt,0],wt=[xt,yt,-le],dt=[He,tt,-le];F.push(...ct,...it,...wt,...ct,...wt,...dt)};const F=[],K=u(10.2)/512,te=.64/48,le=l(.055),Te=(He,tt)=>He>=0&&He<512&&tt>=0&&tt<48&&_e[(tt*512+He)*4+3]>110;for(let He=0;He<48;He++)for(let tt=0;tt<512;tt++)if(Te(tt,He)){const xt=tt*K-u(10.2)/2,yt=xt+K,ct=.32-He*te,it=ct-te;Te(tt-1,He)||we(xt,it,xt,ct),Te(tt+1,He)||we(yt,ct,yt,it),Te(tt,He-1)||we(xt,ct,yt,ct),Te(tt,He+1)||we(yt,it,xt,it)}if(F.length){const He=new kt;He.setAttribute("position",new Pt(F,3)),He.computeVertexNormals();const tt=new Ye(He,new en({color:"#c7c5bb",roughness:.65,side:Yt}));tt.name="Relieve tridimensional de letras cafetería",tt.position.copy(gt.position),tt.position.x+=le,tt.rotation.y=Math.PI/2,tt.castShadow=!0,b.add(tt),gt.position.x+=le+.002}}for(const F of[-3.15,-.05]){const K=xe("Cubierta inclinada posterior",4.25,.12,3.2,-.62,4.02,F,z);K.rotation.x=.27;const te=new Vi;te.moveTo(-u(1.55),0),te.lineTo(u(1.55),0),te.lineTo(u(1.55),.84),te.closePath();const le=new Ye(new wi(te,{depth:l(.1),bevelEnabled:!1}),j);le.rotation.y=Math.PI/2,le.position.set(l(1.48),3.48,u(F)),b.add(le),le.name="Tímpano metálico de cubierta";for(let we=0;we<15;we++){const He=-1.45+we*.2,tt=(1.55-He)*.27;xe("Nervadura de tímpano",.035,tt,.038,1.59,3.48+tt/2,F+He,$)}const Te=xe("Remate azul de cubierta",.14,.13,3.25,1.57,4.02,F,R);Te.rotation.x=.27}xe("Mostrador de atención",.72,1,3.8,-1.38,.5,-2.35,B,!0),xe("Encimera del mostrador",.86,.12,3.95,-1.38,1.06,-2.35,he),xe("Mueble del fondo",.27,1.92,2.8,-2.2,1.09,-2.5,he);for(const F of[-3.65,-2.55,-1.45])xe("Panel del menú interior",.055,.56,.95,-1.98,2.22,F,j);ze("Avisos del pasadizo",.25,0,4.85,{kind:"info",title:"Información del pasadizo",body:"Avisos de cafetería y seguridad. Consulta los canales oficiales.",range:1.05,priority:-2}),ze("Atención cafetería",-.5,0,-1.35,{kind:"vending",machine:"cafe",title:"Menú de cafetería",range:1.3,priority:-3});for(const F of[-3.65,-2.55,-1.45]){const K=T(b,`CAFETERÍA
MENÚ VIRTUAL`,u(.84),.42,l(-1.95),2.22,u(F),"#26384a",Math.PI/2);K.name="Menú sobre mostrador"}for(const[F,K,te]of[[1.55,"drink","#245b9f"],[.78,"snack","#56626a"]]){xe("Expendedora "+K,.56,1.75,.66,-1.95,.875,F,Be(te,.82),!0),xe("Vidrio expendedora "+K,.035,.94,.52,-1.64,1.15,F,V);for(let le=0;le<3;le++)for(let Te=0;Te<3;Te++)xe("Producto en vitrina",.075,.15,.1,-1.68,.82+le*.28,F-.17+Te*.17,[_,X,R][(le+Te)%3]);xe("Bandeja de entrega",.045,.2,.43,-1.63,.31,F,$),ze("Comprar en expendedora "+K,-1.3,0,F,{kind:"vending",machine:K,title:K==="drink"?"Expendedora de bebidas":"Expendedora de snacks",range:1.1,priority:-2})}new nn(.51,.51,.1,16),new nn(.045,.045,.75,10),C(.25,-3.65),C(.25,-.38);const Y=Be("#804e43",.94);Y.userData.senatiSurface="concrete",xe("Pavimento rojizo de descanso",1.3,.035,3.3,4.05,.018,-6.45,Y),xe("Pavimento rojizo de descanso · segundo tramo",2.1,.035,3.4,4.45,.018,-9.52,Y),k("Murete frontal de terraza · piedra",4.95,-6.45,.55,3.3),k("Giro angular de banca",5.35,-8.1,1.35,.55),k("Banca continua derecha",5.75,-9.52,.55,2.84),k("Retorno lateral del murete",3.48,-10.95,4.54,.55);for(const F of[-5.25,-6.3,-7.35])ze("Banca arquitectónica R17",4.95,0,F,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});for(const F of[-8.85,-9.85])ze("Banca arquitectónica R17",5.75,0,F,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});ze("Banca arquitectónica R17",3.15,0,-10.95,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:Math.PI,range:1.2}),xe("Base azul bajo baranda del ventanal",.37,.26,3.5,3.48,.13,-2.25,R,!0);for(const F of[-.58,-1.7,-2.8,-3.9])xe("Poste acero inoxidable",.045,.69,.045,3.48,.605,F,x);xe("Pasamanos de acero inoxidable",.07,.06,3.5,3.48,.97,-2.25,x);for(const F of[.18,2.68])for(const K of[-6.6,-9.2])C(F,K,!0);for(const[F,K,te]of[[1.43,-7.9,3.2],[-.55,-8,2.2]]){xe("Mástil de sombrilla",.055,2.35,.055,F,1.175,K,$);const le=[-te/2,0,-te/2,te/2,0,-te/2,te/2,0,te/2,-te/2,0,te/2,0,.4,0],Te=new kt;Te.setAttribute("position",new Pt(le,3)),Te.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]),Te.computeVertexNormals();const we=new Ye(Te,new en({color:"#e7e2d1",roughness:.96,side:Yt}));we.name="Sombrilla cuadrangular crema",we.position.set(l(F),2.35,u(K)),we.castShadow=!0,b.add(we);for(const He of[-1,1])for(const tt of[-1,1])S(b,[l(F),2.48,u(K)],[l(F+He*te/2),2.35,u(K+tt*te/2)],.018,$);y("Remate superior de sombrilla",new fi(.05,8,6),X,F,2.8,K)}xe("Jardinera rectangular integrada",.8,.025,1.1,6.1,.016,-5.05,Be("#77664d",.96));const W=new Fn(p,g.leaf,22),Q=new Zt;for(let F=0;F<22;F++)Q.position.set(l(6.1+(F%4-1.5)*.16),.11+F%3*.04,u(-5.5+Math.floor(F/4)*.18)),Q.scale.set(.12,.13,.12),Q.updateMatrix(),W.setMatrixAt(F,Q.matrix);W.instanceMatrix.needsUpdate=!0,b.add(W);for(const[F,K,te]of[[3.1,4.15,.66],[5.1,3.8,.62]])xe("Marco de registro técnico",te,.016,.58,F,.009,K,$),xe("Tapa de registro técnico",te-.06,.018,.52,F,.017,K,j);xe("Jardinera pequeña de la terraza",.65,.32,.93,3.62,.16,-5.25,D,!0);for(let F=0;F<6;F++){const K=new Ye(p,g.leaf);K.name="Vegetación de jardinera cafetería",K.position.set(l(3.62+(F%2-.5)*.24),.45+F%3*.035,u(-5.58+F*.13)),K.scale.set(.16,.22,.13),b.add(K)}for(const F of[-4.82,-4.29])xe("Papelera azul frente a cafetería",.37,.66,.38,3.03,.33,F,R,!0)}{let D=function(_t,ie,qe,Ce,je,$e,Oe,Mt,gt=!1){const St=M(b,l(ie),qe,u(Ce),l(je),$e,u(Oe),Mt,gt);return St.name=_t,St},Tt=function(_t,ie,qe,Ce,je,$e,Oe,Mt="center"){const gt=document.createElement("canvas");gt.width=2048,gt.height=Math.round(2048*Ce/qe);const St=gt.getContext("2d");St.clearRect(0,0,gt.width,gt.height),St.font="900 "+Math.round(gt.height*Oe)+"px Arial",St.textAlign=Mt,St.textBaseline="middle";const Je=Mt==="left"?42:gt.width/2,_e=gt.height/ie.length;for(const[C,Y]of ie.entries()){const k=_e*(C+.5);St.fillStyle="#142741",St.fillText(Y,Je+13,k+17,gt.width-85),St.fillStyle="#a7a393",St.fillText(Y,Je+6,k+8,gt.width-85),St.fillStyle="#eee8d6",St.fillText(Y,Je,k,gt.width-85)}const ze=new Mn(gt);ze.colorSpace=Xt;const y=new Ye(new rn(u(qe),Ce),new dn({map:ze,transparent:!0,alphaTest:.08,depthWrite:!1}));y.name=_t,y.rotation.y=Math.PI/2,y.position.set(l(.43),$e,u(je)),b.add(y)};const b=E("Escuela de Administración Industrial",l(-47.2),0,u(15.8));b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="ADMIN-R14";const R=Be("#00469b",.88),z=Be("#103478",.84);Be("#8d8273",.94);const j=Be("#9fa7a9",.38,.65),G=Be("#e7e2cf",.54,.12),$=Be("#b31d29",.52,.15),x=Be("#20242a",.67),_=Be("#557d9b",.61,.15);L("Administración · vereda local",-50,15.8,8.8,12.2,0,"road");const J=[[-5.5,0],[5.5,0],[4.28,5.4],[4.15,6.18],[-4.62,6.18],[-4.72,5.78],[-5.36,5.42]],B=new Vi;J.forEach(([_t,ie],qe)=>qe?B.lineTo(u(_t),ie):B.moveTo(u(_t),ie)),B.closePath();const V=new wi(B,{depth:l(.42),bevelEnabled:!1}),X=new Ye(V,R);X.name="Muro azul principal trapezoidal",X.rotation.y=Math.PI/2,X.castShadow=X.receiveShadow=!0,b.add(X),f.push({x0:l(-47.2),x1:l(-46.78),z0:u(10.3),z1:u(21.3)}),D("Zócalo azul inferior",.44,.12,10.85,.2,.06,0,z);const he=new Vi;for(let _t=0;_t<6;_t++){const ie=_t*Math.PI/3,qe=u(.57*Math.cos(ie)),Ce=.57*Math.sin(ie);_t?he.lineTo(qe,Ce):he.moveTo(qe,Ce)}he.closePath();const Ne=new Ye(new wi(he,{depth:.075,bevelEnabled:!1}),G);Ne.name="Isotipo SENATI en relieve",Ne.rotation.y=Math.PI/2,Ne.position.set(l(.425),4.96,u(3.04)),Ne.castShadow=!0,b.add(Ne);const xe=document.createElement("canvas");xe.width=xe.height=256;const at=xe.getContext("2d");at.clearRect(0,0,256,256),at.strokeStyle="#123478",at.lineWidth=22,at.lineCap="square",at.lineJoin="miter",at.beginPath();for(const[_t,[ie,qe]]of[[190,76],[87,76],[65,117],[181,137],[159,180],[66,180]].entries())_t?at.lineTo(ie,qe):at.moveTo(ie,qe);at.stroke();const st=new Mn(xe);st.colorSpace=Xt;const Et=new Ye(new rn(u(1.1),1.1),new dn({map:st,transparent:!0,alphaTest:.08,depthWrite:!1}));Et.name="Marca azul del isotipo",Et.rotation.y=Math.PI/2,Et.position.set(l(.425)+.079,4.96,u(3.04)),b.add(Et),Tt("Texto SENATI",["SENATI"],3.1,.67,3.04,3.92,.81),Tt("Texto Escuela de Administración Industrial",["Escuela de","Administración","Industrial"],5.55,2,-1.3,4.68,.29,"left"),D("Hueco oscuro bajo toldo",.045,.56,2.52,.435,2.15,1.9,x);for(const _t of[.95,1.9,2.85])D("Marco de ventana bajo toldo",.065,.59,.055,.46,2.15,_t,z);const Dt=D("Toldo azul inclinado",.75,.14,2.73,.82,2.48,1.9,_);Dt.rotation.z=-.17;for(const _t of[.65,1.9,3.15])S(b,[l(.45),1.77,u(_t)],[l(1.16),2.42,u(_t)],.055,z);D("Gabinete rojo de extintor",.25,.87,.5,.55,1.15,-3.72,$),D("Hueco negro del gabinete",.025,.67,.35,.687,1.15,-3.72,x);const Bt=new Ye(new nn(.09,.09,.47,12),$);Bt.name="Extintor de la escuela",Bt.position.set(l(.7),1.12,u(-3.72)),b.add(Bt),D("Etiqueta del extintor",.03,.16,.14,.79,1.19,-3.72,G),D("Visor transparente del gabinete",.018,.68,.36,.81,1.15,-3.72,new Wn({color:"#c9d7df",roughness:.27,transparent:!0,opacity:.18,depthWrite:!1}));for(const _t of[-3.72,-4.15])D("Placa de seguridad",.03,.3,.22,.45,2.13,_t,G);D("Placa eléctrica lateral",.035,.37,.34,.45,2.34,4.32,j),D("Murete azul hacia cafetería",.43,.79,1.62,.2,.395,-6.28,R,!0),D("Remate del murete",.47,.06,1.66,.2,.82,-6.28,z);for(const _t of[.95,2.25,3.5])S(b,[l(_t),0,u(5.82)],[l(_t),.94,u(5.82)],.036,j);S(b,[l(.95),.94,u(5.82)],[l(3.5),.94,u(5.82)],.044,j);for(const _t of[2.3,-1.9])S(b,[l(-.12),6.16,u(_t)],[l(-.12),6.96,u(_t)],.035,j),D("Foco sobre fachada",.27,.18,.36,.02,6.98,_t,x),D("Difusor de foco",.025,.12,.27,.17,6.97,_t,G)}{let X=function(_e,ze,y,C,Y,k,W,Q,F=!1){const[K,te]=V(Y,W),le=M(b,l(ze),y,u(C),K,k,te,Q,F);return le.name=_e,le},he=function(_e,ze,y=.035,C=_){const[Y,k]=V(_e[0],_e[2]),[W,Q]=V(ze[0],ze[2]);return S(b,[Y,_e[1],k],[W,ze[1],Q],y,C)},Ne=function(_e,ze,y,C,Y,k,W,Q="#245583",F=Math.PI){const[K,te]=V(Y,W),le=T(b,ze,u(y),C,K,k,te,Q,F);return le.name=_e,le},xe=function(_e,ze,y,C,Y,k){X(_e+" marco",Y,k+.09,.065,ze,C,y,j),X(_e+" vidrio",Y-.08,k,.025,ze,C,y-.048,B);for(let W=-Y/2+.2;W<Y/2;W+=.43)X("Montante ventana alta",.034,k,.035,ze+W,C,y-.068,j)},je=function(_e,ze,y){for(let C=0;C<9;C++){const Y=y+(C+1)*Dt;X(_e+" · peldaño "+(C+1),Et,Y,Tt,st,Y/2,ze+(C+.5)*Tt,$),X("Nariz de peldaño",Et,.026,.045,st,Y+.009,ze+C*Tt+.025,x)}d.push({stairs:!0,x:l(st),z:u(ze+9*Tt/2),rot:Math.PI,w:l(Et),run:u(9*Tt),low:y,high:y+9*Dt})},$e=function(_e,ze,y,C){X(_e,Et,C,y-ze,st,C/2,(ze+y)/2,z),d.push({x0:l(st-Et/2),x1:l(st+Et/2),z0:u(ze),z1:u(y),y:C})};const b=E("Patio interior junto a cafetería",l(-51.35),0,u(15.4));b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="PATIO-R15";const R=Be("#888078",.96),z=Be("#b8b4aa",.93),j=Be("#343a3c",.84),G=Be("#00469b",.88),$=Be("#e6ac25",.81),x=Be("#783d33",.81),_=Be("#aab2b6",.36,.65),D=Be("#e5e1d5",.84);Be("#776752",.98);const J=Be("#4b773e",.94);R.userData.senatiSurface="concrete",z.userData.senatiSurface="concrete";const B=new Wn({color:"#607b83",roughness:.26,metalness:0,transparent:!0,opacity:.65,depthWrite:!1}),V=(_e,ze)=>[l(_e+51.35),u(ze-15.4)];L("Patio R15 · pavimento de concreto",-51.6,15.35,8,11.6,0,"road"),L("Acceso al patio R15",-51.35,9.65,5.9,2.2,0,"road"),X("Muro alto derecho de concreto",.25,5.8,10.9,-55.43,2.9,15.6,R,!0),X("Revestimiento interior del muro azul",.08,5.55,10.3,-47.29,2.775,15.75,R),X("Muro posterior izquierdo",3.48,5.68,.25,-49.08,2.84,21.08,R,!0),X("Muro posterior derecho",2.84,5.68,.25,-54,2.84,21.08,R,!0),X("Dintel posterior",1.76,3.16,.25,-51.72,4.1,21.08,R),L("Umbral posterior del patio",-51.72,21.61,1.7,1.24,0,"tile"),X("Fondo del acceso inferior",1.76,2.62,.16,-51.72,1.31,22.18,j,!0);for(const _e of[-52.56,-50.88])X("Lateral del vano posterior",.13,2.55,1.12,_e,1.275,21.65,G,!0);X("Marco superior acceso azul",1.82,.11,.18,-51.72,2.5,20.9,G),X("Losa superior y voladizo posterior",8.14,.24,2.55,-51.38,5.66,19.97,z),X("Canto superior de concreto",8.17,.47,.22,-51.38,5.82,18.7,R),X("Columna central blanca",.29,5.54,.29,-50.15,2.77,18.8,D,!0),X("Columna lateral del pórtico",.28,5.54,.28,-54.8,2.77,18.8,R,!0);for(const _e of[-53.9,-51.5,-49.15])X("Luminaria bajo losa",.35,.025,.2,_e,5.525,19.45,D);xe("Ventanal horizontal superior",-51.35,20.91,5.03,7.55,.47),xe("Ventanal inferior izquierdo",-49.1,20.91,2.2,3.15,.33),xe("Ventanal inferior derecho",-54.05,20.91,2.2,2.65,.33),X("Vierteaguas rojizo superior",7.7,.075,.12,-51.36,4.73,20.79,x);const at=se(-48.62,10.65,.6,!1,!0,6.15);at.name="Árbol central del patio R15";for(let _e=0;_e<7;_e++){const ze=new Ye(p,J);ze.name="Follaje bajo del árbol",ze.scale.set(.52,.38,.52),ze.position.set(l(-48.62)+Math.cos(_e*2.4)*.62,3.95+_e%3*.28,u(10.65)+Math.sin(_e*2.4)*.52),ze.castShadow=!0,a.add(ze)}const st=-54.22,Et=1.55,Tt=.29,Dt=.17,Bt=11.15,_t=Bt+9*Tt,ie=_t+1.12,qe=ie+9*Tt,Ce=18*Dt;je("Tramo inferior",Bt,0),$e("Descanso intermedio",_t,ie,9*Dt),je("Tramo superior",ie,9*Dt),$e("Descanso superior",qe,19.35,Ce);const Oe=st+Et/2+.11,Mt=.82,gt=[[Bt,0],[_t,9*Dt],[ie,9*Dt],[qe,Ce],[19.35,Ce]];for(let _e=0;_e<gt.length-1;_e++){const[ze,y]=gt[_e],[C,Y]=gt[_e+1],k=new Ye(Ns(l(.2),u(C-ze),Y+Mt,y+Mt,0,0),G);k.name="Parapeto azul escalonado";const[W,Q]=V(Oe,(ze+C)/2);k.position.set(W,0,Q),k.castShadow=k.receiveShadow=!0,b.add(k),he([Oe,y+Mt,ze],[Oe,Y+Mt,C],.063,x),f.push({x0:l(Oe-.1),x1:l(Oe+.1),z0:u(ze),z1:u(C)})}const St=-55.14;for(let _e=0;_e<gt.length-1;_e++){const[ze,y]=gt[_e],[C,Y]=gt[_e+1];he([St,y+1,ze],[St,Y+1,C],.035),he([St,y+.78,ze],[St,y+1,ze],.027)}X("Protección final del descanso superior",Et,.96,.12,st,Ce+.48,19.38,G,!0),X("Remate de la protección superior",Et,.075,.17,st,Ce+1,19.38,x),X("Puerta superior cerrada",1.03,2.15,.12,-54.2,4.15,20.85,j),X("Marco superior azul",1.15,.1,.14,-54.2,5.25,20.82,G),X("Banco murete izquierdo",.57,.46,5.15,-47.87,.23,17,R,!0),X("Coronación rojiza del banco",.63,.085,5.18,-47.87,.505,17,x),X("Banco de fondo",2.75,.46,.6,-49.16,.23,20.44,R,!0),X("Asiento de fondo",2.79,.085,.64,-49.16,.505,20.44,x),X("Marco de comunicados",1.64,1.02,.08,-49.4,1.52,20.75,D),Ne("Cartelera COMUNICADOS",`COMUNICADOS
HORARIOS · AVISOS`,1.48,.88,-49.4,1.52,20.69,"#31577d");for(let _e=0;_e<6;_e++)X("Hoja de comunicado",.17,.18,.012,-49.98+_e*.21,1.31,20.676,D);X("Tablero azul bajo escalera",.075,1.18,1.63,-53.22,1.5,15.12,G);for(let _e=0;_e<8;_e++)X("Aviso en tablero azul",.02,.31,.24,-53.17,1.28+Math.floor(_e/4)*.44,14.53+_e%4*.37,D);const Je=["#2459af","#deded7","#9fa4a5","#785343","#353a3d"];for(let _e=0;_e<5;_e++){const ze=12.9+_e*.46,y=Be(Je[_e],.72);X("Contenedor reciclaje "+(_e+1),.43,.73,.4,-52.77,.365,ze,y,!0),X("Tapa contenedor",.46,.12,.43,-52.77,.79,ze,y),X("Etiqueta reciclaje",.016,.21,.23,-52.54,.45,ze,D)}Ne("Señal de salida del patio","SALIDA",.65,.34,-54.85,3.7,20.69,"#2c8054");for(const _e of[12.1,18.1])X("Canaleta de pavimento",4.1,.008,.038,-50.6,.012,_e,j)}{let V=function(C,Y,k,W,Q,F,K,te,le=!1){const Te=M(b,l(Y),k,u(W),l(Q),F,u(K),te,le);return Te.name=C,Te},X=function(C,Y,k,W){const Q=new Ct;return Q.name=C,Q.position.set(l(Y),0,u(k)),Q.userData.campusAction=W,b.add(Q),Q},Dt=function(C,Y,k,W,Q,F=!1){const K=new Fn(Et,Q,Y);K.name=F?"Flores anaranjadas":"Follaje irregular instanciado";for(let te=0;te<Y;te++){const le=te*2.399963,Te=W*Math.sqrt((te+.5)/Y);st.position.set(k[0]+Math.cos(le)*Te,k[1]+Math.sin(te*3.1)*W*.42,k[2]+Math.sin(le)*Te);const we=(F?.09:.31)*(1+te%5*.12);st.scale.set(we*1.4,we,we*1.15),st.rotation.set(te*.13,le,te*.07),st.updateMatrix(),K.setMatrixAt(te,st.matrix)}return K.instanceMatrix.needsUpdate=!0,K.castShadow=!F,K.receiveShadow=!0,K.computeBoundingSphere(),C.add(K),K},Bt=function(C,Y,k){const W=new Ct;W.name="Palmera de hojas tridimensionales",W.position.set(l(C),.53,u(Y)),b.add(W);const Q=new Ye(new nn(.16,.25,k,10,10),B);Q.position.y=k/2,Q.castShadow=!0,W.add(Q);const F=new Fn(new Ur(.19,.025,4,10),B,Math.floor(k/.32));for(let te=0;te<F.count;te++)st.position.set(0,.25+te*.32,0),st.rotation.set(Math.PI/2,0,0),st.scale.setScalar(1.12-te/F.count*.27),st.updateMatrix(),F.setMatrixAt(te,st.matrix);F.instanceMatrix.needsUpdate=!0,W.add(F);const K=new Ct;K.position.y=k,W.add(K),at.push(K);for(let te=0;te<12;te++){const le=te*Math.PI/6,Te=1.55+te%3*.24,we=[],He=[];for(let yt=0;yt<=8;yt++){const ct=yt/8,it=Te*ct,wt=.65*Math.sin(Math.PI*ct)-.75*ct*ct,dt=.27*Math.sin(Math.PI*ct)+.018;for(const bt of[-1,0,1])we.push(Math.cos(le)*it+Math.sin(le)*bt*dt,wt+(bt===0?.065:0),Math.sin(le)*it-Math.cos(le)*bt*dt);if(yt<8){const bt=yt*3;He.push(bt,bt+3,bt+1,bt+1,bt+3,bt+4,bt+1,bt+4,bt+2,bt+2,bt+4,bt+5)}}const tt=new kt;tt.setAttribute("position",new Pt(we,3)),tt.setIndex(He),tt.computeVertexNormals();const xt=new Ye(tt,new en({color:te%3===0?"#657942":"#3f6b35",roughness:.94,side:Yt}));xt.castShadow=!0,K.add(xt)}},_e=function(C,Y,k,W){const Q=new Ct;Q.name=C,Q.position.set(l(Y),0,u(k)),Q.rotation.y=W,b.add(Q),M(Q,.39,.52,.24,0,1.12,0,gt);const F=new Ye(new fi(.17,12,8),Mt);F.position.y=1.52,Q.add(F);const K=new Ye(new fi(.172,12,8,0,Math.PI*2,0,Math.PI*.52),Je);K.position.y=1.55,Q.add(K);const te=[];for(const le of[-1,1]){const Te=new Ct;Te.position.set(le*.25,1.34,0),Q.add(Te),M(Te,.12,.43,.13,0,-.21,0,Mt);const we=new Ct;we.position.set(le*.105,.86,0),Q.add(we),M(we,.17,.72,.19,0,-.36,0,St),M(we,.18,.11,.25,0,-.75,.03,$),te.push(Te,we)}return Q.traverse(le=>{le.isGroup&&(le.userData.photoReference="CAFETERIA-R13")}),{g:Q,limbs:te}};const b=E("Plaza cafetería · reconstrucción R16");b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="PLAZA-R16";const R=Be("#00469b",.89),z=Be("#898276",.97),j=Be("#783e35",.83),G=Be("#777f83",.83,.35),$=Be("#252a2e",.68,.35),x=Be("#b52630",.64,.25),_=Be("#d2aa4d",.88),D=Be("#71654d",.96),J=Be("#496b37",.94),B=Be("#71604d",.98);z.userData.senatiSurface="concrete",R.userData.senatiSurface="concrete",G.userData.senatiSurface="metal",B.userData.senatiSurface="bark",V("Remate de cubierta del pasaje",1.05,.18,2.24,-55.1,2.81,7.55,G);const he=new Vi;he.moveTo(u(0),0),he.lineTo(u(2.1),0),he.lineTo(u(2.1),.7),he.lineTo(0,2.42),he.closePath();const Ne=new Ye(new wi(he,{depth:l(.12),bevelEnabled:!1}),R);Ne.name="Zócalo azul diagonal junto a cafetería",Ne.rotation.y=Math.PI/2,Ne.position.set(l(-54.36),0,u(11.12)),b.add(Ne),V("Jardinera azul frontal",.88,.58,1.52,-48.62,.29,10.65,R,!0),V("Tierra jardinera azul",.68,.035,1.32,-48.62,.6,10.65,D);const xe=a.getObjectByName("Árbol central del patio R15"),at=[],st=new Zt,Et=new Ir(1,1),Tt=Be("#bc683f",.88);if(xe){const C=new Ct;C.name="Copa natural R16",xe.add(C),Dt(C,62,[0,5.55,0],1.65,J),Dt(C,26,[0,6.15,.12],1.55,Tt,!0),at.push(C),xe.traverse(Y=>{Y.isMesh&&Y.material===g.trunk&&(Y.material=B)})}V("Jardinera de palmeras",3.3,.48,4,-49.15,.24,-10.72,z,!0),V("Tierra de jardinera de palmeras",3.07,.055,3.75,-49.15,.505,-10.72,D),V("Borde de jardinera de palmeras",.14,.09,4,-47.45,.52,-10.72,j),Bt(-49.9,-11.6,7.8),Bt(-48.7,-9.55,6.65),Dt(b,42,[l(-48.55),2.1,u(-10.8)],.89,J),V("Edificio azul posterior terraza",1.35,4.55,6,-55.965,2.275,-6.55,R,!0),V("Zócalo beige edificio posterior",.36,1.15,6,-55.42,.575,-6.55,z),V("Remate superior edificio posterior",.65,.2,6.15,-55.36,4.59,-6.55,R);for(const C of[-8.45,-6.85,-5.25])V("Marco negro ventana posterior",.09,.9,.88,-55.24,3.25,C,$),V("Cristal ventana posterior",.035,.76,.72,-55.18,3.25,C,g.glass),V("Montante ventana posterior",.06,.78,.04,-55.15,3.25,C,$);for(let C=0;C<14;C++){const Y=-9.4+C*.43;S(b,[l(-55.37),4.69,u(Y)],[l(-55.37),5.05,u(Y+.21)],.014,G),S(b,[l(-55.37),5.05,u(Y+.21)],[l(-55.37),4.69,u(Y+.43)],.014,G)}const _t=new Ct;_t.name="Árbol denso extremo derecho R17",_t.position.set(l(-49.55),.53,u(-12.1)),_t.userData.photoReference="CAFETERIA-R13",b.add(_t),S(_t,[0,0,0],[.14,4.5,.08],.17,B);for(let C=0;C<7;C++){const Y=C*2.4,k=Math.cos(Y),W=Math.sin(Y);S(_t,[.1,2+C*.27,0],[k*1.1,4.4+C*.2,W*.85],.065,B),Dt(_t,23,[k*.85,4.5+C*.2,W*.7],.75,J)}const ie=new Ct;ie.name="Árbol posterior de ramas finas",ie.position.set(l(-54.4),0,u(-8.7)),ie.userData.photoReference="CAFETERIA-R13",b.add(ie),S(ie,[0,0,0],[.18,3.75,0],.1,B);for(let C=0;C<11;C++){const Y=C*2.399963,k=Math.cos(Y),W=Math.sin(Y),Q=2.15+C*.12;S(ie,[.1,Q,0],[k*.95,Q+1.2,W*.82],.035,B);for(let F=0;F<3;F++)S(ie,[k*.67,Q+.82,W*.57],[k*(1.1+F*.12)+W*.24,Q+1.25+F*.15,W*(1+F*.08)-k*.24],.015,B)}L("Plataforma industrial junto a cafetería",-53.48,-14.65,4.8,11,0,"road"),V("Cerramiento posterior industrial",.2,3.4,10.6,-55.15,1.7,-14.75,z,!0);const qe=V("Cubierta industrial inclinada",3.25,.15,10.7,-53.57,4.04,-14.75,G);qe.rotation.z=.09;for(const C of[-19.8,-16.45,-13.1,-9.75])V("Columna metálica industrial",.17,3.8,.17,-52.05,1.9,C,$,!0),V("Viga transversal industrial",3.14,.16,.17,-53.5,3.76,C,$);V("Viga longitudinal industrial",.18,.27,10.55,-52.05,3.74,-14.75,$);const Ce=new Fn(v,G,18);Ce.name="Nervaduras de cerramiento metálico";for(let C=0;C<18;C++)st.position.set(l(-49)+2.78,1.4,u(-15)-1.25+C*.147),st.scale.set(.065,2.57,.035),st.rotation.set(0,0,0),st.updateMatrix(),Ce.setMatrixAt(C,st.matrix);Ce.instanceMatrix.needsUpdate=!0,Ce.receiveShadow=!0,b.add(Ce);const je=T(b,`SEGURIDAD INDUSTRIAL
USAR EPP
ACCESO AUTORIZADO`,.94,.72,l(-49)+2.83,2.32,u(-15),"#345c80",Math.PI/2);je.name="Cartel de seguridad industrial",X("Información de seguridad industrial",-45.65,-15,{kind:"info",title:"Seguridad industrial",body:"En los talleres, utiliza el equipo de protección indicado y sigue las instrucciones del responsable. Simulación educativa.",range:1.4,priority:-2}),V("Banca de descanso industrial",.55,.45,2.5,-45.7,.225,-17.2,z,!0),V("Asiento banca industrial",.58,.08,2.53,-45.7,.49,-17.2,j);for(const C of[-17.95,-17.2,-16.45])X("Asiento descanso industrial",-45.7,C,{kind:"bench",title:"Sentarse · banca exterior",seatTop:.53,yaw:-Math.PI/2,range:1.35});L("Vereda elevada cafetería R16",-44.9,-.5,1,8.7,.13,"road");for(const[C,Y]of[[-3.65,2.2],[2.7,2.25]])V("Bordillo amarillo de vereda",.12,.13,Y,-44.38,.065,C,_);const $e=new Ct;$e.name="Hidrante rojo cafetería",$e.position.set(l(-44.75),0,u(4.1)),b.add($e);for(const[C,Y,k,W]of[[.23,.25,.12,.06],[.12,.14,.95,.59],[.18,.15,.16,1.12]]){const Q=new Ye(new nn(C,Y,k,16),x);Q.position.y=W,Q.castShadow=!0,$e.add(Q)}for(const C of[-1,1]){const Y=new Ye(new nn(.1,.1,.18,12),x);Y.rotation.z=Math.PI/2,Y.position.set(C*.19,.82,0),$e.add(Y)}f.push({x0:l(-44.75)-.24,x1:l(-44.75)+.24,z0:u(4.1)-.24,z1:u(4.1)+.24}),X("Hidrante · información",-44.2,4.1,{kind:"info",title:"Hidrante contra incendios",body:"Equipo de emergencia. No manipular sin autorización y capacitación.",range:1.25});for(const C of a.children.filter(Y=>Y.name==="Zona de seguridad circular")){const Y=C.children.find(Q=>{var F;return((F=Q.geometry)==null?void 0:F.type)==="CircleGeometry"}),k=C.children.find(Q=>{var F;return((F=Q.geometry)==null?void 0:F.type)==="RingGeometry"});Y&&(Y.material=Be("#679b89",.94)),k&&(k.material=_);const W=C.children.find(Q=>{var F;return((F=Q.geometry)==null?void 0:F.type)==="PlaneGeometry"});if(W){C.remove(W),W.geometry.dispose(),(Ie=W.material.map)==null||Ie.dispose(),W.material.dispose();const Q=document.createElement("canvas");Q.width=1024,Q.height=512;const F=Q.getContext("2d");F.clearRect(0,0,1024,512),F.fillStyle="#f0f0e8",F.textAlign="center",F.textBaseline="middle",F.font="bold 156px Arial",F.fillText("ZONA",512,156,940),F.fillText("SEGURA",512,345,940);const K=new Mn(Q);K.colorSpace=Xt;const te=new Ye(new rn(5.45,2.72),new dn({map:K,transparent:!0,alphaTest:.1,depthWrite:!1}));te.name="Pintura ZONA SEGURA",te.position.y=.012,te.rotation.x=-Math.PI/2,te.rotateZ(Math.PI/2),C.add(te)}}for(let C=0;C<5;C++)X("Reciclaje "+C,-52.25,12.9+C*.46,{kind:"recycle",title:"Separar residuos",range:1,priority:-2});X("Panel de comunicados",-49.4,19.45,{kind:"info",title:"Comunicados de Administración Industrial",body:"Consulta los avisos y horarios en los canales oficiales de tu escuela. Panel de simulación.",range:1.35,priority:-2});for(const C of[15.5,17,18.5])X("Banco patio",-47.87,C,{kind:"bench",title:"Sentarse · banco del patio",seatTop:.55,yaw:Math.PI/2,range:1.4});const Oe=E("Relieve lejano de Lima R16",l(-187),-1.3,0);Oe.userData.visualOnly=!0;for(let C=0;C<2;C++){const Y=[],k=[];for(let K=0;K<=90;K++){const te=-160+K*320/90,le=12+5*Math.sin(K*.17+C)+2.5*Math.cos(K*.34)+1.4*Math.sin(K*.69);if(Y.push(-C*26,0,u(te),-C*26-l(6+5*Math.sin(K*.45)),Math.max(4,le+C*6),u(te)),K<90){const Te=K*2;k.push(Te,Te+1,Te+2,Te+1,Te+3,Te+2)}}const Q=new kt;Q.setAttribute("position",new Pt(Y,3)),Q.setIndex(k),Q.computeVertexNormals();const F=new Ye(Q,new en({color:C?"#a6a8ae":"#92969e",roughness:1,side:Yt}));Oe.add(F)}const Mt=Be("#ba8e6b",.85),gt=Be("#145395",.87),St=Be("#26323d",.89),Je=Be("#3a3029",.94),ze=_e("NPC atención de cafetería",-54.02,.3,Math.PI/2),y=_e("NPC estudiante del patio",-45.3,.1,0);a.userData.tickCafeR16=(C,Y)=>{var F,K,te;(te=(F=a.getObjectByName("Cafetería y caseta técnica"))==null?void 0:(K=F.userData).updateDoors)==null||te.call(K,C,Y);const k=C*.001;for(let le=0;le<at.length;le++)at[le].rotation.z=.022*Math.sin(k*1.15+le),at[le].rotation.x=.013*Math.cos(k*.92+le);ze.limbs[0].rotation.x=-.2-.18*Math.sin(k*2);const W=k*.42;y.g.position.z=u(.4+1.65*Math.sin(W)),y.g.rotation.y=Math.cos(W)>0?0:Math.PI;const Q=.45*Math.sin(k*7);y.limbs[0].rotation.x=Q,y.limbs[1].rotation.x=-Q,y.limbs[2].rotation.x=-Q,y.limbs[3].rotation.x=Q}}const At=E("Caseta con puertas grises y avisos",l(-28.7),0,u(16.2));M(At,4.3,2.8,3.1,0,1.4,0,g.white),M(At,4.5,.16,3.3,0,2.9,0,g.white);for(const b of[-.8,.8])M(At,.04,2.25,1.3,-2.17,1.16,b,g.stone),T(At,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,b,"#9b7625",-Math.PI/2);const q=E("ETI y patio de circulación R19");q.userData.photoReference="CAFETERIA-R13",q.userData.visualRevision="ETI-R19",q.userData.accessRevision="ETI-ACCESS-R19.3";{let V=function(Ee,Ze,Ke,ut,rt,Ft,Rt,Vt,xn=!1){const Jt=M(q,l(Ze),Ke,u(ut),l(rt),Ft,u(Rt),Vt,xn);return Jt.name=Ee,Jt},X=function(Ee,Ze,Ke,ut){const rt=new Ct;return rt.name=Ee,rt.position.set(l(Ze),0,u(Ke)),rt.userData.campusAction={kind:"info",title:Ee,body:ut,range:1.45,priority:-2},q.add(rt),rt},he=function(Ee,Ze,Ke,ut=q){const rt=new Fn(v,Ke,Ze.length);rt.name=Ee;for(let Ft=0;Ft<Ze.length;Ft++){const[Rt,Vt,xn,Jt,$t,jn]=Ze[Ft];B.position.set(l(Rt),Vt,u(xn)),B.scale.set(l(Jt),$t,u(jn)),B.rotation.set(0,0,0),B.updateMatrix(),rt.setMatrixAt(Ft,B.matrix)}return rt.instanceMatrix.needsUpdate=!0,rt.computeBoundingSphere(),rt.castShadow=rt.receiveShadow=!0,ut.add(rt),rt},xe=function(Ee,Ze){const Ke=new Ct;Ke.name=Ze,Ke.userData.photoReference="CAFETERIA-R13",Ne.add(Ke),M(Ke,l(5.5),2.65,u(2.7),0,Ee+1.325,0,b,Ee===0);for(const ut of[-1.37,1.37]){const rt=[];for(let Ft=0;Ft<28;Ft++)rt.push([-2.61+Ft*.193,Ee+1.33,ut,.055,2.39,.085]);he("Corrugado longitudinal de acero",rt,b,Ke)}for(const ut of[-2.77,2.77])for(const rt of[-1.31,1.31])M(Ke,l(.12),2.69,u(.13),l(ut),Ee+1.325,u(rt),R);for(const ut of[-1.37,1.37])for(const rt of[.09,2.55])M(Ke,l(5.6),.15,u(.12),0,Ee+rt,u(ut),R);for(const ut of[-.67,.67]){M(Ke,l(.06),2.35,u(1.23),l(2.78),Ee+1.33,u(ut),b);for(const rt of[.28,2.35])M(Ke,l(.1),.16,u(.21),l(2.83),Ee+rt,u(ut),R);for(const rt of[-.36,.36])M(Ke,l(.09),2.09,u(.045),l(2.85),Ee+1.32,u(ut+rt),g.steel);M(Ke,l(.12),.07,u(.28),l(2.91),Ee+1.14,u(ut),R)}for(const ut of[-2.55,2.55])for(const rt of[-1.15,1.15])M(Ke,l(.35),.15,u(.35),l(ut),Ee+.075,u(rt),R);return Ke},st=function(Ee,Ze,Ke,ut,rt,Ft,Rt,Vt,xn=!1){const Jt=M(at,l(Ze),Ke,u(ut),l(rt),Ft,u(Rt),Vt,xn);return Jt.name=Ee,Jt},St=function(Ee,Ze){const Ke=[];for(let ut=0;ut<=Ze+.001;ut+=.25)Ke.push([ut,1.2,0,.035,2.38,.035]);for(let ut=.15;ut<2.4;ut+=.27)Ke.push([Ze/2,ut,0,Ze,.028,.035]);he("Malla negra cuadriculada",Ke,R,Ee),M(Ee,l(Ze),.075,.065,l(Ze/2),2.43,0,R),M(Ee,l(Ze),.075,.065,l(Ze/2),.08,0,R)},te=function(Ee,Ze,Ke,ut,rt,Ft=0){const Rt=E(Ee,l(Ze),Ft,u(Ke));Rt.userData.photoReference="CAFETERIA-R13";const Vt=Be(ut,.65,.18),xn=new nn(.36,.36,.19,16);M(Rt,1.9,.28,rt,0,.62,0,R,!0),M(Rt,1.83,1.5,1.55,0,1.49,-rt/2+.79,Vt),M(Rt,1.56,.62,.035,0,1.79,-rt/2-.002,g.glass);for(const $t of[-1,1]){M(Rt,.035,.57,1.05,$t*.926,1.8,-rt/2+.78,g.glass);for(const jn of[-rt/2+.82,rt/2-.92]){const Yn=new Ye(xn,x);Yn.rotation.z=Math.PI/2,Yn.position.set($t*.94,.36,jn),Rt.add(Yn);const Xi=new Ye(new nn(.17,.17,.205,12),b);Xi.rotation.z=Math.PI/2,Xi.position.copy(Yn.position),Rt.add(Xi)}M(Rt,.31,.18,.05,$t*.66,.69,rt/2+.02,$)}const Jt=rt-1.64;M(Rt,1.9,.15,Jt,0,.91,.76,Vt);for(const $t of[-1,1])for(let jn=0;jn<5;jn++)M(Rt,.045,.055,Jt,$t*.92,1.2+jn*.32,.76,Vt);for(const $t of[-1,1])for(const jn of[-.7,.75,rt/2-.1])M(Rt,.065,1.72,.065,$t*.93,1.75,jn,b);for(let $t=0;$t<6;$t++)M(Rt,1.88,.06,.065,0,1.12+$t*.29,rt/2-.055,Vt);for(const $t of[-.93,0,.93])M(Rt,.065,1.74,.07,$t,1.74,rt/2-.07,b);return M(Rt,1.98,.12,.14,0,.48,rt/2+.09,R),Rt};const b=Be("#737d80",.84,.34),R=Be("#292f34",.82,.25),z=Be("#d9d9d3",.94),j=Be("#16447b",.9),G=Be("#898276",.96),$=Be("#a32d38",.83),x=Be("#292b2c",.96),_=Be("#a98054",.96),D=Be("#3f6136",.95),J=Be("#d2aa4d",.92);for(const Ee of[z,G,j])Ee.userData.senatiSurface="concrete";b.userData.senatiSurface="metal";const B=new Zt,Ne=E("Contenedor gris de apoyo",l(-49),0,u(-15));Ne.userData.photoReference="CAFETERIA-R13",xe(0,"Contenedor inferior R19"),xe(2.65,"Contenedor superior R19");const at=E("Escuela de Tecnologías de la Información",l(-46.3),0,u(-23.5));at.userData.photoReference="CAFETERIA-R13",at.userData.visualRevision="ETI-R19",L("Planta baja ETI y acceso",-46.3,-23.5,5.7,9.5,0,"road"),L("Galería peatonal y estacionamiento ETI",-43.25,-23.85,2.5,8.6,0,"road"),st("Muro frontal ETI soporte del banner",5.65,6.18,.25,0,3.09,4.62,j,!0),st("Muro posterior ETI",5.65,6.18,.24,0,3.09,-4.62,z,!0),st("Muro izquierdo ETI",.25,6.18,9.05,-2.72,3.09,0,z,!0),st("Losa entre niveles ETI",5.67,.23,9.32,0,3.1,0,z),st("Fachada superior blanca ETI",.2,2.84,9.25,2.73,4.63,0,z);for(const[Ee,Ze]of[[-3.25,2.65],[1.95,5.05]])st("Muro retranqueado planta inferior",.2,2.88,Ze,1.95,1.44,Ee,G,!0);for(const Ee of[-4.42,0,4.39])st("Pilar inferior ETI",.25,3,.25,2.65,1.5,Ee,z,!0);st("Dintel acceso ETI",.3,.4,1.48,1.95,2.68,-1.25,j);const Et=new Wn({color:"#526c76",roughness:.27,transparent:!0,opacity:.75,depthWrite:!1});for(let Ee=0;Ee<7;Ee++){const Ze=-3.75+Ee*1.25;st("Marco ventana superior ETI "+(Ee+1),.065,1.55,1.12,2.86,4.73,Ze,R),st("Vidrio ventana superior ETI",.035,1.4,.96,2.905,4.73,Ze,Et),st("Montante ventana ETI",.06,1.42,.05,2.94,4.73,Ze,R)}st("Jardinera longitudinal ETI",.57,.4,8.85,2.96,3.61,0,z),st("Tierra de jardinera ETI",.43,.045,8.7,2.99,3.83,0,_);const Tt=new Fn(p,D,60);Tt.name="Vegetación jardinera segundo nivel";for(let Ee=0;Ee<60;Ee++)B.position.set(l(2.98)+(Ee%2-.5)*.13,3.95+Ee%3*.05,u(-4.22+Ee*.143)),B.scale.set(.17,.22,.15),B.rotation.set(Ee*.27,Ee*.41,0),B.updateMatrix(),Tt.setMatrixAt(Ee,B.matrix);Tt.instanceMatrix.needsUpdate=!0,Tt.computeBoundingSphere(),at.add(Tt);const Dt=st("Cubierta metálica inclinada ETI",6.12,.17,9.78,0,6.29,0,j);Dt.rotation.z=-.065;const Bt=st("Alero sobresaliente ETI",6.16,.16,.35,0,6.29,4.84,R);Bt.rotation.z=-.065;const _t=document.createElement("canvas");_t.width=1024,_t.height=1280;const ie=_t.getContext("2d");ie.fillStyle="#071c3b",ie.fillRect(0,0,1024,1280),ie.fillStyle="#092a56",ie.fillRect(0,0,1024,800);for(let Ee=0;Ee<9;Ee++){const Ze=32+Ee*113;ie.fillStyle=Ee%2?"#123d6c":"#0a2449",ie.fillRect(Ze,45,86,650);for(let Ke=0;Ke<19;Ke++)ie.fillStyle=(Ke+Ee)%4===0?"#45b8ed":"#1a5589",ie.fillRect(Ze+8,70+Ke*30,65,4),ie.fillStyle="#7ed0f4",ie.fillRect(Ze+13,75+Ke*30,5,5)}ie.fillStyle="#e5edf5",ie.textAlign="left",ie.font="bold 58px Arial",ie.fillText("ETI",735,90,230),ie.font="bold 44px Arial",ie.fillText("SENATI",735,145,255),ie.beginPath();for(let Ee=0;Ee<6;Ee++){const Ze=Ee*Math.PI/3,Ke=678+38*Math.cos(Ze),ut=91+38*Math.sin(Ze);Ee?ie.lineTo(Ke,ut):ie.moveTo(Ke,ut)}ie.closePath(),ie.fill(),ie.strokeStyle="#12355c",ie.lineWidth=8,ie.beginPath(),ie.moveTo(695,76),ie.lineTo(667,76),ie.lineTo(660,90),ie.lineTo(695,96),ie.lineTo(688,108),ie.lineTo(662,108),ie.stroke(),ie.fillStyle="#06152b",ie.fillRect(0,520,1024,285),ie.fillStyle="#f2f4f4",ie.font="bold 62px Arial";for(const[Ee,Ze]of["ESCUELA DE","TECNOLOGÍAS DE","LA INFORMACIÓN"].entries())ie.fillText(Ze,50,598+Ee*72,930);ie.fillStyle="#07529a",ie.fillRect(0,805,1024,305),ie.fillStyle="#93b9d8";for(let Ee=0;Ee<10;Ee++)for(let Ze=0;Ze<2;Ze++)ie.fillRect(54+Ze*492,844+Ee*22,250+Ee*71%150,3);ie.fillStyle="#e7e9e6",ie.fillRect(0,1110,1024,170),ie.fillStyle="#8d9ca9";for(let Ee=0;Ee<5;Ee++)ie.fillRect(70+Ee*192,1180,85,8);const qe=new Mn(_t);qe.colorSpace=Xt;const Ce=new Ye(new rn(l(5.4),5.94),new dn({map:qe}));Ce.name="Banner institucional ETI R19",Ce.position.set(0,3.1,u(4.76)),at.add(Ce),X("Información Escuela de Tecnologías de la Información",-43,-19.1,"Escuela de Tecnologías de la Información (ETI) · SENATI. Consulta la oferta académica vigente en los canales oficiales. El banner reproduce únicamente el texto identificable en la referencia."),X("Acceso planta baja ETI",-43,-24.75,"Acceso al espacio de recepción recreado. Las aulas superiores no se modelan sin fotografías adicionales.");const je={x:-39,z:-25,w:5.5,run:4,low:-1.15,high:0},$e=E("Rampa continua de acceso industrial R19.3",l(je.x),0,u(je.z));$e.userData.photoReference="CAFETERIA-R13",$e.userData.accessRevision="ETI-ACCESS-R19.3",$e.rotation.y=Math.PI;const Oe=l(je.w),Mt=u(je.run),gt=new Ye(Ns(Oe,Mt,je.low,je.high,-1.3,-1.3),G);gt.name="Pavimento transitable de acceso ETI",gt.receiveShadow=!0,$e.add(gt),d.push({ramp:!0,x:l(je.x),z:u(je.z),rot:Math.PI,w:Oe,run:Mt,low:je.low,high:je.high});for(const Ee of[-1,1]){const Ze=Ee*(Oe/2+.07),Ke=new Ye(Ns(.14,Mt,je.low+.16,je.high+.16,-1.3,-1.3),G);Ke.name="Bordillo lateral rampa ETI",Ke.position.x=Ze,Ke.receiveShadow=!0,$e.add(Ke),A($e,[Ze,je.low,Mt/2],[Ze,je.high,-Mt/2]);const ut=l(je.x)-Ze;f.push({x0:ut-.075,x1:ut+.075,z0:u(-27),z1:u(-23)})}const Je=E("Reja junto a los contenedores",l(-43.55),0,u(-20.5));Je.userData.photoReference="CAFETERIA-R13",St(Je,1.35),M(Je,l(1.35),.1,u(.1),l(.675),.08,0,R,!0);for(const Ee of[-42.05,-35.95])V("Columna de portón central",.16,2.65,.16,Ee,1.325,-20.5,R,!0);const _e=E("Portón abierto de paso al taller",l(-42.05),0,u(-20.5)),ze=E("Portón abierto de paso al taller",l(-35.95),0,u(-20.5));for(const Ee of[_e,ze])Ee.userData.photoReference="CAFETERIA-R13",St(Ee,2.85);_e.rotation.y=Math.PI/2,ze.rotation.y=Math.PI/2;for(const Ee of[-42.05,-35.95])f.push({x0:l(Ee)-.05,x1:l(Ee)+.05,z0:u(-23.35),z1:u(-20.5)});X("Portón de acceso industrial",-41,-19.4,"Portón mantenido abierto para el recorrido. Circula por la zona central y respeta la señalización. En el campus real, el acceso a talleres depende del personal autorizado.");const y=E("Zona de seguridad ETI R19",l(-43),.023,u(-17));y.userData.photoReference="CAFETERIA-R13";const C=new Ye(new ks(Math.min(l(1.13),u(1.13)),48),Be("#679b89",.94));C.rotation.x=-Math.PI/2,y.add(C);const Y=Math.min(l(1.13),u(1.13)),k=new Ye(new Lr(Y-.08,Y+.025,48),J);k.rotation.x=-Math.PI/2,k.position.y=.003,y.add(k);const W=document.createElement("canvas");W.width=512,W.height=256;const Q=W.getContext("2d");Q.clearRect(0,0,512,256),Q.font="bold 80px Arial",Q.textAlign="center",Q.textBaseline="middle",Q.fillStyle="#f4f2e8",Q.fillText("ZONA",256,79,480),Q.fillText("SEGURA",256,176,480);const F=new Mn(W);F.colorSpace=Xt;const K=new Ye(new rn(Y*1.65,Y*.85),new dn({map:F,transparent:!0,alphaTest:.1,depthWrite:!1}));K.rotation.x=-Math.PI/2,K.rotation.z=Math.PI,K.position.y=.007,y.add(K),te("Camión blanco de carga con rejillas",-34.1,-18.1,"#d4d3cb",5.5),te("Vehículo azul detrás del portón",-43,-26.65,"#315674",2.65);const le=E("Carretilla de carga R19",l(-32.4),0,u(-18.2));le.userData.photoReference="CAFETERIA-R13",M(le,.82,.095,1.15,0,.19,0,R,!0);for(const Ee of[-1,1])for(const Ze of[-.43,.43]){const Ke=new Ye(new nn(.11,.11,.08,10),x);Ke.rotation.z=Math.PI/2,Ke.position.set(Ee*.35,.11,Ze),le.add(Ke)}S(le,[.34,.24,.5],[.34,1.05,.5],.032,b),S(le,[-.34,.24,.5],[-.34,1.05,.5],.032,b),S(le,[-.34,1.05,.5],[.34,1.05,.5],.032,b);for(let Ee=0;Ee<3;Ee++)for(let Ze=0;Ze<2;Ze++)M(le,.35,.32,.52,(Ze-.5)*.37,.4+Ee*.32,-.04,_),M(le,.045,.012,.52,(Ze-.5)*.37,.565+Ee*.32,-.04,G);X("Zona de carga y descarga",-35.65,-16.3,"Zona de carga recreada. Mantén libre el carril central y evita el área de maniobra. Vehículos estacionados de ambientación, no conducibles."),L("Vereda de carga ETI R19",-31.8,-18.65,1.65,7.15,.12,"brick");for(const Ee of[-15.45,-21.6])V("Bordillo amarillo vereda ETI",.12,.12,1.2,-32.67,.06,Ee,J);const Te=[];for(let Ee=0;Ee<18;Ee++)Te.push([-32.65,.017,-14.4+Ee*.08,.38,.02,.035]);he("Rejilla de drenaje ETI",Te,R);const we=a.children.find(Ee=>Ee.name==="Árbol de tronco blanqueado"&&Math.abs(Ee.position.x-l(-30))<.2&&Math.abs(Ee.position.z-u(-13))<.2);if(we){const Ee=new Ct;Ee.name="Copa irregular ETI",Ee.userData.photoReference="CAFETERIA-R13",we.add(Ee);const Ze=new Fn(p,D,85);for(let Ke=0;Ke<85;Ke++){const ut=Ke*2.399963,rt=1.6*Math.sqrt((Ke+.5)/85);B.position.set(Math.cos(ut)*rt,4+Math.sin(Ke*2.1)*.72,Math.sin(ut)*rt),B.scale.set(.31+Ke%4*.055,.29,.36),B.rotation.set(Ke*.18,ut,0),B.updateMatrix(),Ze.setMatrixAt(Ke,B.matrix)}Ze.instanceMatrix.needsUpdate=!0,Ze.computeBoundingSphere(),Ze.castShadow=!0,Ee.add(Ze),we.userData.etiCrown=Ee}const He=se(-30,-14.8,.02,!0,!1,7.2);He.name="Palmera alta junto a ETI R19",He.userData.photoReference="CAFETERIA-R13";const tt=E("Farola doble patio ETI",l(-36),0,u(-22));tt.userData.photoReference="CAFETERIA-R13",S(tt,[0,0,0],[0,5.7,0],.055,b);for(const Ee of[-1,1])S(tt,[0,5.3,0],[Ee*.95,5.85,0],.038,b),M(tt,.3,.085,.16,Ee*.95,5.85,0,z);for(let Ee=0;Ee<3;Ee++)S(q,[l(-50),5.8+Ee*.45,u(-24.5)],[l(-28),5.6+Ee*.45,u(-24.5)],.009,R);const xt=E("NPC mantenimiento ETI R19",l(-35.35),0,u(-15.65));xt.userData.photoReference="CAFETERIA-R13";const yt=Be("#e56d22",.89),ct=Be("#aa795b",.9),it=Be("#e9d99a",.85);M(xt,.39,.52,.24,0,1.08,0,yt),M(xt,.41,.075,.25,0,1.04,0,it);for(const Ee of[-.11,.11])M(xt,.065,.49,.252,Ee,1.08,0,it);const wt=new Ye(new fi(.16,12,8),ct);wt.position.y=1.49,xt.add(wt);const dt=[];for(const Ee of[-1,1]){const Ze=new Ct;Ze.userData.photoReference="CAFETERIA-R13",Ze.position.set(Ee*.105,.83,0),xt.add(Ze),M(Ze,.17,.7,.18,0,-.35,0,R),M(Ze,.18,.11,.25,0,-.75,.04,x),dt.push(Ze),M(xt,.13,.44,.14,Ee*.27,1.08,0,ct)}const bt=a.userData.tickCafeR16;a.userData.tickCafeR16=(Ee,Ze)=>{bt==null||bt(Ee,Ze);const Ke=Ee*.001;xt.position.z=u(-15.1+.65*Math.sin(Ke*.7)),xt.rotation.y=Math.cos(Ke*.7)>0?0:Math.PI,dt[0].rotation.x=.28*Math.sin(Ke*6),dt[1].rotation.x=-dt[0].rotation.x,we!=null&&we.userData.etiCrown&&(we.userData.etiCrown.rotation.z=.012*Math.sin(Ke*1.1))}}const Ae=E("Taller longitudinal de vidrio y portones azules",0,-1.15,u(-37));M(Ae,l(83),.9,u(11),0,.45,0,g.white,!0),M(Ae,l(83),4.9,u(10.5),0,3.35,0,g.glass),M(Ae,l(85),.45,u(12),0,6,0,g.stone);for(let b=-40;b<=40;b+=4)M(Ae,.1,5.2,.13,l(b),3.1,u(5.3),g.black);for(const b of[-31,-20,12,27]){M(Ae,6,4.7,.14,l(b),3,u(5.35),g.blue);for(let R=.9;R<5.3;R+=.14)M(Ae,5.94,.019,.04,l(b),R,u(5.44),g.black);T(Ae,"TALLER",2.6,.45,l(b),5.6,u(5.45))}for(const b of[-32,-5,31])Ue(b,-26.2,"#e5e7df",Math.PI/2,!0),ae(b-3,-23.4),ae(b+3,-23.4);ye("Vallado móvil naranja",-35.5,-26,1.8,Math.PI/2);{const b=a.getObjectByName("Vallado móvil naranja");b.position.y=-1.15,f.push({x0:l(-35.5)-.07,x1:l(-35.5)+.07,z0:u(-26)-.9,z1:u(-26)+.9})}for(const b of[-35.25,-34.85,-34.45,-34.05])ae(b,-27.85);ce(-9,34.2,40,3.4,-1);for(const b of[-26,-19,-12,-5,2,9])se(b,34.2,-1,b===-26||b===-12||b===2,b===-5),ue(b+3.2,34.2,-.95);const ge=E("Gabinete rojo e hidrante",l(17),-1.15,u(-28.1));M(ge,.7,1.45,.28,0,1,0,g.red,!0),T(ge,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const b of[-.26,.26])M(ge,.05,.35,.06,b,.18,0,g.red);S(a,[l(24),0,u(-18.8)],[l(24),3,u(-18.8)],.075,g.red),S(a,[l(24),.4,u(-18.8)],[l(25),.4,u(-18.8)],.075,g.red);for(const b of[-28.1]){M(a,l(82),.02,.2,0,-1.132,u(b),g.black);for(let R=-40;R<=40;R+=1)M(a,.05,.025,.23,l(R),-1.12,u(b),g.steel)}for(const b of[-25,-8,10,26,40])for(const R of[-25.3,26.4])M(a,.75,.012,.75,l(b),-1.132,u(R),g.stone);for(let b=0;b<10;b++){const R=-27+b*5.8;M(a,7,.012,.08,l(49),-1.135,u(R),g.white),Ue(49,R+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][b%4],-Math.PI/2,!1,b===4)}for(let b=0;b<7;b++)M(a,5,.012,.45,l(39),-1.13,u(-17+b*.8),g.white);for(let b=0;b<12;b++){const R=M(a,4,.012,.08,l(38),-1.13,u(3+b*1.2),g.yellow);R.rotation.y=-.6}for(const b of[-8,10]){const R=E("Zona de seguridad del estacionamiento",l(42),-1.13,u(b)),z=new Ye(new ks(3.3,48),Be("#83b3a2"));z.rotation.x=-Math.PI/2,R.add(z);const j=T(R,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");j.rotation.x=-Math.PI/2}const ve=o?Ex(o,{sx:h,sz:c,root:a,M:g,surface:L,box:M,rail:A,stairs:H,ramp:ne,tree:se,planter:ce,bench:me,collisions:f}):null;if(!o){H("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),H("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),ne("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),ne("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),L("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),L("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),L("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),ce(36,-15.5,4,6,0),se(36,-17,0,!0),se(36,-14,0,!1,!0);for(const R of[-8,-3])me(35.4,R,Math.PI/2);const b=E("Monolito rojizo con pedestal azul",l(36),0,u(-1));M(b,.9,.45,.9,0,.22,0,g.blue,!0),M(b,.65,2.05,.65,0,1.47,0,Be("#bc7259"));for(let R=0;R<4;R++){const z=new Ye(new Ur(.17,.025,5,12),g.trunk);z.position.set(0,.82+R*.43,.333),b.add(z)}}const be=E("Toldo azul del jardín exterior",l(37),-1.15,u(39));M(be,15,.12,6,0,3,0,Be("#478e9f"));for(const b of[-7,0,7])for(const R of[-2.8,2.8])S(be,[b,0,R],[b,3,R],.055,g.black),M(be,.4,.25,.4,b,.12,R,g.yellow);for(const b of[16,24,33])se(b,34,-1,!1);for(const b of[17,23,30])ue(b,34,-.95);const Re=E("Mantenimiento de jardines · bolsas y carretilla");for(let b=0;b<13;b++){const R=new Ye(p,g.bag);R.scale.set(.35+b%3*.05,.32,.3),R.position.set(l(15+b*1.38),-.65,u(32.4+b%2*2.7)),Re.add(R);const z=new Ye(new ss(.1,.15,5),g.bag);z.position.copy(R.position).add(new Z(0,.35,0)),Re.add(z)}const Fe=E("Carretilla de jardinería",l(17),-1.05,u(29));M(Fe,1.3,.15,.85,0,.35,0,g.trunk);for(const b of[-.5,.5]){S(Fe,[b,.1,0],[b,1,-.7],.028,g.black);const R=new Ye(new nn(.16,.16,.08,10),g.black);R.rotation.z=Math.PI/2,R.position.set(b,.16,.3),Fe.add(R)}for(let b=0;b<3;b++)M(Fe,.25,.4,.25,-.4+b*.38,.64,0,[g.red,g.yellow,g.green][b]);for(const b of[-15,-3,9,21,31])Le(b/h,36/c);for(const b of[-25,-7,15,31])Le(b,-28);Le(42,-20,!0),Le(-44,22,!0);for(const b of[-14,12]){const R=E("Papelera exterior",l(-32),0,u(b));M(R,.48,.82,.48,0,.41,0,g.black)}const We=E("Señal de salida y punto de reunión",l(37),-1.15,u(-25));S(We,[0,0,0],[0,3,0],.045),T(We,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const mt=E("Pabellón colindante blanco y rojo",0,-1.15,u(-53));mt.userData.photoReference="CAFETERIA-R13";{const b=Be("#d2d3d1",.87,.16),R=Be("#51595c",.9),z=Be("#a63039",.87),j=Be("#303b42",.9);b.userData.senatiSurface="metal",M(mt,l(100),8.6,u(5),0,4.3,0,b),M(mt,l(100.2),.55,u(5.2),0,8.52,0,R);const G=new Fn(v,R,29),$=new Zt;for(let x=0;x<29;x++)$.position.set(0,.4+x*.28,u(2.525)),$.scale.set(l(100),.025,.04),$.updateMatrix(),G.setMatrixAt(x,$.matrix);G.instanceMatrix.needsUpdate=!0,mt.add(G);for(let x=0;x<24;x++){const _=-46+x*4,D=3.8+x*7%5*.82;M(mt,l(2.8),.92,.045,l(_),D,u(2.57),x%4===3?R:z)}for(let x=-46;x<49;x+=8)M(mt,l(4.4),2.75,.055,l(x),1.5,u(2.58),j),M(mt,l(4.65),.15,.12,l(x),2.94,u(2.64),R)}const vt=E("Pabellón colindante del inicio",0,-1.15,u(46));M(vt,48,6,8,-6,3,0,g.white);for(let b=0;b<11;b++)M(vt,2.8,1.4,.06,-27+b*4,4.2,-4.04,g.glass);{const b=a.userData.tickCafeR16;a.userData.tickCafeR16=(R,z)=>{var j,G;b==null||b(R,z),(G=(j=ke.userData).animate)==null||G.call(j,R)}}const I={left:l(-56),right:l(65),back:u(-44),front:u(43)},w=[{n:1,x:l(pe),z:u(29),time:"00:00"},{n:2,x:l(pe),z:u(21),time:"00:24"},{n:3,x:l(-39),z:u(8),time:"00:51"},{n:4,x:l(-39),z:u(-8),time:"01:12"},{n:5,x:l(0),z:u(-25),time:"02:03"},{n:6,x:l(42),z:u(-21),time:"03:18"},{n:7,x:l(33),z:u(29),time:"04:54"}];function re(b,R,z){const j=R-b.x,G=z-b.z;return{x:Math.cos(b.rot)*j-Math.sin(b.rot)*G,z:Math.sin(b.rot)*j+Math.cos(b.rot)*G}}function U(b,R){for(const j of d.filter(G=>G.ramp||G.stairs)){const G=re(j,b,R);if(Math.abs(G.x)<=j.w/2+.025&&Math.abs(G.z)<=j.run/2+.025){const $=bx((j.run/2-G.z)/j.run,0,1);return j.low+(j.high-j.low)*(j.stepCount?Math.max(0,Math.min(j.stepCount,Math.ceil($*j.stepCount-1e-8)))/j.stepCount:$)}}let z=-1.15;for(const j of d)j.ramp||j.stairs||b>=j.x0&&b<=j.x1&&R>=j.z0&&R<=j.z1&&(z=Math.max(z,j.y));return z}function oe(b,R,z=.18){const{x:j,z:G}=R;return j<I.left+z||j>I.right-z||G<I.back+z||G>I.front-z||f.some($=>j>$.x0-z&&j<$.x1+z&&G>$.z0-z&&G<$.z1+z)?!1:Math.abs(U(j,G)-U(b.x,b.z))<=.3}const ee=new Map;a.updateWorldMatrix(!0,!0);const Pe=a.matrixWorld.clone().invert();a.traverse(b=>{var z;if(!b.isMesh||!b.geometry.parameters||b.material.map||Array.isArray(b.material)||((z=b.parent)==null?void 0:z.userData.photoReference)==="CAFETERIA-R13")return;const R=JSON.stringify(b.geometry.parameters)+"/"+b.geometry.type+"/"+b.material.uuid;ee.has(R)||ee.set(R,[]),ee.get(R).push(b)});for(const b of ee.values()){if(b.length<3)continue;const R=b[0],z=new Fn(R.geometry,R.material,b.length);z.name="Mobiliario exterior repetido",z.castShadow=b.some(j=>j.castShadow),z.receiveShadow=!0,b.forEach((j,G)=>{z.setMatrixAt(G,Pe.clone().multiply(j.matrixWorld)),j.removeFromParent()}),z.instanceMatrix.needsUpdate=!0,a.add(z)}return{root:a,bounds:I,route:w,collisions:f,heightAt:U,canWalk:oe,inventory:m,rearAtrium:ve}}const Ci=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1,reflections:!1,particles:0,post:!1,ao:!1,bloom:!1,msaa:0}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:2048,enabled:!0,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:23e5,bump:!0,reflections:!0,particles:100,post:!1,ao:!1,bloom:!1,msaa:2}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:3072,enabled:!0,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:36e5,bump:!0,reflections:!0,particles:180,post:!0,ao:!0,bloom:!1,msaa:2}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0,reflections:!0,particles:320,post:!0,ao:!0,bloom:!0,msaa:4})});function Qc(i,e="alto"){return Object.hasOwn(Ci,i)?i:Object.hasOwn(Ci,e)?e:"alto"}function wx(i,e,t,n,s=1){return Math.max(.55,Math.min(e,i.dpr,Math.sqrt(i.pixels/Math.max(1,t*n)))*Math.max(.65,Math.min(1,s)))}function Ax(i,e){return e<48?Math.max(.65,i-.1):e<54?Math.max(.65,i-.05):e>=59?Math.min(1,i+.025):i}const za=Object.freeze({day:{sky:13889023,ground:11314074,hemi:1.48,sun:2.28,fill:.36,sunColor:16774630,environment:1.18},sunset:{sky:15841680,ground:9269353,hemi:1.15,sun:1.68,fill:.4,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1582915,ground:5464445,hemi:.75,sun:.24,fill:.42,sunColor:10863862,environment:.32}}),Rx=Object.freeze(["shadows","reflections","particles","post","ao","bloom"]);function eu(i={}){const e={};for(const t of Rx)typeof(i==null?void 0:i[t])=="boolean"&&(e[t]=i[t]);return typeof(i==null?void 0:i.resolution)=="number"&&Number.isFinite(i.resolution)&&(e.resolution=Math.max(.65,Math.min(1,i.resolution))),typeof(i==null?void 0:i.cycle)=="number"&&Number.isFinite(i.cycle)&&(e.cycle=Math.max(60,Math.min(1800,i.cycle))),e}function Vr(i,e={}){const t=Ci[Qc(i)],n=eu(e);return{shadows:n.shadows??t.enabled,reflections:n.reflections??t.reflections,particles:n.particles===!1?0:n.particles===!0?Math.max(100,t.particles):t.particles,post:n.post??t.post,ao:n.ao??t.ao,bloom:n.bloom??t.bloom,resolution:n.resolution??1,cycle:n.cycle??360}}function Cx(i={}){return{exposure:Math.max(.65,Math.min(1.65,Number.isFinite(i.exposure)?i.exposure:1)),fov:Math.max(32,Math.min(85,Number.isFinite(i.fov)?i.fov:55)),hideParticles:i.hideParticles===!0}}const Mh=360;function Px(i,e=Mh){e=Math.max(60,Number(e)||Mh);const t=(i%e+e)%e/e*4,n=Math.floor(t),s=t-n,r=["day","sunset","night","sunset"];return{from:r[n],to:r[(n+1)%4],mix:s*s*(3-2*s)}}const Sh={rain:["#60788d","#adbfce","#c0cbd3"],day:["#4b9cec","#d3edff","#f4f9ff"],sunset:["#7967ab","#f3bb83","#ffe0b3"],night:["#111c43","#263f66","#667c9b"]};function hc(i){return{...za[i]||za.day,hemiColor:i==="night"?11192056:11917055,palette:Sh[i]||Sh.day,night:i==="night"?1:0,cloudAmount:i==="rain"?.96:i==="night"?.27:.69}}function Xf(i,e,t){const n=(o,a)=>o+(a-o)*t,s=(o,a)=>new pt(o).lerp(new pt(a),t),r={};for(const o of["hemi","sun","fill","environment","night","cloudAmount"])r[o]=n(i[o],e[o]);for(const o of["sky","ground","hemiColor","sunColor"])r[o]=s(i[o],e[o]);return r.palette=i.palette.map((o,a)=>s(o,e.palette[a])),r}function Fa(i,e,t){var h,c;const{scene:n,hemi:s,sun:r,fill:o}=i;e.currentClimate=t,(h=n.background)!=null&&h.isColor?n.background.set(t.sky):n.background=new pt(t.sky),(c=n.fog)==null||c.color.copy(n.background);const a=e.preview?0:e.interiorBlend||0;if(s&&(s.intensity=t.hemi+(Math.max(.95,t.hemi)-t.hemi)*a,s.groundColor.set(t.ground),s.color.set(t.hemiColor)),r&&(r.color.set(t.sunColor),r.intensity=t.sun),o&&(o.intensity=t.fill+.16*a),n.environmentIntensity=e.environmentBase*t.environment,e.sky){e.sky.visible=!e.preview;const l=e.sky.material.uniforms;for(const[u,f]of["zenith","horizon","cloud"].entries())l[f].value.set(t.palette[u]);l.night.value=t.night,l.cloudAmount.value=t.cloudAmount}}function Dx(i,e,t){var o;const{from:n,to:s,mix:r}=Px(t,(o=e.features)==null?void 0:o.cycle);Fa(i,e,Xf(hc(n),hc(s),r))}function Ix(i=320){const e=new kt,t=new Float32Array(i*6),n=[];let s=71;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296);for(let h=0;h<i;h++)n.push([(r()-.5)*24,r()*12,(r()-.5)*24,7+r()*4]);e.setAttribute("position",new gn(t,3).setUsage(sf)),e.setDrawRange(0,i*2);const o=new Or({color:12049407,transparent:!0,opacity:.28,depthWrite:!1}),a=new Qa(e,o);return a.name="Lluvia visual de sesión",a.frustumCulled=!1,a.visible=!1,a.userData.visualOnly=!0,{mesh:a,update(h,c,l=i){a.position.set(c.x,c.y-3,c.z);const u=Math.min(i,l);e.setDrawRange(0,u*2);for(let f=0;f<u;f++){const d=n[f];d[1]-=d[3]*Math.min(.05,Math.max(0,h)),d[1]<0&&(d[1]+=12);const m=f*6;t.set([d[0],d[1],d[2],d[0]+.055,d[1]+.36,d[2]+.035],m)}e.attributes.position.needsUpdate=!0},dispose(){a.removeFromParent(),e.dispose(),o.dispose()}}}function Lx(i=64){const e=new kt,t=new Float32Array(i*3);for(let r=0;r<i;r++){const o=r*2.399963,a=4+r%17*.78;t.set([Math.cos(o)*a,r%11*.6,Math.sin(o)*a],r*3)}e.setAttribute("position",new gn(t,3));const n=new Oc({color:16769968,size:.045,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0}),s=new _f(e,n);return s.name="Partículas ambientales · solo visual",s.userData.visualOnly=!0,s.frustumCulled=!1,s.visible=!1,{mesh:s,update(r,o,a){s.position.set(o.x,o.y-3+Math.sin(r*4e-4)*.4,o.z),s.rotation.y=r*35e-6,e.setDrawRange(0,Math.min(i,a))}}}function Ux(){const i=new tn({uniforms:{zenith:{value:new pt("#4b9cec")},horizon:{value:new pt("#d3edff")},cloud:{value:new pt("#f4f9ff")},time:{value:0},night:{value:0},cloudAmount:{value:.7}},vertexShader:`varying vec3 vDirection;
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
   }`,side:pn,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),e=new Ye(new ai(1,1,1),i);return e.name="Cielo atmosférico · solo visual",e.scale.setScalar(450),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.visualRevision="R6.1-CAMPUS",e}function Nx(i,e){const t=Math.max(6,Math.min(180,Number(e)||56));return i?{left:-t,right:t,top:t,bottom:-t,near:.2,far:35}:{left:-t,right:t,top:t*.83,bottom:-t*.83,near:1,far:t*3.6}}class zx extends pf{constructor(){super();const e=new ai;e.deleteAttribute("uv");const t=new en({side:pn}),n=new en,s=new Zc(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Ye(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Fn(e,n,6),a=new Zt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const h=new Ye(e,zs(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const c=new Ye(e,zs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const l=new Ye(e,zs(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);const u=new Ye(e,zs(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const f=new Ye(e,zs(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new Ye(e,zs(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function zs(i){return new Df({color:0,emissive:16777215,emissiveIntensity:i})}const Vo=new Z(Math.cos(48*Math.PI/180)*Math.sin(46*Math.PI/180),Math.sin(48*Math.PI/180),Math.cos(48*Math.PI/180)*Math.cos(46*Math.PI/180)).normalize();let yi=null;function Fx(){if(yi)return yi;const i=512,e=256,t=new Float32Array(i*e*4);for(let n=0;n<e;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,o=(n+.5)/e,a=Math.PI*o,h=(r-.5)*2*Math.PI,c=Math.cos(a),l=Math.sin(a)*Math.cos(h),u=Math.sin(a)*Math.sin(h),f=Math.exp(-Math.abs(c)*5),d=Math.max(0,l*Vo.x+c*Vo.y+u*Vo.z),m=24*Math.pow(d,1800)+1.7*Math.pow(d,48),g=(n*i+s)*4,v=c>0;t.set([(v?.32+.42*f:.19)+m,(v?.57+.26*f:.17)+m*.89,(v?.98+.04*f:.14)+m*.73,1],g)}return yi=new Zs(t,i,e,Cn,Gn),yi.mapping=yr,yi.colorSpace=Hi,yi.minFilter=yi.magFilter=Bn,yi.needsUpdate=!0,yi}function Ox(i,e=!1){const t=new Na(i);let n;try{return e?(n=new zx,t.fromScene(n,.05)):t.fromEquirectangular(Fx())}finally{n==null||n.dispose(),t.dispose()}}function qf(i,e,t,n=!1){var s;if(!e.sky){const r=Ux();i.add(r),e.sky=r}e.sky.visible=!n,n||(i.fog||(i.fog=new $a(13623541,.0028)),i.fog.isFogExp2&&(i.fog.density=t==="rain"?.005:t==="night"?.0032:.0016),i.fog.color.copy((s=i.background)!=null&&s.isColor?i.background:new pt(13889023)))}function Bx(i,e,t){if(!i)return;e?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(Vo).multiplyScalar(Math.max(65,t*1.65)),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,Nx(e,t)),n.updateProjectionMatrix(),i.shadow.bias=-3e-4,i.shadow.normalBias=.028,i.shadow.radius=2.5,i.shadow.needsUpdate=!0}const as={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ps{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Vx=new il(-1,1,1,-1,0,1);class kx extends kt{constructor(){super(),this.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Pt([0,2,0,0,2,0],2))}}const Hx=new kx;class rl{constructor(e){this._mesh=new Ye(Hx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Vx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Gx extends ps{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof tn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ni.clone(e.uniforms),this.material=new tn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new rl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class yh extends ps{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Wx extends ps{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Xx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ve);this._width=n.width,this._height=n.height,t=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Vn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gx(as),this.copyPass.material.blending=fn,this.clock=new zf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}yh!==void 0&&(o instanceof yh?n=!0:o instanceof Wx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class qx extends ps{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pt}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const Po={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ve},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new zt},cameraProjectionMatrixInverse:{value:new zt},cameraWorldMatrix:{value:new zt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new Z(-1,-1,-1)},sceneBoxMax:{value:new Z(1,1,1)}},vertexShader:`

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
		}`},Do={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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
		}`};function jx(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=Yx(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=t[o],h=2*Math.PI*a/n,c=new Z(Math.cos(h),Math.sin(h),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new Zs(s,e,e);return r.wrapS=Pn,r.wrapT=Pn,r.needsUpdate=!0,r}function Yx(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}const Io={defines:{SAMPLES:16,SAMPLE_VECTORS:jf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ve},cameraProjectionMatrixInverse:{value:new zt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function jf(i,e,t){const n=Zx(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function Zx(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new Z(Math.cos(r),Math.sin(r),o))}return n}class Jx{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,h=Math.floor(e+a),c=Math.floor(t+a),l=(3-Math.sqrt(3))/6,u=(h+c)*l,f=h-u,d=c-u,m=e-f,g=t-d;let v,p;m>g?(v=1,p=0):(v=0,p=1);const M=m-v+l,E=g-p+l,S=m-1+2*l,N=g-1+2*l,P=h&255,O=c&255,L=this.perm[P+this.perm[O]]%12,T=this.perm[P+v+this.perm[O+p]]%12,A=this.perm[P+1+this.perm[O+1]]%12;let H=.5-m*m-g*g;H<0?n=0:(H*=H,n=H*H*this._dot(this.grad3[L],m,g));let ne=.5-M*M-E*E;ne<0?s=0:(ne*=ne,s=ne*ne*this._dot(this.grad3[T],M,E));let se=.5-S*S-N*N;return se<0?r=0:(se*=se,r=se*se*this._dot(this.grad3[A],S,N)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a;const c=(e+t+n)*.3333333333333333,l=Math.floor(e+c),u=Math.floor(t+c),f=Math.floor(n+c),d=1/6,m=(l+u+f)*d,g=l-m,v=u-m,p=f-m,M=e-g,E=t-v,S=n-p;let N,P,O,L,T,A;M>=E?E>=S?(N=1,P=0,O=0,L=1,T=1,A=0):M>=S?(N=1,P=0,O=0,L=1,T=0,A=1):(N=0,P=0,O=1,L=1,T=0,A=1):E<S?(N=0,P=0,O=1,L=0,T=1,A=1):M<S?(N=0,P=1,O=0,L=0,T=1,A=1):(N=0,P=1,O=0,L=1,T=1,A=0);const H=M-N+d,ne=E-P+d,se=S-O+d,ce=M-L+2*d,ue=E-T+2*d,me=S-A+2*d,Le=M-1+3*d,ae=E-1+3*d,ye=S-1+3*d,Ue=l&255,Ge=u&255,Me=f&255,De=this.perm[Ue+this.perm[Ge+this.perm[Me]]]%12,ot=this.perm[Ue+N+this.perm[Ge+P+this.perm[Me+O]]]%12,Qe=this.perm[Ue+L+this.perm[Ge+T+this.perm[Me+A]]]%12,fe=this.perm[Ue+1+this.perm[Ge+1+this.perm[Me+1]]]%12;let pe=.6-M*M-E*E-S*S;pe<0?s=0:(pe*=pe,s=pe*pe*this._dot3(this.grad3[De],M,E,S));let ke=.6-H*H-ne*ne-se*se;ke<0?r=0:(ke*=ke,r=ke*ke*this._dot3(this.grad3[ot],H,ne,se));let Se=.6-ce*ce-ue*ue-me*me;Se<0?o=0:(Se*=Se,o=Se*Se*this._dot3(this.grad3[Qe],ce,ue,me));let Xe=.6-Le*Le-ae*ae-ye*ye;return Xe<0?a=0:(Xe*=Xe,a=Xe*Xe*this._dot3(this.grad3[fe],Le,ae,ye)),32*(s+r+o+a)}noise4d(e,t,n,s){const r=this.grad4,o=this.simplex,a=this.perm,h=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let l,u,f,d,m;const g=(e+t+n+s)*h,v=Math.floor(e+g),p=Math.floor(t+g),M=Math.floor(n+g),E=Math.floor(s+g),S=(v+p+M+E)*c,N=v-S,P=p-S,O=M-S,L=E-S,T=e-N,A=t-P,H=n-O,ne=s-L,se=T>A?32:0,ce=T>H?16:0,ue=A>H?8:0,me=T>ne?4:0,Le=A>ne?2:0,ae=H>ne?1:0,ye=se+ce+ue+me+Le+ae,Ue=o[ye][0]>=3?1:0,Ge=o[ye][1]>=3?1:0,Me=o[ye][2]>=3?1:0,De=o[ye][3]>=3?1:0,ot=o[ye][0]>=2?1:0,Qe=o[ye][1]>=2?1:0,fe=o[ye][2]>=2?1:0,pe=o[ye][3]>=2?1:0,ke=o[ye][0]>=1?1:0,Se=o[ye][1]>=1?1:0,Xe=o[ye][2]>=1?1:0,ft=o[ye][3]>=1?1:0,At=T-Ue+c,q=A-Ge+c,Ae=H-Me+c,ge=ne-De+c,ve=T-ot+2*c,be=A-Qe+2*c,Re=H-fe+2*c,Fe=ne-pe+2*c,We=T-ke+3*c,mt=A-Se+3*c,vt=H-Xe+3*c,I=ne-ft+3*c,w=T-1+4*c,re=A-1+4*c,U=H-1+4*c,oe=ne-1+4*c,ee=v&255,Pe=p&255,de=M&255,Ie=E&255,b=a[ee+a[Pe+a[de+a[Ie]]]]%32,R=a[ee+Ue+a[Pe+Ge+a[de+Me+a[Ie+De]]]]%32,z=a[ee+ot+a[Pe+Qe+a[de+fe+a[Ie+pe]]]]%32,j=a[ee+ke+a[Pe+Se+a[de+Xe+a[Ie+ft]]]]%32,G=a[ee+1+a[Pe+1+a[de+1+a[Ie+1]]]]%32;let $=.6-T*T-A*A-H*H-ne*ne;$<0?l=0:($*=$,l=$*$*this._dot4(r[b],T,A,H,ne));let x=.6-At*At-q*q-Ae*Ae-ge*ge;x<0?u=0:(x*=x,u=x*x*this._dot4(r[R],At,q,Ae,ge));let _=.6-ve*ve-be*be-Re*Re-Fe*Fe;_<0?f=0:(_*=_,f=_*_*this._dot4(r[z],ve,be,Re,Fe));let D=.6-We*We-mt*mt-vt*vt-I*I;D<0?d=0:(D*=D,d=D*D*this._dot4(r[j],We,mt,vt,I));let J=.6-w*w-re*re-U*U-oe*oe;return J<0?m=0:(J*=J,m=J*J*this._dot4(r[G],w,re,U,oe)),27*(l+u+f+d+m)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class Qn extends ps{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=jx(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new bn(this.width,this.height,{type:Vn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new tn({defines:Object.assign({},Po.defines),uniforms:ni.clone(Po.uniforms),vertexShader:Po.vertexShader,fragmentShader:Po.fragmentShader,blending:fn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Pf,this.normalMaterial.blending=fn,this.pdMaterial=new tn({defines:Object.assign({},Io.defines),uniforms:ni.clone(Io.uniforms),vertexShader:Io.vertexShader,fragmentShader:Io.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new tn({defines:Object.assign({},Do.defines),uniforms:ni.clone(Do.uniforms),vertexShader:Do.vertexShader,fragmentShader:Do.fragmentShader,blending:fn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new tn({uniforms:ni.clone(as.uniforms),vertexShader:as.vertexShader,fragmentShader:as.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Xo,blendDst:Fs,blendEquation:Hn,blendSrcAlpha:Wo,blendDstAlpha:Fs,blendEquationAlpha:Hn}),this.blendMaterial=new tn({uniforms:ni.clone(ql.uniforms),vertexShader:ql.vertexShader,fragmentShader:ql.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:mc,blendSrc:Xo,blendDst:Fs,blendEquation:Hn,blendSrcAlpha:Wo,blendDstAlpha:Fs,blendEquationAlpha:Hn}),this._fsQuad=new rl(null),this._originalClearColor=new pt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new el,this.depthTexture.format=fs,this.depthTexture.type=hs,this.normalRenderTarget=new bn(this.width,this.height,{minFilter:Sn,magFilter:Sn,type:Vn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=jf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Qn.OUTPUT.Off:break;case Qn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Qn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Qn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Qn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Qn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Qn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new Jx,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){const h=o,c=a;s[(o*e+a)*4]=(t.noise(h,c)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(h+e,c)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(h,c+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(h+e,c+e)*.5+.5)*255}const r=new Zs(s,e,e,Cn,Xn);return r.wrapS=Pn,r.wrapT=Pn,r.needsUpdate=!0,r}}Qn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const $x={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class js extends ps{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ve(e.x,e.y):new Ve(256,256),this.clearColor=new pt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new bn(r,o,{type:Vn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const u=new bn(r,o,{type:Vn});u.texture.name="UnrealBloomPass.h"+l,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new bn(r,o,{type:Vn});f.texture.name="UnrealBloomPass.v"+l,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=$x;this.highPassUniforms=ni.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const h=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(h[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new Ve(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ni.clone(as.uniforms),this.blendMaterial=new tn({uniforms:this.copyUniforms,vertexShader:as.vertexShader,fragmentShader:as.fragmentShader,blending:ko,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new pt,this._oldClearAlpha=1,this._basic=new dn,this._fsQuad=new rl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ve(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this._fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[h].uniforms.direction.value=js.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=js.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[h];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new tn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ve(.5,.5)},direction:{value:new Ve(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new tn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}js.BlurDirectionX=new Ve(1,0);js.BlurDirectionY=new Ve(0,1);const Lo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Kx extends ps{constructor(){super(),this.uniforms=ni.clone(Lo.uniforms),this.material=new Cf({name:Lo.name,uniforms:this.uniforms,vertexShader:Lo.vertexShader,fragmentShader:Lo.fragmentShader}),this._fsQuad=new rl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ot.getTransfer(this._outputColorSpace)===Gt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===gc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ka?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Mc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Sc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===_c&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Qx{constructor(e,t,n){const s=e.getSize(new Ve),r=new bn(Math.max(1,s.x),Math.max(1,s.y),{type:Vn,depthBuffer:!0,samples:Math.min(4,e.capabilities.maxSamples||0)});this.composer=new Xx(e,r),this.renderPass=new qx(t,n),this.ao=new Qn(t,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=Qn.OUTPUT.Default,this.ao.blendIntensity=.4,this.ao.updateGtaoMaterial({radius:.46,distanceExponent:1.35,thickness:.23,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new js(s,.1,.28,1.15),this.output=new Kx;for(const o of[this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(o);this.size=new Ve,this.ratio=0}render(e,t,n,{ao:s=!0,bloom:r=!0,msaa:o=2,aoScale:a=.5}={}){const h=e.getSize(new Ve),c=e.getPixelRatio(),l=Math.min(o,e.capabilities.maxSamples||0);this.composer.renderTarget1.samples!==l&&(this.composer.renderTarget1.samples=l,this.composer.renderTarget2.samples=l,this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.ratio=0),(!h.equals(this.size)||this.ratio!==c||this.aoScale!==a)&&(this.aoScale=a,this.size.copy(h),this.ratio=c,this.composer.setPixelRatio(c),this.composer.setSize(h.x,h.y),this.ao.setSize(Math.max(1,Math.floor(h.x*c*a)),Math.max(1,Math.floor(h.y*c*a)))),this.renderPass.scene=t,this.renderPass.camera=n,this.ao.scene=t,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const u=[],f=this.ao.render;this.ao.render=function(...d){t.traverseVisible(m=>{var g,v;m.isMesh&&(m.name==="Cielo atmosférico · solo visual"||(Array.isArray(m.material)?m.material.some(p=>p.transparent||p.alphaTest>0):(g=m.material)!=null&&g.transparent||((v=m.material)==null?void 0:v.alphaTest)>0)||m.userData.visualOnly)&&(u.push(m),m.visible=!1)});try{return f.apply(this,d)}finally{for(const m of u)m.visible=!0;u.length=0}};try{this.composer.render()}finally{this.ao.render=f}}dispose(){var e;for(const t of[this.renderPass,this.ao,this.bloom,this.output])(e=t.dispose)==null||e.call(t);this.composer.dispose()}}const jl=new Map;function Uo(i,e){let t=Math.imul(i+61,374761393)+Math.imul(e+97,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function zn(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=i-n,o=e-s;r=r*r*(3-2*r),o=o*o*(3-2*o);const a=f=>(f%t+t)%t,h=Uo(a(n),a(s)),c=Uo(a(n+1),a(s)),l=Uo(a(n),a(s+1)),u=Uo(a(n+1),a(s+1));return(h+(c-h)*r)*(1-o)+(l+(u-l)*r)*o}function ev(i,e,t){if(i==="tile"){const n=Math.min(e%.25,.25-e%.25,t%.25,.25-t%.25);return Math.min(1,n/.009)*.8+zn(e*16,t*16,16)*.025}return i==="asphalt"?.5+.16*(zn(e*128,t*128,128)-.5)+.12*(zn(e*64,t*64,64)-.5):i==="bark"?.5+.15*Math.sin(e*2*Math.PI*18+zn(e*8,t*8,8)*2)+.12*zn(e*64,t*8,8):i==="wood"?.5+.12*Math.sin(t*2*Math.PI*18+zn(e*8,t*8,8)*1.7)+.04*zn(e*32,t*32,32):i==="metal"?.5+.045*zn(e*64,t*64,64)+.026*Math.sin(t*2*Math.PI*64):i==="plastic"?.5+.025*zn(e*32,t*32,32):i==="fabric"?.5+.08*Math.sin(e*2*Math.PI*48)*Math.sin(t*2*Math.PI*48)+.05*zn(e*16,t*16,16):.5+.2*(zn(e*8,t*8,8)-.5)+.13*(zn(e*32,t*32,32)-.5)+.06*(zn(e*128,t*128,128)-.5)}function Yl(i,e,t){const n=new Zs(i,e,e);return n.wrapS=n.wrapT=Pn,n.repeat.set(t,t),n.magFilter=Bn,n.minFilter=Ti,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Yf(i){if(jl.has(i))return jl.get(i);const e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(e*e*4),r=new Uint8Array(e*e*4);for(let c=0;c<e;c++)for(let l=0;l<e;l++)t[c*e+l]=ev(i,l/e,c/e);const o=(c,l)=>t[(l+e)%e*e+(c+e)%e];for(let c=0;c<e;c++)for(let l=0;l<e;l++){const u=(c*e+l)*4,f=(o(l+1,c)-o(l-1,c))*2,d=(o(l,c+1)-o(l,c-1))*2,m=Math.hypot(f,d,1);n.set([Math.round(127.5*(1-f/m)),Math.round(127.5*(1-d/m)),Math.round(127.5*(1+1/m)),255],u);const g=Math.round(wr.clamp((i==="tile"?.62:i==="wood"?.66:i==="metal"?.4:i==="plastic"?.52:i==="fabric"?.9:i==="asphalt"?.78:.85)+(o(l,c)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([g,g,g,255],u);const v=Math.round(255*(.76+.24*wr.clamp(o(l,c),0,1)));r.set([v,v,v,255],u)}const a=i==="tile"?5:i==="fabric"?1:3,h={normal:Yl(n,e,a),rough:Yl(s,e,a),ao:Yl(r,e,a)};return jl.set(i,h),h}function tv(i){var t,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(t=i.userData)!=null&&t.senatiAuthored)return null;if(["fabric","wood","metal","plastic","concrete","tile","asphalt","bark"].includes((n=i.userData)==null?void 0:n.senatiSurface))return i.userData.senatiSurface;if(i.metalness>=.45&&!i.map)return"metal";if(!i.map&&/madera|wood/i.test(i.name))return"wood";if(!i.map&&/pl[aá]stico|plastic/i.test(i.name))return"plastic";const e=i.map;return e?((s=e.image)==null?void 0:s.width)===128&&e.image.height===128&&e.repeat.x===3&&e.repeat.y===3&&i.roughness>=.85?"concrete":((r=e.image)==null?void 0:r.width)===256&&e.image.height===256&&e.repeat.x===5&&e.repeat.y===5?"tile":null:null}function nv(i,e,t,n){const s=t?Yf(e):null,r=s&&!n.normalMap?s.normal:n.normalMap,o=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===o||(i.normalMap=r,i.roughnessMap=o,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(e==="concrete"?.28:e==="tile"?.18:e==="metal"?.08:e==="plastic"?.07:e==="wood"?.16:.2),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const Hs=new Map,Zl=new Map;function iv(i,e=3,t=3){const n=i+":"+e+":"+t;if(Zl.has(n))return Zl.get(n);const s=Yf(i),r=a=>{const h=a.clone();return h.repeat.set(e,t),h.needsUpdate=!0,h},o={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return Zl.set(n,o),o}function sv(i,e,t=3,n=3){const s=iv(e,t,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.75,i.normalScale.setScalar(e==="asphalt"?.45:e==="concrete"?.23:e==="bark"?.3:.18),i.roughness=1,i.metalness=0,i.userData.senatiSurface=e,i.userData.senatiAuthored=!0,i}function rv(i="#0047BA"){return new Wn({color:i,metalness:.35,roughness:.32,clearcoat:.4,clearcoatRoughness:.22})}function ov(){if(Hs.has("office"))return Hs.get("office");const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#111820",e.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)e.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",e.fillRect(s*32+4,n*42+4,24,13),e.fillStyle="#202831",e.fillRect(s*32+6,n*42+21,20,17);const t=new Mn(i);return t.colorSpace=Xt,t.wrapS=t.wrapT=Pn,Hs.set("office",t),t}function av({color:i="#1e2d38",opacity:e=1,office:t=!0}={}){return new Wn({color:i,roughness:.2,metalness:.05,ior:1.46,reflectivity:.55,clearcoat:.48,clearcoatRoughness:.16,envMapIntensity:1.05,transparent:e<1,opacity:e,depthWrite:e===1,side:e<1?Yt:pi,emissive:t?13030627:0,emissiveMap:t?ov():null,emissiveIntensity:t?.12:0})}function lv(i){const e="paint:"+i;return Hs.has(e)||Hs.set(e,new Wn({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),Hs.get(e)}const Eh=new WeakMap,Jl=new WeakMap;function cv(i){var n;if(Jl.has(i))return Jl.get(i);let e=i,t=!1;for(;e;){if((n=e.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){t=!0;break}e=e.parent}return Jl.set(i,t),t}function uv(i,e){var c,l,u,f,d;if(!(e!=null&&e.isMeshStandardMaterial)&&!(e!=null&&e.isMeshBasicMaterial)||(c=e.userData)!=null&&c.senatiV20RenderMaterial||(l=e.userData)!=null&&l.senatiAuthored||e.transparent&&e.opacity<=.21)return null;const t=i.name||"",n=(u=e.color)==null?void 0:u.getHexString(),s=e.map;let r=i,o=!1,a=!1,h=!1;for(;r;){const m=r.name||"";o||(o=m.startsWith("Fachada larga")),a||(a=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(m)),h||(h=/^(Árbol de tronco|Palmera de tronco)/.test(m)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(t)?"letters":/^Luz de vestíbulo$/.test(t)?"lamp":/^Texto posterior completo$/.test(t)?"sign":/Mampara posterior| · ventana \d+$/.test(t)||o&&["2d434d","455860","5b727b","27333a"].includes(n)||e.isMeshPhysicalMaterial&&e.transparent&&e.opacity>.21&&!s?"glass":e.isMeshStandardMaterial&&((f=s==null?void 0:s.image)==null?void 0:f.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&e.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(t)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(t)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(t)?"tile":"concrete":((d=s==null?void 0:s.image)==null?void 0:d.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&e.roughness>=.8?"tile":h&&n==="75634d"?"bark":h&&["34633d","487a44","78a349","648c40"].includes(n)?"foliage":!s&&["253d42","2d434d","455860","5b727b","27333a"].includes(n)?"glass":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(t)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":a&&!s&&e.metalness===.25&&e.roughness===.4?"paint":null}function hv(i,e){var s;let t=Eh.get(i);if(t||(t=new Map,Eh.set(i,t)),t.has(e))return t.get(e);let n;if(["concrete","tile","asphalt","bark"].includes(e)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(sv(n,e,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),e==="concrete"&&(n.normalScale.setScalar(.16),n.aoMapIntensity=.38),e==="tile"&&(n.normalScale.setScalar(.18),n.aoMapIntensity=.42),i.map&&i.map.rotation)for(const o of["normalMap","roughnessMap","aoMap"]){const a=n[o].clone();a.rotation=i.map.rotation,a.center.copy(i.map.center),a.offset.copy(i.map.offset),a.needsUpdate=!0,n[o]=a}}else e==="glass"?(n=av({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity,n.roughness=.23,n.envMapIntensity=1.12,n.clearcoat=.4,n.clearcoatRoughness=.18):e==="panel"?n=rv(i.color.clone()):e==="paint"?n=lv(i.color.getHexString().replace(/^/,"#")).clone():e==="foliage"?(n=i.clone(),n.roughness=.82,n.metalness=0,n.emissive.copy(i.color),n.emissiveIntensity=.075):e==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(e==="letters"||e==="lamp"||e==="sign")&&(n=new en({color:i.color.clone(),map:i.map||null,roughness:e==="letters"?.25:.55,metalness:0,emissive:e==="lamp"?16768936:14412542,emissiveIntensity:e==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},t.set(e,n),n):i}function fv(i){if(!i.isMesh||Array.isArray(i.material)||!cv(i))return;const e=i.material,t=uv(i,e);t&&(i.material=hv(e,t))}const Zf="senati3d.calidad-grafica",Jf="senati3d.resolucion-adaptativa",$l=new WeakMap,ol="senati3d.visual-fase1";function fc(){try{return eu(JSON.parse(tu(ol,"{}")))}catch{return{}}}function bh(i){return{...Dn(i).features}}function Th(i,e,t){const n=Dn(i);return n.overrides=eu({...n.overrides,[e]:t}),n.features=Vr(n.key,n.overrides),kr(ol,JSON.stringify(n.overrides)),n.context&&nu(n.context,n.key,{persist:!1}),{...n.features}}function dv(i){const e=Dn(i);return e.overrides={},kr(ol,"{}"),e.context&&nu(e.context,e.key,{persist:!1}),{...e.features}}function Cv(i,e=null){Dn(i).photo=e?Cx(e):null}function Pv(i,e){Dn(i).interior=e}function pv({mobile:i=!1}={}){return i?"equilibrado":"alto"}function tu(i,e){try{return localStorage.getItem(i)??e}catch{return e}}function kr(i,e){try{localStorage.setItem(i,e)}catch{}}function $f(){var i;return Qc(tu(Zf,pv({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function Kf(){return tu(Jf,"true")==="true"}function Qf(){return fc().ao??Vr($f()).ao}function mv(i,e){const t=Dn(i);t.overrides={...t.overrides,ao:!!e,...e?{post:!0}:{}},t.features=Vr(t.key,t.overrides),t.postFailed=!1,kr(ol,JSON.stringify(t.overrides))}function Dn(i){return $l.has(i)||$l.set(i,{key:"alto",adaptive:1,auto:Kf(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,overrides:fc(),features:Vr("alto",fc()),contact:Qf(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),$l.get(i)}function Oa(i,e){const t=i.getSize(new Ve),n=wx(Ci[e.key],window.devicePixelRatio||1,t.x,t.y,e.auto?e.adaptive:1)*e.features.resolution,s=Math.max(.55,n);Math.abs(s-i.getPixelRatio())>.015&&i.setPixelRatio(s),e.lastDpr=s}function gv(i,e,t){const n=e.preview?"preview":"campus";if(e.environments??(e.environments={}),!e.environments[n])try{e.environments[n]=Ox(i,e.preview)}catch(s){console.warn("IBL no disponible",s)}e.environment=e.environments[n]??null}function xv(i,e,t){const n=Ci[e.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,o=new Set;t.traverseVisible(a=>{var h;if(!(!a.isMesh||!a.material)){fv(a);for(const c of Array.isArray(a.material)?a.material:[a.material]){if(!c||r.has(c))continue;r.add(c);const l=tv(c);let u=e.materialState.get(c);if((h=c.userData)!=null&&h.senatiAuthored){u||(u={authored:!0,normalMap:c.normalMap,roughnessMap:c.roughnessMap,aoMap:c.aoMap,roughness:c.roughness},e.materialState.set(c,u));const f=n.bump?u.normalMap:null,d=n.bump?u.roughnessMap:null,m=n.bump?u.aoMap:null;(c.normalMap!==f||c.roughnessMap!==d||c.aoMap!==m)&&(c.normalMap=f,c.roughnessMap=d,c.aoMap=m,c.roughness=n.bump?u.roughness:.85,c.needsUpdate=!0)}l&&!u&&(u={kind:l,normalMap:c.normalMap,roughnessMap:c.roughnessMap,normalScale:c.normalScale.clone(),roughness:c.roughness},e.materialState.set(c,u)),u&&!u.authored&&nv(c,u.kind,n.bump,u);for(const f of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const d=c[f];if(!d||d.isRenderTargetTexture||o.has(d))continue;o.add(d);const m=Math.min(s,n.anisotropy);d.anisotropy!==m&&(d.anisotropy=m,d.needsUpdate=!0)}}}})}function Dv(i,e="day"){const{renderer:t,scene:n}=i,s=Dn(t),r=Object.hasOwn(za,e)?e:"day";s.climate=r,s.autoClimate=e==="auto",s.climateContext=i,s.cycleStart=performance.now(),s.lastClimate=-1/0,qf(n,s,r,s.preview),s.environmentBase=Ci[s.key].environment;const o=hc(r);s.currentClimate&&!s.preview&&!s.autoClimate?s.climateTransition={from:s.currentClimate,to:o,start:performance.now()}:(s.climateTransition=null,Fa(i,s,o)),t.shadowMap.needsUpdate=!0}function nu(i,e,{persist:t=!0}={}){var l,u,f;const{renderer:n,sun:s,scene:r,shadowRadius:o=54}=i,a=Qc(e),h=Ci[a],c=Dn(n);if(c.context=i,c.key=a,c.adaptive=1,c.lastScan=-1/0,c.preview=o<10,c.features=Vr(a,c.overrides),c.postFailed=!1,n.outputColorSpace=Xt,n.toneMapping=ka,n.toneMappingExposure=h.exposure,n.shadowMap.enabled=c.features.shadows,n.shadowMap.type=pc,n.shadowMap.autoUpdate=!1,s){s.castShadow=c.features.shadows;const d=n.capabilities.maxTextureSize||4096,m=Math.max(512,Math.min(h.shadow,d));(s.shadow.mapSize.x!==m||s.shadow.mapSize.y!==m)&&((l=s.shadow.map)==null||l.dispose(),s.shadow.map=null,s.shadow.mapSize.set(m,m)),Bx(s,c.preview,o),s.shadow.needsUpdate=!0}c.features.reflections&&gv(n,c),r.environment=c.features.reflections?((u=c.environment)==null?void 0:u.texture)??null:null,qf(r,c,c.climate,c.preview),c.environmentBase=h.environment,r.environmentIntensity=h.environment*(((f=c.currentClimate)==null?void 0:f.environment)??za[c.climate].environment),Oa(n,c),n.shadowMap.needsUpdate=!0,t&&kr(Zf,a);for(const d of c.controlSync||[])d();return a}function vv(i,e){const t=Dn(i);t.auto=!!e,t.adaptive=1,kr(Jf,String(t.auto)),Oa(i,t)}function Iv(i,e,t){const n=Dn(i);n.weatherOutside=t,n.weatherScene=e}function Lv(i,e,t){var m,g,v,p,M,E,S;const n=Dn(i),s=performance.now(),r=Ci[n.key],o=Math.min(.05,Math.max(0,(s-(n.lastWeatherFrame??s))/1e3));if(n.lastWeatherFrame=s,(m=n.sky)!=null&&m.visible&&n.sky.material.uniforms.time&&(n.sky.material.uniforms.time.value=s/1e3),n.climateContext){const N=!n.preview&&((g=n.interior)==null?void 0:g.call(n))===!0?1:0;if(n.interiorBlend=(n.interiorBlend||0)+(N-(n.interiorBlend||0))*Math.min(1,o*3),s-n.lastClimate>=80){if(n.autoClimate&&!n.preview)Dx(n.climateContext,n,(s-n.cycleStart)/1e3);else if(n.climateTransition){const P=Math.min(1,(s-n.climateTransition.start)/1400);Fa(n.climateContext,n,Xf(n.climateTransition.from,n.climateTransition.to,P*P*(3-2*P))),P===1&&(n.climateTransition=null)}else n.interior&&n.currentClimate&&Math.abs((n.lastInteriorBlend??-1)-n.interiorBlend)>.005&&(Fa(n.climateContext,n,n.currentClimate),n.lastInteriorBlend=n.interiorBlend);n.lastClimate=s}}const a=n.climate==="rain"&&!n.autoClimate&&!n.preview&&n.weatherScene===e&&((v=n.weatherOutside)==null?void 0:v.call(n))&&n.features.particles>0&&!((p=n.photo)!=null&&p.hideParticles);a&&!n.rain&&(n.rain=Ix(),e.add(n.rain.mesh)),n.rain&&(n.rain.mesh.visible=!!a,a&&n.rain.update(o,t.position,n.features.particles));const h=!a&&!n.preview&&n.weatherScene===e&&((M=n.weatherOutside)==null?void 0:M.call(n))&&n.features.particles>0&&!((E=n.photo)!=null&&E.hideParticles);if(h&&!n.motes&&(n.motes=Lx(),e.add(n.motes.mesh)),n.motes&&(n.motes.mesh.visible=!!h,h&&n.motes.update(s,t.position,Math.ceil(n.features.particles/5))),n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=Ax(n.adaptive,n.fps),Oa(i,n)),n.stats)){const N=i.getDrawingBufferSize(new Ve);n.stats.textContent=n.fps+" FPS · "+N.x+" × "+N.y+" px · escala "+Math.round(n.adaptive*100)+"%"}s-n.lastScan>=3500&&(xv(i,n,e),Oa(i,n),n.lastScan=s);const c=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%c===0&&(i.shadowMap.needsUpdate=!0);const l=n.features.post&&(n.features.ao||n.features.bloom)&&!n.postFailed&&!n.preview&&n.adaptive>=.79&&t.isPerspectiveCamera,u=i.toneMappingExposure,f=t.fov;n.photo&&(i.toneMappingExposure=n.photo.exposure,t.isPerspectiveCamera&&(t.fov=n.photo.fov,t.updateProjectionMatrix()));let d=!1;try{if(l)try{n.post||(n.post=new Qx(i,e,t)),n.post.render(i,e,t,{ao:n.features.ao,bloom:n.features.bloom,msaa:r.msaa,aoScale:n.key==="ultra"?.7:.5}),d=n.features.ao}catch(N){n.postFailed=!0,(S=n.post)==null||S.dispose(),n.post=null,console.warn("Oclusión desactivada:",N),i.setRenderTarget(null),i.render(e,t)}else i.render(e,t)}finally{n.photo&&(i.toneMappingExposure=u,t.isPerspectiveCamera&&(t.fov=f,t.updateProjectionMatrix()))}return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:d,quality:n.key,features:{...n.features},calls:i.info.render.calls,triangles:i.info.render.triangles}}function Uv({container:i,renderer:e,sun:t,scene:n,shadowRadius:s=54,onChange:r}){const o={renderer:e,sun:t,scene:n,shadowRadius:s};let a=$f();const h=document.createElement("label");h.className="graphics-quality-control",h.htmlFor="senati-graphics-quality";const c=document.createElement("span");c.className="graphics-quality-title",c.textContent="Calidad visual · FASE 1";const l=document.createElement("select");l.id="senati-graphics-quality",l.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[M,E]of Object.entries(Ci)){const S=document.createElement("option");S.value=M,S.textContent=E.label,l.append(S)}const u=document.createElement("small");u.className="graphics-quality-caption",u.textContent="Iluminación estilizada, PBR, reflejos y calidad configurable en vivo.";const f=document.createElement("label");f.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const d=document.createElement("input");d.type="checkbox",d.checked=Kf(),f.append(d,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const m=document.createElement("label");m.style.cssText=f.style.cssText;const g=document.createElement("input");g.type="checkbox",g.checked=Qf(),g.id="senati-contact-visual",m.append(g,document.createTextNode("Oclusión ambiental · GTAO"));const v=document.createElement("small");v.className="graphics-quality-caption",v.textContent="Midiendo FPS · objetivo 60",Dn(e).stats=v,h.append(c,l,u,v),i&&(i.append(h,f,m),Mv(i,e,{excludeAO:!0})),g.addEventListener("change",()=>mv(e,g.checked));const p=M=>(a=nu(o,M),l.value=a,g.checked=Dn(e).features.ao,r&&r(a),a);return l.addEventListener("change",()=>p(l.value)),d.addEventListener("change",()=>vv(e,d.checked)),p(a),{select:l,apply:p,get value(){return a}}}let No=null;function _v(){if(typeof document>"u")return null;if(No)return No;const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");if(!e)return null;e.fillStyle="#e8edf3",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)e.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",e.fillRect(s+2,n+2,60,60),e.fillStyle="rgba(255,255,255,0.17)",e.fillRect(s+3,n+3,58,2);e.strokeStyle="rgba(74,97,123,.19)",e.lineWidth=2;for(let n=0;n<=256;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();const t=new Mn(i);return t.colorSpace=Xt,t.wrapS=t.wrapT=Pn,t.repeat.set(5,5),t.anisotropy=8,No=t,No}function Mv(i,e,{excludeAO:t=!1}={}){var h;const n=document.createElement("details");n.className="graphics-quality-control";const s=document.createElement("summary");s.textContent="Ajustes gráficos avanzados",n.append(s);const r=[];for(const[c,l]of[["shadows","Sombras dinámicas"],["reflections","Reflejos ambientales"],["particles","Partículas y lluvia"],["post","Posprocesamiento"],["ao","Oclusión ambiental"],["bloom","Brillo suave"]]){if(c==="ao"&&t)continue;const u=document.createElement("label"),f=document.createElement("input");u.style.cssText="display:flex;gap:7px;align-items:center;font-size:11px",f.type="checkbox",f.onchange=()=>Th(e,c,f.checked),u.append(f,document.createTextNode(l)),n.append(u),r.push(()=>{f.checked=!!bh(e)[c]})}for(const[c,l,u,f,d]of[["resolution","Escala manual",.65,1,.05],["cycle","Duración ciclo (s)",60,1800,60]]){const m=document.createElement("label"),g=document.createElement("input"),v=document.createElement("small");m.textContent=l,g.type="range",g.min=u,g.max=f,g.step=d,g.oninput=()=>{v.textContent=g.value},g.onchange=()=>Th(e,c,Number(g.value)),m.append(g,v),n.append(m),r.push(()=>{g.value=bh(e)[c],v.textContent=g.value})}const o=document.createElement("button");o.type="button",o.textContent="Restaurar valores del perfil",o.onclick=()=>{dv(e),a()},n.append(o);const a=()=>r.forEach(c=>c());return((h=Dn(e)).controlSync??(h.controlSync=[])).push(a),n.addEventListener("toggle",a),n.addEventListener("focusin",a),i.append(n),a(),n}const Nt=(i,e=.77,t=0)=>new en({color:i,roughness:e,metalness:t});function ht(i,e,t,n,s,r,o,a,h=!0){const c=new Ye(new ai(Math.max(.005,e),Math.max(.005,t),Math.max(.005,n)),a);return c.position.set(s,r,o),c.castShadow=h,c.receiveShadow=!0,i.add(c),c}function hi(i,e,t,n,s){const r=new Z(...e),o=new Z(...t),a=o.clone().sub(r),h=new Ye(new nn(n*.87,n,a.length(),10),s);return h.position.copy(r).add(o).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new Z(0,1,0),a.normalize()),h.castShadow=!0,i.add(h),h}function Qi(i,e,t,n,s,r){const o=new Vi;s.forEach(([c,l],u)=>u?o.lineTo(-c,l):o.moveTo(-c,l)),o.closePath();const a=new wi(o,{depth:n-t,bevelEnabled:!1});a.rotateY(Math.PI/2),a.translate(t,0,0);const h=new Ye(a,r);return h.name=e,h.castShadow=h.receiveShadow=!0,i.add(h),h}function Ba(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,o],a)=>a?i.lineTo(r,o):i.moveTo(r,o)),i.closePath(),i.fill(),i.restore()}function wh(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#f0efec",e.fillRect(0,0,128,128);let t=812;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let r=0;r<2100;r++)e.fillStyle=r%3===0?"#ffffff60":"#60564c23",e.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new Mn(i);return s.colorSpace=Xt,s.wrapS=s.wrapT=Pn,s.repeat.set(3,3),s}function zo(i,{width:e,height:t,x:n,y:s,z:r,rotation:o=0,color:a,lines:h=[]}){const c=document.createElement("canvas");c.width=1600,c.height=Math.min(1600,Math.max(140,Math.round(1600*t/e)));const l=c.getContext("2d"),u=c.width,f=c.height;if(a&&(l.fillStyle=a,l.fillRect(0,0,u,f)),l.textBaseline="middle",h.length){const v=f*.135;Ba(l,u*.14,f*.16,v),l.fillStyle="white",l.font=`800 ${v}px Arial`,l.textAlign="left",l.fillText("SENATI",u*.23,f*.16,u*.68),l.font=`600 ${f*.087}px Arial`,h.forEach((p,M)=>l.fillText(p,u*.095,f*(.35+.109*M),u*.83))}else Ba(l,u*.25,f*.5,f*.7),l.fillStyle="white",l.font=`900 ${f*.92}px Arial`,l.textAlign="center",l.fillText("SENATI",u*.56,f*.51,u*.61);const d=new Mn(c);d.colorSpace=Xt;const m=new dn({map:d,transparent:!a,depthWrite:!!a}),g=new Ye(new rn(e,t),m);return g.position.set(n,s,r),g.rotation.y=o,i.add(g),g}function Sv({shell:i,envelope:e,structure:t,roof:n,width:s,depth:r,levelHeight:o,levels:a,front:h,back:c,walkBounds:l,facadeColor:u,signColor:f}){const d=ie=>ie*s/56,m=ie=>ie*r/38,g=o*a,v=s*(27.8/34),p=d(1.15),M=p-v/2,E=p+v/2,S=Nt(u,.91),N=Nt(new pt(u).lerp(new pt("#d5d0c7"),.3),.87);S.map=N.map=wh();const P=Nt("#242c2e",.94),O=Nt("#a8aba9",.56,.25),L=Nt("#d4d9da",.4,.38),T=Nt("#e5e7e7",.74),A=Nt(f,.65),H=Nt(new pt(f).multiplyScalar(.64),.7),ne=["#2d434d","#455860","#5b727b","#27333a"].map(ie=>Nt(ie,.29,.13)),se=new Wn({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:Yt}),ce=new en({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),ue=[],me=m(6.2),Le=me/a,ae=.6,ye=(ie,qe)=>(ie>0?h:c)+ie*(m(.14)+me*(1-qe/g)),Ue=(ie,qe)=>ye(ie,qe*o)-ie*Le*.4,Ge=(ie,qe)=>Ue(ie,qe)+ie*.45,Me=ie=>E-ie*ae;ht(e,v,.48,r-2.4,p,-.18,0,N);for(const ie of[1,-1]){const qe=new Ct;qe.name=ie>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add(qe);const Ce=15;for(let ze=0;ze<a;ze++){const y=ze*o,C=Ue(ie,ze),Y=Me(ze),k=Y-M,W=(M+Y)/2,Q=k/Ce,F=y+o*.52,K=o*.42;ht(qe,k,o,.5,W,y+o/2,C-ie*.25,P),ht(qe,k,o*.3,.34,W,y+o*.15,C+ie*.13,N),ht(qe,k,o*.26,.62,W,y+o*.87,C+ie*.14,S);for(let te=0;te<Ce;te++){const le=M+Q*(te+.5),Te=ne[(ze*3+te*7+(ie>0?0:2))%ne.length];ht(qe,Q-.085,K,.05,le,F,C+ie*.03,Te,!1),ht(qe,.045,K,.11,le+Q/2-.025,F,C+ie*.07,O,!1),ht(qe,Q-.04,.055,.11,le,F+K*.26,C+ie*.07,O,!1),(te+ze)%3===0&&ht(qe,.038,K*.74,.085,le,F-K*.11,C+ie*.065,O,!1);for(const we of[.33,.66])ht(qe,.03,K,.05,le-Q/2+Q*we,F,C+ie*.06,P,!1)}for(const te of[F-K/2,F+K/2])ht(qe,k,.075,.2,W,te,C+ie*.06,O,!1);for(let te=0;te<=5;te++){const le=M+k*te/5,Te=C+ie*.27,we=C+ie*.3;Qi(t,"Contrafuerte escalonado",le-d(.38),le+d(.38),[[Te-.48,y],[Te+.48,y],[we+.25,y+o*.74],[we-.25,y+o*.74]],S)}for(const[te,le]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(le!==ze)continue;const Te=M+Q*(te+.5),we=y+o*.3+.25;ht(qe,.88,.49,.36,Te,we,C+ie*.11,T);const He=new Ye(new nn(.17,.17,.024,14),P);He.rotation.x=Math.PI/2,He.position.set(Te-.13,we,C+ie*.3),qe.add(He);for(let tt=0;tt<4;tt++)ht(qe,.19,.018,.026,Te+.22,we-.12+.08*tt,C+ie*.3,O,!1)}}const je=Ue(ie,a-1)+ie*.1,$e=Me(a-1),Oe=($e-M)*.97,Mt=(M+$e)/2,gt=Math.min(5.6,o*1.45),St=g+gt/2+.17;ht(i,Oe,gt,.28,Mt,St,je,A),zo(i,{width:Oe-.16,height:gt-.14,x:Mt,y:St,z:je+ie*.151,rotation:ie>0?0:Math.PI,color:f});for(let ze=0;ze<10;ze++){const y=Mt+(ze/9-.5)*Oe*.94;ht(i,.09,.27,.13,y,g+.14,je,P),hi(i,[y,g+.08,je-ie*1.2],[y,St+.18,je-ie*.15],.028,P)}const Je=Nt("#7d848a",.62,.3);for(const ze of[Mt-Oe/2+.08,Mt+Oe/2-.08]){const y=je-ie*m(3.6),C=je-ie*.16;Qi(i,"Armazón lateral del letrero",ze-.05,ze+.05,[[y,g+.2],[C,g+.2],[C,St+gt/2]],Je);for(const Y of[.33,.66])hi(i,[ze,g+.2,y+(C-y)*Y],[ze,g+.2+(gt+.1)*Y,y+(C-y)*Y],.055,P)}const _e=Ge(ie,0)+ie*.3;ue.push({x0:M,x1:E,z0:Math.min(ie>0?h:c,_e),z1:Math.max(ie>0?h:c,_e)})}const De=l.left,ot=Math.min(De-d(4),M-d(.12)),Qe=m(-3.25),fe=m(10.6),pe=fe-Qe,ke=(Qe+fe)/2,Se=m(-.75),Xe=Math.min(1.32,pe*.113),ft=Math.min(3.2,o*.67),At=o*1.29,q=At-.29,Ae=Xe*2+Math.min(.85,pe*.067),ge=Se-Ae/2,ve=Se+Ae/2,be=ye(-1,0),Re=ye(1,0),Fe=Nt(new pt(u).multiplyScalar(.79),.94);Fe.map=S.map,Fe.color.set(u).multiplyScalar(.92);const We=Nt(new pt(f).multiplyScalar(.58),.72),mt=[[be,0],[Qe,0],[Qe,g+.21],[Math.min(Qe-m(2),ye(-1,g)-m(.16)),g+.21]],vt=[[fe,0],[Re,0],[Math.max(fe+m(1.8),ye(1,g-o*.82)+m(.16)),g-o*.82],[fe,g-o*.82]];Qi(e,"Muro lateral de concreto junto a la entrada",ot,De+.1,mt,Fe),Qi(e,"Volumen inclinado a la derecha de la entrada",ot,De+.1,vt,Fe),ue.push({x0:ot,x1:De,z0:be,z1:Qe},{x0:ot,x1:De,z0:fe,z1:Re});const I=new Ct;I.name="Entrada principal · plaza lateral",I.position.set(De,0,Se),I.rotation.y=-Math.PI/2,i.add(I);const w=new Ct;w.name="Puerta principal de vidrio de dos hojas",I.add(w);const re=[];for(const ie of[-1,1]){const qe=new Ct;qe.name=ie<0?"Hoja izquierda":"Hoja derecha",qe.position.x=ie*Xe,w.add(qe),re.push(qe);const Ce=-ie*(Xe-.027)/2,je=Xe-.035;ht(qe,je-.075,ft-.11,.043,Ce,ft/2,0,se,!1);for(const Oe of[-1,1])ht(qe,.047,ft,.071,Ce+Oe*je/2,ft/2,0,L,!1);for(const Oe of[.035,ft-.025])ht(qe,je,.054,.071,Ce,Oe,0,L,!1);ht(qe,je-.087,.29,.015,Ce,1.08,.027,ce,!1);const $e=-ie*(Xe-.16);hi(qe,[$e,.93,.075],[$e,1.3,.075],.018,L);for(const Oe of[.96,1.27])ht(qe,.028,.025,.063,$e,Oe,.05,L,!1)}function U(){re[0].rotation.y=-Math.PI*.49,re[1].rotation.y=Math.PI*.49}U();const oe=Ae/2-Xe;for(const ie of[-1,1])ht(w,oe-.035,ft,.049,ie*(Xe+oe/2),ft/2,0,se,!1),ht(w,.063,q,.094,ie*Ae/2,q/2,0,L,!1),ht(w,.061,ft,.097,ie*(Xe+.04),ft/2,0,L,!1);const ee=q-ft;ht(w,Ae,ee,.06,0,ft+ee/2,0,se,!1);for(let ie=1;ie<4;ie++)ht(w,.052,ee,.1,-Ae/2+Ae*ie/4,ft+ee/2,.01,L,!1);for(let ie=0;ie<=3;ie++)ht(w,Ae,.055,.1,0,ft+ee*ie/3,.01,L,!1);const Pe=Math.min(.53,ee*.29);ht(w,2*Xe,Pe,.075,0,ft+Pe/2+.09,.058,H);{const ie=2*Xe-.045,qe=Pe-.03,Ce=zo(w,{width:ie,height:qe,x:0,y:ft+Pe/2+.09,z:.099,color:f}),je=Ce.material.map.image,$e=je.getContext("2d"),Oe=je.width,Mt=Oe*qe/ie;$e.save(),$e.scale(1,je.height/Mt),$e.fillStyle=f,$e.fillRect(0,0,Oe,Mt),Ba($e,Oe*.17,Mt*.5,Mt*.68),$e.fillStyle="#fff",$e.textAlign="left",$e.textBaseline="middle",$e.font=`800 ${Mt*.62}px Arial`,$e.fillText("SENATI",Oe*.34,Mt*.53,Oe*.58),$e.restore(),Ce.material.map.needsUpdate=!0}const de=ve+.045,Ie=fe-de,b=de+Ie*.5,R=Math.min(1.05,Ie*.085),z=At-.22,j=z*.6,G=new Ct;G.name="Muro azul y directorio de escuelas",i.add(G);const $=De-Math.min(d(2.3),De-ot-1),x=De+.1-$,_=$+x/2;ht(G,x,z,b-R/2-de,_,z/2,(de+b-R/2)/2,We),ht(G,x,z,fe-b-R/2,_,z/2,(fe+b+R/2)/2,We),ht(G,x,j,R,_,j/2,b,We),ht(G,.09,z-j,R,$+.55,(j+z)/2,b,P),ue.push({x0:$,x1:De,z0:de,z1:fe}),ht(G,.28,z,ge-Qe,De-.04,z/2,(ge+Qe)/2,S);const D=(b-R/2-de)*.91;zo(G,{width:D,height:z*.69,x:$-.014,y:z*.6,z:de+D*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const J=De-ot,B=new Ct;B.name="Vuelos, barandas y paños azules del lateral",e.add(B);const V=[At,o*1.72,o*3.52];for(const ie of V){if(ie>=g-.55||ie===At)continue;if(ie>o*2.5){const Oe=J-.9;ht(B,Oe,.3,pe,De+.1-Oe/2,ie,ke,Fe),ht(B,Oe,.055,pe,De+.1-Oe/2,ie-.18,ke,We);continue}const qe=At-.22,Ce=ie-.2,je=ot+.3;ht(B,De+.1-je,Ce-qe,pe,(De+.1+je)/2,(Ce+qe)/2,ke,S),ht(B,De+.1-je,.07,pe,(De+.1+je)/2,qe-.03,ke,T);const $e=je+.08;for(const Oe of[Ce+.32,Ce+.55])hi(B,[$e,Oe,Qe+.12],[$e,Oe,fe-.12],.024,L);for(let Oe=0;Oe<=16;Oe++){const Mt=Qe+.12+(pe-.24)*Oe/16;hi(B,[$e,Ce,Mt],[$e,Ce+.58,Mt],.027,L)}}const X=o*1.72-.2,he=Math.min(g-.55,o*3.52-.33);if(he>X){const ie=he-X,qe=(he+X)/2,Ce=b-R/2-de,je=fe-(b+R/2);ht(B,.3,ie,Ce,De-.22,qe,de+Ce/2,We),ht(B,.3,ie,je,De-.22,qe,fe-je/2,We),ht(B,.09,ie,R,De+.03,qe,b,P);const $e=de-Qe,Oe=Nt(new pt(u).multiplyScalar(.4),.95);ht(B,.12,ie,$e,De+.05,qe,Qe+$e/2,Oe);const Mt=Math.min(1.3,J-.4),gt=4,St=y=>Qe+$e*y/gt,Je=y=>X+ie*y/gt,_e=[[Qe,X],[de,X]];for(let y=gt-1;y>=0;y--)_e.push([St(y+1),Je(y+1)],[St(y),Je(y+1)]);Qi(B,"Escalera de concreto pegada a la pared sobre la puerta",De+.1-Mt,De+.1,_e,Nt(new pt(u).multiplyScalar(.5),.95));const ze=Nt(new pt(u).lerp(new pt("#e4e0d8"),.35),.97);ze.map=S.map;for(let y=1;y<=gt;y++){const C=(St(y)+St(y-1))/2,Y=$e/gt;ht(B,Mt+.22,.1,Y+.08,De+.1-(Mt+.22)/2,Je(y)+.05,C,ze,!1),ht(B,.1,.26,Y,De+.1-Mt-.12,Je(y)-.1,C,Nt(new pt(u).multiplyScalar(.62),.95),!1),ht(B,.05,ie/gt-.3,Y-.04,De+.1-Mt-.1,Je(y)-.28-(ie/gt-.3)/2,C,T,!1)}}ht(B,.24,g-he,pe,De+.06,(g+he)/2,ke,S);for(const ie of[o*3.98,o*4.62]){if(ie>=g-.65)continue;const qe=12,Ce=pe/qe,je=o*.3;for(let $e=0;$e<qe;$e++){const Oe=Qe+($e+.5)*Ce;ht(B,.085,je,Ce-.05,De-.25,ie,Oe,ne[$e%ne.length],!1),ht(B,.12,je,.055,De-.29,ie,Oe+Ce/2,T,!1)}for(const $e of[-1,1])ht(B,.14,.08,pe,De-.3,ie+$e*je/2,ke,T,!1)}Ne();function Ne(){const ie=new Ct;ie.name="Fachada SENATI · volúmenes de la referencia",i.add(ie);const qe=Nt("#d9dcda",.78),Ce=Nt("#b4b8b6",.85),je=De-ot,$e=o*1.02,Oe=g-$e/2+.4,Mt=je+1.35,gt=De-Mt/2+.1;ht(ie,Mt,$e,pe*.97,gt,Oe,ke,qe);for(let F=1;F<12;F++)ht(ie,.025,$e-.12,.05,gt-Mt/2-.012,Oe,ke+pe*.97*(F/12-.5),Ce,!1);const St=g-o*.82;Qi(ie,"Cierre superior del paño derecho",De+.9,De+1.25,[[fe,St-.1],[ye(1,St),St-.1],[ye(1,g),g+.2],[fe,g+.2]],S);const Je=Math.min(m(3.5),pe*.27),_e=g+o*.86,ze=De+.8,y=ot-1.45,C=Fe.clone();C.color.multiplyScalar(1.08),ht(ie,ze-y,_e+1.35,Je,(ze+y)/2,(_e-1.35)/2,fe+Je/2-.12,C),ue.push({x0:y,x1:ot,z0:fe-.12,z1:fe+Je-.12});for(let F=0;F<6;F++){const K=Qe-m(2.6)+F*(pe+m(1.6))/6;hi(ie,[ot+.35,g,K],[ot+.35,g+1.55,K],.03,L),ht(ie,.22,.24,.3,ot+.28,g+1.6,K,T)}const Y=Math.min(m(2.7),pe*.2),k=o*1.18,W=.55,Q=(F,K,te,le,Te,we,He,tt)=>{const xt=zo(ie,{width:K,height:te,x:le,y:Te,z:we,rotation:He,color:tt}),yt=xt.material.map.image,ct=yt.getContext("2d"),it=yt.width,wt=it*te/K;ct.save(),ct.scale(1,yt.height/wt),ct.fillStyle=tt,ct.fillRect(0,0,it,wt),Ba(ct,it*.22,wt*.075,it*.17),ct.fillStyle="#fff",ct.textAlign="left",ct.textBaseline="middle",ct.font=`800 ${it*.14}px Arial`,ct.fillText("SENATI",it*.35,wt*.075,it*.55),ct.textAlign="center",ct.font=`800 ${it*.13}px Arial`,F.forEach((Ze,Ke)=>ct.fillText(Ze,it*.5,wt*(.18+.095*Ke),it*.9)),ct.fillStyle="#35b8e8",ct.fillRect(it*.08,wt*.43,it*.84,wt*.012);for(let Ze=0;Ze<7;Ze++)ct.fillRect(it*.12,wt*(.5+.06*Ze),it*(.76-.07*(Ze%3)),wt*.009);ct.restore(),xt.material.map.needsUpdate=!0,xt.name="Banderola · "+F.join(" ");const dt={x:Math.sin(He),z:Math.cos(He)},bt={x:Math.cos(He),z:-Math.sin(He)},Ee=ht(ie,K+.1,te+.1,.12,le-dt.x*.07,Te,we-dt.z*.07,L);Ee.rotation.y=He;for(const Ze of[-.32,.32])for(const Ke of[-.3,.3]){const ut=le+bt.x*K*Ke,rt=we+bt.z*K*Ke;hi(ie,[ut-dt.x*.12,Te+te*Ze,rt-dt.z*.12],[ut-dt.x*W,Te+te*Ze,rt-dt.z*W],.035,L)}};Q(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],Y,k,ot-W,k/2+.62,Qe-Y/2-m(.35),-Math.PI/2,"#0b3f9c"),Q(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,je*.8),k*.9,ot+(De-ot)*.42,k*.45+.62,Qe+W,0,"#0a6f9e")}const xe=1.35,at=-.012,st=ye(-1,0)-.86,Et=ye(1,0)+.86,Tt=(ie,qe,Ce,je,$e,Oe,Mt=at)=>{const gt=ht(i,Ce-qe,xe+Mt,$e-je,(qe+Ce)/2,(Mt-xe)/2,(je+$e)/2,Oe);gt.name=ie};Tt("Relleno de la base",De,E+.3,st+.2,Et-.2,S,-.4),Tt("Base del paño izquierdo",ot+.02,De,st+.2,Qe,S),Tt("Base del paño derecho",ot+.02,De,fe,Et-.2,S);for(const[ie,qe]of[[st-.08,st+.22],[Et-.22,Et+.08]])Tt("Muro azul de la base",ot,E+.55,ie,qe,A,.1);Tt("Muro azul del extremo",E+.25,E+.55,st+.22,Et-.22,A,.1);for(let ie=0;ie<a;ie++){const qe=Ue(-1,ie)-.2,Ce=Ue(1,ie)+.2,je=Me(ie);ht(e,.43,o,Ce-qe,je+.115,ie*o+o/2,(qe+Ce)/2,S),ht(e,.9,o*.26,Ce-qe+.5,je+.1,ie*o+o*.87,(qe+Ce)/2,S)}const Dt=(()=>{const ie=new Ct;ie.name="Posterior V17 · volúmenes y portal abierto",e.add(ie);const qe=E,Ce=nt=>qe+d(nt),je=m,$e=g,Oe=o,Mt=Nt("#eaeae4",.78),gt=Nt("#f3f4f0",.66),St=Nt("#BFA78F",.91),Je=Nt("#8A7B6E",.96),_e=wh();St.map=Je.map=_e,St.bumpMap=Je.bumpMap=_e,St.bumpScale=.045,Je.bumpScale=.035;const ze=Nt("#0047AB",.62),y=Nt("#162631",.26,.23),C=Nt("#17467A",.21,.2),Y=new Wn({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:Yt}),k=(nt,Ht,jt,ln,cn,un,wn,An,Zn=!0)=>{const ci=ht(ie,jt-Ht,cn-ln,wn-un,(Ht+jt)/2,(ln+cn)/2,(un+wn)/2,An,Zn);return ci.name=nt,ci},W=(nt,Ht,jt,ln,cn,un,wn,An)=>{const Zn=k(nt,Ht,jt,ln,cn,un,wn,An);return cn>1&&ue.push({x0:Ht,x1:jt,z0:un,z1:wn}),Zn},Q=Ce(10),F=Q-4,K=F-.24,te=Q-.7,le=te-1.35,Te=Q+3.2,we=je(-14.6);for(const nt of[1,-1]){const Ht=nt>0?je(14.65):we,jt=ye(nt,0),ln=ye(nt,$e),cn=nt>0?le-.18:F;Qi(ie,nt>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",Ce(-4.1),cn,[[Ht,0],[jt,0],[ln,$e+.12],[Ht,$e+.12]],St),ue.push({x0:Ce(-4.1),x1:cn,z0:Math.min(Ht,jt),z1:Math.max(Ht,jt)})}W("Aleta azul SENATI",Ce(-.2),le,0,$e+2.85,je(12.7),je(15.05),ze);function He({name:nt,x0:Ht,x1:jt,y0:ln,y1:cn,z0:un,z1:wn,winY0:An,winY1:Zn,count:ci,gap:qi,material:In,glass:gs=y}){const mi=jt-.24,au=(wn-un)/ci;k(nt+" · fondo",Ht,mi,ln,cn,un,wn,In),k(nt+" · antepecho",mi,jt,ln,An,un,wn,In),k(nt+" · dintel",mi,jt,Zn,cn,un,wn,In);for(let jr=0;jr<ci;jr++){const ll=un+jr*au,lu=ll+au,cu=ll+qi/2,uu=lu-qi/2;k(nt+" · machón",mi,jt,An,Zn,ll,cu,In),k(nt+" · ventana "+(jr+1),mi+.025,mi+.065,An+.035,Zn-.035,cu+.035,uu-.035,gs,!1),k(nt+" · machón",mi,jt,An,Zn,uu,lu,In)}}const tt=je(6.9),xt=je(12.2);for(let nt=0;nt<2;nt++)He({name:"Bloque blanco inferior N"+(nt+1),x0:Ce(.05),x1:te,y0:nt*Oe,y1:(nt+1)*Oe,z0:tt,z1:xt,winY0:nt*Oe+Oe*.3,winY1:nt*Oe+Oe*.72,count:1,gap:(xt-tt)*.58,material:Mt});ue.push({x0:Ce(.05),x1:te,z0:tt,z1:xt});const yt=je(.65),ct=je(12.55),it=$e-.13,wt=$e-Oe*1.85;He({name:"Voladizo superior blanco",x0:Ce(-.85),x1:Te,y0:wt,y1:it,z0:yt,z1:ct,winY0:wt+Oe*.47,winY1:wt+Oe*.88,count:7,gap:(ct-yt)/7*.48,material:Mt}),k("Sofito del gran voladizo blanco",Q,Te-.015,wt-.1,wt-.008,yt,ct,gt),k("Paño oscuro bajo voladizo blanco",Ce(.1),le-.28,2*Oe,wt-.11,tt,xt,y);for(const nt of[2*Oe+.11,2*Oe+.61])k("Baranda de bloque blanco",te-.1,te-.055,nt,nt+.045,tt,xt,L,!1);for(let nt=tt+.12;nt<xt;nt+=.9)k("Poste de baranda de bloque blanco",te-.12,te-.045,2*Oe,2*Oe+.66,nt,nt+.045,L,!1);for(let nt=1;nt<7;nt++)k("Junta de revestimiento blanco",Te+.002,Te+.008,wt+Oe*.91,it-.08,yt+(ct-yt)*nt/7-.009,yt+(ct-yt)*nt/7+.009,gt,!1);const dt=je(-9.65),bt=je(-1.1),Ee=(dt+bt)/2,Ze=bt-dt,Ke=Math.min(Oe*2-.18,$e*.45),ut=Q+.55,rt=ut-3.5,Ft=Ce(.65),Rt=m(.56),Vt=je(-10.65),xn=je(.6);W("Jamba estructural posterior derecha",Ce(-.25),Q,0,Ke,Vt,dt-Rt,St),W("Jamba estructural posterior izquierda",Ce(-.25),Q,0,Ke,bt+Rt,xn,St);for(const[nt,Ht,jt]of[["derecha",dt-Rt,dt],["izquierda",bt,bt+Rt]])W("Marco blanco lateral "+nt,Ft,ut,0,Ke+.38,Ht,jt,gt);k("Gran marquesina de concreto",rt-.65,ut+.22,Ke,Ke+.55,dt-Rt,bt+Rt,St),k("Sofito blanco del portal",rt-.65,ut+.2,Ke-.065,Ke-.008,dt-Rt,bt+Rt,gt,!1),k("Cielo raso del portal",Ft,rt-.65,Ke-.09,Ke,dt,bt,Mt),k("Pavimento del vestíbulo",Ft,ut+.22,-.09,.035,dt-Rt,bt+Rt,Mt,!1);const Jt=[.035,Math.min(2.5,Ke*.32),Ke*.53,Ke*.765,Ke-.025],$t=Ze/4;for(let nt=0;nt<4;nt++)for(let Ht=0;Ht<4;Ht++){const jt=dt+Ht*$t,ln=jt+$t,cn=Jt[nt]+.055,un=Jt[nt+1]-.055,wn=k("Mampara posterior "+(nt+1)+"×"+(Ht+1),rt-.035,rt+.015,cn,un,jt+.055,ln-.055,nt===0?Y:nt===1&&Ht%2===0?C:Ht===1?y:C,!1);nt===0&&[1,2].includes(Ht)&&(wn.name+=" · hoja corrediza")}for(let nt=0;nt<=4;nt++)k("Montante aluminio",rt+.025,rt+.13,Jt[0],Ke,dt+$t*nt-.045,dt+$t*nt+.045,L,!1);for(const nt of Jt)k("Travesaño aluminio",rt+.025,rt+.13,nt-.035,nt+.035,dt,bt,L,!1);for(const nt of[Ee-.22,Ee+.22])k("Tirador de puerta",rt+.15,rt+.22,.92,1.52,nt-.027,nt+.027,L,!1);k("Carril de puertas corredizas",rt-.12,rt+.2,Jt[1]-.045,Jt[1]+.045,dt+$t,bt-$t,L,!1),k("Fondo del vestíbulo posterior",Ft,Ft+.2,0,Ke-.09,dt,bt,Nt("#364954",.85),!1);const jn=new dn({color:"#fff4d9"});for(const nt of[Ee-$t,Ee,Ee+$t])k("Luz de vestíbulo",Ft+.55,rt-.8,Ke-.15,Ke-.11,nt-.12,nt+.12,jn,!1);const Yn=Ke+.55,Xi=Math.max(Yn+.9,$e-Oe*1.72);k("Cuerpo beige del logotipo SENATI",Ce(-.3),Q,Yn,Xi,Vt,xn,St),k("Remate vertical del cuerpo central",Ce(-.3),Q,Xi,$e,Vt,xn,St);const Hr=je(-14.6),Gr=Vt;W("Zócalo del ala posterior derecha",Ce(-.3),F,0,Oe,Hr,Gr,St);for(let nt=1;nt<a;nt++){const Ht=nt*Oe,jt=(nt+1)*Oe,ln=K-nt*.1;He({name:"Concreto escalonado alto "+nt,x0:Ce(-.3),x1:ln,y0:Ht,y1:jt,z0:Hr,z1:Gr,winY0:Ht+Oe*.27,winY1:Ht+Oe*.66,count:2,gap:(Gr-Hr)*.07,material:St,glass:nt===a-2?C:y}),k("Fascia de concreto "+nt,ln,F,jt-.21,jt,Hr,Gr,Je)}for(let nt=Yn+Oe;nt<$e-.2;nt+=Oe)k("Junta horizontal de concreto",Q+.003,Q+.009,nt,nt+.023,Vt+.05,xn-.05,Je,!1);function iu(nt,Ht,jt,ln,cn,un,wn=[]){const An=new Vi;Ht.forEach(([qi,In],gs)=>gs?An.lineTo(qi*cn,In*un):An.moveTo(qi*cn,In*un)),An.closePath();for(const qi of wn){const In=new Ua;qi.forEach(([gs,al],mi)=>mi?In.lineTo(gs*cn,al*un):In.moveTo(gs*cn,al*un)),In.closePath(),An.holes.push(In)}const Zn=new wi(An,{depth:.1,bevelEnabled:!1});Zn.rotateY(Math.PI/2);const ci=new Ye(Zn,gt);ci.position.set(Q+.035,ln,jt),ci.name=nt,ci.castShadow=!0,ie.add(ci)}const Ks=Xi-Yn,ed=Yn+Ks*.7,td=Math.min(m(2.7),Ks*.56),nd=Ks*.44;iu("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],Ee,ed,td,nd);const id={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},sd=Math.min(m(6.8),Ze*.83),su=sd/7.1,rd=Math.min(Oe*.45,Ks*.27);[..."SENATI"].forEach((nt,Ht)=>iu("Letra "+nt,id[nt].map(([jt,ln])=>[jt-.5,ln-.5]),Ee+(2.5-Ht)*su*1.18,Yn+Ks*.245,su,rd,nt==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const Qs=je(-15.1),er=je(12.25),ms=Math.min(2.65,Oe*.73),Wr=$e+.4+ms/2,Xr=Q+.35,ru=er-Qs;k("Cartel azul posterior completo",Xr-.22,Xr,Wr-ms/2,Wr+ms/2,Qs,er,ze);const Tn=document.createElement("canvas");Tn.width=3072,Tn.height=Math.round(Tn.width*ms/ru);const Pi=Tn.getContext("2d");Pi.fillStyle="#0047AB",Pi.fillRect(0,0,Tn.width,Tn.height),Pi.fillStyle="#fff",Pi.font=`700 ${Math.floor(Tn.height*.38)}px Arial`,Pi.textBaseline="middle",Pi.textAlign="center",Pi.fillText("Excelencia en",Tn.width/2,Tn.height*.28,Tn.width*.93),Pi.fillText("Formación Tecnológica",Tn.width/2,Tn.height*.72,Tn.width*.93);const ou=new Mn(Tn);ou.colorSpace=Xt;const qr=new Ye(new rn(ru-.06,ms-.06),new dn({map:ou}));qr.name="Texto posterior completo",qr.rotation.y=Math.PI/2,qr.position.set(Xr+.018,Wr,(Qs+er)/2),ie.add(qr);for(const nt of[Qs+.3,er-.3,(Qs+er)/2])hi(ie,[Ce(.7),$e+.18,nt],[Xr-.23,Wr-ms*.34,nt],.09,O);return ue.push({x0:Ce(-.25),x1:rt+.03,z0:dt,z1:bt}),{baseX:Ce(-.35),frontX:Math.max(ut+.22,te,Q),lowFace:te,logoFace:Q,cantFace:Te,wingFace:F,blueFace:le,doorX:rt,doorZ:Ee,doorZ0:dt,doorZ1:bt,z0:ye(-1,0),z1:ye(1,0),leftBlockZ:je(9.5)}})(),Bt=De-.06,_t=E+1.35;return ht(n,_t-Bt,.45,Ue(1,a-1)-Ue(-1,a-1)+1,(Bt+_t)/2,g+.15,(Ue(1,a-1)+Ue(-1,a-1))/2,N),{entry:{side:"left",x:De,z:Se,halfWidth:Xe,frontZ:h,approach:{x:ot-d(6.6),z:Se,yaw:-Math.PI/2}},entranceLayout:{westX:ot,blueX:$,recessStart:Qe,recessEnd:fe,blueStart:de,doorX:De,doorZ:Se,halfWidth:Xe},rightBoundary:E+.7,obstacles:ue,rear:Dt,setDoorOpen:U}}function Ah({shell:i,envelope:e,roof:t,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const o of[i,e])o.traverse(a=>{a.isMesh&&a.userData.originalMaterial&&(a.material=s==="transparente"?a.userData.ghostMaterial:a.userData.originalMaterial)});i.visible=s!=="estructura",e.visible=s!=="estructura",n.visible=s!=="exterior",t.visible=!!r&&s!=="estructura"}function yv(i,e,t){const n=r=>({...r,x0:e(r.x0),x1:e(r.x1),z0:t(r.z0),z1:t(r.z1)}),s=r=>({...r,x:e(r.x),xMin:e(r.xMin),xMax:e(r.xMax),zTop:t(r.zTop),zBottom:t(r.zBottom),...r.accessZ===void 0?{}:{z:t(r.z),accessZ:t(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:e(r.x),z:t(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function Nv(i,{width:e=cc,depth:t=uc,levelHeight:n=dx,levels:s=6,mode:r="exterior",roofVisible:o=!1,facadeColor:a="#988e83",signColor:h="#1251cb"}={}){const c=new Ct;c.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(c);const{x:l,z:u}=px(e,t);c.scale.set(1,1,1);const f=U=>U*l,d=U=>U*u,m=yv(Ei,f,d),g=Gf.map(U=>({...U,x0:f(U.x0),x1:f(U.x1),z0:d(U.z0),z1:d(U.z1)})),v=vx.map(U=>({...U,x:f(U.x),z:d(U.z)})),p=xx.map(U=>({axis:U.axis,x0:f(U.x0),x1:f(U.x1),z0:d(U.z0),z1:d(U.z1)})),M=_x.map(U=>({...U,x:f(U.x),xMin:f(U.xMin),xMax:f(U.xMax),zTop:d(U.zTop),zBottom:d(U.zBottom)})),E=$c.map(U=>({...U,x:f(U.x),xMin:f(U.xMin),xMax:f(U.xMax),z:d(U.z),zTop:d(U.zTop),zBottom:d(U.zBottom),accessZ:d(U.accessZ)})),S=E[0],N=gx.map(U=>({...U,x0:f(U.x0),x1:f(U.x1),z0:d(U.z0),z1:d(U.z1)})),P=new Ct;P.name="Fachada",c.add(P);const O=new Ct;O.name="Soportes inclinados visibles",c.add(O);const L=new Ct;L.name="Muros envolventes",c.add(L);const T=new Ct;T.name="Losas esquemáticas (no verificadas)",c.add(T);const A=new Ct;A.name="Azotea",c.add(A);const H=new Ct;H.name="Acceso y entorno referencial",c.add(H);const ne=Nt(h,.48),se=new Wn({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:Yt}),ce=n*s,ue={left:f(-13.02*56/34),right:f(14.48*56/34),back:d(-8.7*38/20),front:d(8.7*38/20)},me=Math.max(t/2-2.2,ue.front+.2),Le=Math.min(-t/2+1.16,ue.back-.2),ae=Sv({shell:P,envelope:L,structure:O,roof:A,width:e,depth:t,levelHeight:n,levels:s,front:me,back:Le,walkBounds:ue,facadeColor:a,signColor:h}),ye=new en({color:16777215,roughness:.82,map:_v()}),Ue=Nt(5268851,.58,.26),Ge=Nt(15001835,.63),Me=Nt(15921386,.88),De=Nt(16317179,.43),ot=Nt(9727050,.77);Nt(4685223,.73);const Qe=Nt(5465979,.34,.62),fe=new Ct;fe.name="Dos escaleras · comunicación vertical",T.add(fe);const pe=new Ct;pe.name="Ascensor didáctico · cabina y puertas",T.add(pe);const ke=[],Se=Array.from({length:s},()=>[]),Xe=.12,ft=n-.17,At=[...M.map(U=>({x0:U.xMin,x1:U.xMax,z0:U.zTop,z1:U.zBottom})),...E.map(U=>({x0:U.xMin,x1:U.xMax,z0:U.zTop,z1:U.zBottom}))];function q(U,oe){const ee=m.atrium,Pe={x0:ee.x0,x1:ee.x1,z0:ee.z0,z1:ee.z1},de=oe?[...At,Pe,...Math.abs(U-n)<.001?m.stairs.map(R=>({x0:R.xMin,x1:R.xMax,z0:R.zTop,z1:R.zBottom})):[]]:[],Ie=[ue.left,ue.right,...oe?de.flatMap(R=>[R.x0,R.x1]):[]].sort((R,z)=>R-z),b=[ue.back,ue.front,...oe?de.flatMap(R=>[R.z0,R.z1]):[]].sort((R,z)=>R-z);for(let R=0;R<Ie.length-1;R++)for(let z=0;z<b.length-1;z++){const j=Ie[R],G=Ie[R+1],$=b[z],x=b[z+1],_=(j+G)/2,D=($+x)/2;oe&&de.some(J=>_>J.x0&&_<J.x1&&D>J.z0&&D<J.z1)||G-j<.01||x-$<.01||ht(T,G-j,.15,x-$,_,U,($+x)/2,ye,!1)}}const Ae=(U,oe,ee,Pe,de,Ie=ft)=>{Pe-ee>.04&&ht(U,Xe,Ie,Pe-ee,oe,de+Ie/2,(ee+Pe)/2,Me,!1)},ge=(U,oe,ee,Pe,de,Ie=ft)=>{Pe-ee>.04&&ht(U,Pe-ee,Ie,Xe,(ee+Pe)/2,de+Ie/2,oe,Me,!1)};function ve(U,oe="#24527a"){const ee=document.createElement("canvas");ee.width=1024,ee.height=192;const Pe=ee.getContext("2d");Pe.fillStyle=oe,Pe.fillRect(0,0,ee.width,ee.height),Pe.fillStyle="#fff",Pe.textAlign="center",Pe.textBaseline="middle",Pe.font="bold 79px Arial",Pe.fillText(U,512,96,996);const de=new Mn(ee);return de.colorSpace=Xt,new dn({map:de,side:Yt})}function be(U,oe,ee,Pe,de=2.7,Ie="#24527a",b=.06){const R=new Ye(new rn(de,.36),ve(oe,Ie));R.rotation.x=-Math.PI/2,R.position.set(ee,b,Pe),U.add(R)}function Re(U,oe,ee,Pe){const de=.72*l,Ie=2*de-.04,b=new Ct;b.position.set(oe.x-de+.02,Pe,oe.z),U.add(b),ht(b,Ie,2.4,.052,Ie/2,1.22,0,oe.kind==="bathroom"?Me:se,!1),ht(b,.04,2.4,.07,Ie-.02,1.22,0,Qe,!1),ke.push({floor:ee,id:oe.id,label:oe.label,x:oe.x,z:oe.z,side:"z",pivot:b,rotation:(oe.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:de}),ge(U,oe.z,oe.x-de,oe.x+de,Pe+2.44,Math.max(.05,ft-2.44))}function Fe(U,oe,ee,Pe,de,Ie){const b=Ie("#506573",.58,.26);function R(z,j,G,$){de(U,z,1.05,j,G,Pe+.6,$,b,!1),ee.push({x0:G-z/2,x1:G+z/2,z0:$-j/2,z1:$+j/2})}for(const z of oe){for(const j of[z.xMin-.07,z.xMax+.07])R(.1,z.zBottom-z.zTop,j,(z.zTop+z.zBottom)/2);R(z.xMax-z.xMin+.2,.1,z.x,z.zBottom+.07)}}function We(U,oe,ee,Pe,de,Ie,b,R,z){const j=R("#f7f8f4",.34),G=R("#b8d7db",.67),$=R("#e0e7e8",.81),x=R("#7a8994",.45,.35);function _(D,J,B,V,X,he,Ne){b(U,D,J,B,V,de+X,he,Ne,!1),Pe.push({x0:V-D/2,x1:V+D/2,z0:he-B/2,z1:he+B/2})}for(const D of oe){const J=(D.x0+D.x1)/2,B=(D.z0+D.z1)/2,V=D.x1-D.x0,X=D.z1-D.z0,he=D.side==="upper"?-1:1,Ne=he<0?D.z0:D.z1;b(U,V-.16,.018,X-.16,J,de+.09,B,G,!1),z(U,D.label,J,B,Math.min(V-.3,3.2),"#17677b",de+.113);const xe=Ne-he*.83;for(const at of[-V*.24,V*.24]){const st=J+at;_(.48,.39,.66,st,.25,xe,j),_(.48,.44,.22,st,.65,xe+he*.25,j),b(U,.44,.045,.46,st,de+.48,xe-he*.05,j,!1)}_(.1,2.02,Math.min(2,X*.27),J,1.02,Ne-he*Math.min(1,X*.135),$);for(const at of[B-.55,B+.55]){const st=D.x0+.43;_(.64,.1,.78,st,.82,at,j),_(.28,.65,.26,st,.41,at,j),b(U,.045,.19,.045,st-.16,de+.96,at,x,!1)}b(U,.035,.8,1.65,D.x0+.07,de+1.49,B,x,!1)}for(const D of ee){for(const J of[D.xMin-.075,D.xMax+.075])_(.12,Ie-.17,D.zBottom-D.zTop,J,(Ie-.17)/2,(D.zTop+D.zBottom)/2,$);z(U,D.name,D.x,D.zBottom+.85,3.25,"#20684b",de+.101),z(U,"ESCALERA / SALIDA",D.x,D.zTop-.85,3.1,"#20684b",de+.101)}}for(let U=0;U<s;U++){const oe=U*n;q(oe,U!==0);const ee=new Ct;ee.name=`Planta ${U+1} · salas, pasillos, dos escaleras y ascensor`,T.add(ee);const Pe=U===0?m.rooms:g,de=U===0?m.bathrooms:N,Ie=U===0?m.stairs:M,b=U===0?m.elevators:E;for(const R of U===0?m.walls:p)R.axis==="z"?ge(ee,R.z0,R.x0,R.x1,oe):Ae(ee,R.x0,R.z0,R.z1,oe),Se[U].push({x0:Math.min(R.x0,R.x1)-.11,x1:Math.max(R.x0,R.x1)+.11,z0:Math.min(R.z0,R.z1)-.11,z1:Math.max(R.z0,R.z1)+.11});for(const R of b)Se[U].push({x0:R.xMin-.12,x1:R.xMin+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMax-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zTop+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zBottom-.12,z1:R.zBottom+.12});for(const R of U===0?m.doors:v)Re(ee,R,U,oe);U!==0&&We(ee,de,Ie,Se[U],oe,n,ht,Nt,be);for(const R of Pe){const z=(R.x0+R.x1)/2,j=(R.z0+R.z1)/2;if(U!==0&&be(ee,`${U+1} · ${R.label}`,z,j,Math.min(2.8,R.x1-R.x0-.2),"#2e5680",oe+.09),R.pcs){const G=z+(R.side==="lower"?-1.7*l:0),$=R.z0+.75;ht(ee,Math.min(1.6,R.x1-R.x0-.22),.8,.07,G,oe+1.69,R.z0+.18,De,!1),ht(ee,1.05,.08,.56,G,oe+.78,$,ot);for(const x of[-.44,.44])ht(ee,.07,.74,.45,G+x,oe+.39,$,ot,!1);Se[U].push({x0:G-.525,x1:G+.525,z0:$-.28,z1:$+.28})}}U!==0&&be(ee,"GALERÍA · PISO "+(U+1),0,d(5.55),4.1,"#246a61",oe+.092),U===1&&Fe(ee,m.stairs,Se[U],oe,ht,Nt);for(const R of b){be(ee,R.id.toUpperCase(),R.x,R.accessZ+.2,1.85,"#126f7a",oe+.075);const z=new Ye(new rn(1.65,.4),ve(R.id.toUpperCase()+" · "+(U+1),"#125b71"));z.position.set(R.x,oe+2.9,R.zBottom+.08),ee.add(z)}}yx({parent:T,levelHeight:n,levels:s,X:f,Z:d,floorWallBoxes:Se,put:ht,mat:Nt});for(const[U,oe,ee]of[...m.stairs.map(Pe=>[Pe,0,Math.min(1,s-1)]),...M.map(Pe=>[Pe,1,s-1])]){const de=(U.zBottom-U.zTop)/21;for(let Ie=oe;Ie<ee;Ie++)for(let b=0;b<21;b++){const R=(b+1)*n/21,z=U.zBottom-(b+.5)*de;if(ht(fe,U.xMax-U.xMin-.16,.13,de+.02,U.x,Ie*n+R-.06,z,Ge,!1),b%4===0)for(const j of[U.xMin+.1,U.xMax-.1])hi(fe,[j,Ie*n+R+.06,z],[j,Ie*n+R+1.03,z],.019,Ue)}for(let Ie=oe;Ie<ee;Ie++)for(const b of[U.xMin+.1,U.xMax-.1])hi(fe,[b,Ie*n+1.11,U.zBottom],[b,(Ie+1)*n+1.11,U.zTop],.03,Ue)}for(const[U,oe,ee]of[...m.elevators.map(Pe=>[Pe,0,1]),...E.map(Pe=>[Pe,1,s])]){if(ee<=oe)continue;const Pe=(ee-oe)*n,de=(oe+ee)*n/2;for(const Ie of[U.xMin,U.xMax])ht(pe,.11,Pe,U.zBottom-U.zTop,Ie,de,(U.zBottom+U.zTop)/2,Qe,!1);ht(pe,U.xMax-U.xMin,Pe,.11,U.x,de,U.zTop,Qe,!1);for(let Ie=oe;Ie<ee;Ie++){const b=Ie*n;for(const R of[U.x-.5,U.x+.5])ht(pe,.96,2.48,.07,R,b+1.28,U.zBottom,se,!1);ht(pe,U.xMax-U.xMin,.12,.08,U.x,b+2.57,U.zBottom,Qe,!1),ht(pe,.14,.38,.1,U.xMax+.12,b+1.35,U.zBottom+.22,ne,!1)}}function mt(U,oe,ee){const Pe=ke.find(de=>de.floor===U&&de.id===oe);return Pe?(Pe.open=!!ee,Pe.pivot.rotation.y=Pe.open?Pe.rotation:0,!0):!1}const vt=M,I=S,w={left:f(-8.7*56/34),right:f(8.45*56/34),back:d(-3.15*38/20),front:d(2.3*38/20)},re=Tx(H,{width:e,depth:t*1.14,signColor:h,entrance:ae.entranceLayout,buildingObstacles:ae.obstacles,rear:ae.rear});for(const U of[P,L])U.traverse(oe=>{if(oe.isMesh&&oe.material){if(oe.position.y>ce+.45)return;oe.userData.originalMaterial=oe.material;const ee=oe.material.clone();ee.transparent=!0,ee.opacity=.2,ee.depthWrite=!1,oe.userData.ghostMaterial=ee}});return Ah({shell:P,envelope:L,roof:A,interior:T,mode:r,roofVisible:o}),{root:c,roof:A,shell:P,envelope:L,interior:T,structure:O,environment:H,campus:re,footprint:{left:ue.left,right:ae.rightBoundary,back:Le,front:me},classroomDoors:ke,setClassroomDoorOpen:mt,classroomBounds:w,scaleX:l,scaleZ:u,width:e,depth:t,setDoorOpen:ae.setDoorOpen,entry:ae.entry,stairs:vt[1],staircases:vt,elevator:I,elevators:E,rooms:g,bathrooms:N,ground:m,roomsByFloor:U=>U===0?m.rooms:g,stairsByFloor:U=>U===0?m.stairs:U===1?[...m.stairs,...M]:M,elevatorsByFloor:U=>U===0?m.elevators:E,firstFloorWalls:Se[0],floorWallBoxes:Se,firstFloorIsEV52:!0,walkBounds:{left:ue.left,right:ue.right,back:ue.back,front:ue.front},setMode(U,oe){Ah({shell:P,envelope:L,roof:A,interior:T,mode:U,roofVisible:oe})}}}export{px as $,ka as A,ri as B,pt as C,Tp as D,Yd as E,Fc as F,Ct as G,yp as H,ai as I,Or as J,fi as K,gc as L,Wn as M,Vi as N,wi as O,On as P,Zc as Q,wp as R,pf as S,Ur as T,Mn as U,Z as V,fx as W,dn as X,Fn as Y,Zt as Z,Pn as _,pc as a,Tv as a0,Sx as a1,nn as a2,Yc as a3,Sf as a4,ss as a5,Vc as a6,bv as a7,Iv as a8,wv as a9,vf as aa,Gd as ab,gf as ac,Ei as ad,Gf as ae,nu as af,Pv as ag,Kf as ah,Qf as ai,$f as aj,bh as ak,Mv as al,vv as am,mv as an,Cv as ao,jc as ap,Pp as aq,od as ar,ad as as,Ys as at,Ap as au,Fr as av,qn as aw,Xt as b,Oi as c,Yt as d,wr as e,dx as f,uc as g,cc as h,Ve as i,Av as j,Rv as k,zf as l,Uv as m,en as n,Ye as o,Cp as p,Dv as q,Lv as r,kt as s,gn as t,_f as u,Oc as v,rn as w,Rp as x,Nv as y,Qa as z};
