/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ld={ROTATE:0,DOLLY:1,PAN:2},cd={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Dh=0,ic=1,Ih=2,vc=1,_c=2,ci=3,pi=0,gn=1,kt=2,dn=0,is=1,Ho=2,sc=3,rc=4,Mc=5,Hn=100,Lh=101,Uh=102,zh=103,Nh=104,Ns=200,Fh=201,Oh=202,Bh=203,Wo=204,Xo=205,qo=206,kh=207,jo=208,Vh=209,Gh=210,Hh=211,Wh=212,Xh=213,qh=214,Yo=0,Jo=1,Zo=2,rs=3,$o=4,Ko=5,Qo=6,ea=7,Ga=0,jh=1,Yh=2,Ai=0,Sc=1,yc=2,Ec=3,Ha=4,bc=5,Tc=6,wc=7,Ac=300,os=301,as=302,Ar=303,ta=304,Fr=306,Tn=1e3,ki=1001,na=1002,Sn=1003,Jh=1004,xr=1005,Bn=1006,Bo=1007,Ti=1008,qn=1009,Rc=1010,Cc=1011,Ws=1012,Wa=1013,Vi=1014,Wn=1015,kn=1016,Xa=1017,qa=1018,ls=1020,Pc=35902,Dc=35899,Ic=1021,Lc=1022,Pn=1023,Xs=1026,cs=1027,ja=1028,Ya=1029,Uc=1030,Ja=1031,Za=1033,Mr=33776,Sr=33777,yr=33778,Er=33779,ia=35840,sa=35841,ra=35842,oa=35843,aa=36196,la=37492,ca=37496,ua=37808,ha=37809,fa=37810,da=37811,pa=37812,ma=37813,ga=37814,xa=37815,va=37816,_a=37817,Ma=37818,Sa=37819,ya=37820,Ea=37821,ba=36492,Ta=36494,wa=36495,Aa=36283,Ra=36284,Ca=36285,Pa=36286,Zh=3200,$h=3201,Or=0,Kh=1,bi="",Xt="srgb",Gi="srgb-linear",Rr="linear",Wt="srgb",Qi=7680,oc=519,Qh=512,ef=513,tf=514,zc=515,nf=516,sf=517,rf=518,of=519,Da=35044,af=35048,ac="300 es",ii=2e3,Cr=2001;class Hi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let pu=1234567;const Bs=Math.PI/180,Pr=180/Math.PI;function di(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function Lt(i,e,t){return Math.max(e,Math.min(t,i))}function Nc(i,e){return(i%e+e)%e}function ud(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function hd(i,e,t){return i!==e?(t-i)/(e-i):0}function br(i,e,t){return(1-t)*i+t*e}function fd(i,e,t,n){return br(i,e,1-Math.exp(-t*n))}function dd(i,e=1){return e-Math.abs(Nc(i,e*2)-e)}function pd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function md(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function gd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function xd(i,e){return i+Math.random()*(e-i)}function vd(i){return i*(.5-Math.random())}function _d(i){i!==void 0&&(pu=i);let e=pu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Md(i){return i*Bs}function Sd(i){return i*Pr}function yd(i){return(i&i-1)===0&&i!==0}function Ed(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function bd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Td(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),h=o(t/2),u=r((e+n)/2),l=o((e+n)/2),c=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*l,h*c,h*f,a*u);break;case"YZY":i.set(h*f,a*l,h*c,a*u);break;case"ZXZ":i.set(h*c,h*f,a*l,a*u);break;case"XZX":i.set(a*l,h*p,h*d,a*u);break;case"YXY":i.set(h*d,a*l,h*p,a*u);break;case"ZYZ":i.set(h*p,h*d,a*l,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ti(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const qs={DEG2RAD:Bs,RAD2DEG:Pr,generateUUID:di,clamp:Lt,euclideanModulo:Nc,mapLinear:ud,inverseLerp:hd,lerp:br,damp:fd,pingpong:dd,smoothstep:pd,smootherstep:md,randInt:gd,randFloat:xd,randFloatSpread:vd,seededRandom:_d,degToRad:Md,radToDeg:Sd,isPowerOfTwo:yd,ceilPowerOfTwo:Ed,floorPowerOfTwo:bd,setQuaternionFromProperEuler:Td,normalize:qt,denormalize:ti};class Xe{constructor(e=0,t=0){Xe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ks{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let h=n[s+0],u=n[s+1],l=n[s+2],c=n[s+3];const f=r[o+0],d=r[o+1],p=r[o+2],g=r[o+3];if(a===0){e[t+0]=h,e[t+1]=u,e[t+2]=l,e[t+3]=c;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=g;return}if(c!==g||h!==f||u!==d||l!==p){let x=1-a;const m=h*f+u*d+l*p+c*g,S=m>=0?1:-1,E=1-m*m;if(E>Number.EPSILON){const B=Math.sqrt(E),N=Math.atan2(B,m*S);x=Math.sin(x*N)/B,a=Math.sin(a*N)/B}const y=a*S;if(h=h*x+f*y,u=u*x+d*y,l=l*x+p*y,c=c*x+g*y,x===1-a){const B=1/Math.sqrt(h*h+u*u+l*l+c*c);h*=B,u*=B,l*=B,c*=B}}e[t]=h,e[t+1]=u,e[t+2]=l,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],h=n[s+1],u=n[s+2],l=n[s+3],c=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+l*c+h*d-u*f,e[t+1]=h*p+l*f+u*c-a*d,e[t+2]=u*p+l*d+a*f-h*c,e[t+3]=l*p-a*c-h*f-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,h=Math.sin,u=a(n/2),l=a(s/2),c=a(r/2),f=h(n/2),d=h(s/2),p=h(r/2);switch(o){case"XYZ":this._x=f*l*c+u*d*p,this._y=u*d*c-f*l*p,this._z=u*l*p+f*d*c,this._w=u*l*c-f*d*p;break;case"YXZ":this._x=f*l*c+u*d*p,this._y=u*d*c-f*l*p,this._z=u*l*p-f*d*c,this._w=u*l*c+f*d*p;break;case"ZXY":this._x=f*l*c-u*d*p,this._y=u*d*c+f*l*p,this._z=u*l*p+f*d*c,this._w=u*l*c-f*d*p;break;case"ZYX":this._x=f*l*c-u*d*p,this._y=u*d*c+f*l*p,this._z=u*l*p-f*d*c,this._w=u*l*c+f*d*p;break;case"YZX":this._x=f*l*c+u*d*p,this._y=u*d*c+f*l*p,this._z=u*l*p-f*d*c,this._w=u*l*c-f*d*p;break;case"XZY":this._x=f*l*c-u*d*p,this._y=u*d*c-f*l*p,this._z=u*l*p+f*d*c,this._w=u*l*c+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],h=t[9],u=t[2],l=t[6],c=t[10],f=n+a+c;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(l-h)*d,this._y=(r-u)*d,this._z=(o-s)*d}else if(n>a&&n>c){const d=2*Math.sqrt(1+n-a-c);this._w=(l-h)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+u)/d}else if(a>c){const d=2*Math.sqrt(1+a-n-c);this._w=(r-u)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(h+l)/d}else{const d=2*Math.sqrt(1+c-n-a);this._w=(o-s)/d,this._x=(r+u)/d,this._y=(h+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,h=t._y,u=t._z,l=t._w;return this._x=n*l+o*a+s*u-r*h,this._y=s*l+o*h+r*a-n*u,this._z=r*l+o*u+n*h-s*a,this._w=o*l-n*a-s*h-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const h=1-a*a;if(h<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const u=Math.sqrt(h),l=Math.atan2(u,a),c=Math.sin((1-t)*l)/u,f=Math.sin(t*l)/u;return this._w=o*c+this._w*f,this._x=n*c+this._x*f,this._y=s*c+this._y*f,this._z=r*c+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Q{constructor(e=0,t=0,n=0){Q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,h=e.w,u=2*(o*s-a*n),l=2*(a*t-r*s),c=2*(r*n-o*t);return this.x=t+h*u+o*c-a*l,this.y=n+h*l+a*u-r*c,this.z=s+h*c+r*l-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,h=t.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pl.copy(this).projectOnVector(e),this.sub(pl)}reflect(e){return this.sub(pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pl=new Q,mu=new Ks;class Dt{constructor(e,t,n,s,r,o,a,h,u){Dt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,u)}set(e,t,n,s,r,o,a,h,u){const l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=h,l[6]=n,l[7]=o,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],h=n[6],u=n[1],l=n[4],c=n[7],f=n[2],d=n[5],p=n[8],g=s[0],x=s[3],m=s[6],S=s[1],E=s[4],y=s[7],B=s[2],N=s[5],q=s[8];return r[0]=o*g+a*S+h*B,r[3]=o*x+a*E+h*N,r[6]=o*m+a*y+h*q,r[1]=u*g+l*S+c*B,r[4]=u*x+l*E+c*N,r[7]=u*m+l*y+c*q,r[2]=f*g+d*S+p*B,r[5]=f*x+d*E+p*N,r[8]=f*m+d*y+p*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],l=e[8];return t*o*l-t*a*u-n*r*l+n*a*h+s*r*u-s*o*h}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],l=e[8],c=l*o-a*u,f=a*h-l*r,d=u*r-o*h,p=t*c+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/p;return e[0]=c*g,e[1]=(s*u-l*n)*g,e[2]=(a*n-s*o)*g,e[3]=f*g,e[4]=(l*t-s*h)*g,e[5]=(s*r-a*t)*g,e[6]=d*g,e[7]=(n*h-u*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*o+u*a)+o+e,-s*u,s*h,-s*(-u*o+h*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ml.makeScale(e,t)),this}rotate(e){return this.premultiply(ml.makeRotation(-e)),this}translate(e,t){return this.premultiply(ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ml=new Dt;function lf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cf(){const i=Ia("canvas");return i.style.display="block",i}const gu={};function Dr(i){i in gu||(gu[i]=!0,console.warn(i))}function wd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const xu=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vu=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ad(){const i={enabled:!0,workingColorSpace:Gi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Wt&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Wt&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Dr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Dr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gi]:{primaries:e,whitePoint:n,transfer:Rr,toXYZ:xu,fromXYZ:vu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:Wt,toXYZ:xu,fromXYZ:vu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}const Bt=Ad();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let gs;class uf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gs===void 0&&(gs=Ia("canvas")),gs.width=e.width,gs.height=e.height;const s=gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ia("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ri(t[n]/255)*255):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Rd=0;class $a{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gl(s[o].image)):r.push(gl(s[o]))}else r=gl(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function gl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Cd=0;const xl=new Q;class xn extends Hi{constructor(e=xn.DEFAULT_IMAGE,t=xn.DEFAULT_MAPPING,n=ki,s=ki,r=Bn,o=Ti,a=Pn,h=qn,u=xn.DEFAULT_ANISOTROPY,l=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=di(),this.name="",this.source=new $a(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xl).x}get height(){return this.source.getSize(xl).y}get depth(){return this.source.getSize(xl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ac)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tn:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tn:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Ac;xn.DEFAULT_ANISOTROPY=1;class Yt{constructor(e=0,t=0,n=0,s=1){Yt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const h=e.elements,u=h[0],l=h[4],c=h[8],f=h[1],d=h[5],p=h[9],g=h[2],x=h[6],m=h[10];if(Math.abs(l-f)<.01&&Math.abs(c-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(l+f)<.1&&Math.abs(c+g)<.1&&Math.abs(p+x)<.1&&Math.abs(u+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(u+1)/2,y=(d+1)/2,B=(m+1)/2,N=(l+f)/4,q=(c+g)/4,F=(p+x)/4;return E>y&&E>B?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=N/n,r=q/n):y>B?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=N/s,r=F/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=q/r,s=F/r),this.set(n,s,r,t),this}let S=Math.sqrt((x-p)*(x-p)+(c-g)*(c-g)+(f-l)*(f-l));return Math.abs(S)<.001&&(S=1),this.x=(x-p)/S,this.y=(c-g)/S,this.z=(f-l)/S,this.w=Math.acos((u+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hf extends Hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new xn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new $a(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends hf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Fc extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ff extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ri{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zr.copy(n.boundingBox)),Zr.applyMatrix4(e.matrixWorld),this.union(Zr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),$r.subVectors(this.max,or),xs.subVectors(e.a,or),vs.subVectors(e.b,or),_s.subVectors(e.c,or),Di.subVectors(vs,xs),Ii.subVectors(_s,vs),qi.subVectors(xs,_s);let t=[0,-Di.z,Di.y,0,-Ii.z,Ii.y,0,-qi.z,qi.y,Di.z,0,-Di.x,Ii.z,0,-Ii.x,qi.z,0,-qi.x,-Di.y,Di.x,0,-Ii.y,Ii.x,0,-qi.y,qi.x,0];return!vl(t,xs,vs,_s,$r)||(t=[1,0,0,0,1,0,0,0,1],!vl(t,xs,vs,_s,$r))?!1:(Kr.crossVectors(Di,Ii),t=[Kr.x,Kr.y,Kr.z],vl(t,xs,vs,_s,$r))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const gi=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Zn=new Q,Zr=new ri,xs=new Q,vs=new Q,_s=new Q,Di=new Q,Ii=new Q,qi=new Q,or=new Q,$r=new Q,Kr=new Q,ji=new Q;function vl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ji.fromArray(i,r);const a=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),h=e.dot(ji),u=t.dot(ji),l=n.dot(ji);if(Math.max(-Math.max(h,u,l),Math.min(h,u,l))>a)return!1}return!0}const Pd=new ri,ar=new Q,_l=new Q;class Wi{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Pd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);const t=ar.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ar,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(_l)),this.expandByPoint(ar.copy(e.center).sub(_l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const xi=new Q,Ml=new Q,Qr=new Q,Li=new Q,Sl=new Q,eo=new Q,yl=new Q;class Br{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ml.copy(e).add(t).multiplyScalar(.5),Qr.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(Ml);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Qr),a=Li.dot(this.direction),h=-Li.dot(Qr),u=Li.lengthSq(),l=Math.abs(1-o*o);let c,f,d,p;if(l>0)if(c=o*h-a,f=o*a-h,p=r*l,c>=0)if(f>=-p)if(f<=p){const g=1/l;c*=g,f*=g,d=c*(c+o*f+2*a)+f*(o*c+f+2*h)+u}else f=r,c=Math.max(0,-(o*f+a)),d=-c*c+f*(f+2*h)+u;else f=-r,c=Math.max(0,-(o*f+a)),d=-c*c+f*(f+2*h)+u;else f<=-p?(c=Math.max(0,-(-o*r+a)),f=c>0?-r:Math.min(Math.max(-r,-h),r),d=-c*c+f*(f+2*h)+u):f<=p?(c=0,f=Math.min(Math.max(-r,-h),r),d=f*(f+2*h)+u):(c=Math.max(0,-(o*r+a)),f=c>0?r:Math.min(Math.max(-r,-h),r),d=-c*c+f*(f+2*h)+u);else f=o>0?-r:r,c=Math.max(0,-(o*f+a)),d=-c*c+f*(f+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(Ml).addScaledVector(Qr,f),d}intersectSphere(e,t){xi.subVectors(e.center,this.origin);const n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,h;const u=1/this.direction.x,l=1/this.direction.y,c=1/this.direction.z,f=this.origin;return u>=0?(n=(e.min.x-f.x)*u,s=(e.max.x-f.x)*u):(n=(e.max.x-f.x)*u,s=(e.min.x-f.x)*u),l>=0?(r=(e.min.y-f.y)*l,o=(e.max.y-f.y)*l):(r=(e.max.y-f.y)*l,o=(e.min.y-f.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),c>=0?(a=(e.min.z-f.z)*c,h=(e.max.z-f.z)*c):(a=(e.max.z-f.z)*c,h=(e.min.z-f.z)*c),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,s,r){Sl.subVectors(t,e),eo.subVectors(n,e),yl.crossVectors(Sl,eo);let o=this.direction.dot(yl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,e);const h=a*this.direction.dot(eo.crossVectors(Li,eo));if(h<0)return null;const u=a*this.direction.dot(Sl.cross(Li));if(u<0||h+u>o)return null;const l=-a*Li.dot(yl);return l<0?null:this.at(l/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ft{constructor(e,t,n,s,r,o,a,h,u,l,c,f,d,p,g,x){Ft.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,u,l,c,f,d,p,g,x)}set(e,t,n,s,r,o,a,h,u,l,c,f,d,p,g,x){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=h,m[2]=u,m[6]=l,m[10]=c,m[14]=f,m[3]=d,m[7]=p,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ft().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ms.setFromMatrixColumn(e,0).length(),r=1/Ms.setFromMatrixColumn(e,1).length(),o=1/Ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),u=Math.sin(s),l=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){const f=o*l,d=o*c,p=a*l,g=a*c;t[0]=h*l,t[4]=-h*c,t[8]=u,t[1]=d+p*u,t[5]=f-g*u,t[9]=-a*h,t[2]=g-f*u,t[6]=p+d*u,t[10]=o*h}else if(e.order==="YXZ"){const f=h*l,d=h*c,p=u*l,g=u*c;t[0]=f+g*a,t[4]=p*a-d,t[8]=o*u,t[1]=o*c,t[5]=o*l,t[9]=-a,t[2]=d*a-p,t[6]=g+f*a,t[10]=o*h}else if(e.order==="ZXY"){const f=h*l,d=h*c,p=u*l,g=u*c;t[0]=f-g*a,t[4]=-o*c,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*l,t[9]=g-f*a,t[2]=-o*u,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){const f=o*l,d=o*c,p=a*l,g=a*c;t[0]=h*l,t[4]=p*u-d,t[8]=f*u+g,t[1]=h*c,t[5]=g*u+f,t[9]=d*u-p,t[2]=-u,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){const f=o*h,d=o*u,p=a*h,g=a*u;t[0]=h*l,t[4]=g-f*c,t[8]=p*c+d,t[1]=c,t[5]=o*l,t[9]=-a*l,t[2]=-u*l,t[6]=d*c+p,t[10]=f-g*c}else if(e.order==="XZY"){const f=o*h,d=o*u,p=a*h,g=a*u;t[0]=h*l,t[4]=-c,t[8]=u*l,t[1]=f*c+g,t[5]=o*l,t[9]=d*c-p,t[2]=p*c-d,t[6]=a*l,t[10]=g*c+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dd,e,Id)}lookAt(e,t,n){const s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Ui.crossVectors(n,Un),Ui.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Ui.crossVectors(n,Un)),Ui.normalize(),to.crossVectors(Un,Ui),s[0]=Ui.x,s[4]=to.x,s[8]=Un.x,s[1]=Ui.y,s[5]=to.y,s[9]=Un.y,s[2]=Ui.z,s[6]=to.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],h=n[8],u=n[12],l=n[1],c=n[5],f=n[9],d=n[13],p=n[2],g=n[6],x=n[10],m=n[14],S=n[3],E=n[7],y=n[11],B=n[15],N=s[0],q=s[4],F=s[8],A=s[12],R=s[1],j=s[5],te=s[9],se=s[13],de=s[2],me=s[6],Me=s[10],De=s[14],he=s[3],Te=s[7],Oe=s[11],We=s[15];return r[0]=o*N+a*R+h*de+u*he,r[4]=o*q+a*j+h*me+u*Te,r[8]=o*F+a*te+h*Me+u*Oe,r[12]=o*A+a*se+h*De+u*We,r[1]=l*N+c*R+f*de+d*he,r[5]=l*q+c*j+f*me+d*Te,r[9]=l*F+c*te+f*Me+d*Oe,r[13]=l*A+c*se+f*De+d*We,r[2]=p*N+g*R+x*de+m*he,r[6]=p*q+g*j+x*me+m*Te,r[10]=p*F+g*te+x*Me+m*Oe,r[14]=p*A+g*se+x*De+m*We,r[3]=S*N+E*R+y*de+B*he,r[7]=S*q+E*j+y*me+B*Te,r[11]=S*F+E*te+y*Me+B*Oe,r[15]=S*A+E*se+y*De+B*We,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],h=e[9],u=e[13],l=e[2],c=e[6],f=e[10],d=e[14],p=e[3],g=e[7],x=e[11],m=e[15];return p*(+r*h*c-s*u*c-r*a*f+n*u*f+s*a*d-n*h*d)+g*(+t*h*d-t*u*f+r*o*f-s*o*d+s*u*l-r*h*l)+x*(+t*u*c-t*a*d-r*o*c+n*o*d+r*a*l-n*u*l)+m*(-s*a*l-t*h*c+t*a*f+s*o*c-n*o*f+n*h*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],l=e[8],c=e[9],f=e[10],d=e[11],p=e[12],g=e[13],x=e[14],m=e[15],S=c*x*u-g*f*u+g*h*d-a*x*d-c*h*m+a*f*m,E=p*f*u-l*x*u-p*h*d+o*x*d+l*h*m-o*f*m,y=l*g*u-p*c*u+p*a*d-o*g*d-l*a*m+o*c*m,B=p*c*h-l*g*h-p*a*f+o*g*f+l*a*x-o*c*x,N=t*S+n*E+s*y+r*B;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/N;return e[0]=S*q,e[1]=(g*f*r-c*x*r-g*s*d+n*x*d+c*s*m-n*f*m)*q,e[2]=(a*x*r-g*h*r+g*s*u-n*x*u-a*s*m+n*h*m)*q,e[3]=(c*h*r-a*f*r-c*s*u+n*f*u+a*s*d-n*h*d)*q,e[4]=E*q,e[5]=(l*x*r-p*f*r+p*s*d-t*x*d-l*s*m+t*f*m)*q,e[6]=(p*h*r-o*x*r-p*s*u+t*x*u+o*s*m-t*h*m)*q,e[7]=(o*f*r-l*h*r+l*s*u-t*f*u-o*s*d+t*h*d)*q,e[8]=y*q,e[9]=(p*c*r-l*g*r-p*n*d+t*g*d+l*n*m-t*c*m)*q,e[10]=(o*g*r-p*a*r+p*n*u-t*g*u-o*n*m+t*a*m)*q,e[11]=(l*a*r-o*c*r-l*n*u+t*c*u+o*n*d-t*a*d)*q,e[12]=B*q,e[13]=(l*g*s-p*c*s+p*n*f-t*g*f-l*n*x+t*c*x)*q,e[14]=(p*a*s-o*g*s-p*n*h+t*g*h+o*n*x-t*a*x)*q,e[15]=(o*c*s-l*a*s+l*n*h-t*c*h-o*n*f+t*a*f)*q,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,h=e.z,u=r*o,l=r*a;return this.set(u*o+n,u*a-s*h,u*h+s*a,0,u*a+s*h,l*a+n,l*h-s*o,0,u*h-s*a,l*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,h=t._w,u=r+r,l=o+o,c=a+a,f=r*u,d=r*l,p=r*c,g=o*l,x=o*c,m=a*c,S=h*u,E=h*l,y=h*c,B=n.x,N=n.y,q=n.z;return s[0]=(1-(g+m))*B,s[1]=(d+y)*B,s[2]=(p-E)*B,s[3]=0,s[4]=(d-y)*N,s[5]=(1-(f+m))*N,s[6]=(x+S)*N,s[7]=0,s[8]=(p+E)*q,s[9]=(x-S)*q,s[10]=(1-(f+g))*q,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ms.set(s[0],s[1],s[2]).length();const o=Ms.set(s[4],s[5],s[6]).length(),a=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],$n.copy(this);const u=1/r,l=1/o,c=1/a;return $n.elements[0]*=u,$n.elements[1]*=u,$n.elements[2]*=u,$n.elements[4]*=l,$n.elements[5]*=l,$n.elements[6]*=l,$n.elements[8]*=c,$n.elements[9]*=c,$n.elements[10]*=c,t.setFromRotationMatrix($n),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ii,h=!1){const u=this.elements,l=2*r/(t-e),c=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let p,g;if(h)p=r/(o-r),g=o*r/(o-r);else if(a===ii)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Cr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=c,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=g,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ii,h=!1){const u=this.elements,l=2/(t-e),c=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let p,g;if(h)p=1/(o-r),g=o/(o-r);else if(a===ii)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===Cr)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=c,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=p,u[14]=g,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ms=new Q,$n=new Ft,Dd=new Q(0,0,0),Id=new Q(1,1,1),Ui=new Q,to=new Q,Un=new Q,_u=new Ft,Mu=new Ks;class jn{constructor(e=0,t=0,n=0,s=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],h=s[1],u=s[5],l=s[9],c=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-c,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _u.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_u,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";class Ka{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ld=0;const Su=new Q,Ss=new Ks,vi=new Ft,no=new Q,lr=new Q,Ud=new Q,zd=new Ks,yu=new Q(1,0,0),Eu=new Q(0,1,0),bu=new Q(0,0,1),Tu={type:"added"},Nd={type:"removed"},ys={type:"childadded",child:null},El={type:"childremoved",child:null};class Jt extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Jt.DEFAULT_UP.clone();const e=new Q,t=new jn,n=new Ks,s=new Q(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ft},normalMatrix:{value:new Dt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=Jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(yu,e)}rotateY(e){return this.rotateOnAxis(Eu,e)}rotateZ(e){return this.rotateOnAxis(bu,e)}translateOnAxis(e,t){return Su.copy(e).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yu,e)}translateY(e){return this.translateOnAxis(Eu,e)}translateZ(e){return this.translateOnAxis(bu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?no.copy(e):no.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(lr,no,this.up):vi.lookAt(no,lr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(vi),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tu),ys.child=e,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nd),El.child=e,this.dispatchEvent(El),El.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tu),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,e,Ud),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,zd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const h=a.shapes;if(Array.isArray(h))for(let u=0,l=h.length;u<l;u++){const c=h[u];r(e.shapes,c)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let h=0,u=this.material.length;h<u;h++)a.push(r(e.materials,this.material[h]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const h=this.animations[a];s.animations.push(r(e.animations,h))}}if(t){const a=o(e.geometries),h=o(e.materials),u=o(e.textures),l=o(e.images),c=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),l.length>0&&(n.images=l),c.length>0&&(n.shapes=c),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const h=[];for(const u in a){const l=a[u];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Jt.DEFAULT_UP=new Q(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kn=new Q,_i=new Q,bl=new Q,Mi=new Q,Es=new Q,bs=new Q,wu=new Q,Tl=new Q,wl=new Q,Al=new Q,Rl=new Yt,Cl=new Yt,Pl=new Yt;class Cn{constructor(e=new Q,t=new Q,n=new Q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),_i.subVectors(n,t),bl.subVectors(e,t);const o=Kn.dot(Kn),a=Kn.dot(_i),h=Kn.dot(bl),u=_i.dot(_i),l=_i.dot(bl),c=o*u-a*a;if(c===0)return r.set(0,0,0),null;const f=1/c,d=(u*h-a*l)*f,p=(o*l-a*h)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,s,r,o,a,h){return this.getBarycoord(e,t,n,s,Mi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Mi.x),h.addScaledVector(o,Mi.y),h.addScaledVector(a,Mi.z),h)}static getInterpolatedAttribute(e,t,n,s,r,o){return Rl.setScalar(0),Cl.setScalar(0),Pl.setScalar(0),Rl.fromBufferAttribute(e,t),Cl.fromBufferAttribute(e,n),Pl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Rl,r.x),o.addScaledVector(Cl,r.y),o.addScaledVector(Pl,r.z),o}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),_i.subVectors(e,t),Kn.cross(_i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Kn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Cn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Es.subVectors(s,n),bs.subVectors(r,n),Tl.subVectors(e,n);const h=Es.dot(Tl),u=bs.dot(Tl);if(h<=0&&u<=0)return t.copy(n);wl.subVectors(e,s);const l=Es.dot(wl),c=bs.dot(wl);if(l>=0&&c<=l)return t.copy(s);const f=h*c-l*u;if(f<=0&&h>=0&&l<=0)return o=h/(h-l),t.copy(n).addScaledVector(Es,o);Al.subVectors(e,r);const d=Es.dot(Al),p=bs.dot(Al);if(p>=0&&d<=p)return t.copy(r);const g=d*u-h*p;if(g<=0&&u>=0&&p<=0)return a=u/(u-p),t.copy(n).addScaledVector(bs,a);const x=l*p-d*c;if(x<=0&&c-l>=0&&d-p>=0)return wu.subVectors(r,s),a=(c-l)/(c-l+(d-p)),t.copy(s).addScaledVector(wu,a);const m=1/(x+g+f);return o=g*m,a=f*m,t.copy(n).addScaledVector(Es,o).addScaledVector(bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},io={h:0,s:0,l:0};function Dl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class vt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Bt.workingColorSpace){if(e=Nc(e,1),t=Lt(t,0,1),n=Lt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Dl(o,r,e+1/3),this.g=Dl(o,r,e),this.b=Dl(o,r,e-1/3)}return Bt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){const n=df[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return Bt.workingToColorSpace(Mn.copy(this),e),Math.round(Lt(Mn.r*255,0,255))*65536+Math.round(Lt(Mn.g*255,0,255))*256+Math.round(Lt(Mn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bt.workingColorSpace){Bt.workingToColorSpace(Mn.copy(this),t);const n=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let h,u;const l=(a+o)/2;if(a===o)h=0,u=0;else{const c=o-a;switch(u=l<=.5?c/(o+a):c/(2-o-a),o){case n:h=(s-r)/c+(s<r?6:0);break;case s:h=(r-n)/c+2;break;case r:h=(n-s)/c+4;break}h/=6}return e.h=h,e.s=u,e.l=l,e}getRGB(e,t=Bt.workingColorSpace){return Bt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Xt){Bt.workingToColorSpace(Mn.copy(this),e);const t=Mn.r,n=Mn.g,s=Mn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(io);const n=br(zi.h,io.h,t),s=br(zi.s,io.s,t),r=br(zi.l,io.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mn=new vt;vt.NAMES=df;let Fd=0;class oi extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=di(),this.name="",this.type="Material",this.blending=is,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wo,this.blendDst=Xo,this.blendEquation=Hn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wo&&(n.blendSrc=this.blendSrc),this.blendDst!==Xo&&(n.blendDst=this.blendDst),this.blendEquation!==Hn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const h=r[a];delete h.metadata,o.push(h)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class pn extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const sn=new Q,so=new Xe;let Od=0;class vn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Od++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Da,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=qt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array),r=qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Da&&(e.usage=this.usage),e}}class Oc extends vn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Bc extends vn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Rt extends vn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Bd=0;const Vn=new Ft,Il=new Jt,Ts=new Q,zn=new ri,cr=new ri,hn=new Q;class Nt extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lf(e)?Bc:Oc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return Il.lookAt(e),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){const n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];cr.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(zn.min,cr.min),zn.expandByPoint(hn),hn.addVectors(zn.max,cr.max),zn.expandByPoint(hn)):(zn.expandByPoint(cr.min),zn.expandByPoint(cr.max))}zn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(hn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],h=this.morphTargetsRelative;for(let u=0,l=a.count;u<l;u++)hn.fromBufferAttribute(a,u),h&&(Ts.fromBufferAttribute(e,u),hn.add(Ts)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],h=[];for(let F=0;F<n.count;F++)a[F]=new Q,h[F]=new Q;const u=new Q,l=new Q,c=new Q,f=new Xe,d=new Xe,p=new Xe,g=new Q,x=new Q;function m(F,A,R){u.fromBufferAttribute(n,F),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,R),f.fromBufferAttribute(r,F),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,R),l.sub(u),c.sub(u),d.sub(f),p.sub(f);const j=1/(d.x*p.y-p.x*d.y);isFinite(j)&&(g.copy(l).multiplyScalar(p.y).addScaledVector(c,-d.y).multiplyScalar(j),x.copy(c).multiplyScalar(d.x).addScaledVector(l,-p.x).multiplyScalar(j),a[F].add(g),a[A].add(g),a[R].add(g),h[F].add(x),h[A].add(x),h[R].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let F=0,A=S.length;F<A;++F){const R=S[F],j=R.start,te=R.count;for(let se=j,de=j+te;se<de;se+=3)m(e.getX(se+0),e.getX(se+1),e.getX(se+2))}const E=new Q,y=new Q,B=new Q,N=new Q;function q(F){B.fromBufferAttribute(s,F),N.copy(B);const A=a[F];E.copy(A),E.sub(B.multiplyScalar(B.dot(A))).normalize(),y.crossVectors(N,A);const j=y.dot(h[F])<0?-1:1;o.setXYZW(F,E.x,E.y,E.z,j)}for(let F=0,A=S.length;F<A;++F){const R=S[F],j=R.start,te=R.count;for(let se=j,de=j+te;se<de;se+=3)q(e.getX(se+0)),q(e.getX(se+1)),q(e.getX(se+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new Q,r=new Q,o=new Q,a=new Q,h=new Q,u=new Q,l=new Q,c=new Q;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),g=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,x),l.subVectors(o,r),c.subVectors(s,r),l.cross(c),a.fromBufferAttribute(n,p),h.fromBufferAttribute(n,g),u.fromBufferAttribute(n,x),a.add(l),h.add(l),u.add(l),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,h.x,h.y,h.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),l.subVectors(o,r),c.subVectors(s,r),l.cross(c),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(a,h){const u=a.array,l=a.itemSize,c=a.normalized,f=new u.constructor(h.length*l);let d=0,p=0;for(let g=0,x=h.length;g<x;g++){a.isInterleavedBufferAttribute?d=h[g]*a.data.stride+a.offset:d=h[g]*l;for(let m=0;m<l;m++)f[p++]=u[d++]}return new vn(f,l,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nt,n=this.index.array,s=this.attributes;for(const a in s){const h=s[a],u=e(h,n);t.setAttribute(a,u)}const r=this.morphAttributes;for(const a in r){const h=[],u=r[a];for(let l=0,c=u.length;l<c;l++){const f=u[l],d=e(f,n);h.push(d)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,h=o.length;a<h;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const u in h)h[u]!==void 0&&(e[u]=h[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const u=n[h];e.data.attributes[h]=u.toJSON(e.data)}const s={};let r=!1;for(const h in this.morphAttributes){const u=this.morphAttributes[h],l=[];for(let c=0,f=u.length;c<f;c++){const d=u[c];l.push(d.toJSON(e.data))}l.length>0&&(s[h]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const u in s){const l=s[u];this.setAttribute(u,l.clone(t))}const r=e.morphAttributes;for(const u in r){const l=[],c=r[u];for(let f=0,d=c.length;f<d;f++)l.push(c[f].clone(t));this.morphAttributes[u]=l}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,l=o.length;u<l;u++){const c=o[u];this.addGroup(c.start,c.count,c.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Au=new Ft,Yi=new Br,ro=new Wi,Ru=new Q,oo=new Q,ao=new Q,lo=new Q,Ll=new Q,co=new Q,Cu=new Q,uo=new Q;class Je extends Jt{constructor(e=new Nt,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){co.set(0,0,0);for(let h=0,u=r.length;h<u;h++){const l=a[h],c=r[h];l!==0&&(Ll.fromBufferAttribute(c,e),o?co.addScaledVector(Ll,l):co.addScaledVector(Ll.sub(t),l))}t.add(co)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(r),Yi.copy(e.ray).recast(e.near),!(ro.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(ro,Ru)===null||Yi.origin.distanceToSquared(Ru)>(e.far-e.near)**2))&&(Au.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(Au),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,c=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){const x=f[p],m=o[x.materialIndex],S=Math.max(x.start,d.start),E=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let y=S,B=E;y<B;y+=3){const N=a.getX(y),q=a.getX(y+1),F=a.getX(y+2);s=ho(this,m,e,n,u,l,c,N,q,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let x=p,m=g;x<m;x+=3){const S=a.getX(x),E=a.getX(x+1),y=a.getX(x+2);s=ho(this,o,e,n,u,l,c,S,E,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){const x=f[p],m=o[x.materialIndex],S=Math.max(x.start,d.start),E=Math.min(h.count,Math.min(x.start+x.count,d.start+d.count));for(let y=S,B=E;y<B;y+=3){const N=y,q=y+1,F=y+2;s=ho(this,m,e,n,u,l,c,N,q,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),g=Math.min(h.count,d.start+d.count);for(let x=p,m=g;x<m;x+=3){const S=x,E=x+1,y=x+2;s=ho(this,o,e,n,u,l,c,S,E,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}}function kd(i,e,t,n,s,r,o,a){let h;if(e.side===gn?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,e.side===pi,a),h===null)return null;uo.copy(a),uo.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(uo);return u<t.near||u>t.far?null:{distance:u,point:uo.clone(),object:i}}function ho(i,e,t,n,s,r,o,a,h,u){i.getVertexPosition(a,oo),i.getVertexPosition(h,ao),i.getVertexPosition(u,lo);const l=kd(i,e,t,n,oo,ao,lo,Cu);if(l){const c=new Q;Cn.getBarycoord(Cu,oo,ao,lo,c),s&&(l.uv=Cn.getInterpolatedAttribute(s,a,h,u,c,new Xe)),r&&(l.uv1=Cn.getInterpolatedAttribute(r,a,h,u,c,new Xe)),o&&(l.normal=Cn.getInterpolatedAttribute(o,a,h,u,c,new Q),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const f={a,b:h,c:u,normal:new Q,materialIndex:0};Cn.getNormal(oo,ao,lo,f.normal),l.face=f,l.barycoord=c}return l}class Yn extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const h=[],u=[],l=[],c=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(l,3)),this.setAttribute("uv",new Rt(c,2));function p(g,x,m,S,E,y,B,N,q,F,A){const R=y/q,j=B/F,te=y/2,se=B/2,de=N/2,me=q+1,Me=F+1;let De=0,he=0;const Te=new Q;for(let Oe=0;Oe<Me;Oe++){const We=Oe*j-se;for(let Pe=0;Pe<me;Pe++){const He=Pe*R-te;Te[g]=He*S,Te[x]=We*E,Te[m]=de,u.push(Te.x,Te.y,Te.z),Te[g]=0,Te[x]=0,Te[m]=N>0?1:-1,l.push(Te.x,Te.y,Te.z),c.push(Pe/q),c.push(1-Oe/F),De+=1}}for(let Oe=0;Oe<F;Oe++)for(let We=0;We<q;We++){const Pe=f+We+me*Oe,He=f+We+me*(Oe+1),tt=f+(We+1)+me*(Oe+1),Re=f+(We+1)+me*Oe;h.push(Pe,He,Re),h.push(He,tt,Re),he+=6}a.addGroup(d,he,A),d+=he,f+=De}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function js(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function En(i){const e={};for(let t=0;t<i.length;t++){const n=js(i[t]);for(const s in n)e[s]=n[s]}return e}function Vd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function pf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Bt.workingColorSpace}const ni={clone:js,merge:En};var Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class nn extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=Hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=Vd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class kc extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ni=new Q,Pu=new Xe,Du=new Xe;class On extends kc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(Bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,Pu,Du),t.subVectors(Du,Pu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Bs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const h=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*n/u,s*=o.width/h,n*=o.height/u}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ws=-90,As=1;class mf extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new On(ws,As,e,t);s.layers=this.layers,this.add(s);const r=new On(ws,As,e,t);r.layers=this.layers,this.add(r);const o=new On(ws,As,e,t);o.layers=this.layers,this.add(o);const a=new On(ws,As,e,t);a.layers=this.layers,this.add(a);const h=new On(ws,As,e,t);h.layers=this.layers,this.add(h);const u=new On(ws,As,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,h]=t;for(const u of t)this.remove(u);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,h,u,l]=this.children,c=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,l),e.setRenderTarget(c,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Vc extends xn{constructor(e=[],t=os,n,s,r,o,a,h,u,l){super(e,t,n,s,r,o,a,h,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gf extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:dn});r.uniforms.tEquirect.value=t;const o=new Je(s,r),a=t.minFilter;return t.minFilter===Ti&&(t.minFilter=Bn),new mf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Tt extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Wd={type:"move"};class ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,h=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const g of e.hand.values()){const x=t.getJointPose(g,n),m=this._getHandJoint(u,g);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}const l=u.joints["index-finger-tip"],c=u.joints["thumb-tip"],f=l.position.distanceTo(c.position),d=.02,p=.005;u.inputState.pinching&&f>d+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=d-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wd)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Qa{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new vt(e),this.density=t}clone(){return new Qa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Gc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new vt(e),this.near=t,this.far=n}clone(){return new Gc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class xf extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class vf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Da,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const yn=new Q;class Ir{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=qt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ti(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array),r=qt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new vn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ir(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class _f extends oi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Rs;const ur=new Q,Cs=new Q,Ps=new Q,Ds=new Xe,hr=new Xe,Mf=new Ft,fo=new Q,fr=new Q,po=new Q,Iu=new Xe,Ul=new Xe,Lu=new Xe;class Xd extends Jt{constructor(e=new _f){if(super(),this.isSprite=!0,this.type="Sprite",Rs===void 0){Rs=new Nt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vf(t,5);Rs.setIndex([0,1,2,0,2,3]),Rs.setAttribute("position",new Ir(n,3,0,!1)),Rs.setAttribute("uv",new Ir(n,2,3,!1))}this.geometry=Rs,this.material=e,this.center=new Xe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cs.setFromMatrixScale(this.matrixWorld),Mf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cs.multiplyScalar(-Ps.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;mo(fo.set(-.5,-.5,0),Ps,o,Cs,s,r),mo(fr.set(.5,-.5,0),Ps,o,Cs,s,r),mo(po.set(.5,.5,0),Ps,o,Cs,s,r),Iu.set(0,0),Ul.set(1,0),Lu.set(1,1);let a=e.ray.intersectTriangle(fo,fr,po,!1,ur);if(a===null&&(mo(fr.set(-.5,.5,0),Ps,o,Cs,s,r),Ul.set(0,1),a=e.ray.intersectTriangle(fo,po,fr,!1,ur),a===null))return;const h=e.ray.origin.distanceTo(ur);h<e.near||h>e.far||t.push({distance:h,point:ur.clone(),uv:Cn.getInterpolation(ur,fo,fr,po,Iu,Ul,Lu,new Xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function mo(i,e,t,n,s,r){Ds.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(hr.x=r*Ds.x-s*Ds.y,hr.y=s*Ds.x+r*Ds.y):hr.copy(Ds),i.copy(e),i.x+=hr.x,i.y+=hr.y,i.applyMatrix4(Mf)}class Qs extends xn{constructor(e=null,t=1,n=1,s,r,o,a,h,u=Sn,l=Sn,c,f){super(null,o,a,h,u,l,s,r,c,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class lc extends vn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Is=new Ft,Uu=new Ft,go=[],zu=new ri,qd=new Ft,dr=new Je,pr=new Wi;class fn extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new lc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),zu.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(zu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),pr.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),e.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),Uu.multiplyMatrices(n,Is),dr.matrixWorld=Uu,dr.raycast(e,go);for(let o=0,a=go.length;o<a;o++){const h=go[o];h.instanceId=r,h.object=this,t.push(h)}go.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new lc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(s*this.count),s,this.count,ja,Wn));const r=this.morphTexture.source.data.data;let o=0;for(let u=0;u<n.length;u++)o+=n[u];const a=this.geometry.morphTargetsRelative?1:1-o,h=s*e;r[h]=a,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const zl=new Q,jd=new Q,Yd=new Dt;class Oi{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=zl.subVectors(n,t).cross(jd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(zl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Yd.getNormalMatrix(e),s=this.coplanarPoint(zl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ji=new Wi,Jd=new Xe(.5,.5),xo=new Q;class el{constructor(e=new Oi,t=new Oi,n=new Oi,s=new Oi,r=new Oi,o=new Oi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],h=r[2],u=r[3],l=r[4],c=r[5],f=r[6],d=r[7],p=r[8],g=r[9],x=r[10],m=r[11],S=r[12],E=r[13],y=r[14],B=r[15];if(s[0].setComponents(u-o,d-l,m-p,B-S).normalize(),s[1].setComponents(u+o,d+l,m+p,B+S).normalize(),s[2].setComponents(u+a,d+c,m+g,B+E).normalize(),s[3].setComponents(u-a,d-c,m-g,B-E).normalize(),n)s[4].setComponents(h,f,x,y).normalize(),s[5].setComponents(u-h,d-f,m-x,B-y).normalize();else if(s[4].setComponents(u-h,d-f,m-x,B-y).normalize(),t===ii)s[5].setComponents(u+h,d+f,m+x,B+y).normalize();else if(t===Cr)s[5].setComponents(h,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);const t=Jd.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(xo.x=s.normal.x>0?e.max.x:e.min.x,xo.y=s.normal.y>0?e.max.y:e.min.y,xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class us extends oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const La=new Q,Ua=new Q,Nu=new Ft,mr=new Br,vo=new Wi,Nl=new Q,Fu=new Q;class Sf extends Jt{constructor(e=new Nt,t=new us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)La.fromBufferAttribute(t,s-1),Ua.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=La.distanceTo(Ua);e.setAttribute("lineDistance",new Rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,e.ray.intersectsSphere(vo)===!1)return;Nu.copy(s).invert(),mr.copy(e.ray).applyMatrix4(Nu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,u=this.isLineSegments?2:1,l=n.index,f=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=d,x=p-1;g<x;g+=u){const m=l.getX(g),S=l.getX(g+1),E=_o(this,e,mr,h,m,S,g);E&&t.push(E)}if(this.isLineLoop){const g=l.getX(p-1),x=l.getX(d),m=_o(this,e,mr,h,g,x,p-1);m&&t.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=d,x=p-1;g<x;g+=u){const m=_o(this,e,mr,h,g,g+1,g);m&&t.push(m)}if(this.isLineLoop){const g=_o(this,e,mr,h,p-1,d,p-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function _o(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(La.fromBufferAttribute(a,s),Ua.fromBufferAttribute(a,r),t.distanceSqToSegment(La,Ua,Nl,Fu)>n)return;Nl.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(Nl);if(!(u<e.near||u>e.far))return{distance:u,point:Fu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Ou=new Q,Bu=new Q;class Ys extends Sf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ou.fromBufferAttribute(t,s),Bu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ou.distanceTo(Bu);e.setAttribute("lineDistance",new Rt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Hc extends oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ku=new Ft,cc=new Br,Mo=new Wi,So=new Q;class yf extends Jt{constructor(e=new Nt,t=new Hc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(s),Mo.radius+=r,e.ray.intersectsSphere(Mo)===!1)return;ku.copy(s).invert(),cc.copy(e.ray).applyMatrix4(ku);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,u=n.index,c=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,g=d;p<g;p++){const x=u.getX(p);So.fromBufferAttribute(c,x),Vu(So,x,h,s,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,g=d;p<g;p++)So.fromBufferAttribute(c,p),Vu(So,p,h,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Vu(i,e,t,n,s,r,o){const a=cc.distanceSqToPoint(i);if(a<t){const h=new Q;cc.closestPointToPoint(i,h),h.applyMatrix4(n);const u=s.ray.origin.distanceTo(h);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class mn extends xn{constructor(e,t,n,s,r,o,a,h,u){super(e,t,n,s,r,o,a,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class tl extends xn{constructor(e,t,n=Vi,s,r,o,a=Sn,h=Sn,u,l=Xs,c=1){if(l!==Xs&&l!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:c};super(f,s,r,o,a,h,l,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $a(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Wc extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Xc extends Nt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],h=[],u=[],l=t/2,c=Math.PI/2*e,f=t,d=2*c+f,p=n*2+r,g=s+1,x=new Q,m=new Q;for(let S=0;S<=p;S++){let E=0,y=0,B=0,N=0;if(S<=n){const A=S/n,R=A*Math.PI/2;y=-l-e*Math.cos(R),B=e*Math.sin(R),N=-e*Math.cos(R),E=A*c}else if(S<=n+r){const A=(S-n)/r;y=-l+A*t,B=e,N=0,E=c+A*f}else{const A=(S-n-r)/n,R=A*Math.PI/2;y=l+e*Math.sin(R),B=e*Math.cos(R),N=e*Math.sin(R),E=c+f+A*c}const q=Math.max(0,Math.min(1,E/d));let F=0;S===0?F=.5/s:S===p&&(F=-.5/s);for(let A=0;A<=s;A++){const R=A/s,j=R*Math.PI*2,te=Math.sin(j),se=Math.cos(j);m.x=-B*se,m.y=y,m.z=B*te,a.push(m.x,m.y,m.z),x.set(-B*se,N,B*te),x.normalize(),h.push(x.x,x.y,x.z),u.push(R+F,q)}if(S>0){const A=(S-1)*g;for(let R=0;R<s;R++){const j=A+R,te=A+R+1,se=S*g+R,de=S*g+R+1;o.push(j,te,se),o.push(te,de,se)}}}this.setIndex(o),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Vs extends Nt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],h=[],u=new Q,l=new Xe;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let c=0,f=3;c<=t;c++,f+=3){const d=n+c/t*s;u.x=e*Math.cos(d),u.y=e*Math.sin(d),o.push(u.x,u.y,u.z),a.push(0,0,1),l.x=(o[f]/e+1)/2,l.y=(o[f+1]/e+1)/2,h.push(l.x,l.y)}for(let c=1;c<=t;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new Rt(o,3)),this.setAttribute("normal",new Rt(a,3)),this.setAttribute("uv",new Rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Qt extends Nt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};const u=this;s=Math.floor(s),r=Math.floor(r);const l=[],c=[],f=[],d=[];let p=0;const g=[],x=n/2;let m=0;S(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(f,3)),this.setAttribute("uv",new Rt(d,2));function S(){const y=new Q,B=new Q;let N=0;const q=(t-e)/n;for(let F=0;F<=r;F++){const A=[],R=F/r,j=R*(t-e)+e;for(let te=0;te<=s;te++){const se=te/s,de=se*h+a,me=Math.sin(de),Me=Math.cos(de);B.x=j*me,B.y=-R*n+x,B.z=j*Me,c.push(B.x,B.y,B.z),y.set(me,q,Me).normalize(),f.push(y.x,y.y,y.z),d.push(se,1-R),A.push(p++)}g.push(A)}for(let F=0;F<s;F++)for(let A=0;A<r;A++){const R=g[A][F],j=g[A+1][F],te=g[A+1][F+1],se=g[A][F+1];(e>0||A!==0)&&(l.push(R,j,se),N+=3),(t>0||A!==r-1)&&(l.push(j,te,se),N+=3)}u.addGroup(m,N,0),m+=N}function E(y){const B=p,N=new Xe,q=new Q;let F=0;const A=y===!0?e:t,R=y===!0?1:-1;for(let te=1;te<=s;te++)c.push(0,x*R,0),f.push(0,R,0),d.push(.5,.5),p++;const j=p;for(let te=0;te<=s;te++){const de=te/s*h+a,me=Math.cos(de),Me=Math.sin(de);q.x=A*Me,q.y=x*R,q.z=A*me,c.push(q.x,q.y,q.z),f.push(0,R,0),N.x=me*.5+.5,N.y=Me*.5*R+.5,d.push(N.x,N.y),p++}for(let te=0;te<s;te++){const se=B+te,de=j+te;y===!0?l.push(de,de+1,se):l.push(de+1,de,se),F+=3}u.addGroup(m,F,y===!0?1:2),m+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bi extends Qt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Bi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class kr extends Nt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),u(n),l(),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(r.slice(),3)),this.setAttribute("uv",new Rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const E=new Q,y=new Q,B=new Q;for(let N=0;N<t.length;N+=3)d(t[N+0],E),d(t[N+1],y),d(t[N+2],B),h(E,y,B,S)}function h(S,E,y,B){const N=B+1,q=[];for(let F=0;F<=N;F++){q[F]=[];const A=S.clone().lerp(y,F/N),R=E.clone().lerp(y,F/N),j=N-F;for(let te=0;te<=j;te++)te===0&&F===N?q[F][te]=A:q[F][te]=A.clone().lerp(R,te/j)}for(let F=0;F<N;F++)for(let A=0;A<2*(N-F)-1;A++){const R=Math.floor(A/2);A%2===0?(f(q[F][R+1]),f(q[F+1][R]),f(q[F][R])):(f(q[F][R+1]),f(q[F+1][R+1]),f(q[F+1][R]))}}function u(S){const E=new Q;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(S),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function l(){const S=new Q;for(let E=0;E<r.length;E+=3){S.x=r[E+0],S.y=r[E+1],S.z=r[E+2];const y=x(S)/2/Math.PI+.5,B=m(S)/Math.PI+.5;o.push(y,1-B)}p(),c()}function c(){for(let S=0;S<o.length;S+=6){const E=o[S+0],y=o[S+2],B=o[S+4],N=Math.max(E,y,B),q=Math.min(E,y,B);N>.9&&q<.1&&(E<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),B<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,E){const y=S*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function p(){const S=new Q,E=new Q,y=new Q,B=new Q,N=new Xe,q=new Xe,F=new Xe;for(let A=0,R=0;A<r.length;A+=9,R+=6){S.set(r[A+0],r[A+1],r[A+2]),E.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),N.set(o[R+0],o[R+1]),q.set(o[R+2],o[R+3]),F.set(o[R+4],o[R+5]),B.copy(S).add(E).add(y).divideScalar(3);const j=x(B);g(N,R+0,S,j),g(q,R+2,E,j),g(F,R+4,y,j)}}function g(S,E,y,B){B<0&&S.x===1&&(o[E]=S.x-1),y.x===0&&y.z===0&&(o[E]=B/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kr(e.vertices,e.indices,e.radius,e.details)}}const yo=new Q,Eo=new Q,Fl=new Q,bo=new Cn;class Zd extends Nt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(Bs*t),o=e.getIndex(),a=e.getAttribute("position"),h=o?o.count:a.count,u=[0,0,0],l=["a","b","c"],c=new Array(3),f={},d=[];for(let p=0;p<h;p+=3){o?(u[0]=o.getX(p),u[1]=o.getX(p+1),u[2]=o.getX(p+2)):(u[0]=p,u[1]=p+1,u[2]=p+2);const{a:g,b:x,c:m}=bo;if(g.fromBufferAttribute(a,u[0]),x.fromBufferAttribute(a,u[1]),m.fromBufferAttribute(a,u[2]),bo.getNormal(Fl),c[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,c[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,c[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(c[0]===c[1]||c[1]===c[2]||c[2]===c[0]))for(let S=0;S<3;S++){const E=(S+1)%3,y=c[S],B=c[E],N=bo[l[S]],q=bo[l[E]],F=`${y}_${B}`,A=`${B}_${y}`;A in f&&f[A]?(Fl.dot(f[A].normal)<=r&&(d.push(N.x,N.y,N.z),d.push(q.x,q.y,q.z)),f[A]=null):F in f||(f[F]={index0:u[S],index1:u[E],normal:Fl.clone()})}}for(const p in f)if(f[p]){const{index0:g,index1:x}=f[p];yo.fromBufferAttribute(a,g),Eo.fromBufferAttribute(a,x),d.push(yo.x,yo.y,yo.z),d.push(Eo.x,Eo.y,Eo.z)}this.setAttribute("position",new Rt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,h=r-1,u;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),u=n[s]-o,u<0)a=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);const l=n[s],f=n[s+1]-l,d=(o-l)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),h=t||(o.isVector2?new Xe:new Q);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new Q,s=[],r=[],o=[],a=new Q,h=new Ft;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new Q)}r[0]=new Q,o[0]=new Q;let u=Number.MAX_VALUE;const l=Math.abs(s[0].x),c=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=u&&(u=l,n.set(1,0,0)),c<=u&&(u=c,n.set(0,1,0)),f<=u&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Lt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Lt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(h.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class nl extends ai{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(e,t=new Xe){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let h=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const l=Math.cos(this.aRotation),c=Math.sin(this.aRotation),f=h-this.aX,d=u-this.aY;h=f*l-d*c+this.aX,u=f*c+d*l+this.aY}return n.set(h,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ef extends nl{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function qc(){let i=0,e=0,t=0,n=0;function s(r,o,a,h){i=r,e=a,t=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,u){s(o,a,u*(a-r),u*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,u,l,c){let f=(o-r)/u-(a-r)/(u+l)+(a-o)/l,d=(a-o)/l-(h-o)/(l+c)+(h-a)/c;f*=l,d*=l,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const To=new Q,Ol=new qc,Bl=new qc,kl=new qc;class il extends ai{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new Q){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let u,l;this.closed||a>0?u=s[(a-1)%r]:(To.subVectors(s[0],s[1]).add(s[0]),u=To);const c=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(To.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=To),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(u.distanceToSquared(c),d),g=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(l),d);g<1e-4&&(g=1),p<1e-4&&(p=g),x<1e-4&&(x=g),Ol.initNonuniformCatmullRom(u.x,c.x,f.x,l.x,p,g,x),Bl.initNonuniformCatmullRom(u.y,c.y,f.y,l.y,p,g,x),kl.initNonuniformCatmullRom(u.z,c.z,f.z,l.z,p,g,x)}else this.curveType==="catmullrom"&&(Ol.initCatmullRom(u.x,c.x,f.x,l.x,this.tension),Bl.initCatmullRom(u.y,c.y,f.y,l.y,this.tension),kl.initCatmullRom(u.z,c.z,f.z,l.z,this.tension));return n.set(Ol.calc(h),Bl.calc(h),kl.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Gu(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,h=i*a;return(2*t-2*n+r+o)*h+(-3*t+3*n-2*r-o)*a+r*i+t}function $d(i,e){const t=1-i;return t*t*e}function Kd(i,e){return 2*(1-i)*i*e}function Qd(i,e){return i*i*e}function Tr(i,e,t,n){return $d(i,e)+Kd(i,t)+Qd(i,n)}function ep(i,e){const t=1-i;return t*t*t*e}function tp(i,e){const t=1-i;return 3*t*t*i*e}function np(i,e){return 3*(1-i)*i*i*e}function ip(i,e){return i*i*i*e}function wr(i,e,t,n,s){return ep(i,e)+tp(i,t)+np(i,n)+ip(i,s)}class jc extends ai{constructor(e=new Xe,t=new Xe,n=new Xe,s=new Xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Xe){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wr(e,s.x,r.x,o.x,a.x),wr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class bf extends ai{constructor(e=new Q,t=new Q,n=new Q,s=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Q){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wr(e,s.x,r.x,o.x,a.x),wr(e,s.y,r.y,o.y,a.y),wr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Yc extends ai{constructor(e=new Xe,t=new Xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Xe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tf extends ai{constructor(e=new Q,t=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Q){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jc extends ai{constructor(e=new Xe,t=new Xe,n=new Xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Xe){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Tr(e,s.x,r.x,o.x),Tr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zc extends ai{constructor(e=new Q,t=new Q,n=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Q){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Tr(e,s.x,r.x,o.x),Tr(e,s.y,r.y,o.y),Tr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $c extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Xe){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,h=s[o===0?o:o-1],u=s[o],l=s[o>s.length-2?s.length-1:o+1],c=s[o>s.length-3?s.length-1:o+2];return n.set(Gu(a,h.x,u.x,l.x,c.x),Gu(a,h.y,u.y,l.y,c.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Xe().fromArray(s))}return this}}var za=Object.freeze({__proto__:null,ArcCurve:Ef,CatmullRomCurve3:il,CubicBezierCurve:jc,CubicBezierCurve3:bf,EllipseCurve:nl,LineCurve:Yc,LineCurve3:Tf,QuadraticBezierCurve:Jc,QuadraticBezierCurve3:Zc,SplineCurve:$c});class wf extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new za[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],h=a.getLength(),u=h===0?0:1-o/h;return a.getPointAt(u,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,h=o.getPoints(a);for(let u=0;u<h.length;u++){const l=h[u];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new za[s.type]().fromJSON(s))}return this}}class Na extends wf{constructor(e){super(),this.type="Path",this.currentPoint=new Xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Yc(this.currentPoint.clone(),new Xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Jc(this.currentPoint.clone(),new Xe(e,t),new Xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new jc(this.currentPoint.clone(),new Xe(e,t),new Xe(n,s),new Xe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new $c(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+a,t+h,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,h){const u=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+u,t+l,n,s,r,o,a,h),this}absellipse(e,t,n,s,r,o,a,h){const u=new nl(e,t,n,s,r,o,a,h);if(this.curves.length>0){const c=u.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(u);const l=u.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class hi extends Na{constructor(e){super(e),this.uuid=di(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Na().fromJSON(s))}return this}}function sp(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Af(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,h,u;if(n&&(r=cp(i,e,r,t)),i.length>80*t){a=1/0,h=1/0;let l=-1/0,c=-1/0;for(let f=t;f<s;f+=t){const d=i[f],p=i[f+1];d<a&&(a=d),p<h&&(h=p),d>l&&(l=d),p>c&&(c=p)}u=Math.max(l-a,c-h),u=u!==0?32767/u:0}return Lr(r,o,t,a,h,u,0),o}function Af(i,e,t,n,s){let r;if(s===Mp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Hu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Hu(o/n|0,i[o],i[o+1],r);return r&&Js(r,r.next)&&(zr(r),r=r.next),r}function hs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Js(t,t.next)||en(t.prev,t,t.next)===0)){if(zr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Lr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&pp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const h=i.prev,u=i.next;if(r?op(i,n,s,r):rp(i)){e.push(h.i,i.i,u.i),zr(i),i=u.next,a=u.next;continue}if(i=u,i===a){o?o===1?(i=ap(hs(i),e),Lr(i,e,t,n,s,r,2)):o===2&&lp(i,e,t,n,s,r):Lr(hs(i),e,t,n,s,r,1);break}}}function rp(i){const e=i.prev,t=i,n=i.next;if(en(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,h=t.y,u=n.y,l=Math.min(s,r,o),c=Math.min(a,h,u),f=Math.max(s,r,o),d=Math.max(a,h,u);let p=n.next;for(;p!==e;){if(p.x>=l&&p.x<=f&&p.y>=c&&p.y<=d&&vr(s,a,r,h,o,u,p.x,p.y)&&en(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function op(i,e,t,n){const s=i.prev,r=i,o=i.next;if(en(s,r,o)>=0)return!1;const a=s.x,h=r.x,u=o.x,l=s.y,c=r.y,f=o.y,d=Math.min(a,h,u),p=Math.min(l,c,f),g=Math.max(a,h,u),x=Math.max(l,c,f),m=uc(d,p,e,t,n),S=uc(g,x,e,t,n);let E=i.prevZ,y=i.nextZ;for(;E&&E.z>=m&&y&&y.z<=S;){if(E.x>=d&&E.x<=g&&E.y>=p&&E.y<=x&&E!==s&&E!==o&&vr(a,l,h,c,u,f,E.x,E.y)&&en(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=d&&y.x<=g&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&vr(a,l,h,c,u,f,y.x,y.y)&&en(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=m;){if(E.x>=d&&E.x<=g&&E.y>=p&&E.y<=x&&E!==s&&E!==o&&vr(a,l,h,c,u,f,E.x,E.y)&&en(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=g&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&vr(a,l,h,c,u,f,y.x,y.y)&&en(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ap(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Js(n,s)&&Cf(n,t,t.next,s)&&Ur(n,s)&&Ur(s,n)&&(e.push(n.i,t.i,s.i),zr(t),zr(t.next),t=i=s),t=t.next}while(t!==i);return hs(t)}function lp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xp(o,a)){let h=Pf(o,a);o=hs(o,o.next),h=hs(h,h.next),Lr(o,e,t,n,s,r,0),Lr(h,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function cp(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,h=r<o-1?e[r+1]*n:i.length,u=Af(i,a,h,n,!1);u===u.next&&(u.steiner=!0),s.push(gp(u))}s.sort(up);for(let r=0;r<s.length;r++)t=hp(s[r],t);return t}function up(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function hp(i,e){const t=fp(i,e);if(!t)return e;const n=Pf(t,i);return hs(n,n.next),hs(t,t.next)}function fp(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(Js(i,t))return t;do{if(Js(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const c=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(c<=n&&c>r&&(r=c,o=t.x<t.next.x?t:t.next,c===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,h=o.x,u=o.y;let l=1/0;t=o;do{if(n>=t.x&&t.x>=h&&n!==t.x&&Rf(s<u?n:r,s,h,u,s<u?r:n,s,t.x,t.y)){const c=Math.abs(s-t.y)/(n-t.x);Ur(t,i)&&(c<l||c===l&&(t.x>o.x||t.x===o.x&&dp(o,t)))&&(o=t,l=c)}t=t.next}while(t!==a);return o}function dp(i,e){return en(i.prev,i,e.prev)<0&&en(e.next,i,i.next)<0}function pp(i,e,t,n){let s=i;do s.z===0&&(s.z=uc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,mp(s)}function mp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let h=t;for(;a>0||h>0&&o;)a!==0&&(h===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function uc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function gp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function vr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Rf(i,e,t,n,s,r,o,a)}function xp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!vp(i,e)&&(Ur(i,e)&&Ur(e,i)&&_p(i,e)&&(en(i.prev,i,e.prev)||en(i,e.prev,e))||Js(i,e)&&en(i.prev,i,i.next)>0&&en(e.prev,e,e.next)>0)}function en(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Js(i,e){return i.x===e.x&&i.y===e.y}function Cf(i,e,t,n){const s=Ao(en(i,e,t)),r=Ao(en(i,e,n)),o=Ao(en(t,n,i)),a=Ao(en(t,n,e));return!!(s!==r&&o!==a||s===0&&wo(i,t,e)||r===0&&wo(i,n,e)||o===0&&wo(t,i,n)||a===0&&wo(t,e,n))}function wo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ao(i){return i>0?1:i<0?-1:0}function vp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Cf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ur(i,e){return en(i.prev,i,i.next)<0?en(i,e,i.next)>=0&&en(i,i.prev,e)>=0:en(i,e,i.prev)<0||en(i,i.next,e)<0}function _p(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Pf(i,e){const t=hc(i.i,i.x,i.y),n=hc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Hu(i,e,t,n){const s=hc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Sp{static triangulate(e,t,n=2){return sp(e,t,n)}}class fi{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return fi.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Wu(e),Xu(n,e);let o=e.length;t.forEach(Wu);for(let h=0;h<t.length;h++)s.push(o),o+=t[h].length,Xu(n,t[h]);const a=Sp.triangulate(n,s);for(let h=0;h<a.length;h+=3)r.push(a.slice(h,h+3));return r}}function Wu(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Xu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class wi extends Nt{constructor(e=new hi([new Xe(.5,.5),new Xe(-.5,.5),new Xe(-.5,-.5),new Xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,h=e.length;a<h;a++){const u=e[a];o(u)}this.setAttribute("position",new Rt(s,3)),this.setAttribute("uv",new Rt(r,2)),this.computeVertexNormals();function o(a){const h=[],u=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,c=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:yp;let E,y=!1,B,N,q,F;m&&(E=m.getSpacedPoints(l),y=!0,f=!1,B=m.computeFrenetFrames(l,!1),N=new Q,q=new Q,F=new Q),f||(x=0,d=0,p=0,g=0);const A=a.extractPoints(u);let R=A.shape;const j=A.holes;if(!fi.isClockWise(R)){R=R.reverse();for(let Ue=0,ye=j.length;Ue<ye;Ue++){const Ee=j[Ue];fi.isClockWise(Ee)&&(j[Ue]=Ee.reverse())}}function se(Ue){const Ee=10000000000000001e-36;let be=Ue[0];for(let Ce=1;Ce<=Ue.length;Ce++){const Be=Ce%Ue.length,je=Ue[Be],_t=je.x-be.x,St=je.y-be.y,G=_t*_t+St*St,C=Math.max(Math.abs(je.x),Math.abs(je.y),Math.abs(be.x),Math.abs(be.y)),ue=Ee*C*C;if(G<=ue){Ue.splice(Be,1),Ce--;continue}be=je}}se(R),j.forEach(se);const de=j.length,me=R;for(let Ue=0;Ue<de;Ue++){const ye=j[Ue];R=R.concat(ye)}function Me(Ue,ye,Ee){return ye||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ue.clone().addScaledVector(ye,Ee)}const De=R.length;function he(Ue,ye,Ee){let be,Ce,Be;const je=Ue.x-ye.x,_t=Ue.y-ye.y,St=Ee.x-Ue.x,G=Ee.y-Ue.y,C=je*je+_t*_t,ue=je*G-_t*St;if(Math.abs(ue)>Number.EPSILON){const H=Math.sqrt(C),fe=Math.sqrt(St*St+G*G),ie=ye.x-_t/H,Ne=ye.y+je/H,b=Ee.x-G/fe,z=Ee.y+St/fe,X=((b-ie)*G-(z-Ne)*St)/(je*G-_t*St);be=ie+je*X-Ue.x,Ce=Ne+_t*X-Ue.y;const D=be*be+Ce*Ce;if(D<=2)return new Xe(be,Ce);Be=Math.sqrt(D/2)}else{let H=!1;je>Number.EPSILON?St>Number.EPSILON&&(H=!0):je<-Number.EPSILON?St<-Number.EPSILON&&(H=!0):Math.sign(_t)===Math.sign(G)&&(H=!0),H?(be=-_t,Ce=je,Be=Math.sqrt(C)):(be=je,Ce=_t,Be=Math.sqrt(C/2))}return new Xe(be/Be,Ce/Be)}const Te=[];for(let Ue=0,ye=me.length,Ee=ye-1,be=Ue+1;Ue<ye;Ue++,Ee++,be++)Ee===ye&&(Ee=0),be===ye&&(be=0),Te[Ue]=he(me[Ue],me[Ee],me[be]);const Oe=[];let We,Pe=Te.concat();for(let Ue=0,ye=de;Ue<ye;Ue++){const Ee=j[Ue];We=[];for(let be=0,Ce=Ee.length,Be=Ce-1,je=be+1;be<Ce;be++,Be++,je++)Be===Ce&&(Be=0),je===Ce&&(je=0),We[be]=he(Ee[be],Ee[Be],Ee[je]);Oe.push(We),Pe=Pe.concat(We)}let He;if(x===0)He=fi.triangulateShape(me,j);else{const Ue=[],ye=[];for(let Ee=0;Ee<x;Ee++){const be=Ee/x,Ce=d*Math.cos(be*Math.PI/2),Be=p*Math.sin(be*Math.PI/2)+g;for(let je=0,_t=me.length;je<_t;je++){const St=Me(me[je],Te[je],Be);ve(St.x,St.y,-Ce),be===0&&Ue.push(St)}for(let je=0,_t=de;je<_t;je++){const St=j[je];We=Oe[je];const G=[];for(let C=0,ue=St.length;C<ue;C++){const H=Me(St[C],We[C],Be);ve(H.x,H.y,-Ce),be===0&&G.push(H)}be===0&&ye.push(G)}}He=fi.triangulateShape(Ue,ye)}const tt=He.length,Re=p+g;for(let Ue=0;Ue<De;Ue++){const ye=f?Me(R[Ue],Pe[Ue],Re):R[Ue];y?(q.copy(B.normals[0]).multiplyScalar(ye.x),N.copy(B.binormals[0]).multiplyScalar(ye.y),F.copy(E[0]).add(q).add(N),ve(F.x,F.y,F.z)):ve(ye.x,ye.y,0)}for(let Ue=1;Ue<=l;Ue++)for(let ye=0;ye<De;ye++){const Ee=f?Me(R[ye],Pe[ye],Re):R[ye];y?(q.copy(B.normals[Ue]).multiplyScalar(Ee.x),N.copy(B.binormals[Ue]).multiplyScalar(Ee.y),F.copy(E[Ue]).add(q).add(N),ve(F.x,F.y,F.z)):ve(Ee.x,Ee.y,c/l*Ue)}for(let Ue=x-1;Ue>=0;Ue--){const ye=Ue/x,Ee=d*Math.cos(ye*Math.PI/2),be=p*Math.sin(ye*Math.PI/2)+g;for(let Ce=0,Be=me.length;Ce<Be;Ce++){const je=Me(me[Ce],Te[Ce],be);ve(je.x,je.y,c+Ee)}for(let Ce=0,Be=j.length;Ce<Be;Ce++){const je=j[Ce];We=Oe[Ce];for(let _t=0,St=je.length;_t<St;_t++){const G=Me(je[_t],We[_t],be);y?ve(G.x,G.y+E[l-1].y,E[l-1].x+Ee):ve(G.x,G.y,c+Ee)}}}oe(),ce();function oe(){const Ue=s.length/3;if(f){let ye=0,Ee=De*ye;for(let be=0;be<tt;be++){const Ce=He[be];we(Ce[2]+Ee,Ce[1]+Ee,Ce[0]+Ee)}ye=l+x*2,Ee=De*ye;for(let be=0;be<tt;be++){const Ce=He[be];we(Ce[0]+Ee,Ce[1]+Ee,Ce[2]+Ee)}}else{for(let ye=0;ye<tt;ye++){const Ee=He[ye];we(Ee[2],Ee[1],Ee[0])}for(let ye=0;ye<tt;ye++){const Ee=He[ye];we(Ee[0]+De*l,Ee[1]+De*l,Ee[2]+De*l)}}n.addGroup(Ue,s.length/3-Ue,0)}function ce(){const Ue=s.length/3;let ye=0;Le(me,ye),ye+=me.length;for(let Ee=0,be=j.length;Ee<be;Ee++){const Ce=j[Ee];Le(Ce,ye),ye+=Ce.length}n.addGroup(Ue,s.length/3-Ue,1)}function Le(Ue,ye){let Ee=Ue.length;for(;--Ee>=0;){const be=Ee;let Ce=Ee-1;Ce<0&&(Ce=Ue.length-1);for(let Be=0,je=l+x*2;Be<je;Be++){const _t=De*Be,St=De*(Be+1),G=ye+be+_t,C=ye+Ce+_t,ue=ye+Ce+St,H=ye+be+St;et(G,C,ue,H)}}}function ve(Ue,ye,Ee){h.push(Ue),h.push(ye),h.push(Ee)}function we(Ue,ye,Ee){bt(Ue),bt(ye),bt(Ee);const be=s.length/3,Ce=S.generateTopUV(n,s,be-3,be-2,be-1);K(Ce[0]),K(Ce[1]),K(Ce[2])}function et(Ue,ye,Ee,be){bt(Ue),bt(ye),bt(be),bt(ye),bt(Ee),bt(be);const Ce=s.length/3,Be=S.generateSideWallUV(n,s,Ce-6,Ce-3,Ce-2,Ce-1);K(Be[0]),K(Be[1]),K(Be[3]),K(Be[1]),K(Be[2]),K(Be[3])}function bt(Ue){s.push(h[Ue*3+0]),s.push(h[Ue*3+1]),s.push(h[Ue*3+2])}function K(Ue){r.push(Ue.x),r.push(Ue.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ep(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new za[s.type]().fromJSON(s)),new wi(n,e.options)}}const yp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],h=e[n*3+1],u=e[s*3],l=e[s*3+1];return[new Xe(r,o),new Xe(a,h),new Xe(u,l)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],h=e[t*3+2],u=e[n*3],l=e[n*3+1],c=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],g=e[r*3],x=e[r*3+1],m=e[r*3+2];return Math.abs(a-l)<Math.abs(o-u)?[new Xe(o,1-h),new Xe(u,1-c),new Xe(f,1-p),new Xe(g,1-m)]:[new Xe(a,1-h),new Xe(l,1-c),new Xe(d,1-p),new Xe(x,1-m)]}};function Ep(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Gs extends kr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Gs(e.radius,e.detail)}}class Kc extends kr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Kc(e.radius,e.detail)}}class rn extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),h=Math.floor(s),u=a+1,l=h+1,c=e/a,f=t/h,d=[],p=[],g=[],x=[];for(let m=0;m<l;m++){const S=m*f-o;for(let E=0;E<u;E++){const y=E*c-r;p.push(y,-S,0),g.push(0,0,1),x.push(E/a),x.push(1-m/h)}}for(let m=0;m<h;m++)for(let S=0;S<a;S++){const E=S+u*m,y=S+u*(m+1),B=S+1+u*(m+1),N=S+1+u*m;d.push(E,y,N),d.push(y,B,N)}this.setIndex(d),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(g,3)),this.setAttribute("uv",new Rt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Zs extends Nt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],h=[],u=[],l=[];let c=e;const f=(t-e)/s,d=new Q,p=new Xe;for(let g=0;g<=s;g++){for(let x=0;x<=n;x++){const m=r+x/n*o;d.x=c*Math.cos(m),d.y=c*Math.sin(m),h.push(d.x,d.y,d.z),u.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,l.push(p.x,p.y)}c+=f}for(let g=0;g<s;g++){const x=g*(n+1);for(let m=0;m<n;m++){const S=m+x,E=S,y=S+n+1,B=S+n+2,N=S+1;a.push(E,y,N),a.push(y,B,N)}}this.setIndex(a),this.setAttribute("position",new Rt(h,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zs(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class sl extends Nt{constructor(e=new hi([new Xe(0,.5),new Xe(-.5,-.5),new Xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,h=0;if(Array.isArray(e)===!1)u(e);else for(let l=0;l<e.length;l++)u(e[l]),this.addGroup(a,h,l),a+=h,h=0;this.setIndex(n),this.setAttribute("position",new Rt(s,3)),this.setAttribute("normal",new Rt(r,3)),this.setAttribute("uv",new Rt(o,2));function u(l){const c=s.length/3,f=l.extractPoints(t);let d=f.shape;const p=f.holes;fi.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,m=p.length;x<m;x++){const S=p[x];fi.isClockWise(S)===!0&&(p[x]=S.reverse())}const g=fi.triangulateShape(d,p);for(let x=0,m=p.length;x<m;x++){const S=p[x];d=d.concat(S)}for(let x=0,m=d.length;x<m;x++){const S=d[x];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let x=0,m=g.length;x<m;x++){const S=g[x],E=S[0]+c,y=S[1]+c,B=S[2]+c;n.push(E,y,B),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return bp(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new sl(n,e.curveSegments)}}function bp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Gn extends Nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const h=Math.min(o+a,Math.PI);let u=0;const l=[],c=new Q,f=new Q,d=[],p=[],g=[],x=[];for(let m=0;m<=n;m++){const S=[],E=m/n;let y=0;m===0&&o===0?y=.5/t:m===n&&h===Math.PI&&(y=-.5/t);for(let B=0;B<=t;B++){const N=B/t;c.x=-e*Math.cos(s+N*r)*Math.sin(o+E*a),c.y=e*Math.cos(o+E*a),c.z=e*Math.sin(s+N*r)*Math.sin(o+E*a),p.push(c.x,c.y,c.z),f.copy(c).normalize(),g.push(f.x,f.y,f.z),x.push(N+y,1-E),S.push(u++)}l.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){const E=l[m][S+1],y=l[m][S],B=l[m+1][S],N=l[m+1][S+1];(m!==0||o>0)&&d.push(E,y,N),(m!==n-1||h<Math.PI)&&d.push(y,B,N)}this.setIndex(d),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(g,3)),this.setAttribute("uv",new Rt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Nr extends Nt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],h=[],u=[],l=new Q,c=new Q,f=new Q;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const g=p/s*r,x=d/n*Math.PI*2;c.x=(e+t*Math.cos(x))*Math.cos(g),c.y=(e+t*Math.cos(x))*Math.sin(g),c.z=t*Math.sin(x),a.push(c.x,c.y,c.z),l.x=e*Math.cos(g),l.y=e*Math.sin(g),f.subVectors(c,l).normalize(),h.push(f.x,f.y,f.z),u.push(p/s),u.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const g=(s+1)*d+p-1,x=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,S=(s+1)*d+p;o.push(g,x,S),o.push(x,m,S)}this.setIndex(o),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Vr extends Nt{constructor(e=new Zc(new Q(-1,-1,0),new Q(-1,1,0),new Q(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new Q,h=new Q,u=new Xe;let l=new Q;const c=[],f=[],d=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(f,3)),this.setAttribute("uv",new Rt(d,2));function g(){for(let E=0;E<t;E++)x(E);x(r===!1?t:0),S(),m()}function x(E){l=e.getPointAt(E/t,l);const y=o.normals[E],B=o.binormals[E];for(let N=0;N<=s;N++){const q=N/s*Math.PI*2,F=Math.sin(q),A=-Math.cos(q);h.x=A*y.x+F*B.x,h.y=A*y.y+F*B.y,h.z=A*y.z+F*B.z,h.normalize(),f.push(h.x,h.y,h.z),a.x=l.x+n*h.x,a.y=l.y+n*h.y,a.z=l.z+n*h.z,c.push(a.x,a.y,a.z)}}function m(){for(let E=1;E<=t;E++)for(let y=1;y<=s;y++){const B=(s+1)*(E-1)+(y-1),N=(s+1)*E+(y-1),q=(s+1)*E+y,F=(s+1)*(E-1)+y;p.push(B,N,F),p.push(N,q,F)}}function S(){for(let E=0;E<=t;E++)for(let y=0;y<=s;y++)u.x=E/t,u.y=y/s,d.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Vr(new za[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Df extends nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class jt extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Or,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xn extends jt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class If extends oi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Or,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Lf extends oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Or,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Uf extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class zf extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class rl extends Jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Tp extends rl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Vl=new Ft,qu=new Q,ju=new Q;class Nf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new el,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;qu.setFromMatrixPosition(e.matrixWorld),t.position.copy(qu),ju.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ju),t.updateMatrixWorld(),Vl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Yu=new Ft,gr=new Q,Gl=new Q;class wp extends Nf{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xe(4,2),this._viewportCount=6,this._viewports=[new Yt(2,1,1,1),new Yt(0,1,1,1),new Yt(3,1,1,1),new Yt(1,1,1,1),new Yt(3,0,1,1),new Yt(1,0,1,1)],this._cubeDirections=[new Q(1,0,0),new Q(-1,0,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,1,0),new Q(0,-1,0)],this._cubeUps=[new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,0,1),new Q(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),gr.setFromMatrixPosition(e.matrixWorld),n.position.copy(gr),Gl.copy(n.position),Gl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Gl),n.updateMatrixWorld(),s.makeTranslation(-gr.x,-gr.y,-gr.z),Yu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yu,n.coordinateSystem,n.reversedDepth)}}class ol extends rl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class al extends kc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,h=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=l*this.view.offsetY,h=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ap extends Nf{constructor(){super(new al(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rp extends rl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Ap}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ff extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Of{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Ju=new Ft;class Cp{constructor(e,t,n=0,s=1/0){this.ray=new Br(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ka,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ju.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ju),this}intersectObject(e,t=!0,n=[]){return fc(e,this,n,t),n.sort(Zu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)fc(e[s],this,n,t);return n.sort(Zu),n}}function Zu(i,e){return i.distance-e.distance}function fc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)fc(r[o],e,t,!0)}}class Pp{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Lt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Lt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Dp extends Ys{constructor(e=10,t=10,n=4473924,s=8947848){n=new vt(n),s=new vt(s);const r=t/2,o=e/t,a=e/2,h=[],u=[];for(let f=0,d=0,p=-a;f<=t;f++,p+=o){h.push(-a,0,p,a,0,p),h.push(p,0,-a,p,0,a);const g=f===r?n:s;g.toArray(u,d),d+=3,g.toArray(u,d),d+=3,g.toArray(u,d),d+=3,g.toArray(u,d),d+=3}const l=new Nt;l.setAttribute("position",new Rt(h,3)),l.setAttribute("color",new Rt(u,3));const c=new us({vertexColors:!0,toneMapped:!1});super(l,c),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const Ro=new ri;class Ip extends Ys{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Nt;r.setIndex(new vn(n,1)),r.setAttribute("position",new vn(s,3)),super(r,new us({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Ro.setFromObject(this.object),Ro.isEmpty())return;const e=Ro.min,t=Ro.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Lp extends Hi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function $u(i,e,t,n){const s=Up(n);switch(t){case Ic:return i*e;case ja:return i*e/s.components*s.byteLength;case Ya:return i*e/s.components*s.byteLength;case Uc:return i*e*2/s.components*s.byteLength;case Ja:return i*e*2/s.components*s.byteLength;case Lc:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case Za:return i*e*4/s.components*s.byteLength;case Mr:case Sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yr:case Er:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sa:case oa:return Math.max(i,16)*Math.max(e,8)/4;case ia:case ra:return Math.max(i,8)*Math.max(e,8)/2;case aa:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ha:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case da:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ma:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ga:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case va:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _a:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ea:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ba:case Ta:case wa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Aa:case Ra:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ca:case Pa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Up(i){switch(i){case qn:case Rc:return{byteLength:1,components:1};case Ws:case Cc:case kn:return{byteLength:2,components:1};case Xa:case qa:return{byteLength:2,components:4};case Vi:case Wa:case Wn:return{byteLength:4,components:1};case Pc:case Dc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Bf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function zp(i){const e=new WeakMap;function t(a,h){const u=a.array,l=a.usage,c=u.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,u,l),a.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:c}}function n(a,h,u){const l=h.array,c=h.updateRanges;if(i.bindBuffer(u,a),c.length===0)i.bufferSubData(u,0,l);else{c.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<c.length;d++){const p=c[f],g=c[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++f,c[f]=g)}c.length=f+1;for(let d=0,p=c.length;d<p;d++){const g=c[d];i.bufferSubData(u,g.start*l.BYTES_PER_ELEMENT,l,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const h=e.get(a);h&&(i.deleteBuffer(h.buffer),e.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=e.get(a);(!l||l.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,h));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,h),u.version=a.version}}return{get:s,remove:r,update:o}}var Np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fp=`#ifdef USE_ALPHAHASH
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
#endif`,Op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gp=`#ifdef USE_AOMAP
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
#endif`,Hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wp=`#ifdef USE_BATCHING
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
#endif`,Xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jp=`#ifdef USE_IRIDESCENCE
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
#endif`,Zp=`#ifdef USE_BUMPMAP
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,r0=`#define PI 3.141592653589793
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
} // validated`,o0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,a0=`vec3 transformedNormal = objectNormal;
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
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f0="gl_FragColor = linearToOutputTexel( gl_FragColor );",d0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E0=`#ifdef USE_GRADIENTMAP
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
}`,b0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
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
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L0=`PhysicalMaterial material;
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
#endif`,U0=`struct PhysicalMaterial {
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
}`,z0=`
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X0=`#if defined( USE_POINTS_UV )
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
#endif`,q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sm=`#ifdef USE_NORMALMAP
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
#endif`,rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mm=`float getShadowMask() {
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
}`,Sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ym=`#ifdef USE_SKINNING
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
#endif`,Em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,Tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nm=`uniform sampler2D t2D;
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`#include <common>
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
}`,Gm=`#if DEPTH_PACKING == 3200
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
}`,Hm=`#define DISTANCE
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`uniform float scale;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,Zm=`uniform vec3 diffuse;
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
}`,$m=`#define LAMBERT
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
}`,Km=`#define LAMBERT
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
}`,Qm=`#define MATCAP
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
}`,e1=`#define MATCAP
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
}`,t1=`#define NORMAL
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
}`,n1=`#define NORMAL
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
}`,i1=`#define PHONG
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
}`,s1=`#define PHONG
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
}`,r1=`#define STANDARD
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
}`,o1=`#define STANDARD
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
}`,a1=`#define TOON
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
}`,l1=`#define TOON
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
}`,c1=`uniform float size;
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
}`,u1=`uniform vec3 diffuse;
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
}`,h1=`#include <common>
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
}`,f1=`uniform vec3 color;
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
}`,d1=`uniform float rotation;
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
}`,p1=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:Np,alphahash_pars_fragment:Fp,alphamap_fragment:Op,alphamap_pars_fragment:Bp,alphatest_fragment:kp,alphatest_pars_fragment:Vp,aomap_fragment:Gp,aomap_pars_fragment:Hp,batching_pars_vertex:Wp,batching_vertex:Xp,begin_vertex:qp,beginnormal_vertex:jp,bsdfs:Yp,iridescence_fragment:Jp,bumpmap_pars_fragment:Zp,clipping_planes_fragment:$p,clipping_planes_pars_fragment:Kp,clipping_planes_pars_vertex:Qp,clipping_planes_vertex:e0,color_fragment:t0,color_pars_fragment:n0,color_pars_vertex:i0,color_vertex:s0,common:r0,cube_uv_reflection_fragment:o0,defaultnormal_vertex:a0,displacementmap_pars_vertex:l0,displacementmap_vertex:c0,emissivemap_fragment:u0,emissivemap_pars_fragment:h0,colorspace_fragment:f0,colorspace_pars_fragment:d0,envmap_fragment:p0,envmap_common_pars_fragment:m0,envmap_pars_fragment:g0,envmap_pars_vertex:x0,envmap_physical_pars_fragment:R0,envmap_vertex:v0,fog_vertex:_0,fog_pars_vertex:M0,fog_fragment:S0,fog_pars_fragment:y0,gradientmap_pars_fragment:E0,lightmap_pars_fragment:b0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:w0,lights_pars_begin:A0,lights_toon_fragment:C0,lights_toon_pars_fragment:P0,lights_phong_fragment:D0,lights_phong_pars_fragment:I0,lights_physical_fragment:L0,lights_physical_pars_fragment:U0,lights_fragment_begin:z0,lights_fragment_maps:N0,lights_fragment_end:F0,logdepthbuf_fragment:O0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:k0,logdepthbuf_vertex:V0,map_fragment:G0,map_pars_fragment:H0,map_particle_fragment:W0,map_particle_pars_fragment:X0,metalnessmap_fragment:q0,metalnessmap_pars_fragment:j0,morphinstance_vertex:Y0,morphcolor_vertex:J0,morphnormal_vertex:Z0,morphtarget_pars_vertex:$0,morphtarget_vertex:K0,normal_fragment_begin:Q0,normal_fragment_maps:em,normal_pars_fragment:tm,normal_pars_vertex:nm,normal_vertex:im,normalmap_pars_fragment:sm,clearcoat_normal_fragment_begin:rm,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:am,iridescence_pars_fragment:lm,opaque_fragment:cm,packing:um,premultiplied_alpha_fragment:hm,project_vertex:fm,dithering_fragment:dm,dithering_pars_fragment:pm,roughnessmap_fragment:mm,roughnessmap_pars_fragment:gm,shadowmap_pars_fragment:xm,shadowmap_pars_vertex:vm,shadowmap_vertex:_m,shadowmask_pars_fragment:Mm,skinbase_vertex:Sm,skinning_pars_vertex:ym,skinning_vertex:Em,skinnormal_vertex:bm,specularmap_fragment:Tm,specularmap_pars_fragment:wm,tonemapping_fragment:Am,tonemapping_pars_fragment:Rm,transmission_fragment:Cm,transmission_pars_fragment:Pm,uv_pars_fragment:Dm,uv_pars_vertex:Im,uv_vertex:Lm,worldpos_vertex:Um,background_vert:zm,background_frag:Nm,backgroundCube_vert:Fm,backgroundCube_frag:Om,cube_vert:Bm,cube_frag:km,depth_vert:Vm,depth_frag:Gm,distanceRGBA_vert:Hm,distanceRGBA_frag:Wm,equirect_vert:Xm,equirect_frag:qm,linedashed_vert:jm,linedashed_frag:Ym,meshbasic_vert:Jm,meshbasic_frag:Zm,meshlambert_vert:$m,meshlambert_frag:Km,meshmatcap_vert:Qm,meshmatcap_frag:e1,meshnormal_vert:t1,meshnormal_frag:n1,meshphong_vert:i1,meshphong_frag:s1,meshphysical_vert:r1,meshphysical_frag:o1,meshtoon_vert:a1,meshtoon_frag:l1,points_vert:c1,points_frag:u1,shadow_vert:h1,shadow_frag:f1,sprite_vert:d1,sprite_frag:p1},ft={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},ei={basic:{uniforms:En([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:En([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new vt(0)}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:En([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:En([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:En([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new vt(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:En([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:En([ft.points,ft.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:En([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:En([ft.common,ft.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:En([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:En([ft.sprite,ft.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distanceRGBA:{uniforms:En([ft.common,ft.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distanceRGBA_vert,fragmentShader:It.distanceRGBA_frag},shadow:{uniforms:En([ft.lights,ft.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};ei.physical={uniforms:En([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};const Co={r:0,b:0,g:0},Zi=new jn,m1=new Ft;function g1(i,e,t,n,s,r,o){const a=new vt(0);let h=r===!0?0:1,u,l,c=null,f=0,d=null;function p(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?t:e).get(y)),y}function g(E){let y=!1;const B=p(E);B===null?m(a,h):B&&B.isColor&&(m(B,1),y=!0);const N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(E,y){const B=p(y);B&&(B.isCubeTexture||B.mapping===Fr)?(l===void 0&&(l=new Je(new Yn(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:js(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(N,q,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Zi.copy(y.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),l.material.uniforms.envMap.value=B,l.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(m1.makeRotationFromEuler(Zi)),l.material.toneMapped=Bt.getTransfer(B.colorSpace)!==Wt,(c!==B||f!==B.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,c=B,f=B.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):B&&B.isTexture&&(u===void 0&&(u=new Je(new rn(2,2),new nn({name:"BackgroundMaterial",uniforms:js(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=B,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=Bt.getTransfer(B.colorSpace)!==Wt,B.matrixAutoUpdate===!0&&B.updateMatrix(),u.material.uniforms.uvTransform.value.copy(B.matrix),(c!==B||f!==B.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,c=B,f=B.version,d=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null))}function m(E,y){E.getRGB(Co,pf(i)),n.buffers.color.setClear(Co.r,Co.g,Co.b,y,o)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,y=1){a.set(E),h=y,m(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(E){h=E,m(a,h)},render:g,addToRenderList:x,dispose:S}}function x1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(R,j,te,se,de){let me=!1;const Me=c(se,te,j);r!==Me&&(r=Me,u(r.object)),me=d(R,se,te,de),me&&p(R,se,te,de),de!==null&&e.update(de,i.ELEMENT_ARRAY_BUFFER),(me||o)&&(o=!1,y(R,j,te,se),de!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(de).buffer))}function h(){return i.createVertexArray()}function u(R){return i.bindVertexArray(R)}function l(R){return i.deleteVertexArray(R)}function c(R,j,te){const se=te.wireframe===!0;let de=n[R.id];de===void 0&&(de={},n[R.id]=de);let me=de[j.id];me===void 0&&(me={},de[j.id]=me);let Me=me[se];return Me===void 0&&(Me=f(h()),me[se]=Me),Me}function f(R){const j=[],te=[],se=[];for(let de=0;de<t;de++)j[de]=0,te[de]=0,se[de]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:te,attributeDivisors:se,object:R,attributes:{},index:null}}function d(R,j,te,se){const de=r.attributes,me=j.attributes;let Me=0;const De=te.getAttributes();for(const he in De)if(De[he].location>=0){const Oe=de[he];let We=me[he];if(We===void 0&&(he==="instanceMatrix"&&R.instanceMatrix&&(We=R.instanceMatrix),he==="instanceColor"&&R.instanceColor&&(We=R.instanceColor)),Oe===void 0||Oe.attribute!==We||We&&Oe.data!==We.data)return!0;Me++}return r.attributesNum!==Me||r.index!==se}function p(R,j,te,se){const de={},me=j.attributes;let Me=0;const De=te.getAttributes();for(const he in De)if(De[he].location>=0){let Oe=me[he];Oe===void 0&&(he==="instanceMatrix"&&R.instanceMatrix&&(Oe=R.instanceMatrix),he==="instanceColor"&&R.instanceColor&&(Oe=R.instanceColor));const We={};We.attribute=Oe,Oe&&Oe.data&&(We.data=Oe.data),de[he]=We,Me++}r.attributes=de,r.attributesNum=Me,r.index=se}function g(){const R=r.newAttributes;for(let j=0,te=R.length;j<te;j++)R[j]=0}function x(R){m(R,0)}function m(R,j){const te=r.newAttributes,se=r.enabledAttributes,de=r.attributeDivisors;te[R]=1,se[R]===0&&(i.enableVertexAttribArray(R),se[R]=1),de[R]!==j&&(i.vertexAttribDivisor(R,j),de[R]=j)}function S(){const R=r.newAttributes,j=r.enabledAttributes;for(let te=0,se=j.length;te<se;te++)j[te]!==R[te]&&(i.disableVertexAttribArray(te),j[te]=0)}function E(R,j,te,se,de,me,Me){Me===!0?i.vertexAttribIPointer(R,j,te,de,me):i.vertexAttribPointer(R,j,te,se,de,me)}function y(R,j,te,se){g();const de=se.attributes,me=te.getAttributes(),Me=j.defaultAttributeValues;for(const De in me){const he=me[De];if(he.location>=0){let Te=de[De];if(Te===void 0&&(De==="instanceMatrix"&&R.instanceMatrix&&(Te=R.instanceMatrix),De==="instanceColor"&&R.instanceColor&&(Te=R.instanceColor)),Te!==void 0){const Oe=Te.normalized,We=Te.itemSize,Pe=e.get(Te);if(Pe===void 0)continue;const He=Pe.buffer,tt=Pe.type,Re=Pe.bytesPerElement,oe=tt===i.INT||tt===i.UNSIGNED_INT||Te.gpuType===Wa;if(Te.isInterleavedBufferAttribute){const ce=Te.data,Le=ce.stride,ve=Te.offset;if(ce.isInstancedInterleavedBuffer){for(let we=0;we<he.locationSize;we++)m(he.location+we,ce.meshPerAttribute);R.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let we=0;we<he.locationSize;we++)x(he.location+we);i.bindBuffer(i.ARRAY_BUFFER,He);for(let we=0;we<he.locationSize;we++)E(he.location+we,We/he.locationSize,tt,Oe,Le*Re,(ve+We/he.locationSize*we)*Re,oe)}else{if(Te.isInstancedBufferAttribute){for(let ce=0;ce<he.locationSize;ce++)m(he.location+ce,Te.meshPerAttribute);R.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let ce=0;ce<he.locationSize;ce++)x(he.location+ce);i.bindBuffer(i.ARRAY_BUFFER,He);for(let ce=0;ce<he.locationSize;ce++)E(he.location+ce,We/he.locationSize,tt,Oe,We*Re,We/he.locationSize*ce*Re,oe)}}else if(Me!==void 0){const Oe=Me[De];if(Oe!==void 0)switch(Oe.length){case 2:i.vertexAttrib2fv(he.location,Oe);break;case 3:i.vertexAttrib3fv(he.location,Oe);break;case 4:i.vertexAttrib4fv(he.location,Oe);break;default:i.vertexAttrib1fv(he.location,Oe)}}}}S()}function B(){F();for(const R in n){const j=n[R];for(const te in j){const se=j[te];for(const de in se)l(se[de].object),delete se[de];delete j[te]}delete n[R]}}function N(R){if(n[R.id]===void 0)return;const j=n[R.id];for(const te in j){const se=j[te];for(const de in se)l(se[de].object),delete se[de];delete j[te]}delete n[R.id]}function q(R){for(const j in n){const te=n[j];if(te[R.id]===void 0)continue;const se=te[R.id];for(const de in se)l(se[de].object),delete se[de];delete te[R.id]}}function F(){A(),o=!0,r!==s&&(r=s,u(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:A,dispose:B,releaseStatesOfGeometry:N,releaseStatesOfProgram:q,initAttributes:g,enableAttribute:x,disableUnusedAttributes:S}}function v1(i,e,t){let n;function s(u){n=u}function r(u,l){i.drawArrays(n,u,l),t.update(l,n,1)}function o(u,l,c){c!==0&&(i.drawArraysInstanced(n,u,l,c),t.update(l,n,c))}function a(u,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,l,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p];t.update(d,n,1)}function h(u,l,c,f){if(c===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<u.length;p++)o(u[p],l[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,u,0,l,0,f,0,c);let p=0;for(let g=0;g<c;g++)p+=l[g]*f[g];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function _1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const q=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(q){return!(q!==Pn&&n.convert(q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(q){const F=q===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(q!==qn&&n.convert(q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&q!==Wn&&!F)}function h(q){if(q==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";q="mediump"}return q==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const l=h(u);l!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);const c=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=p>0,N=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:B,maxSamples:N}}function M1(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Oi,a=new Dt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(c,f){const d=c.length!==0||f||n!==0||s;return s=f,n=c.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,f){t=l(c,f,0)},this.setState=function(c,f,d){const p=c.clippingPlanes,g=c.clipIntersection,x=c.clipShadows,m=i.get(c);if(!s||p===null||p.length===0||r&&!x)r?l(null):u();else{const S=r?0:n,E=S*4;let y=m.clippingState||null;h.value=y,y=l(p,f,E,d);for(let B=0;B!==E;++B)y[B]=t[B];m.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function u(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(c,f,d,p){const g=c!==null?c.length:0;let x=null;if(g!==0){if(x=h.value,p!==!0||x===null){const m=d+g*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<m)&&(x=new Float32Array(m));for(let E=0,y=d;E!==g;++E,y+=4)o.copy(c[E]).applyMatrix4(S,a),o.normal.toArray(x,y),x[y+3]=o.constant}h.value=x,h.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}}function S1(i){let e=new WeakMap;function t(o,a){return a===Ar?o.mapping=os:a===ta&&(o.mapping=as),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ar||a===ta)if(e.has(o)){const h=e.get(o).texture;return t(h,o.mapping)}else{const h=o.image;if(h&&h.height>0){const u=new gf(h.height);return u.fromEquirectangularTexture(i,o),e.set(o,u),o.addEventListener("dispose",s),t(u.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const h=e.get(a);h!==void 0&&(e.delete(a),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Fs=4,Ku=[.125,.215,.35,.446,.526,.582],ts=20,Hl=new al,Qu=new vt;let Wl=null,Xl=0,ql=0,jl=!1;const es=(1+Math.sqrt(5))/2,Ls=1/es,eh=[new Q(-es,Ls,0),new Q(es,Ls,0),new Q(-Ls,0,es),new Q(Ls,0,es),new Q(0,es,-Ls),new Q(0,es,Ls),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],y1=new Q;class Fa{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=y1}=r;Wl=this._renderer.getRenderTarget(),Xl=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel(),jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,a),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wl,Xl,ql),this._renderer.xr.enabled=jl,e.scissorTest=!1,Po(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===os||e.mapping===as?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wl=this._renderer.getRenderTarget(),Xl=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel(),jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:kn,format:Pn,colorSpace:Gi,depthBuffer:!1},s=th(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=th(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E1(r)),this._blurMaterial=b1(r,e,t)}return s}_compileMaterial(e){const t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,Hl)}_sceneToCubeUV(e,t,n,s,r){const h=new On(90,1,t,n),u=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,f=c.autoClear,d=c.toneMapping;c.getClearColor(Qu),c.toneMapping=Ai,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(s),c.clearDepth(),c.setRenderTarget(null));const g=new pn({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),x=new Je(new Yn,g);let m=!1;const S=e.background;S?S.isColor&&(g.color.copy(S),e.background=null,m=!0):(g.color.copy(Qu),m=!0);for(let E=0;E<6;E++){const y=E%3;y===0?(h.up.set(0,u[E],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+l[E],r.y,r.z)):y===1?(h.up.set(0,0,u[E]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+l[E],r.z)):(h.up.set(0,u[E],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+l[E]));const B=this._cubeSize;Po(s,y*B,E>2?B:0,B,B),c.setRenderTarget(s),m&&c.render(x,h),c.render(e,h)}x.geometry.dispose(),x.material.dispose(),c.toneMapping=d,c.autoClear=f,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===os||e.mapping===as;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const h=this._cubeSize;Po(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(o,Hl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=eh[(s-r-1)%eh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const h=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,c=new Je(this._lodPlanes[s],u),f=u.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ts-1),g=r/p,x=isFinite(r)?1+Math.floor(l*g):ts;x>ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ts}`);const m=[];let S=0;for(let q=0;q<ts;++q){const F=q/g,A=Math.exp(-F*F/2);m.push(A),q===0?S+=A:q<x&&(S+=2*A)}for(let q=0;q<m.length;q++)m[q]=m[q]/S;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:E}=this;f.dTheta.value=p,f.mipInt.value=E-n;const y=this._sizeLods[s],B=3*y*(s>E-Fs?s-E+Fs:0),N=4*(this._cubeSize-y);Po(t,B,N,3*y,2*y),h.setRenderTarget(t),h.render(c,Hl)}}function E1(i){const e=[],t=[],n=[];let s=i;const r=i-Fs+1+Ku.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let h=1/a;o>i-Fs?h=Ku[o-i+Fs-1]:o===0&&(h=0),n.push(h);const u=1/(a-2),l=-u,c=1+u,f=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,p=6,g=3,x=2,m=1,S=new Float32Array(g*p*d),E=new Float32Array(x*p*d),y=new Float32Array(m*p*d);for(let N=0;N<d;N++){const q=N%3*2/3-1,F=N>2?0:-1,A=[q,F,0,q+2/3,F,0,q+2/3,F+1,0,q,F,0,q+2/3,F+1,0,q,F+1,0];S.set(A,g*p*N),E.set(f,x*p*N);const R=[N,N,N,N,N,N];y.set(R,m*p*N)}const B=new Nt;B.setAttribute("position",new vn(S,g)),B.setAttribute("uv",new vn(E,x)),B.setAttribute("faceIndex",new vn(y,m)),e.push(B),s>Fs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function th(i,e,t){const n=new bn(i,e,t);return n.texture.mapping=Fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Po(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function b1(i,e,t){const n=new Float32Array(ts),s=new Q(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function nh(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function ih(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Qc(){return`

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
	`}function T1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const h=a.mapping,u=h===Ar||h===ta,l=h===os||h===as;if(u||l){let c=e.get(a);const f=c!==void 0?c.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Fa(i)),c=u?t.fromEquirectangular(a,c):t.fromCubemap(a,c),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),c.texture;if(c!==void 0)return c.texture;{const d=a.image;return u&&d&&d.height>0||l&&d&&s(d)?(t===null&&(t=new Fa(i)),c=u?t.fromEquirectangular(a):t.fromCubemap(a),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),a.addEventListener("dispose",r),c.texture):null}}}return a}function s(a){let h=0;const u=6;for(let l=0;l<u;l++)a[l]!==void 0&&h++;return h===u}function r(a){const h=a.target;h.removeEventListener("dispose",r);const u=e.get(h);u!==void 0&&(e.delete(h),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function w1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Dr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function A1(i,e,t,n){const s={},r=new WeakMap;function o(c){const f=c.target;f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(c,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function h(c){const f=c.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function u(c){const f=[],d=c.index,p=c.attributes.position;let g=0;if(d!==null){const S=d.array;g=d.version;for(let E=0,y=S.length;E<y;E+=3){const B=S[E+0],N=S[E+1],q=S[E+2];f.push(B,N,N,q,q,B)}}else if(p!==void 0){const S=p.array;g=p.version;for(let E=0,y=S.length/3-1;E<y;E+=3){const B=E+0,N=E+1,q=E+2;f.push(B,N,N,q,q,B)}}else return;const x=new(lf(f)?Bc:Oc)(f,1);x.version=g;const m=r.get(c);m&&e.remove(m),r.set(c,x)}function l(c){const f=r.get(c);if(f){const d=c.index;d!==null&&f.version<d.version&&u(c)}else u(c);return r.get(c)}return{get:a,update:h,getWireframeAttribute:l}}function R1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function h(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function u(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function l(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let x=0;for(let m=0;m<p;m++)x+=d[m];t.update(x,n,1)}function c(f,d,p,g){if(p===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<f.length;m++)u(f[m]/o,d[m],g[m]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,p);let m=0;for(let S=0;S<p;S++)m+=d[S]*g[S];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=u,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function C1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function P1(i,e,t){const n=new WeakMap,s=new Yt;function r(o,a,h){const u=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=l!==void 0?l.length:0;let f=n.get(a);if(f===void 0||f.count!==c){let A=function(){q.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let E=0;d===!0&&(E=1),p===!0&&(E=2),g===!0&&(E=3);let y=a.attributes.position.count*E,B=1;y>e.maxTextureSize&&(B=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const N=new Float32Array(y*B*4*c),q=new Fc(N,y,B,c);q.type=Wn,q.needsUpdate=!0;const F=E*4;for(let R=0;R<c;R++){const j=x[R],te=m[R],se=S[R],de=y*B*4*R;for(let me=0;me<j.count;me++){const Me=me*F;d===!0&&(s.fromBufferAttribute(j,me),N[de+Me+0]=s.x,N[de+Me+1]=s.y,N[de+Me+2]=s.z,N[de+Me+3]=0),p===!0&&(s.fromBufferAttribute(te,me),N[de+Me+4]=s.x,N[de+Me+5]=s.y,N[de+Me+6]=s.z,N[de+Me+7]=0),g===!0&&(s.fromBufferAttribute(se,me),N[de+Me+8]=s.x,N[de+Me+9]=s.y,N[de+Me+10]=s.z,N[de+Me+11]=se.itemSize===4?s.w:1)}}f={count:c,texture:q,size:new Xe(y,B)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<u.length;g++)d+=u[g];const p=a.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",p),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function D1(i,e,t,n){let s=new WeakMap;function r(h){const u=n.render.frame,l=h.geometry,c=e.get(h,l);if(s.get(c)!==u&&(e.update(c),s.set(c,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==u&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,u))),h.isSkinnedMesh){const f=h.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return c}function o(){s=new WeakMap}function a(h){const u=h.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}const kf=new xn,sh=new tl(1,1),Vf=new Fc,Gf=new ff,Hf=new Vc,rh=[],oh=[],ah=new Float32Array(16),lh=new Float32Array(9),ch=new Float32Array(4);function er(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=rh[s];if(r===void 0&&(r=new Float32Array(s),rh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ll(i,e){let t=oh[e];t===void 0&&(t=new Int32Array(e),oh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function I1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function L1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function U1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function z1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function N1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;ch.set(n),i.uniformMatrix2fv(this.addr,!1,ch),an(t,n)}}function F1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;lh.set(n),i.uniformMatrix3fv(this.addr,!1,lh),an(t,n)}}function O1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;ah.set(n),i.uniformMatrix4fv(this.addr,!1,ah),an(t,n)}}function B1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function k1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function V1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function G1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function H1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function W1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function X1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function q1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function j1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(sh.compareFunction=zc,r=sh):r=kf,t.setTexture2D(e||r,s)}function Y1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gf,s)}function J1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Hf,s)}function Z1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Vf,s)}function $1(i){switch(i){case 5126:return I1;case 35664:return L1;case 35665:return U1;case 35666:return z1;case 35674:return N1;case 35675:return F1;case 35676:return O1;case 5124:case 35670:return B1;case 35667:case 35671:return k1;case 35668:case 35672:return V1;case 35669:case 35673:return G1;case 5125:return H1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return j1;case 35679:case 36299:case 36307:return Y1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return Z1}}function K1(i,e){i.uniform1fv(this.addr,e)}function Q1(i,e){const t=er(e,this.size,2);i.uniform2fv(this.addr,t)}function eg(i,e){const t=er(e,this.size,3);i.uniform3fv(this.addr,t)}function tg(i,e){const t=er(e,this.size,4);i.uniform4fv(this.addr,t)}function ng(i,e){const t=er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ig(i,e){const t=er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sg(i,e){const t=er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function rg(i,e){i.uniform1iv(this.addr,e)}function og(i,e){i.uniform2iv(this.addr,e)}function ag(i,e){i.uniform3iv(this.addr,e)}function lg(i,e){i.uniform4iv(this.addr,e)}function cg(i,e){i.uniform1uiv(this.addr,e)}function ug(i,e){i.uniform2uiv(this.addr,e)}function hg(i,e){i.uniform3uiv(this.addr,e)}function fg(i,e){i.uniform4uiv(this.addr,e)}function dg(i,e,t){const n=this.cache,s=e.length,r=ll(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||kf,r[o])}function pg(i,e,t){const n=this.cache,s=e.length,r=ll(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Gf,r[o])}function mg(i,e,t){const n=this.cache,s=e.length,r=ll(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Hf,r[o])}function gg(i,e,t){const n=this.cache,s=e.length,r=ll(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Vf,r[o])}function xg(i){switch(i){case 5126:return K1;case 35664:return Q1;case 35665:return eg;case 35666:return tg;case 35674:return ng;case 35675:return ig;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return og;case 35668:case 35672:return ag;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return ug;case 36295:return hg;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}class vg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$1(t.type)}}class _g{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xg(t.type)}}class Mg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Yl=/(\w+)(\])?(\[|\.)?/g;function uh(i,e){i.seq.push(e),i.map[e.id]=e}function Sg(i,e,t){const n=i.name,s=n.length;for(Yl.lastIndex=0;;){const r=Yl.exec(n),o=Yl.lastIndex;let a=r[1];const h=r[2]==="]",u=r[3];if(h&&(a=a|0),u===void 0||u==="["&&o+2===s){uh(t,u===void 0?new vg(a,i,e):new _g(a,i,e));break}else{let c=t.map[a];c===void 0&&(c=new Mg(a),uh(t,c)),t=c}}}class Vo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Sg(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function hh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const yg=37297;let Eg=0;function bg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const fh=new Dt;function Tg(i){Bt._getMatrix(fh,Bt.workingColorSpace,i);const e=`mat3( ${fh.elements.map(t=>t.toFixed(4))} )`;switch(Bt.getTransfer(i)){case Rr:return[e,"LinearTransferOETF"];case Wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+bg(i.getShaderSource(e),a)}else return r}function wg(i,e){const t=Tg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ag(i,e){let t;switch(e){case Sc:t="Linear";break;case yc:t="Reinhard";break;case Ec:t="Cineon";break;case Ha:t="ACESFilmic";break;case Tc:t="AgX";break;case wc:t="Neutral";break;case bc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Do=new Q;function Rg(){Bt.getLuminanceCoefficients(Do);const i=Do.x.toFixed(4),e=Do.y.toFixed(4),t=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function Pg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Dg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function _r(i){return i!==""}function ph(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function dc(i){return i.replace(Ig,Ug)}const Lg=new Map;function Ug(i,e){let t=It[e];if(t===void 0){const n=Lg.get(e);if(n!==void 0)t=It[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return dc(t)}const zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gh(i){return i.replace(zg,Ng)}function Ng(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Fg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===vc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===_c?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ci&&(e="SHADOWMAP_TYPE_VSM"),e}function Og(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case os:case as:e="ENVMAP_TYPE_CUBE";break;case Fr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Bg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case as:e="ENVMAP_MODE_REFRACTION";break}return e}function kg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ga:e="ENVMAP_BLENDING_MULTIPLY";break;case jh:e="ENVMAP_BLENDING_MIX";break;case Yh:e="ENVMAP_BLENDING_ADD";break}return e}function Vg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Gg(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const h=Fg(t),u=Og(t),l=Bg(t),c=kg(t),f=Vg(t),d=Cg(t),p=Pg(r),g=s.createProgram();let x,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(_r).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(_r).join(`
`),m.length>0&&(m+=`
`)):(x=[xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),m=[xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?It.tonemapping_pars_fragment:"",t.toneMapping!==Ai?Ag("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,wg("linearToOutputTexel",t.outputColorSpace),Rg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_r).join(`
`)),o=dc(o),o=ph(o,t),o=mh(o,t),a=dc(a),a=ph(a,t),a=mh(a,t),o=gh(o),a=gh(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const E=S+x+o,y=S+m+a,B=hh(s,s.VERTEX_SHADER,E),N=hh(s,s.FRAGMENT_SHADER,y);s.attachShader(g,B),s.attachShader(g,N),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function q(j){if(i.debug.checkShaderErrors){const te=s.getProgramInfoLog(g)||"",se=s.getShaderInfoLog(B)||"",de=s.getShaderInfoLog(N)||"",me=te.trim(),Me=se.trim(),De=de.trim();let he=!0,Te=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(he=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,B,N);else{const Oe=dh(s,B,"vertex"),We=dh(s,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+me+`
`+Oe+`
`+We)}else me!==""?console.warn("THREE.WebGLProgram: Program Info Log:",me):(Me===""||De==="")&&(Te=!1);Te&&(j.diagnostics={runnable:he,programLog:me,vertexShader:{log:Me,prefix:x},fragmentShader:{log:De,prefix:m}})}s.deleteShader(B),s.deleteShader(N),F=new Vo(s,g),A=Dg(s,g)}let F;this.getUniforms=function(){return F===void 0&&q(this),F};let A;this.getAttributes=function(){return A===void 0&&q(this),A};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,yg)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Eg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=B,this.fragmentShader=N,this}let Hg=0;class Wg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Xg(e),t.set(e,n)),n}}class Xg{constructor(e){this.id=Hg++,this.code=e,this.usedTimes=0}}function qg(i,e,t,n,s,r,o){const a=new Ka,h=new Wg,u=new Set,l=[],c=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(A){return u.add(A),A===0?"uv":`uv${A}`}function x(A,R,j,te,se){const de=te.fog,me=se.geometry,Me=A.isMeshStandardMaterial?te.environment:null,De=(A.isMeshStandardMaterial?t:e).get(A.envMap||Me),he=De&&De.mapping===Fr?De.image.height:null,Te=p[A.type];A.precision!==null&&(d=s.getMaxPrecision(A.precision),d!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",d,"instead."));const Oe=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,We=Oe!==void 0?Oe.length:0;let Pe=0;me.morphAttributes.position!==void 0&&(Pe=1),me.morphAttributes.normal!==void 0&&(Pe=2),me.morphAttributes.color!==void 0&&(Pe=3);let He,tt,Re,oe;if(Te){const ke=ei[Te];He=ke.vertexShader,tt=ke.fragmentShader}else He=A.vertexShader,tt=A.fragmentShader,h.update(A),Re=h.getVertexShaderID(A),oe=h.getFragmentShaderID(A);const ce=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),ve=se.isInstancedMesh===!0,we=se.isBatchedMesh===!0,et=!!A.map,bt=!!A.matcap,K=!!De,Ue=!!A.aoMap,ye=!!A.lightMap,Ee=!!A.bumpMap,be=!!A.normalMap,Ce=!!A.displacementMap,Be=!!A.emissiveMap,je=!!A.metalnessMap,_t=!!A.roughnessMap,St=A.anisotropy>0,G=A.clearcoat>0,C=A.dispersion>0,ue=A.iridescence>0,H=A.sheen>0,fe=A.transmission>0,ie=St&&!!A.anisotropyMap,Ne=G&&!!A.clearcoatMap,b=G&&!!A.clearcoatNormalMap,z=G&&!!A.clearcoatRoughnessMap,X=ue&&!!A.iridescenceMap,D=ue&&!!A.iridescenceThicknessMap,T=H&&!!A.sheenColorMap,V=H&&!!A.sheenRoughnessMap,O=!!A.specularMap,ee=!!A.specularColorMap,v=!!A.specularIntensityMap,_=fe&&!!A.transmissionMap,P=fe&&!!A.thicknessMap,I=!!A.gradientMap,L=!!A.alphaMap,W=A.alphaTest>0,J=!!A.alphaHash,Z=!!A.extensions;let ge=Ai;A.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(ge=i.toneMapping);const Ae={shaderID:Te,shaderType:A.type,shaderName:A.name,vertexShader:He,fragmentShader:tt,defines:A.defines,customVertexShaderID:Re,customFragmentShaderID:oe,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:d,batching:we,batchingColor:we&&se._colorsTexture!==null,instancing:ve,instancingColor:ve&&se.instanceColor!==null,instancingMorph:ve&&se.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Gi,alphaToCoverage:!!A.alphaToCoverage,map:et,matcap:bt,envMap:K,envMapMode:K&&De.mapping,envMapCubeUVHeight:he,aoMap:Ue,lightMap:ye,bumpMap:Ee,normalMap:be,displacementMap:f&&Ce,emissiveMap:Be,normalMapObjectSpace:be&&A.normalMapType===Kh,normalMapTangentSpace:be&&A.normalMapType===Or,metalnessMap:je,roughnessMap:_t,anisotropy:St,anisotropyMap:ie,clearcoat:G,clearcoatMap:Ne,clearcoatNormalMap:b,clearcoatRoughnessMap:z,dispersion:C,iridescence:ue,iridescenceMap:X,iridescenceThicknessMap:D,sheen:H,sheenColorMap:T,sheenRoughnessMap:V,specularMap:O,specularColorMap:ee,specularIntensityMap:v,transmission:fe,transmissionMap:_,thicknessMap:P,gradientMap:I,opaque:A.transparent===!1&&A.blending===is&&A.alphaToCoverage===!1,alphaMap:L,alphaTest:W,alphaHash:J,combine:A.combine,mapUv:et&&g(A.map.channel),aoMapUv:Ue&&g(A.aoMap.channel),lightMapUv:ye&&g(A.lightMap.channel),bumpMapUv:Ee&&g(A.bumpMap.channel),normalMapUv:be&&g(A.normalMap.channel),displacementMapUv:Ce&&g(A.displacementMap.channel),emissiveMapUv:Be&&g(A.emissiveMap.channel),metalnessMapUv:je&&g(A.metalnessMap.channel),roughnessMapUv:_t&&g(A.roughnessMap.channel),anisotropyMapUv:ie&&g(A.anisotropyMap.channel),clearcoatMapUv:Ne&&g(A.clearcoatMap.channel),clearcoatNormalMapUv:b&&g(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&g(A.clearcoatRoughnessMap.channel),iridescenceMapUv:X&&g(A.iridescenceMap.channel),iridescenceThicknessMapUv:D&&g(A.iridescenceThicknessMap.channel),sheenColorMapUv:T&&g(A.sheenColorMap.channel),sheenRoughnessMapUv:V&&g(A.sheenRoughnessMap.channel),specularMapUv:O&&g(A.specularMap.channel),specularColorMapUv:ee&&g(A.specularColorMap.channel),specularIntensityMapUv:v&&g(A.specularIntensityMap.channel),transmissionMapUv:_&&g(A.transmissionMap.channel),thicknessMapUv:P&&g(A.thicknessMap.channel),alphaMapUv:L&&g(A.alphaMap.channel),vertexTangents:!!me.attributes.tangent&&(be||St),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,pointsUvs:se.isPoints===!0&&!!me.attributes.uv&&(et||L),fog:!!de,useFog:A.fog===!0,fogExp2:!!de&&de.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:Le,skinning:se.isSkinnedMesh===!0,morphTargets:me.morphAttributes.position!==void 0,morphNormals:me.morphAttributes.normal!==void 0,morphColors:me.morphAttributes.color!==void 0,morphTargetsCount:We,morphTextureStride:Pe,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&j.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:et&&A.map.isVideoTexture===!0&&Bt.getTransfer(A.map.colorSpace)===Wt,decodeVideoTextureEmissive:Be&&A.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(A.emissiveMap.colorSpace)===Wt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===kt,flipSided:A.side===gn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Z&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Z&&A.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Ae.vertexUv1s=u.has(1),Ae.vertexUv2s=u.has(2),Ae.vertexUv3s=u.has(3),u.clear(),Ae}function m(A){const R=[];if(A.shaderID?R.push(A.shaderID):(R.push(A.customVertexShaderID),R.push(A.customFragmentShaderID)),A.defines!==void 0)for(const j in A.defines)R.push(j),R.push(A.defines[j]);return A.isRawShaderMaterial===!1&&(S(R,A),E(R,A),R.push(i.outputColorSpace)),R.push(A.customProgramCacheKey),R.join()}function S(A,R){A.push(R.precision),A.push(R.outputColorSpace),A.push(R.envMapMode),A.push(R.envMapCubeUVHeight),A.push(R.mapUv),A.push(R.alphaMapUv),A.push(R.lightMapUv),A.push(R.aoMapUv),A.push(R.bumpMapUv),A.push(R.normalMapUv),A.push(R.displacementMapUv),A.push(R.emissiveMapUv),A.push(R.metalnessMapUv),A.push(R.roughnessMapUv),A.push(R.anisotropyMapUv),A.push(R.clearcoatMapUv),A.push(R.clearcoatNormalMapUv),A.push(R.clearcoatRoughnessMapUv),A.push(R.iridescenceMapUv),A.push(R.iridescenceThicknessMapUv),A.push(R.sheenColorMapUv),A.push(R.sheenRoughnessMapUv),A.push(R.specularMapUv),A.push(R.specularColorMapUv),A.push(R.specularIntensityMapUv),A.push(R.transmissionMapUv),A.push(R.thicknessMapUv),A.push(R.combine),A.push(R.fogExp2),A.push(R.sizeAttenuation),A.push(R.morphTargetsCount),A.push(R.morphAttributeCount),A.push(R.numDirLights),A.push(R.numPointLights),A.push(R.numSpotLights),A.push(R.numSpotLightMaps),A.push(R.numHemiLights),A.push(R.numRectAreaLights),A.push(R.numDirLightShadows),A.push(R.numPointLightShadows),A.push(R.numSpotLightShadows),A.push(R.numSpotLightShadowsWithMaps),A.push(R.numLightProbes),A.push(R.shadowMapType),A.push(R.toneMapping),A.push(R.numClippingPlanes),A.push(R.numClipIntersection),A.push(R.depthPacking)}function E(A,R){a.disableAll(),R.supportsVertexTextures&&a.enable(0),R.instancing&&a.enable(1),R.instancingColor&&a.enable(2),R.instancingMorph&&a.enable(3),R.matcap&&a.enable(4),R.envMap&&a.enable(5),R.normalMapObjectSpace&&a.enable(6),R.normalMapTangentSpace&&a.enable(7),R.clearcoat&&a.enable(8),R.iridescence&&a.enable(9),R.alphaTest&&a.enable(10),R.vertexColors&&a.enable(11),R.vertexAlphas&&a.enable(12),R.vertexUv1s&&a.enable(13),R.vertexUv2s&&a.enable(14),R.vertexUv3s&&a.enable(15),R.vertexTangents&&a.enable(16),R.anisotropy&&a.enable(17),R.alphaHash&&a.enable(18),R.batching&&a.enable(19),R.dispersion&&a.enable(20),R.batchingColor&&a.enable(21),R.gradientMap&&a.enable(22),A.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),A.push(a.mask)}function y(A){const R=p[A.type];let j;if(R){const te=ei[R];j=ni.clone(te.uniforms)}else j=A.uniforms;return j}function B(A,R){let j;for(let te=0,se=l.length;te<se;te++){const de=l[te];if(de.cacheKey===R){j=de,++j.usedTimes;break}}return j===void 0&&(j=new Gg(i,R,A,r),l.push(j)),j}function N(A){if(--A.usedTimes===0){const R=l.indexOf(A);l[R]=l[l.length-1],l.pop(),A.destroy()}}function q(A){h.remove(A)}function F(){h.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:y,acquireProgram:B,releaseProgram:N,releaseShaderCache:q,programs:l,dispose:F}}function jg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Yg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function vh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _h(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(c,f,d,p,g,x){let m=i[e];return m===void 0?(m={id:c.id,object:c,geometry:f,material:d,groupOrder:p,renderOrder:c.renderOrder,z:g,group:x},i[e]=m):(m.id=c.id,m.object=c,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=c.renderOrder,m.z=g,m.group=x),e++,m}function a(c,f,d,p,g,x){const m=o(c,f,d,p,g,x);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function h(c,f,d,p,g,x){const m=o(c,f,d,p,g,x);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function u(c,f){t.length>1&&t.sort(c||Yg),n.length>1&&n.sort(f||vh),s.length>1&&s.sort(f||vh)}function l(){for(let c=e,f=i.length;c<f;c++){const d=i[c];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:l,sort:u}}function Jg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new _h,i.set(n,[o])):s>=r.length?(o=new _h,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Zg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Q,color:new vt};break;case"SpotLight":t={position:new Q,direction:new Q,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[e.id]=t,t}}}function $g(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Kg=0;function Qg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ex(i){const e=new Zg,t=$g(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new Q);const s=new Q,r=new Ft,o=new Ft;function a(u){let l=0,c=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let d=0,p=0,g=0,x=0,m=0,S=0,E=0,y=0,B=0,N=0,q=0;u.sort(Qg);for(let A=0,R=u.length;A<R;A++){const j=u[A],te=j.color,se=j.intensity,de=j.distance,me=j.shadow&&j.shadow.map?j.shadow.map.texture:null;if(j.isAmbientLight)l+=te.r*se,c+=te.g*se,f+=te.b*se;else if(j.isLightProbe){for(let Me=0;Me<9;Me++)n.probe[Me].addScaledVector(j.sh.coefficients[Me],se);q++}else if(j.isDirectionalLight){const Me=e.get(j);if(Me.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){const De=j.shadow,he=t.get(j);he.shadowIntensity=De.intensity,he.shadowBias=De.bias,he.shadowNormalBias=De.normalBias,he.shadowRadius=De.radius,he.shadowMapSize=De.mapSize,n.directionalShadow[d]=he,n.directionalShadowMap[d]=me,n.directionalShadowMatrix[d]=j.shadow.matrix,S++}n.directional[d]=Me,d++}else if(j.isSpotLight){const Me=e.get(j);Me.position.setFromMatrixPosition(j.matrixWorld),Me.color.copy(te).multiplyScalar(se),Me.distance=de,Me.coneCos=Math.cos(j.angle),Me.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),Me.decay=j.decay,n.spot[g]=Me;const De=j.shadow;if(j.map&&(n.spotLightMap[B]=j.map,B++,De.updateMatrices(j),j.castShadow&&N++),n.spotLightMatrix[g]=De.matrix,j.castShadow){const he=t.get(j);he.shadowIntensity=De.intensity,he.shadowBias=De.bias,he.shadowNormalBias=De.normalBias,he.shadowRadius=De.radius,he.shadowMapSize=De.mapSize,n.spotShadow[g]=he,n.spotShadowMap[g]=me,y++}g++}else if(j.isRectAreaLight){const Me=e.get(j);Me.color.copy(te).multiplyScalar(se),Me.halfWidth.set(j.width*.5,0,0),Me.halfHeight.set(0,j.height*.5,0),n.rectArea[x]=Me,x++}else if(j.isPointLight){const Me=e.get(j);if(Me.color.copy(j.color).multiplyScalar(j.intensity),Me.distance=j.distance,Me.decay=j.decay,j.castShadow){const De=j.shadow,he=t.get(j);he.shadowIntensity=De.intensity,he.shadowBias=De.bias,he.shadowNormalBias=De.normalBias,he.shadowRadius=De.radius,he.shadowMapSize=De.mapSize,he.shadowCameraNear=De.camera.near,he.shadowCameraFar=De.camera.far,n.pointShadow[p]=he,n.pointShadowMap[p]=me,n.pointShadowMatrix[p]=j.shadow.matrix,E++}n.point[p]=Me,p++}else if(j.isHemisphereLight){const Me=e.get(j);Me.skyColor.copy(j.color).multiplyScalar(se),Me.groundColor.copy(j.groundColor).multiplyScalar(se),n.hemi[m]=Me,m++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=f;const F=n.hash;(F.directionalLength!==d||F.pointLength!==p||F.spotLength!==g||F.rectAreaLength!==x||F.hemiLength!==m||F.numDirectionalShadows!==S||F.numPointShadows!==E||F.numSpotShadows!==y||F.numSpotMaps!==B||F.numLightProbes!==q)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=y+B-N,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=q,F.directionalLength=d,F.pointLength=p,F.spotLength=g,F.rectAreaLength=x,F.hemiLength=m,F.numDirectionalShadows=S,F.numPointShadows=E,F.numSpotShadows=y,F.numSpotMaps=B,F.numLightProbes=q,n.version=Kg++)}function h(u,l){let c=0,f=0,d=0,p=0,g=0;const x=l.matrixWorldInverse;for(let m=0,S=u.length;m<S;m++){const E=u[m];if(E.isDirectionalLight){const y=n.directional[c];y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),c++}else if(E.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),d++}else if(E.isRectAreaLight){const y=n.rectArea[p];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(E.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(E.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(x),f++}else if(E.isHemisphereLight){const y=n.hemi[g];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:a,setupView:h,state:n}}function Mh(i){const e=new ex(i),t=[],n=[];function s(l){u.camera=l,t.length=0,n.length=0}function r(l){t.push(l)}function o(l){n.push(l)}function a(){e.setup(t)}function h(l){e.setupView(t,l)}const u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function tx(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Mh(i),e.set(s,[a])):r>=o.length?(a=new Mh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ix=`uniform sampler2D shadow_pass;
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
}`;function sx(i,e,t){let n=new el;const s=new Xe,r=new Xe,o=new Yt,a=new Uf({depthPacking:$h}),h=new zf,u={},l=t.maxTextureSize,c={[pi]:gn,[gn]:pi,[kt]:kt},f=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:nx,fragmentShader:ix}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Nt;p.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Je(p,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vc;let m=this.type;this.render=function(N,q,F){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||N.length===0)return;const A=i.getRenderTarget(),R=i.getActiveCubeFace(),j=i.getActiveMipmapLevel(),te=i.state;te.setBlending(dn),te.buffers.depth.getReversed()===!0?te.buffers.color.setClear(0,0,0,0):te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);const se=m!==ci&&this.type===ci,de=m===ci&&this.type!==ci;for(let me=0,Me=N.length;me<Me;me++){const De=N[me],he=De.shadow;if(he===void 0){console.warn("THREE.WebGLShadowMap:",De,"has no shadow.");continue}if(he.autoUpdate===!1&&he.needsUpdate===!1)continue;s.copy(he.mapSize);const Te=he.getFrameExtents();if(s.multiply(Te),r.copy(he.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/Te.x),s.x=r.x*Te.x,he.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/Te.y),s.y=r.y*Te.y,he.mapSize.y=r.y)),he.map===null||se===!0||de===!0){const We=this.type!==ci?{minFilter:Sn,magFilter:Sn}:{};he.map!==null&&he.map.dispose(),he.map=new bn(s.x,s.y,We),he.map.texture.name=De.name+".shadowMap",he.camera.updateProjectionMatrix()}i.setRenderTarget(he.map),i.clear();const Oe=he.getViewportCount();for(let We=0;We<Oe;We++){const Pe=he.getViewport(We);o.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),te.viewport(o),he.updateMatrices(De,We),n=he.getFrustum(),y(q,F,he.camera,De,this.type)}he.isPointLightShadow!==!0&&this.type===ci&&S(he,F),he.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(A,R,j)};function S(N,q){const F=e.update(g);f.defines.VSM_SAMPLES!==N.blurSamples&&(f.defines.VSM_SAMPLES=N.blurSamples,d.defines.VSM_SAMPLES=N.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new bn(s.x,s.y)),f.uniforms.shadow_pass.value=N.map.texture,f.uniforms.resolution.value=N.mapSize,f.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(q,null,F,f,g,null),d.uniforms.shadow_pass.value=N.mapPass.texture,d.uniforms.resolution.value=N.mapSize,d.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(q,null,F,d,g,null)}function E(N,q,F,A){let R=null;const j=F.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(j!==void 0)R=j;else if(R=F.isPointLight===!0?h:a,i.localClippingEnabled&&q.clipShadows===!0&&Array.isArray(q.clippingPlanes)&&q.clippingPlanes.length!==0||q.displacementMap&&q.displacementScale!==0||q.alphaMap&&q.alphaTest>0||q.map&&q.alphaTest>0||q.alphaToCoverage===!0){const te=R.uuid,se=q.uuid;let de=u[te];de===void 0&&(de={},u[te]=de);let me=de[se];me===void 0&&(me=R.clone(),de[se]=me,q.addEventListener("dispose",B)),R=me}if(R.visible=q.visible,R.wireframe=q.wireframe,A===ci?R.side=q.shadowSide!==null?q.shadowSide:q.side:R.side=q.shadowSide!==null?q.shadowSide:c[q.side],R.alphaMap=q.alphaMap,R.alphaTest=q.alphaToCoverage===!0?.5:q.alphaTest,R.map=q.map,R.clipShadows=q.clipShadows,R.clippingPlanes=q.clippingPlanes,R.clipIntersection=q.clipIntersection,R.displacementMap=q.displacementMap,R.displacementScale=q.displacementScale,R.displacementBias=q.displacementBias,R.wireframeLinewidth=q.wireframeLinewidth,R.linewidth=q.linewidth,F.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const te=i.properties.get(R);te.light=F}return R}function y(N,q,F,A,R){if(N.visible===!1)return;if(N.layers.test(q.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&R===ci)&&(!N.frustumCulled||n.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,N.matrixWorld);const se=e.update(N),de=N.material;if(Array.isArray(de)){const me=se.groups;for(let Me=0,De=me.length;Me<De;Me++){const he=me[Me],Te=de[he.materialIndex];if(Te&&Te.visible){const Oe=E(N,Te,A,R);N.onBeforeShadow(i,N,q,F,se,Oe,he),i.renderBufferDirect(F,null,se,Oe,N,he),N.onAfterShadow(i,N,q,F,se,Oe,he)}}}else if(de.visible){const me=E(N,de,A,R);N.onBeforeShadow(i,N,q,F,se,me,null),i.renderBufferDirect(F,null,se,me,N,null),N.onAfterShadow(i,N,q,F,se,me,null)}}const te=N.children;for(let se=0,de=te.length;se<de;se++)y(te[se],q,F,A,R)}function B(N){N.target.removeEventListener("dispose",B);for(const F in u){const A=u[F],R=N.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}const rx={[Yo]:Jo,[Zo]:Qo,[$o]:ea,[rs]:Ko,[Jo]:Yo,[Qo]:Zo,[ea]:$o,[Ko]:rs};function ox(i,e){function t(){let _=!1;const P=new Yt;let I=null;const L=new Yt(0,0,0,0);return{setMask:function(W){I!==W&&!_&&(i.colorMask(W,W,W,W),I=W)},setLocked:function(W){_=W},setClear:function(W,J,Z,ge,Ae){Ae===!0&&(W*=ge,J*=ge,Z*=ge),P.set(W,J,Z,ge),L.equals(P)===!1&&(i.clearColor(W,J,Z,ge),L.copy(P))},reset:function(){_=!1,I=null,L.set(-1,0,0,0)}}}function n(){let _=!1,P=!1,I=null,L=null,W=null;return{setReversed:function(J){if(P!==J){const Z=e.get("EXT_clip_control");J?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT),P=J;const ge=W;W=null,this.setClear(ge)}},getReversed:function(){return P},setTest:function(J){J?ce(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(J){I!==J&&!_&&(i.depthMask(J),I=J)},setFunc:function(J){if(P&&(J=rx[J]),L!==J){switch(J){case Yo:i.depthFunc(i.NEVER);break;case Jo:i.depthFunc(i.ALWAYS);break;case Zo:i.depthFunc(i.LESS);break;case rs:i.depthFunc(i.LEQUAL);break;case $o:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case Qo:i.depthFunc(i.GREATER);break;case ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}L=J}},setLocked:function(J){_=J},setClear:function(J){W!==J&&(P&&(J=1-J),i.clearDepth(J),W=J)},reset:function(){_=!1,I=null,L=null,W=null,P=!1}}}function s(){let _=!1,P=null,I=null,L=null,W=null,J=null,Z=null,ge=null,Ae=null;return{setTest:function(ke){_||(ke?ce(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(ke){P!==ke&&!_&&(i.stencilMask(ke),P=ke)},setFunc:function(ke,rt,Mt){(I!==ke||L!==rt||W!==Mt)&&(i.stencilFunc(ke,rt,Mt),I=ke,L=rt,W=Mt)},setOp:function(ke,rt,Mt){(J!==ke||Z!==rt||ge!==Mt)&&(i.stencilOp(ke,rt,Mt),J=ke,Z=rt,ge=Mt)},setLocked:function(ke){_=ke},setClear:function(ke){Ae!==ke&&(i.clearStencil(ke),Ae=ke)},reset:function(){_=!1,P=null,I=null,L=null,W=null,J=null,Z=null,ge=null,Ae=null}}}const r=new t,o=new n,a=new s,h=new WeakMap,u=new WeakMap;let l={},c={},f=new WeakMap,d=[],p=null,g=!1,x=null,m=null,S=null,E=null,y=null,B=null,N=null,q=new vt(0,0,0),F=0,A=!1,R=null,j=null,te=null,se=null,de=null;const me=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Me=!1,De=0;const he=i.getParameter(i.VERSION);he.indexOf("WebGL")!==-1?(De=parseFloat(/^WebGL (\d)/.exec(he)[1]),Me=De>=1):he.indexOf("OpenGL ES")!==-1&&(De=parseFloat(/^OpenGL ES (\d)/.exec(he)[1]),Me=De>=2);let Te=null,Oe={};const We=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),He=new Yt().fromArray(We),tt=new Yt().fromArray(Pe);function Re(_,P,I,L){const W=new Uint8Array(4),J=i.createTexture();i.bindTexture(_,J),i.texParameteri(_,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(_,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Z=0;Z<I;Z++)_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY?i.texImage3D(P,0,i.RGBA,1,1,L,0,i.RGBA,i.UNSIGNED_BYTE,W):i.texImage2D(P+Z,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,W);return J}const oe={};oe[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(rs),Ee(!1),be(ic),ce(i.CULL_FACE),Ue(dn);function ce(_){l[_]!==!0&&(i.enable(_),l[_]=!0)}function Le(_){l[_]!==!1&&(i.disable(_),l[_]=!1)}function ve(_,P){return c[_]!==P?(i.bindFramebuffer(_,P),c[_]=P,_===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=P),_===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=P),!0):!1}function we(_,P){let I=d,L=!1;if(_){I=f.get(P),I===void 0&&(I=[],f.set(P,I));const W=_.textures;if(I.length!==W.length||I[0]!==i.COLOR_ATTACHMENT0){for(let J=0,Z=W.length;J<Z;J++)I[J]=i.COLOR_ATTACHMENT0+J;I.length=W.length,L=!0}}else I[0]!==i.BACK&&(I[0]=i.BACK,L=!0);L&&i.drawBuffers(I)}function et(_){return p!==_?(i.useProgram(_),p=_,!0):!1}const bt={[Hn]:i.FUNC_ADD,[Lh]:i.FUNC_SUBTRACT,[Uh]:i.FUNC_REVERSE_SUBTRACT};bt[zh]=i.MIN,bt[Nh]=i.MAX;const K={[Ns]:i.ZERO,[Fh]:i.ONE,[Oh]:i.SRC_COLOR,[Wo]:i.SRC_ALPHA,[Gh]:i.SRC_ALPHA_SATURATE,[jo]:i.DST_COLOR,[qo]:i.DST_ALPHA,[Bh]:i.ONE_MINUS_SRC_COLOR,[Xo]:i.ONE_MINUS_SRC_ALPHA,[Vh]:i.ONE_MINUS_DST_COLOR,[kh]:i.ONE_MINUS_DST_ALPHA,[Hh]:i.CONSTANT_COLOR,[Wh]:i.ONE_MINUS_CONSTANT_COLOR,[Xh]:i.CONSTANT_ALPHA,[qh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ue(_,P,I,L,W,J,Z,ge,Ae,ke){if(_===dn){g===!0&&(Le(i.BLEND),g=!1);return}if(g===!1&&(ce(i.BLEND),g=!0),_!==Mc){if(_!==x||ke!==A){if((m!==Hn||y!==Hn)&&(i.blendEquation(i.FUNC_ADD),m=Hn,y=Hn),ke)switch(_){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ho:i.blendFunc(i.ONE,i.ONE);break;case sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",_);break}else switch(_){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ho:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",_);break}S=null,E=null,B=null,N=null,q.set(0,0,0),F=0,x=_,A=ke}return}W=W||P,J=J||I,Z=Z||L,(P!==m||W!==y)&&(i.blendEquationSeparate(bt[P],bt[W]),m=P,y=W),(I!==S||L!==E||J!==B||Z!==N)&&(i.blendFuncSeparate(K[I],K[L],K[J],K[Z]),S=I,E=L,B=J,N=Z),(ge.equals(q)===!1||Ae!==F)&&(i.blendColor(ge.r,ge.g,ge.b,Ae),q.copy(ge),F=Ae),x=_,A=!1}function ye(_,P){_.side===kt?Le(i.CULL_FACE):ce(i.CULL_FACE);let I=_.side===gn;P&&(I=!I),Ee(I),_.blending===is&&_.transparent===!1?Ue(dn):Ue(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),o.setFunc(_.depthFunc),o.setTest(_.depthTest),o.setMask(_.depthWrite),r.setMask(_.colorWrite);const L=_.stencilWrite;a.setTest(L),L&&(a.setMask(_.stencilWriteMask),a.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),a.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),Be(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(_){R!==_&&(_?i.frontFace(i.CW):i.frontFace(i.CCW),R=_)}function be(_){_!==Dh?(ce(i.CULL_FACE),_!==j&&(_===ic?i.cullFace(i.BACK):_===Ih?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),j=_}function Ce(_){_!==te&&(Me&&i.lineWidth(_),te=_)}function Be(_,P,I){_?(ce(i.POLYGON_OFFSET_FILL),(se!==P||de!==I)&&(i.polygonOffset(P,I),se=P,de=I)):Le(i.POLYGON_OFFSET_FILL)}function je(_){_?ce(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function _t(_){_===void 0&&(_=i.TEXTURE0+me-1),Te!==_&&(i.activeTexture(_),Te=_)}function St(_,P,I){I===void 0&&(Te===null?I=i.TEXTURE0+me-1:I=Te);let L=Oe[I];L===void 0&&(L={type:void 0,texture:void 0},Oe[I]=L),(L.type!==_||L.texture!==P)&&(Te!==I&&(i.activeTexture(I),Te=I),i.bindTexture(_,P||oe[_]),L.type=_,L.texture=P)}function G(){const _=Oe[Te];_!==void 0&&_.type!==void 0&&(i.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function ue(){try{i.compressedTexImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function H(){try{i.texSubImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function fe(){try{i.texSubImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function b(){try{i.texStorage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function z(){try{i.texStorage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function X(){try{i.texImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function D(){try{i.texImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function T(_){He.equals(_)===!1&&(i.scissor(_.x,_.y,_.z,_.w),He.copy(_))}function V(_){tt.equals(_)===!1&&(i.viewport(_.x,_.y,_.z,_.w),tt.copy(_))}function O(_,P){let I=u.get(P);I===void 0&&(I=new WeakMap,u.set(P,I));let L=I.get(_);L===void 0&&(L=i.getUniformBlockIndex(P,_.name),I.set(_,L))}function ee(_,P){const L=u.get(P).get(_);h.get(P)!==L&&(i.uniformBlockBinding(P,L,_.__bindingPointIndex),h.set(P,L))}function v(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},Te=null,Oe={},c={},f=new WeakMap,d=[],p=null,g=!1,x=null,m=null,S=null,E=null,y=null,B=null,N=null,q=new vt(0,0,0),F=0,A=!1,R=null,j=null,te=null,se=null,de=null,He.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Le,bindFramebuffer:ve,drawBuffers:we,useProgram:et,setBlending:Ue,setMaterial:ye,setFlipSided:Ee,setCullFace:be,setLineWidth:Ce,setPolygonOffset:Be,setScissorTest:je,activeTexture:_t,bindTexture:St,unbindTexture:G,compressedTexImage2D:C,compressedTexImage3D:ue,texImage2D:X,texImage3D:D,updateUBOMapping:O,uniformBlockBinding:ee,texStorage2D:b,texStorage3D:z,texSubImage2D:H,texSubImage3D:fe,compressedTexSubImage2D:ie,compressedTexSubImage3D:Ne,scissor:T,viewport:V,reset:v}}function ax(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Xe,l=new WeakMap;let c;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(G,C){return d?new OffscreenCanvas(G,C):Ia("canvas")}function g(G,C,ue){let H=1;const fe=St(G);if((fe.width>ue||fe.height>ue)&&(H=ue/Math.max(fe.width,fe.height)),H<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){const ie=Math.floor(H*fe.width),Ne=Math.floor(H*fe.height);c===void 0&&(c=p(ie,Ne));const b=C?p(ie,Ne):c;return b.width=ie,b.height=Ne,b.getContext("2d").drawImage(G,0,0,ie,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+ie+"x"+Ne+")."),b}else return"data"in G&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),G;return G}function x(G){return G.generateMipmaps}function m(G){i.generateMipmap(G)}function S(G){return G.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?i.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(G,C,ue,H,fe=!1){if(G!==null){if(i[G]!==void 0)return i[G];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let ie=C;if(C===i.RED&&(ue===i.FLOAT&&(ie=i.R32F),ue===i.HALF_FLOAT&&(ie=i.R16F),ue===i.UNSIGNED_BYTE&&(ie=i.R8)),C===i.RED_INTEGER&&(ue===i.UNSIGNED_BYTE&&(ie=i.R8UI),ue===i.UNSIGNED_SHORT&&(ie=i.R16UI),ue===i.UNSIGNED_INT&&(ie=i.R32UI),ue===i.BYTE&&(ie=i.R8I),ue===i.SHORT&&(ie=i.R16I),ue===i.INT&&(ie=i.R32I)),C===i.RG&&(ue===i.FLOAT&&(ie=i.RG32F),ue===i.HALF_FLOAT&&(ie=i.RG16F),ue===i.UNSIGNED_BYTE&&(ie=i.RG8)),C===i.RG_INTEGER&&(ue===i.UNSIGNED_BYTE&&(ie=i.RG8UI),ue===i.UNSIGNED_SHORT&&(ie=i.RG16UI),ue===i.UNSIGNED_INT&&(ie=i.RG32UI),ue===i.BYTE&&(ie=i.RG8I),ue===i.SHORT&&(ie=i.RG16I),ue===i.INT&&(ie=i.RG32I)),C===i.RGB_INTEGER&&(ue===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),ue===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),ue===i.UNSIGNED_INT&&(ie=i.RGB32UI),ue===i.BYTE&&(ie=i.RGB8I),ue===i.SHORT&&(ie=i.RGB16I),ue===i.INT&&(ie=i.RGB32I)),C===i.RGBA_INTEGER&&(ue===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),ue===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),ue===i.UNSIGNED_INT&&(ie=i.RGBA32UI),ue===i.BYTE&&(ie=i.RGBA8I),ue===i.SHORT&&(ie=i.RGBA16I),ue===i.INT&&(ie=i.RGBA32I)),C===i.RGB&&(ue===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),ue===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),C===i.RGBA){const Ne=fe?Rr:Bt.getTransfer(H);ue===i.FLOAT&&(ie=i.RGBA32F),ue===i.HALF_FLOAT&&(ie=i.RGBA16F),ue===i.UNSIGNED_BYTE&&(ie=Ne===Wt?i.SRGB8_ALPHA8:i.RGBA8),ue===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),ue===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function y(G,C){let ue;return G?C===null||C===Vi||C===ls?ue=i.DEPTH24_STENCIL8:C===Wn?ue=i.DEPTH32F_STENCIL8:C===Ws&&(ue=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Vi||C===ls?ue=i.DEPTH_COMPONENT24:C===Wn?ue=i.DEPTH_COMPONENT32F:C===Ws&&(ue=i.DEPTH_COMPONENT16),ue}function B(G,C){return x(G)===!0||G.isFramebufferTexture&&G.minFilter!==Sn&&G.minFilter!==Bn?Math.log2(Math.max(C.width,C.height))+1:G.mipmaps!==void 0&&G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?C.mipmaps.length:1}function N(G){const C=G.target;C.removeEventListener("dispose",N),F(C),C.isVideoTexture&&l.delete(C)}function q(G){const C=G.target;C.removeEventListener("dispose",q),R(C)}function F(G){const C=n.get(G);if(C.__webglInit===void 0)return;const ue=G.source,H=f.get(ue);if(H){const fe=H[C.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&A(G),Object.keys(H).length===0&&f.delete(ue)}n.remove(G)}function A(G){const C=n.get(G);i.deleteTexture(C.__webglTexture);const ue=G.source,H=f.get(ue);delete H[C.__cacheKey],o.memory.textures--}function R(G){const C=n.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),n.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(C.__webglFramebuffer[H]))for(let fe=0;fe<C.__webglFramebuffer[H].length;fe++)i.deleteFramebuffer(C.__webglFramebuffer[H][fe]);else i.deleteFramebuffer(C.__webglFramebuffer[H]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[H])}else{if(Array.isArray(C.__webglFramebuffer))for(let H=0;H<C.__webglFramebuffer.length;H++)i.deleteFramebuffer(C.__webglFramebuffer[H]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let H=0;H<C.__webglColorRenderbuffer.length;H++)C.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[H]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const ue=G.textures;for(let H=0,fe=ue.length;H<fe;H++){const ie=n.get(ue[H]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(ue[H])}n.remove(G)}let j=0;function te(){j=0}function se(){const G=j;return G>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+G+" texture units while this GPU supports only "+s.maxTextures),j+=1,G}function de(G){const C=[];return C.push(G.wrapS),C.push(G.wrapT),C.push(G.wrapR||0),C.push(G.magFilter),C.push(G.minFilter),C.push(G.anisotropy),C.push(G.internalFormat),C.push(G.format),C.push(G.type),C.push(G.generateMipmaps),C.push(G.premultiplyAlpha),C.push(G.flipY),C.push(G.unpackAlignment),C.push(G.colorSpace),C.join()}function me(G,C){const ue=n.get(G);if(G.isVideoTexture&&je(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&ue.__version!==G.version){const H=G.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(ue,G,C);return}}else G.isExternalTexture&&(ue.__webglTexture=G.sourceTexture?G.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ue.__webglTexture,i.TEXTURE0+C)}function Me(G,C){const ue=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ue.__version!==G.version){oe(ue,G,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ue.__webglTexture,i.TEXTURE0+C)}function De(G,C){const ue=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ue.__version!==G.version){oe(ue,G,C);return}t.bindTexture(i.TEXTURE_3D,ue.__webglTexture,i.TEXTURE0+C)}function he(G,C){const ue=n.get(G);if(G.version>0&&ue.__version!==G.version){ce(ue,G,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture,i.TEXTURE0+C)}const Te={[Tn]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[na]:i.MIRRORED_REPEAT},Oe={[Sn]:i.NEAREST,[Jh]:i.NEAREST_MIPMAP_NEAREST,[xr]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[Bo]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},We={[Qh]:i.NEVER,[of]:i.ALWAYS,[ef]:i.LESS,[zc]:i.LEQUAL,[tf]:i.EQUAL,[rf]:i.GEQUAL,[nf]:i.GREATER,[sf]:i.NOTEQUAL};function Pe(G,C){if(C.type===Wn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Bn||C.magFilter===Bo||C.magFilter===xr||C.magFilter===Ti||C.minFilter===Bn||C.minFilter===Bo||C.minFilter===xr||C.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(G,i.TEXTURE_WRAP_S,Te[C.wrapS]),i.texParameteri(G,i.TEXTURE_WRAP_T,Te[C.wrapT]),(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)&&i.texParameteri(G,i.TEXTURE_WRAP_R,Te[C.wrapR]),i.texParameteri(G,i.TEXTURE_MAG_FILTER,Oe[C.magFilter]),i.texParameteri(G,i.TEXTURE_MIN_FILTER,Oe[C.minFilter]),C.compareFunction&&(i.texParameteri(G,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(G,i.TEXTURE_COMPARE_FUNC,We[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Sn||C.minFilter!==xr&&C.minFilter!==Ti||C.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const ue=e.get("EXT_texture_filter_anisotropic");i.texParameterf(G,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function He(G,C){let ue=!1;G.__webglInit===void 0&&(G.__webglInit=!0,C.addEventListener("dispose",N));const H=C.source;let fe=f.get(H);fe===void 0&&(fe={},f.set(H,fe));const ie=de(C);if(ie!==G.__cacheKey){fe[ie]===void 0&&(fe[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ue=!0),fe[ie].usedTimes++;const Ne=fe[G.__cacheKey];Ne!==void 0&&(fe[G.__cacheKey].usedTimes--,Ne.usedTimes===0&&A(C)),G.__cacheKey=ie,G.__webglTexture=fe[ie].texture}return ue}function tt(G,C,ue){return Math.floor(Math.floor(G/ue)/C)}function Re(G,C,ue,H){const ie=G.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,ue,H,C.data);else{ie.sort((D,T)=>D.start-T.start);let Ne=0;for(let D=1;D<ie.length;D++){const T=ie[Ne],V=ie[D],O=T.start+T.count,ee=tt(V.start,C.width,4),v=tt(T.start,C.width,4);V.start<=O+1&&ee===v&&tt(V.start+V.count-1,C.width,4)===ee?T.count=Math.max(T.count,V.start+V.count-T.start):(++Ne,ie[Ne]=V)}ie.length=Ne+1;const b=i.getParameter(i.UNPACK_ROW_LENGTH),z=i.getParameter(i.UNPACK_SKIP_PIXELS),X=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let D=0,T=ie.length;D<T;D++){const V=ie[D],O=Math.floor(V.start/4),ee=Math.ceil(V.count/4),v=O%C.width,_=Math.floor(O/C.width),P=ee,I=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,v),i.pixelStorei(i.UNPACK_SKIP_ROWS,_),t.texSubImage2D(i.TEXTURE_2D,0,v,_,P,I,ue,H,C.data)}G.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,b),i.pixelStorei(i.UNPACK_SKIP_PIXELS,z),i.pixelStorei(i.UNPACK_SKIP_ROWS,X)}}function oe(G,C,ue){let H=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(H=i.TEXTURE_3D);const fe=He(G,C),ie=C.source;t.bindTexture(H,G.__webglTexture,i.TEXTURE0+ue);const Ne=n.get(ie);if(ie.version!==Ne.__version||fe===!0){t.activeTexture(i.TEXTURE0+ue);const b=Bt.getPrimaries(Bt.workingColorSpace),z=C.colorSpace===bi?null:Bt.getPrimaries(C.colorSpace),X=C.colorSpace===bi||b===z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let D=g(C.image,!1,s.maxTextureSize);D=_t(C,D);const T=r.convert(C.format,C.colorSpace),V=r.convert(C.type);let O=E(C.internalFormat,T,V,C.colorSpace,C.isVideoTexture);Pe(H,C);let ee;const v=C.mipmaps,_=C.isVideoTexture!==!0,P=Ne.__version===void 0||fe===!0,I=ie.dataReady,L=B(C,D);if(C.isDepthTexture)O=y(C.format===cs,C.type),P&&(_?t.texStorage2D(i.TEXTURE_2D,1,O,D.width,D.height):t.texImage2D(i.TEXTURE_2D,0,O,D.width,D.height,0,T,V,null));else if(C.isDataTexture)if(v.length>0){_&&P&&t.texStorage2D(i.TEXTURE_2D,L,O,v[0].width,v[0].height);for(let W=0,J=v.length;W<J;W++)ee=v[W],_?I&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,ee.width,ee.height,T,V,ee.data):t.texImage2D(i.TEXTURE_2D,W,O,ee.width,ee.height,0,T,V,ee.data);C.generateMipmaps=!1}else _?(P&&t.texStorage2D(i.TEXTURE_2D,L,O,D.width,D.height),I&&Re(C,D,T,V)):t.texImage2D(i.TEXTURE_2D,0,O,D.width,D.height,0,T,V,D.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){_&&P&&t.texStorage3D(i.TEXTURE_2D_ARRAY,L,O,v[0].width,v[0].height,D.depth);for(let W=0,J=v.length;W<J;W++)if(ee=v[W],C.format!==Pn)if(T!==null)if(_){if(I)if(C.layerUpdates.size>0){const Z=$u(ee.width,ee.height,C.format,C.type);for(const ge of C.layerUpdates){const Ae=ee.data.subarray(ge*Z/ee.data.BYTES_PER_ELEMENT,(ge+1)*Z/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,ge,ee.width,ee.height,1,T,Ae)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,ee.width,ee.height,D.depth,T,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,O,ee.width,ee.height,D.depth,0,ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _?I&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,ee.width,ee.height,D.depth,T,V,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,W,O,ee.width,ee.height,D.depth,0,T,V,ee.data)}else{_&&P&&t.texStorage2D(i.TEXTURE_2D,L,O,v[0].width,v[0].height);for(let W=0,J=v.length;W<J;W++)ee=v[W],C.format!==Pn?T!==null?_?I&&t.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,ee.width,ee.height,T,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,W,O,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_?I&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,ee.width,ee.height,T,V,ee.data):t.texImage2D(i.TEXTURE_2D,W,O,ee.width,ee.height,0,T,V,ee.data)}else if(C.isDataArrayTexture)if(_){if(P&&t.texStorage3D(i.TEXTURE_2D_ARRAY,L,O,D.width,D.height,D.depth),I)if(C.layerUpdates.size>0){const W=$u(D.width,D.height,C.format,C.type);for(const J of C.layerUpdates){const Z=D.data.subarray(J*W/D.data.BYTES_PER_ELEMENT,(J+1)*W/D.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,D.width,D.height,1,T,V,Z)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,T,V,D.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,D.width,D.height,D.depth,0,T,V,D.data);else if(C.isData3DTexture)_?(P&&t.texStorage3D(i.TEXTURE_3D,L,O,D.width,D.height,D.depth),I&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,T,V,D.data)):t.texImage3D(i.TEXTURE_3D,0,O,D.width,D.height,D.depth,0,T,V,D.data);else if(C.isFramebufferTexture){if(P)if(_)t.texStorage2D(i.TEXTURE_2D,L,O,D.width,D.height);else{let W=D.width,J=D.height;for(let Z=0;Z<L;Z++)t.texImage2D(i.TEXTURE_2D,Z,O,W,J,0,T,V,null),W>>=1,J>>=1}}else if(v.length>0){if(_&&P){const W=St(v[0]);t.texStorage2D(i.TEXTURE_2D,L,O,W.width,W.height)}for(let W=0,J=v.length;W<J;W++)ee=v[W],_?I&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,T,V,ee):t.texImage2D(i.TEXTURE_2D,W,O,T,V,ee);C.generateMipmaps=!1}else if(_){if(P){const W=St(D);t.texStorage2D(i.TEXTURE_2D,L,O,W.width,W.height)}I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,T,V,D)}else t.texImage2D(i.TEXTURE_2D,0,O,T,V,D);x(C)&&m(H),Ne.__version=ie.version,C.onUpdate&&C.onUpdate(C)}G.__version=C.version}function ce(G,C,ue){if(C.image.length!==6)return;const H=He(G,C),fe=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+ue);const ie=n.get(fe);if(fe.version!==ie.__version||H===!0){t.activeTexture(i.TEXTURE0+ue);const Ne=Bt.getPrimaries(Bt.workingColorSpace),b=C.colorSpace===bi?null:Bt.getPrimaries(C.colorSpace),z=C.colorSpace===bi||Ne===b?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);const X=C.isCompressedTexture||C.image[0].isCompressedTexture,D=C.image[0]&&C.image[0].isDataTexture,T=[];for(let J=0;J<6;J++)!X&&!D?T[J]=g(C.image[J],!0,s.maxCubemapSize):T[J]=D?C.image[J].image:C.image[J],T[J]=_t(C,T[J]);const V=T[0],O=r.convert(C.format,C.colorSpace),ee=r.convert(C.type),v=E(C.internalFormat,O,ee,C.colorSpace),_=C.isVideoTexture!==!0,P=ie.__version===void 0||H===!0,I=fe.dataReady;let L=B(C,V);Pe(i.TEXTURE_CUBE_MAP,C);let W;if(X){_&&P&&t.texStorage2D(i.TEXTURE_CUBE_MAP,L,v,V.width,V.height);for(let J=0;J<6;J++){W=T[J].mipmaps;for(let Z=0;Z<W.length;Z++){const ge=W[Z];C.format!==Pn?O!==null?_?I&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z,0,0,ge.width,ge.height,O,ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z,v,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z,0,0,ge.width,ge.height,O,ee,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z,v,ge.width,ge.height,0,O,ee,ge.data)}}}else{if(W=C.mipmaps,_&&P){W.length>0&&L++;const J=St(T[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,L,v,J.width,J.height)}for(let J=0;J<6;J++)if(D){_?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,T[J].width,T[J].height,O,ee,T[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,v,T[J].width,T[J].height,0,O,ee,T[J].data);for(let Z=0;Z<W.length;Z++){const Ae=W[Z].image[J].image;_?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z+1,0,0,Ae.width,Ae.height,O,ee,Ae.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z+1,v,Ae.width,Ae.height,0,O,ee,Ae.data)}}else{_?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,O,ee,T[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,v,O,ee,T[J]);for(let Z=0;Z<W.length;Z++){const ge=W[Z];_?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z+1,0,0,O,ee,ge.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z+1,v,O,ee,ge.image[J])}}}x(C)&&m(i.TEXTURE_CUBE_MAP),ie.__version=fe.version,C.onUpdate&&C.onUpdate(C)}G.__version=C.version}function Le(G,C,ue,H,fe,ie){const Ne=r.convert(ue.format,ue.colorSpace),b=r.convert(ue.type),z=E(ue.internalFormat,Ne,b,ue.colorSpace),X=n.get(C),D=n.get(ue);if(D.__renderTarget=C,!X.__hasExternalTextures){const T=Math.max(1,C.width>>ie),V=Math.max(1,C.height>>ie);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,ie,z,T,V,C.depth,0,Ne,b,null):t.texImage2D(fe,ie,z,T,V,0,Ne,b,null)}t.bindFramebuffer(i.FRAMEBUFFER,G),Be(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,fe,D.__webglTexture,0,Ce(C)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,fe,D.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(G,C,ue){if(i.bindRenderbuffer(i.RENDERBUFFER,G),C.depthBuffer){const H=C.depthTexture,fe=H&&H.isDepthTexture?H.type:null,ie=y(C.stencilBuffer,fe),Ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,b=Ce(C);Be(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,b,ie,C.width,C.height):ue?i.renderbufferStorageMultisample(i.RENDERBUFFER,b,ie,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ie,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ne,i.RENDERBUFFER,G)}else{const H=C.textures;for(let fe=0;fe<H.length;fe++){const ie=H[fe],Ne=r.convert(ie.format,ie.colorSpace),b=r.convert(ie.type),z=E(ie.internalFormat,Ne,b,ie.colorSpace),X=Ce(C);ue&&Be(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,X,z,C.width,C.height):Be(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,X,z,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,z,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(G,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,G),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const H=n.get(C.depthTexture);H.__renderTarget=C,(!H.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),me(C.depthTexture,0);const fe=H.__webglTexture,ie=Ce(C);if(C.depthTexture.format===Xs)Be(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0);else if(C.depthTexture.format===cs)Be(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function et(G){const C=n.get(G),ue=G.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==G.depthTexture){const H=G.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),H){const fe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,H.removeEventListener("dispose",fe)};H.addEventListener("dispose",fe),C.__depthDisposeCallback=fe}C.__boundDepthTexture=H}if(G.depthTexture&&!C.__autoAllocateDepthBuffer){if(ue)throw new Error("target.depthTexture not supported in Cube render targets");const H=G.texture.mipmaps;H&&H.length>0?we(C.__webglFramebuffer[0],G):we(C.__webglFramebuffer,G)}else if(ue){C.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[H]),C.__webglDepthbuffer[H]===void 0)C.__webglDepthbuffer[H]=i.createRenderbuffer(),ve(C.__webglDepthbuffer[H],G,!1);else{const fe=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=C.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,ie)}}else{const H=G.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),ve(C.__webglDepthbuffer,G,!1);else{const fe=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,ie)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(G,C,ue){const H=n.get(G);C!==void 0&&Le(H.__webglFramebuffer,G,G.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ue!==void 0&&et(G)}function K(G){const C=G.texture,ue=n.get(G),H=n.get(C);G.addEventListener("dispose",q);const fe=G.textures,ie=G.isWebGLCubeRenderTarget===!0,Ne=fe.length>1;if(Ne||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=C.version,o.memory.textures++),ie){ue.__webglFramebuffer=[];for(let b=0;b<6;b++)if(C.mipmaps&&C.mipmaps.length>0){ue.__webglFramebuffer[b]=[];for(let z=0;z<C.mipmaps.length;z++)ue.__webglFramebuffer[b][z]=i.createFramebuffer()}else ue.__webglFramebuffer[b]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){ue.__webglFramebuffer=[];for(let b=0;b<C.mipmaps.length;b++)ue.__webglFramebuffer[b]=i.createFramebuffer()}else ue.__webglFramebuffer=i.createFramebuffer();if(Ne)for(let b=0,z=fe.length;b<z;b++){const X=n.get(fe[b]);X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture(),o.memory.textures++)}if(G.samples>0&&Be(G)===!1){ue.__webglMultisampledFramebuffer=i.createFramebuffer(),ue.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer);for(let b=0;b<fe.length;b++){const z=fe[b];ue.__webglColorRenderbuffer[b]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ue.__webglColorRenderbuffer[b]);const X=r.convert(z.format,z.colorSpace),D=r.convert(z.type),T=E(z.internalFormat,X,D,z.colorSpace,G.isXRRenderTarget===!0),V=Ce(G);i.renderbufferStorageMultisample(i.RENDERBUFFER,V,T,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+b,i.RENDERBUFFER,ue.__webglColorRenderbuffer[b])}i.bindRenderbuffer(i.RENDERBUFFER,null),G.depthBuffer&&(ue.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(ue.__webglDepthRenderbuffer,G,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,C);for(let b=0;b<6;b++)if(C.mipmaps&&C.mipmaps.length>0)for(let z=0;z<C.mipmaps.length;z++)Le(ue.__webglFramebuffer[b][z],G,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+b,z);else Le(ue.__webglFramebuffer[b],G,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+b,0);x(C)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let b=0,z=fe.length;b<z;b++){const X=fe[b],D=n.get(X);let T=i.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(T=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(T,D.__webglTexture),Pe(T,X),Le(ue.__webglFramebuffer,G,X,i.COLOR_ATTACHMENT0+b,T,0),x(X)&&m(T)}t.unbindTexture()}else{let b=i.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(b=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(b,H.__webglTexture),Pe(b,C),C.mipmaps&&C.mipmaps.length>0)for(let z=0;z<C.mipmaps.length;z++)Le(ue.__webglFramebuffer[z],G,C,i.COLOR_ATTACHMENT0,b,z);else Le(ue.__webglFramebuffer,G,C,i.COLOR_ATTACHMENT0,b,0);x(C)&&m(b),t.unbindTexture()}G.depthBuffer&&et(G)}function Ue(G){const C=G.textures;for(let ue=0,H=C.length;ue<H;ue++){const fe=C[ue];if(x(fe)){const ie=S(G),Ne=n.get(fe).__webglTexture;t.bindTexture(ie,Ne),m(ie),t.unbindTexture()}}}const ye=[],Ee=[];function be(G){if(G.samples>0){if(Be(G)===!1){const C=G.textures,ue=G.width,H=G.height;let fe=i.COLOR_BUFFER_BIT;const ie=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=n.get(G),b=C.length>1;if(b)for(let X=0;X<C.length;X++)t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);const z=G.texture.mipmaps;z&&z.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let X=0;X<C.length;X++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),b){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[X]);const D=n.get(C[X]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,ue,H,0,0,ue,H,fe,i.NEAREST),h===!0&&(ye.length=0,Ee.length=0,ye.push(i.COLOR_ATTACHMENT0+X),G.depthBuffer&&G.resolveDepthBuffer===!1&&(ye.push(ie),Ee.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ye))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),b)for(let X=0;X<C.length;X++){t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[X]);const D=n.get(C[X]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.resolveDepthBuffer===!1&&h){const C=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Ce(G){return Math.min(s.maxSamples,G.samples)}function Be(G){const C=n.get(G);return G.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function je(G){const C=o.render.frame;l.get(G)!==C&&(l.set(G,C),G.update())}function _t(G,C){const ue=G.colorSpace,H=G.format,fe=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||ue!==Gi&&ue!==bi&&(Bt.getTransfer(ue)===Wt?(H!==Pn||fe!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ue)),C}function St(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(u.width=G.naturalWidth||G.width,u.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(u.width=G.displayWidth,u.height=G.displayHeight):(u.width=G.width,u.height=G.height),u}this.allocateTextureUnit=se,this.resetTextureUnits=te,this.setTexture2D=me,this.setTexture2DArray=Me,this.setTexture3D=De,this.setTextureCube=he,this.rebindTextures=bt,this.setupRenderTarget=K,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=Be}function Wf(i,e){function t(n,s=bi){let r;const o=Bt.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===Xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rc)return i.BYTE;if(n===Cc)return i.SHORT;if(n===Ws)return i.UNSIGNED_SHORT;if(n===Wa)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===Ic)return i.ALPHA;if(n===Lc)return i.RGB;if(n===Pn)return i.RGBA;if(n===Xs)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===ja)return i.RED;if(n===Ya)return i.RED_INTEGER;if(n===Uc)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===Za)return i.RGBA_INTEGER;if(n===Mr||n===Sr||n===yr||n===Er)if(o===Wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ia||n===sa||n===ra||n===oa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===aa||n===la||n===ca)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===aa||n===la)return o===Wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ca)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ua||n===ha||n===fa||n===da||n===pa||n===ma||n===ga||n===xa||n===va||n===_a||n===Ma||n===Sa||n===ya||n===Ea)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ua)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ha)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fa)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===da)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pa)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ma)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ga)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xa)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===va)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_a)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ma)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sa)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ya)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ea)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ba||n===Ta||n===wa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ba)return o===Wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Aa||n===Ra||n===Ca||n===Pa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cx=`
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

}`;class ux{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Wc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new nn({vertexShader:lx,fragmentShader:cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hx extends Hi{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",h=1,u=null,l=null,c=null,f=null,d=null,p=null;const g=typeof XRWebGLBinding<"u",x=new ux,m={},S=t.getContextAttributes();let E=null,y=null;const B=[],N=[],q=new Xe;let F=null;const A=new On;A.viewport=new Yt;const R=new On;R.viewport=new Yt;const j=[A,R],te=new Ff;let se=null,de=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let ce=B[oe];return ce===void 0&&(ce=new ko,B[oe]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(oe){let ce=B[oe];return ce===void 0&&(ce=new ko,B[oe]=ce),ce.getGripSpace()},this.getHand=function(oe){let ce=B[oe];return ce===void 0&&(ce=new ko,B[oe]=ce),ce.getHandSpace()};function me(oe){const ce=N.indexOf(oe.inputSource);if(ce===-1)return;const Le=B[ce];Le!==void 0&&(Le.update(oe.inputSource,oe.frame,u||o),Le.dispatchEvent({type:oe.type,data:oe.inputSource}))}function Me(){s.removeEventListener("select",me),s.removeEventListener("selectstart",me),s.removeEventListener("selectend",me),s.removeEventListener("squeeze",me),s.removeEventListener("squeezestart",me),s.removeEventListener("squeezeend",me),s.removeEventListener("end",Me),s.removeEventListener("inputsourceschange",De);for(let oe=0;oe<B.length;oe++){const ce=N[oe];ce!==null&&(N[oe]=null,B[oe].disconnect(ce))}se=null,de=null,x.reset();for(const oe in m)delete m[oe];e.setRenderTarget(E),d=null,f=null,c=null,s=null,y=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(F),e.setSize(q.width,q.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){a=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(oe){u=oe},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return c===null&&g&&(c=new XRWebGLBinding(s,t)),c},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",me),s.addEventListener("selectstart",me),s.addEventListener("selectend",me),s.addEventListener("squeeze",me),s.addEventListener("squeezestart",me),s.addEventListener("squeezeend",me),s.addEventListener("end",Me),s.addEventListener("inputsourceschange",De),S.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(q),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,ve=null,we=null;S.depth&&(we=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=S.stencil?cs:Xs,ve=S.stencil?ls:Vi);const et={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};c=this.getBinding(),f=c.createProjectionLayer(et),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new bn(f.textureWidth,f.textureHeight,{format:Pn,type:qn,depthTexture:new tl(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Le={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new bn(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),u=null,o=await s.requestReferenceSpace(a),Re.setContext(s),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function De(oe){for(let ce=0;ce<oe.removed.length;ce++){const Le=oe.removed[ce],ve=N.indexOf(Le);ve>=0&&(N[ve]=null,B[ve].disconnect(Le))}for(let ce=0;ce<oe.added.length;ce++){const Le=oe.added[ce];let ve=N.indexOf(Le);if(ve===-1){for(let et=0;et<B.length;et++)if(et>=N.length){N.push(Le),ve=et;break}else if(N[et]===null){N[et]=Le,ve=et;break}if(ve===-1)break}const we=B[ve];we&&we.connect(Le)}}const he=new Q,Te=new Q;function Oe(oe,ce,Le){he.setFromMatrixPosition(ce.matrixWorld),Te.setFromMatrixPosition(Le.matrixWorld);const ve=he.distanceTo(Te),we=ce.projectionMatrix.elements,et=Le.projectionMatrix.elements,bt=we[14]/(we[10]-1),K=we[14]/(we[10]+1),Ue=(we[9]+1)/we[5],ye=(we[9]-1)/we[5],Ee=(we[8]-1)/we[0],be=(et[8]+1)/et[0],Ce=bt*Ee,Be=bt*be,je=ve/(-Ee+be),_t=je*-Ee;if(ce.matrixWorld.decompose(oe.position,oe.quaternion,oe.scale),oe.translateX(_t),oe.translateZ(je),oe.matrixWorld.compose(oe.position,oe.quaternion,oe.scale),oe.matrixWorldInverse.copy(oe.matrixWorld).invert(),we[10]===-1)oe.projectionMatrix.copy(ce.projectionMatrix),oe.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const St=bt+je,G=K+je,C=Ce-_t,ue=Be+(ve-_t),H=Ue*K/G*St,fe=ye*K/G*St;oe.projectionMatrix.makePerspective(C,ue,H,fe,St,G),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert()}}function We(oe,ce){ce===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(ce.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let ce=oe.near,Le=oe.far;x.texture!==null&&(x.depthNear>0&&(ce=x.depthNear),x.depthFar>0&&(Le=x.depthFar)),te.near=R.near=A.near=ce,te.far=R.far=A.far=Le,(se!==te.near||de!==te.far)&&(s.updateRenderState({depthNear:te.near,depthFar:te.far}),se=te.near,de=te.far),te.layers.mask=oe.layers.mask|6,A.layers.mask=te.layers.mask&3,R.layers.mask=te.layers.mask&5;const ve=oe.parent,we=te.cameras;We(te,ve);for(let et=0;et<we.length;et++)We(we[et],ve);we.length===2?Oe(te,A,R):te.projectionMatrix.copy(A.projectionMatrix),Pe(oe,te,ve)};function Pe(oe,ce,Le){Le===null?oe.matrix.copy(ce.matrixWorld):(oe.matrix.copy(Le.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(ce.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(ce.projectionMatrix),oe.projectionMatrixInverse.copy(ce.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Pr*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return te},this.getFoveation=function(){if(!(f===null&&d===null))return h},this.setFoveation=function(oe){h=oe,f!==null&&(f.fixedFoveation=oe),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=oe)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(te)},this.getCameraTexture=function(oe){return m[oe]};let He=null;function tt(oe,ce){if(l=ce.getViewerPose(u||o),p=ce,l!==null){const Le=l.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ve=!1;Le.length!==te.cameras.length&&(te.cameras.length=0,ve=!0);for(let K=0;K<Le.length;K++){const Ue=Le[K];let ye=null;if(d!==null)ye=d.getViewport(Ue);else{const be=c.getViewSubImage(f,Ue);ye=be.viewport,K===0&&(e.setRenderTargetTextures(y,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(y))}let Ee=j[K];Ee===void 0&&(Ee=new On,Ee.layers.enable(K),Ee.viewport=new Yt,j[K]=Ee),Ee.matrix.fromArray(Ue.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(Ue.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(ye.x,ye.y,ye.width,ye.height),K===0&&(te.matrix.copy(Ee.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale)),ve===!0&&te.cameras.push(Ee)}const we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){c=n.getBinding();const K=c.getDepthInformation(Le[0]);K&&K.isValid&&K.texture&&x.init(K,s.renderState)}if(we&&we.includes("camera-access")&&g){e.state.unbindTexture(),c=n.getBinding();for(let K=0;K<Le.length;K++){const Ue=Le[K].camera;if(Ue){let ye=m[Ue];ye||(ye=new Wc,m[Ue]=ye);const Ee=c.getCameraImage(Ue);ye.sourceTexture=Ee}}}}for(let Le=0;Le<B.length;Le++){const ve=N[Le],we=B[Le];ve!==null&&we!==void 0&&we.update(ve,ce,u||o)}He&&He(oe,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),p=null}const Re=new Bf;Re.setAnimationLoop(tt),this.setAnimationLoop=function(oe){He=oe},this.dispose=function(){}}}const $i=new jn,fx=new Ft;function dx(i,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,pf(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,S,E,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),c(x,m)):m.isMeshPhongMaterial?(r(x,m),l(x,m)):m.isMeshStandardMaterial?(r(x,m),f(x,m),m.isMeshPhysicalMaterial&&d(x,m,y)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),g(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?h(x,m,S,E):m.isSpriteMaterial?u(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===gn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===gn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);const S=e.get(m),E=S.envMap,y=S.envMapRotation;E&&(x.envMap.value=E,$i.copy(y),$i.x*=-1,$i.y*=-1,$i.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),x.envMapRotation.value.setFromMatrix4(fx.makeRotationFromEuler($i)),x.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function h(x,m,S,E){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*S,x.scale.value=E*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function u(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function l(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function c(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,S){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function g(x,m){const S=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function px(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(S,E){const y=E.program;n.uniformBlockBinding(S,y)}function u(S,E){let y=s[S.id];y===void 0&&(p(S),y=l(S),s[S.id]=y,S.addEventListener("dispose",x));const B=E.program;n.updateUBOMapping(S,B);const N=e.render.frame;r[S.id]!==N&&(f(S),r[S.id]=N)}function l(S){const E=c();S.__bindingPointIndex=E;const y=i.createBuffer(),B=S.__size,N=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,B,N),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,y),y}function c(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const E=s[S.id],y=S.uniforms,B=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let N=0,q=y.length;N<q;N++){const F=Array.isArray(y[N])?y[N]:[y[N]];for(let A=0,R=F.length;A<R;A++){const j=F[A];if(d(j,N,A,B)===!0){const te=j.__offset,se=Array.isArray(j.value)?j.value:[j.value];let de=0;for(let me=0;me<se.length;me++){const Me=se[me],De=g(Me);typeof Me=="number"||typeof Me=="boolean"?(j.__data[0]=Me,i.bufferSubData(i.UNIFORM_BUFFER,te+de,j.__data)):Me.isMatrix3?(j.__data[0]=Me.elements[0],j.__data[1]=Me.elements[1],j.__data[2]=Me.elements[2],j.__data[3]=0,j.__data[4]=Me.elements[3],j.__data[5]=Me.elements[4],j.__data[6]=Me.elements[5],j.__data[7]=0,j.__data[8]=Me.elements[6],j.__data[9]=Me.elements[7],j.__data[10]=Me.elements[8],j.__data[11]=0):(Me.toArray(j.__data,de),de+=De.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,te,j.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,E,y,B){const N=S.value,q=E+"_"+y;if(B[q]===void 0)return typeof N=="number"||typeof N=="boolean"?B[q]=N:B[q]=N.clone(),!0;{const F=B[q];if(typeof N=="number"||typeof N=="boolean"){if(F!==N)return B[q]=N,!0}else if(F.equals(N)===!1)return F.copy(N),!0}return!1}function p(S){const E=S.uniforms;let y=0;const B=16;for(let q=0,F=E.length;q<F;q++){const A=Array.isArray(E[q])?E[q]:[E[q]];for(let R=0,j=A.length;R<j;R++){const te=A[R],se=Array.isArray(te.value)?te.value:[te.value];for(let de=0,me=se.length;de<me;de++){const Me=se[de],De=g(Me),he=y%B,Te=he%De.boundary,Oe=he+Te;y+=Te,Oe!==0&&B-Oe<De.storage&&(y+=B-Oe),te.__data=new Float32Array(De.storage/Float32Array.BYTES_PER_ELEMENT),te.__offset=y,y+=De.storage}}}const N=y%B;return N>0&&(y+=B-N),S.__size=y,S.__cache={},this}function g(S){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),E}function x(S){const E=S.target;E.removeEventListener("dispose",x);const y=o.indexOf(E.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(const S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:h,update:u,dispose:m}}class mx{constructor(e={}){const{canvas:t=cf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),g=new Int32Array(4);let x=null,m=null;const S=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let B=!1;this._outputColorSpace=Xt;let N=0,q=0,F=null,A=-1,R=null;const j=new Yt,te=new Yt;let se=null;const de=new vt(0);let me=0,Me=t.width,De=t.height,he=1,Te=null,Oe=null;const We=new Yt(0,0,Me,De),Pe=new Yt(0,0,Me,De);let He=!1;const tt=new el;let Re=!1,oe=!1;const ce=new Ft,Le=new Q,ve=new Yt,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function bt(){return F===null?he:1}let K=n;function Ue(M,U){return t.getContext(M,U)}try{const M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",I,!1),t.addEventListener("webglcontextrestored",L,!1),t.addEventListener("webglcontextcreationerror",W,!1),K===null){const U="webgl2";if(K=Ue(U,M),K===null)throw Ue(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let ye,Ee,be,Ce,Be,je,_t,St,G,C,ue,H,fe,ie,Ne,b,z,X,D,T,V,O,ee,v;function _(){ye=new w1(K),ye.init(),O=new Wf(K,ye),Ee=new _1(K,ye,e,O),be=new ox(K,ye),Ee.reversedDepthBuffer&&f&&be.buffers.depth.setReversed(!0),Ce=new C1(K),Be=new jg,je=new ax(K,ye,be,Be,Ee,O,Ce),_t=new S1(y),St=new T1(y),G=new zp(K),ee=new x1(K,G),C=new A1(K,G,Ce,ee),ue=new D1(K,C,G,Ce),D=new P1(K,Ee,je),b=new M1(Be),H=new qg(y,_t,St,ye,Ee,ee,b),fe=new dx(y,Be),ie=new Jg,Ne=new tx(ye),X=new g1(y,_t,St,be,ue,d,h),z=new sx(y,ue,Ee),v=new px(K,Ce,Ee,be),T=new v1(K,ye,Ce),V=new R1(K,ye,Ce),Ce.programs=H.programs,y.capabilities=Ee,y.extensions=ye,y.properties=Be,y.renderLists=ie,y.shadowMap=z,y.state=be,y.info=Ce}_();const P=new hx(y,K);this.xr=P,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const M=ye.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=ye.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(M){M!==void 0&&(he=M,this.setSize(Me,De,!1))},this.getSize=function(M){return M.set(Me,De)},this.setSize=function(M,U,$=!0){if(P.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Me=M,De=U,t.width=Math.floor(M*he),t.height=Math.floor(U*he),$===!0&&(t.style.width=M+"px",t.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(Me*he,De*he).floor()},this.setDrawingBufferSize=function(M,U,$){Me=M,De=U,he=$,t.width=Math.floor(M*$),t.height=Math.floor(U*$),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(j)},this.getViewport=function(M){return M.copy(We)},this.setViewport=function(M,U,$,k){M.isVector4?We.set(M.x,M.y,M.z,M.w):We.set(M,U,$,k),be.viewport(j.copy(We).multiplyScalar(he).round())},this.getScissor=function(M){return M.copy(Pe)},this.setScissor=function(M,U,$,k){M.isVector4?Pe.set(M.x,M.y,M.z,M.w):Pe.set(M,U,$,k),be.scissor(te.copy(Pe).multiplyScalar(he).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(M){be.setScissorTest(He=M)},this.setOpaqueSort=function(M){Te=M},this.setTransparentSort=function(M){Oe=M},this.getClearColor=function(M){return M.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,$=!0){let k=0;if(M){let w=!1;if(F!==null){const Y=F.texture.format;w=Y===Za||Y===Ja||Y===Ya}if(w){const Y=F.texture.type,ne=Y===qn||Y===Vi||Y===Ws||Y===ls||Y===Xa||Y===qa,le=X.getClearColor(),_e=X.getClearAlpha(),Ie=le.r,Ve=le.g,Ge=le.b;ne?(p[0]=Ie,p[1]=Ve,p[2]=Ge,p[3]=_e,K.clearBufferuiv(K.COLOR,0,p)):(g[0]=Ie,g[1]=Ve,g[2]=Ge,g[3]=_e,K.clearBufferiv(K.COLOR,0,g))}else k|=K.COLOR_BUFFER_BIT}U&&(k|=K.DEPTH_BUFFER_BIT),$&&(k|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",I,!1),t.removeEventListener("webglcontextrestored",L,!1),t.removeEventListener("webglcontextcreationerror",W,!1),X.dispose(),ie.dispose(),Ne.dispose(),Be.dispose(),_t.dispose(),St.dispose(),ue.dispose(),ee.dispose(),v.dispose(),H.dispose(),P.dispose(),P.removeEventListener("sessionstart",Mt),P.removeEventListener("sessionend",Ut),mt.stop()};function I(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function L(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const M=Ce.autoReset,U=z.enabled,$=z.autoUpdate,k=z.needsUpdate,w=z.type;_(),Ce.autoReset=M,z.enabled=U,z.autoUpdate=$,z.needsUpdate=k,z.type=w}function W(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function J(M){const U=M.target;U.removeEventListener("dispose",J),Z(U)}function Z(M){ge(M),Be.remove(M)}function ge(M){const U=Be.get(M).programs;U!==void 0&&(U.forEach(function($){H.releaseProgram($)}),M.isShaderMaterial&&H.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,$,k,w,Y){U===null&&(U=we);const ne=w.isMesh&&w.matrixWorld.determinant()<0,le=dt(M,U,$,k,w);be.setMaterial(k,ne);let _e=$.index,Ie=1;if(k.wireframe===!0){if(_e=C.getWireframeAttribute($),_e===void 0)return;Ie=2}const Ve=$.drawRange,Ge=$.attributes.position;let Qe=Ve.start*Ie,lt=(Ve.start+Ve.count)*Ie;Y!==null&&(Qe=Math.max(Qe,Y.start*Ie),lt=Math.min(lt,(Y.start+Y.count)*Ie)),_e!==null?(Qe=Math.max(Qe,0),lt=Math.min(lt,_e.count)):Ge!=null&&(Qe=Math.max(Qe,0),lt=Math.min(lt,Ge.count));const gt=lt-Qe;if(gt<0||gt===1/0)return;ee.setup(w,k,le,$,_e);let wt,Et=T;if(_e!==null&&(wt=G.get(_e),Et=V,Et.setIndex(wt)),w.isMesh)k.wireframe===!0?(be.setLineWidth(k.wireframeLinewidth*bt()),Et.setMode(K.LINES)):Et.setMode(K.TRIANGLES);else if(w.isLine){let ct=k.linewidth;ct===void 0&&(ct=1),be.setLineWidth(ct*bt()),w.isLineSegments?Et.setMode(K.LINES):w.isLineLoop?Et.setMode(K.LINE_LOOP):Et.setMode(K.LINE_STRIP)}else w.isPoints?Et.setMode(K.POINTS):w.isSprite&&Et.setMode(K.TRIANGLES);if(w.isBatchedMesh)if(w._multiDrawInstances!==null)Dr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount,w._multiDrawInstances);else if(ye.get("WEBGL_multi_draw"))Et.renderMultiDraw(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount);else{const ct=w._multiDrawStarts,yt=w._multiDrawCounts,pe=w._multiDrawCount,Ke=_e?G.get(_e).bytesPerElement:1,ut=Be.get(k).currentProgram.getUniforms();for(let xt=0;xt<pe;xt++)ut.setValue(K,"_gl_DrawID",xt),Et.render(ct[xt]/Ke,yt[xt])}else if(w.isInstancedMesh)Et.renderInstances(Qe,gt,w.count);else if($.isInstancedBufferGeometry){const ct=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,yt=Math.min($.instanceCount,ct);Et.renderInstances(Qe,gt,yt)}else Et.render(Qe,gt)};function Ae(M,U,$){M.transparent===!0&&M.side===kt&&M.forceSinglePass===!1?(M.side=gn,M.needsUpdate=!0,Ze(M,U,$),M.side=pi,M.needsUpdate=!0,Ze(M,U,$),M.side=kt):Ze(M,U,$)}this.compile=function(M,U,$=null){$===null&&($=M),m=Ne.get($),m.init(U),E.push(m),$.traverseVisible(function(w){w.isLight&&w.layers.test(U.layers)&&(m.pushLight(w),w.castShadow&&m.pushShadow(w))}),M!==$&&M.traverseVisible(function(w){w.isLight&&w.layers.test(U.layers)&&(m.pushLight(w),w.castShadow&&m.pushShadow(w))}),m.setupLights();const k=new Set;return M.traverse(function(w){if(!(w.isMesh||w.isPoints||w.isLine||w.isSprite))return;const Y=w.material;if(Y)if(Array.isArray(Y))for(let ne=0;ne<Y.length;ne++){const le=Y[ne];Ae(le,$,w),k.add(le)}else Ae(Y,$,w),k.add(Y)}),m=E.pop(),k},this.compileAsync=function(M,U,$=null){const k=this.compile(M,U,$);return new Promise(w=>{function Y(){if(k.forEach(function(ne){Be.get(ne).currentProgram.isReady()&&k.delete(ne)}),k.size===0){w(M);return}setTimeout(Y,10)}ye.get("KHR_parallel_shader_compile")!==null?Y():setTimeout(Y,10)})};let ke=null;function rt(M){ke&&ke(M)}function Mt(){mt.stop()}function Ut(){mt.start()}const mt=new Bf;mt.setAnimationLoop(rt),typeof self<"u"&&mt.setContext(self),this.setAnimationLoop=function(M){ke=M,P.setAnimationLoop(M),M===null?mt.stop():mt.start()},P.addEventListener("sessionstart",Mt),P.addEventListener("sessionend",Ut),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),P.enabled===!0&&P.isPresenting===!0&&(P.cameraAutoUpdate===!0&&P.updateCamera(U),U=P.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,U,F),m=Ne.get(M,E.length),m.init(U),E.push(m),ce.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),tt.setFromProjectionMatrix(ce,ii,U.reversedDepth),oe=this.localClippingEnabled,Re=b.init(this.clippingPlanes,oe),x=ie.get(M,S.length),x.init(),S.push(x),P.enabled===!0&&P.isPresenting===!0){const Y=y.xr.getDepthSensingMesh();Y!==null&&nt(Y,U,-1/0,y.sortObjects)}nt(M,U,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(Te,Oe),et=P.enabled===!1||P.isPresenting===!1||P.hasDepthSensing()===!1,et&&X.addToRenderList(x,M),this.info.render.frame++,Re===!0&&b.beginShadows();const $=m.state.shadowsArray;z.render($,M,U),Re===!0&&b.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=x.opaque,w=x.transmissive;if(m.setupLights(),U.isArrayCamera){const Y=U.cameras;if(w.length>0)for(let ne=0,le=Y.length;ne<le;ne++){const _e=Y[ne];ae(k,w,M,_e)}et&&X.render(M);for(let ne=0,le=Y.length;ne<le;ne++){const _e=Y[ne];Pt(x,M,_e,_e.viewport)}}else w.length>0&&ae(k,w,M,U),et&&X.render(M),Pt(x,M,U);F!==null&&q===0&&(je.updateMultisampleRenderTarget(F),je.updateRenderTargetMipmap(F)),M.isScene===!0&&M.onAfterRender(y,M,U),ee.resetDefaultState(),A=-1,R=null,E.pop(),E.length>0?(m=E[E.length-1],Re===!0&&b.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function nt(M,U,$,k){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)$=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)m.pushLight(M),M.castShadow&&m.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||tt.intersectsSprite(M)){k&&ve.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ce);const ne=ue.update(M),le=M.material;le.visible&&x.push(M,ne,le,$,ve.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||tt.intersectsObject(M))){const ne=ue.update(M),le=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ve.copy(M.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),ve.copy(ne.boundingSphere.center)),ve.applyMatrix4(M.matrixWorld).applyMatrix4(ce)),Array.isArray(le)){const _e=ne.groups;for(let Ie=0,Ve=_e.length;Ie<Ve;Ie++){const Ge=_e[Ie],Qe=le[Ge.materialIndex];Qe&&Qe.visible&&x.push(M,ne,Qe,$,ve.z,Ge)}}else le.visible&&x.push(M,ne,le,$,ve.z,null)}}const Y=M.children;for(let ne=0,le=Y.length;ne<le;ne++)nt(Y[ne],U,$,k)}function Pt(M,U,$,k){const w=M.opaque,Y=M.transmissive,ne=M.transparent;m.setupLightsView($),Re===!0&&b.setGlobalState(y.clippingPlanes,$),k&&be.viewport(j.copy(k)),w.length>0&&$e(w,U,$),Y.length>0&&$e(Y,U,$),ne.length>0&&$e(ne,U,$),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function ae(M,U,$,k){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[k.id]===void 0&&(m.state.transmissionRenderTarget[k.id]=new bn(1,1,{generateMipmaps:!0,type:ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float")?kn:qn,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Bt.workingColorSpace}));const Y=m.state.transmissionRenderTarget[k.id],ne=k.viewport||j;Y.setSize(ne.z*y.transmissionResolutionScale,ne.w*y.transmissionResolutionScale);const le=y.getRenderTarget(),_e=y.getActiveCubeFace(),Ie=y.getActiveMipmapLevel();y.setRenderTarget(Y),y.getClearColor(de),me=y.getClearAlpha(),me<1&&y.setClearColor(16777215,.5),y.clear(),et&&X.render($);const Ve=y.toneMapping;y.toneMapping=Ai;const Ge=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),m.setupLightsView(k),Re===!0&&b.setGlobalState(y.clippingPlanes,k),$e(M,$,k),je.updateMultisampleRenderTarget(Y),je.updateRenderTargetMipmap(Y),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let lt=0,gt=U.length;lt<gt;lt++){const wt=U[lt],Et=wt.object,ct=wt.geometry,yt=wt.material,pe=wt.group;if(yt.side===kt&&Et.layers.test(k.layers)){const Ke=yt.side;yt.side=gn,yt.needsUpdate=!0,it(Et,$,k,ct,yt,pe),yt.side=Ke,yt.needsUpdate=!0,Qe=!0}}Qe===!0&&(je.updateMultisampleRenderTarget(Y),je.updateRenderTargetMipmap(Y))}y.setRenderTarget(le,_e,Ie),y.setClearColor(de,me),Ge!==void 0&&(k.viewport=Ge),y.toneMapping=Ve}function $e(M,U,$){const k=U.isScene===!0?U.overrideMaterial:null;for(let w=0,Y=M.length;w<Y;w++){const ne=M[w],le=ne.object,_e=ne.geometry,Ie=ne.group;let Ve=ne.material;Ve.allowOverride===!0&&k!==null&&(Ve=k),le.layers.test($.layers)&&it(le,U,$,_e,Ve,Ie)}}function it(M,U,$,k,w,Y){M.onBeforeRender(y,U,$,k,w,Y),M.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),w.onBeforeRender(y,U,$,k,M,Y),w.transparent===!0&&w.side===kt&&w.forceSinglePass===!1?(w.side=gn,w.needsUpdate=!0,y.renderBufferDirect($,U,k,w,M,Y),w.side=pi,w.needsUpdate=!0,y.renderBufferDirect($,U,k,w,M,Y),w.side=kt):y.renderBufferDirect($,U,k,w,M,Y),M.onAfterRender(y,U,$,k,w,Y)}function Ze(M,U,$){U.isScene!==!0&&(U=we);const k=Be.get(M),w=m.state.lights,Y=m.state.shadowsArray,ne=w.state.version,le=H.getParameters(M,w.state,Y,U,$),_e=H.getProgramCacheKey(le);let Ie=k.programs;k.environment=M.isMeshStandardMaterial?U.environment:null,k.fog=U.fog,k.envMap=(M.isMeshStandardMaterial?St:_t).get(M.envMap||k.environment),k.envMapRotation=k.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,Ie===void 0&&(M.addEventListener("dispose",J),Ie=new Map,k.programs=Ie);let Ve=Ie.get(_e);if(Ve!==void 0){if(k.currentProgram===Ve&&k.lightsStateVersion===ne)return qe(M,le),Ve}else le.uniforms=H.getUniforms(M),M.onBeforeCompile(le,y),Ve=H.acquireProgram(le,_e),Ie.set(_e,Ve),k.uniforms=le.uniforms;const Ge=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ge.clippingPlanes=b.uniform),qe(M,le),k.needsLights=Se(M),k.lightsStateVersion=ne,k.needsLights&&(Ge.ambientLightColor.value=w.state.ambient,Ge.lightProbe.value=w.state.probe,Ge.directionalLights.value=w.state.directional,Ge.directionalLightShadows.value=w.state.directionalShadow,Ge.spotLights.value=w.state.spot,Ge.spotLightShadows.value=w.state.spotShadow,Ge.rectAreaLights.value=w.state.rectArea,Ge.ltc_1.value=w.state.rectAreaLTC1,Ge.ltc_2.value=w.state.rectAreaLTC2,Ge.pointLights.value=w.state.point,Ge.pointLightShadows.value=w.state.pointShadow,Ge.hemisphereLights.value=w.state.hemi,Ge.directionalShadowMap.value=w.state.directionalShadowMap,Ge.directionalShadowMatrix.value=w.state.directionalShadowMatrix,Ge.spotShadowMap.value=w.state.spotShadowMap,Ge.spotLightMatrix.value=w.state.spotLightMatrix,Ge.spotLightMap.value=w.state.spotLightMap,Ge.pointShadowMap.value=w.state.pointShadowMap,Ge.pointShadowMatrix.value=w.state.pointShadowMatrix),k.currentProgram=Ve,k.uniformsList=null,Ve}function st(M){if(M.uniformsList===null){const U=M.currentProgram.getUniforms();M.uniformsList=Vo.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function qe(M,U){const $=Be.get(M);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function dt(M,U,$,k,w){U.isScene!==!0&&(U=we),je.resetTextureUnits();const Y=U.fog,ne=k.isMeshStandardMaterial?U.environment:null,le=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Gi,_e=(k.isMeshStandardMaterial?St:_t).get(k.envMap||ne),Ie=k.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ve=!!$.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ge=!!$.morphAttributes.position,Qe=!!$.morphAttributes.normal,lt=!!$.morphAttributes.color;let gt=Ai;k.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(gt=y.toneMapping);const wt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Et=wt!==void 0?wt.length:0,ct=Be.get(k),yt=m.state.lights;if(Re===!0&&(oe===!0||M!==R)){const Ot=M===R&&k.id===A;b.setState(k,M,Ot)}let pe=!1;k.version===ct.__version?(ct.needsLights&&ct.lightsStateVersion!==yt.state.version||ct.outputColorSpace!==le||w.isBatchedMesh&&ct.batching===!1||!w.isBatchedMesh&&ct.batching===!0||w.isBatchedMesh&&ct.batchingColor===!0&&w.colorTexture===null||w.isBatchedMesh&&ct.batchingColor===!1&&w.colorTexture!==null||w.isInstancedMesh&&ct.instancing===!1||!w.isInstancedMesh&&ct.instancing===!0||w.isSkinnedMesh&&ct.skinning===!1||!w.isSkinnedMesh&&ct.skinning===!0||w.isInstancedMesh&&ct.instancingColor===!0&&w.instanceColor===null||w.isInstancedMesh&&ct.instancingColor===!1&&w.instanceColor!==null||w.isInstancedMesh&&ct.instancingMorph===!0&&w.morphTexture===null||w.isInstancedMesh&&ct.instancingMorph===!1&&w.morphTexture!==null||ct.envMap!==_e||k.fog===!0&&ct.fog!==Y||ct.numClippingPlanes!==void 0&&(ct.numClippingPlanes!==b.numPlanes||ct.numIntersection!==b.numIntersection)||ct.vertexAlphas!==Ie||ct.vertexTangents!==Ve||ct.morphTargets!==Ge||ct.morphNormals!==Qe||ct.morphColors!==lt||ct.toneMapping!==gt||ct.morphTargetsCount!==Et)&&(pe=!0):(pe=!0,ct.__version=k.version);let Ke=ct.currentProgram;pe===!0&&(Ke=Ze(k,U,w));let ut=!1,xt=!1,ht=!1;const Ct=Ke.getUniforms(),At=ct.uniforms;if(be.useProgram(Ke.program)&&(ut=!0,xt=!0,ht=!0),k.id!==A&&(A=k.id,xt=!0),ut||R!==M){be.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Ct.setValue(K,"projectionMatrix",M.projectionMatrix),Ct.setValue(K,"viewMatrix",M.matrixWorldInverse);const Vt=Ct.map.cameraPosition;Vt!==void 0&&Vt.setValue(K,Le.setFromMatrixPosition(M.matrixWorld)),Ee.logarithmicDepthBuffer&&Ct.setValue(K,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Ct.setValue(K,"isOrthographic",M.isOrthographicCamera===!0),R!==M&&(R=M,xt=!0,ht=!0)}if(w.isSkinnedMesh){Ct.setOptional(K,w,"bindMatrix"),Ct.setOptional(K,w,"bindMatrixInverse");const Ot=w.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),Ct.setValue(K,"boneTexture",Ot.boneTexture,je))}w.isBatchedMesh&&(Ct.setOptional(K,w,"batchingTexture"),Ct.setValue(K,"batchingTexture",w._matricesTexture,je),Ct.setOptional(K,w,"batchingIdTexture"),Ct.setValue(K,"batchingIdTexture",w._indirectTexture,je),Ct.setOptional(K,w,"batchingColorTexture"),w._colorsTexture!==null&&Ct.setValue(K,"batchingColorTexture",w._colorsTexture,je));const Gt=$.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&D.update(w,$,Ke),(xt||ct.receiveShadow!==w.receiveShadow)&&(ct.receiveShadow=w.receiveShadow,Ct.setValue(K,"receiveShadow",w.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(At.envMap.value=_e,At.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&U.environment!==null&&(At.envMapIntensity.value=U.environmentIntensity),xt&&(Ct.setValue(K,"toneMappingExposure",y.toneMappingExposure),ct.needsLights&&Ye(At,ht),Y&&k.fog===!0&&fe.refreshFogUniforms(At,Y),fe.refreshMaterialUniforms(At,k,he,De,m.state.transmissionRenderTarget[M.id]),Vo.upload(K,st(ct),At,je)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Vo.upload(K,st(ct),At,je),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Ct.setValue(K,"center",w.center),Ct.setValue(K,"modelViewMatrix",w.modelViewMatrix),Ct.setValue(K,"normalMatrix",w.normalMatrix),Ct.setValue(K,"modelMatrix",w.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const Ot=k.uniformsGroups;for(let Vt=0,$t=Ot.length;Vt<$t;Vt++){const Kt=Ot[Vt];v.update(Kt,Ke),v.bind(Kt,Ke)}}return Ke}function Ye(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function Se(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(M,U,$){const k=Be.get(M);k.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Be.get(M.texture).__webglTexture=U,Be.get(M.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:$,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){const $=Be.get(M);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0};const xe=K.createFramebuffer();this.setRenderTarget=function(M,U=0,$=0){F=M,N=U,q=$;let k=!0,w=null,Y=!1,ne=!1;if(M){const _e=Be.get(M);if(_e.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(K.FRAMEBUFFER,null),k=!1;else if(_e.__webglFramebuffer===void 0)je.setupRenderTarget(M);else if(_e.__hasExternalTextures)je.rebindTextures(M,Be.get(M.texture).__webglTexture,Be.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Ge=M.depthTexture;if(_e.__boundDepthTexture!==Ge){if(Ge!==null&&Be.has(Ge)&&(M.width!==Ge.image.width||M.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(M)}}const Ie=M.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(ne=!0);const Ve=Be.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ve[U])?w=Ve[U][$]:w=Ve[U],Y=!0):M.samples>0&&je.useMultisampledRTT(M)===!1?w=Be.get(M).__webglMultisampledFramebuffer:Array.isArray(Ve)?w=Ve[$]:w=Ve,j.copy(M.viewport),te.copy(M.scissor),se=M.scissorTest}else j.copy(We).multiplyScalar(he).floor(),te.copy(Pe).multiplyScalar(he).floor(),se=He;if($!==0&&(w=xe),be.bindFramebuffer(K.FRAMEBUFFER,w)&&k&&be.drawBuffers(M,w),be.viewport(j),be.scissor(te),be.setScissorTest(se),Y){const _e=Be.get(M.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+U,_e.__webglTexture,$)}else if(ne){const _e=U;for(let Ie=0;Ie<M.textures.length;Ie++){const Ve=Be.get(M.textures[Ie]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Ie,Ve.__webglTexture,$,_e)}}else if(M!==null&&$!==0){const _e=Be.get(M.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,_e.__webglTexture,$)}A=-1},this.readRenderTargetPixels=function(M,U,$,k,w,Y,ne,le=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ne!==void 0&&(_e=_e[ne]),_e){be.bindFramebuffer(K.FRAMEBUFFER,_e);try{const Ie=M.textures[le],Ve=Ie.format,Ge=Ie.type;if(!Ee.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-k&&$>=0&&$<=M.height-w&&(M.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+le),K.readPixels(U,$,k,w,O.convert(Ve),O.convert(Ge),Y))}finally{const Ie=F!==null?Be.get(F).__webglFramebuffer:null;be.bindFramebuffer(K.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(M,U,$,k,w,Y,ne,le=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ne!==void 0&&(_e=_e[ne]),_e)if(U>=0&&U<=M.width-k&&$>=0&&$<=M.height-w){be.bindFramebuffer(K.FRAMEBUFFER,_e);const Ie=M.textures[le],Ve=Ie.format,Ge=Ie.type;if(!Ee.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Qe),K.bufferData(K.PIXEL_PACK_BUFFER,Y.byteLength,K.STREAM_READ),M.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+le),K.readPixels(U,$,k,w,O.convert(Ve),O.convert(Ge),0);const lt=F!==null?Be.get(F).__webglFramebuffer:null;be.bindFramebuffer(K.FRAMEBUFFER,lt);const gt=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await wd(K,gt,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Qe),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Y),K.deleteBuffer(Qe),K.deleteSync(gt),Y}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,$=0){const k=Math.pow(2,-$),w=Math.floor(M.image.width*k),Y=Math.floor(M.image.height*k),ne=U!==null?U.x:0,le=U!==null?U.y:0;je.setTexture2D(M,0),K.copyTexSubImage2D(K.TEXTURE_2D,$,0,0,ne,le,w,Y),be.unbindTexture()};const ze=K.createFramebuffer(),re=K.createFramebuffer();this.copyTextureToTexture=function(M,U,$=null,k=null,w=0,Y=null){Y===null&&(w!==0?(Dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Y=w,w=0):Y=0);let ne,le,_e,Ie,Ve,Ge,Qe,lt,gt;const wt=M.isCompressedTexture?M.mipmaps[Y]:M.image;if($!==null)ne=$.max.x-$.min.x,le=$.max.y-$.min.y,_e=$.isBox3?$.max.z-$.min.z:1,Ie=$.min.x,Ve=$.min.y,Ge=$.isBox3?$.min.z:0;else{const Gt=Math.pow(2,-w);ne=Math.floor(wt.width*Gt),le=Math.floor(wt.height*Gt),M.isDataArrayTexture?_e=wt.depth:M.isData3DTexture?_e=Math.floor(wt.depth*Gt):_e=1,Ie=0,Ve=0,Ge=0}k!==null?(Qe=k.x,lt=k.y,gt=k.z):(Qe=0,lt=0,gt=0);const Et=O.convert(U.format),ct=O.convert(U.type);let yt;U.isData3DTexture?(je.setTexture3D(U,0),yt=K.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(je.setTexture2DArray(U,0),yt=K.TEXTURE_2D_ARRAY):(je.setTexture2D(U,0),yt=K.TEXTURE_2D),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,U.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,U.unpackAlignment);const pe=K.getParameter(K.UNPACK_ROW_LENGTH),Ke=K.getParameter(K.UNPACK_IMAGE_HEIGHT),ut=K.getParameter(K.UNPACK_SKIP_PIXELS),xt=K.getParameter(K.UNPACK_SKIP_ROWS),ht=K.getParameter(K.UNPACK_SKIP_IMAGES);K.pixelStorei(K.UNPACK_ROW_LENGTH,wt.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,wt.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,Ie),K.pixelStorei(K.UNPACK_SKIP_ROWS,Ve),K.pixelStorei(K.UNPACK_SKIP_IMAGES,Ge);const Ct=M.isDataArrayTexture||M.isData3DTexture,At=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){const Gt=Be.get(M),Ot=Be.get(U),Vt=Be.get(Gt.__renderTarget),$t=Be.get(Ot.__renderTarget);be.bindFramebuffer(K.READ_FRAMEBUFFER,Vt.__webglFramebuffer),be.bindFramebuffer(K.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let Kt=0;Kt<_e;Kt++)Ct&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Be.get(M).__webglTexture,w,Ge+Kt),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Be.get(U).__webglTexture,Y,gt+Kt)),K.blitFramebuffer(Ie,Ve,ne,le,Qe,lt,ne,le,K.DEPTH_BUFFER_BIT,K.NEAREST);be.bindFramebuffer(K.READ_FRAMEBUFFER,null),be.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(w!==0||M.isRenderTargetTexture||Be.has(M)){const Gt=Be.get(M),Ot=Be.get(U);be.bindFramebuffer(K.READ_FRAMEBUFFER,ze),be.bindFramebuffer(K.DRAW_FRAMEBUFFER,re);for(let Vt=0;Vt<_e;Vt++)Ct?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Gt.__webglTexture,w,Ge+Vt):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Gt.__webglTexture,w),At?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ot.__webglTexture,Y,gt+Vt):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ot.__webglTexture,Y),w!==0?K.blitFramebuffer(Ie,Ve,ne,le,Qe,lt,ne,le,K.COLOR_BUFFER_BIT,K.NEAREST):At?K.copyTexSubImage3D(yt,Y,Qe,lt,gt+Vt,Ie,Ve,ne,le):K.copyTexSubImage2D(yt,Y,Qe,lt,Ie,Ve,ne,le);be.bindFramebuffer(K.READ_FRAMEBUFFER,null),be.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else At?M.isDataTexture||M.isData3DTexture?K.texSubImage3D(yt,Y,Qe,lt,gt,ne,le,_e,Et,ct,wt.data):U.isCompressedArrayTexture?K.compressedTexSubImage3D(yt,Y,Qe,lt,gt,ne,le,_e,Et,wt.data):K.texSubImage3D(yt,Y,Qe,lt,gt,ne,le,_e,Et,ct,wt):M.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Y,Qe,lt,ne,le,Et,ct,wt.data):M.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Y,Qe,lt,wt.width,wt.height,Et,wt.data):K.texSubImage2D(K.TEXTURE_2D,Y,Qe,lt,ne,le,Et,ct,wt);K.pixelStorei(K.UNPACK_ROW_LENGTH,pe),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ke),K.pixelStorei(K.UNPACK_SKIP_PIXELS,ut),K.pixelStorei(K.UNPACK_SKIP_ROWS,xt),K.pixelStorei(K.UNPACK_SKIP_IMAGES,ht),Y===0&&U.generateMipmaps&&K.generateMipmap(yt),be.unbindTexture()},this.initRenderTarget=function(M){Be.get(M).__webglFramebuffer===void 0&&je.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?je.setTextureCube(M,0):M.isData3DTexture?je.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?je.setTexture2DArray(M,0):je.setTexture2D(M,0),be.unbindTexture()},this.resetState=function(){N=0,q=0,F=null,be.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Bt._getUnpackColorSpace()}}const gx=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Ha,AddEquation:Hn,AddOperation:Yh,AdditiveBlending:Ho,AgXToneMapping:Tc,AlphaFormat:Ic,AlwaysCompare:of,AlwaysDepth:Jo,AlwaysStencilFunc:oc,ArcCurve:Ef,ArrayCamera:Ff,BackSide:gn,BasicDepthPacking:Zh,Box3:ri,BoxGeometry:Yn,BoxHelper:Ip,BufferAttribute:vn,BufferGeometry:Nt,ByteType:Rc,Camera:kc,CanvasTexture:mn,CapsuleGeometry:Xc,CatmullRomCurve3:il,CineonToneMapping:Ec,CircleGeometry:Vs,ClampToEdgeWrapping:ki,Clock:Of,Color:vt,ColorManagement:Bt,ConeGeometry:Bi,ConstantAlphaFactor:Xh,ConstantColorFactor:Hh,Controls:Lp,CubeCamera:mf,CubeReflectionMapping:os,CubeRefractionMapping:as,CubeTexture:Vc,CubeUVReflectionMapping:Fr,CubicBezierCurve:jc,CubicBezierCurve3:bf,CullFaceBack:ic,CullFaceFront:Ih,CullFaceNone:Dh,Curve:ai,CurvePath:wf,CustomBlending:Mc,CustomToneMapping:bc,CylinderGeometry:Qt,Data3DTexture:ff,DataArrayTexture:Fc,DataTexture:Qs,DepthFormat:Xs,DepthStencilFormat:cs,DepthTexture:tl,DirectionalLight:Rp,DoubleSide:kt,DstAlphaFactor:qo,DstColorFactor:jo,DynamicDrawUsage:af,EdgesGeometry:Zd,EllipseCurve:nl,EqualCompare:tf,EqualDepth:$o,EquirectangularReflectionMapping:Ar,EquirectangularRefractionMapping:ta,Euler:jn,EventDispatcher:Hi,ExternalTexture:Wc,ExtrudeGeometry:wi,Float32BufferAttribute:Rt,FloatType:Wn,Fog:Gc,FogExp2:Qa,FrontSide:pi,Frustum:el,GLSL3:ac,GreaterCompare:nf,GreaterDepth:Qo,GreaterEqualCompare:rf,GreaterEqualDepth:Ko,GridHelper:Dp,Group:Tt,HalfFloatType:kn,HemisphereLight:Tp,IcosahedronGeometry:Gs,ImageUtils:uf,InstancedBufferAttribute:lc,InstancedMesh:fn,IntType:Wa,InterleavedBuffer:vf,InterleavedBufferAttribute:Ir,KeepStencilOp:Qi,Layers:Ka,LessCompare:ef,LessDepth:Zo,LessEqualCompare:zc,LessEqualDepth:rs,Light:rl,Line:Sf,LineBasicMaterial:us,LineCurve:Yc,LineCurve3:Tf,LineSegments:Ys,LinearFilter:Bn,LinearMipmapLinearFilter:Ti,LinearMipmapNearestFilter:Bo,LinearSRGBColorSpace:Gi,LinearToneMapping:Sc,LinearTransfer:Rr,MOUSE:ld,Material:oi,MathUtils:qs,Matrix3:Dt,Matrix4:Ft,MaxEquation:Nh,Mesh:Je,MeshBasicMaterial:pn,MeshDepthMaterial:Uf,MeshDistanceMaterial:zf,MeshLambertMaterial:Lf,MeshNormalMaterial:If,MeshPhysicalMaterial:Xn,MeshStandardMaterial:jt,MinEquation:zh,MirroredRepeatWrapping:na,MixOperation:jh,MultiplyBlending:rc,MultiplyOperation:Ga,NearestFilter:Sn,NearestMipmapLinearFilter:xr,NearestMipmapNearestFilter:Jh,NeutralToneMapping:wc,NeverCompare:Qh,NeverDepth:Yo,NoBlending:dn,NoColorSpace:bi,NoToneMapping:Ai,NormalBlending:is,NotEqualCompare:sf,NotEqualDepth:ea,Object3D:Jt,ObjectSpaceNormalMap:Kh,OctahedronGeometry:Kc,OneFactor:Fh,OneMinusConstantAlphaFactor:qh,OneMinusConstantColorFactor:Wh,OneMinusDstAlphaFactor:kh,OneMinusDstColorFactor:Vh,OneMinusSrcAlphaFactor:Xo,OneMinusSrcColorFactor:Bh,OrthographicCamera:al,PCFShadowMap:vc,PCFSoftShadowMap:_c,PMREMGenerator:Fa,Path:Na,PerspectiveCamera:On,Plane:Oi,PlaneGeometry:rn,PointLight:ol,Points:yf,PointsMaterial:Hc,PolyhedronGeometry:kr,QuadraticBezierCurve:Jc,QuadraticBezierCurve3:Zc,Quaternion:Ks,RED_GREEN_RGTC2_Format:Ca,RED_RGTC1_Format:Aa,REVISION:"180",RGBADepthPacking:$h,RGBAFormat:Pn,RGBAIntegerFormat:Za,RGBA_ASTC_10x10_Format:Sa,RGBA_ASTC_10x5_Format:va,RGBA_ASTC_10x6_Format:_a,RGBA_ASTC_10x8_Format:Ma,RGBA_ASTC_12x10_Format:ya,RGBA_ASTC_12x12_Format:Ea,RGBA_ASTC_4x4_Format:ua,RGBA_ASTC_5x4_Format:ha,RGBA_ASTC_5x5_Format:fa,RGBA_ASTC_6x5_Format:da,RGBA_ASTC_6x6_Format:pa,RGBA_ASTC_8x5_Format:ma,RGBA_ASTC_8x6_Format:ga,RGBA_ASTC_8x8_Format:xa,RGBA_BPTC_Format:ba,RGBA_ETC2_EAC_Format:ca,RGBA_PVRTC_2BPPV1_Format:oa,RGBA_PVRTC_4BPPV1_Format:ra,RGBA_S3TC_DXT1_Format:Sr,RGBA_S3TC_DXT3_Format:yr,RGBA_S3TC_DXT5_Format:Er,RGBFormat:Lc,RGB_BPTC_SIGNED_Format:Ta,RGB_BPTC_UNSIGNED_Format:wa,RGB_ETC1_Format:aa,RGB_ETC2_Format:la,RGB_PVRTC_2BPPV1_Format:sa,RGB_PVRTC_4BPPV1_Format:ia,RGB_S3TC_DXT1_Format:Mr,RGFormat:Uc,RGIntegerFormat:Ja,RawShaderMaterial:Df,Ray:Br,Raycaster:Cp,RedFormat:ja,RedIntegerFormat:Ya,ReinhardToneMapping:yc,RenderTarget:hf,RepeatWrapping:Tn,ReverseSubtractEquation:Uh,RingGeometry:Zs,SIGNED_RED_GREEN_RGTC2_Format:Pa,SIGNED_RED_RGTC1_Format:Ra,SRGBColorSpace:Xt,SRGBTransfer:Wt,Scene:xf,ShaderChunk:It,ShaderLib:ei,ShaderMaterial:nn,Shape:hi,ShapeGeometry:sl,ShapeUtils:fi,ShortType:Cc,Source:$a,Sphere:Wi,SphereGeometry:Gn,Spherical:Pp,SplineCurve:$c,Sprite:Xd,SpriteMaterial:_f,SrcAlphaFactor:Wo,SrcAlphaSaturateFactor:Gh,SrcColorFactor:Oh,StaticDrawUsage:Da,SubtractEquation:Lh,SubtractiveBlending:sc,TOUCH:cd,TangentSpaceNormalMap:Or,Texture:xn,TorusGeometry:Nr,Triangle:Cn,TubeGeometry:Vr,UVMapping:Ac,Uint16BufferAttribute:Oc,Uint32BufferAttribute:Bc,UniformsLib:ft,UniformsUtils:ni,UnsignedByteType:qn,UnsignedInt101111Type:Dc,UnsignedInt248Type:ls,UnsignedInt5999Type:Pc,UnsignedIntType:Vi,UnsignedShort4444Type:Xa,UnsignedShort5551Type:qa,UnsignedShortType:Ws,VSMShadowMap:ci,Vector2:Xe,Vector3:Q,Vector4:Yt,WebGLCoordinateSystem:ii,WebGLCubeRenderTarget:gf,WebGLRenderTarget:bn,WebGLRenderer:mx,WebGLUtils:Wf,WebGPUCoordinateSystem:Cr,WebXRController:ko,ZeroFactor:Ns,createCanvasElement:cf},Symbol.toStringTag,{value:"Module"})),pc=56,mc=38,xx=3.8,vx=(i=pc,e=mc)=>({x:i/pc,z:e/mc});function _x(){const i=[],e=[],t=[],n=[],s=new Set,r=(u,l,c,f,d,p,g,x,m)=>Object.freeze({id:u,label:l,x0:c,x1:f,z0:d,z1:p,pcs:g,side:x,kind:m});for(let u=0;u<5;u++){let l=-13.7+5.8*u,c=-13.7+5.8*(u+1);i.push(r("N"+(u+1),"Aula "+(u+1),l,c,-14.5,-6.5,4,"upper","classroom"),r("S"+(u+1),"Aula "+(u+6),l,c,6.5,14.5,4,"lower","classroom"))}e.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function o(u,l,c,f,d){const p=[u,l,c,f,d].map(g=>typeof g=="number"?g.toFixed(6):g).join(":");s.has(p)||(s.add(p),t.push(Object.freeze({axis:u,x0:l,z0:c,x1:f,z1:d})))}for(const u of[...i,...e]){const{x0:l,x1:c,z0:f,z1:d,side:p}=u,g=(l+c)/2,x=p==="upper"?d:f,m=p==="upper"?f:d;o("z",l,m,c,m),o("x",l,f,l,d),o("x",c,f,c,d),o("z",l,x,g-.72,x),o("z",g+.72,x,c,x),n.push(Object.freeze({id:(u.kind==="bathroom"?"bano-":"aula-")+u.id,label:u.label,x:g,z:x,side:"z",roomSide:p,kind:u.kind}))}const a=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],h=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(e),walls:Object.freeze(t),doors:Object.freeze(n),stairs:Object.freeze(a.map(Object.freeze)),elevators:Object.freeze(h.map(Object.freeze))}}const tr=_x(),Xf=tr.rooms,Mx=tr.bathrooms,Sx=tr.walls,yx=tr.doors,Ex=tr.stairs,eu=tr.elevators;eu[0];function bx(){const i=[],e=[],t=[],n=[],s=new Set;function r(d,p,g,x,m){const S=[d,p,g,x,m].join(":");s.has(S)||(s.add(S),n.push({axis:d,x0:p,z0:g,x1:x,z1:m}))}const o=Object.freeze({w:1.9,A:{x0:-10.2,x1:-8.3,zStart:-2.45},B:{z0:-6.4,z1:-4.5,xEnd:-13.3},C:{x0:-13.3,x1:-11.4},D:{z0:-10.2,z1:-8.3,xEnd:-19.8},back:-15.3,divider:-15.4,left:-21.2,right:-8}),a=o.D.z0,h=[{id:"S110",label:"Laboratorio 110",sign:"LAB. 110",x0:o.divider,x1:o.right,doorX:(o.C.x0+o.C.x1)/2,aforo:25},{id:"S210",label:"Salón 210",sign:"SALÓN 210",x0:o.left,x1:o.divider,doorX:-18,aforo:20}];for(const d of h)i.push({id:d.id,label:d.label,x0:d.x0,x1:d.x1,z0:o.back,z1:a,pcs:4,side:"upper",kind:"classroom",aforo:d.aforo}),r("z",d.x0,o.back,d.x1,o.back),r("x",d.x0,o.back,d.x0,a),r("x",d.x1,o.back,d.x1,a),r("z",d.x0,a,d.doorX-.72,a),r("z",d.doorX+.72,a,d.x1,a),t.push({id:"p1-"+d.id,label:d.label,sign:d.sign,aforo:d.aforo,x:d.doorX,z:a,side:"z",roomSide:"upper",kind:"classroom"});e.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),e.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const u=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],l=eu.map(d=>({...d}));return{rooms:i,bathrooms:e,doors:t,walls:n,stairs:u,elevators:l,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4},zigzag:o}}const Ei=bx(),Tx=(i=1)=>i===0?Ei.rooms:Xf;function I2(i=1,e=1,t=1){const n=[];for(const s of Tx(t).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,o=(s.z0+s.z1)/2;for(const a of[-1.35,1.05])for(const h of t===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+h)*i,z:(o+a)*e,room:s.id})}return n}const ot=Ei.atrium,Nn=10.2;function si(i,e,t,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const o=new mn(r);return o.colorSpace=Xt,o.anisotropy=8,s&&(o.wrapS=o.wrapT=Tn,o.repeat.set(...s)),n?new pn({map:o,toneMapped:!1,side:kt}):new jt({map:o,roughness:.8,side:kt})}function tu(i,e,t,n,s,r){let o=7;const a=()=>(o=o*16807%2147483647)/2147483647;for(let h=0;h<n;h++)i.fillStyle=s[h%s.length],i.fillRect(a()*e,a()*t,r*(.5+a()),r*(.5+a()))}function Si(i,e){return si(256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),tu(t,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:e})}function Jl(i,e,t){return si(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),tu(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let o=0;o<70;o++)n.fillStyle="#8b857b1a",n.fillRect(o*67%s,o*37%r,2,22+o%5*7);n.strokeStyle=e,n.lineWidth=2;for(let o=0;o<=2;o++)n.beginPath(),n.moveTo(o*128,0),n.lineTo(o*128,r),n.moveTo(0,o*128),n.lineTo(s,o*128),n.stroke()},{lit:!1,repeat:t})}function qf(i,e,t,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r,a=e+n*Math.cos(o),h=t+n*Math.sin(o);r?i.lineTo(a,h):i.moveTo(a,h)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(e+n*.45,t-n*.34),i.lineTo(e-n*.3,t-n*.34),i.lineTo(e-n*.42,t-n*.05),i.lineTo(e+n*.42,t+n*.05),i.lineTo(e+n*.3,t+n*.34),i.lineTo(e-n*.45,t+n*.34),i.stroke()}function ns(i,e,t,n,s,r){e.forEach((o,a)=>i.fillText(o,t,n+a*s,r))}function Sh(i,e,t){const s=Math.round(512*t/e);return si(512,s,r=>{const o=i==="idiomas",a=s*.58;r.fillStyle=o?"#5aa9d6":"#17306f",r.fillRect(0,0,512,a),r.fillStyle="#f4f5f6",r.fillRect(0,a,512,s-a),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const h=s*.19;if(o){r.strokeRect(150,h-135,105,75),r.strokeRect(255,h-155,105,75);for(const u of[170,342])r.beginPath(),r.arc(u,h,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(u-55,h+135),r.lineTo(u-45,h+70),r.lineTo(u+45,h+70),r.lineTo(u+55,h+135),r.stroke()}else r.strokeRect(165,h-70,182,128),r.beginPath(),r.moveTo(165,h+20),r.lineTo(347,h+20),r.moveTo(256,h+58),r.lineTo(256,h+105),r.moveTo(205,h+108),r.lineTo(307,h+108),r.stroke();r.textAlign="center",r.textBaseline="middle",o?(r.font="900 76px Arial",r.fillStyle="#fff",ns(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",ns(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",ns(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",ns(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${o?60:52}px Arial`,ns(r,o?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,o?s*.675:s*.637,s*(o?.03:.027),420),qf(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(o?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(o?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function tn(i,e,t,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:o=800}={}){const h=Math.max(64,Math.round(768*e/i));return si(768,h,u=>{u.fillStyle=n,u.fillRect(0,0,768,h),u.fillStyle=s,u.textAlign="center",u.textBaseline="middle";const l=h/t.length;u.font=`${o} ${Math.round(l*r)}px Arial`,t.forEach((c,f)=>u.fillText(c,768/2,l*(f+.53),744))})}function Fi(){return si(512,320,(i,e,t)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,e,t),i.fillStyle="#1b4a8c",i.fillRect(0,0,e,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let o=0;o<6;o++)i.fillRect(s+7,r+52+o*9,50+o*13%18,3)}})}function Zl(i,e,t){return si(256,Math.round(256*e/i),(n,s,r)=>{n.fillStyle=t?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),qf(n,52,r*.55,30,t?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=t?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function yh(i,e){return si(256,Math.round(256*e/i),(t,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,o)=>{t.fillStyle=r,t.fillRect(0,o*s/6,n,s/6+1)}),t.fillStyle="#fff",t.fillRect(55,12,146,40),t.fillStyle="#10295c",t.textAlign="center",t.textBaseline="middle",t.font="800 24px Arial",t.fillText("SENATI",n/2,33),t.fillStyle="#fff",t.font="900 43px Arial",ns(t,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),t.fillStyle="#ffd23f",t.font="900 31px Arial",ns(t,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),t.fillStyle="#fff",t.fillRect(n/2-34,s*.79,68,68),t.fillStyle="#111";for(let r=0;r<30;r++)t.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function wx({parent:i,levelHeight:e,levels:t,X:n,Z:s,floorWallBoxes:r,put:o,mat:a}){const h=new Tt;h.name="Hall central SENATI · primer piso según fotos",i.add(h);const u=e*t;r[0];const l=(v,_,P,I,L,W,J)=>o(h,n(_-v),I-P,s(W-L),n((v+_)/2),(P+I)/2,s((L+W)/2),J,!1),c=(v,_,P,I,L)=>r[v].push({x0:n(_),x1:n(P),z0:s(I),z1:s(L)}),f=(v,_,P,I,L,W,J)=>{l(v,_,P,I,L,W,J),c(0,v,_,L,W)},d={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function p(v,_,P,I,L,W,J,Z){const ge=v[1]==="x"?s(1):n(1),Ae=new Je(new rn(L*ge,W),J);return Ae.position.set(n(_),P,s(I)),Ae.rotation.y=d[v],Z&&(Ae.name=Z),h.add(Ae),Ae}const g=new pn({color:16645360,toneMapped:!1}),x=a("#e9eae6",.88),m=a("#ece9df",.9),S=a("#1750a4",.62),E=a("#132e63",.7),y=a("#a5262a",.55,.2),B=a("#8f989e",.42,.5),N=a("#202429",.55,.25),q=a("#dfe3e4",.4,.3),F=a("#8c3a28",.65),A=a("#4a4f55",.8),R=new jt({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),j=new jt({color:13622493,roughness:.7,emissive:3161150}),te=new jt({color:15986650,roughness:.9,emissive:6972752}),se=Si("#7d6c5c",[3,7]),de=Si("#8b7a69",[8,1]),me=Si("#7f8b8d",[1,8]),Me=Si("#aa9a83",[5,2]),De=Si("#8e8a82",[1,2]),he=Jl("#bcb9b1","#8f8c84",[28,18]);function Te(v,_,P,I,L,W){const J=new Je(new rn(n(_-v),s(I-P)),L);J.rotation.x=-Math.PI/2,J.position.set(n((v+_)/2),W,s((P+I)/2)),h.add(J)}Te(-21.43,23.8,-15,13.5,he,.081),Te(-7.4,ot.x1,5.35,Nn,Jl("#ae9a80","#877560",[18,5]),.084);const Oe=e-.09,We=(v,_,P,I,L=m)=>f(v,_,0,Oe,P,I,L),Pe=Ei.zigzag;We(-21.43,Pe.A.x0,-2.57,-2.45,Me),We(Pe.A.x1,-7.65,-2.57,-2.45,Me),We(-21.43,-16.06,.95,1.07,S),We(-12.74,-7.65,.95,1.07,m),l(-12.74,-7.65,0,1.05,.935,.95,S);const He=.12,tt=(v,_,P,I,L=m)=>We(v,_,P,I,L);tt(Pe.A.x0-He,Pe.A.x0,Pe.B.z1,-2.45),tt(Pe.A.x1,Pe.A.x1+He,Pe.B.z0-He,-2.45),tt(Pe.C.x0-He,Pe.A.x0,Pe.B.z1,Pe.B.z1+He),tt(Pe.C.x1,Pe.A.x1,Pe.B.z0-He,Pe.B.z0),tt(Pe.C.x0-He,Pe.C.x0,Pe.D.z1,Pe.B.z1),tt(Pe.C.x1,Pe.C.x1+He,Pe.D.z0,Pe.B.z0),tt(Pe.D.xEnd-He,Pe.C.x0,Pe.D.z1,Pe.D.z1+He),tt(Pe.D.xEnd-He,Pe.D.xEnd,Pe.D.z0,Pe.D.z1+He);for(const v of Ei.doors){const _=v.id==="p1-S110";p("+z",v.x,2.76,v.z+.075,1.15,.42,tn(1.15,.42,[v.sign||v.label.toUpperCase()]),"Rótulo "+v.label),p("+z",v.x-.95,1.9,v.z+.07,.34,.3,tn(.34,.3,["AFORO",String(v.aforo)],{bg:"#142a78",size:.32}),"Aforo "+v.label),_&&p("+z",v.x-.95,1.55,v.z+.07,.34,.18,tn(.34,.18,["ETI Lab. 110"],{bg:"#4a6fa8",size:.4}),"Placa ETI Laboratorio 110")}{const v=Ei.doors[0].x,_=Ei.doors[0].z;l(v-.76,v+.76,2.38,2.5,_-.07,_+.07,q);for(const P of[v-.76,v,v+.76])l(P-.035,P+.035,0,2.5,_-.07,_+.07,q)}{const _=Pe.D.z1;l(-16.2-.5,-16.2+.5,0,2.2,_-.035,_,a("#8d9195",.55,.2)),p("-z",-16.2+.2,1.55,_-.04,.3,.42,tn(.3,.42,["PROHIBIDO","EL INGRESO"],{bg:"#fff",fg:"#b01820",size:.3}),"Cartel prohibido"),p("-z",-16.2-.2,1.2,_-.04,.34,.28,tn(.34,.28,["AFORO","4"],{bg:"#142a78",size:.32}),"Aforo cuarto técnico")}{const v=Pe.D.xEnd,_=(Pe.D.z0+Pe.D.z1)/2;l(v+.005,v+.05,0,2.15,_-.45,_+.45,q),l(v+.045,v+.06,.1,2.08,_-.38,_+.38,j)}p("-x",Pe.A.x1-.01,1.9,-3.6,.5,.7,tn(.5,.7,["+","CAMILLA"],{bg:"#17824a",size:.3}),"Señal de camilla"),p("+z",-15,2.76,Pe.D.z0+.075,.95,.28,tn(.95,.28,["► SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA"),p("+z",Pe.A.x1-.9,1.72,Pe.B.z0+.01,1.1,.8,Fi(),"Panel de avisos (zigzag)"),l(Pe.A.x0+.1,Pe.A.x0+.19,3,3.09,Pe.B.z1,-2.45,y),l(Pe.C.x0,Pe.A.x0,3,3.09,Pe.B.z1-.19,Pe.B.z1-.1,y),l(Pe.C.x0+.1,Pe.C.x0+.19,3,3.09,Pe.D.z1,Pe.B.z1,y),l(Pe.D.xEnd,Pe.C.x0,3,3.09,Pe.D.z1-.19,Pe.D.z1-.1,y);for(const[v,_]of[[.95,4.4],[5.6,9.8],[11,13.5]])We(-16.06,-15.94,v,_);for(const[v,_]of[[1.07,6.4],[7.8,13.5]])We(-12.86,-12.74,v,_);We(-16.06,-12.74,13.5,13.62),p("-z",-14.4,1.75,13.485,1.5,1,Fi());for(const v of[4.4,9.8,6.4]){const _=v===6.4?-12.8:-16,P=v===6.4?1.4:1.2;l(_-.09,_+.09,2.5,Oe,v,v+P,m);for(const I of[v,v+P])l(_-.1,_+.1,0,2.5,I-.045,I+.045,S)}p("-x",-12.875,2.85,7.1,1.35,.5,tn(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),l(-12.97,-12.89,.02,2.42,7.84,9.1,a("#b9c4c9",.5,.3)),We(-12.86,-7.65,7.8,7.92),We(-7.65,-7.4,4.6,7.92,se);for(const v of Ei.stairs)for(const _ of[v.xMin-.08,v.xMax+.08])f(_-.05,_+.05,0,1.1,v.zTop,v.zBottom,a("#d5d9da",.8));const Re=a("#f6f7f4",.3),oe=Jl("#bcd3d6","#8fadb3",[4,4]);for(const v of Ei.bathrooms){const _=v.id==="WC1",P=(v.z0+v.z1)/2;Te(v.x0,v.x1,v.z0,v.z1,oe,.086),We(v.x0-.12,v.x0,v.z0,v.z1),We(v.x0,-16.06,v.z0-.06,v.z0+.06),We(v.x0,-16.06,v.z1-.06,v.z1+.06);for(const L of[v.z0+.65,v.z1-.65])f(v.x0+.2,v.x0+.85,.1,.52,L-.24,L+.24,Re),l(v.x0+.05,v.x0+.24,.4,.95,L-.26,L+.26,Re);f(v.x0,v.x0+1.6,0,2,P-.05,P+.05,a("#cdd7da",.7));for(const L of[-18.2,-17.1])f(L-.3,L+.3,.78,.92,v.z0+.06,v.z0+.5,Re),p("+z",L,1.65,v.z0+.075,.62,.7,a("#9fc0cc",.12,.7));const I=_?5:10.4;p("+x",-15.925,2.76,I,1.3,.42,tn(1.3,.42,[_?"♂  HOMBRES":"♀  MUJERES"],{bg:_?"#1251a8":"#9b2c63"}),"SS. HH. "+(_?"Hombres":"Mujeres")),p("+x",-15.925,1.6,I-.92,.34,.5,tn(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[v,_,P]of[[-9.25,-1.7,"◄ LAB. 110 · SALÓN 210"],[-14.4,.2,"ESCALERAS · SS. HH. ►"]])p("-x",v,2.98,_,1.75,.34,tn(1.75,.34,[P]),P);l(-20.55,-20.3,2.78,Oe,-2.45,.95,S),p("-x",-20.57,3.22,-.75,2.6,.72,tn(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),f(-19.4,-18.55,0,1.02,-2.45,-2.08,S),l(-19.42,-18.53,.5,.56,-2.1,-2.05,E);for(const v of[-17.5,-11.4])l(v-.52,v+.52,.02,2.42,-2.45,-2.4,q),l(v-.45,v+.45,.1,2.34,-2.4,-2.385,a("#b7c3c5",.6)),l(v+.26,v+.34,1.1,1.16,-2.385,-2.34,B);l(-16.72,-16.52,.55,1.18,-2.45,-2.28,y),f(-17.05,-16.55,0,Oe,.62,.95,Me),p("-z",-18.15,1.72,.935,1.35,1.15,Fi()),p("-z",-20,1.65,.935,.72,1,tn(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),p("-z",-10.1,1.72,.92,1.7,1.1,Fi());for(const v of[-2.2,.65]){l(-21.2,-7.6,3.36,3.45,v,v+.09,y);for(let _=-20;_<-8;_+=2.4)l(_,_+.07,3.36,Oe,v-.02,v+.11,y)}l(-21,-7.7,3.5,3.56,.2,.32,B);for(const v of[-19,-16.9,-14.4,-11.8,-9.4])l(v-.12,v+.12,3.59,3.63,-1.35,-.15,g);for(const v of[3,10])l(-15,-13.8,3.59,3.63,v-.1,v+.1,g);for(const[v,_]of[[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])l(v-.3,v+.3,3.59,3.63,_-.1,_+.1,g);const ce=ot.x0-.25;l(ce,ot.x0,0,u-.05,ot.z0,-2.45,se),l(ce,ot.x0,0,u-.05,.95,ot.z1,se),l(ce,ot.x0,3.12,u-.05,-2.45,.95,se),c(0,ce,ot.x0,ot.z0,-2.45),c(0,ce,ot.x0,.95,ot.z1),f(ce,ot.x0,0,Oe,ot.z1,4.6,se),f(ce,ot.x0,0,Oe,7.92,Nn,se),f(ce,ot.x0,0,Oe,-Nn,ot.z0,se),f(ot.x0,-6.55,0,u-.7,1.35,3.85,me);for(const v of[6.4,19.4])p("+x",-6.53,v,2.6,.62,.46,tn(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");p("+x",ot.x0+.02,3.36,-.75,1.25,.36,tn(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const Le=(v,_,P,I,L,W)=>{f(v-.06,v,.12,I+.12,_-P/2,_+P/2,N),p("+x",v+.006,I/2+.12,_,P,I,L,W),c(0,v-.25,v+.06,_-P/2,_+P/2),l(v-.28,v+.14,.08,.13,_-P/2,_+P/2,B)};Le(-6.15,4.35,.86,2.15,Zl(.86,2.15,!1),"Roll-up ETI SENATI"),Le(-6.15,3.18,.9,2.2,yh(.9,2.2),"Roll-up Dale play 1"),Le(-6.15,2.16,.9,2.2,yh(.9,2.2),"Roll-up Dale play 2"),p("+x",ot.x0+.02,1.72,5.75,1.3,1.05,Fi()),l(ot.x0,ot.x0+.015,1.1,2.35,1.02,1.34,g),p("+x",ot.x0+.02,2.65,1.16,.3,.34,tn(.3,.34,["S"],{bg:"#17824a",size:.75}));const ve=ot.x1,we=ot.x1+.28,et=-.45,bt=.85;l(ve,we,0,u-.05,ot.z0,et,se),l(ve,we,0,u-.05,bt,ot.z1,se),l(ve,we,2.55,u-.05,et,bt,se),c(0,ve,we,ot.z0,et),c(0,ve,we,bt,ot.z1);for(const v of[et,bt])l(ve-.035,ve+.1,0,2.55,v-.05,v+.05,q);for(const v of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])l(ve-.07,ve,v-.62,v+.62,-.31,.71,q),l(ve-.085,ve-.07,v-.52,v+.52,-.21,.61,te),l(ve-.095,ve-.085,v-.52,v-.46,-.21,.61,B),l(ve-.1,ve-.09,v+.2,v+.46,.2,.52,g),l(ve-.05,ve,v+.9,v+1.04,-.36,.76,q);p("-x",ve-.09,11.25,-2.4,2.65,13.6,Sh("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),p("-x",ve-.09,10.85,2.8,2.65,13.4,Sh("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),l(ve-.26,ve-.12,3.25,3.38,-Nn+.2,Nn-.2,y);for(let v=-9;v<10;v+=1.65)l(ve-.2,ve,3.2,3.43,v,v+.08,y);const K=tn(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});f(ve-.68,ve-.02,0,2.05,-3.55,-2.55,a("#b8161d",.5)),p("-x",ve-.69,1.08,-3.05,.88,1.82,K,"Máquina Coca-Cola"),f(ve-.68,ve-.02,0,2.05,-2.45,-1.4,N),p("-x",ve-.69,1.12,-1.93,.92,1.7,tn(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),p("-x",ve-.015,1.7,-4.05,.85,1.05,Fi()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((v,_)=>{const P=1.14+_*.37;f(ve-.52,ve-.14,.08,.88,P,P+.31,a(v,.65)),l(ve-.54,ve-.13,.88,.95,P-.01,P+.32,A),p("-x",ve-.528,.52,P+.155,.19,.2,tn(.19,.2,["♻"],{bg:v,fg:_?"#fff":"#26603c",size:.9}))}),p("-x",ve-.02,1.2,1.87,1.55,.24,tn(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),f(ve-.55,ve-.1,0,1.45,2.68,3.14,a("#16806d",.6)),p("-x",ve-.56,1.16,2.91,.4,.45,tn(.4,.45,["♻"],{bg:"#5aa646",size:.8})),f(ve-.35,ve-.24,.08,2.05,3.22,3.86,N),p("-x",ve-.36,1.06,3.54,.64,1.96,Zl(.64,1.96,!0),"Roll-up negro ETI"),p("-x",ve-.02,1.68,4.22,.68,1.55,Fi());function Ue(v){const _=v*Nn,P=v>0?"-z":"+z";f(ot.x0,ot.x1,0,Oe,Math.min(_,_+v*.14),Math.max(_,_+v*.14),m);const I=_-v*.025,L=(W,J,Z,ge,Ae,ke=.05)=>l(W,J,Z,ge,Math.min(I,I-v*ke),Math.max(I,I-v*ke),Ae);for(let W=ot.x0+.15,J=0;W<ot.x1-1.5;W+=1.55,J++)J%5===3?L(W+.12,W+1.43,0,2.38,te,.02):(L(W+.06,W+1.49,.08,.98,a("#dfe3dd",.85),.02),L(W+.06,W+1.49,1.05,2.34,R,.025),L(W+.75,W+.79,1.02,2.36,q,.05)),L(W-.045,W+.045,0,2.45,S,.07),L(W,W+1.55,1,1.06,q,.055);L(ot.x0,ot.x1,2.42,2.72,S,.11),L(ot.x0,ot.x1,2.72,Oe,x,.03);for(const W of[-5.2,1.1,7.4])p(P,W,1.72,_-v*.12,1.05,.72,Fi());for(const W of[-2.6,4.9]){const J=v*(Nn-.58);for(let Z=0;Z<4;Z++){const ge=W+Z*.55;l(ge,ge+.49,.43,.5,J-.24,J+.24,N),l(ge,ge+.49,.54,.98,J+v*.22-.035,J+v*.22+.035,N)}for(const Z of[W+.1,W+2.06])l(Z,Z+.07,.08,.43,J-.2,J+.2,B);l(W,W+2.14,.34,.4,J-.04,J+.04,B),c(0,W,W+2.14,J-.28,J+.28)}for(const W of[-3.5,8.1]){const J=v*(Nn-.4);f(W-.17,W+.17,0,.9,J-.17,J+.17,a("#5d3f2c",.7)),l(W-.15,W+.15,.92,1.34,J-.15,J+.15,new jt({color:7127272,transparent:!0,opacity:.7}))}for(const W of[-6.9,2.9])l(W,W+.2,.85,1.45,Math.min(I,I-v*.2),Math.max(I,I-v*.2),y);p(P,0,2.92,_-v*.16,.95,.28,tn(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}Ue(1),Ue(-1);for(const[v,_]of[[ot.z1,Nn],[-Nn,ot.z0]])f(ve,we,0,Oe,v,_,se);f(-5.6,8.2,0,.43,4.82,5.34,E),l(-5.62,8.22,.43,.5,4.76,5.4,a("#1c2d52",.65)),l(-5.6,8.2,.1,.19,4.74,4.82,S);for(const[v,_]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])f(v-.06,v+.06,0,1.02,_-.06,_+.06,N);l(-5.9,-4.6,.91,.96,6.485,6.515,N),l(-4.615,-4.585,.91,.96,6.5,7.7,N),f(-6.75,-6.45,.1,1.7,6.3,6.9,B);for(let v=0;v<4;v++)l(-6.45,-6.43,.35+v*.34,.62+v*.34,6.35,6.85,S);const ye=ot.x0,Ee=ot.x1,be=(ye+Ee)/2,Ce=(v,_,P,I,L=0,W=.12,J=ye,Z=Ee)=>{const ge=v*ot.z1,Ae=ge-v*L,ke=ge+v*W;l(J,Z,_,P,Math.min(Ae,ke),Math.max(Ae,ke),I)},Be=[ye+.2,be,Ee-.2];function je(v,_,P,I,L,W){Ce(v,_,P,W,.02,.03);const J=(Ee-ye)/I;for(let Z=0;Z<=I;Z++){const ge=Math.min(Ee-.08,ye+Z*J);Ce(v,_,P,L,.09,0,ge,ge+.08)}for(const Z of[_,P-.07])Ce(v,Z,Z+.07,L,.1,0)}function _t(v,_){Ce(v,_+.98,_+1.05,B,.07,0),Ce(v,_+.55,_+.59,B,.06,-.01);for(let P=ye+.1;P<Ee;P+=1.15)Ce(v,_,_+1,B,.06,-.01,P,P+.045)}Ce(1,3.12,3.92,x,.1),Ce(1,2.94,3.05,y,.3,-.18);for(let v=ye+.9;v<Ee;v+=2.5){Ce(1,2.98,3.2,y,.3,0,v,v+.07);const _=new Je(new Gn(.15,12,8),g);_.position.set(n(v+.7),3.5,s(ot.z1-.2)),h.add(_)}je(1,3.95,4.28,14,q,j),Ce(1,4.3,5.12,S,.34),_t(1,5.12),Ce(1,6.5,6.57,y,.05,0);for(let v=ye+1.2;v<Ee;v+=2.8){const _=new Je(new Gn(.14,10,8),a("#f3f4f2",.4));_.position.set(n(v),6.75,s(ot.z1-.1)),h.add(_)}Ce(1,6.9,7.62,S,.16),Ce(1,7.62,8.02,x,.12),je(1,8.05,9.25,12,q,j),Ce(1,9.3,10.05,de,.2),Ce(1,10.7,11.55,de,.28),je(1,12.15,13.55,16,F,R);for(let v=ye+.8;v<Ee;v+=2.35)Ce(1,12.55,13.15,x,.04,-.01,v,v+.48);Ce(1,13.6,14.4,de,.22),Ce(1,14.9,15.75,de,.34),_t(1,15.75),Ce(1,18.55,19.5,de,.26),_t(1,19.5),Ce(1,22,22.65,de,.2);for(let v=ye+2;v<Ee;v+=3.6)Ce(1,18.3,18.38,g,0,.2,v,v+1.3);Ce(-1,3.15,3.98,x,.14);for(const v of[be-2.5,be+2.5])Ce(-1,3.4,3.68,g,.2,-.13,v,v+.34);Ce(-1,3.98,4.62,S,.3),Ce(-1,4.62,6.82,x,.2),Ce(-1,6.82,6.96,A,.34);for(let v=0;v<6;v++){const _=(Ee-ye)/6,P=ye+v*_+.26,I=P+_-.52;Ce(-1,5.1,6.28,j,.225,-.2,P,I);for(const L of[P,(P+I)/2,I])Ce(-1,5.06,6.32,q,.25,-.2,L-.035,L+.035)}for(const v of[8.2,12,15.8,19.55])Ce(-1,v-.85,v+.12,de,.22),Ce(-1,v+.75,v+.98,de,.12),v===12||v===19.55?_t(-1,v+.12):je(-1,v+1.55,v+2.55,12,q,j);Ce(-1,22.1,22.7,de,.2);for(const v of[-1,1])for(const _ of Be)Ce(v,7.95,u-.1,de,.42,-.02,_-.19,_+.19);for(const v of Be)Ce(1,5.12,7.95,S,.14,0,v-.17,v+.17);l(ye,-3.1,2.62,3.14,ot.z0-1.7,ot.z0+.75,S),l(ye,-3.12,3.14,4.92,ot.z0+.68,ot.z0+.72,R),l(-3.14,-3.12,3.14,4.92,ot.z0-.2,ot.z0+.72,R);for(let v=ye+.1;v<=-3.1;v+=.7)l(v,v+.05,3.14,4.92,ot.z0+.7,ot.z0+.76,q);for(const v of[3.14,4.1,4.9])l(ye,-3.09,v,v+.06,ot.z0+.7,ot.z0+.76,q);l(ye,-3.05,4.96,5.08,ot.z0-.2,ot.z0+.82,x);for(const v of[-.9,6.1])f(v-.16,v+.16,0,Oe,ot.z0-.2,ot.z0+.14,S),v>0&&f(v-.58,v-.16,0,Oe,ot.z0-.2,ot.z0+.14,De);for(const v of[-1,1]){for(let _=ye+1.4;_<Ee;_+=2.3)l(_,_+.16,3.42,Oe,Math.min(v*4.75,v*Nn),Math.max(v*4.75,v*Nn),De);for(const _ of[6.4,8.3])l(ye,Ee,3.5,Oe,v*_-.08,v*_+.08,De);for(let _=ye+2.2;_<Ee-1;_+=4.6)for(const P of[5.7,9.1])l(_,_+1.35,3.37,3.42,v*P-.07,v*P+.07,g)}const St=new pn({color:15332340,side:kt,toneMapped:!1});l(ye,Ee,u-.12,u-.09,-2.15,2.15,St);for(let v=ye;v<=Ee;v+=2.325)l(v-.045,v+.045,u-.2,u-.12,-2.15,2.15,S);for(const v of[-2.15,0,2.15])l(ye,Ee,u-.2,u-.12,v-.05,v+.05,B);for(const v of[-1,1]){l(ye,Ee,u-.35,u-.08,Math.min(v*2.2,v*4.6),Math.max(v*2.2,v*4.6),de);for(let _=ye+1;_<Ee;_+=2.1)l(_,_+.18,u-.58,u-.35,Math.min(v*2.2,v*4.6),Math.max(v*2.2,v*4.6),de)}for(let v=1;v<t;v++){for(const _ of[ot.z0,ot.z1])c(v,ce,we,_-.14,_+.14);c(v,ce,ot.x0,ot.z0,ot.z1),c(v,ot.x1,we,ot.z0,ot.z1)}h.userData.visualRevision="ATRIO-R3";const G=Si("#796253",[4,8]),C=Si("#6b5d50",[8,2]),ue=Si("#8d999a",[2,9]);G.roughness=.91,C.roughness=.88,ue.roughness=.86;for(const v of[G,C,ue])v.bumpMap=v.map,v.bumpScale=.025,v.userData.senatiAuthored=!0;const H=a("#0B3B8C",.46),fe=a("#d5d1c9",.75),ie=Si("#79746c",[6,2]);ie.bumpMap=ie.map,ie.bumpScale=.018;const Ne=new Xn({color:"#b8c7c8",roughness:.16,metalness:.04,transparent:!0,opacity:.55,depthWrite:!1,side:kt,clearcoat:.45,ior:1.5,envMapIntensity:1.15}),b=si(512,512,(v,_,P)=>{v.fillStyle="#b9b2a6",v.fillRect(0,0,_,P);let I=923;const L=()=>(I=Math.imul(I,1664525)+1013904223>>>0)/4294967296;for(let W=0;W<220;W++){const J=L()*_,Z=L()*P;v.strokeStyle=W%3?"#827b7045":"#f5efe366",v.lineWidth=.7+L()*2,v.beginPath(),v.moveTo(J,Z),v.lineTo(J+L()*10-5,Z+40+L()*120),v.stroke()}tu(v,_,P,3500,["#b1a99d35","#eae5da32","#71695b18"],2),v.strokeStyle="#827a70",v.lineWidth=2.2,v.strokeRect(0,0,_,P),v.beginPath(),v.moveTo(_/2,0),v.lineTo(_/2,P),v.stroke(),v.strokeStyle="#e0d9cb",v.lineWidth=1,v.strokeRect(2,2,_-4,P-4)},{lit:!1,repeat:[(ot.x1-ot.x0)/1.2,(ot.z1-ot.z0)/1.2]});b.roughness=.42,b.metalness=.02,b.envMapIntensity=.95,b.bumpMap=b.map,b.bumpScale=.012,b.userData.senatiAuthored=!0;const z=new Je(new rn(n(ot.x1-ot.x0),s(ot.z1-ot.z0)),b);z.name="Atrio · porcelanato pulido de referencia",z.rotation.x=-Math.PI/2,z.position.set(n((ot.x0+ot.x1)/2),.093,0),z.receiveShadow=!0,h.add(z);for(const v of h.children){if(!v.isMesh||v===z)continue;const _=v.position;v.geometry.parameters;const P=_.x/n(1),I=_.z/s(1);P<ot.x0-.4||P>ot.x1+.4||Math.abs(I)>Nn+.25||(v.material===se&&_.y>3.15?v.material=G:v.material===de&&_.y>7.5?v.material=C:v.material===me&&_.y>3?v.material=ue:v.material===S&&_.y>3.8?v.material=H:v.material===x&&_.y>3.8?v.material=fe:v.material===R&&_.y>3.1?v.material=Ne:v.material===De&&_.y>3.35&&_.y<e&&(v.material=ie),[G,C,ue,ie,H,fe].includes(v.material)&&(v.receiveShadow=!0,v.castShadow=v.material!==fe))}for(const[v,_,P,I,L]of[[ot.x0+3,u-4,0,220,22],[ot.x1-3,u-4,0,190,22],[ot.x0+2.7,3.15,0,55,9],[ot.x1-2.7,3.15,0,55,9]]){const W=new ol(16771795,I,L,2);W.position.set(n(v),_,s(P)),W.castShadow=!1,h.add(W)}const X=si(64,64,(v,_,P)=>{const I=v.createLinearGradient(0,0,0,P);I&&(I.addColorStop(0,"#30251f40"),I.addColorStop(1,"#30251f00"),v.fillStyle=I,v.fillRect(0,0,_,P))});X.transparent=!0,X.depthWrite=!1,X.side=kt;for(const v of[-1,1]){const _=new Je(new rn(n(ot.x1-ot.x0),s(.8)),X);_.rotation.x=-Math.PI/2,_.rotation.z=v===1?0:Math.PI,_.position.set(n((ot.x0+ot.x1)/2),.096,s(v*(ot.z1-.4))),h.add(_)}for(const v of h.children)v.isMesh&&v.material===St&&(v.material=new pn({color:16050648,side:kt,toneMapped:!1}));const D=[];function T(v,_,P,I,L={}){return v.userData.hallAction={kind:_,title:P,body:I,...L},D.push(v),v}function V(v){return si(512,1024,(_,P,I)=>{_.fillStyle=v?"#ae2026":"#15191d",_.fillRect(0,0,P,I),_.fillStyle="#edf2f5",_.fillRect(24,24,464,118),_.fillStyle=v?"#b21f26":"#1a2838",_.textAlign="center",_.font="900 52px Arial",_.fillText(v?"BEBIDAS":"SNACKS",256,100),_.fillStyle="#111c25",_.fillRect(32,158,350,620);const L=["#da3838","#3e92cf","#f2bb45","#6aae55","#e4e2d1","#a65aaa"];for(let W=0;W<4;W++){for(let J=0;J<3;J++){const Z=46+J*110,ge=180+W*148;_.fillStyle=L[(W*3+J)%6],_.fillRect(Z,ge,76,98),_.fillStyle="#ffffffbd",_.fillRect(Z+10,ge+32,56,24),_.fillStyle="#111a22",_.font="bold 18px Arial",_.fillText(String(W*3+J+1),Z+38,ge+88)}_.fillStyle="#89949a",_.fillRect(37,292+W*148,337,6)}_.fillStyle="#8496a22b",_.fillRect(32,158,350,620),_.fillStyle="#242c32",_.fillRect(395,198,91,230),_.fillStyle="#63d7a6",_.fillRect(407,215,67,48),_.fillStyle="#f0f3f4";for(let W=0;W<9;W++)_.fillRect(408+W%3*23,290+Math.floor(W/3)*24,16,16);_.fillStyle="#090e12",_.fillRect(88,831,335,115),_.fillStyle="#8a9499",_.fillRect(96,831,318,13),_.fillStyle="#eef2f3",_.font="bold 26px Arial",_.fillText("RECOGE AQUÍ",256,991)})}for(const v of h.children.slice())if(v.isMesh)if(v.name==="Máquina Coca-Cola"||v.name==="Máquina de snacks"){const _=v.name==="Máquina Coca-Cola",P=V(_);v.material=new jt({map:P.map,emissiveMap:P.map,emissive:16777215,emissiveIntensity:.65,roughness:.34,metalness:.1,side:kt}),v.name=_?"Máquina Coca-Cola":"Máquina de snacks";const I=new Je(_?new Qt(.055,.055,.18,10):new Yn(.12,.16,.045),a(_?"#247bbc":"#e3ad34",.53));I.visible=!1,I.position.copy(v.position),I.position.x-=.12,I.position.y=.4,h.add(I);let L=0;T(v,"vending",_?"Comprar bebida":"Comprar snack","Elige un producto con créditos virtuales.",{machine:_?"drink":"snack",use:()=>{const W=++L;I.visible=!0;const J=performance.now();function Z(ge){if(W!==L)return;const Ae=Math.min(1,(ge-J)/420);I.position.y=.68-.35*Ae,I.rotation.z=Ae*.85,Ae<1?requestAnimationFrame(Z):setTimeout(()=>{W===L&&(I.visible=!1)},1200)}requestAnimationFrame(Z)}})}else v.name==="Roll-up ETI SENATI"?T(v,"brochure","Tomar folleto ETI","Recoge o devuelve un folleto de orientación académica."):(v.name==="Roll-up Dale play 1"||v.name==="Roll-up Dale play 2")&&T(v,"activity","Reto tecnológico","Completa una pregunta sobre redes o programación.",{activity:v.name.endsWith("1")?"network":"code"});const O=si(256,512,(v,_,P)=>{v.clearRect(0,0,_,P),v.fillStyle="#285c39",v.fillRect(83,40,90,78),v.fillStyle="#548e49",v.fillRect(44,115,168,168),v.fillRect(18,131,42,167),v.fillRect(196,131,42,167),v.fillStyle="#273b3c",v.fillRect(73,280,46,165),v.fillRect(137,280,46,165),v.fillStyle="#b12329",v.fillRect(26,460,204,38)});O.transparent=!0,O.alphaTest=.4,O.depthWrite=!0;for(const v of[.85,1.46]){const _=p("+x",-6.1,1.03,v,.58,2.06,O,"Figura promocional del atrio");T(_,"activity","Reto de orientación","Pon a prueba lo que sabes del campus.",{activity:"orientation"})}const ee=p("+x",-6.41,1.35,6.6,.31,.4,Zl(.31,.4,!1),"Folleto ETI manipulable");return T(ee,"brochure","Recoger folleto del exhibidor","Puedes recogerlo y devolverlo.",{use:v=>{ee.visible=!v}}),h.userData.hallActions=D,h}function Ax(i,e){const{sx:t,sz:n,root:s,M:r,surface:o,box:a,rail:h,stairs:u,ramp:l,tree:c,planter:f,bench:d,collisions:p}=e,g=he=>he/t,x=he=>he/n,m=i.frontX+3.6*t,S=i.baseX,E=i.z0-1*n,y=i.z1+1*n,B=(he,Te,Oe,We,Pe,He=0,tt="brick")=>o(he,g((Te+Oe)/2),x((We+Pe)/2),g(Oe-Te),x(Pe-We),He,tt);B("Atrio posterior elevado V20",S,m,E,y);const N=3.4*n,q=3.6*n,F=3.6;u("Escalera posterior hacia estacionamiento",g(m+F/2),x(N),q,F,-1.15,0,Math.PI/2);const A=1.85,R=.38,j=m+A/2+.18,te=j+A+R,se=Math.min(y-2.1,20*n),de=se-8,me=(se+de)/2;l("Rampa posterior superior",g(j),x(me),A,se-de,-.575,0,Math.PI),l("Rampa posterior inferior",g(te),x(me),A,se-de,-1.15,-.575,0),B("Descanso intermedio de rampas",j-A/2-.06,te+A/2+.06,de-1.85,de,-.575),B("Descanso superior de rampa",m,j+A/2+.06,se,se+1.85),B("Descanso inferior hacia estacionamiento",te-A/2-.08,te+A/2+.08,se,se+1.85,-1.15);const Me=[[E,N-q/2-.12],[N+q/2+.12,se-.08],[se+1.93,y]];for(const[he,Te]of Me)Te-he<.25||(a(s,.24,.62,Te-he,m-.12,.31,(he+Te)/2,r.blue,!0),a(s,.28,.06,Te-he,m-.12,.65,(he+Te)/2,r.white),h(s,[m-.12,.68,he],[m-.12,.68,Te]),a(s,.04,.045,Te-he,m-.12,1.18,(he+Te)/2,r.steel));function De(he,Te,Oe){const We=i.frontX+.2,Pe=m-1.2*t,He=Te*i.leftBlockZ/9.5,tt=Oe*i.leftBlockZ/9.5,Re=.12;B(he,We+Re,Pe-Re,He+Re,tt-Re,.025,"grass");for(const[oe,ce,Le,ve]of[[We,We+Re,He,tt],[Pe-Re,Pe,He,tt],[We+Re,Pe-Re,He,He+Re],[We+Re,Pe-Re,tt-Re,tt]]){const we=a(s,ce-oe,.1,ve-Le,(oe+ce)/2,.05,(Le+ve)/2,r.white,!0);we.name="Bordillo blanco · "+he;const et=a(s,ce-oe,.025,ve-Le,(oe+ce)/2,.0125,(Le+ve)/2,r.blue,!0);et.name="Zócalo azul · "+he}}De("Césped superior frente al bloque blanco",7.1,11.9),De("Césped superior al costado del portal",-1.65,.75);for(const he of[E+2.05,y-2.05]){const Te=m-1.25*t;f(g(Te),x(he),1.45,2.4,0),he>0&&c(g(Te),x(he),.02,!0,!1,3);const Oe=he>0?he-3.1:he+3.1;Math.abs(Oe-N)>q/2+1.8&&d(g(m-1.45),x(Oe),Math.PI/2)}return{edge:m,center:N,rHigh:se,rLow:de,uX:j,lX:te}}const Os=(i,e,t)=>Math.max(e,Math.min(t,i));function Rx({halfX:i=15,halfZ:e=7,goalHalf:t=1.65,duration:n=180}={}){const s={active:!1,team:0,score:[0,0],remaining:n,ball:{x:0,y:.13,z:0,vx:0,vy:0,vz:0},shots:0,passes:0,goals:0,finished:!1,cooldown:0,request:0};function r(){Object.assign(s.ball,{x:0,y:.13,z:0,vx:0,vy:0,vz:0}),s.cooldown=.75}function o(u=0){Object.assign(s,{active:!0,team:u===1?1:0,score:[0,0],remaining:n,shots:0,passes:0,goals:0,finished:!1,request:0}),r()}function a(u,l,c,f=.5,d=!1){const p=s.ball,g=Math.hypot(l,c);if(!s.active||s.finished||s.cooldown>0||!g||Math.hypot(u.x-p.x,u.z-p.z)>1.55||p.y>.65)return!1;const x=d?7:7+Os(f,0,1)*12;return p.vx=l/g*x,p.vz=c/g*x,p.vy=d?.35:1.5+f*1.1,s.cooldown=.28,u.human&&(d?s.passes++:s.shots++),!0}function h(u,l){if(!s.active||s.finished)return null;if(u=Os(u,0,.035),s.remaining=Math.max(0,s.remaining-u),s.cooldown=Math.max(0,s.cooldown-u),s.request=Math.max(0,s.request-u),!s.remaining)return s.finished=!0,"finish";const c=s.ball;if(l&&s.cooldown===0&&c.y<.35&&Math.hypot(c.vx,c.vz)<3.8&&Math.hypot(l.x-c.x,l.z-c.z)<.9){const d=Os(l.x+l.dx*.65,-i+.15,i-.15),p=Os(l.z+l.dz*.65,-e+.15,e-.15);c.vx+=(d-c.x)*u*35,c.vz+=(p-c.z)*u*35}c.vy-=9.81*u,c.y+=c.vy*u,c.y<.13&&(c.y=.13,c.vy=Math.abs(c.vy)>.7?-c.vy*.36:0),c.x+=c.vx*u,c.z+=c.vz*u;const f=Math.exp(-(c.y<.15?1.75:.22)*u);if(c.vx*=f,c.vz*=f,Math.abs(c.x)>=i&&Math.abs(c.z)<t&&c.y<1.65){const d=c.x>0?0:1;return s.score[d]++,d===s.team&&s.goals++,r(),"goal"}return Math.abs(c.x)>i&&(c.x=Math.sign(c.x)*i,c.vx*=-.62),Math.abs(c.z)>e&&(c.z=Math.sign(c.z)*e,c.vz*=-.62),null}return{state:s,start:o,kick:a,step:h,reset:r}}function Cx(i,e,t,{halfX:n,halfZ:s,goalHalf:r,ground:o}){const a=Rx({halfX:n,halfZ:s,goalHalf:r}),h=a.state,u=Re=>new i.MeshStandardMaterial({color:Re,roughness:.88}),l=u("#eeede5"),c=u("#242d34"),f=u("#b88f70"),d=[u("#2355a1"),u("#dddcd2")],p=new i.Mesh(new i.SphereGeometry(.13,16,12),l);p.name="Balón físico R22",p.castShadow=!0,e.add(p);const g=new i.InstancedMesh(new i.IcosahedronGeometry(.033,0),c,12),x=new i.Object3D;for(let Re=0;Re<12;Re++){const oe=1-2*(Re+.5)/12,ce=Re*2.399963,Le=Math.sqrt(1-oe*oe);x.position.set(Math.cos(ce)*Le*.12,oe*.12,Math.sin(ce)*Le*.12),x.updateMatrix(),g.setMatrixAt(Re,x.matrix)}g.instanceMatrix.needsUpdate=!0,p.add(g);const m=[],S=new i.BoxGeometry(1,1,1),E=new i.SphereGeometry(.15,10,8);function y(Re,oe,ce,Le,ve,we,et,bt,K){const Ue=new i.Mesh(oe,ce);Ue.position.set(Le,ve,we),Ue.scale.set(et,bt,K),Ue.castShadow=!0,Re.add(Ue)}for(let Re=0;Re<4;Re++){const oe=Re<2?0:1,ce=new i.Group;ce.name="Futbolista NPC "+(Re+1),ce.userData.photoReference="CAFETERIA-R13",e.add(ce),y(ce,S,d[oe],0,1.05,0,.35,.53,.23),y(ce,E,f,0,1.48,0,1,1,1);const Le=[];for(const ve of[-1,1]){const we=new i.Group;we.position.set(ve*.1,.79,0),we.userData.photoReference="CAFETERIA-R13",ce.add(we),y(we,S,c,0,-.35,0,.16,.7,.16),Le.push(we),y(ce,S,f,ve*.24,1.02,0,.12,.42,.13)}m.push({g:ce,legs:Le,team:oe,x:(oe===0?-1:1)*n*.48,z:(Re%2?1:-1)*s*.55})}let B,N=null,q=0,F=!1,A=0,R=null,j="",te=!1,se,de,me=!0;function Me(Re){try{de??(de=new(window.AudioContext||window.webkitAudioContext)),de.resume().catch(()=>{});const oe=de.createOscillator(),ce=de.createGain(),Le=de.currentTime;oe.type=Re==="kick"?"triangle":"sine",oe.frequency.setValueAtTime(Re==="kick"?120:Re==="goal"?620:880,Le),oe.frequency.exponentialRampToValueAtTime(Re==="kick"?55:430,Le+.18),ce.gain.setValueAtTime(.04,Le),ce.gain.exponentialRampToValueAtTime(.001,Le+.2),oe.connect(ce),ce.connect(de.destination),oe.start(Le),oe.stop(Le+.21)}catch{}}const De=Re=>({x:Re.x-t.x,z:Re.z-t.z,dx:-Math.sin(Re.yaw||0),dz:-Math.cos(Re.yaw||0),human:!0}),he=Re=>!!Re&&Math.abs(Re.x-t.x)<n+.65&&Math.abs(Re.z-t.z)<s+.65&&Re.floor===0;function Te(){if(!B)return;B.hidden=!h.active;const Re=Math.ceil(h.remaining);B.textContent="FÚTBOL LOCAL · "+(h.team===0?"AZUL":"BLANCO")+"   "+h.score[0]+" – "+h.score[1]+"   "+Math.floor(Re/60)+":"+String(Re%60).padStart(2,"0")+(me?`
`+(h.finished?"Partido terminado · E para salir":"Clic izq. disparar · clic der. cargar · Q pase · R pedir pase · Tab datos · E salir")+`
Tiros `+h.shots+" · Pases "+h.passes+" · Goles de equipo "+h.goals+(F?" · Potencia "+Math.round(Math.min(1,(performance.now()-A)/1e3)*100)+"%":"")+(j?`
`+j:""):"")}function Oe(Re,oe){a.start(Re),N=null,q=0,j="Partido contra NPC",se=oe,te=!1,F=!1,B||(B=document.createElement("div"),B.setAttribute("role","status"),B.style.cssText="position:fixed;top:100px;left:50%;transform:translateX(-50%);max-width:80vw;white-space:pre-line;text-align:center;background:#10243bed;color:#fff;border:1px solid #426795;border-radius:10px;padding:9px 15px;font:600 12px/1.55 system-ui;pointer-events:none;z-index:9997",document.body.append(B)),Me("whistle"),Te()}function We(){h.active=!1,F=!1,R=null,N=null,Te()}function Pe(Re,oe=!0){if(!h.active||!R)return!1;const ce=Re.toLowerCase();if(!["q","r","tab","e"].includes(ce))return!1;if(!oe)return!0;if(ce==="e")return We(),!0;if(ce==="tab")return me=!me,Te(),!0;if(h.finished)return!0;const Le=De(R);if(ce==="q"){const ve=m.filter(we=>we.team===h.team).sort((we,et)=>Math.hypot(we.x-Le.x,we.z-Le.z)-Math.hypot(et.x-Le.x,et.z-Le.z))[0];a.kick(Le,ve.x-Le.x,ve.z-Le.z,.35,!0)&&Me("kick")}return ce==="r"&&(h.request=2,j="Pase solicitado"),!0}function He(Re,oe){if(!h.active||!R)return!1;if(Re===2)return oe?(F=!0,A=performance.now()):F=!1,!0;if(Re===0&&oe){const ce=De(R),Le=F?Math.min(1,(performance.now()-A)/1e3):.48;return a.kick(ce,ce.dx,ce.dz,Le)&&(Me("kick"),j="Disparo"),F=!1,!0}return!1}function tt(Re,oe){if(h.active&&!he(oe)&&We(),!h.active){p.position.set(t.x,o+.13,t.z);for(const ve of m)ve.g.position.set(t.x+ve.x,o,t.z+ve.z);return}R=oe;const ce=N===null?0:Math.min(.1,Math.max(0,(Re-N)/1e3));N=Re,q+=ce;const Le=De(oe);for(;q>=1/60;){q-=1/60;const ve=a.step(1/60,Le);ve==="goal"&&(j="¡Gol!",Me("goal")),ve==="finish"&&(j="Partido finalizado",Me("whistle"),te||(te=!0,se==null||se(h.score[h.team]>h.score[1-h.team]?3:1)));for(const we of m){if(h.finished)continue;const et=h.ball,bt=Math.hypot(we.x-et.x,we.z-et.z);let K=et.x+(we.team===0?-.4:.4),Ue=et.z+(we.z>0?.4:-.4);bt>n*.7&&(K=et.x*.4+(we.team===0?-n*.3:n*.3),Ue=we.z>0?s*.45:-s*.45);const ye=K-we.x,Ee=Ue-we.z,be=Math.hypot(ye,Ee)||1,Ce=we.team===h.team?1.85:2,Be=Math.hypot(we.x-Le.x,we.z-Le.z);Be>.6&&(we.x=Os(we.x+ye/be*Ce/60,-n+.4,n-.4),we.z=Os(we.z+Ee/be*Ce/60,-s+.4,s-.4)),we.g.rotation.y=Math.atan2(ye,Ee),bt<.85&&Math.hypot(et.vx,et.vz)<2.2&&Be>1&&(we.team===h.team&&h.request>0?(a.kick(we,Le.x-we.x,Le.z-we.z,.3,!0),h.request=0):(we.team!==h.team||Be>2)&&a.kick(we,(we.team===0?n:-n)-we.x,-we.z,.65))}}p.position.set(t.x+h.ball.x,o+h.ball.y,t.z+h.ball.z),p.rotation.x+=h.ball.vz*ce/.13,p.rotation.z-=h.ball.vx*ce/.13;for(const ve of m)ve.g.position.set(t.x+ve.x,o,t.z+ve.z),ve.legs[0].rotation.x=h.finished?0:.35*Math.sin(Re*.009),ve.legs[1].rotation.x=-ve.legs[0].rotation.x;Te()}return{sim:a,inside:he,start:Oe,leave:We,input:Pe,pointer:He,update:tt,get active(){return h.active}}}function L2(i,e,t){const n=o=>{o.preventDefault(),o.stopImmediatePropagation()},s=o=>{var h;const a=i();!(a!=null&&a.active)||!e()||/INPUT|TEXTAREA|SELECT/.test(((h=o.target)==null?void 0:h.tagName)||"")||a.input(o.key,!o.repeat)&&n(o)},r=o=>{const a=i();a!=null&&a.active&&e()&&o.target===t&&document.pointerLockElement===t&&a.pointer(o.button,o.type==="pointerdown")&&n(o)};window.addEventListener("keydown",s,!0),window.addEventListener("pointerdown",r,!0),window.addEventListener("pointerup",r,!0),window.addEventListener("contextmenu",o=>{var a;(a=i())!=null&&a.active&&e()&&o.target===t&&o.preventDefault()},!0)}const Px=Object.freeze({start:63,end:116,roadZ:-25.2,roadWidth:7.4,fieldX:86,fieldZ:-39,fieldLength:30,fieldWidth:14,ground:-1.15,gateX:74.5,gateWidth:2.4});function Dx({root:i,X:e,Z:t,group:n,box:s,beam:r,surface:o,mat:a,board:h,collisions:u,leafGeo:l,boxGeo:c,M:f}){var X,D;const d=Px,p=d.ground,g=n("Vía principal y campo deportivo R22");g.userData.photoReference="CAFETERIA-R13",g.userData.visualRevision="SPORTS-R22";const x=a("#174a98",.94),m=a("#938a7d",.96),S=a("#d9dad3",.94),E=a("#303b3d",.88,.22),y=a("#dba440",.9),B=a("#a5a7a0",.96);a("#568448",.96);const N=a("#4b773e",.96),q=a("#796348",.97),F=a("#375f38",.96),A=a("#bd4b30",.92),R=a("#858e91",.5,.5);for(const T of[m,x,B,S])T.userData.senatiSurface="concrete";E.userData.senatiSurface="metal",q.userData.senatiSurface="bark";const j=new Jt;function te(T,V,O,ee,v,_,P,I,L=!1,W=g){const J=s(W,e(V),O,t(ee),e(v),_,t(P),I,L);return J.name=T,J}function se(T,V,O=.025,ee=E,v=g){return r(v,[e(T[0]),T[1],t(T[2])],[e(V[0]),V[1],t(V[2])],O,ee)}function de(T,V,O,ee=c,v=g){const _=new fn(ee,O,V.length);_.name=T;for(let P=0;P<V.length;P++){const[I,L,W,J,Z,ge,Ae=0]=V[P];j.position.set(e(I),L,t(W)),j.scale.set(J,Z,ge),j.rotation.set(0,Ae,0),j.updateMatrix(),_.setMatrixAt(P,j.matrix)}return _.instanceMatrix.needsUpdate=!0,_.computeBoundingSphere(),_.castShadow=_.receiveShadow=!0,v.add(_),_}function me(T,V,O,ee,v={}){const _=new Tt;_.name=T,_.position.set(e(V),p,t(O)),_.userData.campusAction={kind:"info",title:T,body:ee,range:1.6,priority:-2,...v},g.add(_)}o("Terreno de conexión R22",89.5,-31.75,53,50.5,p-.015,"road"),o("Prolongación vía principal R22",89.5,d.roadZ,53,7.4,p,"road"),o("Enlace continuo con estacionamiento R22",62.75,d.roadZ,.55,7.4,p,"road"),o("Vereda campo R22",89.5,-30,53,2.2,p+.12,"concrete"),o("Vereda académica R22",89.5,-20.1,53,2,p+.12,"concrete"),o("Jardín izquierdo R22",66.8,-34.3,6.7,6.3,p+.12,"grass"),o("Jardines académicos R22",89.5,-17.9,53,2.4,p+.12,"grass");const Me=[];for(let T=63;T<116;T+=2.5)for(const V of[-28.9,-21.5])Me.push([T+Math.min(2.5,116-T)/2,p+.06,V,e(Math.min(2.5,116-T)),.12,t(.14)]);de("Bordillos amarillos R22",Me,y);for(let T=0;T<8;T++)te("Paso peatonal pintado R22",2.2,.008,.45,79,p+.025,-28.1+T*.83,S);for(let T=0;T<5;T++)te("Reparación discreta pavimento",.85,.009,.61,68+T*9,p+.024,-25.9+T%2*.65,B),te("Registro de drenaje R22",.53,.012,.38,69+T*9,p+.145,-29.75,E);const De=n("Campo de fútbol SENATI R22");De.userData.photoReference="CAFETERIA-R13",De.userData.visualRevision="FOOTBALL-R22",o("Campo de fútbol · césped deportivo R22",86,-39,32,16,p+.035,"grass");const he=[];for(let T=0;T<5;T++)he.push([73.2+T*6.4,p+.05,-39,e(3.18),.009,t(15.8)]);de("Franjas césped deportivo",he,N,c,De);function Te(T,V,O,ee){te("Línea blanca campo",O,.009,ee,T,p+.066,V,S,!1,De)}for(const T of[71,101])Te(T,-39,.075,14);for(const T of[-46,-32])Te(86,T,30,.075);Te(86,-39,.075,14);const Oe=new Je(new Zs(1.85,1.92,48),S);Oe.rotation.x=-Math.PI/2,Oe.position.set(e(86),p+.072,t(-39)),Oe.scale.set(e(1),t(1),1),De.add(Oe);for(const T of[-1,1]){const V=86+T*15,O=V+T*.85;Te(V-T*3.2,-39,.075,6.1);for(const I of[-42.05,-35.95])Te(V-T*1.6,I,3.2,.075);Te(V-T*2.2,-39,.13,.13);const ee=new Tt;ee.name="Portería con red 3D",ee.userData.photoReference="CAFETERIA-R13",De.add(ee);for(const I of[-40.65,-37.35])se([V,p+.06,I],[V,p+1.71,I],.035,S,ee),se([V,p+1.71,I],[O,p+1.45,I],.025,S,ee),se([O,p+.06,I],[O,p+1.45,I],.025,S,ee);se([V,p+1.71,-40.65],[V,p+1.71,-37.35],.035,S,ee);const v=[],_=(I,L)=>v.push(e(I[0]),I[1],t(I[2]),e(L[0]),L[1],t(L[2]));for(let I=0;I<=16;I++){const L=-40.65+I*3.3/16;_([V,p+1.71,L],[O,p+1.45,L]),_([O,p+1.45,L],[O,p+.06,L])}for(let I=0;I<8;I++){const L=p+.08+I*.195;_([O,L,-40.65],[O,L,-37.35]);for(const W of[-40.65,-37.35])_([V,L,W],[O,L,W])}const P=new Nt;P.setAttribute("position",new Rt(v,3)),ee.add(new Ys(P,new us({color:"#e4e3d9",transparent:!0,opacity:.85})))}function We(T,V){const O=Math.hypot(V[0]-T[0],V[1]-T[1]),ee=(V[0]-T[0])/O,v=(V[1]-T[1])/O,_=Math.abs(ee)>.5;te("Muro amarillo perimetral campo",_?O:.17,.58,_?.17:O,(T[0]+V[0])/2,p+.29,(T[1]+V[1])/2,y,!0,De);const P=[],I=(Z,ge,Ae,ke,rt,Mt)=>P.push(e(Z),ge,t(Ae),e(ke),rt,t(Mt));for(let Z=0;Z<=Math.ceil(O/.19);Z++){const ge=Math.min(O,Z*.19),Ae=T[0]+ee*ge,ke=T[1]+v*ge;I(Ae,p+.58,ke,Ae,p+3.55,ke)}for(let Z=p+.58;Z<=p+3.56;Z+=.19)I(T[0],Z,T[1],V[0],Z,V[1]);const L=new Nt;L.setAttribute("position",new Rt(P,3));const W=new Ys(L,new us({color:"#293436"}));W.name="Malla metálica campo",De.add(W);const J=[];for(let Z=0;Z<=Math.ceil(O/2.4);Z++){const ge=Math.min(O,Z*2.4);J.push([T[0]+ee*ge,p+1.8,T[1]+v*ge,.065,3.6,.065])}de("Postes del cerramiento",J,E,c,De);for(const Z of[p+.62,p+3.55])se([T[0],Z,T[1]],[V[0],Z,V[1]],.026,E,De)}const Pe=d.gateX-d.gateWidth/2,He=d.gateX+d.gateWidth/2;We([70,-47],[102,-47]),We([70,-47],[70,-31]),We([102,-47],[102,-31]),We([70,-31],[Pe,-31]),We([He,-31],[102,-31]);const tt=n("Portón deportivo abierto R22",e(Pe),p,t(-31));tt.userData.photoReference="CAFETERIA-R13";const Re=new Tt;Re.userData.photoReference="CAFETERIA-R13",tt.add(Re),Re.rotation.y=Math.PI/2;const oe=e(d.gateWidth);for(let T=0;T<=12;T++)s(Re,.035,2.65,.035,oe*T/12,1.325,0,E);for(const T of[.08,1.25,2.65])s(Re,oe,.06,.055,oe/2,T,0,E);const ce={x0:e(Pe)-.06,x1:e(Pe)+.06,z0:t(-31)-oe,z1:t(-31)},Le={x0:e(Pe),x1:e(He),z0:t(-31)-.06,z1:t(-31)+.06};u.push(ce);let ve=Math.PI/2,we=null,et=!1;function bt(T,V){var v;const O=!V||V.floor!==0||Math.hypot(V.x-e(d.gateX),V.z-t(-31))<3.5||((v=V.peers)==null?void 0:v.some(_=>_.floor===0&&Math.hypot(_.x-e(d.gateX),_.z-t(-31))<3.5)),ee=we===null?.03:Math.min(.08,Math.max(0,(T-we)/1e3));if(we=T,ve=qs.clamp(ve+(O?1:-1)*ee*4,0,Math.PI/2),Re.rotation.y=ve,O&&et){const _=u.indexOf(Le);_>=0&&u.splice(_,1),et=!1}else!O&&ve<.03&&!et&&(u.push(Le),et=!0)}tt.userData.updateGate=bt,o("Acceso al campo deportivo R22",d.gateX,-30.8,2.3,1.6,p+.035,"concrete");const K=[];for(let T=0;T<13;T++){const V=70.4+T*2.45;Math.abs(V-d.gateX)<1.65||(K.push([V,p+.48,-29.4,1,1,1]),u.push({x0:e(V)-.09,x1:e(V)+.09,z0:t(-29.4)-.09,z1:t(-29.4)+.09}))}de("Bolardos cilíndricos amarillos R22",K,y,new Qt(.078,.095,.96,12)),me("Jugar fútbol · E",d.gateX,-32.15,"Partido de tres minutos contra NPC. Elige equipo. El portón se abre automáticamente al acercarte.",{football:!0,range:2});const Ue=n("Punto de llegada campo R22.2",e(72),p,t(-25.2));Ue.userData.visualOnly=!0,Ue.userData.photoReference="CAFETERIA-R13";const ye=n("Señal de acceso al campo R22.2",e(74.5),p,t(-28.2));ye.userData.photoReference="CAFETERIA-R13",s(ye,.08,1.65,.08,0,.825,0,E),h(ye,`CAMPO DE FÚTBOL
↑ ACCESO`,2.15,.66,0,1.78,0,"#174a98");const Ee=Cx(gx,De,{x:e(86),z:t(-39)},{halfX:e(15),halfZ:t(7),goalHalf:t(1.65),ground:p+.06});i.userData.football=Ee,o("Patio posterior talleres deportivos R22",86,-51.8,38,8.2,p,"road");for(let T=0;T<3;T++){const V=74+T*12,O=10.8,ee=7,v=-53,_=3.9+T*.2,P=v+ee/2,I=v-ee/2,L=n("Taller industrial R22 "+(T+1));L.userData.photoReference="CAFETERIA-R13",te("Muro posterior taller",O,_,.22,V,p+_/2,I,m,!0,L);for(const ge of[-1,1])te("Muro lateral taller",.22,_,ee,V+ge*O/2,p+_/2,v,m,!0,L),te("Paño frontal taller",O/2-1,_,.22,V+ge*(O/4+.5),p+_/2,P,S,!0,L),te("Columna azul taller",.23,_,.3,V+ge*(O/2-.15),p+_/2,P+.03,x,!0,L),te("Ventanal horizontal taller",O/2-1.5,1.02,.045,V+ge*(O/4+.5),p+2.63,P+.13,f.glass,!1,L);const W=.27,J=Math.tan(W)*e(O/2);for(const ge of[-1,1]){const Ae=te("Cubierta metálica a dos aguas",O/2/Math.cos(W)+.18,.12,ee+.4,V+ge*O/4,p+_+J/2,v,m,!1,L);Ae.rotation.z=-ge*W;for(let ke=0;ke<15;ke++){const rt=te("Nervadura cubierta",O/2/Math.cos(W),.025,.035,V+ge*O/4,p+_+J/2+.075,v-ee/2+ke*ee/14,R,!1,L);rt.rotation.z=-ge*W}}const Z=new hi;Z.moveTo(-e(O/2),0),Z.lineTo(e(O/2),0),Z.lineTo(0,J),Z.closePath();for(const ge of[P,I]){const Ae=new Je(new sl(Z),new jt({color:"#b9b1a2",roughness:.96,side:kt}));Ae.position.set(e(V),p+_,t(ge)),Ae.name="Tímpano taller industrial",L.add(Ae)}te("Dintel superior taller",2.1,_-2.6,.26,V,p+(_+2.6)/2,P,x,!1,L),o("Recepción taller "+(T+1),V,v,O-.35,ee-.35,p,"concrete");for(const ge of[-1,1]){te("Mesa de trabajo provisional",1.45,.12,.72,V+ge*2,p+.9,v+.5,B,!0,L);for(const Ae of[-.6,.6])for(const ke of[-.25,.25])te("Pata mesa taller",.055,.84,.055,V+ge*2+Ae,p+.42,v+.5+ke,E,!1,L);te("Armario técnico provisional",.8,1.8,.48,V+ge*3,p+.9,v-2.5,x,!0,L)}me("Taller industrial "+(T+1),V,P-.8,"Área de formación técnica provisional. La distribución interior no está confirmada por las fotografías.")}const be=n("Edificación académica azul y blanca R22");be.userData.photoReference="CAFETERIA-R13",o("Acceso académico vía principal R22",100,-16.8,25,3.4,p+.12,"concrete");const Ce=-15,Be=-6.5;te("Muro beige longitudinal R22",27,5.6,.26,91.5,p+2.8,Ce,m,!0,be);for(const T of[107.2,113.8])te("Columna alta azul SENATI R22",.48,6.2,.7,T,p+3.1,Ce-.25,x,!0,be);for(const T of[107.95,113.05])te("Paño blanco académico R22",1.5,3.2,.22,T,p+1.6,Ce,S,!0,be),te("Vidrio académico R22",1.35,2.3,.055,T,p+1.5,Ce-.14,f.glass,!1,be);te("Volumen superior acceso",7.3,2.25,8.5,110.5,p+4.35,(Ce+Be)/2,S,!1,be),te("Cubierta entrada académica",7.6,.22,8.7,110.5,p+5.6,(Ce+Be)/2,x,!1,be),te("Muro posterior recepción",7.3,3.25,.24,110.5,p+1.625,Be,m,!0,be);for(const T of[106.9,114.1])te("Muro lateral recepción",.23,3.25,8.4,T,p+1.625,(Ce+Be)/2,m,!0,be);o("Recepción académica R22",110.5,-10.75,7,8.1,p+.12,"tile"),h(be,"SENATI",e(5.8),.72,e(110.5),p+3.7,t(Ce-.36),"#174a98",Math.PI).name="Letrero SENATI R22",h(be,`SENATI
TECNOLOGÍA Y
FORMACIÓN`,e(1.75),3.2,e(88),p+2.5,t(Ce-.15),"#174a98",Math.PI).name="Banner institucional vía principal R22",me("Información académica R22",110.5,-14,"Recepción académica recreada. Las aulas no visibles no se han modelado.");const je=i.getObjectByName("Relieve distante vía lateral R21");if(je){let v=function(I,L){const W=(I-135)/92,J=Math.sin(Math.PI*Math.min(1,Math.max(0,W)));return Math.max(0,J*(22+10*Math.sin(L*.035)+7*Math.cos(L*.061)+3*Math.sin(L*.115)))};for(const I of[...je.children])je.remove(I),(X=I.geometry)==null||X.dispose(),(D=I.material)==null||D.dispose();je.position.set(0,-1.3,0);const T=[],V=[],O=18,ee=60;for(let I=0;I<=O;I++)for(let L=0;L<=ee;L++){const W=135+I*92/O,J=-130+L*260/ee;if(T.push(e(W),v(W,J),t(J)),I<O&&L<ee){const Z=I*(ee+1)+L;V.push(Z,Z+ee+1,Z+1,Z+1,Z+ee+1,Z+ee+2)}}const _=new Nt;_.setAttribute("position",new Rt(T,3)),_.setIndex(V),_.computeVertexNormals(),je.add(new Je(_,new jt({color:"#78828e",roughness:1,side:kt})));const P=[];for(let I=0;I<480;I++){const L=145+I*47%540/10,W=-73+I*73%1460/10,J=.65+I%4*.24;P.push([L,v(L,W)+J/2-.18,W,e(.8+I%3*.35),J,t(.7+I%5*.16)])}for(let I=0;I<4;I++)de("Viviendas lejanas instanciadas "+I,P.filter((L,W)=>W%4===I),[S,m,B,a("#b09b86",.96)][I],c,je)}const _t=[];function St(T,V,O,ee,v){const _=n(v?"Árbol florido vía R22":"Árbol ornamental vía R22",e(T),p+.12,t(V));_.userData.photoReference="CAFETERIA-R13",r(_,[0,0,0],[.24,O*.54,.1],.18,q),r(_,[.24,O*.54,.1],[.55,O*.86,0],.11,q);const P=new Tt;P.userData.photoReference="CAFETERIA-R13",_.add(P),_t.push(P);const I=new fn(l,F,94);for(let L=0;L<94;L++){const W=L*2.399963,J=ee*Math.sqrt((L+.5)/94);j.position.set(Math.cos(W)*J,O*.83+Math.sin(L*2.1)*.35,Math.sin(W)*J*.75),j.scale.set(.25+L%5*.055,.14+L%3*.04,.31),j.rotation.set(L*.23,W,0),j.updateMatrix(),I.setMatrixAt(L,j.matrix)}I.instanceMatrix.needsUpdate=!0,I.computeBoundingSphere(),I.castShadow=!0,P.add(I);for(let L=0;L<9;L++){const W=L*2.399963,J=Math.cos(W)*ee,Z=Math.sin(W)*ee*.75;r(_,[.2,O*.43,0],[J*.77,O*.77,Z*.77],.06,q);for(let ge=0;ge<3;ge++)r(_,[J*.65,O*.71,Z*.65],[J*(.9+ge*.08)+.17,O*.83+ge*.1,Z*(.9+ge*.08)],.018,q)}if(v){const L=new fn(l,A,55);for(let W=0;W<55;W++){const J=W*2.399963,Z=ee*.92*Math.sqrt((W+.5)/55);j.position.set(Math.cos(J)*Z,O*.86+Math.sin(W)*.21,Math.sin(J)*Z*.72),j.scale.set(.13,.09,.15),j.updateMatrix(),L.setMatrixAt(W,j.matrix)}L.instanceMatrix.needsUpdate=!0,L.computeBoundingSphere(),P.add(L);for(let W=0;W<11;W++){const J=W*2.4;r(_,[Math.cos(J)*ee*.7,O*.78,Math.sin(J)*ee*.53],[Math.cos(J)*ee*.73,O*.78-.46,Math.sin(J)*ee*.55],.027,q)}}u.push({x0:e(T)-.22,x1:e(T)+.22,z0:t(V)-.22,z1:t(V)+.22})}St(66.3,-33.9,5.5,3.2,!0);for(const[T,V]of[73,82,91,100,105].entries())St(V,-17.9,3.7+T%3*.45,1.2+T%2*.3,T%2===0);for(const T of[-31.35,-37.25]){for(let V=64;V<=69.1;V+=1.3)te("Poste blanco jardín",.045,.55,.045,V,p+.395,T,S);se([64,p+.43,T],[69.1,p+.43,T],.012,S)}const G=[];new Yn(1,1,1);const C=new Gn(.15,10,8),ue=a("#b58c6d",.91),H=a("#245394",.91);for(let T=0;T<5;T++){const V=n("Estudiante en circulación R22 "+(T+1),e(72+T*7),p+.12,t(T%2?-20.1:-30));V.userData.photoReference="CAFETERIA-R13",s(V,.34,.51,.22,0,1.08,0,T%3===0?S:H),s(V,.28,.37,.13,0,1.07,-.16,E);const O=new Je(C,ue);O.position.y=1.48,V.add(O);const ee=[];for(const v of[-1,1]){const _=new Tt;_.userData.photoReference="CAFETERIA-R13",_.position.set(v*.1,.8,0),V.add(_),s(_,.16,.7,.17,0,-.35,0,E),s(_,.17,.1,.23,0,-.75,.04,E),ee.push(_),s(V,.12,.42,.13,v*.24,1.02,0,ue)}G.push({g:V,legs:ee,x:72+T*7,z:T%2?-20.1:-30,phase:T*1.7})}const fe=new jt({color:"#e6e3d9",roughness:.6,emissive:"#ffe4b5",emissiveIntensity:0}),ie=[];for(const[T,V]of[67,77,88,99,110].entries()){const O=n("Alumbrado vía R22",e(V),p,t(-21.65));O.userData.photoReference="CAFETERIA-R13";const ee=a(T===0?"#858e91":"#874438",.86,.2);r(O,[0,0,0],[0,5.1,0],.055,ee);for(const _ of T===0?[-1,1]:[-1]){const P=new il([new Q(0,4.75,0),new Q(0,5.12,_*.18),new Q(0,5.52,_*.85),new Q(0,5.58,_*1.25)]);O.add(new Je(new Vr(P,12,.035,6,!1),ee)),s(O,.24,.09,.36,0,5.55,_*1.3,E),s(O,.18,.024,.3,0,5.49,_*1.3,fe)}const v=new ol("#ffe1b4",0,11,2);v.position.set(0,5.35,-1.1),O.add(v),ie.push(v)}let Ne=null,b=-1/0;const z=i.userData.tickCafeR16;return i.userData.tickCafeR16=(T,V)=>{var ee,v,_;if(z==null||z(T,V),!Ne&&T-b>1e3){let P=i;for(;P.parent;)P=P.parent;Ne=P.getObjectByName("Cielo atmosférico · solo visual"),b=T}const O=((_=(v=(ee=Ne==null?void 0:Ne.material)==null?void 0:ee.uniforms)==null?void 0:v.night)==null?void 0:_.value)||0;fe.emissiveIntensity=O*1.7;for(const P of ie)P.intensity=O&&V&&Math.hypot(V.x-P.parent.position.x,V.z-P.parent.position.z)<13?O*35:0;for(let P=0;P<_t.length;P++)_t[P].rotation.z=.008*Math.sin(T*.0012+P);bt(T,V);for(const P of G){const I=T*55e-5+P.phase,L=e(P.x+1.35*Math.sin(I));if(!V||Math.hypot(V.x-L,V.z-P.g.position.z)>.75)P.g.position.x=L,P.g.rotation.y=Math.cos(I)>0?Math.PI/2:-Math.PI/2,P.legs[0].rotation.x=.28*Math.sin(T*.006+P.phase),P.legs[1].rotation.x=-P.legs[0].rotation.x;else for(const W of P.legs)W.rotation.x=0}Ee.update(T,V)},{zone:g,field:De,game:Ee}}const U2=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],Fe=(i,e=.83,t=0)=>new jt({color:i,roughness:e,metalness:t}),Ix=qs.clamp;function z2(i,e){const t={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return t?Math.abs(Number(i.pos_x)-t.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2+t.frontOffset))<.03:!1}function N2(i,e){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2-1.5))<.03}function Us(i,e,t,n,s,r){const o=i/2,a=e/2,h=new Nt;h.setAttribute("position",new Rt([-o,r,-a,o,r,-a,o,s,a,-o,s,a,-o,n,-a,o,n,-a,o,t,a,-o,t,a],3)),h.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const u=h.toNonIndexed();return u.computeVertexNormals(),u}function Lx(i,{width:e=56,depth:t=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:o}={}){var ie,Ne;const a=new Tt;a.name="Exterior · recorrido del video 1–7",i.add(a);const h=e/56,u=t/38,l=b=>b*h,c=b=>b*u,f=[...r],d=[],p=[],g={blue:Fe(n),white:Fe("#ecece6"),concrete:Fe("#aaa79e"),stone:Fe("#6c706e"),yellow:Fe("#d6ad59"),steel:Fe("#adb7b9",.29,.75),black:Fe("#232e34"),red:Fe("#a53b34"),green:Fe("#78a349"),grass:Fe("#648c40"),foliage:Fe("#34633d"),leaf:Fe("#487a44"),trunk:Fe("#75634d"),glass:Fe("#253d42",.26,.3),orange:Fe("#ed783a"),bag:Fe("#40ac69"),violet:Fe("#a29dc4"),lilac:Fe("#c0badb")},x=new Yn(1,1,1),m=new Gs(1,1);function S(b,z,X,D,T,V,O,ee,v=!1){const _=new Je(x,ee);if(_.scale.set(z,X,D),_.position.set(T,V,O),_.castShadow=X>.15,_.receiveShadow=!0,b.add(_),v){_.updateWorldMatrix(!0,!1);const P=new ri().setFromObject(_);f.push({x0:P.min.x,x1:P.max.x,z0:P.min.z,z1:P.max.z})}return _}function E(b,z=0,X=0,D=0){const T=new Tt;return T.name=b,T.position.set(z,X,D),a.add(T),p.push(b),T}function y(b,z,X,D=.035,T=g.steel){const V=new Q(...z),O=new Q(...X),ee=O.clone().sub(V),v=new Je(new Qt(D,D,ee.length(),6),T);return v.position.copy(V.add(O).multiplyScalar(.5)),v.quaternion.setFromUnitVectors(new Q(0,1,0),ee.normalize()),b.add(v),v}function B(b){const z=document.createElement("canvas");z.width=z.height=256;const X=z.getContext("2d");X.fillStyle=b==="asphalt"?"#26292c":b==="road"?"#a8a9a6":b==="brick"?"#8d9290":b==="grass"?"#6f9245":b==="tile"?"#bcbeb9":"#b5b4ad",X.fillRect(0,0,256,256);let D=78;const T=()=>(D=D*1664525+1013904223>>>0,D/4294967296);for(let O=0;O<2400;O++){const ee=T();X.fillStyle=`rgba(${ee>.5?"255,255,230":"40,48,30"},.09)`,X.fillRect(T()*256,T()*256,1+T()*3,1+T()*3)}if(X.strokeStyle=b==="brick"?"#616a68":"#92948e",X.lineWidth=1,b==="brick")for(let O=-32;O<288;O+=32)for(let ee=-64;ee<288;ee+=64)X.strokeRect(ee+(O%64?32:0),O,64,32);else if(b==="tile")for(let O=0;O<4;O++)X.strokeRect(O*64,0,64,256);else if(b==="road"){X.strokeStyle="#7f817e",X.lineWidth=2,X.strokeRect(0,0,256,256),X.lineWidth=1,X.strokeStyle="#8d8f8b";for(let O=0;O<3;O++){X.beginPath();let ee=T()*256,v=T()*256;X.moveTo(ee,v);for(let _=0;_<7;_++)ee+=(T()-.5)*60,v+=(T()-.2)*40,X.lineTo(ee,v);X.stroke()}}else b!=="grass"&&b!=="asphalt"&&X.strokeRect(0,0,256,256);const V=new mn(z);return V.colorSpace=Xt,V.wrapS=V.wrapT=Tn,b==="brick"&&(V.center.set(.5,.5),V.rotation=Math.PI/4),V}const N={road:B("road"),asphalt:B("asphalt"),brick:B("brick"),concrete:B("concrete"),grass:B("grass"),tile:B("tile")},q=new Map;function F(b,z,X,D,T,V=0,O="concrete"){z=l(z),X=c(X),D=l(D),T=c(T);const ee=`${O}:${D}:${T}`;if(!q.has(ee)){const _=N[O].clone(),P=O==="tile"?4:O==="brick"?2:O==="road"?6:4,I=O==="tile"?1.18:P;_.repeat.set(D/P,T/I),q.set(ee,new jt({map:_,roughness:.97}))}const v=S(a,D,.12,T,z,V-.06+(d.length+1)*15e-5,X,q.get(ee));if(v.name=b,V>-1.1){const _=V-.1,P=S(a,D-.02,_+1.31,T-.02,z,(_-1.31)/2,X,g.concrete);P.name="Relleno · "+b}return d.push({x0:z-D/2,x1:z+D/2,z0:X-T/2,z1:X+T/2,y:V}),v}function A(b,z,X,D,T,V,O,ee="#1251cb",v=0){const _=document.createElement("canvas");_.width=1024,_.height=512;const P=_.getContext("2d");P.fillStyle=ee,P.fillRect(0,0,1024,512),P.fillStyle="#fff",P.textAlign="center",P.textBaseline="middle";const I=z.split(`
`);P.font=`bold ${I.length>3?49:68}px Arial`,I.forEach((J,Z)=>P.fillText(J,512,256+(Z-(I.length-1)/2)*86,970));const L=new mn(_);L.colorSpace=Xt;const W=new Je(new rn(X,D),new pn({map:L,side:kt}));return W.position.set(T,V,O),W.rotation.y=v,b.add(W),W}function R(b,z,X){y(b,[z[0],z[1]+1,z[2]],[X[0],X[1]+1,X[2]]);const D=Math.ceil(Math.hypot(X[0]-z[0],X[2]-z[2])/1.8);for(let T=0;T<=D;T++){let V=T/D;const O=z.map((ee,v)=>ee+(X[v]-ee)*V);y(b,O,[O[0],O[1]+1,O[2]],.027)}}function j(b,z,X,D,T,V,O,ee=0,v=!1){const _=E(b,l(z),0,c(X));_.rotation.y=ee;const P=8;for(let I=0;I<P;I++){const L=(O-V)*(I+1)/P;S(_,D,L,T/P,0,V+L/2,T/2-(I+.5)*T/P,v?g.yellow:g.stone),S(_,D,.022,.055,0,V+L+.012,T/2-I*T/P-.04,g.steel)}for(const I of[-D/2+.16,0,D/2-.16])R(_,[I,V,T/2],[I,O,-T/2]);d.push({x0:l(z)-D/2,x1:l(z)+D/2,z0:c(X)-T/2,z1:c(X)+T/2,stairs:!0,x:l(z),z:c(X),rot:ee,w:D,run:T,low:V,high:O})}function te(b,z,X,D,T,V,O,ee=0,v){const _=E(b,l(z),0,c(X));_.rotation.y=ee;const P=new Je(Us(D,T,V,O,v??V-.13,v??O-.13),g.concrete);P.name="Superficie de la rampa",P.receiveShadow=!0,_.add(P);for(const I of[-1,1]){const L=I*D/2,W=new Je(Us(.16,T,V+.69,O+.69,V-.05,O-.05),I<0?g.blue:g.white);W.position.x=L,W.castShadow=W.receiveShadow=!0,_.add(W),R(_,[L,V,T/2],[L,O,-T/2]),W.updateWorldMatrix(!0,!1);const J=new ri().setFromObject(W);f.push({x0:J.min.x,x1:J.max.x,z0:J.min.z,z1:J.max.z})}if(v===void 0)for(let I=.18;I<T;I+=.18){const L=V+(O-V)*I/T;S(_,D,.012,.018,0,L+.012,T/2-I,g.stone)}d.push({ramp:!0,x:l(z),z:c(X),rot:ee,w:D,run:T,low:V,high:O})}function se(b,z,X=0,D=!1,T=!1,V=D?6.3:4.1){b=l(b),z=c(z);const O=E(D?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",b,X,z),ee=V,v=D?ee/6.3:1;if(y(O,[0,0,0],[.13*v,ee,0],D?.21*v:.15,g.trunk),y(O,[0,0,0],[.025*v,1.1*v,0],D?.22*v:.16,g.white),D)for(let _=0;_<9;_++){let P=_*Math.PI*2/9;const I=new Je(m,g.leaf);I.scale.set(.46*v,.18*v,2.1*v),I.position.set(Math.sin(P)*1.2*v,ee-.25*v,Math.cos(P)*1.2*v),I.rotation.set(-.25,P,0),O.add(I)}else for(let _=0;_<5;_++){let P=_*2.4;y(O,[.06,2.1,0],[Math.cos(P),ee-.5,Math.sin(P)],.055,g.trunk);const I=new Je(m,_%2?g.foliage:g.leaf);if(I.scale.set(1.45,.9,1.35),I.position.set(Math.cos(P)*.65,ee-.2+_%2*.35,Math.sin(P)*.65),I.castShadow=!0,O.add(I),T){const L=new Je(m,Fe("#bc684c"));L.scale.set(.9,.18,.7),L.position.copy(I.position).add(new Q(0,.8,0)),O.add(L)}}return f.push({x0:b-.25,x1:b+.25,z0:z-.25,z1:z+.25}),O}function de(b,z,X,D,T=0,V=!1){const O=l(b),ee=c(z),v=l(X),_=c(D),P=E("Jardinera elevada · piedra y césped");if(S(P,v,.45,_,O,T-.22,ee,g.stone,!0),F("Césped",b,z,X-.16,D-.16,T+.02,"grass"),V)for(let I=0;I<Math.ceil(X/.9);I++){const L=l(b-X/2+(I+.5)*X/Math.ceil(X/.9)),W=new Je(m,g.foliage);W.scale.set(.75,.9,.72),W.position.set(L,T+.8,ee),P.add(W);for(let J=0;J<3;J++){const Z=new Je(m,J%2?g.violet:g.lilac);Z.scale.set(.1,.08,.1),Z.position.set(L+.35*Math.cos(I+J*2),T+1+J*.15,ee+.6),P.add(Z)}}return P}function me(b,z,X=0){const D=E("Agave",l(b),X,c(z));for(let T=0;T<9;T++){const V=T*2.4,O=new Je(new Bi(.11,.85,4),g.leaf);O.position.set(Math.cos(V)*.22,.32,Math.sin(V)*.22),O.rotation.set(Math.cos(V)*.5,0,Math.sin(V)*.5),D.add(O)}}function Me(b,z,X=0,D=0){const T=E("Banca de granito oscuro",l(b),D,c(z));T.rotation.y=X,S(T,3.3,.16,.72,0,.47,0,g.black,!0);for(const V of[-1.2,1.2])S(T,.24,.4,.62,V,.2,0,g.stone)}function De(b,z,X=!1){const D=E(X?"Farola doble":"Poste rojo con luminaria",l(b),-1.15,c(z));S(D,.3,.3,.3,0,.15,0,g.red),y(D,[0,0,0],[0,6,0],.065,X?g.steel:g.red);for(const T of X?[-1,1]:[1])y(D,[0,5.5,0],[T*.95,6.2,0],.045),S(D,.43,.09,.22,T*1,6.2,0,g.white)}function he(b,z,X=-1.15){const D=E("Cono naranja",l(b),X,c(z));S(D,.45,.045,.45,0,.025,0,g.orange);const T=new Je(new Bi(.19,.67,10),g.orange);T.position.y=.36,D.add(T);const V=new Je(new Qt(.1,.13,.11,10),g.white);V.position.y=.4,D.add(V)}function Te(b,z,X,D,T=0,V=!1){const O=E(b,l(z),0,c(X));O.rotation.y=T;for(let ee=-D/2;ee<=D/2;ee+=V?.2:.35)S(O,.035,2.45,.035,ee,1.23,0,g.black);for(const ee of[.2,1.2,2.4])S(O,D,.055,.065,0,ee,0,g.black);for(const ee of[-D/2,D/2])S(O,.12,2.65,.12,ee,1.32,0,g.black);V&&R(O,[-D/2,0,0],[D/2,0,0])}function Oe(b,z,X="#d9dfe0",D=0,T=!1,V=!1){const O=E(T?"Camión de prácticas":V?"Furgón estacionado":"Auto estacionado",l(b),-1.15,c(z));O.rotation.y=D;const ee=Fe(X,.4,.25);S(O,1.85,.57,T?5.8:4.1,0,.68,0,ee,!0),S(O,1.67,V?1.55:.82,T?1.7:V?3.4:2.25,0,V?1.7:1.28,T?1.85:-.1,ee),S(O,1.52,.52,.035,0,V?1.95:1.48,T?2.72:V?1.72:1.04,g.glass);for(const v of[-1,1]){S(O,.03,.49,T?1.38:1.9,v*.85,1.45,T?1.85:-.1,g.glass);for(const _ of[-1.36,1.36]){const P=new Je(new Qt(.35,.35,.18,12),g.black);P.rotation.z=Math.PI/2,P.position.set(v*.91,.36,_),O.add(P)}S(O,.39,.15,.04,v*.55,.75,T?2.93:2.07,g.white)}if(T){S(O,1.88,.16,4,0,1.02,-.9,g.stone);for(const v of[-2.7,-.9,.8])S(O,1.85,.43,.07,0,1.3,v,g.white)}}F("Suelo general",4,0,144,112,-1.3),F("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),F("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),F("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const We=s?s.westX/h:-29;F("Plaza de las zonas de seguridad 3 y 4",(We-49)/2,0,We+49,46,0),F("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),o||F("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),F("Vereda junto a talleres",0,-30.1,88,2.2,-.96),F("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),F("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const Pe=-34.4,He=E("Acceso 2 · muro azul y escalinata"),tt=E("Vía lateral y jardines R21");tt.userData.photoReference="CAFETERIA-R13",tt.userData.visualRevision="SIDE-ROAD-R21";const Re={wallStart:-17.45,wallEnd:23.5,wallZ:21.2,walkZ:22.2,walkWidth:1.45,walkY:-.96};{const b=Fe("#16417d",.89),z=Fe("#a39f94",.96),X=Fe("#c8a34c",.93),D=Fe("#525858",.97),T=Fe("#a3abad",.42,.6);b.userData.senatiSurface="concrete",z.userData.senatiSurface="concrete",T.userData.senatiSurface="metal";const{wallStart:V,wallEnd:O,wallZ:ee,walkY:v}=Re,_=S(He,l(O-V),1.9,c(.29),l((V+O)/2),-.2,c(ee),b,!0);_.name="Muro azul longitudinal junto a pirámide";const P=S(He,l(O-V),.065,c(.35),l((V+O)/2),.785,c(ee),b);P.name="Coronación del muro azul";const I=document.createElement("canvas");I.width=I.height=256;const L=I.getContext("2d");L.fillStyle="#5d6563",L.fillRect(0,0,256,256);for(let ge=-2;ge<18;ge++)for(let Ae=-2;Ae<18;Ae++){const ke=((ge-Ae)%4+4)%4;if(ke!==0&&ke!==3)continue;const rt=129+(ge*17+Ae*31+1e3)%22;L.fillStyle="rgb("+rt+","+(rt+3)+","+(rt+1)+")",L.fillRect(ge*16+1,Ae*16+1,(ke===0?32:16)-2,(ke===0?16:32)-2)}const W=new mn(I);W.colorSpace=Xt,W.wrapS=W.wrapT=Tn,W.repeat.set(l(O-V)/1.7,c(Re.walkWidth)/1.7),W.rotation=Math.PI/4;const J=F("Vereda adoquinada de la pista",(V+O)/2,Re.walkZ,O-V,Re.walkWidth,v,"brick");J.material=new jt({map:W,roughness:.96}),J.material.userData.senatiSurface="concrete";for(let ge=V;ge<O;ge+=2.4){const Ae=Math.min(2.4,O-ge),ke=S(tt,l(Ae),.18,c(.13),l(ge+Ae/2),-1.055,c(Re.walkZ+Re.walkWidth/2),Math.round((ge-V)/2.4)%4===0?X:z);ke.name="Bordillo lateral de concreto"}for(const ge of[-13.4,-3.5,6.1,15.7]){const Ae=S(tt,.48,.012,.43,l(ge),v+.012,c(22.13),D);Ae.name="Registro técnico vereda R21";for(let ke=0;ke<6;ke++)S(tt,.018,.01,.37,l(ge)+(ke-2.5)*.066,v+.022,c(22.13),T)}const Z=E("Seto recortado junto al muro azul");Z.userData.photoReference="CAFETERIA-R13";for(const[ge,Ae]of[[-26.4,3],[-14.2,4.2],[-2.2,3.1],[8.9,2.2],[19.2,3],[29,3]]){const ke=S(Z,l(Ae),.42,c(.55),l(ge),-.78,c(33.05),g.foliage,!0);ke.name="Seto bajo jardín académico"}for(const ge of[-14,-2,10,22,33])se(ge/h,33.2/u,-.96,!1,!1,5.4);for(const ge of[-8,4,16,28]){const Ae=E("Palma cica",ge,-.96,34.4);for(let ke=0;ke<10;ke++){const rt=ke*Math.PI*2/10,Mt=new Je(new Bi(.09,1.5,4),g.leaf);Mt.position.set(Math.cos(rt)*.5,.8,Math.sin(rt)*.5),Mt.rotation.set(Math.sin(rt)*1,0,Math.cos(rt)*1),Ae.add(Mt)}S(Ae,.14,.8,.14,0,.4,0,g.trunk)}}o||F("Terraza trasera",32.3/h,0,3.9/h,59/u,0,"concrete"),S(a,l(87),.18,.16,0,-1.08,c(31.6),g.yellow);for(const b of[-28.2,-22.55])S(a,l(89),.16,.14,0,-1.08,c(b),g.yellow);const oe=E("Patio de circulación y corredores R20");oe.userData.photoReference="CAFETERIA-R13",oe.userData.visualRevision="CIRCULATION-R20";{let P=function(Ye,Se,xe,ze,re,M,U,$,k=!1){const w=S(oe,l(Se),xe,c(ze),l(re),M,c(U),$,k);return w.name=Ye,w},I=function(Ye,Se,xe=.035,ze=O){return y(oe,[l(Ye[0]),Ye[1],c(Ye[2])],[l(Se[0]),Se[1],c(Se[2])],xe,ze)},L=function(Ye,Se,xe,ze){const re=new Tt;re.name=Ye,re.position.set(l(Se),-1.15,c(xe)),re.userData.campusAction={kind:"info",title:Ye,body:ze,range:1.5,priority:-2},oe.add(re)},Ae=function(Ye,Se,xe,ze){const re=E(Ye,l(Se),0,c(24.8));re.userData.photoReference="CAFETERIA-R13",re.userData.circulationR20=!0;const M=l(xe),U=c(ge),$=(Z-J)/W;for(let k=0;k<W;k++){const w=(k+1)*$,Y=S(re,M,w,U/W,0,J+w/2,U/2-(k+.5)*U/W,D);Y.name="Peldaño R20 "+(k+1);const ne=S(re,M,.012,.025,0,J+w+.006,U/2-k*U/W-.021,O);ne.name="Nariz de peldaño"}d.push({stairs:!0,stepCount:W,x:l(Se),z:c(24.8),rot:0,w:M,run:U,low:J,high:Z});for(const k of[-1,1]){const w=k*(M/2+.07),Y=l(Se)+w,ne=ze?.82:.12,le=new Je(Us(ze?.24:.14,U,J+ne,Z+ne,-1.3,-1.3),ze?Fe("#153a74",.94):D);le.name="Protección lateral inclinada R20",le.position.x=w,le.castShadow=le.receiveShadow=!0,re.add(le),R(re,[w,J,U/2],[w,Z,-U/2]),ze&&(y(re,[w,J+ne,U/2],[w,Z+ne,-U/2],.045,O),y(re,[w-k*.145,J+.65,U/2],[w-k*.145,Z+.65,-U/2],.035,O)),f.push({x0:Y-(ze?.12:.075),x1:Y+(ze?.12:.075),z0:c(23),z1:c(26.6)})}return re},it=function(Ye,Se,xe,ze,re,M){const U=E(Ye,l(Se),ke,c(xe));U.userData.photoReference="CAFETERIA-R13",y(U,[0,0,0],[.22,ze*.58,.1],.16,v),y(U,[.22,ze*.58,.1],[.65,ze*.88,.12],.105,v);const $=new Tt;$.position.set(.3,ze*.7,0),$.userData.photoReference="CAFETERIA-R13",U.add($),Pt.push($);for(let w=0;w<7;w++){const Y=w*2.399963,ne=Math.cos(Y),le=Math.sin(Y);y(U,[.18,ze*.43,0],[ne*re*.72,ze*.84,le*re*.58],.045,v)}const k=new fn(m,_,78);k.name="Follaje irregular R20";for(let w=0;w<78;w++){const Y=w*2.399963,ne=re*Math.sqrt((w+.5)/78);ae.position.set(Math.cos(Y)*ne,ze*.16+Math.sin(w*1.9)*.38,Math.sin(Y)*ne*.77);const le=.27+w%5*.065;ae.scale.set(le*1.6,le*.72,le*1.25),ae.rotation.set(w*.22,Y,0),ae.updateMatrix(),k.setMatrixAt(w,ae.matrix)}if(k.instanceMatrix.needsUpdate=!0,k.computeBoundingSphere(),k.castShadow=!0,$.add(k),M){const w=new fn(m,$e,33);for(let Y=0;Y<33;Y++){const ne=Y*2.399963,le=re*.9*Math.sqrt((Y+.5)/33);ae.position.set(Math.cos(ne)*le,ze*.16+.42+Math.sin(Y)*.19,Math.sin(ne)*le*.7),ae.scale.set(.18,.13,.2),ae.updateMatrix(),w.setMatrixAt(Y,ae.matrix)}w.instanceMatrix.needsUpdate=!0,w.computeBoundingSphere(),$.add(w)}return f.push({x0:l(Se)-.24,x1:l(Se)+.24,z0:c(xe)-.24,z1:c(xe)+.24}),U};const b=Fe("#12468e",.94),z=Fe("#16365d",.91),X=Fe("#cbc7ba",.96),D=Fe("#a29e94",.95);Fe("#87393e",.92);const T=Fe("#263238",.89),V=Fe("#d1a249",.88),O=Fe("#b3b9b9",.37,.65),ee=Fe("#79674e",.97),v=Fe("#736047",.96),_=Fe("#3e6237",.96);for(const Ye of[b,X,D])Ye.userData.senatiSurface="concrete";O.userData.senatiSurface="metal",F("Corredor inferior R20 · pavimento",-39.3,32.65,19.4,12.1,-1.15,"road"),F("Descanso inferior derecho R20",-47.05,27.35,3.8,1.5,-1.15,"road");const W=8,J=-1.15,Z=0,ge=3.6;Ae("Escalinata amarilla del inicio",Pe,5.8,!0),Ae("Escalera central del patio R20",-40.9,3.6,!1),Ae("Escalera junto a Administración R20",-46.3,2.5,!1);for(const[Ye,Se]of[[-49,-47.72],[-44.88,-42.84],[-38.96,-37.44],[-31.34,-30.3]]){P("Borde macizo del patio superior",Se-Ye,.18,.18,(Ye+Se)/2,.09,23,b,!0),I([Ye,.94,23],[Se,.94,23],.035);for(const xe of[Ye,Se])I([xe,.08,23],[xe,.94,23],.028)}const ke=-1.15,rt=2.12,Mt=32.1,Ut=37.75;P("Losa superior terraza R20",19.4,.24,5.9,-39.3,rt-.12,34.95,D),P("Viga azul longitudinal continua",19.5,.48,.33,-39.3,rt-.34,Mt,b);for(const Ye of[-48.85,-44.5,-40.2,-35.9,-31.65,-29.7])P("Columna azul corredor inferior",.24,rt-ke-.3,.26,Ye,(rt+ke-.3)/2,Mt,b,!0);for(const[Ye,Se]of[[-43.25,-40.85],[-39.55,-37.35],[-36.05,-33.85],[-32.55,-29.65]]){const xe=(Ye+Se)/2,ze=Se-Ye;P("Muro modular de bloques claros",ze,2.26,.24,xe,ke+1.13,35.7,X,!0),P("Franja inferior azul oscuro",ze,.62,.07,xe,ke+.31,35.55,z);for(let M=ke+.72;M<ke+2.2;M+=.2)P("Junta horizontal de bloques",ze,.012,.012,xe,M,35.5,D);P("Ventana horizontal bajo cubierta",ze,.36,.065,xe,1.43,35.52,T);const re=A(oe,`INFORMACIÓN
AVISOS`,l(Math.min(1.3,ze-.2)),.6,l(xe),ke+1.48,c(35.48),"#813e43");re.name="Panel informativo corredor R20"}for(const Ye of[-40.2,-36.7,-33.2])P("Dintel de acceso modular",1.24,.38,.24,Ye,1.3,35.7,z),P("Marco lateral de acceso",.09,2.18,.12,Ye-.57,ke+1.09,35.56,T),P("Marco lateral de acceso",.09,2.18,.12,Ye+.57,ke+1.09,35.56,T);P("Límite posterior del pabellón",13.9,2.95,.24,-36.55,ke+1.475,Ut,X,!0);for(const Ye of[-48.9,-44.6])for(const Se of[34.9,37.55])P("Columna del pasadizo abierto derecho",.15,2.92,.16,Ye,ke+1.46,Se,T,!0);for(const Ye of[-46.65,-42,-37.7,-33.4])P("Luminaria bajo corredor",.72,.045,.18,Ye,1.84,33.25,g.white);for(const Ye of[32.03,37.87]){for(let Se=-48.9;Se<=-29.65;Se+=1.6)I([Se,rt,Ye],[Se,rt+1.03,Ye],.027);for(const Se of[.26,.57,1.02])I([-48.9,rt+Se,Ye],[-29.65,rt+Se,Ye],.028)}for(const Ye of[-48.9,-29.65]){for(const Se of[32.03,34,36,37.87])I([Ye,rt,Se],[Ye,rt+1.03,Se],.027);for(const Se of[.26,.57,1.02])I([Ye,rt+Se,32.03],[Ye,rt+Se,37.87],.028)}P("Caseta técnica blanca de terraza",3.25,1.35,1.95,-39.5,rt+.675,36.25,X),P("Cubierta de caseta técnica",3.45,.12,2.12,-39.5,rt+1.41,36.25,T);for(const Ye of[-40.2,-38.8])P("Conducto de ventilación",.24,.68,.24,Ye,rt+1.67,36.25,O);const mt=new Qt(.065,.079,.73,12),nt=[-47.85,-44.2,-42.85,-38.8,-37.6,-35.7,-33.9,-31.8,-30.2];for(const Ye of nt){const Se=new Je(mt,V);Se.name="Bolardo amarillo R20",Se.position.set(l(Ye),ke+.365,c(30.45)),Se.castShadow=!0,oe.add(Se),f.push({x0:l(Ye)-.08,x1:l(Ye)+.08,z0:c(30.45)-.08,z1:c(30.45)+.08})}const Pt=[],ae=new Jt,$e=Fe("#bd542d",.93);for(const[Ye,Se,xe,ze]of[[-37.8,30.95,1.05,.85],[-48.15,29.15,1.15,1.5]])P("Jardinera inferior de concreto",xe,.22,ze,Ye,ke+.11,Se,X,!0),P("Tierra jardinera inferior",xe-.14,.025,ze-.14,Ye,ke+.23,Se,ee);it("Árbol florido de circulación R20",-37.8,30.95,4.1,2.2,!0),it("Árbol denso junto a Administración R20",-48.15,29.15,5.9,1.65,!1);for(const[Ye,Se,xe,ze]of[[-43.3,21.9,1.35,.8],[-44.7,22.4,.85,.85],[-42,20.7,1.1,.65]])P("Reparación de pavimento patio superior",xe,.012,ze,Ye,.017,Se,D);P("Marco de registro técnico R20",.74,.012,.56,-43.3,.024,21.9,T),P("Tapa de registro técnico R20",.66,.012,.48,-43.3,.032,21.9,X),L("Panel de circulación académica",-41,34.6,"Corredor inferior del campus. Las conexiones de la terraza superior se mantienen pendientes de referencia fotográfica."),L("Información de seguridad del desnivel",-45,31.35,"Utiliza las escaleras y pasamanos. Los bolardos separan las áreas de circulación.");const Ze=E("NPC corredor inferior R20",l(-39),ke,c(33.55));Ze.userData.photoReference="CAFETERIA-R13";const st=Fe("#ba9073",.9);S(Ze,.38,.51,.23,0,1.09,0,b);const qe=new Je(new Gn(.16,12,8),st);qe.position.y=1.5,Ze.add(qe);const dt=[];for(const Ye of[-1,1]){const Se=new Tt;Se.position.set(Ye*.105,.85,0),Se.userData.photoReference="CAFETERIA-R13",Ze.add(Se),S(Se,.16,.72,.18,0,-.36,0,T),S(Se,.18,.1,.24,0,-.76,.04,T),dt.push(Se),S(Ze,.12,.43,.13,Ye*.25,1.07,0,st)}oe.userData.animate=Ye=>{const Se=Ye*.001;Ze.position.x=l(-39+2.2*Math.sin(Se*.36)),Ze.rotation.y=Math.cos(Se*.36)>0?Math.PI/2:-Math.PI/2,dt[0].rotation.x=.32*Math.sin(Se*6),dt[1].rotation.x=-dt[0].rotation.x;for(let xe=0;xe<Pt.length;xe++)Pt[xe].rotation.z=.015*Math.sin(Se*1.2+xe)}}for(let b=0;b<8;b++)S(a,l(.45),.012,c(4.8),l(Pe+b*.75-2.625),-1.135,c(29),g.white);for(const b of[-8,14])for(let z=0;z<8;z++){const X=S(tt,l(2.6),.008,c(.43),l(b),-1.138,c(24.25+z*.83),g.white);X.name="Paso peatonal lateral R21"}const ce=-29,Le=-18.8,ve=24.35;te("Rampa junto al acceso 2",(ce+Le)/2,ve,c(2.2),l(Le-ce),-1.15,0,Math.PI/2,-1.27),F("Descanso inferior de la rampa frontal",Le+.9,ve,1.8,2.2,-1.15),S(He,l(2.3),1.03,c(3.25),l(ce-1.15),-.635,c(23.825),g.concrete),F("Descanso superior de la rampa frontal",ce-1.15,23.825,2.3,3.25,0,"brick"),S(He,l(2.3),.69,.16,l(ce-1.15),.345,c(25.45),g.blue,!0);for(const b of[8,-8]){const z=E("Zona de seguridad circular",l(-39),.022,c(b)),X=new Je(new Vs(4.3,64),Fe("#83b3a2"));X.rotation.x=-Math.PI/2,z.add(X);const D=new Je(new Zs(4.25,4.36,64),g.yellow);D.rotation.x=-Math.PI/2,D.position.y=.005,z.add(D);const T=A(z,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");T.rotation.x=-Math.PI/2}for(const b of[12,-13]){const z=de(-30.1,b,3.4,5.8,0);me(-30.5,b-1),me(-29.4,b+1),se(-30,b,0),Me(-32.9,b,Math.PI/2),A(z,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,l(-28.25),2,c(b),"#147faa",-Math.PI/2)}if(s){const{westX:b,blueX:z,recessStart:X,recessEnd:D,blueStart:T,doorX:V,doorZ:O,halfWidth:ee}=s,v=l(-31.8),_=V-v;F("Atrio de concreto de la entrada",(v+V)/(2*h),(X+D)/(2*u),_/h,(D-X)/u,0,"concrete");const P=l(3.6);F("Losetas grises bajo el pórtico",(V-P/2)/h,O/u,P/h,(2*ee+.36)/u,0,"tile");const I=E("Borde amarillo y rejilla frente al acceso");S(I,.065,.016,c(2.55),V-l(2.5),.016,O,g.yellow);const L=b-l(1.6);S(I,.58,.018,2*ee+.17,L,.014,O,g.stone);for(let Mt=0;Mt<9;Mt++)S(I,.021,.008,2*ee+.11,L-.25+Mt*.062,.026,O,g.black);const W=.18,J=b-l(2.6),Z=O-ee-.55,ge=T-.05,Ae=(Mt,Ut,mt,nt,Pt)=>F(Mt,(Ut+mt)/(2*h),(nt+Pt)/(2*u),(mt-Ut)/h,(Pt-nt)/u,W,"concrete");Ae("Vereda elevada izquierda",J,b,-c(19),Z),Ae("Vereda elevada derecha",J,b,ge,c(19)),Ae("Vereda elevada bajo el pórtico",b,z,ge,D);for(const[Mt,Ut]of[[-c(19),Z],[ge,c(19)]])S(a,.18,W+.012,Ut-Mt,J+.07,(W+.012)/2,(Mt+Ut)/2,g.yellow);for(const Mt of[Z,ge])S(a,b-J,.02,.12,(b+J)/2,W+.008,Mt,g.yellow);const ke=(z-l(.75))/h,rt=(T+(D-T)*.57)/u;de(ke,rt,1.1,2.3,W),se(ke,rt,W,!0,!1,2.68),me(ke-.2,rt+.72,W);for(const Mt of[.34,.82])Me((b-l(.75))/h,(T+(D-T)*Mt)/u,Math.PI/2,W)}{let Z=function(w,Y,ne,le,_e,Ie,Ve,Ge,Qe=!1){const lt=S(b,l(Y),ne,c(le),l(_e),Ie,c(Ve),Ge,Qe);return lt.name=w,lt},ge=function(w,Y,ne,le,_e,Ie){const Ve=le-ne,Ge=Ie-_e,Qe=(ne+le)/2,lt=(_e+Ie)/2;Z(w,.028,Ge,Ve,Y,lt,Qe,I,!0);for(const gt of[ne,le])Z("Montante de mampara",.075,Ge+.06,.065,Y+.018,lt,gt,V);for(const gt of[_e,Ie])Z("Marco horizontal",.075,.065,Ve,Y+.018,gt,Qe,V);Z("Travesaño negro superior",.06,.048,Ve,Y+.026,Ie-.56,Qe,V);for(const gt of[1.1,1.29])Z("Franja ámbar del vidrio",.014,.064,Ve-.1,Y+.029,gt,Qe,ee)},xe=function(w,Y,ne,le,_e){const Ie=new Tt;return Ie.name=w,Ie.position.set(l(Y),ne,c(le)),Ie.userData.campusAction=_e,b.add(Ie),Ie},ze=function(w,Y,ne,le,_e,Ie){const Ve=new Je(Y,ne);return Ve.name=w,Ve.position.set(l(le),_e,c(Ie)),Ve.castShadow=Ve.receiveShadow=!0,b.add(Ve),Ve},re=function(w,Y,ne=!1){Z("Mesa rectangular de cafetería",.72,.065,1.12,w,.76,Y,ne?P:D);for(const Ie of[-.27,.27])for(const Ve of[-.46,.46])Z("Pata metálica de mesa",.045,.72,.045,w+Ie,.36,Y+Ve,V);const le=l(-52+w),_e=c(3+Y);f.push({x0:le-.46,x1:le+.46,z0:_e-.46,z1:_e+.46});for(const Ie of[-1,1]){Z("Asiento de silla",.38,.09,.38,w+.74*Ie,.45,Y,P),xe("Asiento cafetería",w+.74*Ie,0,Y,{kind:"bench",title:"Sentarse · silla de cafetería",seatTop:.495,yaw:Ie>0?Math.PI/2:-Math.PI/2,range:1.2,priority:-1}),Z("Respaldo de silla",.065,.37,.39,w+.93*Ie,.68,Y,P);for(const Ve of[-.14,.14])for(const Ge of[-.14,.14])Z("Pata de silla",.032,.43,.032,w+.74*Ie+Ve,.22,Y+Ge,V)}},U=function(w,Y,ne,le,_e){Z(w,le,.36,_e,Y,.23,ne,_,!0),Z("Base rojiza de banca",le+.025,.08,_e+.025,Y,.04,ne,v),Z("Coronación rojiza de banca",le+.09,.075,_e+.09,Y,.4125,ne,v)};const b=E("Cafetería y caseta técnica",l(-52),0,c(3));b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="CAFE-R18";const z=Fe("#123b79",.96),X=Fe("#103366",.92),D=Fe("#898276",.96),T=Fe("#b7b7ac",.87),V=Fe("#242b30",.43,.52),O=Fe("#bfc4c5",.3,.72),ee=Fe("#ce8d36",.57),v=Fe("#843f36",.8),_=Fe("#a39c90",.96),P=Fe("#bda078",.82);P.name="Madera cafetería",P.userData.senatiSurface="wood";const I=new Xn({color:"#a9c1bf",metalness:0,roughness:.21,transparent:!0,opacity:.24,depthWrite:!1,side:kt,envMapIntensity:.8,clearcoat:.25});I.userData.senatiAuthored=!0;const L=Fe("#eeebe0",.9),W=Fe("#535753",.88),J=new jt({color:"#f0e5c7",emissive:"#fff0c8",emissiveIntensity:.65,roughness:.7});D.userData.senatiSurface="concrete",z.userData.senatiSurface="concrete",V.userData.senatiSurface="metal",_.userData.senatiSurface="concrete",F("Cafetería · piso y paso lateral",-52,3,7.6,12.2,0,"road"),F("Cafetería · terraza de concreto",-50.5,-5.65,10.1,6.5,0,"tile"),F("Salida posterior pasadizo R17",-55.05,7.55,1.75,2.3,0,"road"),F("Conexión posterior al patio R17",-54.8,9.18,1.95,1.05,0,"road"),Z("Muro superior rugoso del edificio lateral",5.9,2.75,.34,-.55,6.5,5.68,D),Z("Canto superior del edificio lateral",5.9,.25,.62,-.55,7.94,5.62,D);for(const w of[-2.95,-.85,1.25,2.35])Z("Pilar estructural izquierdo",.24,2.65,.48,w,6.47,5.42,D),Z("Viga estructural izquierda",1.72,.2,.36,w+.62,5.44,5.4,D);for(const w of[-1.9,.2,1.85])Z("Vano oscuro retranqueado nivel superior",1.32,1.54,.055,w,6.55,5.48,W);Z("Techo bajo continuo del pasadizo",5.75,.16,2.25,-.38,2.8,4.39,T);for(const w of[-2.25,-.65,.95])Z("Luz del pasadizo",.28,.035,.46,w,2.7,4.36,J);const Ae=Fe("#a7282b",.78,.15);for(const w of[1.75,2.15]){y(b,[l(w),.1,c(5.31)],[l(w),2.68,c(5.31)],.055,Ae);for(const Y of[.55,1.75,2.45])Z("Abrazadera contra incendios",.15,.085,.12,w,Y,5.31,Ae)}Z("Gabinete rojo pasadizo",.48,.83,.19,1.25,1.15,5.3,Ae),Z("Visor gabinete pasadizo",.31,.55,.025,1.25,1.15,5.19,I);const ke=A(b,`INFORMACIÓN
SEGURIDAD`,l(1),.68,l(.05),1.85,c(5.36),"#245184",Math.PI);ke.name="Panel de avisos del pasadizo",Z("Muro posterior de cafetería",.18,3.15,8.1,-2.4,1.575,-.95,W,!0),Z("Muro lateral derecho azul",4.75,3.15,.18,0,1.575,-5.03,z,!0),Z("Muro lateral del salón hacia pasillo",4.75,3.15,.18,0,1.575,3.12,X,!0),Z("Muro alto del corredor izquierdo",5,5.15,.3,-.05,2.575,5.65,D,!0),Z("Zócalo azul del corredor",5.05,1.05,.34,-.05,.525,5.46,z);for(const w of[-1.65,-.1,1.45]){Z("Ventana lateral del corredor",1.25,1.34,.06,w,1.83,5.44,I);for(const Y of[w-.625,w+.625])Z("Marco lateral del corredor",.065,1.44,.085,Y,1.83,5.39,V);for(const Y of[1.16,2.5])Z("Marco horizontal lateral",1.28,.065,.085,w,Y,5.39,V)}for(const[w,[Y,ne]]of[[-4.88,-3.72],[-3.67,-2.46],[-1.8,-.36],[-.31,1.13]].entries())ge("Mampara cafetería "+(w+1),2.42,Y,ne,.09,2.77);Z("Jamba azul central",.34,2.91,.66,2.44,1.455,-2.13,z,!0),Z("Inserto beige vertical de columna",.035,1.58,.29,2.635,1.25,-2.13,D),Z("Jamba azul derecha",.27,2.91,.32,2.44,1.455,-5.02,z,!0),Z("Jamba azul izquierda del acceso",.28,2.91,.24,2.44,1.455,3.11,z,!0);const rt=[];for(const w of[-1,1]){const Y=new Tt;Y.name="Puerta corredera de acceso "+w,Y.userData.photoReference="CAFETERIA-R13",b.add(Y);const ne=2.04+w*.43;S(Y,l(.045),2.5,c(.83),0,1.28,0,I);for(const le of[-.415,.415])S(Y,l(.085),2.59,c(.048),0,1.29,c(le),V);for(const le of[.035,2.54])S(Y,l(.085),.065,c(.86),0,le,0,V);for(const le of[1.1,1.29])S(Y,l(.052),.058,c(.77),0,le,0,ee);S(Y,l(.12),.38,.045,l(.04),1.22,c(-w*.31),O),Y.position.set(l(2.32),0,c(ne+w*.83)),rt.push({g:Y,z:ne,side:w})}const Mt={x0:l(-49.73),x1:l(-49.63),z0:c(4.18),z1:c(5.96)};let Ut=1,mt=null,nt=!1;b.userData.updateDoors=(w,Y)=>{const ne=!Y||Math.hypot((Y.x-l(-49.68))/h,(Y.z-c(5.04))/u)<2.05,le=mt===null?.03:Math.max(0,Math.min(.08,(w-mt)/1e3));mt=w,Ut=qs.clamp(Ut+(ne?1:-1)*le*2.7,0,1);for(const{g:_e,z:Ie,side:Ve}of rt)_e.position.z=c(Ie+Ve*.83*Ut);if(ne&&nt){const _e=f.indexOf(Mt);_e>=0&&f.splice(_e,1),nt=!1}else!ne&&Ut<.03&&!nt&&(f.push(Mt),nt=!0)},Z("Carril superior puertas",.14,.075,3.24,2.31,2.67,2.04,V),Z("Dintel de acceso",.16,.12,1.68,2.46,2.8,2.06,V),Z("Umbral sin desnivel",.48,.024,1.55,2.43,.012,2.01,O),Z("Marquesina azul frontal",.68,.78,10.55,2.69,3.1,.19,z),Z("Techo y volado de cafetería",5.83,.2,10.66,.04,3.43,.19,X),Z("Sofito claro del volado",.94,.12,10.46,2.5,2.71,.19,T),Z("Remate superior azul",.73,.075,10.59,2.69,3.53,.19,X);for(const w of[-4.77,4.72])Z("Luminaria exterior de marquesina",.19,.29,.38,3.09,3.23,w,D),Z("Difusor luminaria exterior",.05,.2,.29,3.2,3.22,w,J);for(const w of[-4.15,-2.1,.15,2.12,4.35])Z("Luminaria bajo marquesina",.32,.035,.48,2.53,2.63,w,J);const Pt=document.createElement("canvas");Pt.width=2048,Pt.height=192;const ae=Pt.getContext("2d");ae.clearRect(0,0,2048,192),ae.textAlign="center",ae.textBaseline="middle",ae.font="700 126px Arial",ae.lineJoin="round",ae.lineWidth=8,ae.strokeStyle="#102346",ae.fillStyle="#e6e2d5",ae.strokeText("CAFETERÍA",760,100,900),ae.fillText("CAFETERÍA",760,96,900);const $e=1300,it=96,Ze=69;ae.beginPath();for(let w=0;w<6;w++){const Y=w*Math.PI/3,ne=$e+Ze*Math.cos(Y),le=it+Ze*Math.sin(Y);w?ae.lineTo(ne,le):ae.moveTo(ne,le)}ae.closePath(),ae.fill(),ae.strokeStyle="#17396d",ae.lineWidth=14,ae.lineCap="square",ae.beginPath(),ae.moveTo($e+Ze*.45,it-Ze*.34),ae.lineTo($e-Ze*.3,it-Ze*.34),ae.lineTo($e-Ze*.42,it-Ze*.05),ae.lineTo($e+Ze*.42,it+Ze*.05),ae.lineTo($e+Ze*.3,it+Ze*.34),ae.lineTo($e-Ze*.45,it+Ze*.34),ae.stroke(),ae.font="700 108px Arial",ae.fillStyle="#e6e2d5",ae.strokeStyle="#102346",ae.lineWidth=7,ae.strokeText("SENATI",1660,100,620),ae.fillText("SENATI",1660,96,620);const st=new mn(Pt);st.colorSpace=Xt;const qe=new Je(new rn(c(10.2),.64),new jt({map:st,transparent:!0,depthWrite:!1,alphaTest:.08,roughness:.56,metalness:.35}));qe.name="Letrero CAFETERÍA · isotipo · SENATI",qe.position.set(l(3.043),3.1,c(.19)),qe.rotation.y=Math.PI/2,b.add(qe);const dt=document.createElement("canvas");dt.width=512,dt.height=48;const Ye=dt.getContext("2d");Ye.drawImage(Pt,0,0,512,48);const Se=(ie=Ye.getImageData(0,0,512,48))==null?void 0:ie.data;if(Se){let Ie=function(Ve,Ge,Qe,lt){const gt=[Ve,Ge,0],wt=[Qe,lt,0],Et=[Qe,lt,-le],ct=[Ve,Ge,-le];w.push(...gt,...wt,...Et,...gt,...Et,...ct)};const w=[],Y=c(10.2)/512,ne=.64/48,le=l(.055),_e=(Ve,Ge)=>Ve>=0&&Ve<512&&Ge>=0&&Ge<48&&Se[(Ge*512+Ve)*4+3]>110;for(let Ve=0;Ve<48;Ve++)for(let Ge=0;Ge<512;Ge++)if(_e(Ge,Ve)){const Qe=Ge*Y-c(10.2)/2,lt=Qe+Y,gt=.32-Ve*ne,wt=gt-ne;_e(Ge-1,Ve)||Ie(Qe,wt,Qe,gt),_e(Ge+1,Ve)||Ie(lt,gt,lt,wt),_e(Ge,Ve-1)||Ie(Qe,gt,lt,gt),_e(Ge,Ve+1)||Ie(lt,wt,Qe,wt)}if(w.length){const Ve=new Nt;Ve.setAttribute("position",new Rt(w,3)),Ve.computeVertexNormals();const Ge=new Je(Ve,new jt({color:"#c7c5bb",roughness:.65,side:kt}));Ge.name="Relieve tridimensional de letras cafetería",Ge.position.copy(qe.position),Ge.position.x+=le,Ge.rotation.y=Math.PI/2,Ge.castShadow=!0,b.add(Ge),qe.position.x+=le+.002}}for(const w of[-3.15,-.05]){const Y=Z("Cubierta inclinada posterior",4.25,.12,3.2,-.62,4.02,w,X);Y.rotation.x=.27;const ne=new hi;ne.moveTo(-c(1.55),0),ne.lineTo(c(1.55),0),ne.lineTo(c(1.55),.84),ne.closePath();const le=new Je(new wi(ne,{depth:l(.1),bevelEnabled:!1}),D);le.rotation.y=Math.PI/2,le.position.set(l(1.48),3.48,c(w)),b.add(le),le.name="Tímpano metálico de cubierta";for(let Ie=0;Ie<15;Ie++){const Ve=-1.45+Ie*.2,Ge=(1.55-Ve)*.27;Z("Nervadura de tímpano",.035,Ge,.038,1.59,3.48+Ge/2,w+Ve,V)}const _e=Z("Remate azul de cubierta",.14,.13,3.25,1.57,4.02,w,z);_e.rotation.x=.27}Z("Mostrador de atención",.72,1,3.8,-1.38,.5,-2.35,P,!0),Z("Encimera del mostrador",.86,.12,3.95,-1.38,1.06,-2.35,W),Z("Mueble del fondo",.27,1.92,2.8,-2.2,1.09,-2.5,W);for(const w of[-3.65,-2.55,-1.45])Z("Panel del menú interior",.055,.56,.95,-1.98,2.22,w,D);xe("Avisos del pasadizo",.25,0,4.85,{kind:"info",title:"Información del pasadizo",body:"Avisos de cafetería y seguridad. Consulta los canales oficiales.",range:1.05,priority:-2}),xe("Atención cafetería",-.5,0,-1.35,{kind:"vending",machine:"cafe",title:"Menú de cafetería",range:1.3,priority:-3});for(const w of[-3.65,-2.55,-1.45]){const Y=A(b,`CAFETERÍA
MENÚ VIRTUAL`,c(.84),.42,l(-1.95),2.22,c(w),"#26384a",Math.PI/2);Y.name="Menú sobre mostrador"}for(const[w,Y,ne]of[[1.55,"drink","#245b9f"],[.78,"snack","#56626a"]]){Z("Expendedora "+Y,.56,1.75,.66,-1.95,.875,w,Fe(ne,.82),!0),Z("Vidrio expendedora "+Y,.035,.94,.52,-1.64,1.15,w,I);for(let le=0;le<3;le++)for(let _e=0;_e<3;_e++)Z("Producto en vitrina",.075,.15,.1,-1.68,.82+le*.28,w-.17+_e*.17,[ee,L,z][(le+_e)%3]);Z("Bandeja de entrega",.045,.2,.43,-1.63,.31,w,V),xe("Comprar en expendedora "+Y,-1.3,0,w,{kind:"vending",machine:Y,title:Y==="drink"?"Expendedora de bebidas":"Expendedora de snacks",range:1.1,priority:-2})}new Qt(.51,.51,.1,16),new Qt(.045,.045,.75,10),re(.25,-3.65),re(.25,-.38);const M=Fe("#804e43",.94);M.userData.senatiSurface="concrete",Z("Pavimento rojizo de descanso",1.3,.035,3.3,4.05,.018,-6.45,M),Z("Pavimento rojizo de descanso · segundo tramo",2.1,.035,3.4,4.45,.018,-9.52,M),U("Murete frontal de terraza · piedra",4.95,-6.45,.55,3.3),U("Giro angular de banca",5.35,-8.1,1.35,.55),U("Banca continua derecha",5.75,-9.52,.55,2.84),U("Retorno lateral del murete",3.48,-10.95,4.54,.55);for(const w of[-5.25,-6.3,-7.35])xe("Banca arquitectónica R17",4.95,0,w,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});for(const w of[-8.85,-9.85])xe("Banca arquitectónica R17",5.75,0,w,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});xe("Banca arquitectónica R17",3.15,0,-10.95,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:Math.PI,range:1.2}),Z("Base azul bajo baranda del ventanal",.37,.26,3.5,3.48,.13,-2.25,z,!0);for(const w of[-.58,-1.7,-2.8,-3.9])Z("Poste acero inoxidable",.045,.69,.045,3.48,.605,w,O);Z("Pasamanos de acero inoxidable",.07,.06,3.5,3.48,.97,-2.25,O);for(const w of[.18,2.68])for(const Y of[-6.6,-9.2])re(w,Y,!0);for(const[w,Y,ne]of[[1.43,-7.9,3.2],[-.55,-8,2.2]]){Z("Mástil de sombrilla",.055,2.35,.055,w,1.175,Y,V);const le=[-ne/2,0,-ne/2,ne/2,0,-ne/2,ne/2,0,ne/2,-ne/2,0,ne/2,0,.4,0],_e=new Nt;_e.setAttribute("position",new Rt(le,3)),_e.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]),_e.computeVertexNormals();const Ie=new Je(_e,new jt({color:"#e7e2d1",roughness:.96,side:kt}));Ie.name="Sombrilla cuadrangular crema",Ie.position.set(l(w),2.35,c(Y)),Ie.castShadow=!0,b.add(Ie);for(const Ve of[-1,1])for(const Ge of[-1,1])y(b,[l(w),2.48,c(Y)],[l(w+Ve*ne/2),2.35,c(Y+Ge*ne/2)],.018,V);ze("Remate superior de sombrilla",new Gn(.05,8,6),L,w,2.8,Y)}Z("Jardinera rectangular integrada",.8,.025,1.1,6.1,.016,-5.05,Fe("#77664d",.96));const $=new fn(m,g.leaf,22),k=new Jt;for(let w=0;w<22;w++)k.position.set(l(6.1+(w%4-1.5)*.16),.11+w%3*.04,c(-5.5+Math.floor(w/4)*.18)),k.scale.set(.12,.13,.12),k.updateMatrix(),$.setMatrixAt(w,k.matrix);$.instanceMatrix.needsUpdate=!0,b.add($);for(const[w,Y,ne]of[[3.1,4.15,.66],[5.1,3.8,.62]])Z("Marco de registro técnico",ne,.016,.58,w,.009,Y,V),Z("Tapa de registro técnico",ne-.06,.018,.52,w,.017,Y,D);Z("Jardinera pequeña de la terraza",.65,.32,.93,3.62,.16,-5.25,v,!0);for(let w=0;w<6;w++){const Y=new Je(m,g.leaf);Y.name="Vegetación de jardinera cafetería",Y.position.set(l(3.62+(w%2-.5)*.24),.45+w%3*.035,c(-5.58+w*.13)),Y.scale.set(.16,.22,.13),b.add(Y)}for(const w of[-4.82,-4.29])Z("Papelera azul frente a cafetería",.37,.66,.38,3.03,.33,w,z,!0)}{let v=function(mt,nt,Pt,ae,$e,it,Ze,st,qe=!1){const dt=S(b,l(nt),Pt,c(ae),l($e),it,c(Ze),st,qe);return dt.name=mt,dt},rt=function(mt,nt,Pt,ae,$e,it,Ze,st="center"){const qe=document.createElement("canvas");qe.width=2048,qe.height=Math.round(2048*ae/Pt);const dt=qe.getContext("2d");dt.clearRect(0,0,qe.width,qe.height),dt.font="900 "+Math.round(qe.height*Ze)+"px Arial",dt.textAlign=st,dt.textBaseline="middle";const Ye=st==="left"?42:qe.width/2,Se=qe.height/nt.length;for(const[re,M]of nt.entries()){const U=Se*(re+.5);dt.fillStyle="#142741",dt.fillText(M,Ye+13,U+17,qe.width-85),dt.fillStyle="#a7a393",dt.fillText(M,Ye+6,U+8,qe.width-85),dt.fillStyle="#eee8d6",dt.fillText(M,Ye,U,qe.width-85)}const xe=new mn(qe);xe.colorSpace=Xt;const ze=new Je(new rn(c(Pt),ae),new pn({map:xe,transparent:!0,alphaTest:.08,depthWrite:!1}));ze.name=mt,ze.rotation.y=Math.PI/2,ze.position.set(l(.43),it,c($e)),b.add(ze)};const b=E("Escuela de Administración Industrial",l(-47.2),0,c(15.8));b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="ADMIN-R14";const z=Fe("#00469b",.88),X=Fe("#103478",.84);Fe("#8d8273",.94);const D=Fe("#9fa7a9",.38,.65),T=Fe("#e7e2cf",.54,.12),V=Fe("#b31d29",.52,.15),O=Fe("#20242a",.67),ee=Fe("#557d9b",.61,.15);F("Administración · vereda local",-50,15.8,8.8,12.2,0,"road");const _=[[-5.5,0],[5.5,0],[4.28,5.4],[4.15,6.18],[-4.62,6.18],[-4.72,5.78],[-5.36,5.42]],P=new hi;_.forEach(([mt,nt],Pt)=>Pt?P.lineTo(c(mt),nt):P.moveTo(c(mt),nt)),P.closePath();const I=new wi(P,{depth:l(.42),bevelEnabled:!1}),L=new Je(I,z);L.name="Muro azul principal trapezoidal",L.rotation.y=Math.PI/2,L.castShadow=L.receiveShadow=!0,b.add(L),f.push({x0:l(-47.2),x1:l(-46.78),z0:c(10.3),z1:c(21.3)}),v("Zócalo azul inferior",.44,.12,10.85,.2,.06,0,X);const W=new hi;for(let mt=0;mt<6;mt++){const nt=mt*Math.PI/3,Pt=c(.57*Math.cos(nt)),ae=.57*Math.sin(nt);mt?W.lineTo(Pt,ae):W.moveTo(Pt,ae)}W.closePath();const J=new Je(new wi(W,{depth:.075,bevelEnabled:!1}),T);J.name="Isotipo SENATI en relieve",J.rotation.y=Math.PI/2,J.position.set(l(.425),4.96,c(3.04)),J.castShadow=!0,b.add(J);const Z=document.createElement("canvas");Z.width=Z.height=256;const ge=Z.getContext("2d");ge.clearRect(0,0,256,256),ge.strokeStyle="#123478",ge.lineWidth=22,ge.lineCap="square",ge.lineJoin="miter",ge.beginPath();for(const[mt,[nt,Pt]]of[[190,76],[87,76],[65,117],[181,137],[159,180],[66,180]].entries())mt?ge.lineTo(nt,Pt):ge.moveTo(nt,Pt);ge.stroke();const Ae=new mn(Z);Ae.colorSpace=Xt;const ke=new Je(new rn(c(1.1),1.1),new pn({map:Ae,transparent:!0,alphaTest:.08,depthWrite:!1}));ke.name="Marca azul del isotipo",ke.rotation.y=Math.PI/2,ke.position.set(l(.425)+.079,4.96,c(3.04)),b.add(ke),rt("Texto SENATI",["SENATI"],3.1,.67,3.04,3.92,.81),rt("Texto Escuela de Administración Industrial",["Escuela de","Administración","Industrial"],5.55,2,-1.3,4.68,.29,"left"),v("Hueco oscuro bajo toldo",.045,.56,2.52,.435,2.15,1.9,O);for(const mt of[.95,1.9,2.85])v("Marco de ventana bajo toldo",.065,.59,.055,.46,2.15,mt,X);const Mt=v("Toldo azul inclinado",.75,.14,2.73,.82,2.48,1.9,ee);Mt.rotation.z=-.17;for(const mt of[.65,1.9,3.15])y(b,[l(.45),1.77,c(mt)],[l(1.16),2.42,c(mt)],.055,X);v("Gabinete rojo de extintor",.25,.87,.5,.55,1.15,-3.72,V),v("Hueco negro del gabinete",.025,.67,.35,.687,1.15,-3.72,O);const Ut=new Je(new Qt(.09,.09,.47,12),V);Ut.name="Extintor de la escuela",Ut.position.set(l(.7),1.12,c(-3.72)),b.add(Ut),v("Etiqueta del extintor",.03,.16,.14,.79,1.19,-3.72,T),v("Visor transparente del gabinete",.018,.68,.36,.81,1.15,-3.72,new Xn({color:"#c9d7df",roughness:.27,transparent:!0,opacity:.18,depthWrite:!1}));for(const mt of[-3.72,-4.15])v("Placa de seguridad",.03,.3,.22,.45,2.13,mt,T);v("Placa eléctrica lateral",.035,.37,.34,.45,2.34,4.32,D),v("Murete azul hacia cafetería",.43,.79,1.62,.2,.395,-6.28,z,!0),v("Remate del murete",.47,.06,1.66,.2,.82,-6.28,X);for(const mt of[.95,2.25,3.5])y(b,[l(mt),0,c(5.82)],[l(mt),.94,c(5.82)],.036,D);y(b,[l(.95),.94,c(5.82)],[l(3.5),.94,c(5.82)],.044,D);for(const mt of[2.3,-1.9])y(b,[l(-.12),6.16,c(mt)],[l(-.12),6.96,c(mt)],.035,D),v("Foco sobre fachada",.27,.18,.36,.02,6.98,mt,O),v("Difusor de foco",.025,.12,.27,.17,6.97,mt,T)}{let L=function(Se,xe,ze,re,M,U,$,k,w=!1){const[Y,ne]=I(M,$),le=S(b,l(xe),ze,c(re),Y,U,ne,k,w);return le.name=Se,le},W=function(Se,xe,ze=.035,re=ee){const[M,U]=I(Se[0],Se[2]),[$,k]=I(xe[0],xe[2]);return y(b,[M,Se[1],U],[$,xe[1],k],ze,re)},J=function(Se,xe,ze,re,M,U,$,k="#245583",w=Math.PI){const[Y,ne]=I(M,$),le=A(b,xe,c(ze),re,Y,U,ne,k,w);return le.name=Se,le},Z=function(Se,xe,ze,re,M,U){L(Se+" marco",M,U+.09,.065,xe,re,ze,D),L(Se+" vidrio",M-.08,U,.025,xe,re,ze-.048,P);for(let $=-M/2+.2;$<M/2;$+=.43)L("Montante ventana alta",.034,U,.035,xe+$,re,ze-.068,D)},$e=function(Se,xe,ze){for(let re=0;re<9;re++){const M=ze+(re+1)*Mt;L(Se+" · peldaño "+(re+1),ke,M,rt,Ae,M/2,xe+(re+.5)*rt,V),L("Nariz de peldaño",ke,.026,.045,Ae,M+.009,xe+re*rt+.025,O)}d.push({stairs:!0,x:l(Ae),z:c(xe+9*rt/2),rot:Math.PI,w:l(ke),run:c(9*rt),low:ze,high:ze+9*Mt})},it=function(Se,xe,ze,re){L(Se,ke,re,ze-xe,Ae,re/2,(xe+ze)/2,X),d.push({x0:l(Ae-ke/2),x1:l(Ae+ke/2),z0:c(xe),z1:c(ze),y:re})};const b=E("Patio interior junto a cafetería",l(-51.35),0,c(15.4));b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="PATIO-R15";const z=Fe("#888078",.96),X=Fe("#b8b4aa",.93),D=Fe("#343a3c",.84),T=Fe("#00469b",.88),V=Fe("#e6ac25",.81),O=Fe("#783d33",.81),ee=Fe("#aab2b6",.36,.65),v=Fe("#e5e1d5",.84);Fe("#776752",.98);const _=Fe("#4b773e",.94);z.userData.senatiSurface="concrete",X.userData.senatiSurface="concrete";const P=new Xn({color:"#607b83",roughness:.26,metalness:0,transparent:!0,opacity:.65,depthWrite:!1}),I=(Se,xe)=>[l(Se+51.35),c(xe-15.4)];F("Patio R15 · pavimento de concreto",-51.6,15.35,8,11.6,0,"road"),F("Acceso al patio R15",-51.35,9.65,5.9,2.2,0,"road"),L("Muro alto derecho de concreto",.25,5.8,10.9,-55.43,2.9,15.6,z,!0),L("Revestimiento interior del muro azul",.08,5.55,10.3,-47.29,2.775,15.75,z),L("Muro posterior izquierdo",3.48,5.68,.25,-49.08,2.84,21.08,z,!0),L("Muro posterior derecho",2.84,5.68,.25,-54,2.84,21.08,z,!0),L("Dintel posterior",1.76,3.16,.25,-51.72,4.1,21.08,z),F("Umbral posterior del patio",-51.72,21.61,1.7,1.24,0,"tile"),L("Fondo del acceso inferior",1.76,2.62,.16,-51.72,1.31,22.18,D,!0);for(const Se of[-52.56,-50.88])L("Lateral del vano posterior",.13,2.55,1.12,Se,1.275,21.65,T,!0);L("Marco superior acceso azul",1.82,.11,.18,-51.72,2.5,20.9,T),L("Losa superior y voladizo posterior",8.14,.24,2.55,-51.38,5.66,19.97,X),L("Canto superior de concreto",8.17,.47,.22,-51.38,5.82,18.7,z),L("Columna central blanca",.29,5.54,.29,-50.15,2.77,18.8,v,!0),L("Columna lateral del pórtico",.28,5.54,.28,-54.8,2.77,18.8,z,!0);for(const Se of[-53.9,-51.5,-49.15])L("Luminaria bajo losa",.35,.025,.2,Se,5.525,19.45,v);Z("Ventanal horizontal superior",-51.35,20.91,5.03,7.55,.47),Z("Ventanal inferior izquierdo",-49.1,20.91,2.2,3.15,.33),Z("Ventanal inferior derecho",-54.05,20.91,2.2,2.65,.33),L("Vierteaguas rojizo superior",7.7,.075,.12,-51.36,4.73,20.79,O);const ge=se(-48.62,10.65,.6,!1,!0,6.15);ge.name="Árbol central del patio R15";for(let Se=0;Se<7;Se++){const xe=new Je(m,_);xe.name="Follaje bajo del árbol",xe.scale.set(.52,.38,.52),xe.position.set(l(-48.62)+Math.cos(Se*2.4)*.62,3.95+Se%3*.28,c(10.65)+Math.sin(Se*2.4)*.52),xe.castShadow=!0,a.add(xe)}const Ae=-54.22,ke=1.55,rt=.29,Mt=.17,Ut=11.15,mt=Ut+9*rt,nt=mt+1.12,Pt=nt+9*rt,ae=18*Mt;$e("Tramo inferior",Ut,0),it("Descanso intermedio",mt,nt,9*Mt),$e("Tramo superior",nt,9*Mt),it("Descanso superior",Pt,19.35,ae);const Ze=Ae+ke/2+.11,st=.82,qe=[[Ut,0],[mt,9*Mt],[nt,9*Mt],[Pt,ae],[19.35,ae]];for(let Se=0;Se<qe.length-1;Se++){const[xe,ze]=qe[Se],[re,M]=qe[Se+1],U=new Je(Us(l(.2),c(re-xe),M+st,ze+st,0,0),T);U.name="Parapeto azul escalonado";const[$,k]=I(Ze,(xe+re)/2);U.position.set($,0,k),U.castShadow=U.receiveShadow=!0,b.add(U),W([Ze,ze+st,xe],[Ze,M+st,re],.063,O),f.push({x0:l(Ze-.1),x1:l(Ze+.1),z0:c(xe),z1:c(re)})}const dt=-55.14;for(let Se=0;Se<qe.length-1;Se++){const[xe,ze]=qe[Se],[re,M]=qe[Se+1];W([dt,ze+1,xe],[dt,M+1,re],.035),W([dt,ze+.78,xe],[dt,ze+1,xe],.027)}L("Protección final del descanso superior",ke,.96,.12,Ae,ae+.48,19.38,T,!0),L("Remate de la protección superior",ke,.075,.17,Ae,ae+1,19.38,O),L("Puerta superior cerrada",1.03,2.15,.12,-54.2,4.15,20.85,D),L("Marco superior azul",1.15,.1,.14,-54.2,5.25,20.82,T),L("Banco murete izquierdo",.57,.46,5.15,-47.87,.23,17,z,!0),L("Coronación rojiza del banco",.63,.085,5.18,-47.87,.505,17,O),L("Banco de fondo",2.75,.46,.6,-49.16,.23,20.44,z,!0),L("Asiento de fondo",2.79,.085,.64,-49.16,.505,20.44,O),L("Marco de comunicados",1.64,1.02,.08,-49.4,1.52,20.75,v),J("Cartelera COMUNICADOS",`COMUNICADOS
HORARIOS · AVISOS`,1.48,.88,-49.4,1.52,20.69,"#31577d");for(let Se=0;Se<6;Se++)L("Hoja de comunicado",.17,.18,.012,-49.98+Se*.21,1.31,20.676,v);L("Tablero azul bajo escalera",.075,1.18,1.63,-53.22,1.5,15.12,T);for(let Se=0;Se<8;Se++)L("Aviso en tablero azul",.02,.31,.24,-53.17,1.28+Math.floor(Se/4)*.44,14.53+Se%4*.37,v);const Ye=["#2459af","#deded7","#9fa4a5","#785343","#353a3d"];for(let Se=0;Se<5;Se++){const xe=12.9+Se*.46,ze=Fe(Ye[Se],.72);L("Contenedor reciclaje "+(Se+1),.43,.73,.4,-52.77,.365,xe,ze,!0),L("Tapa contenedor",.46,.12,.43,-52.77,.79,xe,ze),L("Etiqueta reciclaje",.016,.21,.23,-52.54,.45,xe,v)}J("Señal de salida del patio","SALIDA",.65,.34,-54.85,3.7,20.69,"#2c8054");for(const Se of[12.1,18.1])L("Canaleta de pavimento",4.1,.008,.038,-50.6,.012,Se,D)}{let I=function(re,M,U,$,k,w,Y,ne,le=!1){const _e=S(b,l(M),U,c($),l(k),w,c(Y),ne,le);return _e.name=re,_e},L=function(re,M,U,$){const k=new Tt;return k.name=re,k.position.set(l(M),0,c(U)),k.userData.campusAction=$,b.add(k),k},Mt=function(re,M,U,$,k,w=!1){const Y=new fn(ke,k,M);Y.name=w?"Flores anaranjadas":"Follaje irregular instanciado";for(let ne=0;ne<M;ne++){const le=ne*2.399963,_e=$*Math.sqrt((ne+.5)/M);Ae.position.set(U[0]+Math.cos(le)*_e,U[1]+Math.sin(ne*3.1)*$*.42,U[2]+Math.sin(le)*_e);const Ie=(w?.09:.31)*(1+ne%5*.12);Ae.scale.set(Ie*1.4,Ie,Ie*1.15),Ae.rotation.set(ne*.13,le,ne*.07),Ae.updateMatrix(),Y.setMatrixAt(ne,Ae.matrix)}return Y.instanceMatrix.needsUpdate=!0,Y.castShadow=!w,Y.receiveShadow=!0,Y.computeBoundingSphere(),re.add(Y),Y},Ut=function(re,M,U){const $=new Tt;$.name="Palmera de hojas tridimensionales",$.position.set(l(re),.53,c(M)),b.add($);const k=new Je(new Qt(.16,.25,U,10,10),P);k.position.y=U/2,k.castShadow=!0,$.add(k);const w=new fn(new Nr(.19,.025,4,10),P,Math.floor(U/.32));for(let ne=0;ne<w.count;ne++)Ae.position.set(0,.25+ne*.32,0),Ae.rotation.set(Math.PI/2,0,0),Ae.scale.setScalar(1.12-ne/w.count*.27),Ae.updateMatrix(),w.setMatrixAt(ne,Ae.matrix);w.instanceMatrix.needsUpdate=!0,$.add(w);const Y=new Tt;Y.position.y=U,$.add(Y),ge.push(Y);for(let ne=0;ne<12;ne++){const le=ne*Math.PI/6,_e=1.55+ne%3*.24,Ie=[],Ve=[];for(let lt=0;lt<=8;lt++){const gt=lt/8,wt=_e*gt,Et=.65*Math.sin(Math.PI*gt)-.75*gt*gt,ct=.27*Math.sin(Math.PI*gt)+.018;for(const yt of[-1,0,1])Ie.push(Math.cos(le)*wt+Math.sin(le)*yt*ct,Et+(yt===0?.065:0),Math.sin(le)*wt-Math.cos(le)*yt*ct);if(lt<8){const yt=lt*3;Ve.push(yt,yt+3,yt+1,yt+1,yt+3,yt+4,yt+1,yt+4,yt+2,yt+2,yt+4,yt+5)}}const Ge=new Nt;Ge.setAttribute("position",new Rt(Ie,3)),Ge.setIndex(Ve),Ge.computeVertexNormals();const Qe=new Je(Ge,new jt({color:ne%3===0?"#657942":"#3f6b35",roughness:.94,side:kt}));Qe.castShadow=!0,Y.add(Qe)}},Se=function(re,M,U,$){const k=new Tt;k.name=re,k.position.set(l(M),0,c(U)),k.rotation.y=$,b.add(k),S(k,.39,.52,.24,0,1.12,0,qe);const w=new Je(new Gn(.17,12,8),st);w.position.y=1.52,k.add(w);const Y=new Je(new Gn(.172,12,8,0,Math.PI*2,0,Math.PI*.52),Ye);Y.position.y=1.55,k.add(Y);const ne=[];for(const le of[-1,1]){const _e=new Tt;_e.position.set(le*.25,1.34,0),k.add(_e),S(_e,.12,.43,.13,0,-.21,0,st);const Ie=new Tt;Ie.position.set(le*.105,.86,0),k.add(Ie),S(Ie,.17,.72,.19,0,-.36,0,dt),S(Ie,.18,.11,.25,0,-.75,.03,V),ne.push(_e,Ie)}return k.traverse(le=>{le.isGroup&&(le.userData.photoReference="CAFETERIA-R13")}),{g:k,limbs:ne}};const b=E("Plaza cafetería · reconstrucción R16");b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="PLAZA-R16";const z=Fe("#00469b",.89),X=Fe("#898276",.97),D=Fe("#783e35",.83),T=Fe("#777f83",.83,.35),V=Fe("#252a2e",.68,.35),O=Fe("#b52630",.64,.25),ee=Fe("#d2aa4d",.88),v=Fe("#71654d",.96),_=Fe("#496b37",.94),P=Fe("#71604d",.98);X.userData.senatiSurface="concrete",z.userData.senatiSurface="concrete",T.userData.senatiSurface="metal",P.userData.senatiSurface="bark",I("Remate de cubierta del pasaje",1.05,.18,2.24,-55.1,2.81,7.55,T);const W=new hi;W.moveTo(c(0),0),W.lineTo(c(2.1),0),W.lineTo(c(2.1),.7),W.lineTo(0,2.42),W.closePath();const J=new Je(new wi(W,{depth:l(.12),bevelEnabled:!1}),z);J.name="Zócalo azul diagonal junto a cafetería",J.rotation.y=Math.PI/2,J.position.set(l(-54.36),0,c(11.12)),b.add(J),I("Jardinera azul frontal",.88,.58,1.52,-48.62,.29,10.65,z,!0),I("Tierra jardinera azul",.68,.035,1.32,-48.62,.6,10.65,v);const Z=a.getObjectByName("Árbol central del patio R15"),ge=[],Ae=new Jt,ke=new Gs(1,1),rt=Fe("#bc683f",.88);if(Z){const re=new Tt;re.name="Copa natural R16",Z.add(re),Mt(re,62,[0,5.55,0],1.65,_),Mt(re,26,[0,6.15,.12],1.55,rt,!0),ge.push(re),Z.traverse(M=>{M.isMesh&&M.material===g.trunk&&(M.material=P)})}I("Jardinera de palmeras",3.3,.48,4,-49.15,.24,-10.72,X,!0),I("Tierra de jardinera de palmeras",3.07,.055,3.75,-49.15,.505,-10.72,v),I("Borde de jardinera de palmeras",.14,.09,4,-47.45,.52,-10.72,D),Ut(-49.9,-11.6,7.8),Ut(-48.7,-9.55,6.65),Mt(b,42,[l(-48.55),2.1,c(-10.8)],.89,_),I("Edificio azul posterior terraza",1.35,4.55,6,-55.965,2.275,-6.55,z,!0),I("Zócalo beige edificio posterior",.36,1.15,6,-55.42,.575,-6.55,X),I("Remate superior edificio posterior",.65,.2,6.15,-55.36,4.59,-6.55,z);for(const re of[-8.45,-6.85,-5.25])I("Marco negro ventana posterior",.09,.9,.88,-55.24,3.25,re,V),I("Cristal ventana posterior",.035,.76,.72,-55.18,3.25,re,g.glass),I("Montante ventana posterior",.06,.78,.04,-55.15,3.25,re,V);for(let re=0;re<14;re++){const M=-9.4+re*.43;y(b,[l(-55.37),4.69,c(M)],[l(-55.37),5.05,c(M+.21)],.014,T),y(b,[l(-55.37),5.05,c(M+.21)],[l(-55.37),4.69,c(M+.43)],.014,T)}const mt=new Tt;mt.name="Árbol denso extremo derecho R17",mt.position.set(l(-49.55),.53,c(-12.1)),mt.userData.photoReference="CAFETERIA-R13",b.add(mt),y(mt,[0,0,0],[.14,4.5,.08],.17,P);for(let re=0;re<7;re++){const M=re*2.4,U=Math.cos(M),$=Math.sin(M);y(mt,[.1,2+re*.27,0],[U*1.1,4.4+re*.2,$*.85],.065,P),Mt(mt,23,[U*.85,4.5+re*.2,$*.7],.75,_)}const nt=new Tt;nt.name="Árbol posterior de ramas finas",nt.position.set(l(-54.4),0,c(-8.7)),nt.userData.photoReference="CAFETERIA-R13",b.add(nt),y(nt,[0,0,0],[.18,3.75,0],.1,P);for(let re=0;re<11;re++){const M=re*2.399963,U=Math.cos(M),$=Math.sin(M),k=2.15+re*.12;y(nt,[.1,k,0],[U*.95,k+1.2,$*.82],.035,P);for(let w=0;w<3;w++)y(nt,[U*.67,k+.82,$*.57],[U*(1.1+w*.12)+$*.24,k+1.25+w*.15,$*(1+w*.08)-U*.24],.015,P)}F("Plataforma industrial junto a cafetería",-53.48,-14.65,4.8,11,0,"road"),I("Cerramiento posterior industrial",.2,3.4,10.6,-55.15,1.7,-14.75,X,!0);const Pt=I("Cubierta industrial inclinada",3.25,.15,10.7,-53.57,4.04,-14.75,T);Pt.rotation.z=.09;for(const re of[-19.8,-16.45,-13.1,-9.75])I("Columna metálica industrial",.17,3.8,.17,-52.05,1.9,re,V,!0),I("Viga transversal industrial",3.14,.16,.17,-53.5,3.76,re,V);I("Viga longitudinal industrial",.18,.27,10.55,-52.05,3.74,-14.75,V);const ae=new fn(x,T,18);ae.name="Nervaduras de cerramiento metálico";for(let re=0;re<18;re++)Ae.position.set(l(-49)+2.78,1.4,c(-15)-1.25+re*.147),Ae.scale.set(.065,2.57,.035),Ae.rotation.set(0,0,0),Ae.updateMatrix(),ae.setMatrixAt(re,Ae.matrix);ae.instanceMatrix.needsUpdate=!0,ae.receiveShadow=!0,b.add(ae);const $e=A(b,`SEGURIDAD INDUSTRIAL
USAR EPP
ACCESO AUTORIZADO`,.94,.72,l(-49)+2.83,2.32,c(-15),"#345c80",Math.PI/2);$e.name="Cartel de seguridad industrial",L("Información de seguridad industrial",-45.65,-15,{kind:"info",title:"Seguridad industrial",body:"En los talleres, utiliza el equipo de protección indicado y sigue las instrucciones del responsable. Simulación educativa.",range:1.4,priority:-2}),I("Banca de descanso industrial",.55,.45,2.5,-45.7,.225,-17.2,X,!0),I("Asiento banca industrial",.58,.08,2.53,-45.7,.49,-17.2,D);for(const re of[-17.95,-17.2,-16.45])L("Asiento descanso industrial",-45.7,re,{kind:"bench",title:"Sentarse · banca exterior",seatTop:.53,yaw:-Math.PI/2,range:1.35});F("Vereda elevada cafetería R16",-44.9,-.5,1,8.7,.13,"road");for(const[re,M]of[[-3.65,2.2],[2.7,2.25]])I("Bordillo amarillo de vereda",.12,.13,M,-44.38,.065,re,ee);const it=new Tt;it.name="Hidrante rojo cafetería",it.position.set(l(-44.75),0,c(4.1)),b.add(it);for(const[re,M,U,$]of[[.23,.25,.12,.06],[.12,.14,.95,.59],[.18,.15,.16,1.12]]){const k=new Je(new Qt(re,M,U,16),O);k.position.y=$,k.castShadow=!0,it.add(k)}for(const re of[-1,1]){const M=new Je(new Qt(.1,.1,.18,12),O);M.rotation.z=Math.PI/2,M.position.set(re*.19,.82,0),it.add(M)}f.push({x0:l(-44.75)-.24,x1:l(-44.75)+.24,z0:c(4.1)-.24,z1:c(4.1)+.24}),L("Hidrante · información",-44.2,4.1,{kind:"info",title:"Hidrante contra incendios",body:"Equipo de emergencia. No manipular sin autorización y capacitación.",range:1.25});for(const re of a.children.filter(M=>M.name==="Zona de seguridad circular")){const M=re.children.find(k=>{var w;return((w=k.geometry)==null?void 0:w.type)==="CircleGeometry"}),U=re.children.find(k=>{var w;return((w=k.geometry)==null?void 0:w.type)==="RingGeometry"});M&&(M.material=Fe("#679b89",.94)),U&&(U.material=ee);const $=re.children.find(k=>{var w;return((w=k.geometry)==null?void 0:w.type)==="PlaneGeometry"});if($){re.remove($),$.geometry.dispose(),(Ne=$.material.map)==null||Ne.dispose(),$.material.dispose();const k=document.createElement("canvas");k.width=1024,k.height=512;const w=k.getContext("2d");w.clearRect(0,0,1024,512),w.fillStyle="#f0f0e8",w.textAlign="center",w.textBaseline="middle",w.font="bold 156px Arial",w.fillText("ZONA",512,156,940),w.fillText("SEGURA",512,345,940);const Y=new mn(k);Y.colorSpace=Xt;const ne=new Je(new rn(5.45,2.72),new pn({map:Y,transparent:!0,alphaTest:.1,depthWrite:!1}));ne.name="Pintura ZONA SEGURA",ne.position.y=.012,ne.rotation.x=-Math.PI/2,ne.rotateZ(Math.PI/2),re.add(ne)}}for(let re=0;re<5;re++)L("Reciclaje "+re,-52.25,12.9+re*.46,{kind:"recycle",title:"Separar residuos",range:1,priority:-2});L("Panel de comunicados",-49.4,19.45,{kind:"info",title:"Comunicados de Administración Industrial",body:"Consulta los avisos y horarios en los canales oficiales de tu escuela. Panel de simulación.",range:1.35,priority:-2});for(const re of[15.5,17,18.5])L("Banco patio",-47.87,re,{kind:"bench",title:"Sentarse · banco del patio",seatTop:.55,yaw:Math.PI/2,range:1.4});const Ze=E("Relieve lejano de Lima R16",l(-187),-1.3,0);Ze.userData.visualOnly=!0;for(let re=0;re<2;re++){const M=[],U=[];for(let Y=0;Y<=90;Y++){const ne=-160+Y*320/90,le=12+5*Math.sin(Y*.17+re)+2.5*Math.cos(Y*.34)+1.4*Math.sin(Y*.69);if(M.push(-re*26,0,c(ne),-re*26-l(6+5*Math.sin(Y*.45)),Math.max(4,le+re*6),c(ne)),Y<90){const _e=Y*2;U.push(_e,_e+1,_e+2,_e+1,_e+3,_e+2)}}const k=new Nt;k.setAttribute("position",new Rt(M,3)),k.setIndex(U),k.computeVertexNormals();const w=new Je(k,new jt({color:re?"#a6a8ae":"#92969e",roughness:1,side:kt}));Ze.add(w)}const st=Fe("#ba8e6b",.85),qe=Fe("#145395",.87),dt=Fe("#26323d",.89),Ye=Fe("#3a3029",.94),xe=Se("NPC atención de cafetería",-54.02,.3,Math.PI/2),ze=Se("NPC estudiante del patio",-45.3,.1,0);a.userData.tickCafeR16=(re,M)=>{var w,Y,ne;(ne=(w=a.getObjectByName("Cafetería y caseta técnica"))==null?void 0:(Y=w.userData).updateDoors)==null||ne.call(Y,re,M);const U=re*.001;for(let le=0;le<ge.length;le++)ge[le].rotation.z=.022*Math.sin(U*1.15+le),ge[le].rotation.x=.013*Math.cos(U*.92+le);xe.limbs[0].rotation.x=-.2-.18*Math.sin(U*2);const $=U*.42;ze.g.position.z=c(.4+1.65*Math.sin($)),ze.g.rotation.y=Math.cos($)>0?0:Math.PI;const k=.45*Math.sin(U*7);ze.limbs[0].rotation.x=k,ze.limbs[1].rotation.x=-k,ze.limbs[2].rotation.x=-k,ze.limbs[3].rotation.x=k}}const we=E("Caseta con puertas grises y avisos",l(-28.7),0,c(16.2));S(we,4.3,2.8,3.1,0,1.4,0,g.white),S(we,4.5,.16,3.3,0,2.9,0,g.white);for(const b of[-.8,.8])S(we,.04,2.25,1.3,-2.17,1.16,b,g.stone),A(we,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,b,"#9b7625",-Math.PI/2);const et=E("ETI y patio de circulación R19");et.userData.photoReference="CAFETERIA-R13",et.userData.visualRevision="ETI-R19",et.userData.accessRevision="ETI-ACCESS-R19.3";{let I=function(pe,Ke,ut,xt,ht,Ct,At,Gt,Ot=!1){const Vt=S(et,l(Ke),ut,c(xt),l(ht),Ct,c(At),Gt,Ot);return Vt.name=pe,Vt},L=function(pe,Ke,ut,xt){const ht=new Tt;return ht.name=pe,ht.position.set(l(Ke),0,c(ut)),ht.userData.campusAction={kind:"info",title:pe,body:xt,range:1.45,priority:-2},et.add(ht),ht},W=function(pe,Ke,ut,xt=et){const ht=new fn(x,ut,Ke.length);ht.name=pe;for(let Ct=0;Ct<Ke.length;Ct++){const[At,Gt,Ot,Vt,$t,Kt]=Ke[Ct];P.position.set(l(At),Gt,c(Ot)),P.scale.set(l(Vt),$t,c(Kt)),P.rotation.set(0,0,0),P.updateMatrix(),ht.setMatrixAt(Ct,P.matrix)}return ht.instanceMatrix.needsUpdate=!0,ht.computeBoundingSphere(),ht.castShadow=ht.receiveShadow=!0,xt.add(ht),ht},Z=function(pe,Ke){const ut=new Tt;ut.name=Ke,ut.userData.photoReference="CAFETERIA-R13",J.add(ut),S(ut,l(5.5),2.65,c(2.7),0,pe+1.325,0,b,pe===0);for(const xt of[-1.37,1.37]){const ht=[];for(let Ct=0;Ct<28;Ct++)ht.push([-2.61+Ct*.193,pe+1.33,xt,.055,2.39,.085]);W("Corrugado longitudinal de acero",ht,b,ut)}for(const xt of[-2.77,2.77])for(const ht of[-1.31,1.31])S(ut,l(.12),2.69,c(.13),l(xt),pe+1.325,c(ht),z);for(const xt of[-1.37,1.37])for(const ht of[.09,2.55])S(ut,l(5.6),.15,c(.12),0,pe+ht,c(xt),z);for(const xt of[-.67,.67]){S(ut,l(.06),2.35,c(1.23),l(2.78),pe+1.33,c(xt),b);for(const ht of[.28,2.35])S(ut,l(.1),.16,c(.21),l(2.83),pe+ht,c(xt),z);for(const ht of[-.36,.36])S(ut,l(.09),2.09,c(.045),l(2.85),pe+1.32,c(xt+ht),g.steel);S(ut,l(.12),.07,c(.28),l(2.91),pe+1.14,c(xt),z)}for(const xt of[-2.55,2.55])for(const ht of[-1.15,1.15])S(ut,l(.35),.15,c(.35),l(xt),pe+.075,c(ht),z);return ut},Ae=function(pe,Ke,ut,xt,ht,Ct,At,Gt,Ot=!1){const Vt=S(ge,l(Ke),ut,c(xt),l(ht),Ct,c(At),Gt,Ot);return Vt.name=pe,Vt},dt=function(pe,Ke){const ut=[];for(let xt=0;xt<=Ke+.001;xt+=.25)ut.push([xt,1.2,0,.035,2.38,.035]);for(let xt=.15;xt<2.4;xt+=.27)ut.push([Ke/2,xt,0,Ke,.028,.035]);W("Malla negra cuadriculada",ut,z,pe),S(pe,l(Ke),.075,.065,l(Ke/2),2.43,0,z),S(pe,l(Ke),.075,.065,l(Ke/2),.08,0,z)},ne=function(pe,Ke,ut,xt,ht,Ct=0){const At=E(pe,l(Ke),Ct,c(ut));At.userData.photoReference="CAFETERIA-R13";const Gt=Fe(xt,.65,.18),Ot=new Qt(.36,.36,.19,16);S(At,1.9,.28,ht,0,.62,0,z,!0),S(At,1.83,1.5,1.55,0,1.49,-ht/2+.79,Gt),S(At,1.56,.62,.035,0,1.79,-ht/2-.002,g.glass);for(const $t of[-1,1]){S(At,.035,.57,1.05,$t*.926,1.8,-ht/2+.78,g.glass);for(const Kt of[-ht/2+.82,ht/2-.92]){const In=new Je(Ot,O);In.rotation.z=Math.PI/2,In.position.set($t*.94,.36,Kt),At.add(In);const nr=new Je(new Qt(.17,.17,.205,12),b);nr.rotation.z=Math.PI/2,nr.position.copy(In.position),At.add(nr)}S(At,.31,.18,.05,$t*.66,.69,ht/2+.02,V)}const Vt=ht-1.64;S(At,1.9,.15,Vt,0,.91,.76,Gt);for(const $t of[-1,1])for(let Kt=0;Kt<5;Kt++)S(At,.045,.055,Vt,$t*.92,1.2+Kt*.32,.76,Gt);for(const $t of[-1,1])for(const Kt of[-.7,.75,ht/2-.1])S(At,.065,1.72,.065,$t*.93,1.75,Kt,b);for(let $t=0;$t<6;$t++)S(At,1.88,.06,.065,0,1.12+$t*.29,ht/2-.055,Gt);for(const $t of[-.93,0,.93])S(At,.065,1.74,.07,$t,1.74,ht/2-.07,b);return S(At,1.98,.12,.14,0,.48,ht/2+.09,z),At};const b=Fe("#737d80",.84,.34),z=Fe("#292f34",.82,.25),X=Fe("#d9d9d3",.94),D=Fe("#16447b",.9),T=Fe("#898276",.96),V=Fe("#a32d38",.83),O=Fe("#292b2c",.96),ee=Fe("#a98054",.96),v=Fe("#3f6136",.95),_=Fe("#d2aa4d",.92);for(const pe of[X,T,D])pe.userData.senatiSurface="concrete";b.userData.senatiSurface="metal";const P=new Jt,J=E("Contenedor gris de apoyo",l(-49),0,c(-15));J.userData.photoReference="CAFETERIA-R13",Z(0,"Contenedor inferior R19"),Z(2.65,"Contenedor superior R19");const ge=E("Escuela de Tecnologías de la Información",l(-46.3),0,c(-23.5));ge.userData.photoReference="CAFETERIA-R13",ge.userData.visualRevision="ETI-R19",F("Planta baja ETI y acceso",-46.3,-23.5,5.7,9.5,0,"road"),F("Galería peatonal y estacionamiento ETI",-43.25,-23.85,2.5,8.6,0,"road"),Ae("Muro frontal ETI soporte del banner",5.65,6.18,.25,0,3.09,4.62,D,!0),Ae("Muro posterior ETI",5.65,6.18,.24,0,3.09,-4.62,X,!0),Ae("Muro izquierdo ETI",.25,6.18,9.05,-2.72,3.09,0,X,!0),Ae("Losa entre niveles ETI",5.67,.23,9.32,0,3.1,0,X),Ae("Fachada superior blanca ETI",.2,2.84,9.25,2.73,4.63,0,X);for(const[pe,Ke]of[[-3.25,2.65],[1.95,5.05]])Ae("Muro retranqueado planta inferior",.2,2.88,Ke,1.95,1.44,pe,T,!0);for(const pe of[-4.42,0,4.39])Ae("Pilar inferior ETI",.25,3,.25,2.65,1.5,pe,X,!0);Ae("Dintel acceso ETI",.3,.4,1.48,1.95,2.68,-1.25,D);const ke=new Xn({color:"#526c76",roughness:.27,transparent:!0,opacity:.75,depthWrite:!1});for(let pe=0;pe<7;pe++){const Ke=-3.75+pe*1.25;Ae("Marco ventana superior ETI "+(pe+1),.065,1.55,1.12,2.86,4.73,Ke,z),Ae("Vidrio ventana superior ETI",.035,1.4,.96,2.905,4.73,Ke,ke),Ae("Montante ventana ETI",.06,1.42,.05,2.94,4.73,Ke,z)}Ae("Jardinera longitudinal ETI",.57,.4,8.85,2.96,3.61,0,X),Ae("Tierra de jardinera ETI",.43,.045,8.7,2.99,3.83,0,ee);const rt=new fn(m,v,60);rt.name="Vegetación jardinera segundo nivel";for(let pe=0;pe<60;pe++)P.position.set(l(2.98)+(pe%2-.5)*.13,3.95+pe%3*.05,c(-4.22+pe*.143)),P.scale.set(.17,.22,.15),P.rotation.set(pe*.27,pe*.41,0),P.updateMatrix(),rt.setMatrixAt(pe,P.matrix);rt.instanceMatrix.needsUpdate=!0,rt.computeBoundingSphere(),ge.add(rt);const Mt=Ae("Cubierta metálica inclinada ETI",6.12,.17,9.78,0,6.29,0,D);Mt.rotation.z=-.065;const Ut=Ae("Alero sobresaliente ETI",6.16,.16,.35,0,6.29,4.84,z);Ut.rotation.z=-.065;const mt=document.createElement("canvas");mt.width=1024,mt.height=1280;const nt=mt.getContext("2d");nt.fillStyle="#071c3b",nt.fillRect(0,0,1024,1280),nt.fillStyle="#092a56",nt.fillRect(0,0,1024,800);for(let pe=0;pe<9;pe++){const Ke=32+pe*113;nt.fillStyle=pe%2?"#123d6c":"#0a2449",nt.fillRect(Ke,45,86,650);for(let ut=0;ut<19;ut++)nt.fillStyle=(ut+pe)%4===0?"#45b8ed":"#1a5589",nt.fillRect(Ke+8,70+ut*30,65,4),nt.fillStyle="#7ed0f4",nt.fillRect(Ke+13,75+ut*30,5,5)}nt.fillStyle="#e5edf5",nt.textAlign="left",nt.font="bold 58px Arial",nt.fillText("ETI",735,90,230),nt.font="bold 44px Arial",nt.fillText("SENATI",735,145,255),nt.beginPath();for(let pe=0;pe<6;pe++){const Ke=pe*Math.PI/3,ut=678+38*Math.cos(Ke),xt=91+38*Math.sin(Ke);pe?nt.lineTo(ut,xt):nt.moveTo(ut,xt)}nt.closePath(),nt.fill(),nt.strokeStyle="#12355c",nt.lineWidth=8,nt.beginPath(),nt.moveTo(695,76),nt.lineTo(667,76),nt.lineTo(660,90),nt.lineTo(695,96),nt.lineTo(688,108),nt.lineTo(662,108),nt.stroke(),nt.fillStyle="#06152b",nt.fillRect(0,520,1024,285),nt.fillStyle="#f2f4f4",nt.font="bold 62px Arial";for(const[pe,Ke]of["ESCUELA DE","TECNOLOGÍAS DE","LA INFORMACIÓN"].entries())nt.fillText(Ke,50,598+pe*72,930);nt.fillStyle="#07529a",nt.fillRect(0,805,1024,305),nt.fillStyle="#93b9d8";for(let pe=0;pe<10;pe++)for(let Ke=0;Ke<2;Ke++)nt.fillRect(54+Ke*492,844+pe*22,250+pe*71%150,3);nt.fillStyle="#e7e9e6",nt.fillRect(0,1110,1024,170),nt.fillStyle="#8d9ca9";for(let pe=0;pe<5;pe++)nt.fillRect(70+pe*192,1180,85,8);const Pt=new mn(mt);Pt.colorSpace=Xt;const ae=new Je(new rn(l(5.4),5.94),new pn({map:Pt}));ae.name="Banner institucional ETI R19",ae.position.set(0,3.1,c(4.76)),ge.add(ae),L("Información Escuela de Tecnologías de la Información",-43,-19.1,"Escuela de Tecnologías de la Información (ETI) · SENATI. Consulta la oferta académica vigente en los canales oficiales. El banner reproduce únicamente el texto identificable en la referencia."),L("Acceso planta baja ETI",-43,-24.75,"Acceso al espacio de recepción recreado. Las aulas superiores no se modelan sin fotografías adicionales.");const $e={x:-39,z:-25,w:5.5,run:4,low:-1.15,high:0},it=E("Rampa continua de acceso industrial R19.3",l($e.x),0,c($e.z));it.userData.photoReference="CAFETERIA-R13",it.userData.accessRevision="ETI-ACCESS-R19.3",it.rotation.y=Math.PI;const Ze=l($e.w),st=c($e.run),qe=new Je(Us(Ze,st,$e.low,$e.high,-1.3,-1.3),T);qe.name="Pavimento transitable de acceso ETI",qe.receiveShadow=!0,it.add(qe),d.push({ramp:!0,x:l($e.x),z:c($e.z),rot:Math.PI,w:Ze,run:st,low:$e.low,high:$e.high});for(const pe of[-1,1]){const Ke=pe*(Ze/2+.07),ut=new Je(Us(.14,st,$e.low+.16,$e.high+.16,-1.3,-1.3),T);ut.name="Bordillo lateral rampa ETI",ut.position.x=Ke,ut.receiveShadow=!0,it.add(ut),R(it,[Ke,$e.low,st/2],[Ke,$e.high,-st/2]);const xt=l($e.x)-Ke;f.push({x0:xt-.075,x1:xt+.075,z0:c(-27),z1:c(-23)})}const Ye=E("Reja junto a los contenedores",l(-43.55),0,c(-20.5));Ye.userData.photoReference="CAFETERIA-R13",dt(Ye,1.35),S(Ye,l(1.35),.1,c(.1),l(.675),.08,0,z,!0);for(const pe of[-42.05,-35.95])I("Columna de portón central",.16,2.65,.16,pe,1.325,-20.5,z,!0);const Se=E("Portón abierto de paso al taller",l(-42.05),0,c(-20.5)),xe=E("Portón abierto de paso al taller",l(-35.95),0,c(-20.5));for(const pe of[Se,xe])pe.userData.photoReference="CAFETERIA-R13",dt(pe,2.85);Se.rotation.y=Math.PI/2,xe.rotation.y=Math.PI/2;for(const pe of[-42.05,-35.95])f.push({x0:l(pe)-.05,x1:l(pe)+.05,z0:c(-23.35),z1:c(-20.5)});L("Portón de acceso industrial",-41,-19.4,"Portón mantenido abierto para el recorrido. Circula por la zona central y respeta la señalización. En el campus real, el acceso a talleres depende del personal autorizado.");const ze=E("Zona de seguridad ETI R19",l(-43),.023,c(-17));ze.userData.photoReference="CAFETERIA-R13";const re=new Je(new Vs(Math.min(l(1.13),c(1.13)),48),Fe("#679b89",.94));re.rotation.x=-Math.PI/2,ze.add(re);const M=Math.min(l(1.13),c(1.13)),U=new Je(new Zs(M-.08,M+.025,48),_);U.rotation.x=-Math.PI/2,U.position.y=.003,ze.add(U);const $=document.createElement("canvas");$.width=512,$.height=256;const k=$.getContext("2d");k.clearRect(0,0,512,256),k.font="bold 80px Arial",k.textAlign="center",k.textBaseline="middle",k.fillStyle="#f4f2e8",k.fillText("ZONA",256,79,480),k.fillText("SEGURA",256,176,480);const w=new mn($);w.colorSpace=Xt;const Y=new Je(new rn(M*1.65,M*.85),new pn({map:w,transparent:!0,alphaTest:.1,depthWrite:!1}));Y.rotation.x=-Math.PI/2,Y.rotation.z=Math.PI,Y.position.y=.007,ze.add(Y),ne("Camión blanco de carga con rejillas",-34.1,-18.1,"#d4d3cb",5.5),ne("Vehículo azul detrás del portón",-43,-26.65,"#315674",2.65);const le=E("Carretilla de carga R19",l(-32.4),0,c(-18.2));le.userData.photoReference="CAFETERIA-R13",S(le,.82,.095,1.15,0,.19,0,z,!0);for(const pe of[-1,1])for(const Ke of[-.43,.43]){const ut=new Je(new Qt(.11,.11,.08,10),O);ut.rotation.z=Math.PI/2,ut.position.set(pe*.35,.11,Ke),le.add(ut)}y(le,[.34,.24,.5],[.34,1.05,.5],.032,b),y(le,[-.34,.24,.5],[-.34,1.05,.5],.032,b),y(le,[-.34,1.05,.5],[.34,1.05,.5],.032,b);for(let pe=0;pe<3;pe++)for(let Ke=0;Ke<2;Ke++)S(le,.35,.32,.52,(Ke-.5)*.37,.4+pe*.32,-.04,ee),S(le,.045,.012,.52,(Ke-.5)*.37,.565+pe*.32,-.04,T);L("Zona de carga y descarga",-35.65,-16.3,"Zona de carga recreada. Mantén libre el carril central y evita el área de maniobra. Vehículos estacionados de ambientación, no conducibles."),F("Vereda de carga ETI R19",-31.8,-18.65,1.65,7.15,.12,"brick");for(const pe of[-15.45,-21.6])I("Bordillo amarillo vereda ETI",.12,.12,1.2,-32.67,.06,pe,_);const _e=[];for(let pe=0;pe<18;pe++)_e.push([-32.65,.017,-14.4+pe*.08,.38,.02,.035]);W("Rejilla de drenaje ETI",_e,z);const Ie=a.children.find(pe=>pe.name==="Árbol de tronco blanqueado"&&Math.abs(pe.position.x-l(-30))<.2&&Math.abs(pe.position.z-c(-13))<.2);if(Ie){const pe=new Tt;pe.name="Copa irregular ETI",pe.userData.photoReference="CAFETERIA-R13",Ie.add(pe);const Ke=new fn(m,v,85);for(let ut=0;ut<85;ut++){const xt=ut*2.399963,ht=1.6*Math.sqrt((ut+.5)/85);P.position.set(Math.cos(xt)*ht,4+Math.sin(ut*2.1)*.72,Math.sin(xt)*ht),P.scale.set(.31+ut%4*.055,.29,.36),P.rotation.set(ut*.18,xt,0),P.updateMatrix(),Ke.setMatrixAt(ut,P.matrix)}Ke.instanceMatrix.needsUpdate=!0,Ke.computeBoundingSphere(),Ke.castShadow=!0,pe.add(Ke),Ie.userData.etiCrown=pe}const Ve=se(-30,-14.8,.02,!0,!1,7.2);Ve.name="Palmera alta junto a ETI R19",Ve.userData.photoReference="CAFETERIA-R13";const Ge=E("Farola doble patio ETI",l(-36),0,c(-22));Ge.userData.photoReference="CAFETERIA-R13",y(Ge,[0,0,0],[0,5.7,0],.055,b);for(const pe of[-1,1])y(Ge,[0,5.3,0],[pe*.95,5.85,0],.038,b),S(Ge,.3,.085,.16,pe*.95,5.85,0,X);for(let pe=0;pe<3;pe++)y(et,[l(-50),5.8+pe*.45,c(-24.5)],[l(-28),5.6+pe*.45,c(-24.5)],.009,z);const Qe=E("NPC mantenimiento ETI R19",l(-35.35),0,c(-15.65));Qe.userData.photoReference="CAFETERIA-R13";const lt=Fe("#e56d22",.89),gt=Fe("#aa795b",.9),wt=Fe("#e9d99a",.85);S(Qe,.39,.52,.24,0,1.08,0,lt),S(Qe,.41,.075,.25,0,1.04,0,wt);for(const pe of[-.11,.11])S(Qe,.065,.49,.252,pe,1.08,0,wt);const Et=new Je(new Gn(.16,12,8),gt);Et.position.y=1.49,Qe.add(Et);const ct=[];for(const pe of[-1,1]){const Ke=new Tt;Ke.userData.photoReference="CAFETERIA-R13",Ke.position.set(pe*.105,.83,0),Qe.add(Ke),S(Ke,.17,.7,.18,0,-.35,0,z),S(Ke,.18,.11,.25,0,-.75,.04,O),ct.push(Ke),S(Qe,.13,.44,.14,pe*.27,1.08,0,gt)}const yt=a.userData.tickCafeR16;a.userData.tickCafeR16=(pe,Ke)=>{yt==null||yt(pe,Ke);const ut=pe*.001;Qe.position.z=c(-15.1+.65*Math.sin(ut*.7)),Qe.rotation.y=Math.cos(ut*.7)>0?0:Math.PI,ct[0].rotation.x=.28*Math.sin(ut*6),ct[1].rotation.x=-ct[0].rotation.x,Ie!=null&&Ie.userData.etiCrown&&(Ie.userData.etiCrown.rotation.z=.012*Math.sin(ut*1.1))}}const bt=E("Taller longitudinal de vidrio y portones azules",0,-1.15,c(-37));S(bt,l(83),.9,c(11),0,.45,0,g.white,!0),S(bt,l(83),4.9,c(10.5),0,3.35,0,g.glass),S(bt,l(85),.45,c(12),0,6,0,g.stone);for(let b=-40;b<=40;b+=4)S(bt,.1,5.2,.13,l(b),3.1,c(5.3),g.black);for(const b of[-31,-20,12,27]){S(bt,6,4.7,.14,l(b),3,c(5.35),g.blue);for(let z=.9;z<5.3;z+=.14)S(bt,5.94,.019,.04,l(b),z,c(5.44),g.black);A(bt,"TALLER",2.6,.45,l(b),5.6,c(5.45))}for(const b of[-32,-5,31])Oe(b,-26.2,"#e5e7df",Math.PI/2,!0),he(b-3,-23.4),he(b+3,-23.4);Te("Vallado móvil naranja",-35.5,-26,1.8,Math.PI/2);{const b=a.getObjectByName("Vallado móvil naranja");b.position.y=-1.15,f.push({x0:l(-35.5)-.07,x1:l(-35.5)+.07,z0:c(-26)-.9,z1:c(-26)+.9})}for(const b of[-35.25,-34.85,-34.45,-34.05])he(b,-27.85);for(const[b,z]of[[-29,-23.5],[-21,-0],[0,4],[6.6,11]])de((b+z)/2,34.2,z-b,3.4,-1);for(const b of[-26,-19,-12,-5,2,9])se(b,34.2,-1,b===-26||b===-12||b===2,b===-5),me(b+3.2,34.2,-.95);const K=E("Gabinete rojo e hidrante",l(17),-1.15,c(-28.1));S(K,.7,1.45,.28,0,1,0,g.red,!0),A(K,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const b of[-.26,.26])S(K,.05,.35,.06,b,.18,0,g.red);y(a,[l(24),0,c(-18.8)],[l(24),3,c(-18.8)],.075,g.red),y(a,[l(24),.4,c(-18.8)],[l(25),.4,c(-18.8)],.075,g.red);for(const b of[-28.1]){S(a,l(82),.02,.2,0,-1.132,c(b),g.black);for(let z=-40;z<=40;z+=1)S(a,.05,.025,.23,l(z),-1.12,c(b),g.steel)}for(const b of[-25,-8,10,26,40])for(const z of[-25.3,26.4])S(a,.75,.012,.75,l(b),-1.132,c(z),g.stone);for(let b=0;b<10;b++){const z=-27+b*5.8;S(a,7,.012,.08,l(49),-1.135,c(z),g.white),Oe(49,z+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][b%4],-Math.PI/2,!1,b===4)}for(let b=0;b<7;b++)S(a,5,.012,.45,l(39),-1.13,c(-17+b*.8),g.white);for(let b=0;b<12;b++){const z=S(a,4,.012,.08,l(38),-1.13,c(3+b*1.2),g.yellow);z.rotation.y=-.6}for(const b of[-8,10]){const z=E("Zona de seguridad del estacionamiento",l(42),-1.13,c(b)),X=new Je(new Vs(3.3,48),Fe("#83b3a2"));X.rotation.x=-Math.PI/2,z.add(X);const D=A(z,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");D.rotation.x=-Math.PI/2}const Ue=o?Ax(o,{sx:h,sz:u,root:a,M:g,surface:F,box:S,rail:R,stairs:j,ramp:te,tree:se,planter:de,bench:Me,collisions:f}):null;if(!o){j("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),j("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),te("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),te("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),F("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),F("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),F("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),de(36,-15.5,4,6,0),se(36,-17,0,!0),se(36,-14,0,!1,!0);for(const z of[-8,-3])Me(35.4,z,Math.PI/2);const b=E("Monolito rojizo con pedestal azul",l(36),0,c(-1));S(b,.9,.45,.9,0,.22,0,g.blue,!0),S(b,.65,2.05,.65,0,1.47,0,Fe("#bc7259"));for(let z=0;z<4;z++){const X=new Je(new Nr(.17,.025,5,12),g.trunk);X.position.set(0,.82+z*.43,.333),b.add(X)}}const ye=E("Toldo azul del jardín exterior",l(37),-1.15,c(39));S(ye,15,.12,6,0,3,0,Fe("#478e9f"));for(const b of[-7,0,7])for(const z of[-2.8,2.8])y(ye,[b,0,z],[b,3,z],.055,g.black),S(ye,.4,.25,.4,b,.12,z,g.yellow);for(const b of[16,24,33])se(b,34,-1,!1);for(const b of[17,23,30])me(b,34,-.95);const Ee=E("Mantenimiento de jardines · bolsas y carretilla");for(let b=0;b<13;b++){const z=new Je(m,g.bag);z.scale.set(.35+b%3*.05,.32,.3),z.position.set(l(15+b*1.38),-.65,c(32.4+b%2*2.7)),Ee.add(z);const X=new Je(new Bi(.1,.15,5),g.bag);X.position.copy(z.position).add(new Q(0,.35,0)),Ee.add(X)}const be=E("Carretilla de jardinería",l(17),-1.05,c(29));S(be,1.3,.15,.85,0,.35,0,g.trunk);for(const b of[-.5,.5]){y(be,[b,.1,0],[b,1,-.7],.028,g.black);const z=new Je(new Qt(.16,.16,.08,10),g.black);z.rotation.z=Math.PI/2,z.position.set(b,.16,.3),be.add(z)}for(let b=0;b<3;b++)S(be,.25,.4,.25,-.4+b*.38,.64,0,[g.red,g.yellow,g.green][b]);for(const b of[-25,-7,15,31])De(b,-28);De(42,-20,!0),De(-44,22,!0);for(const b of[-14,12]){const z=E("Papelera exterior",l(-32),0,c(b));S(z,.48,.82,.48,0,.41,0,g.black)}const Ce=E("Señal de salida y punto de reunión",l(37),-1.15,c(-25));y(Ce,[0,0,0],[0,3,0],.045),A(Ce,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const Be=E("Pabellón colindante blanco y rojo",0,-1.15,c(-53));Be.userData.photoReference="CAFETERIA-R13";{const b=Fe("#d2d3d1",.87,.16),z=Fe("#51595c",.9),X=Fe("#a63039",.87),D=Fe("#303b42",.9);b.userData.senatiSurface="metal",S(Be,l(100),8.6,c(5),0,4.3,0,b),S(Be,l(100.2),.55,c(5.2),0,8.52,0,z);const T=new fn(x,z,29),V=new Jt;for(let O=0;O<29;O++)V.position.set(0,.4+O*.28,c(2.525)),V.scale.set(l(100),.025,.04),V.updateMatrix(),T.setMatrixAt(O,V.matrix);T.instanceMatrix.needsUpdate=!0,Be.add(T);for(let O=0;O<24;O++){const ee=-46+O*4,v=3.8+O*7%5*.82;S(Be,l(2.8),.92,.045,l(ee),v,c(2.57),O%4===3?z:X)}for(let O=-46;O<49;O+=8)S(Be,l(4.4),2.75,.055,l(O),1.5,c(2.58),D),S(Be,l(4.65),.15,.12,l(O),2.94,c(2.64),z)}const je=E("Pabellón colindante del inicio");je.userData.photoReference="CAFETERIA-R13",je.userData.visualRevision="ACADEMIC-R21";{let I=function(xe,ze,re,M,U,$,k,w,Y,ne=!1){const le=S(xe,l(re),M,c(U),l($),k,c(w),Y,ne);return le.name=ze,le},W=function(xe,ze,re,M,U,$,k){const w=new Tt;w.name=xe,w.userData.photoReference="CAFETERIA-R13",je.add(w);const Y=(ze+re)/2,ne=re-ze,le=U-M;F(xe+" · suelo de recepción",Y,M+.8,ne,1.6,L,"tile"),I(w,"Muro posterior académico",ne,6.15,.25,Y,2.35,U,$,!0),I(w,"Muro lateral académico",.23,6.15,le,ze,2.35,(M+U)/2,$,!0),I(w,"Muro lateral académico",.23,6.15,le,re,2.35,(M+U)/2,$,!0),I(w,"Límite posterior de recepción",ne,2.7,.22,Y,L+1.35,M+1.6,D,!0);for(const[Qe,lt]of[[ze,k-.74],[k+.74,re]]){const gt=lt-Qe;I(w,"Paño inferior académico",gt,2.68,.24,(Qe+lt)/2,L+1.34,M,$,!0),I(w,"Zócalo oscuro",gt,.34,.055,(Qe+lt)/2,L+.17,M-.15,V)}I(w,"Dintel entrada académica",1.48,.36,.25,k,L+2.51,M,X);for(const Qe of[k-.72,k+.72])I(w,"Marco entrada académica",.09,2.3,.1,Qe,L+1.15,M-.12,T);I(w,"Franja azul entre niveles",ne+.06,.29,.31,Y,2.08,M-.045,X),I(w,"Volumen superior académico",ne,2.86,le,Y,3.77,(M+U)/2,$);const _e=I(w,"Cubierta metálica inclinada académica",ne+.38,.16,le+.55,Y,5.35,(M+U)/2,V);_e.rotation.x=.028,I(w,"Alero oscuro frontal",ne+.4,.16,.43,Y,5.47,M-.14,D);function Ie(Qe,lt,gt,wt){I(w,"Marco ventana académica",gt+.1,wt+.1,.08,Qe,lt,M-.15,T),I(w,"Vidrio oscuro académico",gt,wt,.035,Qe,lt,M-.207,g.glass);for(const Et of[-gt/4,gt/4])I(w,"Montante de ventana",.05,wt,.055,Qe+Et,lt,M-.24,T)}if($===b)for(let Qe=ze+1.8;Qe<re-1;Qe+=3)Ie(Qe,3.75,2.55,1.26),Math.abs(Qe-k)>2.2&&Ie(Qe,.84,2.55,1.28);else{Ie(ze+2.15,3.14,1.65,3.28),I(w,"Sección vertical azul de edificio beige",.94,4.8,.3,ze+.7,1.68,M-.04,X);for(let lt=ze+4.25;lt<re-1.2;lt+=2.9)Math.abs(lt-k)>2.1&&Ie(lt,.85,2.48,1.25);const Qe=I(w,"Marquesina metálica corrugada",ne-3,.11,1,Y+.85,1.77,M-.54,T);Qe.rotation.x=-.12;for(let lt=ze+2;lt<re-.2;lt+=.25){const gt=I(w,"Nervadura marquesina",.04,.045,1.02,lt,1.83,M-.54,D);gt.rotation.x=-.12}}F(xe+" · descanso de acceso",k,M-.13,1.8,.56,L,"tile");const Ve=M-.41-36.8;Ve>0&&te("Rampa de acceso · "+xe,k,36.8+Ve/2,l(1.65),c(Ve),-.96,L,Math.PI,-1.28);const Ge=new Tt;return Ge.name="Información · "+xe,Ge.position.set(l(k),L,c(M+.4)),Ge.userData.campusAction={kind:"info",title:xe,body:"Acceso de recepción recreado a partir de fotografías. Las aulas no visibles no se han reconstruido.",range:1.25,priority:-2},w.add(Ge),w},Ut=function(xe,ze,re){const M=new Tt;M.name="Cactus columnar",M.position.set(l(xe),.15,c(ze)),M.userData.photoReference="CAFETERIA-R13",J.add(M);const U=new Qt(.067,.088,re,9),$=new Je(U,v);$.position.y=re/2,$.castShadow=!0,M.add($);for(const k of[-1,1]){const w=re*(k<0?.38:.58),Y=k*.16;y(M,[0,w,0],[Y,w+.04,0],.048,v),y(M,[Y,w+.04,0],[Y,w+.33,0],.048,v)}};const b=Fe("#e1e2dc",.94),z=Fe("#91877a",.96),X=Fe("#16447e",.9),D=Fe("#303b3f",.87),T=Fe("#788589",.65,.35),V=Fe("#383e41",.92),O=Fe("#8a7c63",.96),ee=Fe("#496b3f",.94),v=Fe("#4b785b",.93),_=Fe("#cba64f",.92),P=Fe("#b3ada0",.97);for(const xe of[b,z,X,P])xe.userData.senatiSurface="concrete";T.userData.senatiSurface="metal";const L=-.72;W("Edificio académico blanco R21",-28.6,-8,39.25,49.8,b,-22.25),W("Edificio académico beige R21",-6.8,18,39.7,49.8,z,5.3),F("Vereda longitudinal académica R21",-5.2,36.15,46.8,1.3,-.96,"brick");for(const xe of[-22.25,5.3])F("Senda de acceso a edificio R21",xe,33.65,1.72,3.7,-.96,"concrete");const J=E("Jardín árido junto a la pirámide R21");J.userData.photoReference="CAFETERIA-R13";const Z=-27.55,ge=21,Ae=2.65,ke=1.25;I(J,"Jardinera árida de piedra",Ae,.12,ke,Z,.06,ge,P,!0),I(J,"Tierra jardín árido",Ae-.12,.025,ke-.12,Z,.127,ge,O);for(const xe of[ge-ke/2,ge+ke/2])I(J,"Borde amarillo jardín árido",Ae,.15,.1,Z,.075,xe,_);for(const xe of[Z-Ae/2,Z+Ae/2])I(J,"Borde amarillo jardín árido",.1,.15,ke,xe,.075,ge,_);const rt=new Jt,Mt=new fn(new Gs(1,0),P,170);Mt.name="Piedras ornamentales instanciadas";for(let xe=0;xe<170;xe++){const ze=Z-Ae*.45+Ae*.9*(xe*71%173)/173,re=ge-ke*.4+ke*.8*(xe*43%179)/179;rt.position.set(l(ze),.16,c(re)),rt.scale.set(.035+xe%4*.013,.025+xe%3*.008,.04+xe%5*.009),rt.rotation.set(xe*.42,xe*.87,0),rt.updateMatrix(),Mt.setMatrixAt(xe,rt.matrix)}Mt.instanceMatrix.needsUpdate=!0,Mt.computeBoundingSphere(),J.add(Mt),Ut(Z-.8,ge+.12,1.22),Ut(Z+.18,ge-.3,1.55),Ut(Z+.94,ge+.16,1.03);for(const[xe,ze]of[[Z-.3,ge+.28],[Z+.55,ge+.27]]){const re=new Tt;re.name="Agave jardín árido",re.position.set(l(xe),.15,c(ze)),re.userData.photoReference="CAFETERIA-R13",J.add(re);for(let M=0;M<9;M++){const U=M*2.399963,$=[-.06,0,0,.06,0,0,.065,.22,.23,0,.6,.43,-.065,.22,.23],k=new Nt;k.setAttribute("position",new Rt($,3)),k.setIndex([0,1,2,0,2,4,4,2,3]),k.computeVertexNormals();const w=new Je(k,new jt({color:"#3f6654",roughness:.93,side:kt}));w.rotation.y=U,re.add(w)}}const mt=new Je(new Qt(.18,.13,.27,12),b);mt.position.set(l(Z-.18),.28,c(ge-.32)),J.add(mt);const nt=new jt({color:"#dfddd0",roughness:.58,emissive:"#ffdeaa",emissiveIntensity:0});for(const xe of[-15,-3,9,21,31]){const ze=xe===31?31.85:23.03,re=xe===31?-1.15:-.96,M=E("Poste rojo con luminaria",l(xe),re,c(ze));M.userData.photoReference="CAFETERIA-R13";const U=Fe("#874438",.89,.12),$=new il([new Q(0,0,0),new Q(0,4,0),new Q(0,4.85,.16),new Q(0,5.35,.85),new Q(0,5.48,1.3)]),k=new Je(new Vr($,22,.047,7,!1),U);k.castShadow=!0,M.add(k),S(M,.24,.14,.24,0,.07,0,T),S(M,.2,.105,.38,0,5.45,1.34,V),S(M,.16,.025,.29,0,5.39,1.34,nt)}const Pt=[];for(const xe of[-26,-12,2]){const re=a.children.filter($=>/Árbol de tronco blanqueado|Palmera de tronco blanqueado/.test($.name)).find($=>Math.abs($.position.x-l(xe))<.1&&Math.abs($.position.z-c(34.2))<.1);if(!re||re.name.includes("Palmera"))continue;const M=new Tt;M.userData.photoReference="CAFETERIA-R13",M.position.y=4,re.add(M),Pt.push(M);const U=new fn(m,ee,42);for(let $=0;$<42;$++){const k=$*2.399963,w=1.45*Math.sqrt(($+.5)/42);rt.position.set(Math.cos(k)*w,.15+Math.sin($*2.1)*.33,Math.sin(k)*w),rt.scale.set(.44,.22,.38),rt.rotation.set($*.1,k,0),rt.updateMatrix(),U.setMatrixAt($,rt.matrix)}U.instanceMatrix.needsUpdate=!0,U.computeBoundingSphere(),U.castShadow=!0,M.add(U)}for(const[xe,ze]of[[-20,34.2],[7.4,34.2]]){const re=E("Árbol cónico académico R21",l(xe),-1,c(ze));re.userData.photoReference="CAFETERIA-R13",y(re,[0,0,0],[0,3.9,0],.1,g.trunk);for(let M=0;M<6;M++){const U=new Je(new Bi(.67-M*.078,1.1,9),ee);U.position.y=1.1+M*.54,U.castShadow=!0,re.add(U)}}const ae=E("Relieve distante vía lateral R21",l(195),-1.3,0);ae.userData.visualOnly=!0;const $e=[],it=[];for(let xe=0;xe<=72;xe++){const ze=-100+xe*200/72,re=11+4.8*Math.sin(xe*.16)+2.4*Math.cos(xe*.35)+1.1*Math.sin(xe*.81);if($e.push(0,0,c(ze),l(6+2*Math.sin(xe*.3)),Math.max(4,re),c(ze)),xe<72){const M=xe*2;it.push(M,M+1,M+2,M+1,M+3,M+2)}}const Ze=new Nt;Ze.setAttribute("position",new Rt($e,3)),Ze.setIndex(it),Ze.computeVertexNormals(),ae.add(new Je(Ze,new jt({color:"#96979a",roughness:1,side:kt})));const st=E("NPC vía académica R21",l(-11),-.96,c(36.15));st.userData.photoReference="CAFETERIA-R13",S(st,.38,.52,.24,0,1.1,0,X);const qe=new Je(new Gn(.16,12,8),Fe("#b98b6e",.9));qe.position.y=1.51,st.add(qe);const dt=[];for(const xe of[-1,1]){const ze=new Tt;ze.userData.photoReference="CAFETERIA-R13",ze.position.set(xe*.105,.85,0),st.add(ze),S(ze,.17,.7,.19,0,-.35,0,D),S(ze,.18,.11,.25,0,-.75,.03,V),dt.push(ze)}let Ye=null,Se=-1/0;tt.userData.animate=xe=>{var re,M,U;const ze=xe*.001;if(!Ye&&xe-Se>1e3){let $=a;for(;$.parent;)$=$.parent;Ye=$.getObjectByName("Cielo atmosférico · solo visual"),Se=xe}nt.emissiveIntensity=(((U=(M=(re=Ye==null?void 0:Ye.material)==null?void 0:re.uniforms)==null?void 0:M.night)==null?void 0:U.value)||0)*1.8,st.position.x=l(-11+2.3*Math.sin(ze*.38)),st.rotation.y=Math.cos(ze*.38)>0?Math.PI/2:-Math.PI/2,dt[0].rotation.x=.29*Math.sin(ze*6),dt[1].rotation.x=-dt[0].rotation.x;for(let $=0;$<Pt.length;$++)Pt[$].rotation.z=.013*Math.sin(ze*1.1+$)}}{const b=a.userData.tickCafeR16;a.userData.tickCafeR16=(z,X)=>{var D,T;b==null||b(z,X),(T=(D=oe.userData).animate)==null||T.call(D,z)}}{const b=a.userData.tickCafeR16;a.userData.tickCafeR16=(z,X)=>{var D,T;b==null||b(z,X),(T=(D=tt.userData).animate)==null||T.call(D,z)}}Dx({root:a,X:l,Z:c,group:E,box:S,beam:y,surface:F,mat:Fe,board:A,collisions:f,leafGeo:m,boxGeo:x,M:g});const _t={left:l(-56),right:l(116),back:c(-58),front:c(43)},St=[{n:1,x:l(Pe),z:c(29),time:"00:00"},{n:2,x:l(Pe),z:c(21),time:"00:24"},{n:3,x:l(-39),z:c(8),time:"00:51"},{n:4,x:l(-39),z:c(-8),time:"01:12"},{n:5,x:l(0),z:c(-25),time:"02:03"},{n:6,x:l(42),z:c(-21),time:"03:18"},{n:7,x:l(33),z:c(29),time:"04:54"}];function G(b,z,X){const D=z-b.x,T=X-b.z;return{x:Math.cos(b.rot)*D-Math.sin(b.rot)*T,z:Math.sin(b.rot)*D+Math.cos(b.rot)*T}}function C(b,z){for(const D of d.filter(T=>T.ramp||T.stairs)){const T=G(D,b,z);if(Math.abs(T.x)<=D.w/2+.025&&Math.abs(T.z)<=D.run/2+.025){const V=Ix((D.run/2-T.z)/D.run,0,1);return D.low+(D.high-D.low)*(D.stepCount?Math.max(0,Math.min(D.stepCount,Math.ceil(V*D.stepCount-1e-8)))/D.stepCount:V)}}let X=-1.15;for(const D of d)D.ramp||D.stairs||b>=D.x0&&b<=D.x1&&z>=D.z0&&z<=D.z1&&(X=Math.max(X,D.y));return X}function ue(b,z,X=.18){const{x:D,z:T}=z;return D<_t.left+X||D>_t.right-X||T<_t.back+X||T>_t.front-X||D>l(65)&&(T<c(-57)+X||T>c(-6.5)-X)||D<=l(65)&&T<c(-44)+X||f.some(V=>D>V.x0-X&&D<V.x1+X&&T>V.z0-X&&T<V.z1+X)?!1:Math.abs(C(D,T)-C(b.x,b.z))<=.3}const H=new Map;a.updateWorldMatrix(!0,!0);const fe=a.matrixWorld.clone().invert();a.traverse(b=>{var X;if(!b.isMesh||!b.geometry.parameters||b.material.map||Array.isArray(b.material)||((X=b.parent)==null?void 0:X.userData.photoReference)==="CAFETERIA-R13")return;const z=JSON.stringify(b.geometry.parameters)+"/"+b.geometry.type+"/"+b.material.uuid;H.has(z)||H.set(z,[]),H.get(z).push(b)});for(const b of H.values()){if(b.length<3)continue;const z=b[0],X=new fn(z.geometry,z.material,b.length);X.name="Mobiliario exterior repetido",X.castShadow=b.some(D=>D.castShadow),X.receiveShadow=!0,b.forEach((D,T)=>{X.setMatrixAt(T,fe.clone().multiply(D.matrixWorld)),D.removeFromParent()}),X.instanceMatrix.needsUpdate=!0,a.add(X)}return{root:a,bounds:_t,route:St,collisions:f,heightAt:C,canWalk:ue,inventory:p,rearAtrium:Ue}}const Ci=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1,reflections:!1,particles:0,post:!1,ao:!1,bloom:!1,msaa:0}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:2048,enabled:!0,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:23e5,bump:!0,reflections:!0,particles:100,post:!1,ao:!1,bloom:!1,msaa:2}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:3072,enabled:!0,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:36e5,bump:!0,reflections:!0,particles:180,post:!0,ao:!0,bloom:!1,msaa:2}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0,reflections:!0,particles:320,post:!0,ao:!0,bloom:!0,msaa:4})});function nu(i,e="alto"){return Object.hasOwn(Ci,i)?i:Object.hasOwn(Ci,e)?e:"alto"}function Ux(i,e,t,n,s=1){return Math.max(.55,Math.min(e,i.dpr,Math.sqrt(i.pixels/Math.max(1,t*n)))*Math.max(.65,Math.min(1,s)))}function zx(i,e){return e<48?Math.max(.65,i-.1):e<54?Math.max(.65,i-.05):e>=59?Math.min(1,i+.025):i}const Oa=Object.freeze({day:{sky:13889023,ground:11314074,hemi:1.48,sun:2.28,fill:.36,sunColor:16774630,environment:1.18},sunset:{sky:15841680,ground:9269353,hemi:1.15,sun:1.68,fill:.4,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1582915,ground:5464445,hemi:.75,sun:.24,fill:.42,sunColor:10863862,environment:.32}}),Nx=Object.freeze(["shadows","reflections","particles","post","ao","bloom"]);function iu(i={}){const e={};for(const t of Nx)typeof(i==null?void 0:i[t])=="boolean"&&(e[t]=i[t]);return typeof(i==null?void 0:i.resolution)=="number"&&Number.isFinite(i.resolution)&&(e.resolution=Math.max(.65,Math.min(1,i.resolution))),typeof(i==null?void 0:i.cycle)=="number"&&Number.isFinite(i.cycle)&&(e.cycle=Math.max(60,Math.min(1800,i.cycle))),e}function Gr(i,e={}){const t=Ci[nu(i)],n=iu(e);return{shadows:n.shadows??t.enabled,reflections:n.reflections??t.reflections,particles:n.particles===!1?0:n.particles===!0?Math.max(100,t.particles):t.particles,post:n.post??t.post,ao:n.ao??t.ao,bloom:n.bloom??t.bloom,resolution:n.resolution??1,cycle:n.cycle??360}}function Fx(i={}){return{exposure:Math.max(.65,Math.min(1.65,Number.isFinite(i.exposure)?i.exposure:1)),fov:Math.max(32,Math.min(85,Number.isFinite(i.fov)?i.fov:55)),hideParticles:i.hideParticles===!0}}const Eh=360;function Ox(i,e=Eh){e=Math.max(60,Number(e)||Eh);const t=(i%e+e)%e/e*4,n=Math.floor(t),s=t-n,r=["day","sunset","night","sunset"];return{from:r[n],to:r[(n+1)%4],mix:s*s*(3-2*s)}}const bh={rain:["#60788d","#adbfce","#c0cbd3"],day:["#4b9cec","#d3edff","#f4f9ff"],sunset:["#7967ab","#f3bb83","#ffe0b3"],night:["#111c43","#263f66","#667c9b"]};function gc(i){return{...Oa[i]||Oa.day,hemiColor:i==="night"?11192056:11917055,palette:bh[i]||bh.day,night:i==="night"?1:0,cloudAmount:i==="rain"?.96:i==="night"?.27:.69}}function jf(i,e,t){const n=(o,a)=>o+(a-o)*t,s=(o,a)=>new vt(o).lerp(new vt(a),t),r={};for(const o of["hemi","sun","fill","environment","night","cloudAmount"])r[o]=n(i[o],e[o]);for(const o of["sky","ground","hemiColor","sunColor"])r[o]=s(i[o],e[o]);return r.palette=i.palette.map((o,a)=>s(o,e.palette[a])),r}function Ba(i,e,t){var h,u;const{scene:n,hemi:s,sun:r,fill:o}=i;e.currentClimate=t,(h=n.background)!=null&&h.isColor?n.background.set(t.sky):n.background=new vt(t.sky),(u=n.fog)==null||u.color.copy(n.background);const a=e.preview?0:e.interiorBlend||0;if(s&&(s.intensity=t.hemi+(Math.max(.95,t.hemi)-t.hemi)*a,s.groundColor.set(t.ground),s.color.set(t.hemiColor)),r&&(r.color.set(t.sunColor),r.intensity=t.sun),o&&(o.intensity=t.fill+.16*a),n.environmentIntensity=e.environmentBase*t.environment,e.sky){e.sky.visible=!e.preview;const l=e.sky.material.uniforms;for(const[c,f]of["zenith","horizon","cloud"].entries())l[f].value.set(t.palette[c]);l.night.value=t.night,l.cloudAmount.value=t.cloudAmount}}function Bx(i,e,t){var o;const{from:n,to:s,mix:r}=Ox(t,(o=e.features)==null?void 0:o.cycle);Ba(i,e,jf(gc(n),gc(s),r))}function kx(i=320){const e=new Nt,t=new Float32Array(i*6),n=[];let s=71;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296);for(let h=0;h<i;h++)n.push([(r()-.5)*24,r()*12,(r()-.5)*24,7+r()*4]);e.setAttribute("position",new vn(t,3).setUsage(af)),e.setDrawRange(0,i*2);const o=new us({color:12049407,transparent:!0,opacity:.28,depthWrite:!1}),a=new Ys(e,o);return a.name="Lluvia visual de sesión",a.frustumCulled=!1,a.visible=!1,a.userData.visualOnly=!0,{mesh:a,update(h,u,l=i){a.position.set(u.x,u.y-3,u.z);const c=Math.min(i,l);e.setDrawRange(0,c*2);for(let f=0;f<c;f++){const d=n[f];d[1]-=d[3]*Math.min(.05,Math.max(0,h)),d[1]<0&&(d[1]+=12);const p=f*6;t.set([d[0],d[1],d[2],d[0]+.055,d[1]+.36,d[2]+.035],p)}e.attributes.position.needsUpdate=!0},dispose(){a.removeFromParent(),e.dispose(),o.dispose()}}}function Vx(i=64){const e=new Nt,t=new Float32Array(i*3);for(let r=0;r<i;r++){const o=r*2.399963,a=4+r%17*.78;t.set([Math.cos(o)*a,r%11*.6,Math.sin(o)*a],r*3)}e.setAttribute("position",new vn(t,3));const n=new Hc({color:16769968,size:.045,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0}),s=new yf(e,n);return s.name="Partículas ambientales · solo visual",s.userData.visualOnly=!0,s.frustumCulled=!1,s.visible=!1,{mesh:s,update(r,o,a){s.position.set(o.x,o.y-3+Math.sin(r*4e-4)*.4,o.z),s.rotation.y=r*35e-6,e.setDrawRange(0,Math.min(i,a))}}}function Gx(){const i=new nn({uniforms:{zenith:{value:new vt("#4b9cec")},horizon:{value:new vt("#d3edff")},cloud:{value:new vt("#f4f9ff")},time:{value:0},night:{value:0},cloudAmount:{value:.7}},vertexShader:`varying vec3 vDirection;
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
   }`,side:gn,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),e=new Je(new Yn(1,1,1),i);return e.name="Cielo atmosférico · solo visual",e.scale.setScalar(450),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.visualRevision="R6.1-CAMPUS",e}function Hx(i,e){const t=Math.max(6,Math.min(180,Number(e)||56));return i?{left:-t,right:t,top:t,bottom:-t,near:.2,far:35}:{left:-t,right:t,top:t*.83,bottom:-t*.83,near:1,far:t*3.6}}class Wx extends xf{constructor(){super();const e=new Yn;e.deleteAttribute("uv");const t=new jt({side:gn}),n=new jt,s=new ol(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Je(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new fn(e,n,6),a=new Jt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const h=new Je(e,zs(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const u=new Je(e,zs(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const l=new Je(e,zs(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);const c=new Je(e,zs(43));c.position.set(-.462,8.89,14.52),c.scale.set(4.38,5.441,.088),this.add(c);const f=new Je(e,zs(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new Je(e,zs(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function zs(i){return new Lf({color:0,emissive:16777215,emissiveIntensity:i})}const Go=new Q(Math.cos(48*Math.PI/180)*Math.sin(46*Math.PI/180),Math.sin(48*Math.PI/180),Math.cos(48*Math.PI/180)*Math.cos(46*Math.PI/180)).normalize();let yi=null;function Xx(){if(yi)return yi;const i=512,e=256,t=new Float32Array(i*e*4);for(let n=0;n<e;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,o=(n+.5)/e,a=Math.PI*o,h=(r-.5)*2*Math.PI,u=Math.cos(a),l=Math.sin(a)*Math.cos(h),c=Math.sin(a)*Math.sin(h),f=Math.exp(-Math.abs(u)*5),d=Math.max(0,l*Go.x+u*Go.y+c*Go.z),p=24*Math.pow(d,1800)+1.7*Math.pow(d,48),g=(n*i+s)*4,x=u>0;t.set([(x?.32+.42*f:.19)+p,(x?.57+.26*f:.17)+p*.89,(x?.98+.04*f:.14)+p*.73,1],g)}return yi=new Qs(t,i,e,Pn,Wn),yi.mapping=Ar,yi.colorSpace=Gi,yi.minFilter=yi.magFilter=Bn,yi.needsUpdate=!0,yi}function qx(i,e=!1){const t=new Fa(i);let n;try{return e?(n=new Wx,t.fromScene(n,.05)):t.fromEquirectangular(Xx())}finally{n==null||n.dispose(),t.dispose()}}function Yf(i,e,t,n=!1){var s;if(!e.sky){const r=Gx();i.add(r),e.sky=r}e.sky.visible=!n,n||(i.fog||(i.fog=new Qa(13623541,.0028)),i.fog.isFogExp2&&(i.fog.density=t==="rain"?.005:t==="night"?.0032:.0016),i.fog.color.copy((s=i.background)!=null&&s.isColor?i.background:new vt(13889023)))}function jx(i,e,t){if(!i)return;e?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(Go).multiplyScalar(Math.max(65,t*1.65)),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,Hx(e,t)),n.updateProjectionMatrix(),i.shadow.bias=-3e-4,i.shadow.normalBias=.028,i.shadow.radius=2.5,i.shadow.needsUpdate=!0}const ss={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class fs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Yx=new al(-1,1,1,-1,0,1);class Jx extends Nt{constructor(){super(),this.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Rt([0,2,0,0,2,0],2))}}const Zx=new Jx;class cl{constructor(e){this._mesh=new Je(Zx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Yx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class $x extends fs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof nn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ni.clone(e.uniforms),this.material=new nn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new cl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Th extends fs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Kx extends fs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Qx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Xe);this._width=n.width,this._height=n.height,t=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $x(ss),this.copyPass.material.blending=dn,this.clock=new Of}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Th!==void 0&&(o instanceof Th?n=!0:o instanceof Kx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class e2 extends fs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new vt}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const Io={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Xe},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ft},cameraProjectionMatrixInverse:{value:new Ft},cameraWorldMatrix:{value:new Ft},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new Q(-1,-1,-1)},sceneBoxMax:{value:new Q(1,1,1)}},vertexShader:`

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
		}`},Lo={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},$l={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function t2(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=n2(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=t[o],h=2*Math.PI*a/n,u=new Q(Math.cos(h),Math.sin(h),0).normalize();s[o*4]=(u.x*.5+.5)*255,s[o*4+1]=(u.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new Qs(s,e,e);return r.wrapS=Tn,r.wrapT=Tn,r.needsUpdate=!0,r}function n2(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}const Uo={defines:{SAMPLES:16,SAMPLE_VECTORS:Jf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Xe},cameraProjectionMatrixInverse:{value:new Ft},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Jf(i,e,t){const n=i2(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function i2(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new Q(Math.cos(r),Math.sin(r),o))}return n}class s2{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,h=Math.floor(e+a),u=Math.floor(t+a),l=(3-Math.sqrt(3))/6,c=(h+u)*l,f=h-c,d=u-c,p=e-f,g=t-d;let x,m;p>g?(x=1,m=0):(x=0,m=1);const S=p-x+l,E=g-m+l,y=p-1+2*l,B=g-1+2*l,N=h&255,q=u&255,F=this.perm[N+this.perm[q]]%12,A=this.perm[N+x+this.perm[q+m]]%12,R=this.perm[N+1+this.perm[q+1]]%12;let j=.5-p*p-g*g;j<0?n=0:(j*=j,n=j*j*this._dot(this.grad3[F],p,g));let te=.5-S*S-E*E;te<0?s=0:(te*=te,s=te*te*this._dot(this.grad3[A],S,E));let se=.5-y*y-B*B;return se<0?r=0:(se*=se,r=se*se*this._dot(this.grad3[R],y,B)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a;const u=(e+t+n)*.3333333333333333,l=Math.floor(e+u),c=Math.floor(t+u),f=Math.floor(n+u),d=1/6,p=(l+c+f)*d,g=l-p,x=c-p,m=f-p,S=e-g,E=t-x,y=n-m;let B,N,q,F,A,R;S>=E?E>=y?(B=1,N=0,q=0,F=1,A=1,R=0):S>=y?(B=1,N=0,q=0,F=1,A=0,R=1):(B=0,N=0,q=1,F=1,A=0,R=1):E<y?(B=0,N=0,q=1,F=0,A=1,R=1):S<y?(B=0,N=1,q=0,F=0,A=1,R=1):(B=0,N=1,q=0,F=1,A=1,R=0);const j=S-B+d,te=E-N+d,se=y-q+d,de=S-F+2*d,me=E-A+2*d,Me=y-R+2*d,De=S-1+3*d,he=E-1+3*d,Te=y-1+3*d,Oe=l&255,We=c&255,Pe=f&255,He=this.perm[Oe+this.perm[We+this.perm[Pe]]]%12,tt=this.perm[Oe+B+this.perm[We+N+this.perm[Pe+q]]]%12,Re=this.perm[Oe+F+this.perm[We+A+this.perm[Pe+R]]]%12,oe=this.perm[Oe+1+this.perm[We+1+this.perm[Pe+1]]]%12;let ce=.6-S*S-E*E-y*y;ce<0?s=0:(ce*=ce,s=ce*ce*this._dot3(this.grad3[He],S,E,y));let Le=.6-j*j-te*te-se*se;Le<0?r=0:(Le*=Le,r=Le*Le*this._dot3(this.grad3[tt],j,te,se));let ve=.6-de*de-me*me-Me*Me;ve<0?o=0:(ve*=ve,o=ve*ve*this._dot3(this.grad3[Re],de,me,Me));let we=.6-De*De-he*he-Te*Te;return we<0?a=0:(we*=we,a=we*we*this._dot3(this.grad3[oe],De,he,Te)),32*(s+r+o+a)}noise4d(e,t,n,s){const r=this.grad4,o=this.simplex,a=this.perm,h=(Math.sqrt(5)-1)/4,u=(5-Math.sqrt(5))/20;let l,c,f,d,p;const g=(e+t+n+s)*h,x=Math.floor(e+g),m=Math.floor(t+g),S=Math.floor(n+g),E=Math.floor(s+g),y=(x+m+S+E)*u,B=x-y,N=m-y,q=S-y,F=E-y,A=e-B,R=t-N,j=n-q,te=s-F,se=A>R?32:0,de=A>j?16:0,me=R>j?8:0,Me=A>te?4:0,De=R>te?2:0,he=j>te?1:0,Te=se+de+me+Me+De+he,Oe=o[Te][0]>=3?1:0,We=o[Te][1]>=3?1:0,Pe=o[Te][2]>=3?1:0,He=o[Te][3]>=3?1:0,tt=o[Te][0]>=2?1:0,Re=o[Te][1]>=2?1:0,oe=o[Te][2]>=2?1:0,ce=o[Te][3]>=2?1:0,Le=o[Te][0]>=1?1:0,ve=o[Te][1]>=1?1:0,we=o[Te][2]>=1?1:0,et=o[Te][3]>=1?1:0,bt=A-Oe+u,K=R-We+u,Ue=j-Pe+u,ye=te-He+u,Ee=A-tt+2*u,be=R-Re+2*u,Ce=j-oe+2*u,Be=te-ce+2*u,je=A-Le+3*u,_t=R-ve+3*u,St=j-we+3*u,G=te-et+3*u,C=A-1+4*u,ue=R-1+4*u,H=j-1+4*u,fe=te-1+4*u,ie=x&255,Ne=m&255,b=S&255,z=E&255,X=a[ie+a[Ne+a[b+a[z]]]]%32,D=a[ie+Oe+a[Ne+We+a[b+Pe+a[z+He]]]]%32,T=a[ie+tt+a[Ne+Re+a[b+oe+a[z+ce]]]]%32,V=a[ie+Le+a[Ne+ve+a[b+we+a[z+et]]]]%32,O=a[ie+1+a[Ne+1+a[b+1+a[z+1]]]]%32;let ee=.6-A*A-R*R-j*j-te*te;ee<0?l=0:(ee*=ee,l=ee*ee*this._dot4(r[X],A,R,j,te));let v=.6-bt*bt-K*K-Ue*Ue-ye*ye;v<0?c=0:(v*=v,c=v*v*this._dot4(r[D],bt,K,Ue,ye));let _=.6-Ee*Ee-be*be-Ce*Ce-Be*Be;_<0?f=0:(_*=_,f=_*_*this._dot4(r[T],Ee,be,Ce,Be));let P=.6-je*je-_t*_t-St*St-G*G;P<0?d=0:(P*=P,d=P*P*this._dot4(r[V],je,_t,St,G));let I=.6-C*C-ue*ue-H*H-fe*fe;return I<0?p=0:(I*=I,p=I*I*this._dot4(r[O],C,ue,H,fe)),27*(l+c+f+d+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class Qn extends fs{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=t2(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new bn(this.width,this.height,{type:kn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new nn({defines:Object.assign({},Io.defines),uniforms:ni.clone(Io.uniforms),vertexShader:Io.vertexShader,fragmentShader:Io.fragmentShader,blending:dn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new If,this.normalMaterial.blending=dn,this.pdMaterial=new nn({defines:Object.assign({},Uo.defines),uniforms:ni.clone(Uo.uniforms),vertexShader:Uo.vertexShader,fragmentShader:Uo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new nn({defines:Object.assign({},Lo.defines),uniforms:ni.clone(Lo.uniforms),vertexShader:Lo.vertexShader,fragmentShader:Lo.fragmentShader,blending:dn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new nn({uniforms:ni.clone(ss.uniforms),vertexShader:ss.vertexShader,fragmentShader:ss.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:jo,blendDst:Ns,blendEquation:Hn,blendSrcAlpha:qo,blendDstAlpha:Ns,blendEquationAlpha:Hn}),this.blendMaterial=new nn({uniforms:ni.clone($l.uniforms),vertexShader:$l.vertexShader,fragmentShader:$l.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Mc,blendSrc:jo,blendDst:Ns,blendEquation:Hn,blendSrcAlpha:qo,blendDstAlpha:Ns,blendEquationAlpha:Hn}),this._fsQuad=new cl(null),this._originalClearColor=new vt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new tl,this.depthTexture.format=cs,this.depthTexture.type=ls,this.normalRenderTarget=new bn(this.width,this.height,{minFilter:Sn,magFilter:Sn,type:kn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Jf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Qn.OUTPUT.Off:break;case Qn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Qn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Qn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Qn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Qn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Qn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new s2,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){const h=o,u=a;s[(o*e+a)*4]=(t.noise(h,u)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(h+e,u)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(h,u+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(h+e,u+e)*.5+.5)*255}const r=new Qs(s,e,e,Pn,qn);return r.wrapS=Tn,r.wrapT=Tn,r.needsUpdate=!0,r}}Qn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const r2={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new vt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class $s extends fs{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Xe(e.x,e.y):new Xe(256,256),this.clearColor=new vt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new bn(r,o,{type:kn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const c=new bn(r,o,{type:kn});c.texture.name="UnrealBloomPass.h"+l,c.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(c);const f=new bn(r,o,{type:kn});f.texture.name="UnrealBloomPass.v"+l,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=r2;this.highPassUniforms=ni.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new nn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const h=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(h[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new Xe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new Q(1,1,1),new Q(1,1,1),new Q(1,1,1),new Q(1,1,1),new Q(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ni.clone(ss.uniforms),this.blendMaterial=new nn({uniforms:this.copyUniforms,vertexShader:ss.vertexShader,fragmentShader:ss.fragmentShader,blending:Ho,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new vt,this._oldClearAlpha=1,this._basic=new pn,this._fsQuad=new cl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Xe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this._fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[h].uniforms.direction.value=$s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=$s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[h];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new nn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Xe(.5,.5)},direction:{value:new Xe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new nn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}$s.BlurDirectionX=new Xe(1,0);$s.BlurDirectionY=new Xe(0,1);const zo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class o2 extends fs{constructor(){super(),this.uniforms=ni.clone(zo.uniforms),this.material=new Df({name:zo.name,uniforms:this.uniforms,vertexShader:zo.vertexShader,fragmentShader:zo.fragmentShader}),this._fsQuad=new cl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Bt.getTransfer(this._outputColorSpace)===Wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Sc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===yc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ec?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ha?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Tc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===wc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===bc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class a2{constructor(e,t,n){const s=e.getSize(new Xe),r=new bn(Math.max(1,s.x),Math.max(1,s.y),{type:kn,depthBuffer:!0,samples:Math.min(4,e.capabilities.maxSamples||0)});this.composer=new Qx(e,r),this.renderPass=new e2(t,n),this.ao=new Qn(t,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=Qn.OUTPUT.Default,this.ao.blendIntensity=.4,this.ao.updateGtaoMaterial({radius:.46,distanceExponent:1.35,thickness:.23,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new $s(s,.1,.28,1.15),this.output=new o2;for(const o of[this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(o);this.size=new Xe,this.ratio=0}render(e,t,n,{ao:s=!0,bloom:r=!0,msaa:o=2,aoScale:a=.5}={}){const h=e.getSize(new Xe),u=e.getPixelRatio(),l=Math.min(o,e.capabilities.maxSamples||0);this.composer.renderTarget1.samples!==l&&(this.composer.renderTarget1.samples=l,this.composer.renderTarget2.samples=l,this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.ratio=0),(!h.equals(this.size)||this.ratio!==u||this.aoScale!==a)&&(this.aoScale=a,this.size.copy(h),this.ratio=u,this.composer.setPixelRatio(u),this.composer.setSize(h.x,h.y),this.ao.setSize(Math.max(1,Math.floor(h.x*u*a)),Math.max(1,Math.floor(h.y*u*a)))),this.renderPass.scene=t,this.renderPass.camera=n,this.ao.scene=t,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const c=[],f=this.ao.render;this.ao.render=function(...d){t.traverseVisible(p=>{var g,x;p.isMesh&&(p.name==="Cielo atmosférico · solo visual"||(Array.isArray(p.material)?p.material.some(m=>m.transparent||m.alphaTest>0):(g=p.material)!=null&&g.transparent||((x=p.material)==null?void 0:x.alphaTest)>0)||p.userData.visualOnly)&&(c.push(p),p.visible=!1)});try{return f.apply(this,d)}finally{for(const p of c)p.visible=!0;c.length=0}};try{this.composer.render()}finally{this.ao.render=f}}dispose(){var e;for(const t of[this.renderPass,this.ao,this.bloom,this.output])(e=t.dispose)==null||e.call(t);this.composer.dispose()}}const Kl=new Map;function No(i,e){let t=Math.imul(i+61,374761393)+Math.imul(e+97,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function Fn(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=i-n,o=e-s;r=r*r*(3-2*r),o=o*o*(3-2*o);const a=f=>(f%t+t)%t,h=No(a(n),a(s)),u=No(a(n+1),a(s)),l=No(a(n),a(s+1)),c=No(a(n+1),a(s+1));return(h+(u-h)*r)*(1-o)+(l+(c-l)*r)*o}function l2(i,e,t){if(i==="tile"){const n=Math.min(e%.25,.25-e%.25,t%.25,.25-t%.25);return Math.min(1,n/.009)*.8+Fn(e*16,t*16,16)*.025}return i==="asphalt"?.5+.16*(Fn(e*128,t*128,128)-.5)+.12*(Fn(e*64,t*64,64)-.5):i==="bark"?.5+.15*Math.sin(e*2*Math.PI*18+Fn(e*8,t*8,8)*2)+.12*Fn(e*64,t*8,8):i==="wood"?.5+.12*Math.sin(t*2*Math.PI*18+Fn(e*8,t*8,8)*1.7)+.04*Fn(e*32,t*32,32):i==="metal"?.5+.045*Fn(e*64,t*64,64)+.026*Math.sin(t*2*Math.PI*64):i==="plastic"?.5+.025*Fn(e*32,t*32,32):i==="fabric"?.5+.08*Math.sin(e*2*Math.PI*48)*Math.sin(t*2*Math.PI*48)+.05*Fn(e*16,t*16,16):.5+.2*(Fn(e*8,t*8,8)-.5)+.13*(Fn(e*32,t*32,32)-.5)+.06*(Fn(e*128,t*128,128)-.5)}function Ql(i,e,t){const n=new Qs(i,e,e);return n.wrapS=n.wrapT=Tn,n.repeat.set(t,t),n.magFilter=Bn,n.minFilter=Ti,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Zf(i){if(Kl.has(i))return Kl.get(i);const e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(e*e*4),r=new Uint8Array(e*e*4);for(let u=0;u<e;u++)for(let l=0;l<e;l++)t[u*e+l]=l2(i,l/e,u/e);const o=(u,l)=>t[(l+e)%e*e+(u+e)%e];for(let u=0;u<e;u++)for(let l=0;l<e;l++){const c=(u*e+l)*4,f=(o(l+1,u)-o(l-1,u))*2,d=(o(l,u+1)-o(l,u-1))*2,p=Math.hypot(f,d,1);n.set([Math.round(127.5*(1-f/p)),Math.round(127.5*(1-d/p)),Math.round(127.5*(1+1/p)),255],c);const g=Math.round(qs.clamp((i==="tile"?.62:i==="wood"?.66:i==="metal"?.4:i==="plastic"?.52:i==="fabric"?.9:i==="asphalt"?.78:.85)+(o(l,u)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([g,g,g,255],c);const x=Math.round(255*(.76+.24*qs.clamp(o(l,u),0,1)));r.set([x,x,x,255],c)}const a=i==="tile"?5:i==="fabric"?1:3,h={normal:Ql(n,e,a),rough:Ql(s,e,a),ao:Ql(r,e,a)};return Kl.set(i,h),h}function c2(i){var t,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(t=i.userData)!=null&&t.senatiAuthored)return null;if(["fabric","wood","metal","plastic","concrete","tile","asphalt","bark"].includes((n=i.userData)==null?void 0:n.senatiSurface))return i.userData.senatiSurface;if(i.metalness>=.45&&!i.map)return"metal";if(!i.map&&/madera|wood/i.test(i.name))return"wood";if(!i.map&&/pl[aá]stico|plastic/i.test(i.name))return"plastic";const e=i.map;return e?((s=e.image)==null?void 0:s.width)===128&&e.image.height===128&&e.repeat.x===3&&e.repeat.y===3&&i.roughness>=.85?"concrete":((r=e.image)==null?void 0:r.width)===256&&e.image.height===256&&e.repeat.x===5&&e.repeat.y===5?"tile":null:null}function u2(i,e,t,n){const s=t?Zf(e):null,r=s&&!n.normalMap?s.normal:n.normalMap,o=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===o||(i.normalMap=r,i.roughnessMap=o,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(e==="concrete"?.28:e==="tile"?.18:e==="metal"?.08:e==="plastic"?.07:e==="wood"?.16:.2),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const Hs=new Map,ec=new Map;function h2(i,e=3,t=3){const n=i+":"+e+":"+t;if(ec.has(n))return ec.get(n);const s=Zf(i),r=a=>{const h=a.clone();return h.repeat.set(e,t),h.needsUpdate=!0,h},o={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return ec.set(n,o),o}function f2(i,e,t=3,n=3){const s=h2(e,t,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.75,i.normalScale.setScalar(e==="asphalt"?.45:e==="concrete"?.23:e==="bark"?.3:.18),i.roughness=1,i.metalness=0,i.userData.senatiSurface=e,i.userData.senatiAuthored=!0,i}function d2(i="#0047BA"){return new Xn({color:i,metalness:.35,roughness:.32,clearcoat:.4,clearcoatRoughness:.22})}function p2(){if(Hs.has("office"))return Hs.get("office");const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#111820",e.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)e.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",e.fillRect(s*32+4,n*42+4,24,13),e.fillStyle="#202831",e.fillRect(s*32+6,n*42+21,20,17);const t=new mn(i);return t.colorSpace=Xt,t.wrapS=t.wrapT=Tn,Hs.set("office",t),t}function m2({color:i="#1e2d38",opacity:e=1,office:t=!0}={}){return new Xn({color:i,roughness:.2,metalness:.05,ior:1.46,reflectivity:.55,clearcoat:.48,clearcoatRoughness:.16,envMapIntensity:1.05,transparent:e<1,opacity:e,depthWrite:e===1,side:e<1?kt:pi,emissive:t?13030627:0,emissiveMap:t?p2():null,emissiveIntensity:t?.12:0})}function g2(i){const e="paint:"+i;return Hs.has(e)||Hs.set(e,new Xn({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),Hs.get(e)}const wh=new WeakMap,tc=new WeakMap;function x2(i){var n;if(tc.has(i))return tc.get(i);let e=i,t=!1;for(;e;){if((n=e.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){t=!0;break}e=e.parent}return tc.set(i,t),t}function v2(i,e){var u,l,c,f,d;if(!(e!=null&&e.isMeshStandardMaterial)&&!(e!=null&&e.isMeshBasicMaterial)||(u=e.userData)!=null&&u.senatiV20RenderMaterial||(l=e.userData)!=null&&l.senatiAuthored||e.transparent&&e.opacity<=.21)return null;const t=i.name||"",n=(c=e.color)==null?void 0:c.getHexString(),s=e.map;let r=i,o=!1,a=!1,h=!1;for(;r;){const p=r.name||"";o||(o=p.startsWith("Fachada larga")),a||(a=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(p)),h||(h=/^(Árbol de tronco|Palmera de tronco)/.test(p)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(t)?"letters":/^Luz de vestíbulo$/.test(t)?"lamp":/^Texto posterior completo$/.test(t)?"sign":/Mampara posterior| · ventana \d+$/.test(t)||o&&["2d434d","455860","5b727b","27333a"].includes(n)||e.isMeshPhysicalMaterial&&e.transparent&&e.opacity>.21&&!s?"glass":e.isMeshStandardMaterial&&((f=s==null?void 0:s.image)==null?void 0:f.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&e.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(t)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(t)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(t)?"tile":"concrete":((d=s==null?void 0:s.image)==null?void 0:d.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&e.roughness>=.8?"tile":h&&n==="75634d"?"bark":h&&["34633d","487a44","78a349","648c40"].includes(n)?"foliage":!s&&["253d42","2d434d","455860","5b727b","27333a"].includes(n)?"glass":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(t)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":a&&!s&&e.metalness===.25&&e.roughness===.4?"paint":null}function _2(i,e){var s;let t=wh.get(i);if(t||(t=new Map,wh.set(i,t)),t.has(e))return t.get(e);let n;if(["concrete","tile","asphalt","bark"].includes(e)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(f2(n,e,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),e==="concrete"&&(n.normalScale.setScalar(.16),n.aoMapIntensity=.38),e==="tile"&&(n.normalScale.setScalar(.18),n.aoMapIntensity=.42),i.map&&i.map.rotation)for(const o of["normalMap","roughnessMap","aoMap"]){const a=n[o].clone();a.rotation=i.map.rotation,a.center.copy(i.map.center),a.offset.copy(i.map.offset),a.needsUpdate=!0,n[o]=a}}else e==="glass"?(n=m2({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity,n.roughness=.23,n.envMapIntensity=1.12,n.clearcoat=.4,n.clearcoatRoughness=.18):e==="panel"?n=d2(i.color.clone()):e==="paint"?n=g2(i.color.getHexString().replace(/^/,"#")).clone():e==="foliage"?(n=i.clone(),n.roughness=.82,n.metalness=0,n.emissive.copy(i.color),n.emissiveIntensity=.075):e==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(e==="letters"||e==="lamp"||e==="sign")&&(n=new jt({color:i.color.clone(),map:i.map||null,roughness:e==="letters"?.25:.55,metalness:0,emissive:e==="lamp"?16768936:14412542,emissiveIntensity:e==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},t.set(e,n),n):i}function M2(i){if(!i.isMesh||Array.isArray(i.material)||!x2(i))return;const e=i.material,t=v2(i,e);t&&(i.material=_2(e,t))}const $f="senati3d.calidad-grafica",Kf="senati3d.resolucion-adaptativa",nc=new WeakMap,ul="senati3d.visual-fase1";function xc(){try{return iu(JSON.parse(su(ul,"{}")))}catch{return{}}}function Ah(i){return{...Dn(i).features}}function Rh(i,e,t){const n=Dn(i);return n.overrides=iu({...n.overrides,[e]:t}),n.features=Gr(n.key,n.overrides),Hr(ul,JSON.stringify(n.overrides)),n.context&&ru(n.context,n.key,{persist:!1}),{...n.features}}function S2(i){const e=Dn(i);return e.overrides={},Hr(ul,"{}"),e.context&&ru(e.context,e.key,{persist:!1}),{...e.features}}function F2(i,e=null){Dn(i).photo=e?Fx(e):null}function O2(i,e){Dn(i).interior=e}function y2({mobile:i=!1}={}){return i?"equilibrado":"alto"}function su(i,e){try{return localStorage.getItem(i)??e}catch{return e}}function Hr(i,e){try{localStorage.setItem(i,e)}catch{}}function Qf(){var i;return nu(su($f,y2({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function ed(){return su(Kf,"true")==="true"}function td(){return xc().ao??Gr(Qf()).ao}function E2(i,e){const t=Dn(i);t.overrides={...t.overrides,ao:!!e,...e?{post:!0}:{}},t.features=Gr(t.key,t.overrides),t.postFailed=!1,Hr(ul,JSON.stringify(t.overrides))}function Dn(i){return nc.has(i)||nc.set(i,{key:"alto",adaptive:1,auto:ed(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,overrides:xc(),features:Gr("alto",xc()),contact:td(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),nc.get(i)}function ka(i,e){const t=i.getSize(new Xe),n=Ux(Ci[e.key],window.devicePixelRatio||1,t.x,t.y,e.auto?e.adaptive:1)*e.features.resolution,s=Math.max(.55,n);Math.abs(s-i.getPixelRatio())>.015&&i.setPixelRatio(s),e.lastDpr=s}function b2(i,e,t){const n=e.preview?"preview":"campus";if(e.environments??(e.environments={}),!e.environments[n])try{e.environments[n]=qx(i,e.preview)}catch(s){console.warn("IBL no disponible",s)}e.environment=e.environments[n]??null}function T2(i,e,t){const n=Ci[e.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,o=new Set;t.traverseVisible(a=>{var h;if(!(!a.isMesh||!a.material)){M2(a);for(const u of Array.isArray(a.material)?a.material:[a.material]){if(!u||r.has(u))continue;r.add(u);const l=c2(u);let c=e.materialState.get(u);if((h=u.userData)!=null&&h.senatiAuthored){c||(c={authored:!0,normalMap:u.normalMap,roughnessMap:u.roughnessMap,aoMap:u.aoMap,roughness:u.roughness},e.materialState.set(u,c));const f=n.bump?c.normalMap:null,d=n.bump?c.roughnessMap:null,p=n.bump?c.aoMap:null;(u.normalMap!==f||u.roughnessMap!==d||u.aoMap!==p)&&(u.normalMap=f,u.roughnessMap=d,u.aoMap=p,u.roughness=n.bump?c.roughness:.85,u.needsUpdate=!0)}l&&!c&&(c={kind:l,normalMap:u.normalMap,roughnessMap:u.roughnessMap,normalScale:u.normalScale.clone(),roughness:u.roughness},e.materialState.set(u,c)),c&&!c.authored&&u2(u,c.kind,n.bump,c);for(const f of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const d=u[f];if(!d||d.isRenderTargetTexture||o.has(d))continue;o.add(d);const p=Math.min(s,n.anisotropy);d.anisotropy!==p&&(d.anisotropy=p,d.needsUpdate=!0)}}}})}function B2(i,e="day"){const{renderer:t,scene:n}=i,s=Dn(t),r=Object.hasOwn(Oa,e)?e:"day";s.climate=r,s.autoClimate=e==="auto",s.climateContext=i,s.cycleStart=performance.now(),s.lastClimate=-1/0,Yf(n,s,r,s.preview),s.environmentBase=Ci[s.key].environment;const o=gc(r);s.currentClimate&&!s.preview&&!s.autoClimate?s.climateTransition={from:s.currentClimate,to:o,start:performance.now()}:(s.climateTransition=null,Ba(i,s,o)),t.shadowMap.needsUpdate=!0}function ru(i,e,{persist:t=!0}={}){var l,c,f;const{renderer:n,sun:s,scene:r,shadowRadius:o=54}=i,a=nu(e),h=Ci[a],u=Dn(n);if(u.context=i,u.key=a,u.adaptive=1,u.lastScan=-1/0,u.preview=o<10,u.features=Gr(a,u.overrides),u.postFailed=!1,n.outputColorSpace=Xt,n.toneMapping=Ha,n.toneMappingExposure=h.exposure,n.shadowMap.enabled=u.features.shadows,n.shadowMap.type=_c,n.shadowMap.autoUpdate=!1,s){s.castShadow=u.features.shadows;const d=n.capabilities.maxTextureSize||4096,p=Math.max(512,Math.min(h.shadow,d));(s.shadow.mapSize.x!==p||s.shadow.mapSize.y!==p)&&((l=s.shadow.map)==null||l.dispose(),s.shadow.map=null,s.shadow.mapSize.set(p,p)),jx(s,u.preview,o),s.shadow.needsUpdate=!0}u.features.reflections&&b2(n,u),r.environment=u.features.reflections?((c=u.environment)==null?void 0:c.texture)??null:null,Yf(r,u,u.climate,u.preview),u.environmentBase=h.environment,r.environmentIntensity=h.environment*(((f=u.currentClimate)==null?void 0:f.environment)??Oa[u.climate].environment),ka(n,u),n.shadowMap.needsUpdate=!0,t&&Hr($f,a);for(const d of u.controlSync||[])d();return a}function w2(i,e){const t=Dn(i);t.auto=!!e,t.adaptive=1,Hr(Kf,String(t.auto)),ka(i,t)}function k2(i,e,t){const n=Dn(i);n.weatherOutside=t,n.weatherScene=e}function V2(i,e,t){var p,g,x,m,S,E,y;const n=Dn(i),s=performance.now(),r=Ci[n.key],o=Math.min(.05,Math.max(0,(s-(n.lastWeatherFrame??s))/1e3));if(n.lastWeatherFrame=s,(p=n.sky)!=null&&p.visible&&n.sky.material.uniforms.time&&(n.sky.material.uniforms.time.value=s/1e3),n.climateContext){const B=!n.preview&&((g=n.interior)==null?void 0:g.call(n))===!0?1:0;if(n.interiorBlend=(n.interiorBlend||0)+(B-(n.interiorBlend||0))*Math.min(1,o*3),s-n.lastClimate>=80){if(n.autoClimate&&!n.preview)Bx(n.climateContext,n,(s-n.cycleStart)/1e3);else if(n.climateTransition){const N=Math.min(1,(s-n.climateTransition.start)/1400);Ba(n.climateContext,n,jf(n.climateTransition.from,n.climateTransition.to,N*N*(3-2*N))),N===1&&(n.climateTransition=null)}else n.interior&&n.currentClimate&&Math.abs((n.lastInteriorBlend??-1)-n.interiorBlend)>.005&&(Ba(n.climateContext,n,n.currentClimate),n.lastInteriorBlend=n.interiorBlend);n.lastClimate=s}}const a=n.climate==="rain"&&!n.autoClimate&&!n.preview&&n.weatherScene===e&&((x=n.weatherOutside)==null?void 0:x.call(n))&&n.features.particles>0&&!((m=n.photo)!=null&&m.hideParticles);a&&!n.rain&&(n.rain=kx(),e.add(n.rain.mesh)),n.rain&&(n.rain.mesh.visible=!!a,a&&n.rain.update(o,t.position,n.features.particles));const h=!a&&!n.preview&&n.weatherScene===e&&((S=n.weatherOutside)==null?void 0:S.call(n))&&n.features.particles>0&&!((E=n.photo)!=null&&E.hideParticles);if(h&&!n.motes&&(n.motes=Vx(),e.add(n.motes.mesh)),n.motes&&(n.motes.mesh.visible=!!h,h&&n.motes.update(s,t.position,Math.ceil(n.features.particles/5))),n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=zx(n.adaptive,n.fps),ka(i,n)),n.stats)){const B=i.getDrawingBufferSize(new Xe);n.stats.textContent=n.fps+" FPS · "+B.x+" × "+B.y+" px · escala "+Math.round(n.adaptive*100)+"%"}s-n.lastScan>=3500&&(T2(i,n,e),ka(i,n),n.lastScan=s);const u=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%u===0&&(i.shadowMap.needsUpdate=!0);const l=n.features.post&&(n.features.ao||n.features.bloom)&&!n.postFailed&&!n.preview&&n.adaptive>=.79&&t.isPerspectiveCamera,c=i.toneMappingExposure,f=t.fov;n.photo&&(i.toneMappingExposure=n.photo.exposure,t.isPerspectiveCamera&&(t.fov=n.photo.fov,t.updateProjectionMatrix()));let d=!1;try{if(l)try{n.post||(n.post=new a2(i,e,t)),n.post.render(i,e,t,{ao:n.features.ao,bloom:n.features.bloom,msaa:r.msaa,aoScale:n.key==="ultra"?.7:.5}),d=n.features.ao}catch(B){n.postFailed=!0,(y=n.post)==null||y.dispose(),n.post=null,console.warn("Oclusión desactivada:",B),i.setRenderTarget(null),i.render(e,t)}else i.render(e,t)}finally{n.photo&&(i.toneMappingExposure=c,t.isPerspectiveCamera&&(t.fov=f,t.updateProjectionMatrix()))}return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:d,quality:n.key,features:{...n.features},calls:i.info.render.calls,triangles:i.info.render.triangles}}function G2({container:i,renderer:e,sun:t,scene:n,shadowRadius:s=54,onChange:r}){const o={renderer:e,sun:t,scene:n,shadowRadius:s};let a=Qf();const h=document.createElement("label");h.className="graphics-quality-control",h.htmlFor="senati-graphics-quality";const u=document.createElement("span");u.className="graphics-quality-title",u.textContent="Calidad visual · FASE 1";const l=document.createElement("select");l.id="senati-graphics-quality",l.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[S,E]of Object.entries(Ci)){const y=document.createElement("option");y.value=S,y.textContent=E.label,l.append(y)}const c=document.createElement("small");c.className="graphics-quality-caption",c.textContent="Iluminación estilizada, PBR, reflejos y calidad configurable en vivo.";const f=document.createElement("label");f.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const d=document.createElement("input");d.type="checkbox",d.checked=ed(),f.append(d,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const p=document.createElement("label");p.style.cssText=f.style.cssText;const g=document.createElement("input");g.type="checkbox",g.checked=td(),g.id="senati-contact-visual",p.append(g,document.createTextNode("Oclusión ambiental · GTAO"));const x=document.createElement("small");x.className="graphics-quality-caption",x.textContent="Midiendo FPS · objetivo 60",Dn(e).stats=x,h.append(u,l,c,x),i&&(i.append(h,f,p),R2(i,e,{excludeAO:!0})),g.addEventListener("change",()=>E2(e,g.checked));const m=S=>(a=ru(o,S),l.value=a,g.checked=Dn(e).features.ao,r&&r(a),a);return l.addEventListener("change",()=>m(l.value)),d.addEventListener("change",()=>w2(e,d.checked)),m(a),{select:l,apply:m,get value(){return a}}}let Fo=null;function A2(){if(typeof document>"u")return null;if(Fo)return Fo;const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");if(!e)return null;e.fillStyle="#e8edf3",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)e.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",e.fillRect(s+2,n+2,60,60),e.fillStyle="rgba(255,255,255,0.17)",e.fillRect(s+3,n+3,58,2);e.strokeStyle="rgba(74,97,123,.19)",e.lineWidth=2;for(let n=0;n<=256;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();const t=new mn(i);return t.colorSpace=Xt,t.wrapS=t.wrapT=Tn,t.repeat.set(5,5),t.anisotropy=8,Fo=t,Fo}function R2(i,e,{excludeAO:t=!1}={}){var h;const n=document.createElement("details");n.className="graphics-quality-control";const s=document.createElement("summary");s.textContent="Ajustes gráficos avanzados",n.append(s);const r=[];for(const[u,l]of[["shadows","Sombras dinámicas"],["reflections","Reflejos ambientales"],["particles","Partículas y lluvia"],["post","Posprocesamiento"],["ao","Oclusión ambiental"],["bloom","Brillo suave"]]){if(u==="ao"&&t)continue;const c=document.createElement("label"),f=document.createElement("input");c.style.cssText="display:flex;gap:7px;align-items:center;font-size:11px",f.type="checkbox",f.onchange=()=>Rh(e,u,f.checked),c.append(f,document.createTextNode(l)),n.append(c),r.push(()=>{f.checked=!!Ah(e)[u]})}for(const[u,l,c,f,d]of[["resolution","Escala manual",.65,1,.05],["cycle","Duración ciclo (s)",60,1800,60]]){const p=document.createElement("label"),g=document.createElement("input"),x=document.createElement("small");p.textContent=l,g.type="range",g.min=c,g.max=f,g.step=d,g.oninput=()=>{x.textContent=g.value},g.onchange=()=>Rh(e,u,Number(g.value)),p.append(g,x),n.append(p),r.push(()=>{g.value=Ah(e)[u],x.textContent=g.value})}const o=document.createElement("button");o.type="button",o.textContent="Restaurar valores del perfil",o.onclick=()=>{S2(e),a()},n.append(o);const a=()=>r.forEach(u=>u());return((h=Dn(e)).controlSync??(h.controlSync=[])).push(a),n.addEventListener("toggle",a),n.addEventListener("focusin",a),i.append(n),a(),n}const zt=(i,e=.77,t=0)=>new jt({color:i,roughness:e,metalness:t});function pt(i,e,t,n,s,r,o,a,h=!0){const u=new Je(new Yn(Math.max(.005,e),Math.max(.005,t),Math.max(.005,n)),a);return u.position.set(s,r,o),u.castShadow=h,u.receiveShadow=!0,i.add(u),u}function ui(i,e,t,n,s){const r=new Q(...e),o=new Q(...t),a=o.clone().sub(r),h=new Je(new Qt(n*.87,n,a.length(),10),s);return h.position.copy(r).add(o).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new Q(0,1,0),a.normalize()),h.castShadow=!0,i.add(h),h}function Ki(i,e,t,n,s,r){const o=new hi;s.forEach(([u,l],c)=>c?o.lineTo(-u,l):o.moveTo(-u,l)),o.closePath();const a=new wi(o,{depth:n-t,bevelEnabled:!1});a.rotateY(Math.PI/2),a.translate(t,0,0);const h=new Je(a,r);return h.name=e,h.castShadow=h.receiveShadow=!0,i.add(h),h}function Va(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,o],a)=>a?i.lineTo(r,o):i.moveTo(r,o)),i.closePath(),i.fill(),i.restore()}function Ch(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#f0efec",e.fillRect(0,0,128,128);let t=812;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let r=0;r<2100;r++)e.fillStyle=r%3===0?"#ffffff60":"#60564c23",e.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new mn(i);return s.colorSpace=Xt,s.wrapS=s.wrapT=Tn,s.repeat.set(3,3),s}function Oo(i,{width:e,height:t,x:n,y:s,z:r,rotation:o=0,color:a,lines:h=[]}){const u=document.createElement("canvas");u.width=1600,u.height=Math.min(1600,Math.max(140,Math.round(1600*t/e)));const l=u.getContext("2d"),c=u.width,f=u.height;if(a&&(l.fillStyle=a,l.fillRect(0,0,c,f)),l.textBaseline="middle",h.length){const x=f*.135;Va(l,c*.14,f*.16,x),l.fillStyle="white",l.font=`800 ${x}px Arial`,l.textAlign="left",l.fillText("SENATI",c*.23,f*.16,c*.68),l.font=`600 ${f*.087}px Arial`,h.forEach((m,S)=>l.fillText(m,c*.095,f*(.35+.109*S),c*.83))}else Va(l,c*.25,f*.5,f*.7),l.fillStyle="white",l.font=`900 ${f*.92}px Arial`,l.textAlign="center",l.fillText("SENATI",c*.56,f*.51,c*.61);const d=new mn(u);d.colorSpace=Xt;const p=new pn({map:d,transparent:!a,depthWrite:!!a}),g=new Je(new rn(e,t),p);return g.position.set(n,s,r),g.rotation.y=o,i.add(g),g}function C2({shell:i,envelope:e,structure:t,roof:n,width:s,depth:r,levelHeight:o,levels:a,front:h,back:u,walkBounds:l,facadeColor:c,signColor:f}){const d=ae=>ae*s/56,p=ae=>ae*r/38,g=o*a,x=s*(27.8/34),m=d(1.15),S=m-x/2,E=m+x/2,y=zt(c,.91),B=zt(new vt(c).lerp(new vt("#d5d0c7"),.3),.87);y.map=B.map=Ch();const N=zt("#242c2e",.94),q=zt("#a8aba9",.56,.25),F=zt("#d4d9da",.4,.38),A=zt("#e5e7e7",.74),R=zt(f,.65),j=zt(new vt(f).multiplyScalar(.64),.7),te=["#2d434d","#455860","#5b727b","#27333a"].map(ae=>zt(ae,.29,.13)),se=new Xn({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:kt}),de=new jt({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),me=[],Me=p(6.2),De=Me/a,he=.6,Te=(ae,$e)=>(ae>0?h:u)+ae*(p(.14)+Me*(1-$e/g)),Oe=(ae,$e)=>Te(ae,$e*o)-ae*De*.4,We=(ae,$e)=>Oe(ae,$e)+ae*.45,Pe=ae=>E-ae*he;pt(e,x,.48,r-2.4,m,-.18,0,B);for(const ae of[1,-1]){const $e=new Tt;$e.name=ae>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add($e);const it=15;for(let re=0;re<a;re++){const M=re*o,U=Oe(ae,re),$=Pe(re),k=$-S,w=(S+$)/2,Y=k/it,ne=M+o*.52,le=o*.42;pt($e,k,o,.5,w,M+o/2,U-ae*.25,N),pt($e,k,o*.3,.34,w,M+o*.15,U+ae*.13,B),pt($e,k,o*.26,.62,w,M+o*.87,U+ae*.14,y);for(let _e=0;_e<it;_e++){const Ie=S+Y*(_e+.5),Ve=te[(re*3+_e*7+(ae>0?0:2))%te.length];pt($e,Y-.085,le,.05,Ie,ne,U+ae*.03,Ve,!1),pt($e,.045,le,.11,Ie+Y/2-.025,ne,U+ae*.07,q,!1),pt($e,Y-.04,.055,.11,Ie,ne+le*.26,U+ae*.07,q,!1),(_e+re)%3===0&&pt($e,.038,le*.74,.085,Ie,ne-le*.11,U+ae*.065,q,!1);for(const Ge of[.33,.66])pt($e,.03,le,.05,Ie-Y/2+Y*Ge,ne,U+ae*.06,N,!1)}for(const _e of[ne-le/2,ne+le/2])pt($e,k,.075,.2,w,_e,U+ae*.06,q,!1);for(let _e=0;_e<=5;_e++){const Ie=S+k*_e/5,Ve=U+ae*.27,Ge=U+ae*.3;Ki(t,"Contrafuerte escalonado",Ie-d(.38),Ie+d(.38),[[Ve-.48,M],[Ve+.48,M],[Ge+.25,M+o*.74],[Ge-.25,M+o*.74]],y)}for(const[_e,Ie]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(Ie!==re)continue;const Ve=S+Y*(_e+.5),Ge=M+o*.3+.25;pt($e,.88,.49,.36,Ve,Ge,U+ae*.11,A);const Qe=new Je(new Qt(.17,.17,.024,14),N);Qe.rotation.x=Math.PI/2,Qe.position.set(Ve-.13,Ge,U+ae*.3),$e.add(Qe);for(let lt=0;lt<4;lt++)pt($e,.19,.018,.026,Ve+.22,Ge-.12+.08*lt,U+ae*.3,q,!1)}}const Ze=Oe(ae,a-1)+ae*.1,st=Pe(a-1),qe=(st-S)*.97,dt=(S+st)/2,Ye=Math.min(5.6,o*1.45),Se=g+Ye/2+.17;pt(i,qe,Ye,.28,dt,Se,Ze,R),Oo(i,{width:qe-.16,height:Ye-.14,x:dt,y:Se,z:Ze+ae*.151,rotation:ae>0?0:Math.PI,color:f});for(let re=0;re<10;re++){const M=dt+(re/9-.5)*qe*.94;pt(i,.09,.27,.13,M,g+.14,Ze,N),ui(i,[M,g+.08,Ze-ae*1.2],[M,Se+.18,Ze-ae*.15],.028,N)}const xe=zt("#7d848a",.62,.3);for(const re of[dt-qe/2+.08,dt+qe/2-.08]){const M=Ze-ae*p(3.6),U=Ze-ae*.16;Ki(i,"Armazón lateral del letrero",re-.05,re+.05,[[M,g+.2],[U,g+.2],[U,Se+Ye/2]],xe);for(const $ of[.33,.66])ui(i,[re,g+.2,M+(U-M)*$],[re,g+.2+(Ye+.1)*$,M+(U-M)*$],.055,N)}const ze=We(ae,0)+ae*.3;me.push({x0:S,x1:E,z0:Math.min(ae>0?h:u,ze),z1:Math.max(ae>0?h:u,ze)})}const He=l.left,tt=Math.min(He-d(4),S-d(.12)),Re=p(-3.25),oe=p(10.6),ce=oe-Re,Le=(Re+oe)/2,ve=p(-.75),we=Math.min(1.32,ce*.113),et=Math.min(3.2,o*.67),bt=o*1.29,K=bt-.29,Ue=we*2+Math.min(.85,ce*.067),ye=ve-Ue/2,Ee=ve+Ue/2,be=Te(-1,0),Ce=Te(1,0),Be=zt(new vt(c).multiplyScalar(.79),.94);Be.map=y.map,Be.color.set(c).multiplyScalar(.92);const je=zt(new vt(f).multiplyScalar(.58),.72),_t=[[be,0],[Re,0],[Re,g+.21],[Math.min(Re-p(2),Te(-1,g)-p(.16)),g+.21]],St=[[oe,0],[Ce,0],[Math.max(oe+p(1.8),Te(1,g-o*.82)+p(.16)),g-o*.82],[oe,g-o*.82]];Ki(e,"Muro lateral de concreto junto a la entrada",tt,He+.1,_t,Be),Ki(e,"Volumen inclinado a la derecha de la entrada",tt,He+.1,St,Be),me.push({x0:tt,x1:He,z0:be,z1:Re},{x0:tt,x1:He,z0:oe,z1:Ce});const G=new Tt;G.name="Entrada principal · plaza lateral",G.position.set(He,0,ve),G.rotation.y=-Math.PI/2,i.add(G);const C=new Tt;C.name="Puerta principal de vidrio de dos hojas",G.add(C);const ue=[];for(const ae of[-1,1]){const $e=new Tt;$e.name=ae<0?"Hoja izquierda":"Hoja derecha",$e.position.x=ae*we,C.add($e),ue.push($e);const it=-ae*(we-.027)/2,Ze=we-.035;pt($e,Ze-.075,et-.11,.043,it,et/2,0,se,!1);for(const qe of[-1,1])pt($e,.047,et,.071,it+qe*Ze/2,et/2,0,F,!1);for(const qe of[.035,et-.025])pt($e,Ze,.054,.071,it,qe,0,F,!1);pt($e,Ze-.087,.29,.015,it,1.08,.027,de,!1);const st=-ae*(we-.16);ui($e,[st,.93,.075],[st,1.3,.075],.018,F);for(const qe of[.96,1.27])pt($e,.028,.025,.063,st,qe,.05,F,!1)}function H(){ue[0].rotation.y=-Math.PI*.49,ue[1].rotation.y=Math.PI*.49}H();const fe=Ue/2-we;for(const ae of[-1,1])pt(C,fe-.035,et,.049,ae*(we+fe/2),et/2,0,se,!1),pt(C,.063,K,.094,ae*Ue/2,K/2,0,F,!1),pt(C,.061,et,.097,ae*(we+.04),et/2,0,F,!1);const ie=K-et;pt(C,Ue,ie,.06,0,et+ie/2,0,se,!1);for(let ae=1;ae<4;ae++)pt(C,.052,ie,.1,-Ue/2+Ue*ae/4,et+ie/2,.01,F,!1);for(let ae=0;ae<=3;ae++)pt(C,Ue,.055,.1,0,et+ie*ae/3,.01,F,!1);const Ne=Math.min(.53,ie*.29);pt(C,2*we,Ne,.075,0,et+Ne/2+.09,.058,j);{const ae=2*we-.045,$e=Ne-.03,it=Oo(C,{width:ae,height:$e,x:0,y:et+Ne/2+.09,z:.099,color:f}),Ze=it.material.map.image,st=Ze.getContext("2d"),qe=Ze.width,dt=qe*$e/ae;st.save(),st.scale(1,Ze.height/dt),st.fillStyle=f,st.fillRect(0,0,qe,dt),Va(st,qe*.17,dt*.5,dt*.68),st.fillStyle="#fff",st.textAlign="left",st.textBaseline="middle",st.font=`800 ${dt*.62}px Arial`,st.fillText("SENATI",qe*.34,dt*.53,qe*.58),st.restore(),it.material.map.needsUpdate=!0}const b=Ee+.045,z=oe-b,X=b+z*.5,D=Math.min(1.05,z*.085),T=bt-.22,V=T*.6,O=new Tt;O.name="Muro azul y directorio de escuelas",i.add(O);const ee=He-Math.min(d(2.3),He-tt-1),v=He+.1-ee,_=ee+v/2;pt(O,v,T,X-D/2-b,_,T/2,(b+X-D/2)/2,je),pt(O,v,T,oe-X-D/2,_,T/2,(oe+X+D/2)/2,je),pt(O,v,V,D,_,V/2,X,je),pt(O,.09,T-V,D,ee+.55,(V+T)/2,X,N),me.push({x0:ee,x1:He,z0:b,z1:oe}),pt(O,.28,T,ye-Re,He-.04,T/2,(ye+Re)/2,y);const P=(X-D/2-b)*.91;Oo(O,{width:P,height:T*.69,x:ee-.014,y:T*.6,z:b+P*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const I=He-tt,L=new Tt;L.name="Vuelos, barandas y paños azules del lateral",e.add(L);const W=[bt,o*1.72,o*3.52];for(const ae of W){if(ae>=g-.55||ae===bt)continue;if(ae>o*2.5){const qe=I-.9;pt(L,qe,.3,ce,He+.1-qe/2,ae,Le,Be),pt(L,qe,.055,ce,He+.1-qe/2,ae-.18,Le,je);continue}const $e=bt-.22,it=ae-.2,Ze=tt+.3;pt(L,He+.1-Ze,it-$e,ce,(He+.1+Ze)/2,(it+$e)/2,Le,y),pt(L,He+.1-Ze,.07,ce,(He+.1+Ze)/2,$e-.03,Le,A);const st=Ze+.08;for(const qe of[it+.32,it+.55])ui(L,[st,qe,Re+.12],[st,qe,oe-.12],.024,F);for(let qe=0;qe<=16;qe++){const dt=Re+.12+(ce-.24)*qe/16;ui(L,[st,it,dt],[st,it+.58,dt],.027,F)}}const J=o*1.72-.2,Z=Math.min(g-.55,o*3.52-.33);if(Z>J){const ae=Z-J,$e=(Z+J)/2,it=X-D/2-b,Ze=oe-(X+D/2);pt(L,.3,ae,it,He-.22,$e,b+it/2,je),pt(L,.3,ae,Ze,He-.22,$e,oe-Ze/2,je),pt(L,.09,ae,D,He+.03,$e,X,N);const st=b-Re,qe=zt(new vt(c).multiplyScalar(.4),.95);pt(L,.12,ae,st,He+.05,$e,Re+st/2,qe);const dt=Math.min(1.3,I-.4),Ye=4,Se=M=>Re+st*M/Ye,xe=M=>J+ae*M/Ye,ze=[[Re,J],[b,J]];for(let M=Ye-1;M>=0;M--)ze.push([Se(M+1),xe(M+1)],[Se(M),xe(M+1)]);Ki(L,"Escalera de concreto pegada a la pared sobre la puerta",He+.1-dt,He+.1,ze,zt(new vt(c).multiplyScalar(.5),.95));const re=zt(new vt(c).lerp(new vt("#e4e0d8"),.35),.97);re.map=y.map;for(let M=1;M<=Ye;M++){const U=(Se(M)+Se(M-1))/2,$=st/Ye;pt(L,dt+.22,.1,$+.08,He+.1-(dt+.22)/2,xe(M)+.05,U,re,!1),pt(L,.1,.26,$,He+.1-dt-.12,xe(M)-.1,U,zt(new vt(c).multiplyScalar(.62),.95),!1),pt(L,.05,ae/Ye-.3,$-.04,He+.1-dt-.1,xe(M)-.28-(ae/Ye-.3)/2,U,A,!1)}}pt(L,.24,g-Z,ce,He+.06,(g+Z)/2,Le,y);for(const ae of[o*3.98,o*4.62]){if(ae>=g-.65)continue;const $e=12,it=ce/$e,Ze=o*.3;for(let st=0;st<$e;st++){const qe=Re+(st+.5)*it;pt(L,.085,Ze,it-.05,He-.25,ae,qe,te[st%te.length],!1),pt(L,.12,Ze,.055,He-.29,ae,qe+it/2,A,!1)}for(const st of[-1,1])pt(L,.14,.08,ce,He-.3,ae+st*Ze/2,Le,A,!1)}ge();function ge(){const ae=new Tt;ae.name="Fachada SENATI · volúmenes de la referencia",i.add(ae);const $e=zt("#d9dcda",.78),it=zt("#b4b8b6",.85),Ze=He-tt,st=o*1.02,qe=g-st/2+.4,dt=Ze+1.35,Ye=He-dt/2+.1;pt(ae,dt,st,ce*.97,Ye,qe,Le,$e);for(let ne=1;ne<12;ne++)pt(ae,.025,st-.12,.05,Ye-dt/2-.012,qe,Le+ce*.97*(ne/12-.5),it,!1);const Se=g-o*.82;Ki(ae,"Cierre superior del paño derecho",He+.9,He+1.25,[[oe,Se-.1],[Te(1,Se),Se-.1],[Te(1,g),g+.2],[oe,g+.2]],y);const xe=Math.min(p(3.5),ce*.27),ze=g+o*.86,re=He+.8,M=tt-1.45,U=Be.clone();U.color.multiplyScalar(1.08),pt(ae,re-M,ze+1.35,xe,(re+M)/2,(ze-1.35)/2,oe+xe/2-.12,U),me.push({x0:M,x1:tt,z0:oe-.12,z1:oe+xe-.12});for(let ne=0;ne<6;ne++){const le=Re-p(2.6)+ne*(ce+p(1.6))/6;ui(ae,[tt+.35,g,le],[tt+.35,g+1.55,le],.03,F),pt(ae,.22,.24,.3,tt+.28,g+1.6,le,A)}const $=Math.min(p(2.7),ce*.2),k=o*1.18,w=.55,Y=(ne,le,_e,Ie,Ve,Ge,Qe,lt)=>{const gt=Oo(ae,{width:le,height:_e,x:Ie,y:Ve,z:Ge,rotation:Qe,color:lt}),wt=gt.material.map.image,Et=wt.getContext("2d"),ct=wt.width,yt=ct*_e/le;Et.save(),Et.scale(1,wt.height/yt),Et.fillStyle=lt,Et.fillRect(0,0,ct,yt),Va(Et,ct*.22,yt*.075,ct*.17),Et.fillStyle="#fff",Et.textAlign="left",Et.textBaseline="middle",Et.font=`800 ${ct*.14}px Arial`,Et.fillText("SENATI",ct*.35,yt*.075,ct*.55),Et.textAlign="center",Et.font=`800 ${ct*.13}px Arial`,ne.forEach((xt,ht)=>Et.fillText(xt,ct*.5,yt*(.18+.095*ht),ct*.9)),Et.fillStyle="#35b8e8",Et.fillRect(ct*.08,yt*.43,ct*.84,yt*.012);for(let xt=0;xt<7;xt++)Et.fillRect(ct*.12,yt*(.5+.06*xt),ct*(.76-.07*(xt%3)),yt*.009);Et.restore(),gt.material.map.needsUpdate=!0,gt.name="Banderola · "+ne.join(" ");const pe={x:Math.sin(Qe),z:Math.cos(Qe)},Ke={x:Math.cos(Qe),z:-Math.sin(Qe)},ut=pt(ae,le+.1,_e+.1,.12,Ie-pe.x*.07,Ve,Ge-pe.z*.07,F);ut.rotation.y=Qe;for(const xt of[-.32,.32])for(const ht of[-.3,.3]){const Ct=Ie+Ke.x*le*ht,At=Ge+Ke.z*le*ht;ui(ae,[Ct-pe.x*.12,Ve+_e*xt,At-pe.z*.12],[Ct-pe.x*w,Ve+_e*xt,At-pe.z*w],.035,F)}};Y(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],$,k,tt-w,k/2+.62,Re-$/2-p(.35),-Math.PI/2,"#0b3f9c"),Y(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,Ze*.8),k*.9,tt+(He-tt)*.42,k*.45+.62,Re+w,0,"#0a6f9e")}const Ae=1.35,ke=-.012,rt=Te(-1,0)-.86,Mt=Te(1,0)+.86,Ut=(ae,$e,it,Ze,st,qe,dt=ke)=>{const Ye=pt(i,it-$e,Ae+dt,st-Ze,($e+it)/2,(dt-Ae)/2,(Ze+st)/2,qe);Ye.name=ae};Ut("Relleno de la base",He,E+.3,rt+.2,Mt-.2,y,-.4),Ut("Base del paño izquierdo",tt+.02,He,rt+.2,Re,y),Ut("Base del paño derecho",tt+.02,He,oe,Mt-.2,y);for(const[ae,$e]of[[rt-.08,rt+.22],[Mt-.22,Mt+.08]])Ut("Muro azul de la base",tt,E+.55,ae,$e,R,.1);Ut("Muro azul del extremo",E+.25,E+.55,rt+.22,Mt-.22,R,.1);for(let ae=0;ae<a;ae++){const $e=Oe(-1,ae)-.2,it=Oe(1,ae)+.2,Ze=Pe(ae);pt(e,.43,o,it-$e,Ze+.115,ae*o+o/2,($e+it)/2,y),pt(e,.9,o*.26,it-$e+.5,Ze+.1,ae*o+o*.87,($e+it)/2,y)}const mt=(()=>{const ae=new Tt;ae.name="Posterior V17 · volúmenes y portal abierto",e.add(ae);const $e=E,it=at=>$e+d(at),Ze=p,st=g,qe=o,dt=zt("#eaeae4",.78),Ye=zt("#f3f4f0",.66),Se=zt("#BFA78F",.91),xe=zt("#8A7B6E",.96),ze=Ch();Se.map=xe.map=ze,Se.bumpMap=xe.bumpMap=ze,Se.bumpScale=.045,xe.bumpScale=.035;const re=zt("#0047AB",.62),M=zt("#162631",.26,.23),U=zt("#17467A",.21,.2),$=new Xn({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:kt}),k=(at,Ht,Zt,ln,cn,un,An,Rn,Jn=!0)=>{const li=pt(ae,Zt-Ht,cn-ln,An-un,(Ht+Zt)/2,(ln+cn)/2,(un+An)/2,Rn,Jn);return li.name=at,li},w=(at,Ht,Zt,ln,cn,un,An,Rn)=>{const Jn=k(at,Ht,Zt,ln,cn,un,An,Rn);return cn>1&&me.push({x0:Ht,x1:Zt,z0:un,z1:An}),Jn},Y=it(10),ne=Y-4,le=ne-.24,_e=Y-.7,Ie=_e-1.35,Ve=Y+3.2,Ge=Ze(-14.6);for(const at of[1,-1]){const Ht=at>0?Ze(14.65):Ge,Zt=Te(at,0),ln=Te(at,st),cn=at>0?Ie-.18:ne;Ki(ae,at>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",it(-4.1),cn,[[Ht,0],[Zt,0],[ln,st+.12],[Ht,st+.12]],Se),me.push({x0:it(-4.1),x1:cn,z0:Math.min(Ht,Zt),z1:Math.max(Ht,Zt)})}w("Aleta azul SENATI",it(-.2),Ie,0,st+2.85,Ze(12.7),Ze(15.05),re);function Qe({name:at,x0:Ht,x1:Zt,y0:ln,y1:cn,z0:un,z1:An,winY0:Rn,winY1:Jn,count:li,gap:Xi,material:Ln,glass:ms=M}){const mi=Zt-.24,uu=(An-un)/li;k(at+" · fondo",Ht,mi,ln,cn,un,An,Ln),k(at+" · antepecho",mi,Zt,ln,Rn,un,An,Ln),k(at+" · dintel",mi,Zt,Jn,cn,un,An,Ln);for(let Jr=0;Jr<li;Jr++){const dl=un+Jr*uu,hu=dl+uu,fu=dl+Xi/2,du=hu-Xi/2;k(at+" · machón",mi,Zt,Rn,Jn,dl,fu,Ln),k(at+" · ventana "+(Jr+1),mi+.025,mi+.065,Rn+.035,Jn-.035,fu+.035,du-.035,ms,!1),k(at+" · machón",mi,Zt,Rn,Jn,du,hu,Ln)}}const lt=Ze(6.9),gt=Ze(12.2);for(let at=0;at<2;at++)Qe({name:"Bloque blanco inferior N"+(at+1),x0:it(.05),x1:_e,y0:at*qe,y1:(at+1)*qe,z0:lt,z1:gt,winY0:at*qe+qe*.3,winY1:at*qe+qe*.72,count:1,gap:(gt-lt)*.58,material:dt});me.push({x0:it(.05),x1:_e,z0:lt,z1:gt});const wt=Ze(.65),Et=Ze(12.55),ct=st-.13,yt=st-qe*1.85;Qe({name:"Voladizo superior blanco",x0:it(-.85),x1:Ve,y0:yt,y1:ct,z0:wt,z1:Et,winY0:yt+qe*.47,winY1:yt+qe*.88,count:7,gap:(Et-wt)/7*.48,material:dt}),k("Sofito del gran voladizo blanco",Y,Ve-.015,yt-.1,yt-.008,wt,Et,Ye),k("Paño oscuro bajo voladizo blanco",it(.1),Ie-.28,2*qe,yt-.11,lt,gt,M);for(const at of[2*qe+.11,2*qe+.61])k("Baranda de bloque blanco",_e-.1,_e-.055,at,at+.045,lt,gt,F,!1);for(let at=lt+.12;at<gt;at+=.9)k("Poste de baranda de bloque blanco",_e-.12,_e-.045,2*qe,2*qe+.66,at,at+.045,F,!1);for(let at=1;at<7;at++)k("Junta de revestimiento blanco",Ve+.002,Ve+.008,yt+qe*.91,ct-.08,wt+(Et-wt)*at/7-.009,wt+(Et-wt)*at/7+.009,Ye,!1);const pe=Ze(-9.65),Ke=Ze(-1.1),ut=(pe+Ke)/2,xt=Ke-pe,ht=Math.min(qe*2-.18,st*.45),Ct=Y+.55,At=Ct-3.5,Gt=it(.65),Ot=p(.56),Vt=Ze(-10.65),$t=Ze(.6);w("Jamba estructural posterior derecha",it(-.25),Y,0,ht,Vt,pe-Ot,Se),w("Jamba estructural posterior izquierda",it(-.25),Y,0,ht,Ke+Ot,$t,Se);for(const[at,Ht,Zt]of[["derecha",pe-Ot,pe],["izquierda",Ke,Ke+Ot]])w("Marco blanco lateral "+at,Gt,Ct,0,ht+.38,Ht,Zt,Ye);k("Gran marquesina de concreto",At-.65,Ct+.22,ht,ht+.55,pe-Ot,Ke+Ot,Se),k("Sofito blanco del portal",At-.65,Ct+.2,ht-.065,ht-.008,pe-Ot,Ke+Ot,Ye,!1),k("Cielo raso del portal",Gt,At-.65,ht-.09,ht,pe,Ke,dt),k("Pavimento del vestíbulo",Gt,Ct+.22,-.09,.035,pe-Ot,Ke+Ot,dt,!1);const Kt=[.035,Math.min(2.5,ht*.32),ht*.53,ht*.765,ht-.025],In=xt/4;for(let at=0;at<4;at++)for(let Ht=0;Ht<4;Ht++){const Zt=pe+Ht*In,ln=Zt+In,cn=Kt[at]+.055,un=Kt[at+1]-.055,An=k("Mampara posterior "+(at+1)+"×"+(Ht+1),At-.035,At+.015,cn,un,Zt+.055,ln-.055,at===0?$:at===1&&Ht%2===0?U:Ht===1?M:U,!1);at===0&&[1,2].includes(Ht)&&(An.name+=" · hoja corrediza")}for(let at=0;at<=4;at++)k("Montante aluminio",At+.025,At+.13,Kt[0],ht,pe+In*at-.045,pe+In*at+.045,F,!1);for(const at of Kt)k("Travesaño aluminio",At+.025,At+.13,at-.035,at+.035,pe,Ke,F,!1);for(const at of[ut-.22,ut+.22])k("Tirador de puerta",At+.15,At+.22,.92,1.52,at-.027,at+.027,F,!1);k("Carril de puertas corredizas",At-.12,At+.2,Kt[1]-.045,Kt[1]+.045,pe+In,Ke-In,F,!1),k("Fondo del vestíbulo posterior",Gt,Gt+.2,0,ht-.09,pe,Ke,zt("#364954",.85),!1);const nr=new pn({color:"#fff4d9"});for(const at of[ut-In,ut,ut+In])k("Luz de vestíbulo",Gt+.55,At-.8,ht-.15,ht-.11,at-.12,at+.12,nr,!1);const ds=ht+.55,hl=Math.max(ds+.9,st-qe*1.72);k("Cuerpo beige del logotipo SENATI",it(-.3),Y,ds,hl,Vt,$t,Se),k("Remate vertical del cuerpo central",it(-.3),Y,hl,st,Vt,$t,Se);const Wr=Ze(-14.6),Xr=Vt;w("Zócalo del ala posterior derecha",it(-.3),ne,0,qe,Wr,Xr,Se);for(let at=1;at<a;at++){const Ht=at*qe,Zt=(at+1)*qe,ln=le-at*.1;Qe({name:"Concreto escalonado alto "+at,x0:it(-.3),x1:ln,y0:Ht,y1:Zt,z0:Wr,z1:Xr,winY0:Ht+qe*.27,winY1:Ht+qe*.66,count:2,gap:(Xr-Wr)*.07,material:Se,glass:at===a-2?U:M}),k("Fascia de concreto "+at,ln,ne,Zt-.21,Zt,Wr,Xr,xe)}for(let at=ds+qe;at<st-.2;at+=qe)k("Junta horizontal de concreto",Y+.003,Y+.009,at,at+.023,Vt+.05,$t-.05,xe,!1);function ou(at,Ht,Zt,ln,cn,un,An=[]){const Rn=new hi;Ht.forEach(([Xi,Ln],ms)=>ms?Rn.lineTo(Xi*cn,Ln*un):Rn.moveTo(Xi*cn,Ln*un)),Rn.closePath();for(const Xi of An){const Ln=new Na;Xi.forEach(([ms,fl],mi)=>mi?Ln.lineTo(ms*cn,fl*un):Ln.moveTo(ms*cn,fl*un)),Ln.closePath(),Rn.holes.push(Ln)}const Jn=new wi(Rn,{depth:.1,bevelEnabled:!1});Jn.rotateY(Math.PI/2);const li=new Je(Jn,Ye);li.position.set(Y+.035,ln,Zt),li.name=at,li.castShadow=!0,ae.add(li)}const ir=hl-ds,nd=ds+ir*.7,id=Math.min(p(2.7),ir*.56),sd=ir*.44;ou("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],ut,nd,id,sd);const rd={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},od=Math.min(p(6.8),xt*.83),au=od/7.1,ad=Math.min(qe*.45,ir*.27);[..."SENATI"].forEach((at,Ht)=>ou("Letra "+at,rd[at].map(([Zt,ln])=>[Zt-.5,ln-.5]),ut+(2.5-Ht)*au*1.18,ds+ir*.245,au,ad,at==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const sr=Ze(-15.1),rr=Ze(12.25),ps=Math.min(2.65,qe*.73),qr=st+.4+ps/2,jr=Y+.35,lu=rr-sr;k("Cartel azul posterior completo",jr-.22,jr,qr-ps/2,qr+ps/2,sr,rr,re);const wn=document.createElement("canvas");wn.width=3072,wn.height=Math.round(wn.width*ps/lu);const Pi=wn.getContext("2d");Pi.fillStyle="#0047AB",Pi.fillRect(0,0,wn.width,wn.height),Pi.fillStyle="#fff",Pi.font=`700 ${Math.floor(wn.height*.38)}px Arial`,Pi.textBaseline="middle",Pi.textAlign="center",Pi.fillText("Excelencia en",wn.width/2,wn.height*.28,wn.width*.93),Pi.fillText("Formación Tecnológica",wn.width/2,wn.height*.72,wn.width*.93);const cu=new mn(wn);cu.colorSpace=Xt;const Yr=new Je(new rn(lu-.06,ps-.06),new pn({map:cu}));Yr.name="Texto posterior completo",Yr.rotation.y=Math.PI/2,Yr.position.set(jr+.018,qr,(sr+rr)/2),ae.add(Yr);for(const at of[sr+.3,rr-.3,(sr+rr)/2])ui(ae,[it(.7),st+.18,at],[jr-.23,qr-ps*.34,at],.09,q);return me.push({x0:it(-.25),x1:At+.03,z0:pe,z1:Ke}),{baseX:it(-.35),frontX:Math.max(Ct+.22,_e,Y),lowFace:_e,logoFace:Y,cantFace:Ve,wingFace:ne,blueFace:Ie,doorX:At,doorZ:ut,doorZ0:pe,doorZ1:Ke,z0:Te(-1,0),z1:Te(1,0),leftBlockZ:Ze(9.5)}})(),nt=He-.06,Pt=E+1.35;return pt(n,Pt-nt,.45,Oe(1,a-1)-Oe(-1,a-1)+1,(nt+Pt)/2,g+.15,(Oe(1,a-1)+Oe(-1,a-1))/2,B),{entry:{side:"left",x:He,z:ve,halfWidth:we,frontZ:h,approach:{x:tt-d(6.6),z:ve,yaw:-Math.PI/2}},entranceLayout:{westX:tt,blueX:ee,recessStart:Re,recessEnd:oe,blueStart:b,doorX:He,doorZ:ve,halfWidth:we},rightBoundary:E+.7,obstacles:me,rear:mt,setDoorOpen:H}}function Ph({shell:i,envelope:e,roof:t,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const o of[i,e])o.traverse(a=>{a.isMesh&&a.userData.originalMaterial&&(a.material=s==="transparente"?a.userData.ghostMaterial:a.userData.originalMaterial)});i.visible=s!=="estructura",e.visible=s!=="estructura",n.visible=s!=="exterior",t.visible=!!r&&s!=="estructura"}function P2(i,e,t){const n=r=>({...r,x0:e(r.x0),x1:e(r.x1),z0:t(r.z0),z1:t(r.z1)}),s=r=>({...r,x:e(r.x),xMin:e(r.xMin),xMax:e(r.xMax),zTop:t(r.zTop),zBottom:t(r.zBottom),...r.accessZ===void 0?{}:{z:t(r.z),accessZ:t(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:e(r.x),z:t(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function H2(i,{width:e=pc,depth:t=mc,levelHeight:n=xx,levels:s=6,mode:r="exterior",roofVisible:o=!1,facadeColor:a="#988e83",signColor:h="#1251cb"}={}){const u=new Tt;u.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(u);const{x:l,z:c}=vx(e,t);u.scale.set(1,1,1);const f=H=>H*l,d=H=>H*c,p=P2(Ei,f,d),g=Xf.map(H=>({...H,x0:f(H.x0),x1:f(H.x1),z0:d(H.z0),z1:d(H.z1)})),x=yx.map(H=>({...H,x:f(H.x),z:d(H.z)})),m=Sx.map(H=>({axis:H.axis,x0:f(H.x0),x1:f(H.x1),z0:d(H.z0),z1:d(H.z1)})),S=Ex.map(H=>({...H,x:f(H.x),xMin:f(H.xMin),xMax:f(H.xMax),zTop:d(H.zTop),zBottom:d(H.zBottom)})),E=eu.map(H=>({...H,x:f(H.x),xMin:f(H.xMin),xMax:f(H.xMax),z:d(H.z),zTop:d(H.zTop),zBottom:d(H.zBottom),accessZ:d(H.accessZ)})),y=E[0],B=Mx.map(H=>({...H,x0:f(H.x0),x1:f(H.x1),z0:d(H.z0),z1:d(H.z1)})),N=new Tt;N.name="Fachada",u.add(N);const q=new Tt;q.name="Soportes inclinados visibles",u.add(q);const F=new Tt;F.name="Muros envolventes",u.add(F);const A=new Tt;A.name="Losas esquemáticas (no verificadas)",u.add(A);const R=new Tt;R.name="Azotea",u.add(R);const j=new Tt;j.name="Acceso y entorno referencial",u.add(j);const te=zt(h,.48),se=new Xn({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:kt}),de=n*s,me={left:f(-13.02*56/34),right:f(14.48*56/34),back:d(-8.7*38/20),front:d(8.7*38/20)},Me=Math.max(t/2-2.2,me.front+.2),De=Math.min(-t/2+1.16,me.back-.2),he=C2({shell:N,envelope:F,structure:q,roof:R,width:e,depth:t,levelHeight:n,levels:s,front:Me,back:De,walkBounds:me,facadeColor:a,signColor:h}),Te=new jt({color:16777215,roughness:.82,map:A2()}),Oe=zt(5268851,.58,.26),We=zt(15001835,.63),Pe=zt(15921386,.88),He=zt(16317179,.43),tt=zt(9727050,.77);zt(4685223,.73);const Re=zt(5465979,.34,.62),oe=new Tt;oe.name="Dos escaleras · comunicación vertical",A.add(oe);const ce=new Tt;ce.name="Ascensor didáctico · cabina y puertas",A.add(ce);const Le=[],ve=Array.from({length:s},()=>[]),we=.12,et=n-.17,bt=[...S.map(H=>({x0:H.xMin,x1:H.xMax,z0:H.zTop,z1:H.zBottom})),...E.map(H=>({x0:H.xMin,x1:H.xMax,z0:H.zTop,z1:H.zBottom}))];function K(H,fe){const ie=p.atrium,Ne={x0:ie.x0,x1:ie.x1,z0:ie.z0,z1:ie.z1},b=fe?[...bt,Ne,...Math.abs(H-n)<.001?p.stairs.map(D=>({x0:D.xMin,x1:D.xMax,z0:D.zTop,z1:D.zBottom})):[]]:[],z=[me.left,me.right,...fe?b.flatMap(D=>[D.x0,D.x1]):[]].sort((D,T)=>D-T),X=[me.back,me.front,...fe?b.flatMap(D=>[D.z0,D.z1]):[]].sort((D,T)=>D-T);for(let D=0;D<z.length-1;D++)for(let T=0;T<X.length-1;T++){const V=z[D],O=z[D+1],ee=X[T],v=X[T+1],_=(V+O)/2,P=(ee+v)/2;fe&&b.some(I=>_>I.x0&&_<I.x1&&P>I.z0&&P<I.z1)||O-V<.01||v-ee<.01||pt(A,O-V,.15,v-ee,_,H,(ee+v)/2,Te,!1)}}const Ue=(H,fe,ie,Ne,b,z=et)=>{Ne-ie>.04&&pt(H,we,z,Ne-ie,fe,b+z/2,(ie+Ne)/2,Pe,!1)},ye=(H,fe,ie,Ne,b,z=et)=>{Ne-ie>.04&&pt(H,Ne-ie,z,we,(ie+Ne)/2,b+z/2,fe,Pe,!1)};function Ee(H,fe="#24527a"){const ie=document.createElement("canvas");ie.width=1024,ie.height=192;const Ne=ie.getContext("2d");Ne.fillStyle=fe,Ne.fillRect(0,0,ie.width,ie.height),Ne.fillStyle="#fff",Ne.textAlign="center",Ne.textBaseline="middle",Ne.font="bold 79px Arial",Ne.fillText(H,512,96,996);const b=new mn(ie);return b.colorSpace=Xt,new pn({map:b,side:kt})}function be(H,fe,ie,Ne,b=2.7,z="#24527a",X=.06){const D=new Je(new rn(b,.36),Ee(fe,z));D.rotation.x=-Math.PI/2,D.position.set(ie,X,Ne),H.add(D)}function Ce(H,fe,ie,Ne){const b=.72*l,z=2*b-.04,X=new Tt;X.position.set(fe.x-b+.02,Ne,fe.z),H.add(X),pt(X,z,2.4,.052,z/2,1.22,0,fe.kind==="bathroom"?Pe:se,!1),pt(X,.04,2.4,.07,z-.02,1.22,0,Re,!1),Le.push({floor:ie,id:fe.id,label:fe.label,x:fe.x,z:fe.z,side:"z",pivot:X,rotation:(fe.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:b}),ye(H,fe.z,fe.x-b,fe.x+b,Ne+2.44,Math.max(.05,et-2.44))}function Be(H,fe,ie,Ne,b,z){const X=z("#506573",.58,.26);function D(T,V,O,ee){b(H,T,1.05,V,O,Ne+.6,ee,X,!1),ie.push({x0:O-T/2,x1:O+T/2,z0:ee-V/2,z1:ee+V/2})}for(const T of fe){for(const V of[T.xMin-.07,T.xMax+.07])D(.1,T.zBottom-T.zTop,V,(T.zTop+T.zBottom)/2);D(T.xMax-T.xMin+.2,.1,T.x,T.zBottom+.07)}}function je(H,fe,ie,Ne,b,z,X,D,T){const V=D("#f7f8f4",.34),O=D("#b8d7db",.67),ee=D("#e0e7e8",.81),v=D("#7a8994",.45,.35);function _(P,I,L,W,J,Z,ge){X(H,P,I,L,W,b+J,Z,ge,!1),Ne.push({x0:W-P/2,x1:W+P/2,z0:Z-L/2,z1:Z+L/2})}for(const P of fe){const I=(P.x0+P.x1)/2,L=(P.z0+P.z1)/2,W=P.x1-P.x0,J=P.z1-P.z0,Z=P.side==="upper"?-1:1,ge=Z<0?P.z0:P.z1;X(H,W-.16,.018,J-.16,I,b+.09,L,O,!1),T(H,P.label,I,L,Math.min(W-.3,3.2),"#17677b",b+.113);const Ae=ge-Z*.83;for(const ke of[-W*.24,W*.24]){const rt=I+ke;_(.48,.39,.66,rt,.25,Ae,V),_(.48,.44,.22,rt,.65,Ae+Z*.25,V),X(H,.44,.045,.46,rt,b+.48,Ae-Z*.05,V,!1)}_(.1,2.02,Math.min(2,J*.27),I,1.02,ge-Z*Math.min(1,J*.135),ee);for(const ke of[L-.55,L+.55]){const rt=P.x0+.43;_(.64,.1,.78,rt,.82,ke,V),_(.28,.65,.26,rt,.41,ke,V),X(H,.045,.19,.045,rt-.16,b+.96,ke,v,!1)}X(H,.035,.8,1.65,P.x0+.07,b+1.49,L,v,!1)}for(const P of ie){for(const I of[P.xMin-.075,P.xMax+.075])_(.12,z-.17,P.zBottom-P.zTop,I,(z-.17)/2,(P.zTop+P.zBottom)/2,ee);T(H,P.name,P.x,P.zBottom+.85,3.25,"#20684b",b+.101),T(H,"ESCALERA / SALIDA",P.x,P.zTop-.85,3.1,"#20684b",b+.101)}}for(let H=0;H<s;H++){const fe=H*n;K(fe,H!==0);const ie=new Tt;ie.name=`Planta ${H+1} · salas, pasillos, dos escaleras y ascensor`,A.add(ie);const Ne=H===0?p.rooms:g,b=H===0?p.bathrooms:B,z=H===0?p.stairs:S,X=H===0?p.elevators:E;for(const D of H===0?p.walls:m)D.axis==="z"?ye(ie,D.z0,D.x0,D.x1,fe):Ue(ie,D.x0,D.z0,D.z1,fe),ve[H].push({x0:Math.min(D.x0,D.x1)-.11,x1:Math.max(D.x0,D.x1)+.11,z0:Math.min(D.z0,D.z1)-.11,z1:Math.max(D.z0,D.z1)+.11});for(const D of X)ve[H].push({x0:D.xMin-.12,x1:D.xMin+.12,z0:D.zTop-.12,z1:D.zBottom+.12},{x0:D.xMax-.12,x1:D.xMax+.12,z0:D.zTop-.12,z1:D.zBottom+.12},{x0:D.xMin-.12,x1:D.xMax+.12,z0:D.zTop-.12,z1:D.zTop+.12},{x0:D.xMin-.12,x1:D.xMax+.12,z0:D.zBottom-.12,z1:D.zBottom+.12});for(const D of H===0?p.doors:x)Ce(ie,D,H,fe);H!==0&&je(ie,b,z,ve[H],fe,n,pt,zt,be);for(const D of Ne){const T=(D.x0+D.x1)/2,V=(D.z0+D.z1)/2;if(H!==0&&be(ie,`${H+1} · ${D.label}`,T,V,Math.min(2.8,D.x1-D.x0-.2),"#2e5680",fe+.09),D.pcs){const O=T+(D.side==="lower"?-1.7*l:0),ee=D.z0+.75;pt(ie,Math.min(1.6,D.x1-D.x0-.22),.8,.07,O,fe+1.69,D.z0+.18,He,!1),pt(ie,1.05,.08,.56,O,fe+.78,ee,tt);for(const v of[-.44,.44])pt(ie,.07,.74,.45,O+v,fe+.39,ee,tt,!1);ve[H].push({x0:O-.525,x1:O+.525,z0:ee-.28,z1:ee+.28})}}H!==0&&be(ie,"GALERÍA · PISO "+(H+1),0,d(5.55),4.1,"#246a61",fe+.092),H===1&&Be(ie,p.stairs,ve[H],fe,pt,zt);for(const D of X){be(ie,D.id.toUpperCase(),D.x,D.accessZ+.2,1.85,"#126f7a",fe+.075);const T=new Je(new rn(1.65,.4),Ee(D.id.toUpperCase()+" · "+(H+1),"#125b71"));T.position.set(D.x,fe+2.9,D.zBottom+.08),ie.add(T)}}wx({parent:A,levelHeight:n,levels:s,X:f,Z:d,floorWallBoxes:ve,put:pt,mat:zt});for(const[H,fe,ie]of[...p.stairs.map(Ne=>[Ne,0,Math.min(1,s-1)]),...S.map(Ne=>[Ne,1,s-1])]){const b=(H.zBottom-H.zTop)/21;for(let z=fe;z<ie;z++)for(let X=0;X<21;X++){const D=(X+1)*n/21,T=H.zBottom-(X+.5)*b;if(pt(oe,H.xMax-H.xMin-.16,.13,b+.02,H.x,z*n+D-.06,T,We,!1),X%4===0)for(const V of[H.xMin+.1,H.xMax-.1])ui(oe,[V,z*n+D+.06,T],[V,z*n+D+1.03,T],.019,Oe)}for(let z=fe;z<ie;z++)for(const X of[H.xMin+.1,H.xMax-.1])ui(oe,[X,z*n+1.11,H.zBottom],[X,(z+1)*n+1.11,H.zTop],.03,Oe)}for(const[H,fe,ie]of[...p.elevators.map(Ne=>[Ne,0,1]),...E.map(Ne=>[Ne,1,s])]){if(ie<=fe)continue;const Ne=(ie-fe)*n,b=(fe+ie)*n/2;for(const z of[H.xMin,H.xMax])pt(ce,.11,Ne,H.zBottom-H.zTop,z,b,(H.zBottom+H.zTop)/2,Re,!1);pt(ce,H.xMax-H.xMin,Ne,.11,H.x,b,H.zTop,Re,!1);for(let z=fe;z<ie;z++){const X=z*n;for(const D of[H.x-.5,H.x+.5])pt(ce,.96,2.48,.07,D,X+1.28,H.zBottom,se,!1);pt(ce,H.xMax-H.xMin,.12,.08,H.x,X+2.57,H.zBottom,Re,!1),pt(ce,.14,.38,.1,H.xMax+.12,X+1.35,H.zBottom+.22,te,!1)}}function _t(H,fe,ie){const Ne=Le.find(b=>b.floor===H&&b.id===fe);return Ne?(Ne.open=!!ie,Ne.pivot.rotation.y=Ne.open?Ne.rotation:0,!0):!1}const St=S,G=y,C={left:f(-8.7*56/34),right:f(8.45*56/34),back:d(-3.15*38/20),front:d(2.3*38/20)},ue=Lx(j,{width:e,depth:t*1.14,signColor:h,entrance:he.entranceLayout,buildingObstacles:he.obstacles,rear:he.rear});for(const H of[N,F])H.traverse(fe=>{if(fe.isMesh&&fe.material){if(fe.position.y>de+.45)return;fe.userData.originalMaterial=fe.material;const ie=fe.material.clone();ie.transparent=!0,ie.opacity=.2,ie.depthWrite=!1,fe.userData.ghostMaterial=ie}});return Ph({shell:N,envelope:F,roof:R,interior:A,mode:r,roofVisible:o}),{root:u,roof:R,shell:N,envelope:F,interior:A,structure:q,environment:j,campus:ue,footprint:{left:me.left,right:he.rightBoundary,back:De,front:Me},classroomDoors:Le,setClassroomDoorOpen:_t,classroomBounds:C,scaleX:l,scaleZ:c,width:e,depth:t,setDoorOpen:he.setDoorOpen,entry:he.entry,stairs:St[1],staircases:St,elevator:G,elevators:E,rooms:g,bathrooms:B,ground:p,roomsByFloor:H=>H===0?p.rooms:g,stairsByFloor:H=>H===0?p.stairs:H===1?[...p.stairs,...S]:S,elevatorsByFloor:H=>H===0?p.elevators:E,firstFloorWalls:ve[0],floorWallBoxes:ve,firstFloorIsEV52:!0,walkBounds:{left:me.left,right:me.right,back:me.back,front:me.front},setMode(H,fe){Ph({shell:N,envelope:F,roof:R,interior:A,mode:H,roofVisible:fe})}}}export{vx as $,Ha as A,ri as B,vt as C,Rp as D,Zd as E,Gc as F,Tt as G,Tp as H,Yn as I,us as J,Gn as K,Sc as L,Xn as M,hi as N,wi as O,On as P,ol as Q,Cp as R,xf as S,Nr as T,mn as U,Q as V,mx as W,pn as X,fn as Y,Jt as Z,Tn as _,_c as a,I2 as a0,Tx as a1,Qt as a2,Vr as a3,il as a4,Bi as a5,Xc as a6,gx as a7,k2 as a8,U2 as a9,Sf as aa,Xd as ab,_f as ac,Ei as ad,Xf as ae,ru as af,O2 as ag,ed as ah,td as ai,Qf as aj,Ah as ak,L2 as al,R2 as am,w2 as an,E2 as ao,F2 as ap,Kc as aq,Lp as ar,ld as as,cd as at,Ks as au,Pp as av,Br as aw,jn as ax,Xt as b,Oi as c,kt as d,qs as e,xx as f,mc as g,pc as h,Xe as i,z2 as j,N2 as k,Of as l,G2 as m,jt as n,Je as o,Ip as p,B2 as q,V2 as r,Nt as s,vn as t,yf as u,Hc as v,rn as w,Dp as x,H2 as y,Ys as z};
