/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cd={ROTATE:0,DOLLY:1,PAN:2},ud={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Oh=0,pc=1,Bh=2,Cc=1,Pc=2,Ii=3,Ni=0,Un=1,on=2,Dn=0,As=1,ia=2,mc=3,gc=4,Dc=5,hi=100,kh=101,Vh=102,Gh=103,Hh=104,ir=200,Wh=201,Xh=202,qh=203,sa=204,ra=205,oa=206,jh=207,aa=208,Yh=209,Zh=210,Jh=211,$h=212,Kh=213,Qh=214,la=0,ca=1,ua=2,Cs=3,ha=4,fa=5,da=6,pa=7,nl=0,ef=1,tf=2,Zi=0,Ic=1,Lc=2,Uc=3,il=4,zc=5,Nc=6,Fc=7,Oc=300,Ps=301,Ds=302,Wr=303,ma=304,eo=306,kn=1e3,us=1001,ga=1002,Vn=1003,nf=1004,Ur=1005,si=1006,Qo=1007,ji=1008,di=1009,Bc=1010,kc=1011,hr=1012,sl=1013,hs=1014,fi=1015,ri=1016,rl=1017,ol=1018,Is=1020,Vc=35902,Gc=35899,Hc=1021,Wc=1022,jn=1023,fr=1026,Ls=1027,al=1028,ll=1029,Xc=1030,cl=1031,ul=1033,Fr=33776,Or=33777,Br=33778,kr=33779,xa=35840,va=35841,_a=35842,Ma=35843,Sa=36196,ya=37492,Ea=37496,ba=37808,Ta=37809,wa=37810,Aa=37811,Ra=37812,Ca=37813,Pa=37814,Da=37815,Ia=37816,La=37817,Ua=37818,za=37819,Na=37820,Fa=37821,Oa=36492,Ba=36494,ka=36495,Va=36283,Ga=36284,Ha=36285,Wa=36286,sf=3200,rf=3201,to=0,of=1,qi="",cn="srgb",fs="srgb-linear",Xr="linear",un="srgb",Es=7680,xc=519,af=512,lf=513,cf=514,qc=515,uf=516,hf=517,ff=518,df=519,Xa=35044,pf=35048,vc="300 es",Ti=2e3,qr=2001;class ds{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Su=1234567;const or=Math.PI/180,jr=180/Math.PI;function zi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function Yt(i,e,t){return Math.max(e,Math.min(t,i))}function jc(i,e){return(i%e+e)%e}function hd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function fd(i,e,t){return i!==e?(t-i)/(e-i):0}function Vr(i,e,t){return(1-t)*i+t*e}function dd(i,e,t,n){return Vr(i,e,1-Math.exp(-t*n))}function pd(i,e=1){return e-Math.abs(jc(i,e*2)-e)}function md(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function gd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function vd(i,e){return i+Math.random()*(e-i)}function _d(i){return i*(.5-Math.random())}function Md(i){i!==void 0&&(Su=i);let e=Su+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sd(i){return i*or}function yd(i){return i*jr}function Ed(i){return(i&i-1)===0&&i!==0}function bd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Td(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wd(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),h=o(t/2),u=r((e+n)/2),l=o((e+n)/2),c=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*l,h*c,h*d,a*u);break;case"YZY":i.set(h*d,a*l,h*c,a*u);break;case"ZXZ":i.set(h*c,h*d,a*l,a*u);break;case"XZX":i.set(a*l,h*p,h*f,a*u);break;case"YXY":i.set(h*f,a*l,h*p,a*u);break;case"ZYZ":i.set(h*p,h*f,a*l,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const dr={DEG2RAD:or,RAD2DEG:jr,generateUUID:zi,clamp:Yt,euclideanModulo:jc,mapLinear:hd,inverseLerp:fd,lerp:Vr,damp:dd,pingpong:pd,smoothstep:md,smootherstep:gd,randInt:xd,randFloat:vd,randFloatSpread:_d,seededRandom:Md,degToRad:Sd,radToDeg:yd,isPowerOfTwo:Ed,ceilPowerOfTwo:bd,floorPowerOfTwo:Td,setQuaternionFromProperEuler:wd,normalize:dn,denormalize:yi};class Ke{constructor(e=0,t=0){Ke.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Yt(this.x,e.x,t.x),this.y=Yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Yt(this.x,e,t),this.y=Yt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _r{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let h=n[s+0],u=n[s+1],l=n[s+2],c=n[s+3];const d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(a===0){e[t+0]=h,e[t+1]=u,e[t+2]=l,e[t+3]=c;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=v;return}if(c!==v||h!==d||u!==f||l!==p){let x=1-a;const g=h*d+u*f+l*p+c*v,S=g>=0?1:-1,b=1-g*g;if(b>Number.EPSILON){const z=Math.sqrt(b),I=Math.atan2(z,g*S);x=Math.sin(x*I)/z,a=Math.sin(a*I)/z}const y=a*S;if(h=h*x+d*y,u=u*x+f*y,l=l*x+p*y,c=c*x+v*y,x===1-a){const z=1/Math.sqrt(h*h+u*u+l*l+c*c);h*=z,u*=z,l*=z,c*=z}}e[t]=h,e[t+1]=u,e[t+2]=l,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],h=n[s+1],u=n[s+2],l=n[s+3],c=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+l*c+h*f-u*d,e[t+1]=h*p+l*d+u*c-a*f,e[t+2]=u*p+l*f+a*d-h*c,e[t+3]=l*p-a*c-h*d-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,h=Math.sin,u=a(n/2),l=a(s/2),c=a(r/2),d=h(n/2),f=h(s/2),p=h(r/2);switch(o){case"XYZ":this._x=d*l*c+u*f*p,this._y=u*f*c-d*l*p,this._z=u*l*p+d*f*c,this._w=u*l*c-d*f*p;break;case"YXZ":this._x=d*l*c+u*f*p,this._y=u*f*c-d*l*p,this._z=u*l*p-d*f*c,this._w=u*l*c+d*f*p;break;case"ZXY":this._x=d*l*c-u*f*p,this._y=u*f*c+d*l*p,this._z=u*l*p+d*f*c,this._w=u*l*c-d*f*p;break;case"ZYX":this._x=d*l*c-u*f*p,this._y=u*f*c+d*l*p,this._z=u*l*p-d*f*c,this._w=u*l*c+d*f*p;break;case"YZX":this._x=d*l*c+u*f*p,this._y=u*f*c+d*l*p,this._z=u*l*p-d*f*c,this._w=u*l*c-d*f*p;break;case"XZY":this._x=d*l*c-u*f*p,this._y=u*f*c-d*l*p,this._z=u*l*p+d*f*c,this._w=u*l*c+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],h=t[9],u=t[2],l=t[6],c=t[10],d=n+a+c;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(l-h)*f,this._y=(r-u)*f,this._z=(o-s)*f}else if(n>a&&n>c){const f=2*Math.sqrt(1+n-a-c);this._w=(l-h)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+u)/f}else if(a>c){const f=2*Math.sqrt(1+a-n-c);this._w=(r-u)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(h+l)/f}else{const f=2*Math.sqrt(1+c-n-a);this._w=(o-s)/f,this._x=(r+u)/f,this._y=(h+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Yt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,h=t._y,u=t._z,l=t._w;return this._x=n*l+o*a+s*u-r*h,this._y=s*l+o*h+r*a-n*u,this._z=r*l+o*u+n*h-s*a,this._w=o*l-n*a-s*h-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const h=1-a*a;if(h<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const u=Math.sqrt(h),l=Math.atan2(u,a),c=Math.sin((1-t)*l)/u,d=Math.sin(t*l)/u;return this._w=o*c+this._w*d,this._x=n*c+this._x*d,this._y=s*c+this._y*d,this._z=r*c+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(e=0,t=0,n=0){J.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,h=e.w,u=2*(o*s-a*n),l=2*(a*t-r*s),c=2*(r*n-o*t);return this.x=t+h*u+o*c-a*l,this.y=n+h*l+a*u-r*c,this.z=s+h*c+r*l-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Yt(this.x,e.x,t.x),this.y=Yt(this.y,e.y,t.y),this.z=Yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Yt(this.x,e,t),this.y=Yt(this.y,e,t),this.z=Yt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,h=t.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tl.copy(this).projectOnVector(e),this.sub(Tl)}reflect(e){return this.sub(Tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Tl=new J,yu=new _r;class qt{constructor(e,t,n,s,r,o,a,h,u){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,u)}set(e,t,n,s,r,o,a,h,u){const l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=h,l[6]=n,l[7]=o,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],h=n[6],u=n[1],l=n[4],c=n[7],d=n[2],f=n[5],p=n[8],v=s[0],x=s[3],g=s[6],S=s[1],b=s[4],y=s[7],z=s[2],I=s[5],j=s[8];return r[0]=o*v+a*S+h*z,r[3]=o*x+a*b+h*I,r[6]=o*g+a*y+h*j,r[1]=u*v+l*S+c*z,r[4]=u*x+l*b+c*I,r[7]=u*g+l*y+c*j,r[2]=d*v+f*S+p*z,r[5]=d*x+f*b+p*I,r[8]=d*g+f*y+p*j,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],l=e[8];return t*o*l-t*a*u-n*r*l+n*a*h+s*r*u-s*o*h}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],l=e[8],c=l*o-a*u,d=a*h-l*r,f=u*r-o*h,p=t*c+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=c*v,e[1]=(s*u-l*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(l*t-s*h)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*h-u*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*o+u*a)+o+e,-s*u,s*h,-s*(-u*o+h*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(wl.makeScale(e,t)),this}rotate(e){return this.premultiply(wl.makeRotation(-e)),this}translate(e,t){return this.premultiply(wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wl=new qt;function mf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gf(){const i=qa("canvas");return i.style.display="block",i}const Eu={};function Yr(i){i in Eu||(Eu[i]=!0,console.warn(i))}function Ad(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const bu=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tu=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rd(){const i={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===un&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===un&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fs]:{primaries:e,whitePoint:n,transfer:Xr,toXYZ:bu,fromXYZ:Tu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:n,transfer:un,toXYZ:bu,fromXYZ:Tu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}const sn=Rd();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Os;class xf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Os===void 0&&(Os=qa("canvas")),Os.width=e.width,Os.height=e.height;const s=Os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Cd=0;class hl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Al(s[o].image)):r.push(Al(s[o]))}else r=Al(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pd=0;const Rl=new J;class zn extends ds{constructor(e=zn.DEFAULT_IMAGE,t=zn.DEFAULT_MAPPING,n=us,s=us,r=si,o=ji,a=jn,h=di,u=zn.DEFAULT_ANISOTROPY,l=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=zi(),this.name="",this.source=new hl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kn:e.x=e.x-Math.floor(e.x);break;case us:e.x=e.x<0?0:1;break;case ga:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kn:e.y=e.y-Math.floor(e.y);break;case us:e.y=e.y<0?0:1;break;case ga:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Oc;zn.DEFAULT_ANISOTROPY=1;class pn{constructor(e=0,t=0,n=0,s=1){pn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const h=e.elements,u=h[0],l=h[4],c=h[8],d=h[1],f=h[5],p=h[9],v=h[2],x=h[6],g=h[10];if(Math.abs(l-d)<.01&&Math.abs(c-v)<.01&&Math.abs(p-x)<.01){if(Math.abs(l+d)<.1&&Math.abs(c+v)<.1&&Math.abs(p+x)<.1&&Math.abs(u+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(u+1)/2,y=(f+1)/2,z=(g+1)/2,I=(l+d)/4,j=(c+v)/4,L=(p+x)/4;return b>y&&b>z?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=I/n,r=j/n):y>z?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=I/s,r=L/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=j/r,s=L/r),this.set(n,s,r,t),this}let S=Math.sqrt((x-p)*(x-p)+(c-v)*(c-v)+(d-l)*(d-l));return Math.abs(S)<.001&&(S=1),this.x=(x-p)/S,this.y=(c-v)/S,this.z=(d-l)/S,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Yt(this.x,e.x,t.x),this.y=Yt(this.y,e.y,t.y),this.z=Yt(this.z,e.z,t.z),this.w=Yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Yt(this.x,e,t),this.y=Yt(this.y,e,t),this.z=Yt(this.z,e,t),this.w=Yt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vf extends ds{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pn(0,0,e,t),this.scissorTest=!1,this.viewport=new pn(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new zn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new hl(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends vf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Yc extends zn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _f extends zn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ai{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xi):xi.fromBufferAttribute(r,o),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(e.matrixWorld),this.union(uo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),ho.subVectors(this.max,Er),Bs.subVectors(e.a,Er),ks.subVectors(e.b,Er),Vs.subVectors(e.c,Er),es.subVectors(ks,Bs),ts.subVectors(Vs,ks),gs.subVectors(Bs,Vs);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-gs.z,gs.y,es.z,0,-es.x,ts.z,0,-ts.x,gs.z,0,-gs.x,-es.y,es.x,0,-ts.y,ts.x,0,-gs.y,gs.x,0];return!Cl(t,Bs,ks,Vs,ho)||(t=[1,0,0,0,1,0,0,0,1],!Cl(t,Bs,ks,Vs,ho))?!1:(fo.crossVectors(es,ts),t=[fo.x,fo.y,fo.z],Cl(t,Bs,ks,Vs,ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Oi=[new J,new J,new J,new J,new J,new J,new J,new J],xi=new J,uo=new Ai,Bs=new J,ks=new J,Vs=new J,es=new J,ts=new J,gs=new J,Er=new J,ho=new J,fo=new J,xs=new J;function Cl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xs.fromArray(i,r);const a=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),h=e.dot(xs),u=t.dot(xs),l=n.dot(xs);if(Math.max(-Math.max(h,u,l),Math.min(h,u,l))>a)return!1}return!0}const Dd=new Ai,br=new J,Pl=new J;class ps{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Dd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);const t=br.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(br,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(Pl)),this.expandByPoint(br.copy(e.center).sub(Pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Bi=new J,Dl=new J,po=new J,ns=new J,Il=new J,mo=new J,Ll=new J;class no{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Dl.copy(e).add(t).multiplyScalar(.5),po.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(Dl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(po),a=ns.dot(this.direction),h=-ns.dot(po),u=ns.lengthSq(),l=Math.abs(1-o*o);let c,d,f,p;if(l>0)if(c=o*h-a,d=o*a-h,p=r*l,c>=0)if(d>=-p)if(d<=p){const v=1/l;c*=v,d*=v,f=c*(c+o*d+2*a)+d*(o*c+d+2*h)+u}else d=r,c=Math.max(0,-(o*d+a)),f=-c*c+d*(d+2*h)+u;else d=-r,c=Math.max(0,-(o*d+a)),f=-c*c+d*(d+2*h)+u;else d<=-p?(c=Math.max(0,-(-o*r+a)),d=c>0?-r:Math.min(Math.max(-r,-h),r),f=-c*c+d*(d+2*h)+u):d<=p?(c=0,d=Math.min(Math.max(-r,-h),r),f=d*(d+2*h)+u):(c=Math.max(0,-(o*r+a)),d=c>0?r:Math.min(Math.max(-r,-h),r),f=-c*c+d*(d+2*h)+u);else d=o>0?-r:r,c=Math.max(0,-(o*d+a)),f=-c*c+d*(d+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(Dl).addScaledVector(po,d),f}intersectSphere(e,t){Bi.subVectors(e.center,this.origin);const n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,h;const u=1/this.direction.x,l=1/this.direction.y,c=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),l>=0?(r=(e.min.y-d.y)*l,o=(e.max.y-d.y)*l):(r=(e.max.y-d.y)*l,o=(e.min.y-d.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),c>=0?(a=(e.min.z-d.z)*c,h=(e.max.z-d.z)*c):(a=(e.max.z-d.z)*c,h=(e.min.z-d.z)*c),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,s,r){Il.subVectors(t,e),mo.subVectors(n,e),Ll.crossVectors(Il,mo);let o=this.direction.dot(Ll),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,e);const h=a*this.direction.dot(mo.crossVectors(ns,mo));if(h<0)return null;const u=a*this.direction.dot(Il.cross(ns));if(u<0||h+u>o)return null;const l=-a*ns.dot(Ll);return l<0?null:this.at(l/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nn{constructor(e,t,n,s,r,o,a,h,u,l,c,d,f,p,v,x){nn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,u,l,c,d,f,p,v,x)}set(e,t,n,s,r,o,a,h,u,l,c,d,f,p,v,x){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=h,g[2]=u,g[6]=l,g[10]=c,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nn().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Gs.setFromMatrixColumn(e,0).length(),r=1/Gs.setFromMatrixColumn(e,1).length(),o=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),u=Math.sin(s),l=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){const d=o*l,f=o*c,p=a*l,v=a*c;t[0]=h*l,t[4]=-h*c,t[8]=u,t[1]=f+p*u,t[5]=d-v*u,t[9]=-a*h,t[2]=v-d*u,t[6]=p+f*u,t[10]=o*h}else if(e.order==="YXZ"){const d=h*l,f=h*c,p=u*l,v=u*c;t[0]=d+v*a,t[4]=p*a-f,t[8]=o*u,t[1]=o*c,t[5]=o*l,t[9]=-a,t[2]=f*a-p,t[6]=v+d*a,t[10]=o*h}else if(e.order==="ZXY"){const d=h*l,f=h*c,p=u*l,v=u*c;t[0]=d-v*a,t[4]=-o*c,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*l,t[9]=v-d*a,t[2]=-o*u,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){const d=o*l,f=o*c,p=a*l,v=a*c;t[0]=h*l,t[4]=p*u-f,t[8]=d*u+v,t[1]=h*c,t[5]=v*u+d,t[9]=f*u-p,t[2]=-u,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){const d=o*h,f=o*u,p=a*h,v=a*u;t[0]=h*l,t[4]=v-d*c,t[8]=p*c+f,t[1]=c,t[5]=o*l,t[9]=-a*l,t[2]=-u*l,t[6]=f*c+p,t[10]=d-v*c}else if(e.order==="XZY"){const d=o*h,f=o*u,p=a*h,v=a*u;t[0]=h*l,t[4]=-c,t[8]=u*l,t[1]=d*c+v,t[5]=o*l,t[9]=f*c-p,t[2]=p*c-f,t[6]=a*l,t[10]=v*c+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Id,e,Ld)}lookAt(e,t,n){const s=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),is.crossVectors(n,Kn),is.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),is.crossVectors(n,Kn)),is.normalize(),go.crossVectors(Kn,is),s[0]=is.x,s[4]=go.x,s[8]=Kn.x,s[1]=is.y,s[5]=go.y,s[9]=Kn.y,s[2]=is.z,s[6]=go.z,s[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],h=n[8],u=n[12],l=n[1],c=n[5],d=n[9],f=n[13],p=n[2],v=n[6],x=n[10],g=n[14],S=n[3],b=n[7],y=n[11],z=n[15],I=s[0],j=s[4],L=s[8],w=s[12],A=s[1],Y=s[5],ee=s[9],re=s[13],he=s[2],ae=s[6],_e=s[10],Ve=s[14],pe=s[3],Re=s[7],Ne=s[11],Qe=s[15];return r[0]=o*I+a*A+h*he+u*pe,r[4]=o*j+a*Y+h*ae+u*Re,r[8]=o*L+a*ee+h*_e+u*Ne,r[12]=o*w+a*re+h*Ve+u*Qe,r[1]=l*I+c*A+d*he+f*pe,r[5]=l*j+c*Y+d*ae+f*Re,r[9]=l*L+c*ee+d*_e+f*Ne,r[13]=l*w+c*re+d*Ve+f*Qe,r[2]=p*I+v*A+x*he+g*pe,r[6]=p*j+v*Y+x*ae+g*Re,r[10]=p*L+v*ee+x*_e+g*Ne,r[14]=p*w+v*re+x*Ve+g*Qe,r[3]=S*I+b*A+y*he+z*pe,r[7]=S*j+b*Y+y*ae+z*Re,r[11]=S*L+b*ee+y*_e+z*Ne,r[15]=S*w+b*re+y*Ve+z*Qe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],h=e[9],u=e[13],l=e[2],c=e[6],d=e[10],f=e[14],p=e[3],v=e[7],x=e[11],g=e[15];return p*(+r*h*c-s*u*c-r*a*d+n*u*d+s*a*f-n*h*f)+v*(+t*h*f-t*u*d+r*o*d-s*o*f+s*u*l-r*h*l)+x*(+t*u*c-t*a*f-r*o*c+n*o*f+r*a*l-n*u*l)+g*(-s*a*l-t*h*c+t*a*d+s*o*c-n*o*d+n*h*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],l=e[8],c=e[9],d=e[10],f=e[11],p=e[12],v=e[13],x=e[14],g=e[15],S=c*x*u-v*d*u+v*h*f-a*x*f-c*h*g+a*d*g,b=p*d*u-l*x*u-p*h*f+o*x*f+l*h*g-o*d*g,y=l*v*u-p*c*u+p*a*f-o*v*f-l*a*g+o*c*g,z=p*c*h-l*v*h-p*a*d+o*v*d+l*a*x-o*c*x,I=t*S+n*b+s*y+r*z;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const j=1/I;return e[0]=S*j,e[1]=(v*d*r-c*x*r-v*s*f+n*x*f+c*s*g-n*d*g)*j,e[2]=(a*x*r-v*h*r+v*s*u-n*x*u-a*s*g+n*h*g)*j,e[3]=(c*h*r-a*d*r-c*s*u+n*d*u+a*s*f-n*h*f)*j,e[4]=b*j,e[5]=(l*x*r-p*d*r+p*s*f-t*x*f-l*s*g+t*d*g)*j,e[6]=(p*h*r-o*x*r-p*s*u+t*x*u+o*s*g-t*h*g)*j,e[7]=(o*d*r-l*h*r+l*s*u-t*d*u-o*s*f+t*h*f)*j,e[8]=y*j,e[9]=(p*c*r-l*v*r-p*n*f+t*v*f+l*n*g-t*c*g)*j,e[10]=(o*v*r-p*a*r+p*n*u-t*v*u-o*n*g+t*a*g)*j,e[11]=(l*a*r-o*c*r-l*n*u+t*c*u+o*n*f-t*a*f)*j,e[12]=z*j,e[13]=(l*v*s-p*c*s+p*n*d-t*v*d-l*n*x+t*c*x)*j,e[14]=(p*a*s-o*v*s-p*n*h+t*v*h+o*n*x-t*a*x)*j,e[15]=(o*c*s-l*a*s+l*n*h-t*c*h-o*n*d+t*a*d)*j,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,h=e.z,u=r*o,l=r*a;return this.set(u*o+n,u*a-s*h,u*h+s*a,0,u*a+s*h,l*a+n,l*h-s*o,0,u*h-s*a,l*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,h=t._w,u=r+r,l=o+o,c=a+a,d=r*u,f=r*l,p=r*c,v=o*l,x=o*c,g=a*c,S=h*u,b=h*l,y=h*c,z=n.x,I=n.y,j=n.z;return s[0]=(1-(v+g))*z,s[1]=(f+y)*z,s[2]=(p-b)*z,s[3]=0,s[4]=(f-y)*I,s[5]=(1-(d+g))*I,s[6]=(x+S)*I,s[7]=0,s[8]=(p+b)*j,s[9]=(x-S)*j,s[10]=(1-(d+v))*j,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Gs.set(s[0],s[1],s[2]).length();const o=Gs.set(s[4],s[5],s[6]).length(),a=Gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],vi.copy(this);const u=1/r,l=1/o,c=1/a;return vi.elements[0]*=u,vi.elements[1]*=u,vi.elements[2]*=u,vi.elements[4]*=l,vi.elements[5]*=l,vi.elements[6]*=l,vi.elements[8]*=c,vi.elements[9]*=c,vi.elements[10]*=c,t.setFromRotationMatrix(vi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ti,h=!1){const u=this.elements,l=2*r/(t-e),c=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let p,v;if(h)p=r/(o-r),v=o*r/(o-r);else if(a===Ti)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===qr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=c,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ti,h=!1){const u=this.elements,l=2/(t-e),c=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let p,v;if(h)p=1/(o-r),v=o/(o-r);else if(a===Ti)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===qr)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=c,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=p,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Gs=new J,vi=new nn,Id=new J(0,0,0),Ld=new J(1,1,1),is=new J,go=new J,Kn=new J,wu=new nn,Au=new _r;class pi{constructor(e=0,t=0,n=0,s=pi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],h=s[1],u=s[5],l=s[9],c=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,f),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Au.setFromEuler(this),this.setFromQuaternion(Au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pi.DEFAULT_ORDER="XYZ";class fl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ud=0;const Ru=new J,Hs=new _r,ki=new nn,xo=new J,Tr=new J,zd=new J,Nd=new _r,Cu=new J(1,0,0),Pu=new J(0,1,0),Du=new J(0,0,1),Iu={type:"added"},Fd={type:"removed"},Ws={type:"childadded",child:null},Ul={type:"childremoved",child:null};class ln extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ln.DEFAULT_UP.clone();const e=new J,t=new pi,n=new _r,s=new J(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nn},normalMatrix:{value:new qt}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(Cu,e)}rotateY(e){return this.rotateOnAxis(Pu,e)}rotateZ(e){return this.rotateOnAxis(Du,e)}translateOnAxis(e,t){return Ru.copy(e).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cu,e)}translateY(e){return this.translateOnAxis(Pu,e)}translateZ(e){return this.translateOnAxis(Du,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xo.copy(e):xo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Tr,xo,this.up):ki.lookAt(xo,Tr,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(ki),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Iu),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fd),Ul.child=e,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Iu),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,zd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Nd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const h=a.shapes;if(Array.isArray(h))for(let u=0,l=h.length;u<l;u++){const c=h[u];r(e.shapes,c)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let h=0,u=this.material.length;h<u;h++)a.push(r(e.materials,this.material[h]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const h=this.animations[a];s.animations.push(r(e.animations,h))}}if(t){const a=o(e.geometries),h=o(e.materials),u=o(e.textures),l=o(e.images),c=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),l.length>0&&(n.images=l),c.length>0&&(n.shapes=c),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const h=[];for(const u in a){const l=a[u];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}ln.DEFAULT_UP=new J(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _i=new J,Vi=new J,zl=new J,Gi=new J,Xs=new J,qs=new J,Lu=new J,Nl=new J,Fl=new J,Ol=new J,Bl=new pn,kl=new pn,Vl=new pn;class qn{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_i.subVectors(e,t),s.cross(_i);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_i.subVectors(s,t),Vi.subVectors(n,t),zl.subVectors(e,t);const o=_i.dot(_i),a=_i.dot(Vi),h=_i.dot(zl),u=Vi.dot(Vi),l=Vi.dot(zl),c=o*u-a*a;if(c===0)return r.set(0,0,0),null;const d=1/c,f=(u*h-a*l)*d,p=(o*l-a*h)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,n,s,r,o,a,h){return this.getBarycoord(e,t,n,s,Gi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Gi.x),h.addScaledVector(o,Gi.y),h.addScaledVector(a,Gi.z),h)}static getInterpolatedAttribute(e,t,n,s,r,o){return Bl.setScalar(0),kl.setScalar(0),Vl.setScalar(0),Bl.fromBufferAttribute(e,t),kl.fromBufferAttribute(e,n),Vl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Bl,r.x),o.addScaledVector(kl,r.y),o.addScaledVector(Vl,r.z),o}static isFrontFacing(e,t,n,s){return _i.subVectors(n,t),Vi.subVectors(e,t),_i.cross(Vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),_i.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return qn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Xs.subVectors(s,n),qs.subVectors(r,n),Nl.subVectors(e,n);const h=Xs.dot(Nl),u=qs.dot(Nl);if(h<=0&&u<=0)return t.copy(n);Fl.subVectors(e,s);const l=Xs.dot(Fl),c=qs.dot(Fl);if(l>=0&&c<=l)return t.copy(s);const d=h*c-l*u;if(d<=0&&h>=0&&l<=0)return o=h/(h-l),t.copy(n).addScaledVector(Xs,o);Ol.subVectors(e,r);const f=Xs.dot(Ol),p=qs.dot(Ol);if(p>=0&&f<=p)return t.copy(r);const v=f*u-h*p;if(v<=0&&u>=0&&p<=0)return a=u/(u-p),t.copy(n).addScaledVector(qs,a);const x=l*p-f*c;if(x<=0&&c-l>=0&&f-p>=0)return Lu.subVectors(r,s),a=(c-l)/(c-l+(f-p)),t.copy(s).addScaledVector(Lu,a);const g=1/(x+v+d);return o=v*g,a=d*g,t.copy(n).addScaledVector(Xs,o).addScaledVector(qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},vo={h:0,s:0,l:0};function Gl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class It{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,sn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=sn.workingColorSpace){return this.r=e,this.g=t,this.b=n,sn.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=sn.workingColorSpace){if(e=jc(e,1),t=Yt(t,0,1),n=Yt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Gl(o,r,e+1/3),this.g=Gl(o,r,e),this.b=Gl(o,r,e-1/3)}return sn.colorSpaceToWorking(this,s),this}setStyle(e,t=cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){const n=Mf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return sn.workingToColorSpace(Bn.copy(this),e),Math.round(Yt(Bn.r*255,0,255))*65536+Math.round(Yt(Bn.g*255,0,255))*256+Math.round(Yt(Bn.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=sn.workingColorSpace){sn.workingToColorSpace(Bn.copy(this),t);const n=Bn.r,s=Bn.g,r=Bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let h,u;const l=(a+o)/2;if(a===o)h=0,u=0;else{const c=o-a;switch(u=l<=.5?c/(o+a):c/(2-o-a),o){case n:h=(s-r)/c+(s<r?6:0);break;case s:h=(r-n)/c+2;break;case r:h=(n-s)/c+4;break}h/=6}return e.h=h,e.s=u,e.l=l,e}getRGB(e,t=sn.workingColorSpace){return sn.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=cn){sn.workingToColorSpace(Bn.copy(this),e);const t=Bn.r,n=Bn.g,s=Bn.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(vo);const n=Vr(ss.h,vo.h,t),s=Vr(ss.s,vo.s,t),r=Vr(ss.l,vo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new It;It.NAMES=Mf;let Od=0;class Ri extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=As,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sa,this.blendDst=ra,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sa&&(n.blendSrc=this.blendSrc),this.blendDst!==ra&&(n.blendDst=this.blendDst),this.blendEquation!==hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const h=r[a];delete h.metadata,o.push(h)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class In extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bn=new J,_o=new Ke;let Bd=0;class Nn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xa,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix3(e),this.setXY(t,_o.x,_o.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=yi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array),s=dn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xa&&(e.usage=this.usage),e}}class Zc extends Nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Jc extends Nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ot extends Nn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let kd=0;const ui=new nn,Hl=new ln,js=new J,Qn=new Ai,wr=new Ai,Cn=new J;class Qt extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mf(e)?Jc:Zc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,n){return ui.makeTranslation(e,t,n),this.applyMatrix4(ui),this}scale(e,t,n){return ui.makeScale(e,t,n),this.applyMatrix4(ui),this}lookAt(e){return Hl.lookAt(e),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];wr.setFromBufferAttribute(a),this.morphTargetsRelative?(Cn.addVectors(Qn.min,wr.min),Qn.expandByPoint(Cn),Cn.addVectors(Qn.max,wr.max),Qn.expandByPoint(Cn)):(Qn.expandByPoint(wr.min),Qn.expandByPoint(wr.max))}Qn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Cn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Cn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],h=this.morphTargetsRelative;for(let u=0,l=a.count;u<l;u++)Cn.fromBufferAttribute(a,u),h&&(js.fromBufferAttribute(e,u),Cn.add(js)),s=Math.max(s,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],h=[];for(let L=0;L<n.count;L++)a[L]=new J,h[L]=new J;const u=new J,l=new J,c=new J,d=new Ke,f=new Ke,p=new Ke,v=new J,x=new J;function g(L,w,A){u.fromBufferAttribute(n,L),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,A),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,A),l.sub(u),c.sub(u),f.sub(d),p.sub(d);const Y=1/(f.x*p.y-p.x*f.y);isFinite(Y)&&(v.copy(l).multiplyScalar(p.y).addScaledVector(c,-f.y).multiplyScalar(Y),x.copy(c).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(Y),a[L].add(v),a[w].add(v),a[A].add(v),h[L].add(x),h[w].add(x),h[A].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let L=0,w=S.length;L<w;++L){const A=S[L],Y=A.start,ee=A.count;for(let re=Y,he=Y+ee;re<he;re+=3)g(e.getX(re+0),e.getX(re+1),e.getX(re+2))}const b=new J,y=new J,z=new J,I=new J;function j(L){z.fromBufferAttribute(s,L),I.copy(z);const w=a[L];b.copy(w),b.sub(z.multiplyScalar(z.dot(w))).normalize(),y.crossVectors(I,w);const Y=y.dot(h[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,Y)}for(let L=0,w=S.length;L<w;++L){const A=S[L],Y=A.start,ee=A.count;for(let re=Y,he=Y+ee;re<he;re+=3)j(e.getX(re+0)),j(e.getX(re+1)),j(e.getX(re+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new J,r=new J,o=new J,a=new J,h=new J,u=new J,l=new J,c=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),v=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,x),l.subVectors(o,r),c.subVectors(s,r),l.cross(c),a.fromBufferAttribute(n,p),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,x),a.add(l),h.add(l),u.add(l),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,h.x,h.y,h.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),l.subVectors(o,r),c.subVectors(s,r),l.cross(c),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Cn.fromBufferAttribute(e,t),Cn.normalize(),e.setXYZ(t,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(a,h){const u=a.array,l=a.itemSize,c=a.normalized,d=new u.constructor(h.length*l);let f=0,p=0;for(let v=0,x=h.length;v<x;v++){a.isInterleavedBufferAttribute?f=h[v]*a.data.stride+a.offset:f=h[v]*l;for(let g=0;g<l;g++)d[p++]=u[f++]}return new Nn(d,l,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Qt,n=this.index.array,s=this.attributes;for(const a in s){const h=s[a],u=e(h,n);t.setAttribute(a,u)}const r=this.morphAttributes;for(const a in r){const h=[],u=r[a];for(let l=0,c=u.length;l<c;l++){const d=u[l],f=e(d,n);h.push(f)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,h=o.length;a<h;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const u in h)h[u]!==void 0&&(e[u]=h[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const u=n[h];e.data.attributes[h]=u.toJSON(e.data)}const s={};let r=!1;for(const h in this.morphAttributes){const u=this.morphAttributes[h],l=[];for(let c=0,d=u.length;c<d;c++){const f=u[c];l.push(f.toJSON(e.data))}l.length>0&&(s[h]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const u in s){const l=s[u];this.setAttribute(u,l.clone(t))}const r=e.morphAttributes;for(const u in r){const l=[],c=r[u];for(let d=0,f=c.length;d<f;d++)l.push(c[d].clone(t));this.morphAttributes[u]=l}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,l=o.length;u<l;u++){const c=o[u];this.addGroup(c.start,c.count,c.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Uu=new nn,vs=new no,Mo=new ps,zu=new J,So=new J,yo=new J,Eo=new J,Wl=new J,bo=new J,Nu=new J,To=new J;class Ze extends ln{constructor(e=new Qt,t=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){bo.set(0,0,0);for(let h=0,u=r.length;h<u;h++){const l=a[h],c=r[h];l!==0&&(Wl.fromBufferAttribute(c,e),o?bo.addScaledVector(Wl,l):bo.addScaledVector(Wl.sub(t),l))}t.add(bo)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),vs.copy(e.ray).recast(e.near),!(Mo.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Mo,zu)===null||vs.origin.distanceToSquared(zu)>(e.far-e.near)**2))&&(Uu.copy(r).invert(),vs.copy(e.ray).applyMatrix4(Uu),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,c=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const x=d[p],g=o[x.materialIndex],S=Math.max(x.start,f.start),b=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let y=S,z=b;y<z;y+=3){const I=a.getX(y),j=a.getX(y+1),L=a.getX(y+2);s=wo(this,g,e,n,u,l,c,I,j,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let x=p,g=v;x<g;x+=3){const S=a.getX(x),b=a.getX(x+1),y=a.getX(x+2);s=wo(this,o,e,n,u,l,c,S,b,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const x=d[p],g=o[x.materialIndex],S=Math.max(x.start,f.start),b=Math.min(h.count,Math.min(x.start+x.count,f.start+f.count));for(let y=S,z=b;y<z;y+=3){const I=y,j=y+1,L=y+2;s=wo(this,g,e,n,u,l,c,I,j,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(h.count,f.start+f.count);for(let x=p,g=v;x<g;x+=3){const S=x,b=x+1,y=x+2;s=wo(this,o,e,n,u,l,c,S,b,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}}function Vd(i,e,t,n,s,r,o,a){let h;if(e.side===Un?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,e.side===Ni,a),h===null)return null;To.copy(a),To.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(To);return u<t.near||u>t.far?null:{distance:u,point:To.clone(),object:i}}function wo(i,e,t,n,s,r,o,a,h,u){i.getVertexPosition(a,So),i.getVertexPosition(h,yo),i.getVertexPosition(u,Eo);const l=Vd(i,e,t,n,So,yo,Eo,Nu);if(l){const c=new J;qn.getBarycoord(Nu,So,yo,Eo,c),s&&(l.uv=qn.getInterpolatedAttribute(s,a,h,u,c,new Ke)),r&&(l.uv1=qn.getInterpolatedAttribute(r,a,h,u,c,new Ke)),o&&(l.normal=qn.getInterpolatedAttribute(o,a,h,u,c,new J),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const d={a,b:h,c:u,normal:new J,materialIndex:0};qn.getNormal(So,yo,Eo,d.normal),l.face=d,l.barycoord=c}return l}class mi extends Qt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const h=[],u=[],l=[],c=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(l,3)),this.setAttribute("uv",new Ot(c,2));function p(v,x,g,S,b,y,z,I,j,L,w){const A=y/j,Y=z/L,ee=y/2,re=z/2,he=I/2,ae=j+1,_e=L+1;let Ve=0,pe=0;const Re=new J;for(let Ne=0;Ne<_e;Ne++){const Qe=Ne*Y-re;for(let Le=0;Le<ae;Le++){const je=Le*A-ee;Re[v]=je*S,Re[x]=Qe*b,Re[g]=he,u.push(Re.x,Re.y,Re.z),Re[v]=0,Re[x]=0,Re[g]=I>0?1:-1,l.push(Re.x,Re.y,Re.z),c.push(Le/j),c.push(1-Ne/L),Ve+=1}}for(let Ne=0;Ne<L;Ne++)for(let Qe=0;Qe<j;Qe++){const Le=d+Qe+ae*Ne,je=d+Qe+ae*(Ne+1),ht=d+(Qe+1)+ae*(Ne+1),Ie=d+(Qe+1)+ae*Ne;h.push(Le,je,Ie),h.push(je,ht,Ie),pe+=6}a.addGroup(f,pe,w),f+=pe,d+=Ve}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function pr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Hn(i){const e={};for(let t=0;t<i.length;t++){const n=pr(i[t]);for(const s in n)e[s]=n[s]}return e}function Gd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:sn.workingColorSpace}const Ei={clone:pr,merge:Hn};var Hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hd,this.fragmentShader=Wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=Gd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class $c extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const rs=new J,Fu=new Ke,Ou=new Ke;class ii extends $c{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=jr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jr*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,Fu,Ou),t.subVectors(Ou,Fu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(or*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const h=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*n/u,s*=o.width/h,n*=o.height/u}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ys=-90,Zs=1;class yf extends ln{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ii(Ys,Zs,e,t);s.layers=this.layers,this.add(s);const r=new ii(Ys,Zs,e,t);r.layers=this.layers,this.add(r);const o=new ii(Ys,Zs,e,t);o.layers=this.layers,this.add(o);const a=new ii(Ys,Zs,e,t);a.layers=this.layers,this.add(a);const h=new ii(Ys,Zs,e,t);h.layers=this.layers,this.add(h);const u=new ii(Ys,Zs,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,h]=t;for(const u of t)this.remove(u);if(e===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,h,u,l]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,l),e.setRenderTarget(c,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Kc extends zn{constructor(e=[],t=Ps,n,s,r,o,a,h,u,l){super(e,t,n,s,r,o,a,h,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ef extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Kc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mi(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:Dn});r.uniforms.tEquirect.value=t;const o=new Ze(s,r),a=t.minFilter;return t.minFilter===ji&&(t.minFilter=si),new yf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Ft extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xd={type:"move"};class ea{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,h=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const v of e.hand.values()){const x=t.getJointPose(v,n),g=this._getHandJoint(u,v);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}const l=u.joints["index-finger-tip"],c=u.joints["thumb-tip"],d=l.position.distanceTo(c.position),f=.02,p=.005;u.inputState.pinching&&d>f+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=f-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xd)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class dl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(e),this.density=t}clone(){return new dl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Qc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(e),this.near=t,this.far=n}clone(){return new Qc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class bf extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Tf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xa,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Gn=new J;class Zr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=yi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array),s=dn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Zr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class wf extends Ri{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Js;const Ar=new J,$s=new J,Ks=new J,Qs=new Ke,Rr=new Ke,Af=new nn,Ao=new J,Cr=new J,Ro=new J,Bu=new Ke,Xl=new Ke,ku=new Ke;class qd extends ln{constructor(e=new wf){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new Qt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Tf(t,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new Zr(n,3,0,!1)),Js.setAttribute("uv",new Zr(n,2,3,!1))}this.geometry=Js,this.material=e,this.center=new Ke(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),Af.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-Ks.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Co(Ao.set(-.5,-.5,0),Ks,o,$s,s,r),Co(Cr.set(.5,-.5,0),Ks,o,$s,s,r),Co(Ro.set(.5,.5,0),Ks,o,$s,s,r),Bu.set(0,0),Xl.set(1,0),ku.set(1,1);let a=e.ray.intersectTriangle(Ao,Cr,Ro,!1,Ar);if(a===null&&(Co(Cr.set(-.5,.5,0),Ks,o,$s,s,r),Xl.set(0,1),a=e.ray.intersectTriangle(Ao,Ro,Cr,!1,Ar),a===null))return;const h=e.ray.origin.distanceTo(Ar);h<e.near||h>e.far||t.push({distance:h,point:Ar.clone(),uv:qn.getInterpolation(Ar,Ao,Cr,Ro,Bu,Xl,ku,new Ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Co(i,e,t,n,s,r){Qs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Rr.x=r*Qs.x-s*Qs.y,Rr.y=s*Qs.x+r*Qs.y):Rr.copy(Qs),i.copy(e),i.x+=Rr.x,i.y+=Rr.y,i.applyMatrix4(Af)}class Mr extends zn{constructor(e=null,t=1,n=1,s,r,o,a,h,u=Vn,l=Vn,c,d){super(null,o,a,h,u,l,s,r,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _c extends Nn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const er=new nn,Vu=new nn,Po=[],Gu=new Ai,jd=new nn,Pr=new Ze,Dr=new ps;class Mn extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _c(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),Gu.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(Gu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),Dr.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),e.ray.intersectsSphere(Dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),Vu.multiplyMatrices(n,er),Pr.matrixWorld=Vu,Pr.raycast(e,Po);for(let o=0,a=Po.length;o<a;o++){const h=Po[o];h.instanceId=r,h.object=this,t.push(h)}Po.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _c(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mr(new Float32Array(s*this.count),s,this.count,al,fi));const r=this.morphTexture.source.data.data;let o=0;for(let u=0;u<n.length;u++)o+=n[u];const a=this.geometry.morphTargetsRelative?1:1-o,h=s*e;r[h]=a,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ql=new J,Yd=new J,Zd=new qt;class ls{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ql.subVectors(n,t).cross(Yd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ql),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Zd.getNormalMatrix(e),s=this.coplanarPoint(ql).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _s=new ps,Jd=new Ke(.5,.5),Do=new J;class pl{constructor(e=new ls,t=new ls,n=new ls,s=new ls,r=new ls,o=new ls){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ti,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],h=r[2],u=r[3],l=r[4],c=r[5],d=r[6],f=r[7],p=r[8],v=r[9],x=r[10],g=r[11],S=r[12],b=r[13],y=r[14],z=r[15];if(s[0].setComponents(u-o,f-l,g-p,z-S).normalize(),s[1].setComponents(u+o,f+l,g+p,z+S).normalize(),s[2].setComponents(u+a,f+c,g+v,z+b).normalize(),s[3].setComponents(u-a,f-c,g-v,z-b).normalize(),n)s[4].setComponents(h,d,x,y).normalize(),s[5].setComponents(u-h,f-d,g-x,z-y).normalize();else if(s[4].setComponents(u-h,f-d,g-x,z-y).normalize(),t===Ti)s[5].setComponents(u+h,f+d,g+x,z+y).normalize();else if(t===qr)s[5].setComponents(h,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);const t=Jd.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Do.x=s.normal.x>0?e.max.x:e.min.x,Do.y=s.normal.y>0?e.max.y:e.min.y,Do.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Us extends Ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ja=new J,Ya=new J,Hu=new nn,Ir=new no,Io=new ps,jl=new J,Wu=new J;class Rf extends ln{constructor(e=new Qt,t=new Us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ja.fromBufferAttribute(t,s-1),Ya.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ja.distanceTo(Ya);e.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;Hu.copy(s).invert(),Ir.copy(e.ray).applyMatrix4(Hu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,u=this.isLineSegments?2:1,l=n.index,d=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let v=f,x=p-1;v<x;v+=u){const g=l.getX(v),S=l.getX(v+1),b=Lo(this,e,Ir,h,g,S,v);b&&t.push(b)}if(this.isLineLoop){const v=l.getX(p-1),x=l.getX(f),g=Lo(this,e,Ir,h,v,x,p-1);g&&t.push(g)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=f,x=p-1;v<x;v+=u){const g=Lo(this,e,Ir,h,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){const v=Lo(this,e,Ir,h,p-1,f,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Lo(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(ja.fromBufferAttribute(a,s),Ya.fromBufferAttribute(a,r),t.distanceSqToSegment(ja,Ya,jl,Wu)>n)return;jl.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(jl);if(!(u<e.near||u>e.far))return{distance:u,point:Wu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Xu=new J,qu=new J;class mr extends Rf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Xu.fromBufferAttribute(t,s),qu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xu.distanceTo(qu);e.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class eu extends Ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ju=new nn,Mc=new no,Uo=new ps,zo=new J;class Cf extends ln{constructor(e=new Qt,t=new eu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(s),Uo.radius+=r,e.ray.intersectsSphere(Uo)===!1)return;ju.copy(s).invert(),Mc.copy(e.ray).applyMatrix4(ju);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,u=n.index,c=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,v=f;p<v;p++){const x=u.getX(p);zo.fromBufferAttribute(c,x),Yu(zo,x,h,s,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,v=f;p<v;p++)zo.fromBufferAttribute(c,p),Yu(zo,p,h,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Yu(i,e,t,n,s,r,o){const a=Mc.distanceSqToPoint(i);if(a<t){const h=new J;Mc.closestPointToPoint(i,h),h.applyMatrix4(n);const u=s.ray.origin.distanceTo(h);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Pn extends zn{constructor(e,t,n,s,r,o,a,h,u){super(e,t,n,s,r,o,a,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ml extends zn{constructor(e,t,n=hs,s,r,o,a=Vn,h=Vn,u,l=fr,c=1){if(l!==fr&&l!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:c};super(d,s,r,o,a,h,l,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class tu extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class nu extends Qt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],h=[],u=[],l=t/2,c=Math.PI/2*e,d=t,f=2*c+d,p=n*2+r,v=s+1,x=new J,g=new J;for(let S=0;S<=p;S++){let b=0,y=0,z=0,I=0;if(S<=n){const w=S/n,A=w*Math.PI/2;y=-l-e*Math.cos(A),z=e*Math.sin(A),I=-e*Math.cos(A),b=w*c}else if(S<=n+r){const w=(S-n)/r;y=-l+w*t,z=e,I=0,b=c+w*d}else{const w=(S-n-r)/n,A=w*Math.PI/2;y=l+e*Math.sin(A),z=e*Math.cos(A),I=e*Math.sin(A),b=c+d+w*c}const j=Math.max(0,Math.min(1,b/f));let L=0;S===0?L=.5/s:S===p&&(L=-.5/s);for(let w=0;w<=s;w++){const A=w/s,Y=A*Math.PI*2,ee=Math.sin(Y),re=Math.cos(Y);g.x=-z*re,g.y=y,g.z=z*ee,a.push(g.x,g.y,g.z),x.set(-z*re,I,z*ee),x.normalize(),h.push(x.x,x.y,x.z),u.push(A+L,j)}if(S>0){const w=(S-1)*v;for(let A=0;A<s;A++){const Y=w+A,ee=w+A+1,re=S*v+A,he=S*v+A+1;o.push(Y,ee,re),o.push(ee,he,re)}}}this.setIndex(o),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class lr extends Qt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],h=[],u=new J,l=new Ke;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let c=0,d=3;c<=t;c++,d+=3){const f=n+c/t*s;u.x=e*Math.cos(f),u.y=e*Math.sin(f),o.push(u.x,u.y,u.z),a.push(0,0,1),l.x=(o[d]/e+1)/2,l.y=(o[d+1]/e+1)/2,h.push(l.x,l.y)}for(let c=1;c<=t;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(a,3)),this.setAttribute("uv",new Ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class fn extends Qt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};const u=this;s=Math.floor(s),r=Math.floor(r);const l=[],c=[],d=[],f=[];let p=0;const v=[],x=n/2;let g=0;S(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(f,2));function S(){const y=new J,z=new J;let I=0;const j=(t-e)/n;for(let L=0;L<=r;L++){const w=[],A=L/r,Y=A*(t-e)+e;for(let ee=0;ee<=s;ee++){const re=ee/s,he=re*h+a,ae=Math.sin(he),_e=Math.cos(he);z.x=Y*ae,z.y=-A*n+x,z.z=Y*_e,c.push(z.x,z.y,z.z),y.set(ae,j,_e).normalize(),d.push(y.x,y.y,y.z),f.push(re,1-A),w.push(p++)}v.push(w)}for(let L=0;L<s;L++)for(let w=0;w<r;w++){const A=v[w][L],Y=v[w+1][L],ee=v[w+1][L+1],re=v[w][L+1];(e>0||w!==0)&&(l.push(A,Y,re),I+=3),(t>0||w!==r-1)&&(l.push(Y,ee,re),I+=3)}u.addGroup(g,I,0),g+=I}function b(y){const z=p,I=new Ke,j=new J;let L=0;const w=y===!0?e:t,A=y===!0?1:-1;for(let ee=1;ee<=s;ee++)c.push(0,x*A,0),d.push(0,A,0),f.push(.5,.5),p++;const Y=p;for(let ee=0;ee<=s;ee++){const he=ee/s*h+a,ae=Math.cos(he),_e=Math.sin(he);j.x=w*_e,j.y=x*A,j.z=w*ae,c.push(j.x,j.y,j.z),d.push(0,A,0),I.x=ae*.5+.5,I.y=_e*.5*A+.5,f.push(I.x,I.y),p++}for(let ee=0;ee<s;ee++){const re=z+ee,he=Y+ee;y===!0?l.push(he,he+1,re):l.push(he+1,he,re),L+=3}u.addGroup(g,L,y===!0?1:2),g+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class cs extends fn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new cs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class io extends Qt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),u(n),l(),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(r.slice(),3)),this.setAttribute("uv",new Ot(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const b=new J,y=new J,z=new J;for(let I=0;I<t.length;I+=3)f(t[I+0],b),f(t[I+1],y),f(t[I+2],z),h(b,y,z,S)}function h(S,b,y,z){const I=z+1,j=[];for(let L=0;L<=I;L++){j[L]=[];const w=S.clone().lerp(y,L/I),A=b.clone().lerp(y,L/I),Y=I-L;for(let ee=0;ee<=Y;ee++)ee===0&&L===I?j[L][ee]=w:j[L][ee]=w.clone().lerp(A,ee/Y)}for(let L=0;L<I;L++)for(let w=0;w<2*(I-L)-1;w++){const A=Math.floor(w/2);w%2===0?(d(j[L][A+1]),d(j[L+1][A]),d(j[L][A])):(d(j[L][A+1]),d(j[L+1][A+1]),d(j[L+1][A]))}}function u(S){const b=new J;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(S),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function l(){const S=new J;for(let b=0;b<r.length;b+=3){S.x=r[b+0],S.y=r[b+1],S.z=r[b+2];const y=x(S)/2/Math.PI+.5,z=g(S)/Math.PI+.5;o.push(y,1-z)}p(),c()}function c(){for(let S=0;S<o.length;S+=6){const b=o[S+0],y=o[S+2],z=o[S+4],I=Math.max(b,y,z),j=Math.min(b,y,z);I>.9&&j<.1&&(b<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),z<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,b){const y=S*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function p(){const S=new J,b=new J,y=new J,z=new J,I=new Ke,j=new Ke,L=new Ke;for(let w=0,A=0;w<r.length;w+=9,A+=6){S.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),I.set(o[A+0],o[A+1]),j.set(o[A+2],o[A+3]),L.set(o[A+4],o[A+5]),z.copy(S).add(b).add(y).divideScalar(3);const Y=x(z);v(I,A+0,S,Y),v(j,A+2,b,Y),v(L,A+4,y,Y)}}function v(S,b,y,z){z<0&&S.x===1&&(o[b]=S.x-1),y.x===0&&y.z===0&&(o[b]=z/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function g(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new io(e.vertices,e.indices,e.radius,e.details)}}const No=new J,Fo=new J,Yl=new J,Oo=new qn;class $d extends Qt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(or*t),o=e.getIndex(),a=e.getAttribute("position"),h=o?o.count:a.count,u=[0,0,0],l=["a","b","c"],c=new Array(3),d={},f=[];for(let p=0;p<h;p+=3){o?(u[0]=o.getX(p),u[1]=o.getX(p+1),u[2]=o.getX(p+2)):(u[0]=p,u[1]=p+1,u[2]=p+2);const{a:v,b:x,c:g}=Oo;if(v.fromBufferAttribute(a,u[0]),x.fromBufferAttribute(a,u[1]),g.fromBufferAttribute(a,u[2]),Oo.getNormal(Yl),c[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,c[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,c[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(c[0]===c[1]||c[1]===c[2]||c[2]===c[0]))for(let S=0;S<3;S++){const b=(S+1)%3,y=c[S],z=c[b],I=Oo[l[S]],j=Oo[l[b]],L=`${y}_${z}`,w=`${z}_${y}`;w in d&&d[w]?(Yl.dot(d[w].normal)<=r&&(f.push(I.x,I.y,I.z),f.push(j.x,j.y,j.z)),d[w]=null):L in d||(d[L]={index0:u[S],index1:u[b],normal:Yl.clone()})}}for(const p in d)if(d[p]){const{index0:v,index1:x}=d[p];No.fromBufferAttribute(a,v),Fo.fromBufferAttribute(a,x),f.push(No.x,No.y,No.z),f.push(Fo.x,Fo.y,Fo.z)}this.setAttribute("position",new Ot(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Ci{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,h=r-1,u;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),u=n[s]-o,u<0)a=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);const l=n[s],d=n[s+1]-l,f=(o-l)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),h=t||(o.isVector2?new Ke:new J);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new J,s=[],r=[],o=[],a=new J,h=new nn;for(let f=0;f<=e;f++){const p=f/e;s[f]=this.getTangentAt(p,new J)}r[0]=new J,o[0]=new J;let u=Number.MAX_VALUE;const l=Math.abs(s[0].x),c=Math.abs(s[0].y),d=Math.abs(s[0].z);l<=u&&(u=l,n.set(1,0,0)),c<=u&&(u=c,n.set(0,1,0)),d<=u&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Yt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(h.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Yt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(h.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class gl extends Ci{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(e,t=new Ke){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let h=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const l=Math.cos(this.aRotation),c=Math.sin(this.aRotation),d=h-this.aX,f=u-this.aY;h=d*l-f*c+this.aX,u=d*c+f*l+this.aY}return n.set(h,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Pf extends gl{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function iu(){let i=0,e=0,t=0,n=0;function s(r,o,a,h){i=r,e=a,t=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,u){s(o,a,u*(a-r),u*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,u,l,c){let d=(o-r)/u-(a-r)/(u+l)+(a-o)/l,f=(a-o)/l-(h-o)/(l+c)+(h-a)/c;d*=l,f*=l,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Bo=new J,Zl=new iu,Jl=new iu,$l=new iu;class xl extends Ci{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new J){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let u,l;this.closed||a>0?u=s[(a-1)%r]:(Bo.subVectors(s[0],s[1]).add(s[0]),u=Bo);const c=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(Bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Bo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(u.distanceToSquared(c),f),v=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(l),f);v<1e-4&&(v=1),p<1e-4&&(p=v),x<1e-4&&(x=v),Zl.initNonuniformCatmullRom(u.x,c.x,d.x,l.x,p,v,x),Jl.initNonuniformCatmullRom(u.y,c.y,d.y,l.y,p,v,x),$l.initNonuniformCatmullRom(u.z,c.z,d.z,l.z,p,v,x)}else this.curveType==="catmullrom"&&(Zl.initCatmullRom(u.x,c.x,d.x,l.x,this.tension),Jl.initCatmullRom(u.y,c.y,d.y,l.y,this.tension),$l.initCatmullRom(u.z,c.z,d.z,l.z,this.tension));return n.set(Zl.calc(h),Jl.calc(h),$l.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new J().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Zu(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,h=i*a;return(2*t-2*n+r+o)*h+(-3*t+3*n-2*r-o)*a+r*i+t}function Kd(i,e){const t=1-i;return t*t*e}function Qd(i,e){return 2*(1-i)*i*e}function ep(i,e){return i*i*e}function Gr(i,e,t,n){return Kd(i,e)+Qd(i,t)+ep(i,n)}function tp(i,e){const t=1-i;return t*t*t*e}function np(i,e){const t=1-i;return 3*t*t*i*e}function ip(i,e){return 3*(1-i)*i*i*e}function sp(i,e){return i*i*i*e}function Hr(i,e,t,n,s){return tp(i,e)+np(i,t)+ip(i,n)+sp(i,s)}class su extends Ci{constructor(e=new Ke,t=new Ke,n=new Ke,s=new Ke){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ke){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hr(e,s.x,r.x,o.x,a.x),Hr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Df extends Ci{constructor(e=new J,t=new J,n=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new J){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hr(e,s.x,r.x,o.x,a.x),Hr(e,s.y,r.y,o.y,a.y),Hr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ru extends Ci{constructor(e=new Ke,t=new Ke){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ke){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ke){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class If extends Ci{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new J){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ou extends Ci{constructor(e=new Ke,t=new Ke,n=new Ke){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ke){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(e,s.x,r.x,o.x),Gr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class au extends Ci{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(e,s.x,r.x,o.x),Gr(e,s.y,r.y,o.y),Gr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lu extends Ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ke){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,h=s[o===0?o:o-1],u=s[o],l=s[o>s.length-2?s.length-1:o+1],c=s[o>s.length-3?s.length-1:o+2];return n.set(Zu(a,h.x,u.x,l.x,c.x),Zu(a,h.y,u.y,l.y,c.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ke().fromArray(s))}return this}}var Za=Object.freeze({__proto__:null,ArcCurve:Pf,CatmullRomCurve3:xl,CubicBezierCurve:su,CubicBezierCurve3:Df,EllipseCurve:gl,LineCurve:ru,LineCurve3:If,QuadraticBezierCurve:ou,QuadraticBezierCurve3:au,SplineCurve:lu});class Lf extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Za[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],h=a.getLength(),u=h===0?0:1-o/h;return a.getPointAt(u,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,h=o.getPoints(a);for(let u=0;u<h.length;u++){const l=h[u];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Za[s.type]().fromJSON(s))}return this}}class Ja extends Lf{constructor(e){super(),this.type="Path",this.currentPoint=new Ke,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new ru(this.currentPoint.clone(),new Ke(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new ou(this.currentPoint.clone(),new Ke(e,t),new Ke(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new su(this.currentPoint.clone(),new Ke(e,t),new Ke(n,s),new Ke(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new lu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+a,t+h,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,h){const u=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+u,t+l,n,s,r,o,a,h),this}absellipse(e,t,n,s,r,o,a,h){const u=new gl(e,t,n,s,r,o,a,h);if(this.curves.length>0){const c=u.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(u);const l=u.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class bi extends Ja{constructor(e){super(e),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Ja().fromJSON(s))}return this}}function rp(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Uf(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,h,u;if(n&&(r=up(i,e,r,t)),i.length>80*t){a=1/0,h=1/0;let l=-1/0,c=-1/0;for(let d=t;d<s;d+=t){const f=i[d],p=i[d+1];f<a&&(a=f),p<h&&(h=p),f>l&&(l=f),p>c&&(c=p)}u=Math.max(l-a,c-h),u=u!==0?32767/u:0}return Jr(r,o,t,a,h,u,0),o}function Uf(i,e,t,n,s){let r;if(s===Sp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ju(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ju(o/n|0,i[o],i[o+1],r);return r&&gr(r,r.next)&&(Kr(r),r=r.next),r}function zs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(gr(t,t.next)||xn(t.prev,t,t.next)===0)){if(Kr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Jr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&mp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const h=i.prev,u=i.next;if(r?ap(i,n,s,r):op(i)){e.push(h.i,i.i,u.i),Kr(i),i=u.next,a=u.next;continue}if(i=u,i===a){o?o===1?(i=lp(zs(i),e),Jr(i,e,t,n,s,r,2)):o===2&&cp(i,e,t,n,s,r):Jr(zs(i),e,t,n,s,r,1);break}}}function op(i){const e=i.prev,t=i,n=i.next;if(xn(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,h=t.y,u=n.y,l=Math.min(s,r,o),c=Math.min(a,h,u),d=Math.max(s,r,o),f=Math.max(a,h,u);let p=n.next;for(;p!==e;){if(p.x>=l&&p.x<=d&&p.y>=c&&p.y<=f&&zr(s,a,r,h,o,u,p.x,p.y)&&xn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ap(i,e,t,n){const s=i.prev,r=i,o=i.next;if(xn(s,r,o)>=0)return!1;const a=s.x,h=r.x,u=o.x,l=s.y,c=r.y,d=o.y,f=Math.min(a,h,u),p=Math.min(l,c,d),v=Math.max(a,h,u),x=Math.max(l,c,d),g=Sc(f,p,e,t,n),S=Sc(v,x,e,t,n);let b=i.prevZ,y=i.nextZ;for(;b&&b.z>=g&&y&&y.z<=S;){if(b.x>=f&&b.x<=v&&b.y>=p&&b.y<=x&&b!==s&&b!==o&&zr(a,l,h,c,u,d,b.x,b.y)&&xn(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&zr(a,l,h,c,u,d,y.x,y.y)&&xn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=v&&b.y>=p&&b.y<=x&&b!==s&&b!==o&&zr(a,l,h,c,u,d,b.x,b.y)&&xn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=S;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&zr(a,l,h,c,u,d,y.x,y.y)&&xn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function lp(i,e){let t=i;do{const n=t.prev,s=t.next.next;!gr(n,s)&&Nf(n,t,t.next,s)&&$r(n,s)&&$r(s,n)&&(e.push(n.i,t.i,s.i),Kr(t),Kr(t.next),t=i=s),t=t.next}while(t!==i);return zs(t)}function cp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vp(o,a)){let h=Ff(o,a);o=zs(o,o.next),h=zs(h,h.next),Jr(o,e,t,n,s,r,0),Jr(h,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function up(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,h=r<o-1?e[r+1]*n:i.length,u=Uf(i,a,h,n,!1);u===u.next&&(u.steiner=!0),s.push(xp(u))}s.sort(hp);for(let r=0;r<s.length;r++)t=fp(s[r],t);return t}function hp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function fp(i,e){const t=dp(i,e);if(!t)return e;const n=Ff(t,i);return zs(n,n.next),zs(t,t.next)}function dp(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(gr(i,t))return t;do{if(gr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const c=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(c<=n&&c>r&&(r=c,o=t.x<t.next.x?t:t.next,c===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,h=o.x,u=o.y;let l=1/0;t=o;do{if(n>=t.x&&t.x>=h&&n!==t.x&&zf(s<u?n:r,s,h,u,s<u?r:n,s,t.x,t.y)){const c=Math.abs(s-t.y)/(n-t.x);$r(t,i)&&(c<l||c===l&&(t.x>o.x||t.x===o.x&&pp(o,t)))&&(o=t,l=c)}t=t.next}while(t!==a);return o}function pp(i,e){return xn(i.prev,i,e.prev)<0&&xn(e.next,i,i.next)<0}function mp(i,e,t,n){let s=i;do s.z===0&&(s.z=Sc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gp(s)}function gp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let h=t;for(;a>0||h>0&&o;)a!==0&&(h===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Sc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function xp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function zf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function zr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&zf(i,e,t,n,s,r,o,a)}function vp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!_p(i,e)&&($r(i,e)&&$r(e,i)&&Mp(i,e)&&(xn(i.prev,i,e.prev)||xn(i,e.prev,e))||gr(i,e)&&xn(i.prev,i,i.next)>0&&xn(e.prev,e,e.next)>0)}function xn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function gr(i,e){return i.x===e.x&&i.y===e.y}function Nf(i,e,t,n){const s=Vo(xn(i,e,t)),r=Vo(xn(i,e,n)),o=Vo(xn(t,n,i)),a=Vo(xn(t,n,e));return!!(s!==r&&o!==a||s===0&&ko(i,t,e)||r===0&&ko(i,n,e)||o===0&&ko(t,i,n)||a===0&&ko(t,e,n))}function ko(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Vo(i){return i>0?1:i<0?-1:0}function _p(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Nf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function $r(i,e){return xn(i.prev,i,i.next)<0?xn(i,e,i.next)>=0&&xn(i,i.prev,e)>=0:xn(i,e,i.prev)<0||xn(i,i.next,e)<0}function Mp(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ff(i,e){const t=yc(i.i,i.x,i.y),n=yc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ju(i,e,t,n){const s=yc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class yp{static triangulate(e,t,n=2){return rp(e,t,n)}}class Ui{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Ui.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];$u(e),Ku(n,e);let o=e.length;t.forEach($u);for(let h=0;h<t.length;h++)s.push(o),o+=t[h].length,Ku(n,t[h]);const a=yp.triangulate(n,s);for(let h=0;h<a.length;h+=3)r.push(a.slice(h,h+3));return r}}function $u(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ku(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Yi extends Qt{constructor(e=new bi([new Ke(.5,.5),new Ke(-.5,.5),new Ke(-.5,-.5),new Ke(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,h=e.length;a<h;a++){const u=e[a];o(u)}this.setAttribute("position",new Ot(s,3)),this.setAttribute("uv",new Ot(r,2)),this.computeVertexNormals();function o(a){const h=[],u=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,c=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Ep;let b,y=!1,z,I,j,L;g&&(b=g.getSpacedPoints(l),y=!0,d=!1,z=g.computeFrenetFrames(l,!1),I=new J,j=new J,L=new J),d||(x=0,f=0,p=0,v=0);const w=a.extractPoints(u);let A=w.shape;const Y=w.holes;if(!Ui.isClockWise(A)){A=A.reverse();for(let Fe=0,be=Y.length;Fe<be;Fe++){const Te=Y[Fe];Ui.isClockWise(Te)&&(Y[Fe]=Te.reverse())}}function re(Fe){const Te=10000000000000001e-36;let Pe=Fe[0];for(let Oe=1;Oe<=Fe.length;Oe++){const We=Oe%Fe.length,tt=Fe[We],wt=tt.x-Pe.x,Dt=tt.y-Pe.y,V=wt*wt+Dt*Dt,R=Math.max(Math.abs(tt.x),Math.abs(tt.y),Math.abs(Pe.x),Math.abs(Pe.y)),fe=Te*R*R;if(V<=fe){Fe.splice(We,1),Oe--;continue}Pe=tt}}re(A),Y.forEach(re);const he=Y.length,ae=A;for(let Fe=0;Fe<he;Fe++){const be=Y[Fe];A=A.concat(be)}function _e(Fe,be,Te){return be||console.error("THREE.ExtrudeGeometry: vec does not exist"),Fe.clone().addScaledVector(be,Te)}const Ve=A.length;function pe(Fe,be,Te){let Pe,Oe,We;const tt=Fe.x-be.x,wt=Fe.y-be.y,Dt=Te.x-Fe.x,V=Te.y-Fe.y,R=tt*tt+wt*wt,fe=tt*V-wt*Dt;if(Math.abs(fe)>Number.EPSILON){const W=Math.sqrt(R),me=Math.sqrt(Dt*Dt+V*V),ie=be.x-wt/W,He=be.y+tt/W,E=Te.x-V/me,U=Te.y+Dt/me,G=((E-ie)*V-(U-He)*Dt)/(tt*V-wt*Dt);Pe=ie+tt*G-Fe.x,Oe=He+wt*G-Fe.y;const C=Pe*Pe+Oe*Oe;if(C<=2)return new Ke(Pe,Oe);We=Math.sqrt(C/2)}else{let W=!1;tt>Number.EPSILON?Dt>Number.EPSILON&&(W=!0):tt<-Number.EPSILON?Dt<-Number.EPSILON&&(W=!0):Math.sign(wt)===Math.sign(V)&&(W=!0),W?(Pe=-wt,Oe=tt,We=Math.sqrt(R)):(Pe=tt,Oe=wt,We=Math.sqrt(R/2))}return new Ke(Pe/We,Oe/We)}const Re=[];for(let Fe=0,be=ae.length,Te=be-1,Pe=Fe+1;Fe<be;Fe++,Te++,Pe++)Te===be&&(Te=0),Pe===be&&(Pe=0),Re[Fe]=pe(ae[Fe],ae[Te],ae[Pe]);const Ne=[];let Qe,Le=Re.concat();for(let Fe=0,be=he;Fe<be;Fe++){const Te=Y[Fe];Qe=[];for(let Pe=0,Oe=Te.length,We=Oe-1,tt=Pe+1;Pe<Oe;Pe++,We++,tt++)We===Oe&&(We=0),tt===Oe&&(tt=0),Qe[Pe]=pe(Te[Pe],Te[We],Te[tt]);Ne.push(Qe),Le=Le.concat(Qe)}let je;if(x===0)je=Ui.triangulateShape(ae,Y);else{const Fe=[],be=[];for(let Te=0;Te<x;Te++){const Pe=Te/x,Oe=f*Math.cos(Pe*Math.PI/2),We=p*Math.sin(Pe*Math.PI/2)+v;for(let tt=0,wt=ae.length;tt<wt;tt++){const Dt=_e(ae[tt],Re[tt],We);ye(Dt.x,Dt.y,-Oe),Pe===0&&Fe.push(Dt)}for(let tt=0,wt=he;tt<wt;tt++){const Dt=Y[tt];Qe=Ne[tt];const V=[];for(let R=0,fe=Dt.length;R<fe;R++){const W=_e(Dt[R],Qe[R],We);ye(W.x,W.y,-Oe),Pe===0&&V.push(W)}Pe===0&&be.push(V)}}je=Ui.triangulateShape(Fe,be)}const ht=je.length,Ie=p+v;for(let Fe=0;Fe<Ve;Fe++){const be=d?_e(A[Fe],Le[Fe],Ie):A[Fe];y?(j.copy(z.normals[0]).multiplyScalar(be.x),I.copy(z.binormals[0]).multiplyScalar(be.y),L.copy(b[0]).add(j).add(I),ye(L.x,L.y,L.z)):ye(be.x,be.y,0)}for(let Fe=1;Fe<=l;Fe++)for(let be=0;be<Ve;be++){const Te=d?_e(A[be],Le[be],Ie):A[be];y?(j.copy(z.normals[Fe]).multiplyScalar(Te.x),I.copy(z.binormals[Fe]).multiplyScalar(Te.y),L.copy(b[Fe]).add(j).add(I),ye(L.x,L.y,L.z)):ye(Te.x,Te.y,c/l*Fe)}for(let Fe=x-1;Fe>=0;Fe--){const be=Fe/x,Te=f*Math.cos(be*Math.PI/2),Pe=p*Math.sin(be*Math.PI/2)+v;for(let Oe=0,We=ae.length;Oe<We;Oe++){const tt=_e(ae[Oe],Re[Oe],Pe);ye(tt.x,tt.y,c+Te)}for(let Oe=0,We=Y.length;Oe<We;Oe++){const tt=Y[Oe];Qe=Ne[Oe];for(let wt=0,Dt=tt.length;wt<Dt;wt++){const V=_e(tt[wt],Qe[wt],Pe);y?ye(V.x,V.y+b[l-1].y,b[l-1].x+Te):ye(V.x,V.y,c+Te)}}}le(),ce();function le(){const Fe=s.length/3;if(d){let be=0,Te=Ve*be;for(let Pe=0;Pe<ht;Pe++){const Oe=je[Pe];Ce(Oe[2]+Te,Oe[1]+Te,Oe[0]+Te)}be=l+x*2,Te=Ve*be;for(let Pe=0;Pe<ht;Pe++){const Oe=je[Pe];Ce(Oe[0]+Te,Oe[1]+Te,Oe[2]+Te)}}else{for(let be=0;be<ht;be++){const Te=je[be];Ce(Te[2],Te[1],Te[0])}for(let be=0;be<ht;be++){const Te=je[be];Ce(Te[0]+Ve*l,Te[1]+Ve*l,Te[2]+Ve*l)}}n.addGroup(Fe,s.length/3-Fe,0)}function ce(){const Fe=s.length/3;let be=0;Ue(ae,be),be+=ae.length;for(let Te=0,Pe=Y.length;Te<Pe;Te++){const Oe=Y[Te];Ue(Oe,be),be+=Oe.length}n.addGroup(Fe,s.length/3-Fe,1)}function Ue(Fe,be){let Te=Fe.length;for(;--Te>=0;){const Pe=Te;let Oe=Te-1;Oe<0&&(Oe=Fe.length-1);for(let We=0,tt=l+x*2;We<tt;We++){const wt=Ve*We,Dt=Ve*(We+1),V=be+Pe+wt,R=be+Oe+wt,fe=be+Oe+Dt,W=be+Pe+Dt;dt(V,R,fe,W)}}}function ye(Fe,be,Te){h.push(Fe),h.push(be),h.push(Te)}function Ce(Fe,be,Te){Nt(Fe),Nt(be),Nt(Te);const Pe=s.length/3,Oe=S.generateTopUV(n,s,Pe-3,Pe-2,Pe-1);Z(Oe[0]),Z(Oe[1]),Z(Oe[2])}function dt(Fe,be,Te,Pe){Nt(Fe),Nt(be),Nt(Pe),Nt(be),Nt(Te),Nt(Pe);const Oe=s.length/3,We=S.generateSideWallUV(n,s,Oe-6,Oe-3,Oe-2,Oe-1);Z(We[0]),Z(We[1]),Z(We[3]),Z(We[1]),Z(We[2]),Z(We[3])}function Nt(Fe){s.push(h[Fe*3+0]),s.push(h[Fe*3+1]),s.push(h[Fe*3+2])}function Z(Fe){r.push(Fe.x),r.push(Fe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return bp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Za[s.type]().fromJSON(s)),new Yi(n,e.options)}}const Ep={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],h=e[n*3+1],u=e[s*3],l=e[s*3+1];return[new Ke(r,o),new Ke(a,h),new Ke(u,l)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],h=e[t*3+2],u=e[n*3],l=e[n*3+1],c=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],v=e[r*3],x=e[r*3+1],g=e[r*3+2];return Math.abs(a-l)<Math.abs(o-u)?[new Ke(o,1-h),new Ke(u,1-c),new Ke(d,1-p),new Ke(v,1-g)]:[new Ke(a,1-h),new Ke(l,1-c),new Ke(f,1-p),new Ke(x,1-g)]}};function bp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class cr extends io{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new cr(e.radius,e.detail)}}class cu extends io{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new cu(e.radius,e.detail)}}class Sn extends Qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),h=Math.floor(s),u=a+1,l=h+1,c=e/a,d=t/h,f=[],p=[],v=[],x=[];for(let g=0;g<l;g++){const S=g*d-o;for(let b=0;b<u;b++){const y=b*c-r;p.push(y,-S,0),v.push(0,0,1),x.push(b/a),x.push(1-g/h)}}for(let g=0;g<h;g++)for(let S=0;S<a;S++){const b=S+u*g,y=S+u*(g+1),z=S+1+u*(g+1),I=S+1+u*g;f.push(b,y,I),f.push(y,z,I)}this.setIndex(f),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sn(e.width,e.height,e.widthSegments,e.heightSegments)}}class xr extends Qt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],h=[],u=[],l=[];let c=e;const d=(t-e)/s,f=new J,p=new Ke;for(let v=0;v<=s;v++){for(let x=0;x<=n;x++){const g=r+x/n*o;f.x=c*Math.cos(g),f.y=c*Math.sin(g),h.push(f.x,f.y,f.z),u.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}c+=d}for(let v=0;v<s;v++){const x=v*(n+1);for(let g=0;g<n;g++){const S=g+x,b=S,y=S+n+1,z=S+n+2,I=S+1;a.push(b,y,I),a.push(y,z,I)}}this.setIndex(a),this.setAttribute("position",new Ot(h,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class so extends Qt{constructor(e=new bi([new Ke(0,.5),new Ke(-.5,-.5),new Ke(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,h=0;if(Array.isArray(e)===!1)u(e);else for(let l=0;l<e.length;l++)u(e[l]),this.addGroup(a,h,l),a+=h,h=0;this.setIndex(n),this.setAttribute("position",new Ot(s,3)),this.setAttribute("normal",new Ot(r,3)),this.setAttribute("uv",new Ot(o,2));function u(l){const c=s.length/3,d=l.extractPoints(t);let f=d.shape;const p=d.holes;Ui.isClockWise(f)===!1&&(f=f.reverse());for(let x=0,g=p.length;x<g;x++){const S=p[x];Ui.isClockWise(S)===!0&&(p[x]=S.reverse())}const v=Ui.triangulateShape(f,p);for(let x=0,g=p.length;x<g;x++){const S=p[x];f=f.concat(S)}for(let x=0,g=f.length;x<g;x++){const S=f[x];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let x=0,g=v.length;x<g;x++){const S=v[x],b=S[0]+c,y=S[1]+c,z=S[2]+c;n.push(b,y,z),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Tp(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new so(n,e.curveSegments)}}function Tp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class ni extends Qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const h=Math.min(o+a,Math.PI);let u=0;const l=[],c=new J,d=new J,f=[],p=[],v=[],x=[];for(let g=0;g<=n;g++){const S=[],b=g/n;let y=0;g===0&&o===0?y=.5/t:g===n&&h===Math.PI&&(y=-.5/t);for(let z=0;z<=t;z++){const I=z/t;c.x=-e*Math.cos(s+I*r)*Math.sin(o+b*a),c.y=e*Math.cos(o+b*a),c.z=e*Math.sin(s+I*r)*Math.sin(o+b*a),p.push(c.x,c.y,c.z),d.copy(c).normalize(),v.push(d.x,d.y,d.z),x.push(I+y,1-b),S.push(u++)}l.push(S)}for(let g=0;g<n;g++)for(let S=0;S<t;S++){const b=l[g][S+1],y=l[g][S],z=l[g+1][S],I=l[g+1][S+1];(g!==0||o>0)&&f.push(b,y,I),(g!==n-1||h<Math.PI)&&f.push(y,z,I)}this.setIndex(f),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ni(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Qr extends Qt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],h=[],u=[],l=new J,c=new J,d=new J;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){const v=p/s*r,x=f/n*Math.PI*2;c.x=(e+t*Math.cos(x))*Math.cos(v),c.y=(e+t*Math.cos(x))*Math.sin(v),c.z=t*Math.sin(x),a.push(c.x,c.y,c.z),l.x=e*Math.cos(v),l.y=e*Math.sin(v),d.subVectors(c,l).normalize(),h.push(d.x,d.y,d.z),u.push(p/s),u.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){const v=(s+1)*f+p-1,x=(s+1)*(f-1)+p-1,g=(s+1)*(f-1)+p,S=(s+1)*f+p;o.push(v,x,S),o.push(x,g,S)}this.setIndex(o),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ro extends Qt{constructor(e=new au(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new J,h=new J,u=new Ke;let l=new J;const c=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(f,2));function v(){for(let b=0;b<t;b++)x(b);x(r===!1?t:0),S(),g()}function x(b){l=e.getPointAt(b/t,l);const y=o.normals[b],z=o.binormals[b];for(let I=0;I<=s;I++){const j=I/s*Math.PI*2,L=Math.sin(j),w=-Math.cos(j);h.x=w*y.x+L*z.x,h.y=w*y.y+L*z.y,h.z=w*y.z+L*z.z,h.normalize(),d.push(h.x,h.y,h.z),a.x=l.x+n*h.x,a.y=l.y+n*h.y,a.z=l.z+n*h.z,c.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=t;b++)for(let y=1;y<=s;y++){const z=(s+1)*(b-1)+(y-1),I=(s+1)*b+(y-1),j=(s+1)*b+y,L=(s+1)*(b-1)+y;p.push(z,I,L),p.push(I,j,L)}}function S(){for(let b=0;b<=t;b++)for(let y=0;y<=s;y++)u.x=b/t,u.y=y/s,f.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ro(new Za[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Of extends _n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class hn extends Ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wn extends hn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Bf extends Ri{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class kf extends Ri{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vf extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Gf extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class vl extends ln{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new It(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class wp extends vl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Kl=new nn,Qu=new J,eh=new J;class Hf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pl,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new pn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Qu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qu),eh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(eh),t.updateMatrixWorld(),Kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const th=new nn,Lr=new J,Ql=new J;class Ap extends Hf{constructor(){super(new ii(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ke(4,2),this._viewportCount=6,this._viewports=[new pn(2,1,1,1),new pn(0,1,1,1),new pn(3,1,1,1),new pn(1,1,1,1),new pn(3,0,1,1),new pn(1,0,1,1)],this._cubeDirections=[new J(1,0,0),new J(-1,0,0),new J(0,0,1),new J(0,0,-1),new J(0,1,0),new J(0,-1,0)],this._cubeUps=[new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,0,1),new J(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Lr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Lr),Ql.copy(n.position),Ql.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ql),n.updateMatrixWorld(),s.makeTranslation(-Lr.x,-Lr.y,-Lr.z),th.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(th,n.coordinateSystem,n.reversedDepth)}}class oo extends vl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ap}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class _l extends $c{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,h=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=l*this.view.offsetY,h=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Rp extends Hf{constructor(){super(new _l(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cp extends vl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Rp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Wf extends ii{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Xf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const nh=new nn;class Pp{constructor(e,t,n=0,s=1/0){this.ray=new no(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new fl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nh),this}intersectObject(e,t=!0,n=[]){return Ec(e,this,n,t),n.sort(ih),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ec(e[s],this,n,t);return n.sort(ih),n}}function ih(i,e){return i.distance-e.distance}function Ec(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Ec(r[o],e,t,!0)}}class Dp{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Yt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Yt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ip extends mr{constructor(e=10,t=10,n=4473924,s=8947848){n=new It(n),s=new It(s);const r=t/2,o=e/t,a=e/2,h=[],u=[];for(let d=0,f=0,p=-a;d<=t;d++,p+=o){h.push(-a,0,p,a,0,p),h.push(p,0,-a,p,0,a);const v=d===r?n:s;v.toArray(u,f),f+=3,v.toArray(u,f),f+=3,v.toArray(u,f),f+=3,v.toArray(u,f),f+=3}const l=new Qt;l.setAttribute("position",new Ot(h,3)),l.setAttribute("color",new Ot(u,3));const c=new Us({vertexColors:!0,toneMapped:!1});super(l,c),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const Go=new Ai;class Lp extends mr{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Qt;r.setIndex(new Nn(n,1)),r.setAttribute("position",new Nn(s,3)),super(r,new Us({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Go.setFromObject(this.object),Go.isEmpty())return;const e=Go.min,t=Go.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Up extends ds{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function sh(i,e,t,n){const s=zp(n);switch(t){case Hc:return i*e;case al:return i*e/s.components*s.byteLength;case ll:return i*e/s.components*s.byteLength;case Xc:return i*e*2/s.components*s.byteLength;case cl:return i*e*2/s.components*s.byteLength;case Wc:return i*e*3/s.components*s.byteLength;case jn:return i*e*4/s.components*s.byteLength;case ul:return i*e*4/s.components*s.byteLength;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Br:case kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case va:case Ma:return Math.max(i,16)*Math.max(e,8)/4;case xa:case _a:return Math.max(i,8)*Math.max(e,8)/2;case Sa:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case wa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Da:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case La:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Oa:case Ba:case ka:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Va:case Ga:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ha:case Wa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zp(i){switch(i){case di:case Bc:return{byteLength:1,components:1};case hr:case kc:case ri:return{byteLength:2,components:1};case rl:case ol:return{byteLength:2,components:4};case hs:case sl:case fi:return{byteLength:4,components:1};case Vc:case Gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Np(i){const e=new WeakMap;function t(a,h){const u=a.array,l=a.usage,c=u.byteLength,d=i.createBuffer();i.bindBuffer(h,d),i.bufferData(h,u,l),a.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=i.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:c}}function n(a,h,u){const l=h.array,c=h.updateRanges;if(i.bindBuffer(u,a),c.length===0)i.bufferSubData(u,0,l);else{c.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<c.length;f++){const p=c[d],v=c[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,c[d]=v)}c.length=d+1;for(let f=0,p=c.length;f<p;f++){const v=c[f];i.bufferSubData(u,v.start*l.BYTES_PER_ELEMENT,l,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const h=e.get(a);h&&(i.deleteBuffer(h.buffer),e.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=e.get(a);(!l||l.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,h));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,h),u.version=a.version}}return{get:s,remove:r,update:o}}var Fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Op=`#ifdef USE_ALPHAHASH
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
#endif`,kp=`#ifdef USE_ALPHAMAP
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
#endif`,Hp=`#ifdef USE_AOMAP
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
#endif`,Wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xp=`#ifdef USE_BATCHING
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
#endif`,qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zp=`float G_BlinnPhong_Implicit( ) {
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
#endif`,$p=`#ifdef USE_BUMPMAP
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,o0=`#define PI 3.141592653589793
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
} // validated`,a0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d0="gl_FragColor = linearToOutputTexel( gl_FragColor );",p0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b0=`#ifdef USE_GRADIENTMAP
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
}`,T0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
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
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U0=`PhysicalMaterial material;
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
#endif`,z0=`struct PhysicalMaterial {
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
}`,N0=`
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,k0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q0=`#if defined( USE_POINTS_UV )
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
#endif`,j0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z0=`#ifdef USE_INSTANCING_MORPH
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
#endif`,$0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`#ifdef USE_MORPHTARGETS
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
#endif`,Q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rm=`#ifdef USE_NORMALMAP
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
#endif`,om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sm=`float getShadowMask() {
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
}`,ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,Hm=`#if DEPTH_PACKING == 3200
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`#define DISTANCE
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,$m=`uniform vec3 diffuse;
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
}`,Km=`#define LAMBERT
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
}`,Qm=`#define LAMBERT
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
}`,e1=`#define MATCAP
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
}`,t1=`#define MATCAP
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
}`,n1=`#define NORMAL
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
}`,i1=`#define NORMAL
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
}`,s1=`#define PHONG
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
}`,r1=`#define PHONG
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
}`,o1=`#define STANDARD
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
}`,a1=`#define STANDARD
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
}`,l1=`#define TOON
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
}`,c1=`#define TOON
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
}`,u1=`uniform float size;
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
}`,h1=`uniform vec3 diffuse;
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
}`,f1=`#include <common>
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
}`,d1=`uniform vec3 color;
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
}`,p1=`uniform float rotation;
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
}`,m1=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Fp,alphahash_pars_fragment:Op,alphamap_fragment:Bp,alphamap_pars_fragment:kp,alphatest_fragment:Vp,alphatest_pars_fragment:Gp,aomap_fragment:Hp,aomap_pars_fragment:Wp,batching_pars_vertex:Xp,batching_vertex:qp,begin_vertex:jp,beginnormal_vertex:Yp,bsdfs:Zp,iridescence_fragment:Jp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:e0,clipping_planes_vertex:t0,color_fragment:n0,color_pars_fragment:i0,color_pars_vertex:s0,color_vertex:r0,common:o0,cube_uv_reflection_fragment:a0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:u0,emissivemap_fragment:h0,emissivemap_pars_fragment:f0,colorspace_fragment:d0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:x0,envmap_pars_vertex:v0,envmap_physical_pars_fragment:C0,envmap_vertex:_0,fog_vertex:M0,fog_pars_vertex:S0,fog_fragment:y0,fog_pars_fragment:E0,gradientmap_pars_fragment:b0,lightmap_pars_fragment:T0,lights_lambert_fragment:w0,lights_lambert_pars_fragment:A0,lights_pars_begin:R0,lights_toon_fragment:P0,lights_toon_pars_fragment:D0,lights_phong_fragment:I0,lights_phong_pars_fragment:L0,lights_physical_fragment:U0,lights_physical_pars_fragment:z0,lights_fragment_begin:N0,lights_fragment_maps:F0,lights_fragment_end:O0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:k0,logdepthbuf_pars_vertex:V0,logdepthbuf_vertex:G0,map_fragment:H0,map_pars_fragment:W0,map_particle_fragment:X0,map_particle_pars_fragment:q0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:Y0,morphinstance_vertex:Z0,morphcolor_vertex:J0,morphnormal_vertex:$0,morphtarget_pars_vertex:K0,morphtarget_vertex:Q0,normal_fragment_begin:em,normal_fragment_maps:tm,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:sm,normalmap_pars_fragment:rm,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:am,clearcoat_pars_fragment:lm,iridescence_pars_fragment:cm,opaque_fragment:um,packing:hm,premultiplied_alpha_fragment:fm,project_vertex:dm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:xm,shadowmap_pars_fragment:vm,shadowmap_pars_vertex:_m,shadowmap_vertex:Mm,shadowmask_pars_fragment:Sm,skinbase_vertex:ym,skinning_pars_vertex:Em,skinning_vertex:bm,skinnormal_vertex:Tm,specularmap_fragment:wm,specularmap_pars_fragment:Am,tonemapping_fragment:Rm,tonemapping_pars_fragment:Cm,transmission_fragment:Pm,transmission_pars_fragment:Dm,uv_pars_fragment:Im,uv_pars_vertex:Lm,uv_vertex:Um,worldpos_vertex:zm,background_vert:Nm,background_frag:Fm,backgroundCube_vert:Om,backgroundCube_frag:Bm,cube_vert:km,cube_frag:Vm,depth_vert:Gm,depth_frag:Hm,distanceRGBA_vert:Wm,distanceRGBA_frag:Xm,equirect_vert:qm,equirect_frag:jm,linedashed_vert:Ym,linedashed_frag:Zm,meshbasic_vert:Jm,meshbasic_frag:$m,meshlambert_vert:Km,meshlambert_frag:Qm,meshmatcap_vert:e1,meshmatcap_frag:t1,meshnormal_vert:n1,meshnormal_frag:i1,meshphong_vert:s1,meshphong_frag:r1,meshphysical_vert:o1,meshphysical_frag:a1,meshtoon_vert:l1,meshtoon_frag:c1,points_vert:u1,points_frag:h1,shadow_vert:f1,shadow_frag:d1,sprite_vert:p1,sprite_frag:m1},Tt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Si={basic:{uniforms:Hn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Hn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Hn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Hn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Hn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Hn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Hn([Tt.points,Tt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Hn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Hn([Tt.common,Tt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Hn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Hn([Tt.sprite,Tt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Hn([Tt.common,Tt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Hn([Tt.lights,Tt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Si.physical={uniforms:Hn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const Ho={r:0,b:0,g:0},Ms=new pi,g1=new nn;function x1(i,e,t,n,s,r,o){const a=new It(0);let h=r===!0?0:1,u,l,c=null,d=0,f=null;function p(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function v(b){let y=!1;const z=p(b);z===null?g(a,h):z&&z.isColor&&(g(z,1),y=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,y){const z=p(y);z&&(z.isCubeTexture||z.mapping===eo)?(l===void 0&&(l=new Ze(new mi(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:pr(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(I,j,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Ms.copy(y.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),l.material.uniforms.envMap.value=z,l.material.uniforms.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(g1.makeRotationFromEuler(Ms)),l.material.toneMapped=sn.getTransfer(z.colorSpace)!==un,(c!==z||d!==z.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,c=z,d=z.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):z&&z.isTexture&&(u===void 0&&(u=new Ze(new Sn(2,2),new _n({name:"BackgroundMaterial",uniforms:pr(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=z,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=sn.getTransfer(z.colorSpace)!==un,z.matrixAutoUpdate===!0&&z.updateMatrix(),u.material.uniforms.uvTransform.value.copy(z.matrix),(c!==z||d!==z.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,c=z,d=z.version,f=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null))}function g(b,y){b.getRGB(Ho,Sf(i)),n.buffers.color.setClear(Ho.r,Ho.g,Ho.b,y,o)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),h=y,g(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(b){h=b,g(a,h)},render:v,addToRenderList:x,dispose:S}}function v1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(A,Y,ee,re,he){let ae=!1;const _e=c(re,ee,Y);r!==_e&&(r=_e,u(r.object)),ae=f(A,re,ee,he),ae&&p(A,re,ee,he),he!==null&&e.update(he,i.ELEMENT_ARRAY_BUFFER),(ae||o)&&(o=!1,y(A,Y,ee,re),he!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(he).buffer))}function h(){return i.createVertexArray()}function u(A){return i.bindVertexArray(A)}function l(A){return i.deleteVertexArray(A)}function c(A,Y,ee){const re=ee.wireframe===!0;let he=n[A.id];he===void 0&&(he={},n[A.id]=he);let ae=he[Y.id];ae===void 0&&(ae={},he[Y.id]=ae);let _e=ae[re];return _e===void 0&&(_e=d(h()),ae[re]=_e),_e}function d(A){const Y=[],ee=[],re=[];for(let he=0;he<t;he++)Y[he]=0,ee[he]=0,re[he]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:ee,attributeDivisors:re,object:A,attributes:{},index:null}}function f(A,Y,ee,re){const he=r.attributes,ae=Y.attributes;let _e=0;const Ve=ee.getAttributes();for(const pe in Ve)if(Ve[pe].location>=0){const Ne=he[pe];let Qe=ae[pe];if(Qe===void 0&&(pe==="instanceMatrix"&&A.instanceMatrix&&(Qe=A.instanceMatrix),pe==="instanceColor"&&A.instanceColor&&(Qe=A.instanceColor)),Ne===void 0||Ne.attribute!==Qe||Qe&&Ne.data!==Qe.data)return!0;_e++}return r.attributesNum!==_e||r.index!==re}function p(A,Y,ee,re){const he={},ae=Y.attributes;let _e=0;const Ve=ee.getAttributes();for(const pe in Ve)if(Ve[pe].location>=0){let Ne=ae[pe];Ne===void 0&&(pe==="instanceMatrix"&&A.instanceMatrix&&(Ne=A.instanceMatrix),pe==="instanceColor"&&A.instanceColor&&(Ne=A.instanceColor));const Qe={};Qe.attribute=Ne,Ne&&Ne.data&&(Qe.data=Ne.data),he[pe]=Qe,_e++}r.attributes=he,r.attributesNum=_e,r.index=re}function v(){const A=r.newAttributes;for(let Y=0,ee=A.length;Y<ee;Y++)A[Y]=0}function x(A){g(A,0)}function g(A,Y){const ee=r.newAttributes,re=r.enabledAttributes,he=r.attributeDivisors;ee[A]=1,re[A]===0&&(i.enableVertexAttribArray(A),re[A]=1),he[A]!==Y&&(i.vertexAttribDivisor(A,Y),he[A]=Y)}function S(){const A=r.newAttributes,Y=r.enabledAttributes;for(let ee=0,re=Y.length;ee<re;ee++)Y[ee]!==A[ee]&&(i.disableVertexAttribArray(ee),Y[ee]=0)}function b(A,Y,ee,re,he,ae,_e){_e===!0?i.vertexAttribIPointer(A,Y,ee,he,ae):i.vertexAttribPointer(A,Y,ee,re,he,ae)}function y(A,Y,ee,re){v();const he=re.attributes,ae=ee.getAttributes(),_e=Y.defaultAttributeValues;for(const Ve in ae){const pe=ae[Ve];if(pe.location>=0){let Re=he[Ve];if(Re===void 0&&(Ve==="instanceMatrix"&&A.instanceMatrix&&(Re=A.instanceMatrix),Ve==="instanceColor"&&A.instanceColor&&(Re=A.instanceColor)),Re!==void 0){const Ne=Re.normalized,Qe=Re.itemSize,Le=e.get(Re);if(Le===void 0)continue;const je=Le.buffer,ht=Le.type,Ie=Le.bytesPerElement,le=ht===i.INT||ht===i.UNSIGNED_INT||Re.gpuType===sl;if(Re.isInterleavedBufferAttribute){const ce=Re.data,Ue=ce.stride,ye=Re.offset;if(ce.isInstancedInterleavedBuffer){for(let Ce=0;Ce<pe.locationSize;Ce++)g(pe.location+Ce,ce.meshPerAttribute);A.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ce=0;Ce<pe.locationSize;Ce++)x(pe.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,je);for(let Ce=0;Ce<pe.locationSize;Ce++)b(pe.location+Ce,Qe/pe.locationSize,ht,Ne,Ue*Ie,(ye+Qe/pe.locationSize*Ce)*Ie,le)}else{if(Re.isInstancedBufferAttribute){for(let ce=0;ce<pe.locationSize;ce++)g(pe.location+ce,Re.meshPerAttribute);A.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let ce=0;ce<pe.locationSize;ce++)x(pe.location+ce);i.bindBuffer(i.ARRAY_BUFFER,je);for(let ce=0;ce<pe.locationSize;ce++)b(pe.location+ce,Qe/pe.locationSize,ht,Ne,Qe*Ie,Qe/pe.locationSize*ce*Ie,le)}}else if(_e!==void 0){const Ne=_e[Ve];if(Ne!==void 0)switch(Ne.length){case 2:i.vertexAttrib2fv(pe.location,Ne);break;case 3:i.vertexAttrib3fv(pe.location,Ne);break;case 4:i.vertexAttrib4fv(pe.location,Ne);break;default:i.vertexAttrib1fv(pe.location,Ne)}}}}S()}function z(){L();for(const A in n){const Y=n[A];for(const ee in Y){const re=Y[ee];for(const he in re)l(re[he].object),delete re[he];delete Y[ee]}delete n[A]}}function I(A){if(n[A.id]===void 0)return;const Y=n[A.id];for(const ee in Y){const re=Y[ee];for(const he in re)l(re[he].object),delete re[he];delete Y[ee]}delete n[A.id]}function j(A){for(const Y in n){const ee=n[Y];if(ee[A.id]===void 0)continue;const re=ee[A.id];for(const he in re)l(re[he].object),delete re[he];delete ee[A.id]}}function L(){w(),o=!0,r!==s&&(r=s,u(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:z,releaseStatesOfGeometry:I,releaseStatesOfProgram:j,initAttributes:v,enableAttribute:x,disableUnusedAttributes:S}}function _1(i,e,t){let n;function s(u){n=u}function r(u,l){i.drawArrays(n,u,l),t.update(l,n,1)}function o(u,l,c){c!==0&&(i.drawArraysInstanced(n,u,l,c),t.update(l,n,c))}function a(u,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,l,0,c);let f=0;for(let p=0;p<c;p++)f+=l[p];t.update(f,n,1)}function h(u,l,c,d){if(c===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<u.length;p++)o(u[p],l[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,l,0,d,0,c);let p=0;for(let v=0;v<c;v++)p+=l[v]*d[v];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function M1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const j=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(j.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(j){return!(j!==jn&&n.convert(j)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(j){const L=j===ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(j!==di&&n.convert(j)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&j!==fi&&!L)}function h(j){if(j==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";j="mediump"}return j==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const l=h(u);l!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);const c=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=p>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:z,maxSamples:I}}function S1(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new ls,a=new qt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){const f=c.length!==0||d||n!==0||s;return s=d,n=c.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,d){t=l(c,d,0)},this.setState=function(c,d,f){const p=c.clippingPlanes,v=c.clipIntersection,x=c.clipShadows,g=i.get(c);if(!s||p===null||p.length===0||r&&!x)r?l(null):u();else{const S=r?0:n,b=S*4;let y=g.clippingState||null;h.value=y,y=l(p,d,b,f);for(let z=0;z!==b;++z)y[z]=t[z];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function u(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(c,d,f,p){const v=c!==null?c.length:0;let x=null;if(v!==0){if(x=h.value,p!==!0||x===null){const g=f+v*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<g)&&(x=new Float32Array(g));for(let b=0,y=f;b!==v;++b,y+=4)o.copy(c[b]).applyMatrix4(S,a),o.normal.toArray(x,y),x[y+3]=o.constant}h.value=x,h.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function y1(i){let e=new WeakMap;function t(o,a){return a===Wr?o.mapping=Ps:a===ma&&(o.mapping=Ds),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Wr||a===ma)if(e.has(o)){const h=e.get(o).texture;return t(h,o.mapping)}else{const h=o.image;if(h&&h.height>0){const u=new Ef(h.height);return u.fromEquirectangularTexture(i,o),e.set(o,u),o.addEventListener("dispose",s),t(u.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const h=e.get(a);h!==void 0&&(e.delete(a),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const sr=4,rh=[.125,.215,.35,.446,.526,.582],Ts=20,ec=new _l,oh=new It;let tc=null,nc=0,ic=0,sc=!1;const bs=(1+Math.sqrt(5))/2,tr=1/bs,ah=[new J(-bs,tr,0),new J(bs,tr,0),new J(-tr,0,bs),new J(tr,0,bs),new J(0,bs,-tr),new J(0,bs,tr),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],E1=new J;class $a{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=E1}=r;tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,a),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tc,nc,ic),this._renderer.xr.enabled=sc,e.scissorTest=!1,Wo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ps||e.mapping===Ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:si,minFilter:si,generateMipmaps:!1,type:ri,format:jn,colorSpace:fs,depthBuffer:!1},s=lh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lh(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b1(r)),this._blurMaterial=T1(r,e,t)}return s}_compileMaterial(e){const t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,ec)}_sceneToCubeUV(e,t,n,s,r){const h=new ii(90,1,t,n),u=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,f=c.toneMapping;c.getClearColor(oh),c.toneMapping=Zi,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(s),c.clearDepth(),c.setRenderTarget(null));const v=new In({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1}),x=new Ze(new mi,v);let g=!1;const S=e.background;S?S.isColor&&(v.color.copy(S),e.background=null,g=!0):(v.color.copy(oh),g=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(h.up.set(0,u[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+l[b],r.y,r.z)):y===1?(h.up.set(0,0,u[b]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+l[b],r.z)):(h.up.set(0,u[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+l[b]));const z=this._cubeSize;Wo(s,y*z,b>2?z:0,z,z),c.setRenderTarget(s),g&&c.render(x,h),c.render(e,h)}x.geometry.dispose(),x.material.dispose(),c.toneMapping=f,c.autoClear=d,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ps||e.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ch());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const h=this._cubeSize;Wo(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(o,ec)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ah[(s-r-1)%ah.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const h=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,c=new Ze(this._lodPlanes[s],u),d=u.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ts-1),v=r/p,x=isFinite(r)?1+Math.floor(l*v):Ts;x>Ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ts}`);const g=[];let S=0;for(let j=0;j<Ts;++j){const L=j/v,w=Math.exp(-L*L/2);g.push(w),j===0?S+=w:j<x&&(S+=2*w)}for(let j=0;j<g.length;j++)g[j]=g[j]/S;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:b}=this;d.dTheta.value=p,d.mipInt.value=b-n;const y=this._sizeLods[s],z=3*y*(s>b-sr?s-b+sr:0),I=4*(this._cubeSize-y);Wo(t,z,I,3*y,2*y),h.setRenderTarget(t),h.render(c,ec)}}function b1(i){const e=[],t=[],n=[];let s=i;const r=i-sr+1+rh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let h=1/a;o>i-sr?h=rh[o-i+sr-1]:o===0&&(h=0),n.push(h);const u=1/(a-2),l=-u,c=1+u,d=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,p=6,v=3,x=2,g=1,S=new Float32Array(v*p*f),b=new Float32Array(x*p*f),y=new Float32Array(g*p*f);for(let I=0;I<f;I++){const j=I%3*2/3-1,L=I>2?0:-1,w=[j,L,0,j+2/3,L,0,j+2/3,L+1,0,j,L,0,j+2/3,L+1,0,j,L+1,0];S.set(w,v*p*I),b.set(d,x*p*I);const A=[I,I,I,I,I,I];y.set(A,g*p*I)}const z=new Qt;z.setAttribute("position",new Nn(S,v)),z.setAttribute("uv",new Nn(b,x)),z.setAttribute("faceIndex",new Nn(y,g)),e.push(z),s>sr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function lh(i,e,t){const n=new Xn(i,e,t);return n.texture.mapping=eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function T1(i,e,t){const n=new Float32Array(Ts),s=new J(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uu(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function ch(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uu(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function uh(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function uu(){return`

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
	`}function w1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const h=a.mapping,u=h===Wr||h===ma,l=h===Ps||h===Ds;if(u||l){let c=e.get(a);const d=c!==void 0?c.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new $a(i)),c=u?t.fromEquirectangular(a,c):t.fromCubemap(a,c),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),c.texture;if(c!==void 0)return c.texture;{const f=a.image;return u&&f&&f.height>0||l&&f&&s(f)?(t===null&&(t=new $a(i)),c=u?t.fromEquirectangular(a):t.fromCubemap(a),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),a.addEventListener("dispose",r),c.texture):null}}}return a}function s(a){let h=0;const u=6;for(let l=0;l<u;l++)a[l]!==void 0&&h++;return h===u}function r(a){const h=a.target;h.removeEventListener("dispose",r);const u=e.get(h);u!==void 0&&(e.delete(h),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function A1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Yr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function R1(i,e,t,n){const s={},r=new WeakMap;function o(c){const d=c.target;d.index!==null&&e.remove(d.index);for(const p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(c,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function h(c){const d=c.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function u(c){const d=[],f=c.index,p=c.attributes.position;let v=0;if(f!==null){const S=f.array;v=f.version;for(let b=0,y=S.length;b<y;b+=3){const z=S[b+0],I=S[b+1],j=S[b+2];d.push(z,I,I,j,j,z)}}else if(p!==void 0){const S=p.array;v=p.version;for(let b=0,y=S.length/3-1;b<y;b+=3){const z=b+0,I=b+1,j=b+2;d.push(z,I,I,j,j,z)}}else return;const x=new(mf(d)?Jc:Zc)(d,1);x.version=v;const g=r.get(c);g&&e.remove(g),r.set(c,x)}function l(c){const d=r.get(c);if(d){const f=c.index;f!==null&&d.version<f.version&&u(c)}else u(c);return r.get(c)}return{get:a,update:h,getWireframeAttribute:l}}function C1(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function h(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function u(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*o,p),t.update(f,n,p))}function l(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let x=0;for(let g=0;g<p;g++)x+=f[g];t.update(x,n,1)}function c(d,f,p,v){if(p===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<d.length;g++)u(d[g]/o,f[g],v[g]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,p);let g=0;for(let S=0;S<p;S++)g+=f[S]*v[S];t.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=u,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function P1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function D1(i,e,t){const n=new WeakMap,s=new pn;function r(o,a,h){const u=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=l!==void 0?l.length:0;let d=n.get(a);if(d===void 0||d.count!==c){let w=function(){j.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let b=0;f===!0&&(b=1),p===!0&&(b=2),v===!0&&(b=3);let y=a.attributes.position.count*b,z=1;y>e.maxTextureSize&&(z=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const I=new Float32Array(y*z*4*c),j=new Yc(I,y,z,c);j.type=fi,j.needsUpdate=!0;const L=b*4;for(let A=0;A<c;A++){const Y=x[A],ee=g[A],re=S[A],he=y*z*4*A;for(let ae=0;ae<Y.count;ae++){const _e=ae*L;f===!0&&(s.fromBufferAttribute(Y,ae),I[he+_e+0]=s.x,I[he+_e+1]=s.y,I[he+_e+2]=s.z,I[he+_e+3]=0),p===!0&&(s.fromBufferAttribute(ee,ae),I[he+_e+4]=s.x,I[he+_e+5]=s.y,I[he+_e+6]=s.z,I[he+_e+7]=0),v===!0&&(s.fromBufferAttribute(re,ae),I[he+_e+8]=s.x,I[he+_e+9]=s.y,I[he+_e+10]=s.z,I[he+_e+11]=re.itemSize===4?s.w:1)}}d={count:c,texture:j,size:new Ke(y,z)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<u.length;v++)f+=u[v];const p=a.morphTargetsRelative?1:1-f;h.getUniforms().setValue(i,"morphTargetBaseInfluence",p),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function I1(i,e,t,n){let s=new WeakMap;function r(h){const u=n.render.frame,l=h.geometry,c=e.get(h,l);if(s.get(c)!==u&&(e.update(c),s.set(c,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==u&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,u))),h.isSkinnedMesh){const d=h.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return c}function o(){s=new WeakMap}function a(h){const u=h.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}const jf=new zn,hh=new ml(1,1),Yf=new Yc,Zf=new _f,Jf=new Kc,fh=[],dh=[],ph=new Float32Array(16),mh=new Float32Array(9),gh=new Float32Array(4);function Sr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=fh[s];if(r===void 0&&(r=new Float32Array(s),fh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function wn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function An(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ml(i,e){let t=dh[e];t===void 0&&(t=new Int32Array(e),dh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function L1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function U1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;i.uniform2fv(this.addr,e),An(t,e)}}function z1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wn(t,e))return;i.uniform3fv(this.addr,e),An(t,e)}}function N1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;i.uniform4fv(this.addr,e),An(t,e)}}function F1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),An(t,e)}else{if(wn(t,n))return;gh.set(n),i.uniformMatrix2fv(this.addr,!1,gh),An(t,n)}}function O1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),An(t,e)}else{if(wn(t,n))return;mh.set(n),i.uniformMatrix3fv(this.addr,!1,mh),An(t,n)}}function B1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),An(t,e)}else{if(wn(t,n))return;ph.set(n),i.uniformMatrix4fv(this.addr,!1,ph),An(t,n)}}function k1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function V1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;i.uniform2iv(this.addr,e),An(t,e)}}function G1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;i.uniform3iv(this.addr,e),An(t,e)}}function H1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;i.uniform4iv(this.addr,e),An(t,e)}}function W1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function X1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;i.uniform2uiv(this.addr,e),An(t,e)}}function q1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;i.uniform3uiv(this.addr,e),An(t,e)}}function j1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;i.uniform4uiv(this.addr,e),An(t,e)}}function Y1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hh.compareFunction=qc,r=hh):r=jf,t.setTexture2D(e||r,s)}function Z1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zf,s)}function J1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Jf,s)}function $1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Yf,s)}function K1(i){switch(i){case 5126:return L1;case 35664:return U1;case 35665:return z1;case 35666:return N1;case 35674:return F1;case 35675:return O1;case 35676:return B1;case 5124:case 35670:return k1;case 35667:case 35671:return V1;case 35668:case 35672:return G1;case 35669:case 35673:return H1;case 5125:return W1;case 36294:return X1;case 36295:return q1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return $1}}function Q1(i,e){i.uniform1fv(this.addr,e)}function eg(i,e){const t=Sr(e,this.size,2);i.uniform2fv(this.addr,t)}function tg(i,e){const t=Sr(e,this.size,3);i.uniform3fv(this.addr,t)}function ng(i,e){const t=Sr(e,this.size,4);i.uniform4fv(this.addr,t)}function ig(i,e){const t=Sr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sg(i,e){const t=Sr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rg(i,e){const t=Sr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function og(i,e){i.uniform1iv(this.addr,e)}function ag(i,e){i.uniform2iv(this.addr,e)}function lg(i,e){i.uniform3iv(this.addr,e)}function cg(i,e){i.uniform4iv(this.addr,e)}function ug(i,e){i.uniform1uiv(this.addr,e)}function hg(i,e){i.uniform2uiv(this.addr,e)}function fg(i,e){i.uniform3uiv(this.addr,e)}function dg(i,e){i.uniform4uiv(this.addr,e)}function pg(i,e,t){const n=this.cache,s=e.length,r=Ml(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||jf,r[o])}function mg(i,e,t){const n=this.cache,s=e.length,r=Ml(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Zf,r[o])}function gg(i,e,t){const n=this.cache,s=e.length,r=Ml(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Jf,r[o])}function xg(i,e,t){const n=this.cache,s=e.length,r=Ml(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Yf,r[o])}function vg(i){switch(i){case 5126:return Q1;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return og;case 35667:case 35671:return ag;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return ug;case 36294:return hg;case 36295:return fg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return xg}}class _g{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=K1(t.type)}}class Mg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vg(t.type)}}class Sg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const rc=/(\w+)(\])?(\[|\.)?/g;function xh(i,e){i.seq.push(e),i.map[e.id]=e}function yg(i,e,t){const n=i.name,s=n.length;for(rc.lastIndex=0;;){const r=rc.exec(n),o=rc.lastIndex;let a=r[1];const h=r[2]==="]",u=r[3];if(h&&(a=a|0),u===void 0||u==="["&&o+2===s){xh(t,u===void 0?new _g(a,i,e):new Mg(a,i,e));break}else{let c=t.map[a];c===void 0&&(c=new Sg(a),xh(t,c)),t=c}}}class ta{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);yg(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function vh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Eg=37297;let bg=0;function Tg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const _h=new qt;function wg(i){sn._getMatrix(_h,sn.workingColorSpace,i);const e=`mat3( ${_h.elements.map(t=>t.toFixed(4))} )`;switch(sn.getTransfer(i)){case Xr:return[e,"LinearTransferOETF"];case un:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Tg(i.getShaderSource(e),a)}else return r}function Ag(i,e){const t=wg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rg(i,e){let t;switch(e){case Ic:t="Linear";break;case Lc:t="Reinhard";break;case Uc:t="Cineon";break;case il:t="ACESFilmic";break;case Nc:t="AgX";break;case Fc:t="Neutral";break;case zc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xo=new J;function Cg(){sn.getLuminanceCoefficients(Xo);const i=Xo.x.toFixed(4),e=Xo.y.toFixed(4),t=Xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function Dg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ig(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Nr(i){return i!==""}function Sh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(i){return i.replace(Lg,zg)}const Ug=new Map;function zg(i,e){let t=jt[e];if(t===void 0){const n=Ug.get(e);if(n!==void 0)t=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return bc(t)}const Ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eh(i){return i.replace(Ng,Fg)}function Fg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Og(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function Bg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ps:case Ds:e="ENVMAP_TYPE_CUBE";break;case eo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ds:e="ENVMAP_MODE_REFRACTION";break}return e}function Vg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nl:e="ENVMAP_BLENDING_MULTIPLY";break;case ef:e="ENVMAP_BLENDING_MIX";break;case tf:e="ENVMAP_BLENDING_ADD";break}return e}function Gg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Hg(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const h=Og(t),u=Bg(t),l=kg(t),c=Vg(t),d=Gg(t),f=Pg(t),p=Dg(r),v=s.createProgram();let x,g,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Nr).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Nr).join(`
`),g.length>0&&(g+=`
`)):(x=[bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),g=[bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?jt.tonemapping_pars_fragment:"",t.toneMapping!==Zi?Rg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Ag("linearToOutputTexel",t.outputColorSpace),Cg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Nr).join(`
`)),o=bc(o),o=Sh(o,t),o=yh(o,t),a=bc(a),a=Sh(a,t),a=yh(a,t),o=Eh(o),a=Eh(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const b=S+x+o,y=S+g+a,z=vh(s,s.VERTEX_SHADER,b),I=vh(s,s.FRAGMENT_SHADER,y);s.attachShader(v,z),s.attachShader(v,I),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function j(Y){if(i.debug.checkShaderErrors){const ee=s.getProgramInfoLog(v)||"",re=s.getShaderInfoLog(z)||"",he=s.getShaderInfoLog(I)||"",ae=ee.trim(),_e=re.trim(),Ve=he.trim();let pe=!0,Re=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(pe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,z,I);else{const Ne=Mh(s,z,"vertex"),Qe=Mh(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+Y.name+`
Material Type: `+Y.type+`

Program Info Log: `+ae+`
`+Ne+`
`+Qe)}else ae!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ae):(_e===""||Ve==="")&&(Re=!1);Re&&(Y.diagnostics={runnable:pe,programLog:ae,vertexShader:{log:_e,prefix:x},fragmentShader:{log:Ve,prefix:g}})}s.deleteShader(z),s.deleteShader(I),L=new ta(s,v),w=Ig(s,v)}let L;this.getUniforms=function(){return L===void 0&&j(this),L};let w;this.getAttributes=function(){return w===void 0&&j(this),w};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(v,Eg)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=z,this.fragmentShader=I,this}let Wg=0;class Xg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new qg(e),t.set(e,n)),n}}class qg{constructor(e){this.id=Wg++,this.code=e,this.usedTimes=0}}function jg(i,e,t,n,s,r,o){const a=new fl,h=new Xg,u=new Set,l=[],c=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return u.add(w),w===0?"uv":`uv${w}`}function x(w,A,Y,ee,re){const he=ee.fog,ae=re.geometry,_e=w.isMeshStandardMaterial?ee.environment:null,Ve=(w.isMeshStandardMaterial?t:e).get(w.envMap||_e),pe=Ve&&Ve.mapping===eo?Ve.image.height:null,Re=p[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const Ne=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Qe=Ne!==void 0?Ne.length:0;let Le=0;ae.morphAttributes.position!==void 0&&(Le=1),ae.morphAttributes.normal!==void 0&&(Le=2),ae.morphAttributes.color!==void 0&&(Le=3);let je,ht,Ie,le;if(Re){const we=Si[Re];je=we.vertexShader,ht=we.fragmentShader}else je=w.vertexShader,ht=w.fragmentShader,h.update(w),Ie=h.getVertexShaderID(w),le=h.getFragmentShaderID(w);const ce=i.getRenderTarget(),Ue=i.state.buffers.depth.getReversed(),ye=re.isInstancedMesh===!0,Ce=re.isBatchedMesh===!0,dt=!!w.map,Nt=!!w.matcap,Z=!!Ve,Fe=!!w.aoMap,be=!!w.lightMap,Te=!!w.bumpMap,Pe=!!w.normalMap,Oe=!!w.displacementMap,We=!!w.emissiveMap,tt=!!w.metalnessMap,wt=!!w.roughnessMap,Dt=w.anisotropy>0,V=w.clearcoat>0,R=w.dispersion>0,fe=w.iridescence>0,W=w.sheen>0,me=w.transmission>0,ie=Dt&&!!w.anisotropyMap,He=V&&!!w.clearcoatMap,E=V&&!!w.clearcoatNormalMap,U=V&&!!w.clearcoatRoughnessMap,G=fe&&!!w.iridescenceMap,C=fe&&!!w.iridescenceThicknessMap,B=W&&!!w.sheenColorMap,se=W&&!!w.sheenRoughnessMap,$=!!w.specularMap,ue=!!w.specularColorMap,m=!!w.specularIntensityMap,_=me&&!!w.transmissionMap,T=me&&!!w.thicknessMap,D=!!w.gradientMap,H=!!w.alphaMap,N=w.alphaTest>0,X=!!w.alphaHash,O=!!w.extensions;let ne=Zi;w.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(ne=i.toneMapping);const ge={shaderID:Re,shaderType:w.type,shaderName:w.name,vertexShader:je,fragmentShader:ht,defines:w.defines,customVertexShaderID:Ie,customFragmentShaderID:le,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ce,batchingColor:Ce&&re._colorsTexture!==null,instancing:ye,instancingColor:ye&&re.instanceColor!==null,instancingMorph:ye&&re.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:fs,alphaToCoverage:!!w.alphaToCoverage,map:dt,matcap:Nt,envMap:Z,envMapMode:Z&&Ve.mapping,envMapCubeUVHeight:pe,aoMap:Fe,lightMap:be,bumpMap:Te,normalMap:Pe,displacementMap:d&&Oe,emissiveMap:We,normalMapObjectSpace:Pe&&w.normalMapType===of,normalMapTangentSpace:Pe&&w.normalMapType===to,metalnessMap:tt,roughnessMap:wt,anisotropy:Dt,anisotropyMap:ie,clearcoat:V,clearcoatMap:He,clearcoatNormalMap:E,clearcoatRoughnessMap:U,dispersion:R,iridescence:fe,iridescenceMap:G,iridescenceThicknessMap:C,sheen:W,sheenColorMap:B,sheenRoughnessMap:se,specularMap:$,specularColorMap:ue,specularIntensityMap:m,transmission:me,transmissionMap:_,thicknessMap:T,gradientMap:D,opaque:w.transparent===!1&&w.blending===As&&w.alphaToCoverage===!1,alphaMap:H,alphaTest:N,alphaHash:X,combine:w.combine,mapUv:dt&&v(w.map.channel),aoMapUv:Fe&&v(w.aoMap.channel),lightMapUv:be&&v(w.lightMap.channel),bumpMapUv:Te&&v(w.bumpMap.channel),normalMapUv:Pe&&v(w.normalMap.channel),displacementMapUv:Oe&&v(w.displacementMap.channel),emissiveMapUv:We&&v(w.emissiveMap.channel),metalnessMapUv:tt&&v(w.metalnessMap.channel),roughnessMapUv:wt&&v(w.roughnessMap.channel),anisotropyMapUv:ie&&v(w.anisotropyMap.channel),clearcoatMapUv:He&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:E&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:G&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:C&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:B&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:se&&v(w.sheenRoughnessMap.channel),specularMapUv:$&&v(w.specularMap.channel),specularColorMapUv:ue&&v(w.specularColorMap.channel),specularIntensityMapUv:m&&v(w.specularIntensityMap.channel),transmissionMapUv:_&&v(w.transmissionMap.channel),thicknessMapUv:T&&v(w.thicknessMap.channel),alphaMapUv:H&&v(w.alphaMap.channel),vertexTangents:!!ae.attributes.tangent&&(Pe||Dt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pointsUvs:re.isPoints===!0&&!!ae.attributes.uv&&(dt||H),fog:!!he,useFog:w.fog===!0,fogExp2:!!he&&he.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:Ue,skinning:re.isSkinnedMesh===!0,morphTargets:ae.morphAttributes.position!==void 0,morphNormals:ae.morphAttributes.normal!==void 0,morphColors:ae.morphAttributes.color!==void 0,morphTargetsCount:Qe,morphTextureStride:Le,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&Y.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:dt&&w.map.isVideoTexture===!0&&sn.getTransfer(w.map.colorSpace)===un,decodeVideoTextureEmissive:We&&w.emissiveMap.isVideoTexture===!0&&sn.getTransfer(w.emissiveMap.colorSpace)===un,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===on,flipSided:w.side===Un,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:O&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(O&&w.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ge.vertexUv1s=u.has(1),ge.vertexUv2s=u.has(2),ge.vertexUv3s=u.has(3),u.clear(),ge}function g(w){const A=[];if(w.shaderID?A.push(w.shaderID):(A.push(w.customVertexShaderID),A.push(w.customFragmentShaderID)),w.defines!==void 0)for(const Y in w.defines)A.push(Y),A.push(w.defines[Y]);return w.isRawShaderMaterial===!1&&(S(A,w),b(A,w),A.push(i.outputColorSpace)),A.push(w.customProgramCacheKey),A.join()}function S(w,A){w.push(A.precision),w.push(A.outputColorSpace),w.push(A.envMapMode),w.push(A.envMapCubeUVHeight),w.push(A.mapUv),w.push(A.alphaMapUv),w.push(A.lightMapUv),w.push(A.aoMapUv),w.push(A.bumpMapUv),w.push(A.normalMapUv),w.push(A.displacementMapUv),w.push(A.emissiveMapUv),w.push(A.metalnessMapUv),w.push(A.roughnessMapUv),w.push(A.anisotropyMapUv),w.push(A.clearcoatMapUv),w.push(A.clearcoatNormalMapUv),w.push(A.clearcoatRoughnessMapUv),w.push(A.iridescenceMapUv),w.push(A.iridescenceThicknessMapUv),w.push(A.sheenColorMapUv),w.push(A.sheenRoughnessMapUv),w.push(A.specularMapUv),w.push(A.specularColorMapUv),w.push(A.specularIntensityMapUv),w.push(A.transmissionMapUv),w.push(A.thicknessMapUv),w.push(A.combine),w.push(A.fogExp2),w.push(A.sizeAttenuation),w.push(A.morphTargetsCount),w.push(A.morphAttributeCount),w.push(A.numDirLights),w.push(A.numPointLights),w.push(A.numSpotLights),w.push(A.numSpotLightMaps),w.push(A.numHemiLights),w.push(A.numRectAreaLights),w.push(A.numDirLightShadows),w.push(A.numPointLightShadows),w.push(A.numSpotLightShadows),w.push(A.numSpotLightShadowsWithMaps),w.push(A.numLightProbes),w.push(A.shadowMapType),w.push(A.toneMapping),w.push(A.numClippingPlanes),w.push(A.numClipIntersection),w.push(A.depthPacking)}function b(w,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),A.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){const A=p[w.type];let Y;if(A){const ee=Si[A];Y=Ei.clone(ee.uniforms)}else Y=w.uniforms;return Y}function z(w,A){let Y;for(let ee=0,re=l.length;ee<re;ee++){const he=l[ee];if(he.cacheKey===A){Y=he,++Y.usedTimes;break}}return Y===void 0&&(Y=new Hg(i,A,w,r),l.push(Y)),Y}function I(w){if(--w.usedTimes===0){const A=l.indexOf(w);l[A]=l[l.length-1],l.pop(),w.destroy()}}function j(w){h.remove(w)}function L(){h.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:y,acquireProgram:z,releaseProgram:I,releaseShaderCache:j,programs:l,dispose:L}}function Yg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Zg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Th(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(c,d,f,p,v,x){let g=i[e];return g===void 0?(g={id:c.id,object:c,geometry:d,material:f,groupOrder:p,renderOrder:c.renderOrder,z:v,group:x},i[e]=g):(g.id=c.id,g.object=c,g.geometry=d,g.material=f,g.groupOrder=p,g.renderOrder=c.renderOrder,g.z=v,g.group=x),e++,g}function a(c,d,f,p,v,x){const g=o(c,d,f,p,v,x);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):t.push(g)}function h(c,d,f,p,v,x){const g=o(c,d,f,p,v,x);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):t.unshift(g)}function u(c,d){t.length>1&&t.sort(c||Zg),n.length>1&&n.sort(d||Th),s.length>1&&s.sort(d||Th)}function l(){for(let c=e,d=i.length;c<d;c++){const f=i[c];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:l,sort:u}}function Jg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new wh,i.set(n,[o])):s>=r.length?(o=new wh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function $g(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new It};break;case"SpotLight":t={position:new J,direction:new J,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new It,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new It,groundColor:new It};break;case"RectAreaLight":t={color:new It,position:new J,halfWidth:new J,halfHeight:new J};break}return i[e.id]=t,t}}}function Kg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Qg=0;function e2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function t2(i){const e=new $g,t=Kg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new J);const s=new J,r=new nn,o=new nn;function a(u){let l=0,c=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,p=0,v=0,x=0,g=0,S=0,b=0,y=0,z=0,I=0,j=0;u.sort(e2);for(let w=0,A=u.length;w<A;w++){const Y=u[w],ee=Y.color,re=Y.intensity,he=Y.distance,ae=Y.shadow&&Y.shadow.map?Y.shadow.map.texture:null;if(Y.isAmbientLight)l+=ee.r*re,c+=ee.g*re,d+=ee.b*re;else if(Y.isLightProbe){for(let _e=0;_e<9;_e++)n.probe[_e].addScaledVector(Y.sh.coefficients[_e],re);j++}else if(Y.isDirectionalLight){const _e=e.get(Y);if(_e.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){const Ve=Y.shadow,pe=t.get(Y);pe.shadowIntensity=Ve.intensity,pe.shadowBias=Ve.bias,pe.shadowNormalBias=Ve.normalBias,pe.shadowRadius=Ve.radius,pe.shadowMapSize=Ve.mapSize,n.directionalShadow[f]=pe,n.directionalShadowMap[f]=ae,n.directionalShadowMatrix[f]=Y.shadow.matrix,S++}n.directional[f]=_e,f++}else if(Y.isSpotLight){const _e=e.get(Y);_e.position.setFromMatrixPosition(Y.matrixWorld),_e.color.copy(ee).multiplyScalar(re),_e.distance=he,_e.coneCos=Math.cos(Y.angle),_e.penumbraCos=Math.cos(Y.angle*(1-Y.penumbra)),_e.decay=Y.decay,n.spot[v]=_e;const Ve=Y.shadow;if(Y.map&&(n.spotLightMap[z]=Y.map,z++,Ve.updateMatrices(Y),Y.castShadow&&I++),n.spotLightMatrix[v]=Ve.matrix,Y.castShadow){const pe=t.get(Y);pe.shadowIntensity=Ve.intensity,pe.shadowBias=Ve.bias,pe.shadowNormalBias=Ve.normalBias,pe.shadowRadius=Ve.radius,pe.shadowMapSize=Ve.mapSize,n.spotShadow[v]=pe,n.spotShadowMap[v]=ae,y++}v++}else if(Y.isRectAreaLight){const _e=e.get(Y);_e.color.copy(ee).multiplyScalar(re),_e.halfWidth.set(Y.width*.5,0,0),_e.halfHeight.set(0,Y.height*.5,0),n.rectArea[x]=_e,x++}else if(Y.isPointLight){const _e=e.get(Y);if(_e.color.copy(Y.color).multiplyScalar(Y.intensity),_e.distance=Y.distance,_e.decay=Y.decay,Y.castShadow){const Ve=Y.shadow,pe=t.get(Y);pe.shadowIntensity=Ve.intensity,pe.shadowBias=Ve.bias,pe.shadowNormalBias=Ve.normalBias,pe.shadowRadius=Ve.radius,pe.shadowMapSize=Ve.mapSize,pe.shadowCameraNear=Ve.camera.near,pe.shadowCameraFar=Ve.camera.far,n.pointShadow[p]=pe,n.pointShadowMap[p]=ae,n.pointShadowMatrix[p]=Y.shadow.matrix,b++}n.point[p]=_e,p++}else if(Y.isHemisphereLight){const _e=e.get(Y);_e.skyColor.copy(Y.color).multiplyScalar(re),_e.groundColor.copy(Y.groundColor).multiplyScalar(re),n.hemi[g]=_e,g++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=d;const L=n.hash;(L.directionalLength!==f||L.pointLength!==p||L.spotLength!==v||L.rectAreaLength!==x||L.hemiLength!==g||L.numDirectionalShadows!==S||L.numPointShadows!==b||L.numSpotShadows!==y||L.numSpotMaps!==z||L.numLightProbes!==j)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=x,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+z-I,n.spotLightMap.length=z,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=j,L.directionalLength=f,L.pointLength=p,L.spotLength=v,L.rectAreaLength=x,L.hemiLength=g,L.numDirectionalShadows=S,L.numPointShadows=b,L.numSpotShadows=y,L.numSpotMaps=z,L.numLightProbes=j,n.version=Qg++)}function h(u,l){let c=0,d=0,f=0,p=0,v=0;const x=l.matrixWorldInverse;for(let g=0,S=u.length;g<S;g++){const b=u[g];if(b.isDirectionalLight){const y=n.directional[c];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),c++}else if(b.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),f++}else if(b.isRectAreaLight){const y=n.rectArea[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(b.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),d++}else if(b.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(x),v++}}}return{setup:a,setupView:h,state:n}}function Ah(i){const e=new t2(i),t=[],n=[];function s(l){u.camera=l,t.length=0,n.length=0}function r(l){t.push(l)}function o(l){n.push(l)}function a(){e.setup(t)}function h(l){e.setupView(t,l)}const u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function n2(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Ah(i),e.set(s,[a])):r>=o.length?(a=new Ah(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const i2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s2=`uniform sampler2D shadow_pass;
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
}`;function r2(i,e,t){let n=new pl;const s=new Ke,r=new Ke,o=new pn,a=new Vf({depthPacking:rf}),h=new Gf,u={},l=t.maxTextureSize,c={[Ni]:Un,[Un]:Ni,[on]:on},d=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:i2,fragmentShader:s2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Qt;p.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ze(p,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cc;let g=this.type;this.render=function(I,j,L){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||I.length===0)return;const w=i.getRenderTarget(),A=i.getActiveCubeFace(),Y=i.getActiveMipmapLevel(),ee=i.state;ee.setBlending(Dn),ee.buffers.depth.getReversed()===!0?ee.buffers.color.setClear(0,0,0,0):ee.buffers.color.setClear(1,1,1,1),ee.buffers.depth.setTest(!0),ee.setScissorTest(!1);const re=g!==Ii&&this.type===Ii,he=g===Ii&&this.type!==Ii;for(let ae=0,_e=I.length;ae<_e;ae++){const Ve=I[ae],pe=Ve.shadow;if(pe===void 0){console.warn("THREE.WebGLShadowMap:",Ve,"has no shadow.");continue}if(pe.autoUpdate===!1&&pe.needsUpdate===!1)continue;s.copy(pe.mapSize);const Re=pe.getFrameExtents();if(s.multiply(Re),r.copy(pe.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/Re.x),s.x=r.x*Re.x,pe.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/Re.y),s.y=r.y*Re.y,pe.mapSize.y=r.y)),pe.map===null||re===!0||he===!0){const Qe=this.type!==Ii?{minFilter:Vn,magFilter:Vn}:{};pe.map!==null&&pe.map.dispose(),pe.map=new Xn(s.x,s.y,Qe),pe.map.texture.name=Ve.name+".shadowMap",pe.camera.updateProjectionMatrix()}i.setRenderTarget(pe.map),i.clear();const Ne=pe.getViewportCount();for(let Qe=0;Qe<Ne;Qe++){const Le=pe.getViewport(Qe);o.set(r.x*Le.x,r.y*Le.y,r.x*Le.z,r.y*Le.w),ee.viewport(o),pe.updateMatrices(Ve,Qe),n=pe.getFrustum(),y(j,L,pe.camera,Ve,this.type)}pe.isPointLightShadow!==!0&&this.type===Ii&&S(pe,L),pe.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(w,A,Y)};function S(I,j){const L=e.update(v);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Xn(s.x,s.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(j,null,L,d,v,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(j,null,L,f,v,null)}function b(I,j,L,w){let A=null;const Y=L.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(Y!==void 0)A=Y;else if(A=L.isPointLight===!0?h:a,i.localClippingEnabled&&j.clipShadows===!0&&Array.isArray(j.clippingPlanes)&&j.clippingPlanes.length!==0||j.displacementMap&&j.displacementScale!==0||j.alphaMap&&j.alphaTest>0||j.map&&j.alphaTest>0||j.alphaToCoverage===!0){const ee=A.uuid,re=j.uuid;let he=u[ee];he===void 0&&(he={},u[ee]=he);let ae=he[re];ae===void 0&&(ae=A.clone(),he[re]=ae,j.addEventListener("dispose",z)),A=ae}if(A.visible=j.visible,A.wireframe=j.wireframe,w===Ii?A.side=j.shadowSide!==null?j.shadowSide:j.side:A.side=j.shadowSide!==null?j.shadowSide:c[j.side],A.alphaMap=j.alphaMap,A.alphaTest=j.alphaToCoverage===!0?.5:j.alphaTest,A.map=j.map,A.clipShadows=j.clipShadows,A.clippingPlanes=j.clippingPlanes,A.clipIntersection=j.clipIntersection,A.displacementMap=j.displacementMap,A.displacementScale=j.displacementScale,A.displacementBias=j.displacementBias,A.wireframeLinewidth=j.wireframeLinewidth,A.linewidth=j.linewidth,L.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const ee=i.properties.get(A);ee.light=L}return A}function y(I,j,L,w,A){if(I.visible===!1)return;if(I.layers.test(j.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&A===Ii)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,I.matrixWorld);const re=e.update(I),he=I.material;if(Array.isArray(he)){const ae=re.groups;for(let _e=0,Ve=ae.length;_e<Ve;_e++){const pe=ae[_e],Re=he[pe.materialIndex];if(Re&&Re.visible){const Ne=b(I,Re,w,A);I.onBeforeShadow(i,I,j,L,re,Ne,pe),i.renderBufferDirect(L,null,re,Ne,I,pe),I.onAfterShadow(i,I,j,L,re,Ne,pe)}}}else if(he.visible){const ae=b(I,he,w,A);I.onBeforeShadow(i,I,j,L,re,ae,null),i.renderBufferDirect(L,null,re,ae,I,null),I.onAfterShadow(i,I,j,L,re,ae,null)}}const ee=I.children;for(let re=0,he=ee.length;re<he;re++)y(ee[re],j,L,w,A)}function z(I){I.target.removeEventListener("dispose",z);for(const L in u){const w=u[L],A=I.target.uuid;A in w&&(w[A].dispose(),delete w[A])}}}const o2={[la]:ca,[ua]:da,[ha]:pa,[Cs]:fa,[ca]:la,[da]:ua,[pa]:ha,[fa]:Cs};function a2(i,e){function t(){let _=!1;const T=new pn;let D=null;const H=new pn(0,0,0,0);return{setMask:function(N){D!==N&&!_&&(i.colorMask(N,N,N,N),D=N)},setLocked:function(N){_=N},setClear:function(N,X,O,ne,ge){ge===!0&&(N*=ne,X*=ne,O*=ne),T.set(N,X,O,ne),H.equals(T)===!1&&(i.clearColor(N,X,O,ne),H.copy(T))},reset:function(){_=!1,D=null,H.set(-1,0,0,0)}}}function n(){let _=!1,T=!1,D=null,H=null,N=null;return{setReversed:function(X){if(T!==X){const O=e.get("EXT_clip_control");X?O.clipControlEXT(O.LOWER_LEFT_EXT,O.ZERO_TO_ONE_EXT):O.clipControlEXT(O.LOWER_LEFT_EXT,O.NEGATIVE_ONE_TO_ONE_EXT),T=X;const ne=N;N=null,this.setClear(ne)}},getReversed:function(){return T},setTest:function(X){X?ce(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(X){D!==X&&!_&&(i.depthMask(X),D=X)},setFunc:function(X){if(T&&(X=o2[X]),H!==X){switch(X){case la:i.depthFunc(i.NEVER);break;case ca:i.depthFunc(i.ALWAYS);break;case ua:i.depthFunc(i.LESS);break;case Cs:i.depthFunc(i.LEQUAL);break;case ha:i.depthFunc(i.EQUAL);break;case fa:i.depthFunc(i.GEQUAL);break;case da:i.depthFunc(i.GREATER);break;case pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}H=X}},setLocked:function(X){_=X},setClear:function(X){N!==X&&(T&&(X=1-X),i.clearDepth(X),N=X)},reset:function(){_=!1,D=null,H=null,N=null,T=!1}}}function s(){let _=!1,T=null,D=null,H=null,N=null,X=null,O=null,ne=null,ge=null;return{setTest:function(we){_||(we?ce(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(we){T!==we&&!_&&(i.stencilMask(we),T=we)},setFunc:function(we,De,rt){(D!==we||H!==De||N!==rt)&&(i.stencilFunc(we,De,rt),D=we,H=De,N=rt)},setOp:function(we,De,rt){(X!==we||O!==De||ne!==rt)&&(i.stencilOp(we,De,rt),X=we,O=De,ne=rt)},setLocked:function(we){_=we},setClear:function(we){ge!==we&&(i.clearStencil(we),ge=we)},reset:function(){_=!1,T=null,D=null,H=null,N=null,X=null,O=null,ne=null,ge=null}}}const r=new t,o=new n,a=new s,h=new WeakMap,u=new WeakMap;let l={},c={},d=new WeakMap,f=[],p=null,v=!1,x=null,g=null,S=null,b=null,y=null,z=null,I=null,j=new It(0,0,0),L=0,w=!1,A=null,Y=null,ee=null,re=null,he=null;const ae=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let _e=!1,Ve=0;const pe=i.getParameter(i.VERSION);pe.indexOf("WebGL")!==-1?(Ve=parseFloat(/^WebGL (\d)/.exec(pe)[1]),_e=Ve>=1):pe.indexOf("OpenGL ES")!==-1&&(Ve=parseFloat(/^OpenGL ES (\d)/.exec(pe)[1]),_e=Ve>=2);let Re=null,Ne={};const Qe=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),je=new pn().fromArray(Qe),ht=new pn().fromArray(Le);function Ie(_,T,D,H){const N=new Uint8Array(4),X=i.createTexture();i.bindTexture(_,X),i.texParameteri(_,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(_,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let O=0;O<D;O++)_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY?i.texImage3D(T,0,i.RGBA,1,1,H,0,i.RGBA,i.UNSIGNED_BYTE,N):i.texImage2D(T+O,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,N);return X}const le={};le[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(Cs),Te(!1),Pe(pc),ce(i.CULL_FACE),Fe(Dn);function ce(_){l[_]!==!0&&(i.enable(_),l[_]=!0)}function Ue(_){l[_]!==!1&&(i.disable(_),l[_]=!1)}function ye(_,T){return c[_]!==T?(i.bindFramebuffer(_,T),c[_]=T,_===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=T),_===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=T),!0):!1}function Ce(_,T){let D=f,H=!1;if(_){D=d.get(T),D===void 0&&(D=[],d.set(T,D));const N=_.textures;if(D.length!==N.length||D[0]!==i.COLOR_ATTACHMENT0){for(let X=0,O=N.length;X<O;X++)D[X]=i.COLOR_ATTACHMENT0+X;D.length=N.length,H=!0}}else D[0]!==i.BACK&&(D[0]=i.BACK,H=!0);H&&i.drawBuffers(D)}function dt(_){return p!==_?(i.useProgram(_),p=_,!0):!1}const Nt={[hi]:i.FUNC_ADD,[kh]:i.FUNC_SUBTRACT,[Vh]:i.FUNC_REVERSE_SUBTRACT};Nt[Gh]=i.MIN,Nt[Hh]=i.MAX;const Z={[ir]:i.ZERO,[Wh]:i.ONE,[Xh]:i.SRC_COLOR,[sa]:i.SRC_ALPHA,[Zh]:i.SRC_ALPHA_SATURATE,[aa]:i.DST_COLOR,[oa]:i.DST_ALPHA,[qh]:i.ONE_MINUS_SRC_COLOR,[ra]:i.ONE_MINUS_SRC_ALPHA,[Yh]:i.ONE_MINUS_DST_COLOR,[jh]:i.ONE_MINUS_DST_ALPHA,[Jh]:i.CONSTANT_COLOR,[$h]:i.ONE_MINUS_CONSTANT_COLOR,[Kh]:i.CONSTANT_ALPHA,[Qh]:i.ONE_MINUS_CONSTANT_ALPHA};function Fe(_,T,D,H,N,X,O,ne,ge,we){if(_===Dn){v===!0&&(Ue(i.BLEND),v=!1);return}if(v===!1&&(ce(i.BLEND),v=!0),_!==Dc){if(_!==x||we!==w){if((g!==hi||y!==hi)&&(i.blendEquation(i.FUNC_ADD),g=hi,y=hi),we)switch(_){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ia:i.blendFunc(i.ONE,i.ONE);break;case mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",_);break}else switch(_){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ia:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",_);break}S=null,b=null,z=null,I=null,j.set(0,0,0),L=0,x=_,w=we}return}N=N||T,X=X||D,O=O||H,(T!==g||N!==y)&&(i.blendEquationSeparate(Nt[T],Nt[N]),g=T,y=N),(D!==S||H!==b||X!==z||O!==I)&&(i.blendFuncSeparate(Z[D],Z[H],Z[X],Z[O]),S=D,b=H,z=X,I=O),(ne.equals(j)===!1||ge!==L)&&(i.blendColor(ne.r,ne.g,ne.b,ge),j.copy(ne),L=ge),x=_,w=!1}function be(_,T){_.side===on?Ue(i.CULL_FACE):ce(i.CULL_FACE);let D=_.side===Un;T&&(D=!D),Te(D),_.blending===As&&_.transparent===!1?Fe(Dn):Fe(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),o.setFunc(_.depthFunc),o.setTest(_.depthTest),o.setMask(_.depthWrite),r.setMask(_.colorWrite);const H=_.stencilWrite;a.setTest(H),H&&(a.setMask(_.stencilWriteMask),a.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),a.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),We(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(_){A!==_&&(_?i.frontFace(i.CW):i.frontFace(i.CCW),A=_)}function Pe(_){_!==Oh?(ce(i.CULL_FACE),_!==Y&&(_===pc?i.cullFace(i.BACK):_===Bh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),Y=_}function Oe(_){_!==ee&&(_e&&i.lineWidth(_),ee=_)}function We(_,T,D){_?(ce(i.POLYGON_OFFSET_FILL),(re!==T||he!==D)&&(i.polygonOffset(T,D),re=T,he=D)):Ue(i.POLYGON_OFFSET_FILL)}function tt(_){_?ce(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function wt(_){_===void 0&&(_=i.TEXTURE0+ae-1),Re!==_&&(i.activeTexture(_),Re=_)}function Dt(_,T,D){D===void 0&&(Re===null?D=i.TEXTURE0+ae-1:D=Re);let H=Ne[D];H===void 0&&(H={type:void 0,texture:void 0},Ne[D]=H),(H.type!==_||H.texture!==T)&&(Re!==D&&(i.activeTexture(D),Re=D),i.bindTexture(_,T||le[_]),H.type=_,H.texture=T)}function V(){const _=Ne[Re];_!==void 0&&_.type!==void 0&&(i.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)}function R(){try{i.compressedTexImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function fe(){try{i.compressedTexImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function W(){try{i.texSubImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function me(){try{i.texSubImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function E(){try{i.texStorage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function U(){try{i.texStorage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function G(){try{i.texImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function C(){try{i.texImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function B(_){je.equals(_)===!1&&(i.scissor(_.x,_.y,_.z,_.w),je.copy(_))}function se(_){ht.equals(_)===!1&&(i.viewport(_.x,_.y,_.z,_.w),ht.copy(_))}function $(_,T){let D=u.get(T);D===void 0&&(D=new WeakMap,u.set(T,D));let H=D.get(_);H===void 0&&(H=i.getUniformBlockIndex(T,_.name),D.set(_,H))}function ue(_,T){const H=u.get(T).get(_);h.get(T)!==H&&(i.uniformBlockBinding(T,H,_.__bindingPointIndex),h.set(T,H))}function m(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},Re=null,Ne={},c={},d=new WeakMap,f=[],p=null,v=!1,x=null,g=null,S=null,b=null,y=null,z=null,I=null,j=new It(0,0,0),L=0,w=!1,A=null,Y=null,ee=null,re=null,he=null,je.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Ue,bindFramebuffer:ye,drawBuffers:Ce,useProgram:dt,setBlending:Fe,setMaterial:be,setFlipSided:Te,setCullFace:Pe,setLineWidth:Oe,setPolygonOffset:We,setScissorTest:tt,activeTexture:wt,bindTexture:Dt,unbindTexture:V,compressedTexImage2D:R,compressedTexImage3D:fe,texImage2D:G,texImage3D:C,updateUBOMapping:$,uniformBlockBinding:ue,texStorage2D:E,texStorage3D:U,texSubImage2D:W,texSubImage3D:me,compressedTexSubImage2D:ie,compressedTexSubImage3D:He,scissor:B,viewport:se,reset:m}}function l2(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ke,l=new WeakMap;let c;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(V,R){return f?new OffscreenCanvas(V,R):qa("canvas")}function v(V,R,fe){let W=1;const me=Dt(V);if((me.width>fe||me.height>fe)&&(W=fe/Math.max(me.width,me.height)),W<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){const ie=Math.floor(W*me.width),He=Math.floor(W*me.height);c===void 0&&(c=p(ie,He));const E=R?p(ie,He):c;return E.width=ie,E.height=He,E.getContext("2d").drawImage(V,0,0,ie,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+ie+"x"+He+")."),E}else return"data"in V&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),V;return V}function x(V){return V.generateMipmaps}function g(V){i.generateMipmap(V)}function S(V){return V.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?i.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(V,R,fe,W,me=!1){if(V!==null){if(i[V]!==void 0)return i[V];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let ie=R;if(R===i.RED&&(fe===i.FLOAT&&(ie=i.R32F),fe===i.HALF_FLOAT&&(ie=i.R16F),fe===i.UNSIGNED_BYTE&&(ie=i.R8)),R===i.RED_INTEGER&&(fe===i.UNSIGNED_BYTE&&(ie=i.R8UI),fe===i.UNSIGNED_SHORT&&(ie=i.R16UI),fe===i.UNSIGNED_INT&&(ie=i.R32UI),fe===i.BYTE&&(ie=i.R8I),fe===i.SHORT&&(ie=i.R16I),fe===i.INT&&(ie=i.R32I)),R===i.RG&&(fe===i.FLOAT&&(ie=i.RG32F),fe===i.HALF_FLOAT&&(ie=i.RG16F),fe===i.UNSIGNED_BYTE&&(ie=i.RG8)),R===i.RG_INTEGER&&(fe===i.UNSIGNED_BYTE&&(ie=i.RG8UI),fe===i.UNSIGNED_SHORT&&(ie=i.RG16UI),fe===i.UNSIGNED_INT&&(ie=i.RG32UI),fe===i.BYTE&&(ie=i.RG8I),fe===i.SHORT&&(ie=i.RG16I),fe===i.INT&&(ie=i.RG32I)),R===i.RGB_INTEGER&&(fe===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),fe===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),fe===i.UNSIGNED_INT&&(ie=i.RGB32UI),fe===i.BYTE&&(ie=i.RGB8I),fe===i.SHORT&&(ie=i.RGB16I),fe===i.INT&&(ie=i.RGB32I)),R===i.RGBA_INTEGER&&(fe===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),fe===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),fe===i.UNSIGNED_INT&&(ie=i.RGBA32UI),fe===i.BYTE&&(ie=i.RGBA8I),fe===i.SHORT&&(ie=i.RGBA16I),fe===i.INT&&(ie=i.RGBA32I)),R===i.RGB&&(fe===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),fe===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),R===i.RGBA){const He=me?Xr:sn.getTransfer(W);fe===i.FLOAT&&(ie=i.RGBA32F),fe===i.HALF_FLOAT&&(ie=i.RGBA16F),fe===i.UNSIGNED_BYTE&&(ie=He===un?i.SRGB8_ALPHA8:i.RGBA8),fe===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),fe===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function y(V,R){let fe;return V?R===null||R===hs||R===Is?fe=i.DEPTH24_STENCIL8:R===fi?fe=i.DEPTH32F_STENCIL8:R===hr&&(fe=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===hs||R===Is?fe=i.DEPTH_COMPONENT24:R===fi?fe=i.DEPTH_COMPONENT32F:R===hr&&(fe=i.DEPTH_COMPONENT16),fe}function z(V,R){return x(V)===!0||V.isFramebufferTexture&&V.minFilter!==Vn&&V.minFilter!==si?Math.log2(Math.max(R.width,R.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?R.mipmaps.length:1}function I(V){const R=V.target;R.removeEventListener("dispose",I),L(R),R.isVideoTexture&&l.delete(R)}function j(V){const R=V.target;R.removeEventListener("dispose",j),A(R)}function L(V){const R=n.get(V);if(R.__webglInit===void 0)return;const fe=V.source,W=d.get(fe);if(W){const me=W[R.__cacheKey];me.usedTimes--,me.usedTimes===0&&w(V),Object.keys(W).length===0&&d.delete(fe)}n.remove(V)}function w(V){const R=n.get(V);i.deleteTexture(R.__webglTexture);const fe=V.source,W=d.get(fe);delete W[R.__cacheKey],o.memory.textures--}function A(V){const R=n.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),n.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(R.__webglFramebuffer[W]))for(let me=0;me<R.__webglFramebuffer[W].length;me++)i.deleteFramebuffer(R.__webglFramebuffer[W][me]);else i.deleteFramebuffer(R.__webglFramebuffer[W]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[W])}else{if(Array.isArray(R.__webglFramebuffer))for(let W=0;W<R.__webglFramebuffer.length;W++)i.deleteFramebuffer(R.__webglFramebuffer[W]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let W=0;W<R.__webglColorRenderbuffer.length;W++)R.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[W]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const fe=V.textures;for(let W=0,me=fe.length;W<me;W++){const ie=n.get(fe[W]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(fe[W])}n.remove(V)}let Y=0;function ee(){Y=0}function re(){const V=Y;return V>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+V+" texture units while this GPU supports only "+s.maxTextures),Y+=1,V}function he(V){const R=[];return R.push(V.wrapS),R.push(V.wrapT),R.push(V.wrapR||0),R.push(V.magFilter),R.push(V.minFilter),R.push(V.anisotropy),R.push(V.internalFormat),R.push(V.format),R.push(V.type),R.push(V.generateMipmaps),R.push(V.premultiplyAlpha),R.push(V.flipY),R.push(V.unpackAlignment),R.push(V.colorSpace),R.join()}function ae(V,R){const fe=n.get(V);if(V.isVideoTexture&&tt(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&fe.__version!==V.version){const W=V.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(fe,V,R);return}}else V.isExternalTexture&&(fe.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture,i.TEXTURE0+R)}function _e(V,R){const fe=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&fe.__version!==V.version){le(fe,V,R);return}t.bindTexture(i.TEXTURE_2D_ARRAY,fe.__webglTexture,i.TEXTURE0+R)}function Ve(V,R){const fe=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&fe.__version!==V.version){le(fe,V,R);return}t.bindTexture(i.TEXTURE_3D,fe.__webglTexture,i.TEXTURE0+R)}function pe(V,R){const fe=n.get(V);if(V.version>0&&fe.__version!==V.version){ce(fe,V,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture,i.TEXTURE0+R)}const Re={[kn]:i.REPEAT,[us]:i.CLAMP_TO_EDGE,[ga]:i.MIRRORED_REPEAT},Ne={[Vn]:i.NEAREST,[nf]:i.NEAREST_MIPMAP_NEAREST,[Ur]:i.NEAREST_MIPMAP_LINEAR,[si]:i.LINEAR,[Qo]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},Qe={[af]:i.NEVER,[df]:i.ALWAYS,[lf]:i.LESS,[qc]:i.LEQUAL,[cf]:i.EQUAL,[ff]:i.GEQUAL,[uf]:i.GREATER,[hf]:i.NOTEQUAL};function Le(V,R){if(R.type===fi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===si||R.magFilter===Qo||R.magFilter===Ur||R.magFilter===ji||R.minFilter===si||R.minFilter===Qo||R.minFilter===Ur||R.minFilter===ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(V,i.TEXTURE_WRAP_S,Re[R.wrapS]),i.texParameteri(V,i.TEXTURE_WRAP_T,Re[R.wrapT]),(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)&&i.texParameteri(V,i.TEXTURE_WRAP_R,Re[R.wrapR]),i.texParameteri(V,i.TEXTURE_MAG_FILTER,Ne[R.magFilter]),i.texParameteri(V,i.TEXTURE_MIN_FILTER,Ne[R.minFilter]),R.compareFunction&&(i.texParameteri(V,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(V,i.TEXTURE_COMPARE_FUNC,Qe[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Vn||R.minFilter!==Ur&&R.minFilter!==ji||R.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const fe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(V,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function je(V,R){let fe=!1;V.__webglInit===void 0&&(V.__webglInit=!0,R.addEventListener("dispose",I));const W=R.source;let me=d.get(W);me===void 0&&(me={},d.set(W,me));const ie=he(R);if(ie!==V.__cacheKey){me[ie]===void 0&&(me[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,fe=!0),me[ie].usedTimes++;const He=me[V.__cacheKey];He!==void 0&&(me[V.__cacheKey].usedTimes--,He.usedTimes===0&&w(R)),V.__cacheKey=ie,V.__webglTexture=me[ie].texture}return fe}function ht(V,R,fe){return Math.floor(Math.floor(V/fe)/R)}function Ie(V,R,fe,W){const ie=V.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,fe,W,R.data);else{ie.sort((C,B)=>C.start-B.start);let He=0;for(let C=1;C<ie.length;C++){const B=ie[He],se=ie[C],$=B.start+B.count,ue=ht(se.start,R.width,4),m=ht(B.start,R.width,4);se.start<=$+1&&ue===m&&ht(se.start+se.count-1,R.width,4)===ue?B.count=Math.max(B.count,se.start+se.count-B.start):(++He,ie[He]=se)}ie.length=He+1;const E=i.getParameter(i.UNPACK_ROW_LENGTH),U=i.getParameter(i.UNPACK_SKIP_PIXELS),G=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let C=0,B=ie.length;C<B;C++){const se=ie[C],$=Math.floor(se.start/4),ue=Math.ceil(se.count/4),m=$%R.width,_=Math.floor($/R.width),T=ue,D=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,m),i.pixelStorei(i.UNPACK_SKIP_ROWS,_),t.texSubImage2D(i.TEXTURE_2D,0,m,_,T,D,fe,W,R.data)}V.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,E),i.pixelStorei(i.UNPACK_SKIP_PIXELS,U),i.pixelStorei(i.UNPACK_SKIP_ROWS,G)}}function le(V,R,fe){let W=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(W=i.TEXTURE_3D);const me=je(V,R),ie=R.source;t.bindTexture(W,V.__webglTexture,i.TEXTURE0+fe);const He=n.get(ie);if(ie.version!==He.__version||me===!0){t.activeTexture(i.TEXTURE0+fe);const E=sn.getPrimaries(sn.workingColorSpace),U=R.colorSpace===qi?null:sn.getPrimaries(R.colorSpace),G=R.colorSpace===qi||E===U?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let C=v(R.image,!1,s.maxTextureSize);C=wt(R,C);const B=r.convert(R.format,R.colorSpace),se=r.convert(R.type);let $=b(R.internalFormat,B,se,R.colorSpace,R.isVideoTexture);Le(W,R);let ue;const m=R.mipmaps,_=R.isVideoTexture!==!0,T=He.__version===void 0||me===!0,D=ie.dataReady,H=z(R,C);if(R.isDepthTexture)$=y(R.format===Ls,R.type),T&&(_?t.texStorage2D(i.TEXTURE_2D,1,$,C.width,C.height):t.texImage2D(i.TEXTURE_2D,0,$,C.width,C.height,0,B,se,null));else if(R.isDataTexture)if(m.length>0){_&&T&&t.texStorage2D(i.TEXTURE_2D,H,$,m[0].width,m[0].height);for(let N=0,X=m.length;N<X;N++)ue=m[N],_?D&&t.texSubImage2D(i.TEXTURE_2D,N,0,0,ue.width,ue.height,B,se,ue.data):t.texImage2D(i.TEXTURE_2D,N,$,ue.width,ue.height,0,B,se,ue.data);R.generateMipmaps=!1}else _?(T&&t.texStorage2D(i.TEXTURE_2D,H,$,C.width,C.height),D&&Ie(R,C,B,se)):t.texImage2D(i.TEXTURE_2D,0,$,C.width,C.height,0,B,se,C.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){_&&T&&t.texStorage3D(i.TEXTURE_2D_ARRAY,H,$,m[0].width,m[0].height,C.depth);for(let N=0,X=m.length;N<X;N++)if(ue=m[N],R.format!==jn)if(B!==null)if(_){if(D)if(R.layerUpdates.size>0){const O=sh(ue.width,ue.height,R.format,R.type);for(const ne of R.layerUpdates){const ge=ue.data.subarray(ne*O/ue.data.BYTES_PER_ELEMENT,(ne+1)*O/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,N,0,0,ne,ue.width,ue.height,1,B,ge)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,N,0,0,0,ue.width,ue.height,C.depth,B,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,N,$,ue.width,ue.height,C.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,N,0,0,0,ue.width,ue.height,C.depth,B,se,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,N,$,ue.width,ue.height,C.depth,0,B,se,ue.data)}else{_&&T&&t.texStorage2D(i.TEXTURE_2D,H,$,m[0].width,m[0].height);for(let N=0,X=m.length;N<X;N++)ue=m[N],R.format!==jn?B!==null?_?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,N,0,0,ue.width,ue.height,B,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,N,$,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_?D&&t.texSubImage2D(i.TEXTURE_2D,N,0,0,ue.width,ue.height,B,se,ue.data):t.texImage2D(i.TEXTURE_2D,N,$,ue.width,ue.height,0,B,se,ue.data)}else if(R.isDataArrayTexture)if(_){if(T&&t.texStorage3D(i.TEXTURE_2D_ARRAY,H,$,C.width,C.height,C.depth),D)if(R.layerUpdates.size>0){const N=sh(C.width,C.height,R.format,R.type);for(const X of R.layerUpdates){const O=C.data.subarray(X*N/C.data.BYTES_PER_ELEMENT,(X+1)*N/C.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,X,C.width,C.height,1,B,se,O)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,C.width,C.height,C.depth,B,se,C.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$,C.width,C.height,C.depth,0,B,se,C.data);else if(R.isData3DTexture)_?(T&&t.texStorage3D(i.TEXTURE_3D,H,$,C.width,C.height,C.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,C.width,C.height,C.depth,B,se,C.data)):t.texImage3D(i.TEXTURE_3D,0,$,C.width,C.height,C.depth,0,B,se,C.data);else if(R.isFramebufferTexture){if(T)if(_)t.texStorage2D(i.TEXTURE_2D,H,$,C.width,C.height);else{let N=C.width,X=C.height;for(let O=0;O<H;O++)t.texImage2D(i.TEXTURE_2D,O,$,N,X,0,B,se,null),N>>=1,X>>=1}}else if(m.length>0){if(_&&T){const N=Dt(m[0]);t.texStorage2D(i.TEXTURE_2D,H,$,N.width,N.height)}for(let N=0,X=m.length;N<X;N++)ue=m[N],_?D&&t.texSubImage2D(i.TEXTURE_2D,N,0,0,B,se,ue):t.texImage2D(i.TEXTURE_2D,N,$,B,se,ue);R.generateMipmaps=!1}else if(_){if(T){const N=Dt(C);t.texStorage2D(i.TEXTURE_2D,H,$,N.width,N.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,B,se,C)}else t.texImage2D(i.TEXTURE_2D,0,$,B,se,C);x(R)&&g(W),He.__version=ie.version,R.onUpdate&&R.onUpdate(R)}V.__version=R.version}function ce(V,R,fe){if(R.image.length!==6)return;const W=je(V,R),me=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+fe);const ie=n.get(me);if(me.version!==ie.__version||W===!0){t.activeTexture(i.TEXTURE0+fe);const He=sn.getPrimaries(sn.workingColorSpace),E=R.colorSpace===qi?null:sn.getPrimaries(R.colorSpace),U=R.colorSpace===qi||He===E?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,U);const G=R.isCompressedTexture||R.image[0].isCompressedTexture,C=R.image[0]&&R.image[0].isDataTexture,B=[];for(let X=0;X<6;X++)!G&&!C?B[X]=v(R.image[X],!0,s.maxCubemapSize):B[X]=C?R.image[X].image:R.image[X],B[X]=wt(R,B[X]);const se=B[0],$=r.convert(R.format,R.colorSpace),ue=r.convert(R.type),m=b(R.internalFormat,$,ue,R.colorSpace),_=R.isVideoTexture!==!0,T=ie.__version===void 0||W===!0,D=me.dataReady;let H=z(R,se);Le(i.TEXTURE_CUBE_MAP,R);let N;if(G){_&&T&&t.texStorage2D(i.TEXTURE_CUBE_MAP,H,m,se.width,se.height);for(let X=0;X<6;X++){N=B[X].mipmaps;for(let O=0;O<N.length;O++){const ne=N[O];R.format!==jn?$!==null?_?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,O,0,0,ne.width,ne.height,$,ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,O,m,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,O,0,0,ne.width,ne.height,$,ue,ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,O,m,ne.width,ne.height,0,$,ue,ne.data)}}}else{if(N=R.mipmaps,_&&T){N.length>0&&H++;const X=Dt(B[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,H,m,X.width,X.height)}for(let X=0;X<6;X++)if(C){_?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,B[X].width,B[X].height,$,ue,B[X].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,m,B[X].width,B[X].height,0,$,ue,B[X].data);for(let O=0;O<N.length;O++){const ge=N[O].image[X].image;_?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,O+1,0,0,ge.width,ge.height,$,ue,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,O+1,m,ge.width,ge.height,0,$,ue,ge.data)}}else{_?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,$,ue,B[X]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,m,$,ue,B[X]);for(let O=0;O<N.length;O++){const ne=N[O];_?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,O+1,0,0,$,ue,ne.image[X]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,O+1,m,$,ue,ne.image[X])}}}x(R)&&g(i.TEXTURE_CUBE_MAP),ie.__version=me.version,R.onUpdate&&R.onUpdate(R)}V.__version=R.version}function Ue(V,R,fe,W,me,ie){const He=r.convert(fe.format,fe.colorSpace),E=r.convert(fe.type),U=b(fe.internalFormat,He,E,fe.colorSpace),G=n.get(R),C=n.get(fe);if(C.__renderTarget=R,!G.__hasExternalTextures){const B=Math.max(1,R.width>>ie),se=Math.max(1,R.height>>ie);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,ie,U,B,se,R.depth,0,He,E,null):t.texImage2D(me,ie,U,B,se,0,He,E,null)}t.bindFramebuffer(i.FRAMEBUFFER,V),We(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,me,C.__webglTexture,0,Oe(R)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,me,C.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(V,R,fe){if(i.bindRenderbuffer(i.RENDERBUFFER,V),R.depthBuffer){const W=R.depthTexture,me=W&&W.isDepthTexture?W.type:null,ie=y(R.stencilBuffer,me),He=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,E=Oe(R);We(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,E,ie,R.width,R.height):fe?i.renderbufferStorageMultisample(i.RENDERBUFFER,E,ie,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ie,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,He,i.RENDERBUFFER,V)}else{const W=R.textures;for(let me=0;me<W.length;me++){const ie=W[me],He=r.convert(ie.format,ie.colorSpace),E=r.convert(ie.type),U=b(ie.internalFormat,He,E,ie.colorSpace),G=Oe(R);fe&&We(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,G,U,R.width,R.height):We(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,G,U,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,U,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(V,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,V),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=n.get(R.depthTexture);W.__renderTarget=R,(!W.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),ae(R.depthTexture,0);const me=W.__webglTexture,ie=Oe(R);if(R.depthTexture.format===fr)We(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(R.depthTexture.format===Ls)We(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function dt(V){const R=n.get(V),fe=V.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==V.depthTexture){const W=V.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),W){const me=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,W.removeEventListener("dispose",me)};W.addEventListener("dispose",me),R.__depthDisposeCallback=me}R.__boundDepthTexture=W}if(V.depthTexture&&!R.__autoAllocateDepthBuffer){if(fe)throw new Error("target.depthTexture not supported in Cube render targets");const W=V.texture.mipmaps;W&&W.length>0?Ce(R.__webglFramebuffer[0],V):Ce(R.__webglFramebuffer,V)}else if(fe){R.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[W]),R.__webglDepthbuffer[W]===void 0)R.__webglDepthbuffer[W]=i.createRenderbuffer(),ye(R.__webglDepthbuffer[W],V,!1);else{const me=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=R.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,ie)}}else{const W=V.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),ye(R.__webglDepthbuffer,V,!1);else{const me=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,ie)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(V,R,fe){const W=n.get(V);R!==void 0&&Ue(W.__webglFramebuffer,V,V.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),fe!==void 0&&dt(V)}function Z(V){const R=V.texture,fe=n.get(V),W=n.get(R);V.addEventListener("dispose",j);const me=V.textures,ie=V.isWebGLCubeRenderTarget===!0,He=me.length>1;if(He||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=R.version,o.memory.textures++),ie){fe.__webglFramebuffer=[];for(let E=0;E<6;E++)if(R.mipmaps&&R.mipmaps.length>0){fe.__webglFramebuffer[E]=[];for(let U=0;U<R.mipmaps.length;U++)fe.__webglFramebuffer[E][U]=i.createFramebuffer()}else fe.__webglFramebuffer[E]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){fe.__webglFramebuffer=[];for(let E=0;E<R.mipmaps.length;E++)fe.__webglFramebuffer[E]=i.createFramebuffer()}else fe.__webglFramebuffer=i.createFramebuffer();if(He)for(let E=0,U=me.length;E<U;E++){const G=n.get(me[E]);G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture(),o.memory.textures++)}if(V.samples>0&&We(V)===!1){fe.__webglMultisampledFramebuffer=i.createFramebuffer(),fe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer);for(let E=0;E<me.length;E++){const U=me[E];fe.__webglColorRenderbuffer[E]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,fe.__webglColorRenderbuffer[E]);const G=r.convert(U.format,U.colorSpace),C=r.convert(U.type),B=b(U.internalFormat,G,C,U.colorSpace,V.isXRRenderTarget===!0),se=Oe(V);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,B,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.RENDERBUFFER,fe.__webglColorRenderbuffer[E])}i.bindRenderbuffer(i.RENDERBUFFER,null),V.depthBuffer&&(fe.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(fe.__webglDepthRenderbuffer,V,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Le(i.TEXTURE_CUBE_MAP,R);for(let E=0;E<6;E++)if(R.mipmaps&&R.mipmaps.length>0)for(let U=0;U<R.mipmaps.length;U++)Ue(fe.__webglFramebuffer[E][U],V,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+E,U);else Ue(fe.__webglFramebuffer[E],V,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+E,0);x(R)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let E=0,U=me.length;E<U;E++){const G=me[E],C=n.get(G);let B=i.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(B=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,C.__webglTexture),Le(B,G),Ue(fe.__webglFramebuffer,V,G,i.COLOR_ATTACHMENT0+E,B,0),x(G)&&g(B)}t.unbindTexture()}else{let E=i.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(E=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(E,W.__webglTexture),Le(E,R),R.mipmaps&&R.mipmaps.length>0)for(let U=0;U<R.mipmaps.length;U++)Ue(fe.__webglFramebuffer[U],V,R,i.COLOR_ATTACHMENT0,E,U);else Ue(fe.__webglFramebuffer,V,R,i.COLOR_ATTACHMENT0,E,0);x(R)&&g(E),t.unbindTexture()}V.depthBuffer&&dt(V)}function Fe(V){const R=V.textures;for(let fe=0,W=R.length;fe<W;fe++){const me=R[fe];if(x(me)){const ie=S(V),He=n.get(me).__webglTexture;t.bindTexture(ie,He),g(ie),t.unbindTexture()}}}const be=[],Te=[];function Pe(V){if(V.samples>0){if(We(V)===!1){const R=V.textures,fe=V.width,W=V.height;let me=i.COLOR_BUFFER_BIT;const ie=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,He=n.get(V),E=R.length>1;if(E)for(let G=0;G<R.length;G++)t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer);const U=V.texture.mipmaps;U&&U.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let G=0;G<R.length;G++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),E){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,He.__webglColorRenderbuffer[G]);const C=n.get(R[G]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,fe,W,0,0,fe,W,me,i.NEAREST),h===!0&&(be.length=0,Te.length=0,be.push(i.COLOR_ATTACHMENT0+G),V.depthBuffer&&V.resolveDepthBuffer===!1&&(be.push(ie),Te.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),E)for(let G=0;G<R.length;G++){t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,He.__webglColorRenderbuffer[G]);const C=n.get(R[G]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.resolveDepthBuffer===!1&&h){const R=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Oe(V){return Math.min(s.maxSamples,V.samples)}function We(V){const R=n.get(V);return V.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function tt(V){const R=o.render.frame;l.get(V)!==R&&(l.set(V,R),V.update())}function wt(V,R){const fe=V.colorSpace,W=V.format,me=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||fe!==fs&&fe!==qi&&(sn.getTransfer(fe)===un?(W!==jn||me!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",fe)),R}function Dt(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(u.width=V.naturalWidth||V.width,u.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(u.width=V.displayWidth,u.height=V.displayHeight):(u.width=V.width,u.height=V.height),u}this.allocateTextureUnit=re,this.resetTextureUnits=ee,this.setTexture2D=ae,this.setTexture2DArray=_e,this.setTexture3D=Ve,this.setTextureCube=pe,this.rebindTextures=Nt,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=We}function $f(i,e){function t(n,s=qi){let r;const o=sn.getTransfer(s);if(n===di)return i.UNSIGNED_BYTE;if(n===rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bc)return i.BYTE;if(n===kc)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===hs)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===ri)return i.HALF_FLOAT;if(n===Hc)return i.ALPHA;if(n===Wc)return i.RGB;if(n===jn)return i.RGBA;if(n===fr)return i.DEPTH_COMPONENT;if(n===Ls)return i.DEPTH_STENCIL;if(n===al)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===Xc)return i.RG;if(n===cl)return i.RG_INTEGER;if(n===ul)return i.RGBA_INTEGER;if(n===Fr||n===Or||n===Br||n===kr)if(o===un)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xa||n===va||n===_a||n===Ma)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sa||n===ya||n===Ea)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sa||n===ya)return o===un?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ea)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ba||n===Ta||n===wa||n===Aa||n===Ra||n===Ca||n===Pa||n===Da||n===Ia||n===La||n===Ua||n===za||n===Na||n===Fa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ba)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ta)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wa)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Aa)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ra)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ca)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pa)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Da)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ia)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ua)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===za)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Na)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fa)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oa||n===Ba||n===ka)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Oa)return o===un?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ba)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Va||n===Ga||n===Ha||n===Wa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Va)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const c2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u2=`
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

}`;class h2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new tu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new _n({vertexShader:c2,fragmentShader:u2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class f2 extends ds{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",h=1,u=null,l=null,c=null,d=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",x=new h2,g={},S=t.getContextAttributes();let b=null,y=null;const z=[],I=[],j=new Ke;let L=null;const w=new ii;w.viewport=new pn;const A=new ii;A.viewport=new pn;const Y=[w,A],ee=new Wf;let re=null,he=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let ce=z[le];return ce===void 0&&(ce=new ea,z[le]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(le){let ce=z[le];return ce===void 0&&(ce=new ea,z[le]=ce),ce.getGripSpace()},this.getHand=function(le){let ce=z[le];return ce===void 0&&(ce=new ea,z[le]=ce),ce.getHandSpace()};function ae(le){const ce=I.indexOf(le.inputSource);if(ce===-1)return;const Ue=z[ce];Ue!==void 0&&(Ue.update(le.inputSource,le.frame,u||o),Ue.dispatchEvent({type:le.type,data:le.inputSource}))}function _e(){s.removeEventListener("select",ae),s.removeEventListener("selectstart",ae),s.removeEventListener("selectend",ae),s.removeEventListener("squeeze",ae),s.removeEventListener("squeezestart",ae),s.removeEventListener("squeezeend",ae),s.removeEventListener("end",_e),s.removeEventListener("inputsourceschange",Ve);for(let le=0;le<z.length;le++){const ce=I[le];ce!==null&&(I[le]=null,z[le].disconnect(ce))}re=null,he=null,x.reset();for(const le in g)delete g[le];e.setRenderTarget(b),f=null,d=null,c=null,s=null,y=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(j.width,j.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){a=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(le){u=le},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return c===null&&v&&(c=new XRWebGLBinding(s,t)),c},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(le){if(s=le,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",ae),s.addEventListener("selectstart",ae),s.addEventListener("selectend",ae),s.addEventListener("squeeze",ae),s.addEventListener("squeezestart",ae),s.addEventListener("squeezeend",ae),s.addEventListener("end",_e),s.addEventListener("inputsourceschange",Ve),S.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(j),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,ye=null,Ce=null;S.depth&&(Ce=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=S.stencil?Ls:fr,ye=S.stencil?Is:hs);const dt={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};c=this.getBinding(),d=c.createProjectionLayer(dt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Xn(d.textureWidth,d.textureHeight,{format:jn,type:di,depthTexture:new ml(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Ue={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Xn(f.framebufferWidth,f.framebufferHeight,{format:jn,type:di,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),u=null,o=await s.requestReferenceSpace(a),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Ve(le){for(let ce=0;ce<le.removed.length;ce++){const Ue=le.removed[ce],ye=I.indexOf(Ue);ye>=0&&(I[ye]=null,z[ye].disconnect(Ue))}for(let ce=0;ce<le.added.length;ce++){const Ue=le.added[ce];let ye=I.indexOf(Ue);if(ye===-1){for(let dt=0;dt<z.length;dt++)if(dt>=I.length){I.push(Ue),ye=dt;break}else if(I[dt]===null){I[dt]=Ue,ye=dt;break}if(ye===-1)break}const Ce=z[ye];Ce&&Ce.connect(Ue)}}const pe=new J,Re=new J;function Ne(le,ce,Ue){pe.setFromMatrixPosition(ce.matrixWorld),Re.setFromMatrixPosition(Ue.matrixWorld);const ye=pe.distanceTo(Re),Ce=ce.projectionMatrix.elements,dt=Ue.projectionMatrix.elements,Nt=Ce[14]/(Ce[10]-1),Z=Ce[14]/(Ce[10]+1),Fe=(Ce[9]+1)/Ce[5],be=(Ce[9]-1)/Ce[5],Te=(Ce[8]-1)/Ce[0],Pe=(dt[8]+1)/dt[0],Oe=Nt*Te,We=Nt*Pe,tt=ye/(-Te+Pe),wt=tt*-Te;if(ce.matrixWorld.decompose(le.position,le.quaternion,le.scale),le.translateX(wt),le.translateZ(tt),le.matrixWorld.compose(le.position,le.quaternion,le.scale),le.matrixWorldInverse.copy(le.matrixWorld).invert(),Ce[10]===-1)le.projectionMatrix.copy(ce.projectionMatrix),le.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const Dt=Nt+tt,V=Z+tt,R=Oe-wt,fe=We+(ye-wt),W=Fe*Z/V*Dt,me=be*Z/V*Dt;le.projectionMatrix.makePerspective(R,fe,W,me,Dt,V),le.projectionMatrixInverse.copy(le.projectionMatrix).invert()}}function Qe(le,ce){ce===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(ce.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(s===null)return;let ce=le.near,Ue=le.far;x.texture!==null&&(x.depthNear>0&&(ce=x.depthNear),x.depthFar>0&&(Ue=x.depthFar)),ee.near=A.near=w.near=ce,ee.far=A.far=w.far=Ue,(re!==ee.near||he!==ee.far)&&(s.updateRenderState({depthNear:ee.near,depthFar:ee.far}),re=ee.near,he=ee.far),ee.layers.mask=le.layers.mask|6,w.layers.mask=ee.layers.mask&3,A.layers.mask=ee.layers.mask&5;const ye=le.parent,Ce=ee.cameras;Qe(ee,ye);for(let dt=0;dt<Ce.length;dt++)Qe(Ce[dt],ye);Ce.length===2?Ne(ee,w,A):ee.projectionMatrix.copy(w.projectionMatrix),Le(le,ee,ye)};function Le(le,ce,Ue){Ue===null?le.matrix.copy(ce.matrixWorld):(le.matrix.copy(Ue.matrixWorld),le.matrix.invert(),le.matrix.multiply(ce.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(ce.projectionMatrix),le.projectionMatrixInverse.copy(ce.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=jr*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return ee},this.getFoveation=function(){if(!(d===null&&f===null))return h},this.setFoveation=function(le){h=le,d!==null&&(d.fixedFoveation=le),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=le)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(ee)},this.getCameraTexture=function(le){return g[le]};let je=null;function ht(le,ce){if(l=ce.getViewerPose(u||o),p=ce,l!==null){const Ue=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ye=!1;Ue.length!==ee.cameras.length&&(ee.cameras.length=0,ye=!0);for(let Z=0;Z<Ue.length;Z++){const Fe=Ue[Z];let be=null;if(f!==null)be=f.getViewport(Fe);else{const Pe=c.getViewSubImage(d,Fe);be=Pe.viewport,Z===0&&(e.setRenderTargetTextures(y,Pe.colorTexture,Pe.depthStencilTexture),e.setRenderTarget(y))}let Te=Y[Z];Te===void 0&&(Te=new ii,Te.layers.enable(Z),Te.viewport=new pn,Y[Z]=Te),Te.matrix.fromArray(Fe.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(Fe.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(be.x,be.y,be.width,be.height),Z===0&&(ee.matrix.copy(Te.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale)),ye===!0&&ee.cameras.push(Te)}const Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){c=n.getBinding();const Z=c.getDepthInformation(Ue[0]);Z&&Z.isValid&&Z.texture&&x.init(Z,s.renderState)}if(Ce&&Ce.includes("camera-access")&&v){e.state.unbindTexture(),c=n.getBinding();for(let Z=0;Z<Ue.length;Z++){const Fe=Ue[Z].camera;if(Fe){let be=g[Fe];be||(be=new tu,g[Fe]=be);const Te=c.getCameraImage(Fe);be.sourceTexture=Te}}}}for(let Ue=0;Ue<z.length;Ue++){const ye=I[Ue],Ce=z[Ue];ye!==null&&Ce!==void 0&&Ce.update(ye,ce,u||o)}je&&je(le,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),p=null}const Ie=new qf;Ie.setAnimationLoop(ht),this.setAnimationLoop=function(le){je=le},this.dispose=function(){}}}const Ss=new pi,d2=new nn;function p2(i,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,Sf(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,S,b,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(x,g):g.isMeshToonMaterial?(r(x,g),c(x,g)):g.isMeshPhongMaterial?(r(x,g),l(x,g)):g.isMeshStandardMaterial?(r(x,g),d(x,g),g.isMeshPhysicalMaterial&&f(x,g,y)):g.isMeshMatcapMaterial?(r(x,g),p(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),v(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(o(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?h(x,g,S,b):g.isSpriteMaterial?u(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Un&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Un&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);const S=e.get(g),b=S.envMap,y=S.envMapRotation;b&&(x.envMap.value=b,Ss.copy(y),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),x.envMapRotation.value.setFromMatrix4(d2.makeRotationFromEuler(Ss)),x.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function o(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function h(x,g,S,b){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*S,x.scale.value=b*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function u(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function l(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function c(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function d(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function f(x,g,S){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Un&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,g){g.matcap&&(x.matcap.value=g.matcap)}function v(x,g){const S=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function m2(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(S,b){const y=b.program;n.uniformBlockBinding(S,y)}function u(S,b){let y=s[S.id];y===void 0&&(p(S),y=l(S),s[S.id]=y,S.addEventListener("dispose",x));const z=b.program;n.updateUBOMapping(S,z);const I=e.render.frame;r[S.id]!==I&&(d(S),r[S.id]=I)}function l(S){const b=c();S.__bindingPointIndex=b;const y=i.createBuffer(),z=S.__size,I=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,z,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function c(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const b=s[S.id],y=S.uniforms,z=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let I=0,j=y.length;I<j;I++){const L=Array.isArray(y[I])?y[I]:[y[I]];for(let w=0,A=L.length;w<A;w++){const Y=L[w];if(f(Y,I,w,z)===!0){const ee=Y.__offset,re=Array.isArray(Y.value)?Y.value:[Y.value];let he=0;for(let ae=0;ae<re.length;ae++){const _e=re[ae],Ve=v(_e);typeof _e=="number"||typeof _e=="boolean"?(Y.__data[0]=_e,i.bufferSubData(i.UNIFORM_BUFFER,ee+he,Y.__data)):_e.isMatrix3?(Y.__data[0]=_e.elements[0],Y.__data[1]=_e.elements[1],Y.__data[2]=_e.elements[2],Y.__data[3]=0,Y.__data[4]=_e.elements[3],Y.__data[5]=_e.elements[4],Y.__data[6]=_e.elements[5],Y.__data[7]=0,Y.__data[8]=_e.elements[6],Y.__data[9]=_e.elements[7],Y.__data[10]=_e.elements[8],Y.__data[11]=0):(_e.toArray(Y.__data,he),he+=Ve.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,ee,Y.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,b,y,z){const I=S.value,j=b+"_"+y;if(z[j]===void 0)return typeof I=="number"||typeof I=="boolean"?z[j]=I:z[j]=I.clone(),!0;{const L=z[j];if(typeof I=="number"||typeof I=="boolean"){if(L!==I)return z[j]=I,!0}else if(L.equals(I)===!1)return L.copy(I),!0}return!1}function p(S){const b=S.uniforms;let y=0;const z=16;for(let j=0,L=b.length;j<L;j++){const w=Array.isArray(b[j])?b[j]:[b[j]];for(let A=0,Y=w.length;A<Y;A++){const ee=w[A],re=Array.isArray(ee.value)?ee.value:[ee.value];for(let he=0,ae=re.length;he<ae;he++){const _e=re[he],Ve=v(_e),pe=y%z,Re=pe%Ve.boundary,Ne=pe+Re;y+=Re,Ne!==0&&z-Ne<Ve.storage&&(y+=z-Ne),ee.__data=new Float32Array(Ve.storage/Float32Array.BYTES_PER_ELEMENT),ee.__offset=y,y+=Ve.storage}}}const I=y%z;return I>0&&(y+=z-I),S.__size=y,S.__cache={},this}function v(S){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function x(S){const b=S.target;b.removeEventListener("dispose",x);const y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(const S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:h,update:u,dispose:g}}class g2{constructor(e={}){const{canvas:t=gf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const p=new Uint32Array(4),v=new Int32Array(4);let x=null,g=null;const S=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let z=!1;this._outputColorSpace=cn;let I=0,j=0,L=null,w=-1,A=null;const Y=new pn,ee=new pn;let re=null;const he=new It(0);let ae=0,_e=t.width,Ve=t.height,pe=1,Re=null,Ne=null;const Qe=new pn(0,0,_e,Ve),Le=new pn(0,0,_e,Ve);let je=!1;const ht=new pl;let Ie=!1,le=!1;const ce=new nn,Ue=new J,ye=new pn,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dt=!1;function Nt(){return L===null?pe:1}let Z=n;function Fe(M,P){return t.getContext(M,P)}try{const M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",D,!1),t.addEventListener("webglcontextrestored",H,!1),t.addEventListener("webglcontextcreationerror",N,!1),Z===null){const P="webgl2";if(Z=Fe(P,M),Z===null)throw Fe(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let be,Te,Pe,Oe,We,tt,wt,Dt,V,R,fe,W,me,ie,He,E,U,G,C,B,se,$,ue,m;function _(){be=new A1(Z),be.init(),$=new $f(Z,be),Te=new M1(Z,be,e,$),Pe=new a2(Z,be),Te.reversedDepthBuffer&&d&&Pe.buffers.depth.setReversed(!0),Oe=new P1(Z),We=new Yg,tt=new l2(Z,be,Pe,We,Te,$,Oe),wt=new y1(y),Dt=new w1(y),V=new Np(Z),ue=new v1(Z,V),R=new R1(Z,V,Oe,ue),fe=new I1(Z,R,V,Oe),C=new D1(Z,Te,tt),E=new S1(We),W=new jg(y,wt,Dt,be,Te,ue,E),me=new p2(y,We),ie=new Jg,He=new n2(be),G=new x1(y,wt,Dt,Pe,fe,f,h),U=new r2(y,fe,Te),m=new m2(Z,Oe,Te,Pe),B=new _1(Z,be,Oe),se=new C1(Z,be,Oe),Oe.programs=W.programs,y.capabilities=Te,y.extensions=be,y.properties=We,y.renderLists=ie,y.shadowMap=U,y.state=Pe,y.info=Oe}_();const T=new f2(y,Z);this.xr=T,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const M=be.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=be.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(M){M!==void 0&&(pe=M,this.setSize(_e,Ve,!1))},this.getSize=function(M){return M.set(_e,Ve)},this.setSize=function(M,P,q=!0){if(T.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}_e=M,Ve=P,t.width=Math.floor(M*pe),t.height=Math.floor(P*pe),q===!0&&(t.style.width=M+"px",t.style.height=P+"px"),this.setViewport(0,0,M,P)},this.getDrawingBufferSize=function(M){return M.set(_e*pe,Ve*pe).floor()},this.setDrawingBufferSize=function(M,P,q){_e=M,Ve=P,pe=q,t.width=Math.floor(M*q),t.height=Math.floor(P*q),this.setViewport(0,0,M,P)},this.getCurrentViewport=function(M){return M.copy(Y)},this.getViewport=function(M){return M.copy(Qe)},this.setViewport=function(M,P,q,k){M.isVector4?Qe.set(M.x,M.y,M.z,M.w):Qe.set(M,P,q,k),Pe.viewport(Y.copy(Qe).multiplyScalar(pe).round())},this.getScissor=function(M){return M.copy(Le)},this.setScissor=function(M,P,q,k){M.isVector4?Le.set(M.x,M.y,M.z,M.w):Le.set(M,P,q,k),Pe.scissor(ee.copy(Le).multiplyScalar(pe).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(M){Pe.setScissorTest(je=M)},this.setOpaqueSort=function(M){Re=M},this.setTransparentSort=function(M){Ne=M},this.getClearColor=function(M){return M.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(M=!0,P=!0,q=!0){let k=0;if(M){let F=!1;if(L!==null){const oe=L.texture.format;F=oe===ul||oe===cl||oe===ll}if(F){const oe=L.texture.type,Q=oe===di||oe===hs||oe===hr||oe===Is||oe===rl||oe===ol,Ee=G.getClearColor(),ke=G.getClearAlpha(),Ye=Ee.r,ot=Ee.g,qe=Ee.b;Q?(p[0]=Ye,p[1]=ot,p[2]=qe,p[3]=ke,Z.clearBufferuiv(Z.COLOR,0,p)):(v[0]=Ye,v[1]=ot,v[2]=qe,v[3]=ke,Z.clearBufferiv(Z.COLOR,0,v))}else k|=Z.COLOR_BUFFER_BIT}P&&(k|=Z.DEPTH_BUFFER_BIT),q&&(k|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",D,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",N,!1),G.dispose(),ie.dispose(),He.dispose(),We.dispose(),wt.dispose(),Dt.dispose(),fe.dispose(),ue.dispose(),m.dispose(),W.dispose(),T.dispose(),T.removeEventListener("sessionstart",rt),T.removeEventListener("sessionend",kt),yt.stop()};function D(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const M=Oe.autoReset,P=U.enabled,q=U.autoUpdate,k=U.needsUpdate,F=U.type;_(),Oe.autoReset=M,U.enabled=P,U.autoUpdate=q,U.needsUpdate=k,U.type=F}function N(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function X(M){const P=M.target;P.removeEventListener("dispose",X),O(P)}function O(M){ne(M),We.remove(M)}function ne(M){const P=We.get(M).programs;P!==void 0&&(P.forEach(function(q){W.releaseProgram(q)}),M.isShaderMaterial&&W.releaseShaderCache(M))}this.renderBufferDirect=function(M,P,q,k,F,oe){P===null&&(P=Ce);const Q=F.isMesh&&F.matrixWorld.determinant()<0,Ee=_t(M,P,q,k,F);Pe.setMaterial(k,Q);let ke=q.index,Ye=1;if(k.wireframe===!0){if(ke=R.getWireframeAttribute(q),ke===void 0)return;Ye=2}const ot=q.drawRange,qe=q.attributes.position;let ut=ot.start*Ye,xt=(ot.start+ot.count)*Ye;oe!==null&&(ut=Math.max(ut,oe.start*Ye),xt=Math.min(xt,(oe.start+oe.count)*Ye)),ke!==null?(ut=Math.max(ut,0),xt=Math.min(xt,ke.count)):qe!=null&&(ut=Math.max(ut,0),xt=Math.min(xt,qe.count));const it=xt-ut;if(it<0||it===1/0)return;ue.setup(F,k,Ee,q,ke);let Pt,At=B;if(ke!==null&&(Pt=V.get(ke),At=se,At.setIndex(Pt)),F.isMesh)k.wireframe===!0?(Pe.setLineWidth(k.wireframeLinewidth*Nt()),At.setMode(Z.LINES)):At.setMode(Z.TRIANGLES);else if(F.isLine){let vt=k.linewidth;vt===void 0&&(vt=1),Pe.setLineWidth(vt*Nt()),F.isLineSegments?At.setMode(Z.LINES):F.isLineLoop?At.setMode(Z.LINE_LOOP):At.setMode(Z.LINE_STRIP)}else F.isPoints?At.setMode(Z.POINTS):F.isSprite&&At.setMode(Z.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))At.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const vt=F._multiDrawStarts,Ct=F._multiDrawCounts,de=F._multiDrawCount,nt=ke?V.get(ke).bytesPerElement:1,St=We.get(k).currentProgram.getUniforms();for(let bt=0;bt<de;bt++)St.setValue(Z,"_gl_DrawID",bt),At.render(vt[bt]/nt,Ct[bt])}else if(F.isInstancedMesh)At.renderInstances(ut,it,F.count);else if(q.isInstancedBufferGeometry){const vt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ct=Math.min(q.instanceCount,vt);At.renderInstances(ut,it,Ct)}else At.render(ut,it)};function ge(M,P,q){M.transparent===!0&&M.side===on&&M.forceSinglePass===!1?(M.side=Un,M.needsUpdate=!0,Xe(M,P,q),M.side=Ni,M.needsUpdate=!0,Xe(M,P,q),M.side=on):Xe(M,P,q)}this.compile=function(M,P,q=null){q===null&&(q=M),g=He.get(q),g.init(P),b.push(g),q.traverseVisible(function(F){F.isLight&&F.layers.test(P.layers)&&(g.pushLight(F),F.castShadow&&g.pushShadow(F))}),M!==q&&M.traverseVisible(function(F){F.isLight&&F.layers.test(P.layers)&&(g.pushLight(F),F.castShadow&&g.pushShadow(F))}),g.setupLights();const k=new Set;return M.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const oe=F.material;if(oe)if(Array.isArray(oe))for(let Q=0;Q<oe.length;Q++){const Ee=oe[Q];ge(Ee,q,F),k.add(Ee)}else ge(oe,q,F),k.add(oe)}),g=b.pop(),k},this.compileAsync=function(M,P,q=null){const k=this.compile(M,P,q);return new Promise(F=>{function oe(){if(k.forEach(function(Q){We.get(Q).currentProgram.isReady()&&k.delete(Q)}),k.size===0){F(M);return}setTimeout(oe,10)}be.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let we=null;function De(M){we&&we(M)}function rt(){yt.stop()}function kt(){yt.start()}const yt=new qf;yt.setAnimationLoop(De),typeof self<"u"&&yt.setContext(self),this.setAnimationLoop=function(M){we=M,T.setAnimationLoop(M),M===null?yt.stop():yt.start()},T.addEventListener("sessionstart",rt),T.addEventListener("sessionend",kt),this.render=function(M,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),T.enabled===!0&&T.isPresenting===!0&&(T.cameraAutoUpdate===!0&&T.updateCamera(P),P=T.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,P,L),g=He.get(M,b.length),g.init(P),b.push(g),ce.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),ht.setFromProjectionMatrix(ce,Ti,P.reversedDepth),le=this.localClippingEnabled,Ie=E.init(this.clippingPlanes,le),x=ie.get(M,S.length),x.init(),S.push(x),T.enabled===!0&&T.isPresenting===!0){const oe=y.xr.getDepthSensingMesh();oe!==null&&ft(oe,P,-1/0,y.sortObjects)}ft(M,P,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(Re,Ne),dt=T.enabled===!1||T.isPresenting===!1||T.hasDepthSensing()===!1,dt&&G.addToRenderList(x,M),this.info.render.frame++,Ie===!0&&E.beginShadows();const q=g.state.shadowsArray;U.render(q,M,P),Ie===!0&&E.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=x.opaque,F=x.transmissive;if(g.setupLights(),P.isArrayCamera){const oe=P.cameras;if(F.length>0)for(let Q=0,Ee=oe.length;Q<Ee;Q++){const ke=oe[Q];Me(k,F,M,ke)}dt&&G.render(M);for(let Q=0,Ee=oe.length;Q<Ee;Q++){const ke=oe[Q];Ht(x,M,ke,ke.viewport)}}else F.length>0&&Me(k,F,M,P),dt&&G.render(M),Ht(x,M,P);L!==null&&j===0&&(tt.updateMultisampleRenderTarget(L),tt.updateRenderTargetMipmap(L)),M.isScene===!0&&M.onAfterRender(y,M,P),ue.resetDefaultState(),w=-1,A=null,b.pop(),b.length>0?(g=b[b.length-1],Ie===!0&&E.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function ft(M,P,q,k){if(M.visible===!1)return;if(M.layers.test(P.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(P);else if(M.isLight)g.pushLight(M),M.castShadow&&g.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||ht.intersectsSprite(M)){k&&ye.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ce);const Q=fe.update(M),Ee=M.material;Ee.visible&&x.push(M,Q,Ee,q,ye.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||ht.intersectsObject(M))){const Q=fe.update(M),Ee=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ye.copy(M.boundingSphere.center)):(Q.boundingSphere===null&&Q.computeBoundingSphere(),ye.copy(Q.boundingSphere.center)),ye.applyMatrix4(M.matrixWorld).applyMatrix4(ce)),Array.isArray(Ee)){const ke=Q.groups;for(let Ye=0,ot=ke.length;Ye<ot;Ye++){const qe=ke[Ye],ut=Ee[qe.materialIndex];ut&&ut.visible&&x.push(M,Q,ut,q,ye.z,qe)}}else Ee.visible&&x.push(M,Q,Ee,q,ye.z,null)}}const oe=M.children;for(let Q=0,Ee=oe.length;Q<Ee;Q++)ft(oe[Q],P,q,k)}function Ht(M,P,q,k){const F=M.opaque,oe=M.transmissive,Q=M.transparent;g.setupLightsView(q),Ie===!0&&E.setGlobalState(y.clippingPlanes,q),k&&Pe.viewport(Y.copy(k)),F.length>0&&st(F,P,q),oe.length>0&&st(oe,P,q),Q.length>0&&st(Q,P,q),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Me(M,P,q,k){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[k.id]===void 0&&(g.state.transmissionRenderTarget[k.id]=new Xn(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?ri:di,minFilter:ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:sn.workingColorSpace}));const oe=g.state.transmissionRenderTarget[k.id],Q=k.viewport||Y;oe.setSize(Q.z*y.transmissionResolutionScale,Q.w*y.transmissionResolutionScale);const Ee=y.getRenderTarget(),ke=y.getActiveCubeFace(),Ye=y.getActiveMipmapLevel();y.setRenderTarget(oe),y.getClearColor(he),ae=y.getClearAlpha(),ae<1&&y.setClearColor(16777215,.5),y.clear(),dt&&G.render(q);const ot=y.toneMapping;y.toneMapping=Zi;const qe=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),g.setupLightsView(k),Ie===!0&&E.setGlobalState(y.clippingPlanes,k),st(M,q,k),tt.updateMultisampleRenderTarget(oe),tt.updateRenderTargetMipmap(oe),be.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let xt=0,it=P.length;xt<it;xt++){const Pt=P[xt],At=Pt.object,vt=Pt.geometry,Ct=Pt.material,de=Pt.group;if(Ct.side===on&&At.layers.test(k.layers)){const nt=Ct.side;Ct.side=Un,Ct.needsUpdate=!0,gt(At,q,k,vt,Ct,de),Ct.side=nt,Ct.needsUpdate=!0,ut=!0}}ut===!0&&(tt.updateMultisampleRenderTarget(oe),tt.updateRenderTargetMipmap(oe))}y.setRenderTarget(Ee,ke,Ye),y.setClearColor(he,ae),qe!==void 0&&(k.viewport=qe),y.toneMapping=ot}function st(M,P,q){const k=P.isScene===!0?P.overrideMaterial:null;for(let F=0,oe=M.length;F<oe;F++){const Q=M[F],Ee=Q.object,ke=Q.geometry,Ye=Q.group;let ot=Q.material;ot.allowOverride===!0&&k!==null&&(ot=k),Ee.layers.test(q.layers)&&gt(Ee,P,q,ke,ot,Ye)}}function gt(M,P,q,k,F,oe){M.onBeforeRender(y,P,q,k,F,oe),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),F.onBeforeRender(y,P,q,k,M,oe),F.transparent===!0&&F.side===on&&F.forceSinglePass===!1?(F.side=Un,F.needsUpdate=!0,y.renderBufferDirect(q,P,k,F,M,oe),F.side=Ni,F.needsUpdate=!0,y.renderBufferDirect(q,P,k,F,M,oe),F.side=on):y.renderBufferDirect(q,P,k,F,M,oe),M.onAfterRender(y,P,q,k,F,oe)}function Xe(M,P,q){P.isScene!==!0&&(P=Ce);const k=We.get(M),F=g.state.lights,oe=g.state.shadowsArray,Q=F.state.version,Ee=W.getParameters(M,F.state,oe,P,q),ke=W.getProgramCacheKey(Ee);let Ye=k.programs;k.environment=M.isMeshStandardMaterial?P.environment:null,k.fog=P.fog,k.envMap=(M.isMeshStandardMaterial?Dt:wt).get(M.envMap||k.environment),k.envMapRotation=k.environment!==null&&M.envMap===null?P.environmentRotation:M.envMapRotation,Ye===void 0&&(M.addEventListener("dispose",X),Ye=new Map,k.programs=Ye);let ot=Ye.get(ke);if(ot!==void 0){if(k.currentProgram===ot&&k.lightsStateVersion===Q)return $e(M,Ee),ot}else Ee.uniforms=W.getUniforms(M),M.onBeforeCompile(Ee,y),ot=W.acquireProgram(Ee,ke),Ye.set(ke,ot),k.uniforms=Ee.uniforms;const qe=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(qe.clippingPlanes=E.uniform),$e(M,Ee),k.needsLights=Se(M),k.lightsStateVersion=Q,k.needsLights&&(qe.ambientLightColor.value=F.state.ambient,qe.lightProbe.value=F.state.probe,qe.directionalLights.value=F.state.directional,qe.directionalLightShadows.value=F.state.directionalShadow,qe.spotLights.value=F.state.spot,qe.spotLightShadows.value=F.state.spotShadow,qe.rectAreaLights.value=F.state.rectArea,qe.ltc_1.value=F.state.rectAreaLTC1,qe.ltc_2.value=F.state.rectAreaLTC2,qe.pointLights.value=F.state.point,qe.pointLightShadows.value=F.state.pointShadow,qe.hemisphereLights.value=F.state.hemi,qe.directionalShadowMap.value=F.state.directionalShadowMap,qe.directionalShadowMatrix.value=F.state.directionalShadowMatrix,qe.spotShadowMap.value=F.state.spotShadowMap,qe.spotLightMatrix.value=F.state.spotLightMatrix,qe.spotLightMap.value=F.state.spotLightMap,qe.pointShadowMap.value=F.state.pointShadowMap,qe.pointShadowMatrix.value=F.state.pointShadowMatrix),k.currentProgram=ot,k.uniformsList=null,ot}function ct(M){if(M.uniformsList===null){const P=M.currentProgram.getUniforms();M.uniformsList=ta.seqWithValue(P.seq,M.uniforms)}return M.uniformsList}function $e(M,P){const q=We.get(M);q.outputColorSpace=P.outputColorSpace,q.batching=P.batching,q.batchingColor=P.batchingColor,q.instancing=P.instancing,q.instancingColor=P.instancingColor,q.instancingMorph=P.instancingMorph,q.skinning=P.skinning,q.morphTargets=P.morphTargets,q.morphNormals=P.morphNormals,q.morphColors=P.morphColors,q.morphTargetsCount=P.morphTargetsCount,q.numClippingPlanes=P.numClippingPlanes,q.numIntersection=P.numClipIntersection,q.vertexAlphas=P.vertexAlphas,q.vertexTangents=P.vertexTangents,q.toneMapping=P.toneMapping}function _t(M,P,q,k,F){P.isScene!==!0&&(P=Ce),tt.resetTextureUnits();const oe=P.fog,Q=k.isMeshStandardMaterial?P.environment:null,Ee=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:fs,ke=(k.isMeshStandardMaterial?Dt:wt).get(k.envMap||Q),Ye=k.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ot=!!q.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),qe=!!q.morphAttributes.position,ut=!!q.morphAttributes.normal,xt=!!q.morphAttributes.color;let it=Zi;k.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(it=y.toneMapping);const Pt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,At=Pt!==void 0?Pt.length:0,vt=We.get(k),Ct=g.state.lights;if(Ie===!0&&(le===!0||M!==A)){const Wt=M===A&&k.id===w;E.setState(k,M,Wt)}let de=!1;k.version===vt.__version?(vt.needsLights&&vt.lightsStateVersion!==Ct.state.version||vt.outputColorSpace!==Ee||F.isBatchedMesh&&vt.batching===!1||!F.isBatchedMesh&&vt.batching===!0||F.isBatchedMesh&&vt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&vt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&vt.instancing===!1||!F.isInstancedMesh&&vt.instancing===!0||F.isSkinnedMesh&&vt.skinning===!1||!F.isSkinnedMesh&&vt.skinning===!0||F.isInstancedMesh&&vt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&vt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&vt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&vt.instancingMorph===!1&&F.morphTexture!==null||vt.envMap!==ke||k.fog===!0&&vt.fog!==oe||vt.numClippingPlanes!==void 0&&(vt.numClippingPlanes!==E.numPlanes||vt.numIntersection!==E.numIntersection)||vt.vertexAlphas!==Ye||vt.vertexTangents!==ot||vt.morphTargets!==qe||vt.morphNormals!==ut||vt.morphColors!==xt||vt.toneMapping!==it||vt.morphTargetsCount!==At)&&(de=!0):(de=!0,vt.__version=k.version);let nt=vt.currentProgram;de===!0&&(nt=Xe(k,P,F));let St=!1,bt=!1,Mt=!1;const Bt=nt.getUniforms(),Ut=vt.uniforms;if(Pe.useProgram(nt.program)&&(St=!0,bt=!0,Mt=!0),k.id!==w&&(w=k.id,bt=!0),St||A!==M){Pe.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Bt.setValue(Z,"projectionMatrix",M.projectionMatrix),Bt.setValue(Z,"viewMatrix",M.matrixWorldInverse);const $t=Bt.map.cameraPosition;$t!==void 0&&$t.setValue(Z,Ue.setFromMatrixPosition(M.matrixWorld)),Te.logarithmicDepthBuffer&&Bt.setValue(Z,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Bt.setValue(Z,"isOrthographic",M.isOrthographicCamera===!0),A!==M&&(A=M,bt=!0,Mt=!0)}if(F.isSkinnedMesh){Bt.setOptional(Z,F,"bindMatrix"),Bt.setOptional(Z,F,"bindMatrixInverse");const Wt=F.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Bt.setValue(Z,"boneTexture",Wt.boneTexture,tt))}F.isBatchedMesh&&(Bt.setOptional(Z,F,"batchingTexture"),Bt.setValue(Z,"batchingTexture",F._matricesTexture,tt),Bt.setOptional(Z,F,"batchingIdTexture"),Bt.setValue(Z,"batchingIdTexture",F._indirectTexture,tt),Bt.setOptional(Z,F,"batchingColorTexture"),F._colorsTexture!==null&&Bt.setValue(Z,"batchingColorTexture",F._colorsTexture,tt));const Jt=q.morphAttributes;if((Jt.position!==void 0||Jt.normal!==void 0||Jt.color!==void 0)&&C.update(F,q,nt),(bt||vt.receiveShadow!==F.receiveShadow)&&(vt.receiveShadow=F.receiveShadow,Bt.setValue(Z,"receiveShadow",F.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Ut.envMap.value=ke,Ut.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&P.environment!==null&&(Ut.envMapIntensity.value=P.environmentIntensity),bt&&(Bt.setValue(Z,"toneMappingExposure",y.toneMappingExposure),vt.needsLights&&et(Ut,Mt),oe&&k.fog===!0&&me.refreshFogUniforms(Ut,oe),me.refreshMaterialUniforms(Ut,k,pe,Ve,g.state.transmissionRenderTarget[M.id]),ta.upload(Z,ct(vt),Ut,tt)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(ta.upload(Z,ct(vt),Ut,tt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Bt.setValue(Z,"center",F.center),Bt.setValue(Z,"modelViewMatrix",F.modelViewMatrix),Bt.setValue(Z,"normalMatrix",F.normalMatrix),Bt.setValue(Z,"modelMatrix",F.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const Wt=k.uniformsGroups;for(let $t=0,Zt=Wt.length;$t<Zt;$t++){const tn=Wt[$t];m.update(tn,nt),m.bind(tn,nt)}}return nt}function et(M,P){M.ambientLightColor.needsUpdate=P,M.lightProbe.needsUpdate=P,M.directionalLights.needsUpdate=P,M.directionalLightShadows.needsUpdate=P,M.pointLights.needsUpdate=P,M.pointLightShadows.needsUpdate=P,M.spotLights.needsUpdate=P,M.spotLightShadows.needsUpdate=P,M.rectAreaLights.needsUpdate=P,M.hemisphereLights.needsUpdate=P}function Se(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(M,P,q){const k=We.get(M);k.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),We.get(M.texture).__webglTexture=P,We.get(M.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:q,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,P){const q=We.get(M);q.__webglFramebuffer=P,q.__useDefaultFramebuffer=P===void 0};const xe=Z.createFramebuffer();this.setRenderTarget=function(M,P=0,q=0){L=M,I=P,j=q;let k=!0,F=null,oe=!1,Q=!1;if(M){const ke=We.get(M);if(ke.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(Z.FRAMEBUFFER,null),k=!1;else if(ke.__webglFramebuffer===void 0)tt.setupRenderTarget(M);else if(ke.__hasExternalTextures)tt.rebindTextures(M,We.get(M.texture).__webglTexture,We.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const qe=M.depthTexture;if(ke.__boundDepthTexture!==qe){if(qe!==null&&We.has(qe)&&(M.width!==qe.image.width||M.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(M)}}const Ye=M.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Q=!0);const ot=We.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ot[P])?F=ot[P][q]:F=ot[P],oe=!0):M.samples>0&&tt.useMultisampledRTT(M)===!1?F=We.get(M).__webglMultisampledFramebuffer:Array.isArray(ot)?F=ot[q]:F=ot,Y.copy(M.viewport),ee.copy(M.scissor),re=M.scissorTest}else Y.copy(Qe).multiplyScalar(pe).floor(),ee.copy(Le).multiplyScalar(pe).floor(),re=je;if(q!==0&&(F=xe),Pe.bindFramebuffer(Z.FRAMEBUFFER,F)&&k&&Pe.drawBuffers(M,F),Pe.viewport(Y),Pe.scissor(ee),Pe.setScissorTest(re),oe){const ke=We.get(M.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+P,ke.__webglTexture,q)}else if(Q){const ke=P;for(let Ye=0;Ye<M.textures.length;Ye++){const ot=We.get(M.textures[Ye]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ye,ot.__webglTexture,q,ke)}}else if(M!==null&&q!==0){const ke=We.get(M.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ke.__webglTexture,q)}w=-1},this.readRenderTargetPixels=function(M,P,q,k,F,oe,Q,Ee=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=We.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Q!==void 0&&(ke=ke[Q]),ke){Pe.bindFramebuffer(Z.FRAMEBUFFER,ke);try{const Ye=M.textures[Ee],ot=Ye.format,qe=Ye.type;if(!Te.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=M.width-k&&q>=0&&q<=M.height-F&&(M.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ee),Z.readPixels(P,q,k,F,$.convert(ot),$.convert(qe),oe))}finally{const Ye=L!==null?We.get(L).__webglFramebuffer:null;Pe.bindFramebuffer(Z.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(M,P,q,k,F,oe,Q,Ee=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=We.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Q!==void 0&&(ke=ke[Q]),ke)if(P>=0&&P<=M.width-k&&q>=0&&q<=M.height-F){Pe.bindFramebuffer(Z.FRAMEBUFFER,ke);const Ye=M.textures[Ee],ot=Ye.format,qe=Ye.type;if(!Te.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,ut),Z.bufferData(Z.PIXEL_PACK_BUFFER,oe.byteLength,Z.STREAM_READ),M.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ee),Z.readPixels(P,q,k,F,$.convert(ot),$.convert(qe),0);const xt=L!==null?We.get(L).__webglFramebuffer:null;Pe.bindFramebuffer(Z.FRAMEBUFFER,xt);const it=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Ad(Z,it,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,ut),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,oe),Z.deleteBuffer(ut),Z.deleteSync(it),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,P=null,q=0){const k=Math.pow(2,-q),F=Math.floor(M.image.width*k),oe=Math.floor(M.image.height*k),Q=P!==null?P.x:0,Ee=P!==null?P.y:0;tt.setTexture2D(M,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,q,0,0,Q,Ee,F,oe),Pe.unbindTexture()};const ze=Z.createFramebuffer(),K=Z.createFramebuffer();this.copyTextureToTexture=function(M,P,q=null,k=null,F=0,oe=null){oe===null&&(F!==0?(Yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=F,F=0):oe=0);let Q,Ee,ke,Ye,ot,qe,ut,xt,it;const Pt=M.isCompressedTexture?M.mipmaps[oe]:M.image;if(q!==null)Q=q.max.x-q.min.x,Ee=q.max.y-q.min.y,ke=q.isBox3?q.max.z-q.min.z:1,Ye=q.min.x,ot=q.min.y,qe=q.isBox3?q.min.z:0;else{const Jt=Math.pow(2,-F);Q=Math.floor(Pt.width*Jt),Ee=Math.floor(Pt.height*Jt),M.isDataArrayTexture?ke=Pt.depth:M.isData3DTexture?ke=Math.floor(Pt.depth*Jt):ke=1,Ye=0,ot=0,qe=0}k!==null?(ut=k.x,xt=k.y,it=k.z):(ut=0,xt=0,it=0);const At=$.convert(P.format),vt=$.convert(P.type);let Ct;P.isData3DTexture?(tt.setTexture3D(P,0),Ct=Z.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(tt.setTexture2DArray(P,0),Ct=Z.TEXTURE_2D_ARRAY):(tt.setTexture2D(P,0),Ct=Z.TEXTURE_2D),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,P.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,P.unpackAlignment);const de=Z.getParameter(Z.UNPACK_ROW_LENGTH),nt=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),St=Z.getParameter(Z.UNPACK_SKIP_PIXELS),bt=Z.getParameter(Z.UNPACK_SKIP_ROWS),Mt=Z.getParameter(Z.UNPACK_SKIP_IMAGES);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,Pt.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Pt.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ye),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,ot),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,qe);const Bt=M.isDataArrayTexture||M.isData3DTexture,Ut=P.isDataArrayTexture||P.isData3DTexture;if(M.isDepthTexture){const Jt=We.get(M),Wt=We.get(P),$t=We.get(Jt.__renderTarget),Zt=We.get(Wt.__renderTarget);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,$t.__webglFramebuffer),Pe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let tn=0;tn<ke;tn++)Bt&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,We.get(M).__webglTexture,F,qe+tn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,We.get(P).__webglTexture,oe,it+tn)),Z.blitFramebuffer(Ye,ot,Q,Ee,ut,xt,Q,Ee,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(F!==0||M.isRenderTargetTexture||We.has(M)){const Jt=We.get(M),Wt=We.get(P);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,ze),Pe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,K);for(let $t=0;$t<ke;$t++)Bt?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Jt.__webglTexture,F,qe+$t):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Jt.__webglTexture,F),Ut?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Wt.__webglTexture,oe,it+$t):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Wt.__webglTexture,oe),F!==0?Z.blitFramebuffer(Ye,ot,Q,Ee,ut,xt,Q,Ee,Z.COLOR_BUFFER_BIT,Z.NEAREST):Ut?Z.copyTexSubImage3D(Ct,oe,ut,xt,it+$t,Ye,ot,Q,Ee):Z.copyTexSubImage2D(Ct,oe,ut,xt,Ye,ot,Q,Ee);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Ut?M.isDataTexture||M.isData3DTexture?Z.texSubImage3D(Ct,oe,ut,xt,it,Q,Ee,ke,At,vt,Pt.data):P.isCompressedArrayTexture?Z.compressedTexSubImage3D(Ct,oe,ut,xt,it,Q,Ee,ke,At,Pt.data):Z.texSubImage3D(Ct,oe,ut,xt,it,Q,Ee,ke,At,vt,Pt):M.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,oe,ut,xt,Q,Ee,At,vt,Pt.data):M.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,oe,ut,xt,Pt.width,Pt.height,At,Pt.data):Z.texSubImage2D(Z.TEXTURE_2D,oe,ut,xt,Q,Ee,At,vt,Pt);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,de),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,nt),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,St),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,bt),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,Mt),oe===0&&P.generateMipmaps&&Z.generateMipmap(Ct),Pe.unbindTexture()},this.initRenderTarget=function(M){We.get(M).__webglFramebuffer===void 0&&tt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?tt.setTextureCube(M,0):M.isData3DTexture?tt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?tt.setTexture2DArray(M,0):tt.setTexture2D(M,0),Pe.unbindTexture()},this.resetState=function(){I=0,j=0,L=null,Pe.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=sn._getDrawingBufferColorSpace(e),t.unpackColorSpace=sn._getUnpackColorSpace()}}const x2=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:il,AddEquation:hi,AddOperation:tf,AdditiveBlending:ia,AgXToneMapping:Nc,AlphaFormat:Hc,AlwaysCompare:df,AlwaysDepth:ca,AlwaysStencilFunc:xc,ArcCurve:Pf,ArrayCamera:Wf,BackSide:Un,BasicDepthPacking:sf,Box3:Ai,BoxGeometry:mi,BoxHelper:Lp,BufferAttribute:Nn,BufferGeometry:Qt,ByteType:Bc,Camera:$c,CanvasTexture:Pn,CapsuleGeometry:nu,CatmullRomCurve3:xl,CineonToneMapping:Uc,CircleGeometry:lr,ClampToEdgeWrapping:us,Clock:Xf,Color:It,ColorManagement:sn,ConeGeometry:cs,ConstantAlphaFactor:Kh,ConstantColorFactor:Jh,Controls:Up,CubeCamera:yf,CubeReflectionMapping:Ps,CubeRefractionMapping:Ds,CubeTexture:Kc,CubeUVReflectionMapping:eo,CubicBezierCurve:su,CubicBezierCurve3:Df,CullFaceBack:pc,CullFaceFront:Bh,CullFaceNone:Oh,Curve:Ci,CurvePath:Lf,CustomBlending:Dc,CustomToneMapping:zc,CylinderGeometry:fn,Data3DTexture:_f,DataArrayTexture:Yc,DataTexture:Mr,DepthFormat:fr,DepthStencilFormat:Ls,DepthTexture:ml,DirectionalLight:Cp,DoubleSide:on,DstAlphaFactor:oa,DstColorFactor:aa,DynamicDrawUsage:pf,EdgesGeometry:$d,EllipseCurve:gl,EqualCompare:cf,EqualDepth:ha,EquirectangularReflectionMapping:Wr,EquirectangularRefractionMapping:ma,Euler:pi,EventDispatcher:ds,ExternalTexture:tu,ExtrudeGeometry:Yi,Float32BufferAttribute:Ot,FloatType:fi,Fog:Qc,FogExp2:dl,FrontSide:Ni,Frustum:pl,GLSL3:vc,GreaterCompare:uf,GreaterDepth:da,GreaterEqualCompare:ff,GreaterEqualDepth:fa,GridHelper:Ip,Group:Ft,HalfFloatType:ri,HemisphereLight:wp,IcosahedronGeometry:cr,ImageUtils:xf,InstancedBufferAttribute:_c,InstancedMesh:Mn,IntType:sl,InterleavedBuffer:Tf,InterleavedBufferAttribute:Zr,KeepStencilOp:Es,Layers:fl,LessCompare:lf,LessDepth:ua,LessEqualCompare:qc,LessEqualDepth:Cs,Light:vl,Line:Rf,LineBasicMaterial:Us,LineCurve:ru,LineCurve3:If,LineSegments:mr,LinearFilter:si,LinearMipmapLinearFilter:ji,LinearMipmapNearestFilter:Qo,LinearSRGBColorSpace:fs,LinearToneMapping:Ic,LinearTransfer:Xr,MOUSE:cd,Material:Ri,MathUtils:dr,Matrix3:qt,Matrix4:nn,MaxEquation:Hh,Mesh:Ze,MeshBasicMaterial:In,MeshDepthMaterial:Vf,MeshDistanceMaterial:Gf,MeshLambertMaterial:kf,MeshNormalMaterial:Bf,MeshPhysicalMaterial:Wn,MeshStandardMaterial:hn,MinEquation:Gh,MirroredRepeatWrapping:ga,MixOperation:ef,MultiplyBlending:gc,MultiplyOperation:nl,NearestFilter:Vn,NearestMipmapLinearFilter:Ur,NearestMipmapNearestFilter:nf,NeutralToneMapping:Fc,NeverCompare:af,NeverDepth:la,NoBlending:Dn,NoColorSpace:qi,NoToneMapping:Zi,NormalBlending:As,NotEqualCompare:hf,NotEqualDepth:pa,Object3D:ln,ObjectSpaceNormalMap:of,OctahedronGeometry:cu,OneFactor:Wh,OneMinusConstantAlphaFactor:Qh,OneMinusConstantColorFactor:$h,OneMinusDstAlphaFactor:jh,OneMinusDstColorFactor:Yh,OneMinusSrcAlphaFactor:ra,OneMinusSrcColorFactor:qh,OrthographicCamera:_l,PCFShadowMap:Cc,PCFSoftShadowMap:Pc,PMREMGenerator:$a,Path:Ja,PerspectiveCamera:ii,Plane:ls,PlaneGeometry:Sn,PointLight:oo,Points:Cf,PointsMaterial:eu,PolyhedronGeometry:io,QuadraticBezierCurve:ou,QuadraticBezierCurve3:au,Quaternion:_r,RED_GREEN_RGTC2_Format:Ha,RED_RGTC1_Format:Va,REVISION:"180",RGBADepthPacking:rf,RGBAFormat:jn,RGBAIntegerFormat:ul,RGBA_ASTC_10x10_Format:za,RGBA_ASTC_10x5_Format:Ia,RGBA_ASTC_10x6_Format:La,RGBA_ASTC_10x8_Format:Ua,RGBA_ASTC_12x10_Format:Na,RGBA_ASTC_12x12_Format:Fa,RGBA_ASTC_4x4_Format:ba,RGBA_ASTC_5x4_Format:Ta,RGBA_ASTC_5x5_Format:wa,RGBA_ASTC_6x5_Format:Aa,RGBA_ASTC_6x6_Format:Ra,RGBA_ASTC_8x5_Format:Ca,RGBA_ASTC_8x6_Format:Pa,RGBA_ASTC_8x8_Format:Da,RGBA_BPTC_Format:Oa,RGBA_ETC2_EAC_Format:Ea,RGBA_PVRTC_2BPPV1_Format:Ma,RGBA_PVRTC_4BPPV1_Format:_a,RGBA_S3TC_DXT1_Format:Or,RGBA_S3TC_DXT3_Format:Br,RGBA_S3TC_DXT5_Format:kr,RGBFormat:Wc,RGB_BPTC_SIGNED_Format:Ba,RGB_BPTC_UNSIGNED_Format:ka,RGB_ETC1_Format:Sa,RGB_ETC2_Format:ya,RGB_PVRTC_2BPPV1_Format:va,RGB_PVRTC_4BPPV1_Format:xa,RGB_S3TC_DXT1_Format:Fr,RGFormat:Xc,RGIntegerFormat:cl,RawShaderMaterial:Of,Ray:no,Raycaster:Pp,RedFormat:al,RedIntegerFormat:ll,ReinhardToneMapping:Lc,RenderTarget:vf,RepeatWrapping:kn,ReverseSubtractEquation:Vh,RingGeometry:xr,SIGNED_RED_GREEN_RGTC2_Format:Wa,SIGNED_RED_RGTC1_Format:Ga,SRGBColorSpace:cn,SRGBTransfer:un,Scene:bf,ShaderChunk:jt,ShaderLib:Si,ShaderMaterial:_n,Shape:bi,ShapeGeometry:so,ShapeUtils:Ui,ShortType:kc,Source:hl,Sphere:ps,SphereGeometry:ni,Spherical:Dp,SplineCurve:lu,Sprite:qd,SpriteMaterial:wf,SrcAlphaFactor:sa,SrcAlphaSaturateFactor:Zh,SrcColorFactor:Xh,StaticDrawUsage:Xa,SubtractEquation:kh,SubtractiveBlending:mc,TOUCH:ud,TangentSpaceNormalMap:to,Texture:zn,TorusGeometry:Qr,Triangle:qn,TubeGeometry:ro,UVMapping:Oc,Uint16BufferAttribute:Zc,Uint32BufferAttribute:Jc,UniformsLib:Tt,UniformsUtils:Ei,UnsignedByteType:di,UnsignedInt101111Type:Gc,UnsignedInt248Type:Is,UnsignedInt5999Type:Vc,UnsignedIntType:hs,UnsignedShort4444Type:rl,UnsignedShort5551Type:ol,UnsignedShortType:hr,VSMShadowMap:Ii,Vector2:Ke,Vector3:J,Vector4:pn,WebGLCoordinateSystem:Ti,WebGLCubeRenderTarget:Ef,WebGLRenderTarget:Xn,WebGLRenderer:g2,WebGLUtils:$f,WebGPUCoordinateSystem:qr,WebXRController:ea,ZeroFactor:ir,createCanvasElement:gf},Symbol.toStringTag,{value:"Module"})),Tc=56,wc=38,v2=3.8,_2=(i=Tc,e=wc)=>({x:i/Tc,z:e/wc});function M2(){const i=[],e=[],t=[],n=[],s=new Set,r=(u,l,c,d,f,p,v,x,g)=>Object.freeze({id:u,label:l,x0:c,x1:d,z0:f,z1:p,pcs:v,side:x,kind:g});for(let u=0;u<5;u++){let l=-13.7+5.8*u,c=-13.7+5.8*(u+1);i.push(r("N"+(u+1),"Aula "+(u+1),l,c,-14.5,-6.5,4,"upper","classroom"),r("S"+(u+1),"Aula "+(u+6),l,c,6.5,14.5,4,"lower","classroom"))}e.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function o(u,l,c,d,f){const p=[u,l,c,d,f].map(v=>typeof v=="number"?v.toFixed(6):v).join(":");s.has(p)||(s.add(p),t.push(Object.freeze({axis:u,x0:l,z0:c,x1:d,z1:f})))}for(const u of[...i,...e]){const{x0:l,x1:c,z0:d,z1:f,side:p}=u,v=(l+c)/2,x=p==="upper"?f:d,g=p==="upper"?d:f;o("z",l,g,c,g),o("x",l,d,l,f),o("x",c,d,c,f),o("z",l,x,v-.72,x),o("z",v+.72,x,c,x),n.push(Object.freeze({id:(u.kind==="bathroom"?"bano-":"aula-")+u.id,label:u.label,x:v,z:x,side:"z",roomSide:p,kind:u.kind}))}const a=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],h=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(e),walls:Object.freeze(t),doors:Object.freeze(n),stairs:Object.freeze(a.map(Object.freeze)),elevators:Object.freeze(h.map(Object.freeze))}}const yr=M2(),Kf=yr.rooms,S2=yr.bathrooms,y2=yr.walls,E2=yr.doors,b2=yr.stairs,hu=yr.elevators;hu[0];function T2(){const i=[],e=[],t=[],n=[],s=new Set;function r(f,p,v,x,g){const S=[f,p,v,x,g].join(":");s.has(S)||(s.add(S),n.push({axis:f,x0:p,z0:v,x1:x,z1:g}))}const o=Object.freeze({w:1.9,A:{x0:-10.2,x1:-8.3,zStart:-2.45},B:{z0:-6.4,z1:-4.5,xEnd:-13.3},C:{x0:-13.3,x1:-11.4},D:{z0:-10.2,z1:-8.3,xEnd:-19.8},back:-15.3,divider:-15.4,left:-21.2,right:-8}),a=o.D.z0,h=[{id:"S110",label:"Laboratorio 110",sign:"LAB. 110",x0:o.divider,x1:o.right,doorX:(o.C.x0+o.C.x1)/2,aforo:25},{id:"S210",label:"Salón 210",sign:"SALÓN 210",x0:o.left,x1:o.divider,doorX:-18,aforo:20}];for(const f of h)i.push({id:f.id,label:f.label,x0:f.x0,x1:f.x1,z0:o.back,z1:a,pcs:4,side:"upper",kind:"classroom",aforo:f.aforo}),r("z",f.x0,o.back,f.x1,o.back),r("x",f.x0,o.back,f.x0,a),r("x",f.x1,o.back,f.x1,a),r("z",f.x0,a,f.doorX-.72,a),r("z",f.doorX+.72,a,f.x1,a),t.push({id:"p1-"+f.id,label:f.label,sign:f.sign,aforo:f.aforo,x:f.doorX,z:a,side:"z",roomSide:"upper",kind:"classroom"});e.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),e.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const u=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],l=hu.map(f=>({...f}));return{rooms:i,bathrooms:e,doors:t,walls:n,stairs:u,elevators:l,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4},zigzag:o}}const Xi=T2(),w2=(i=1)=>i===0?Xi.rooms:Kf;function Ix(i=1,e=1,t=1){const n=[];for(const s of w2(t).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,o=(s.z0+s.z1)/2;for(const a of[-1.35,1.05])for(const h of t===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+h)*i,z:(o+a)*e,room:s.id})}return n}const mt=Xi.atrium,ei=10.2;function wi(i,e,t,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const o=new Pn(r);return o.colorSpace=cn,o.anisotropy=8,s&&(o.wrapS=o.wrapT=kn,o.repeat.set(...s)),n?new In({map:o,toneMapped:!1,side:on}):new hn({map:o,roughness:.8,side:on})}function fu(i,e,t,n,s,r){let o=7;const a=()=>(o=o*16807%2147483647)/2147483647;for(let h=0;h<n;h++)i.fillStyle=s[h%s.length],i.fillRect(a()*e,a()*t,r*(.5+a()),r*(.5+a()))}function Hi(i,e){return wi(256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),fu(t,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:e})}function oc(i,e,t){return wi(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),fu(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let o=0;o<70;o++)n.fillStyle="#8b857b1a",n.fillRect(o*67%s,o*37%r,2,22+o%5*7);n.strokeStyle=e,n.lineWidth=2;for(let o=0;o<=2;o++)n.beginPath(),n.moveTo(o*128,0),n.lineTo(o*128,r),n.moveTo(0,o*128),n.lineTo(s,o*128),n.stroke()},{lit:!1,repeat:t})}function Qf(i,e,t,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r,a=e+n*Math.cos(o),h=t+n*Math.sin(o);r?i.lineTo(a,h):i.moveTo(a,h)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(e+n*.45,t-n*.34),i.lineTo(e-n*.3,t-n*.34),i.lineTo(e-n*.42,t-n*.05),i.lineTo(e+n*.42,t+n*.05),i.lineTo(e+n*.3,t+n*.34),i.lineTo(e-n*.45,t+n*.34),i.stroke()}function ws(i,e,t,n,s,r){e.forEach((o,a)=>i.fillText(o,t,n+a*s,r))}function Rh(i,e,t){const s=Math.round(512*t/e);return wi(512,s,r=>{const o=i==="idiomas",a=s*.58;r.fillStyle=o?"#5aa9d6":"#17306f",r.fillRect(0,0,512,a),r.fillStyle="#f4f5f6",r.fillRect(0,a,512,s-a),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const h=s*.19;if(o){r.strokeRect(150,h-135,105,75),r.strokeRect(255,h-155,105,75);for(const u of[170,342])r.beginPath(),r.arc(u,h,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(u-55,h+135),r.lineTo(u-45,h+70),r.lineTo(u+45,h+70),r.lineTo(u+55,h+135),r.stroke()}else r.strokeRect(165,h-70,182,128),r.beginPath(),r.moveTo(165,h+20),r.lineTo(347,h+20),r.moveTo(256,h+58),r.lineTo(256,h+105),r.moveTo(205,h+108),r.lineTo(307,h+108),r.stroke();r.textAlign="center",r.textBaseline="middle",o?(r.font="900 76px Arial",r.fillStyle="#fff",ws(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",ws(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",ws(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",ws(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${o?60:52}px Arial`,ws(r,o?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,o?s*.675:s*.637,s*(o?.03:.027),420),Qf(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(o?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(o?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function vn(i,e,t,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:o=800}={}){const h=Math.max(64,Math.round(768*e/i));return wi(768,h,u=>{u.fillStyle=n,u.fillRect(0,0,768,h),u.fillStyle=s,u.textAlign="center",u.textBaseline="middle";const l=h/t.length;u.font=`${o} ${Math.round(l*r)}px Arial`,t.forEach((c,d)=>u.fillText(c,768/2,l*(d+.53),744))})}function os(){return wi(512,320,(i,e,t)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,e,t),i.fillStyle="#1b4a8c",i.fillRect(0,0,e,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let o=0;o<6;o++)i.fillRect(s+7,r+52+o*9,50+o*13%18,3)}})}function ac(i,e,t){return wi(256,Math.round(256*e/i),(n,s,r)=>{n.fillStyle=t?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),Qf(n,52,r*.55,30,t?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=t?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function Ch(i,e){return wi(256,Math.round(256*e/i),(t,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,o)=>{t.fillStyle=r,t.fillRect(0,o*s/6,n,s/6+1)}),t.fillStyle="#fff",t.fillRect(55,12,146,40),t.fillStyle="#10295c",t.textAlign="center",t.textBaseline="middle",t.font="800 24px Arial",t.fillText("SENATI",n/2,33),t.fillStyle="#fff",t.font="900 43px Arial",ws(t,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),t.fillStyle="#ffd23f",t.font="900 31px Arial",ws(t,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),t.fillStyle="#fff",t.fillRect(n/2-34,s*.79,68,68),t.fillStyle="#111";for(let r=0;r<30;r++)t.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function A2({parent:i,levelHeight:e,levels:t,X:n,Z:s,floorWallBoxes:r,put:o,mat:a}){const h=new Ft;h.name="Hall central SENATI · primer piso según fotos",i.add(h);const u=e*t;r[0];const l=(m,_,T,D,H,N,X)=>o(h,n(_-m),D-T,s(N-H),n((m+_)/2),(T+D)/2,s((H+N)/2),X,!1),c=(m,_,T,D,H)=>r[m].push({x0:n(_),x1:n(T),z0:s(D),z1:s(H)}),d=(m,_,T,D,H,N,X)=>{l(m,_,T,D,H,N,X),c(0,m,_,H,N)},f={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function p(m,_,T,D,H,N,X,O){const ne=m[1]==="x"?s(1):n(1),ge=new Ze(new Sn(H*ne,N),X);return ge.position.set(n(_),T,s(D)),ge.rotation.y=f[m],O&&(ge.name=O),h.add(ge),ge}const v=new In({color:16645360,toneMapped:!1}),x=a("#e9eae6",.88),g=a("#ece9df",.9),S=a("#1750a4",.62),b=a("#132e63",.7),y=a("#a5262a",.55,.2),z=a("#8f989e",.42,.5),I=a("#202429",.55,.25),j=a("#dfe3e4",.4,.3),L=a("#8c3a28",.65),w=a("#4a4f55",.8),A=new hn({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),Y=new hn({color:13622493,roughness:.7,emissive:3161150}),ee=new hn({color:15986650,roughness:.9,emissive:6972752}),re=Hi("#7d6c5c",[3,7]),he=Hi("#8b7a69",[8,1]),ae=Hi("#7f8b8d",[1,8]),_e=Hi("#aa9a83",[5,2]),Ve=Hi("#8e8a82",[1,2]),pe=oc("#bcb9b1","#8f8c84",[28,18]);function Re(m,_,T,D,H,N){const X=new Ze(new Sn(n(_-m),s(D-T)),H);X.rotation.x=-Math.PI/2,X.position.set(n((m+_)/2),N,s((T+D)/2)),h.add(X)}Re(-21.43,23.8,-15,13.5,pe,.081),Re(-7.4,mt.x1,5.35,ei,oc("#ae9a80","#877560",[18,5]),.084);const Ne=e-.09,Qe=(m,_,T,D,H=g)=>d(m,_,0,Ne,T,D,H),Le=Xi.zigzag;Qe(-21.43,Le.A.x0,-2.57,-2.45,_e),Qe(Le.A.x1,-7.65,-2.57,-2.45,_e),Qe(-21.43,-16.06,.95,1.07,S),Qe(-12.74,-7.65,.95,1.07,g),l(-12.74,-7.65,0,1.05,.935,.95,S);const je=.12,ht=(m,_,T,D,H=g)=>Qe(m,_,T,D,H);ht(Le.A.x0-je,Le.A.x0,Le.B.z1,-2.45),ht(Le.A.x1,Le.A.x1+je,Le.B.z0-je,-2.45),ht(Le.C.x0-je,Le.A.x0,Le.B.z1,Le.B.z1+je),ht(Le.C.x1,Le.A.x1,Le.B.z0-je,Le.B.z0),ht(Le.C.x0-je,Le.C.x0,Le.D.z1,Le.B.z1),ht(Le.C.x1,Le.C.x1+je,Le.D.z0,Le.B.z0),ht(Le.D.xEnd-je,Le.C.x0,Le.D.z1,Le.D.z1+je),ht(Le.D.xEnd-je,Le.D.xEnd,Le.D.z0,Le.D.z1+je);for(const m of Xi.doors){const _=m.id==="p1-S110";p("+z",m.x,2.76,m.z+.075,1.15,.42,vn(1.15,.42,[m.sign||m.label.toUpperCase()]),"Rótulo "+m.label),p("+z",m.x-.95,1.9,m.z+.07,.34,.3,vn(.34,.3,["AFORO",String(m.aforo)],{bg:"#142a78",size:.32}),"Aforo "+m.label),_&&p("+z",m.x-.95,1.55,m.z+.07,.34,.18,vn(.34,.18,["ETI Lab. 110"],{bg:"#4a6fa8",size:.4}),"Placa ETI Laboratorio 110")}{const m=Xi.doors[0].x,_=Xi.doors[0].z;l(m-.76,m+.76,2.38,2.5,_-.07,_+.07,j);for(const T of[m-.76,m,m+.76])l(T-.035,T+.035,0,2.5,_-.07,_+.07,j)}{const _=Le.D.z1;l(-16.2-.5,-16.2+.5,0,2.2,_-.035,_,a("#8d9195",.55,.2)),p("-z",-16.2+.2,1.55,_-.04,.3,.42,vn(.3,.42,["PROHIBIDO","EL INGRESO"],{bg:"#fff",fg:"#b01820",size:.3}),"Cartel prohibido"),p("-z",-16.2-.2,1.2,_-.04,.34,.28,vn(.34,.28,["AFORO","4"],{bg:"#142a78",size:.32}),"Aforo cuarto técnico")}{const m=Le.D.xEnd,_=(Le.D.z0+Le.D.z1)/2;l(m+.005,m+.05,0,2.15,_-.45,_+.45,j),l(m+.045,m+.06,.1,2.08,_-.38,_+.38,Y)}p("-x",Le.A.x1-.01,1.9,-3.6,.5,.7,vn(.5,.7,["+","CAMILLA"],{bg:"#17824a",size:.3}),"Señal de camilla"),p("+z",-15,2.76,Le.D.z0+.075,.95,.28,vn(.95,.28,["► SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA"),p("+z",Le.A.x1-.9,1.72,Le.B.z0+.01,1.1,.8,os(),"Panel de avisos (zigzag)"),l(Le.A.x0+.1,Le.A.x0+.19,3,3.09,Le.B.z1,-2.45,y),l(Le.C.x0,Le.A.x0,3,3.09,Le.B.z1-.19,Le.B.z1-.1,y),l(Le.C.x0+.1,Le.C.x0+.19,3,3.09,Le.D.z1,Le.B.z1,y),l(Le.D.xEnd,Le.C.x0,3,3.09,Le.D.z1-.19,Le.D.z1-.1,y);for(const[m,_]of[[.95,4.4],[5.6,9.8],[11,13.5]])Qe(-16.06,-15.94,m,_);for(const[m,_]of[[1.07,6.4],[7.8,13.5]])Qe(-12.86,-12.74,m,_);Qe(-16.06,-12.74,13.5,13.62),p("-z",-14.4,1.75,13.485,1.5,1,os());for(const m of[4.4,9.8,6.4]){const _=m===6.4?-12.8:-16,T=m===6.4?1.4:1.2;l(_-.09,_+.09,2.5,Ne,m,m+T,g);for(const D of[m,m+T])l(_-.1,_+.1,0,2.5,D-.045,D+.045,S)}p("-x",-12.875,2.85,7.1,1.35,.5,vn(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),l(-12.97,-12.89,.02,2.42,7.84,9.1,a("#b9c4c9",.5,.3)),Qe(-12.86,-7.65,7.8,7.92),Qe(-7.65,-7.4,4.6,7.92,re);for(const m of Xi.stairs)for(const _ of[m.xMin-.08,m.xMax+.08])d(_-.05,_+.05,0,1.1,m.zTop,m.zBottom,a("#d5d9da",.8));const Ie=a("#f6f7f4",.3),le=oc("#bcd3d6","#8fadb3",[4,4]);for(const m of Xi.bathrooms){const _=m.id==="WC1",T=(m.z0+m.z1)/2;Re(m.x0,m.x1,m.z0,m.z1,le,.086),Qe(m.x0-.12,m.x0,m.z0,m.z1),Qe(m.x0,-16.06,m.z0-.06,m.z0+.06),Qe(m.x0,-16.06,m.z1-.06,m.z1+.06);for(const H of[m.z0+.65,m.z1-.65])d(m.x0+.2,m.x0+.85,.1,.52,H-.24,H+.24,Ie),l(m.x0+.05,m.x0+.24,.4,.95,H-.26,H+.26,Ie);d(m.x0,m.x0+1.6,0,2,T-.05,T+.05,a("#cdd7da",.7));for(const H of[-18.2,-17.1])d(H-.3,H+.3,.78,.92,m.z0+.06,m.z0+.5,Ie),p("+z",H,1.65,m.z0+.075,.62,.7,a("#9fc0cc",.12,.7));const D=_?5:10.4;p("+x",-15.925,2.76,D,1.3,.42,vn(1.3,.42,[_?"♂  HOMBRES":"♀  MUJERES"],{bg:_?"#1251a8":"#9b2c63"}),"SS. HH. "+(_?"Hombres":"Mujeres")),p("+x",-15.925,1.6,D-.92,.34,.5,vn(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[m,_,T]of[[-9.25,-1.7,"◄ LAB. 110 · SALÓN 210"],[-14.4,.2,"ESCALERAS · SS. HH. ►"]])p("-x",m,2.98,_,1.75,.34,vn(1.75,.34,[T]),T);l(-20.55,-20.3,2.78,Ne,-2.45,.95,S),p("-x",-20.57,3.22,-.75,2.6,.72,vn(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),d(-19.4,-18.55,0,1.02,-2.45,-2.08,S),l(-19.42,-18.53,.5,.56,-2.1,-2.05,b);for(const m of[-17.5,-11.4])l(m-.52,m+.52,.02,2.42,-2.45,-2.4,j),l(m-.45,m+.45,.1,2.34,-2.4,-2.385,a("#b7c3c5",.6)),l(m+.26,m+.34,1.1,1.16,-2.385,-2.34,z);l(-16.72,-16.52,.55,1.18,-2.45,-2.28,y),d(-17.05,-16.55,0,Ne,.62,.95,_e),p("-z",-18.15,1.72,.935,1.35,1.15,os()),p("-z",-20,1.65,.935,.72,1,vn(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),p("-z",-10.1,1.72,.92,1.7,1.1,os());for(const m of[-2.2,.65]){l(-21.2,-7.6,3.36,3.45,m,m+.09,y);for(let _=-20;_<-8;_+=2.4)l(_,_+.07,3.36,Ne,m-.02,m+.11,y)}l(-21,-7.7,3.5,3.56,.2,.32,z);for(const m of[-19,-16.9,-14.4,-11.8,-9.4])l(m-.12,m+.12,3.59,3.63,-1.35,-.15,v);for(const m of[3,10])l(-15,-13.8,3.59,3.63,m-.1,m+.1,v);for(const[m,_]of[[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])l(m-.3,m+.3,3.59,3.63,_-.1,_+.1,v);const ce=mt.x0-.25;l(ce,mt.x0,0,u-.05,mt.z0,-2.45,re),l(ce,mt.x0,0,u-.05,.95,mt.z1,re),l(ce,mt.x0,3.12,u-.05,-2.45,.95,re),c(0,ce,mt.x0,mt.z0,-2.45),c(0,ce,mt.x0,.95,mt.z1),d(ce,mt.x0,0,Ne,mt.z1,4.6,re),d(ce,mt.x0,0,Ne,7.92,ei,re),d(ce,mt.x0,0,Ne,-ei,mt.z0,re),d(mt.x0,-6.55,0,u-.7,1.35,3.85,ae);for(const m of[6.4,19.4])p("+x",-6.53,m,2.6,.62,.46,vn(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");p("+x",mt.x0+.02,3.36,-.75,1.25,.36,vn(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const Ue=(m,_,T,D,H,N)=>{d(m-.06,m,.12,D+.12,_-T/2,_+T/2,I),p("+x",m+.006,D/2+.12,_,T,D,H,N),c(0,m-.25,m+.06,_-T/2,_+T/2),l(m-.28,m+.14,.08,.13,_-T/2,_+T/2,z)};Ue(-6.15,4.35,.86,2.15,ac(.86,2.15,!1),"Roll-up ETI SENATI"),Ue(-6.15,3.18,.9,2.2,Ch(.9,2.2),"Roll-up Dale play 1"),Ue(-6.15,2.16,.9,2.2,Ch(.9,2.2),"Roll-up Dale play 2"),p("+x",mt.x0+.02,1.72,5.75,1.3,1.05,os()),l(mt.x0,mt.x0+.015,1.1,2.35,1.02,1.34,v),p("+x",mt.x0+.02,2.65,1.16,.3,.34,vn(.3,.34,["S"],{bg:"#17824a",size:.75}));const ye=mt.x1,Ce=mt.x1+.28,dt=-.45,Nt=.85;l(ye,Ce,0,u-.05,mt.z0,dt,re),l(ye,Ce,0,u-.05,Nt,mt.z1,re),l(ye,Ce,2.55,u-.05,dt,Nt,re),c(0,ye,Ce,mt.z0,dt),c(0,ye,Ce,Nt,mt.z1);for(const m of[dt,Nt])l(ye-.035,ye+.1,0,2.55,m-.05,m+.05,j);for(const m of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])l(ye-.07,ye,m-.62,m+.62,-.31,.71,j),l(ye-.085,ye-.07,m-.52,m+.52,-.21,.61,ee),l(ye-.095,ye-.085,m-.52,m-.46,-.21,.61,z),l(ye-.1,ye-.09,m+.2,m+.46,.2,.52,v),l(ye-.05,ye,m+.9,m+1.04,-.36,.76,j);p("-x",ye-.09,11.25,-2.4,2.65,13.6,Rh("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),p("-x",ye-.09,10.85,2.8,2.65,13.4,Rh("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),l(ye-.26,ye-.12,3.25,3.38,-ei+.2,ei-.2,y);for(let m=-9;m<10;m+=1.65)l(ye-.2,ye,3.2,3.43,m,m+.08,y);const Z=vn(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});d(ye-.68,ye-.02,0,2.05,-3.55,-2.55,a("#b8161d",.5)),p("-x",ye-.69,1.08,-3.05,.88,1.82,Z,"Máquina Coca-Cola"),d(ye-.68,ye-.02,0,2.05,-2.45,-1.4,I),p("-x",ye-.69,1.12,-1.93,.92,1.7,vn(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),p("-x",ye-.015,1.7,-4.05,.85,1.05,os()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((m,_)=>{const T=1.14+_*.37;d(ye-.52,ye-.14,.08,.88,T,T+.31,a(m,.65)),l(ye-.54,ye-.13,.88,.95,T-.01,T+.32,w),p("-x",ye-.528,.52,T+.155,.19,.2,vn(.19,.2,["♻"],{bg:m,fg:_?"#fff":"#26603c",size:.9}))}),p("-x",ye-.02,1.2,1.87,1.55,.24,vn(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),d(ye-.55,ye-.1,0,1.45,2.68,3.14,a("#16806d",.6)),p("-x",ye-.56,1.16,2.91,.4,.45,vn(.4,.45,["♻"],{bg:"#5aa646",size:.8})),d(ye-.35,ye-.24,.08,2.05,3.22,3.86,I),p("-x",ye-.36,1.06,3.54,.64,1.96,ac(.64,1.96,!0),"Roll-up negro ETI"),p("-x",ye-.02,1.68,4.22,.68,1.55,os());function Fe(m){const _=m*ei,T=m>0?"-z":"+z";d(mt.x0,mt.x1,0,Ne,Math.min(_,_+m*.14),Math.max(_,_+m*.14),g);const D=_-m*.025,H=(N,X,O,ne,ge,we=.05)=>l(N,X,O,ne,Math.min(D,D-m*we),Math.max(D,D-m*we),ge);for(let N=mt.x0+.15,X=0;N<mt.x1-1.5;N+=1.55,X++)X%5===3?H(N+.12,N+1.43,0,2.38,ee,.02):(H(N+.06,N+1.49,.08,.98,a("#dfe3dd",.85),.02),H(N+.06,N+1.49,1.05,2.34,A,.025),H(N+.75,N+.79,1.02,2.36,j,.05)),H(N-.045,N+.045,0,2.45,S,.07),H(N,N+1.55,1,1.06,j,.055);H(mt.x0,mt.x1,2.42,2.72,S,.11),H(mt.x0,mt.x1,2.72,Ne,x,.03);for(const N of[-5.2,1.1,7.4])p(T,N,1.72,_-m*.12,1.05,.72,os());for(const N of[-2.6,4.9]){const X=m*(ei-.58);for(let O=0;O<4;O++){const ne=N+O*.55;l(ne,ne+.49,.43,.5,X-.24,X+.24,I),l(ne,ne+.49,.54,.98,X+m*.22-.035,X+m*.22+.035,I)}for(const O of[N+.1,N+2.06])l(O,O+.07,.08,.43,X-.2,X+.2,z);l(N,N+2.14,.34,.4,X-.04,X+.04,z),c(0,N,N+2.14,X-.28,X+.28)}for(const N of[-3.5,8.1]){const X=m*(ei-.4);d(N-.17,N+.17,0,.9,X-.17,X+.17,a("#5d3f2c",.7)),l(N-.15,N+.15,.92,1.34,X-.15,X+.15,new hn({color:7127272,transparent:!0,opacity:.7}))}for(const N of[-6.9,2.9])l(N,N+.2,.85,1.45,Math.min(D,D-m*.2),Math.max(D,D-m*.2),y);p(T,0,2.92,_-m*.16,.95,.28,vn(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}Fe(1),Fe(-1);for(const[m,_]of[[mt.z1,ei],[-ei,mt.z0]])d(ye,Ce,0,Ne,m,_,re);d(-5.6,8.2,0,.43,4.82,5.34,b),l(-5.62,8.22,.43,.5,4.76,5.4,a("#1c2d52",.65)),l(-5.6,8.2,.1,.19,4.74,4.82,S);for(const[m,_]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])d(m-.06,m+.06,0,1.02,_-.06,_+.06,I);l(-5.9,-4.6,.91,.96,6.485,6.515,I),l(-4.615,-4.585,.91,.96,6.5,7.7,I),d(-6.75,-6.45,.1,1.7,6.3,6.9,z);for(let m=0;m<4;m++)l(-6.45,-6.43,.35+m*.34,.62+m*.34,6.35,6.85,S);const be=mt.x0,Te=mt.x1,Pe=(be+Te)/2,Oe=(m,_,T,D,H=0,N=.12,X=be,O=Te)=>{const ne=m*mt.z1,ge=ne-m*H,we=ne+m*N;l(X,O,_,T,Math.min(ge,we),Math.max(ge,we),D)},We=[be+.2,Pe,Te-.2];function tt(m,_,T,D,H,N){Oe(m,_,T,N,.02,.03);const X=(Te-be)/D;for(let O=0;O<=D;O++){const ne=Math.min(Te-.08,be+O*X);Oe(m,_,T,H,.09,0,ne,ne+.08)}for(const O of[_,T-.07])Oe(m,O,O+.07,H,.1,0)}function wt(m,_){Oe(m,_+.98,_+1.05,z,.07,0),Oe(m,_+.55,_+.59,z,.06,-.01);for(let T=be+.1;T<Te;T+=1.15)Oe(m,_,_+1,z,.06,-.01,T,T+.045)}Oe(1,3.12,3.92,x,.1),Oe(1,2.94,3.05,y,.3,-.18);for(let m=be+.9;m<Te;m+=2.5){Oe(1,2.98,3.2,y,.3,0,m,m+.07);const _=new Ze(new ni(.15,12,8),v);_.position.set(n(m+.7),3.5,s(mt.z1-.2)),h.add(_)}tt(1,3.95,4.28,14,j,Y),Oe(1,4.3,5.12,S,.34),wt(1,5.12),Oe(1,6.5,6.57,y,.05,0);for(let m=be+1.2;m<Te;m+=2.8){const _=new Ze(new ni(.14,10,8),a("#f3f4f2",.4));_.position.set(n(m),6.75,s(mt.z1-.1)),h.add(_)}Oe(1,6.9,7.62,S,.16),Oe(1,7.62,8.02,x,.12),tt(1,8.05,9.25,12,j,Y),Oe(1,9.3,10.05,he,.2),Oe(1,10.7,11.55,he,.28),tt(1,12.15,13.55,16,L,A);for(let m=be+.8;m<Te;m+=2.35)Oe(1,12.55,13.15,x,.04,-.01,m,m+.48);Oe(1,13.6,14.4,he,.22),Oe(1,14.9,15.75,he,.34),wt(1,15.75),Oe(1,18.55,19.5,he,.26),wt(1,19.5),Oe(1,22,22.65,he,.2);for(let m=be+2;m<Te;m+=3.6)Oe(1,18.3,18.38,v,0,.2,m,m+1.3);Oe(-1,3.15,3.98,x,.14);for(const m of[Pe-2.5,Pe+2.5])Oe(-1,3.4,3.68,v,.2,-.13,m,m+.34);Oe(-1,3.98,4.62,S,.3),Oe(-1,4.62,6.82,x,.2),Oe(-1,6.82,6.96,w,.34);for(let m=0;m<6;m++){const _=(Te-be)/6,T=be+m*_+.26,D=T+_-.52;Oe(-1,5.1,6.28,Y,.225,-.2,T,D);for(const H of[T,(T+D)/2,D])Oe(-1,5.06,6.32,j,.25,-.2,H-.035,H+.035)}for(const m of[8.2,12,15.8,19.55])Oe(-1,m-.85,m+.12,he,.22),Oe(-1,m+.75,m+.98,he,.12),m===12||m===19.55?wt(-1,m+.12):tt(-1,m+1.55,m+2.55,12,j,Y);Oe(-1,22.1,22.7,he,.2);for(const m of[-1,1])for(const _ of We)Oe(m,7.95,u-.1,he,.42,-.02,_-.19,_+.19);for(const m of We)Oe(1,5.12,7.95,S,.14,0,m-.17,m+.17);l(be,-3.1,2.62,3.14,mt.z0-1.7,mt.z0+.75,S),l(be,-3.12,3.14,4.92,mt.z0+.68,mt.z0+.72,A),l(-3.14,-3.12,3.14,4.92,mt.z0-.2,mt.z0+.72,A);for(let m=be+.1;m<=-3.1;m+=.7)l(m,m+.05,3.14,4.92,mt.z0+.7,mt.z0+.76,j);for(const m of[3.14,4.1,4.9])l(be,-3.09,m,m+.06,mt.z0+.7,mt.z0+.76,j);l(be,-3.05,4.96,5.08,mt.z0-.2,mt.z0+.82,x);for(const m of[-.9,6.1])d(m-.16,m+.16,0,Ne,mt.z0-.2,mt.z0+.14,S),m>0&&d(m-.58,m-.16,0,Ne,mt.z0-.2,mt.z0+.14,Ve);for(const m of[-1,1]){for(let _=be+1.4;_<Te;_+=2.3)l(_,_+.16,3.42,Ne,Math.min(m*4.75,m*ei),Math.max(m*4.75,m*ei),Ve);for(const _ of[6.4,8.3])l(be,Te,3.5,Ne,m*_-.08,m*_+.08,Ve);for(let _=be+2.2;_<Te-1;_+=4.6)for(const T of[5.7,9.1])l(_,_+1.35,3.37,3.42,m*T-.07,m*T+.07,v)}const Dt=new In({color:15332340,side:on,toneMapped:!1});l(be,Te,u-.12,u-.09,-2.15,2.15,Dt);for(let m=be;m<=Te;m+=2.325)l(m-.045,m+.045,u-.2,u-.12,-2.15,2.15,S);for(const m of[-2.15,0,2.15])l(be,Te,u-.2,u-.12,m-.05,m+.05,z);for(const m of[-1,1]){l(be,Te,u-.35,u-.08,Math.min(m*2.2,m*4.6),Math.max(m*2.2,m*4.6),he);for(let _=be+1;_<Te;_+=2.1)l(_,_+.18,u-.58,u-.35,Math.min(m*2.2,m*4.6),Math.max(m*2.2,m*4.6),he)}for(let m=1;m<t;m++){for(const _ of[mt.z0,mt.z1])c(m,ce,Ce,_-.14,_+.14);c(m,ce,mt.x0,mt.z0,mt.z1),c(m,mt.x1,Ce,mt.z0,mt.z1)}h.userData.visualRevision="ATRIO-R3";const V=Hi("#796253",[4,8]),R=Hi("#6b5d50",[8,2]),fe=Hi("#8d999a",[2,9]);V.roughness=.91,R.roughness=.88,fe.roughness=.86;for(const m of[V,R,fe])m.bumpMap=m.map,m.bumpScale=.025,m.userData.senatiAuthored=!0;const W=a("#0B3B8C",.46),me=a("#d5d1c9",.75),ie=Hi("#79746c",[6,2]);ie.bumpMap=ie.map,ie.bumpScale=.018;const He=new Wn({color:"#b8c7c8",roughness:.16,metalness:.04,transparent:!0,opacity:.55,depthWrite:!1,side:on,clearcoat:.45,ior:1.5,envMapIntensity:1.15}),E=wi(512,512,(m,_,T)=>{m.fillStyle="#b9b2a6",m.fillRect(0,0,_,T);let D=923;const H=()=>(D=Math.imul(D,1664525)+1013904223>>>0)/4294967296;for(let N=0;N<220;N++){const X=H()*_,O=H()*T;m.strokeStyle=N%3?"#827b7045":"#f5efe366",m.lineWidth=.7+H()*2,m.beginPath(),m.moveTo(X,O),m.lineTo(X+H()*10-5,O+40+H()*120),m.stroke()}fu(m,_,T,3500,["#b1a99d35","#eae5da32","#71695b18"],2),m.strokeStyle="#827a70",m.lineWidth=2.2,m.strokeRect(0,0,_,T),m.beginPath(),m.moveTo(_/2,0),m.lineTo(_/2,T),m.stroke(),m.strokeStyle="#e0d9cb",m.lineWidth=1,m.strokeRect(2,2,_-4,T-4)},{lit:!1,repeat:[(mt.x1-mt.x0)/1.2,(mt.z1-mt.z0)/1.2]});E.roughness=.42,E.metalness=.02,E.envMapIntensity=.95,E.bumpMap=E.map,E.bumpScale=.012,E.userData.senatiAuthored=!0;const U=new Ze(new Sn(n(mt.x1-mt.x0),s(mt.z1-mt.z0)),E);U.name="Atrio · porcelanato pulido de referencia",U.rotation.x=-Math.PI/2,U.position.set(n((mt.x0+mt.x1)/2),.093,0),U.receiveShadow=!0,h.add(U);for(const m of h.children){if(!m.isMesh||m===U)continue;const _=m.position;m.geometry.parameters;const T=_.x/n(1),D=_.z/s(1);T<mt.x0-.4||T>mt.x1+.4||Math.abs(D)>ei+.25||(m.material===re&&_.y>3.15?m.material=V:m.material===he&&_.y>7.5?m.material=R:m.material===ae&&_.y>3?m.material=fe:m.material===S&&_.y>3.8?m.material=W:m.material===x&&_.y>3.8?m.material=me:m.material===A&&_.y>3.1?m.material=He:m.material===Ve&&_.y>3.35&&_.y<e&&(m.material=ie),[V,R,fe,ie,W,me].includes(m.material)&&(m.receiveShadow=!0,m.castShadow=m.material!==me))}for(const[m,_,T,D,H]of[[mt.x0+3,u-4,0,220,22],[mt.x1-3,u-4,0,190,22],[mt.x0+2.7,3.15,0,55,9],[mt.x1-2.7,3.15,0,55,9]]){const N=new oo(16771795,D,H,2);N.position.set(n(m),_,s(T)),N.castShadow=!1,h.add(N)}const G=wi(64,64,(m,_,T)=>{const D=m.createLinearGradient(0,0,0,T);D&&(D.addColorStop(0,"#30251f40"),D.addColorStop(1,"#30251f00"),m.fillStyle=D,m.fillRect(0,0,_,T))});G.transparent=!0,G.depthWrite=!1,G.side=on;for(const m of[-1,1]){const _=new Ze(new Sn(n(mt.x1-mt.x0),s(.8)),G);_.rotation.x=-Math.PI/2,_.rotation.z=m===1?0:Math.PI,_.position.set(n((mt.x0+mt.x1)/2),.096,s(m*(mt.z1-.4))),h.add(_)}for(const m of h.children)m.isMesh&&m.material===Dt&&(m.material=new In({color:16050648,side:on,toneMapped:!1}));const C=[];function B(m,_,T,D,H={}){return m.userData.hallAction={kind:_,title:T,body:D,...H},C.push(m),m}function se(m){return wi(512,1024,(_,T,D)=>{_.fillStyle=m?"#ae2026":"#15191d",_.fillRect(0,0,T,D),_.fillStyle="#edf2f5",_.fillRect(24,24,464,118),_.fillStyle=m?"#b21f26":"#1a2838",_.textAlign="center",_.font="900 52px Arial",_.fillText(m?"BEBIDAS":"SNACKS",256,100),_.fillStyle="#111c25",_.fillRect(32,158,350,620);const H=["#da3838","#3e92cf","#f2bb45","#6aae55","#e4e2d1","#a65aaa"];for(let N=0;N<4;N++){for(let X=0;X<3;X++){const O=46+X*110,ne=180+N*148;_.fillStyle=H[(N*3+X)%6],_.fillRect(O,ne,76,98),_.fillStyle="#ffffffbd",_.fillRect(O+10,ne+32,56,24),_.fillStyle="#111a22",_.font="bold 18px Arial",_.fillText(String(N*3+X+1),O+38,ne+88)}_.fillStyle="#89949a",_.fillRect(37,292+N*148,337,6)}_.fillStyle="#8496a22b",_.fillRect(32,158,350,620),_.fillStyle="#242c32",_.fillRect(395,198,91,230),_.fillStyle="#63d7a6",_.fillRect(407,215,67,48),_.fillStyle="#f0f3f4";for(let N=0;N<9;N++)_.fillRect(408+N%3*23,290+Math.floor(N/3)*24,16,16);_.fillStyle="#090e12",_.fillRect(88,831,335,115),_.fillStyle="#8a9499",_.fillRect(96,831,318,13),_.fillStyle="#eef2f3",_.font="bold 26px Arial",_.fillText("RECOGE AQUÍ",256,991)})}for(const m of h.children.slice())if(m.isMesh)if(m.name==="Máquina Coca-Cola"||m.name==="Máquina de snacks"){const _=m.name==="Máquina Coca-Cola",T=se(_);m.material=new hn({map:T.map,emissiveMap:T.map,emissive:16777215,emissiveIntensity:.65,roughness:.34,metalness:.1,side:on}),m.name=_?"Máquina Coca-Cola":"Máquina de snacks";const D=new Ze(_?new fn(.055,.055,.18,10):new mi(.12,.16,.045),a(_?"#247bbc":"#e3ad34",.53));D.visible=!1,D.position.copy(m.position),D.position.x-=.12,D.position.y=.4,h.add(D);let H=0;B(m,"vending",_?"Comprar bebida":"Comprar snack","Elige un producto con créditos virtuales.",{machine:_?"drink":"snack",use:()=>{const N=++H;D.visible=!0;const X=performance.now();function O(ne){if(N!==H)return;const ge=Math.min(1,(ne-X)/420);D.position.y=.68-.35*ge,D.rotation.z=ge*.85,ge<1?requestAnimationFrame(O):setTimeout(()=>{N===H&&(D.visible=!1)},1200)}requestAnimationFrame(O)}})}else m.name==="Roll-up ETI SENATI"?B(m,"brochure","Tomar folleto ETI","Recoge o devuelve un folleto de orientación académica."):(m.name==="Roll-up Dale play 1"||m.name==="Roll-up Dale play 2")&&B(m,"activity","Reto tecnológico","Completa una pregunta sobre redes o programación.",{activity:m.name.endsWith("1")?"network":"code"});const $=wi(256,512,(m,_,T)=>{m.clearRect(0,0,_,T),m.fillStyle="#285c39",m.fillRect(83,40,90,78),m.fillStyle="#548e49",m.fillRect(44,115,168,168),m.fillRect(18,131,42,167),m.fillRect(196,131,42,167),m.fillStyle="#273b3c",m.fillRect(73,280,46,165),m.fillRect(137,280,46,165),m.fillStyle="#b12329",m.fillRect(26,460,204,38)});$.transparent=!0,$.alphaTest=.4,$.depthWrite=!0;for(const m of[.85,1.46]){const _=p("+x",-6.1,1.03,m,.58,2.06,$,"Figura promocional del atrio");B(_,"activity","Reto de orientación","Pon a prueba lo que sabes del campus.",{activity:"orientation"})}const ue=p("+x",-6.41,1.35,6.6,.31,.4,ac(.31,.4,!1),"Folleto ETI manipulable");return B(ue,"brochure","Recoger folleto del exhibidor","Puedes recogerlo y devolverlo.",{use:m=>{ue.visible=!m}}),h.userData.hallActions=C,h}function R2(i,e){const{sx:t,sz:n,root:s,M:r,surface:o,box:a,rail:h,stairs:u,ramp:l,tree:c,planter:d,bench:f,collisions:p}=e,v=pe=>pe/t,x=pe=>pe/n,g=i.frontX+3.6*t,S=i.baseX,b=i.z0-1*n,y=i.z1+1*n,z=(pe,Re,Ne,Qe,Le,je=0,ht="brick")=>o(pe,v((Re+Ne)/2),x((Qe+Le)/2),v(Ne-Re),x(Le-Qe),je,ht);z("Atrio posterior elevado V20",S,g,b,y);const I=3.4*n,j=3.6*n,L=3.6;u("Escalera posterior hacia estacionamiento",v(g+L/2),x(I),j,L,-1.15,0,Math.PI/2);const w=1.85,A=.38,Y=g+w/2+.18,ee=Y+w+A,re=Math.min(y-2.1,20*n),he=re-8,ae=(re+he)/2;l("Rampa posterior superior",v(Y),x(ae),w,re-he,-.575,0,Math.PI),l("Rampa posterior inferior",v(ee),x(ae),w,re-he,-1.15,-.575,0),z("Descanso intermedio de rampas",Y-w/2-.06,ee+w/2+.06,he-1.85,he,-.575),z("Descanso superior de rampa",g,Y+w/2+.06,re,re+1.85),z("Descanso inferior hacia estacionamiento",ee-w/2-.08,ee+w/2+.08,re,re+1.85,-1.15);const _e=[[b,I-j/2-.12],[I+j/2+.12,re-.08],[re+1.93,y]];for(const[pe,Re]of _e)Re-pe<.25||(a(s,.24,.62,Re-pe,g-.12,.31,(pe+Re)/2,r.blue,!0),a(s,.28,.06,Re-pe,g-.12,.65,(pe+Re)/2,r.white),h(s,[g-.12,.68,pe],[g-.12,.68,Re]),a(s,.04,.045,Re-pe,g-.12,1.18,(pe+Re)/2,r.steel));function Ve(pe,Re,Ne){const Qe=i.frontX+.2,Le=g-1.2*t,je=Re*i.leftBlockZ/9.5,ht=Ne*i.leftBlockZ/9.5,Ie=.12;z(pe,Qe+Ie,Le-Ie,je+Ie,ht-Ie,.025,"grass");for(const[le,ce,Ue,ye]of[[Qe,Qe+Ie,je,ht],[Le-Ie,Le,je,ht],[Qe+Ie,Le-Ie,je,je+Ie],[Qe+Ie,Le-Ie,ht-Ie,ht]]){const Ce=a(s,ce-le,.1,ye-Ue,(le+ce)/2,.05,(Ue+ye)/2,r.white,!0);Ce.name="Bordillo blanco · "+pe;const dt=a(s,ce-le,.025,ye-Ue,(le+ce)/2,.0125,(Ue+ye)/2,r.blue,!0);dt.name="Zócalo azul · "+pe}}Ve("Césped superior frente al bloque blanco",7.1,11.9),Ve("Césped superior al costado del portal",-1.65,.75);for(const pe of[b+2.05,y-2.05]){const Re=g-1.25*t;d(v(Re),x(pe),1.45,2.4,0),pe>0&&c(v(Re),x(pe),.02,!0,!1,3);const Ne=pe>0?pe-3.1:pe+3.1;Math.abs(Ne-I)>j/2+1.8&&f(v(g-1.45),x(Ne),Math.PI/2)}return{edge:g,center:I,rHigh:re,rLow:he,uX:Y,lX:ee}}const rr=(i,e,t)=>Math.max(e,Math.min(t,i));function C2({halfX:i=15,halfZ:e=7,goalHalf:t=1.65,duration:n=180}={}){const s={active:!1,team:0,score:[0,0],remaining:n,ball:{x:0,y:.13,z:0,vx:0,vy:0,vz:0},shots:0,passes:0,goals:0,finished:!1,cooldown:0,request:0};function r(){Object.assign(s.ball,{x:0,y:.13,z:0,vx:0,vy:0,vz:0}),s.cooldown=.75}function o(u=0){Object.assign(s,{active:!0,team:u===1?1:0,score:[0,0],remaining:n,shots:0,passes:0,goals:0,finished:!1,request:0}),r()}function a(u,l,c,d=.5,f=!1){const p=s.ball,v=Math.hypot(l,c);if(!s.active||s.finished||s.cooldown>0||!v||Math.hypot(u.x-p.x,u.z-p.z)>1.55||p.y>.65)return!1;const x=f?7:7+rr(d,0,1)*12;return p.vx=l/v*x,p.vz=c/v*x,p.vy=f?.35:1.5+d*1.1,s.cooldown=.28,u.human&&(f?s.passes++:s.shots++),!0}function h(u,l){if(!s.active||s.finished)return null;if(u=rr(u,0,.035),s.remaining=Math.max(0,s.remaining-u),s.cooldown=Math.max(0,s.cooldown-u),s.request=Math.max(0,s.request-u),!s.remaining)return s.finished=!0,"finish";const c=s.ball;if(l&&s.cooldown===0&&c.y<.35&&Math.hypot(c.vx,c.vz)<3.8&&Math.hypot(l.x-c.x,l.z-c.z)<.9){const f=rr(l.x+l.dx*.65,-i+.15,i-.15),p=rr(l.z+l.dz*.65,-e+.15,e-.15);c.vx+=(f-c.x)*u*35,c.vz+=(p-c.z)*u*35}c.vy-=9.81*u,c.y+=c.vy*u,c.y<.13&&(c.y=.13,c.vy=Math.abs(c.vy)>.7?-c.vy*.36:0),c.x+=c.vx*u,c.z+=c.vz*u;const d=Math.exp(-(c.y<.15?1.75:.22)*u);if(c.vx*=d,c.vz*=d,Math.abs(c.x)>=i&&Math.abs(c.z)<t&&c.y<1.65){const f=c.x>0?0:1;return s.score[f]++,f===s.team&&s.goals++,r(),"goal"}return Math.abs(c.x)>i&&(c.x=Math.sign(c.x)*i,c.vx*=-.62),Math.abs(c.z)>e&&(c.z=Math.sign(c.z)*e,c.vz*=-.62),null}return{state:s,start:o,kick:a,step:h,reset:r}}function P2(i,e,t,{halfX:n,halfZ:s,goalHalf:r,ground:o}){const a=C2({halfX:n,halfZ:s,goalHalf:r}),h=a.state,u=Ie=>new i.MeshStandardMaterial({color:Ie,roughness:.88}),l=u("#eeede5"),c=u("#242d34"),d=u("#b88f70"),f=[u("#2355a1"),u("#dddcd2")],p=new i.Mesh(new i.SphereGeometry(.13,16,12),l);p.name="Balón físico R22",p.castShadow=!0,e.add(p);const v=new i.InstancedMesh(new i.IcosahedronGeometry(.033,0),c,12),x=new i.Object3D;for(let Ie=0;Ie<12;Ie++){const le=1-2*(Ie+.5)/12,ce=Ie*2.399963,Ue=Math.sqrt(1-le*le);x.position.set(Math.cos(ce)*Ue*.12,le*.12,Math.sin(ce)*Ue*.12),x.updateMatrix(),v.setMatrixAt(Ie,x.matrix)}v.instanceMatrix.needsUpdate=!0,p.add(v);const g=[],S=new i.BoxGeometry(1,1,1),b=new i.SphereGeometry(.15,10,8);function y(Ie,le,ce,Ue,ye,Ce,dt,Nt,Z){const Fe=new i.Mesh(le,ce);Fe.position.set(Ue,ye,Ce),Fe.scale.set(dt,Nt,Z),Fe.castShadow=!0,Ie.add(Fe)}for(let Ie=0;Ie<4;Ie++){const le=Ie<2?0:1,ce=new i.Group;ce.name="Futbolista NPC "+(Ie+1),ce.userData.photoReference="CAFETERIA-R13",e.add(ce),y(ce,S,f[le],0,1.05,0,.35,.53,.23),y(ce,b,d,0,1.48,0,1,1,1);const Ue=[];for(const ye of[-1,1]){const Ce=new i.Group;Ce.position.set(ye*.1,.79,0),Ce.userData.photoReference="CAFETERIA-R13",ce.add(Ce),y(Ce,S,c,0,-.35,0,.16,.7,.16),Ue.push(Ce),y(ce,S,d,ye*.24,1.02,0,.12,.42,.13)}g.push({g:ce,legs:Ue,team:le,x:(le===0?-1:1)*n*.48,z:(Ie%2?1:-1)*s*.55})}let z,I=null,j=0,L=!1,w=0,A=null,Y="",ee=!1,re,he,ae=!0;function _e(Ie){try{he??(he=new(window.AudioContext||window.webkitAudioContext)),he.resume().catch(()=>{});const le=he.createOscillator(),ce=he.createGain(),Ue=he.currentTime;le.type=Ie==="kick"?"triangle":"sine",le.frequency.setValueAtTime(Ie==="kick"?120:Ie==="goal"?620:880,Ue),le.frequency.exponentialRampToValueAtTime(Ie==="kick"?55:430,Ue+.18),ce.gain.setValueAtTime(.04,Ue),ce.gain.exponentialRampToValueAtTime(.001,Ue+.2),le.connect(ce),ce.connect(he.destination),le.start(Ue),le.stop(Ue+.21)}catch{}}const Ve=Ie=>({x:Ie.x-t.x,z:Ie.z-t.z,dx:-Math.sin(Ie.yaw||0),dz:-Math.cos(Ie.yaw||0),human:!0}),pe=Ie=>!!Ie&&Math.abs(Ie.x-t.x)<n+.65&&Math.abs(Ie.z-t.z)<s+.65&&Ie.floor===0;function Re(){if(!z)return;z.hidden=!h.active;const Ie=Math.ceil(h.remaining);z.textContent="FÚTBOL LOCAL · "+(h.team===0?"AZUL":"BLANCO")+"   "+h.score[0]+" – "+h.score[1]+"   "+Math.floor(Ie/60)+":"+String(Ie%60).padStart(2,"0")+(ae?`
`+(h.finished?"Partido terminado · E para salir":"Clic izq. disparar · clic der. cargar · Q pase · R pedir pase · Tab datos · E salir")+`
Tiros `+h.shots+" · Pases "+h.passes+" · Goles de equipo "+h.goals+(L?" · Potencia "+Math.round(Math.min(1,(performance.now()-w)/1e3)*100)+"%":"")+(Y?`
`+Y:""):"")}function Ne(Ie,le){a.start(Ie),I=null,j=0,Y="Partido contra NPC",re=le,ee=!1,L=!1,z||(z=document.createElement("div"),z.setAttribute("role","status"),z.style.cssText="position:fixed;top:100px;left:50%;transform:translateX(-50%);max-width:80vw;white-space:pre-line;text-align:center;background:#10243bed;color:#fff;border:1px solid #426795;border-radius:10px;padding:9px 15px;font:600 12px/1.55 system-ui;pointer-events:none;z-index:9997",document.body.append(z)),_e("whistle"),Re()}function Qe(){h.active=!1,L=!1,A=null,I=null,Re()}function Le(Ie,le=!0){if(!h.active||!A)return!1;const ce=Ie.toLowerCase();if(!["q","r","tab","e"].includes(ce))return!1;if(!le)return!0;if(ce==="e")return Qe(),!0;if(ce==="tab")return ae=!ae,Re(),!0;if(h.finished)return!0;const Ue=Ve(A);if(ce==="q"){const ye=g.filter(Ce=>Ce.team===h.team).sort((Ce,dt)=>Math.hypot(Ce.x-Ue.x,Ce.z-Ue.z)-Math.hypot(dt.x-Ue.x,dt.z-Ue.z))[0];a.kick(Ue,ye.x-Ue.x,ye.z-Ue.z,.35,!0)&&_e("kick")}return ce==="r"&&(h.request=2,Y="Pase solicitado"),!0}function je(Ie,le){if(!h.active||!A)return!1;if(Ie===2)return le?(L=!0,w=performance.now()):L=!1,!0;if(Ie===0&&le){const ce=Ve(A),Ue=L?Math.min(1,(performance.now()-w)/1e3):.48;return a.kick(ce,ce.dx,ce.dz,Ue)&&(_e("kick"),Y="Disparo"),L=!1,!0}return!1}function ht(Ie,le){if(h.active&&!pe(le)&&Qe(),!h.active){p.position.set(t.x,o+.13,t.z);for(const ye of g)ye.g.position.set(t.x+ye.x,o,t.z+ye.z);return}A=le;const ce=I===null?0:Math.min(.1,Math.max(0,(Ie-I)/1e3));I=Ie,j+=ce;const Ue=Ve(le);for(;j>=1/60;){j-=1/60;const ye=a.step(1/60,Ue);ye==="goal"&&(Y="¡Gol!",_e("goal")),ye==="finish"&&(Y="Partido finalizado",_e("whistle"),ee||(ee=!0,re==null||re(h.score[h.team]>h.score[1-h.team]?3:1)));for(const Ce of g){if(h.finished)continue;const dt=h.ball,Nt=Math.hypot(Ce.x-dt.x,Ce.z-dt.z);let Z=dt.x+(Ce.team===0?-.4:.4),Fe=dt.z+(Ce.z>0?.4:-.4);Nt>n*.7&&(Z=dt.x*.4+(Ce.team===0?-n*.3:n*.3),Fe=Ce.z>0?s*.45:-s*.45);const be=Z-Ce.x,Te=Fe-Ce.z,Pe=Math.hypot(be,Te)||1,Oe=Ce.team===h.team?1.85:2,We=Math.hypot(Ce.x-Ue.x,Ce.z-Ue.z);We>.6&&(Ce.x=rr(Ce.x+be/Pe*Oe/60,-n+.4,n-.4),Ce.z=rr(Ce.z+Te/Pe*Oe/60,-s+.4,s-.4)),Ce.g.rotation.y=Math.atan2(be,Te),Nt<.85&&Math.hypot(dt.vx,dt.vz)<2.2&&We>1&&(Ce.team===h.team&&h.request>0?(a.kick(Ce,Ue.x-Ce.x,Ue.z-Ce.z,.3,!0),h.request=0):(Ce.team!==h.team||We>2)&&a.kick(Ce,(Ce.team===0?n:-n)-Ce.x,-Ce.z,.65))}}p.position.set(t.x+h.ball.x,o+h.ball.y,t.z+h.ball.z),p.rotation.x+=h.ball.vz*ce/.13,p.rotation.z-=h.ball.vx*ce/.13;for(const ye of g)ye.g.position.set(t.x+ye.x,o,t.z+ye.z),ye.legs[0].rotation.x=h.finished?0:.35*Math.sin(Ie*.009),ye.legs[1].rotation.x=-ye.legs[0].rotation.x;Re()}return{sim:a,inside:pe,start:Ne,leave:Qe,input:Le,pointer:je,update:ht,get active(){return h.active}}}function Lx(i,e,t){const n=o=>{o.preventDefault(),o.stopImmediatePropagation()},s=o=>{var h;const a=i();!(a!=null&&a.active)||!e()||/INPUT|TEXTAREA|SELECT/.test(((h=o.target)==null?void 0:h.tagName)||"")||a.input(o.key,!o.repeat)&&n(o)},r=o=>{const a=i();a!=null&&a.active&&e()&&o.target===t&&document.pointerLockElement===t&&a.pointer(o.button,o.type==="pointerdown")&&n(o)};window.addEventListener("keydown",s,!0),window.addEventListener("pointerdown",r,!0),window.addEventListener("pointerup",r,!0),window.addEventListener("contextmenu",o=>{var a;(a=i())!=null&&a.active&&e()&&o.target===t&&o.preventDefault()},!0)}const D2=Object.freeze({start:63,end:116,anchorX:14,anchorZ:2.5,roadZ:-25.2,roadWidth:7.4,fieldX:86,fieldZ:-39,fieldLength:30,fieldWidth:14,ground:-1.15,gateX:74.5,gateWidth:2.4});function I2({root:i,X:e,Z:t,group:n,box:s,beam:r,surface:o,mat:a,board:h,collisions:u,leafGeo:l,boxGeo:c,M:d}){var $,ue;const f=D2,p=f.ground,v=n("Vía principal y campo deportivo R22");v.userData.photoReference="CAFETERIA-R13",v.userData.visualRevision="SPORTS-R22";const x=m=>e(f.anchorX-m),g=m=>t(f.anchorZ-m),S=(m,_,T,D,H,N,X)=>o(m,f.anchorX-_,f.anchorZ-T,D,H,N,X);v.userData.layoutRevision="SPORTS-STAIRS-R22.5";const b=a("#174a98",.94),y=a("#938a7d",.96),z=a("#d9dad3",.94),I=a("#303b3d",.88,.22),j=a("#dba440",.9),L=a("#a5a7a0",.96);a("#568448",.96);const w=a("#4b773e",.96),A=a("#796348",.97),Y=a("#375f38",.96),ee=a("#bd4b30",.92),re=a("#858e91",.5,.5);for(const m of[y,b,L,z])m.userData.senatiSurface="concrete";I.userData.senatiSurface="metal",A.userData.senatiSurface="bark";const he=new ln;function ae(m,_,T,D,H,N,X,O,ne=!1,ge=v){const we=s(ge,e(_),T,t(D),x(H),N,g(X),O,ne);return we.name=m,we}function _e(m,_,T=.025,D=I,H=v){return r(H,[x(m[0]),m[1],g(m[2])],[x(_[0]),_[1],g(_[2])],T,D)}function Ve(m,_,T,D=c,H=v){const N=new Mn(D,T,_.length);N.name=m;for(let X=0;X<_.length;X++){const[O,ne,ge,we,De,rt,kt=0]=_[X],yt=H===i.getObjectByName("Relieve distante vía lateral R21");he.position.set(yt?e(O):x(O),ne,yt?t(ge):g(ge)),he.scale.set(we,De,rt),he.rotation.set(0,kt,0),he.updateMatrix(),N.setMatrixAt(X,he.matrix)}return N.instanceMatrix.needsUpdate=!0,N.computeBoundingSphere(),N.castShadow=N.receiveShadow=!0,H.add(N),N}function pe(m,_,T,D,H={}){const N=new Ft;N.name=m,N.position.set(x(_),p,g(T)),N.userData.campusAction={kind:"info",title:m,body:D,range:1.6,priority:-2,...H},v.add(N)}S("Terreno de conexión R22",89.5,-31.75,53,50.5,p-.015,"road"),S("Prolongación vía principal R22",89.5,f.roadZ,53,7.4,p,"road"),S("Enlace desde escaleras azules R22.4",61.65,f.roadZ,2.7,1.65,p,"road"),S("Vereda campo R22",89.5,-30,53,2.2,p+.12,"concrete"),S("Vereda académica R22",93.5,-20.1,45,2,p+.12,"concrete"),S("Explanada de concreto junto al campo R22.5",66.8,-34.3,6.7,6.3,p+.12,"concrete"),S("Jardines académicos R22",93.5,-17.9,45,2.4,p+.12,"grass");const Re=[];for(let m=63;m<116;m+=2.5)for(const _ of[-28.9,-21.5])(_===-28.9||m>=71)&&Re.push([m+Math.min(2.5,116-m)/2,p+.06,_,e(Math.min(2.5,116-m)),.12,t(.14)]);Ve("Bordillos amarillos R22",Re,j);for(let m=0;m<8;m++)ae("Paso peatonal pintado R22",2.2,.008,.45,79,p+.025,-28.1+m*.83,z);for(let m=0;m<5;m++)ae("Reparación discreta pavimento",.85,.009,.61,68+m*9,p+.024,-25.9+m%2*.65,L),ae("Registro de drenaje R22",.53,.012,.38,69+m*9,p+.145,-29.75,I);const Ne=n("Campo de fútbol SENATI R22");Ne.userData.photoReference="CAFETERIA-R13",Ne.userData.visualRevision="FOOTBALL-R22",S("Campo de fútbol · césped deportivo R22",86,-39,32,16,p+.035,"grass");const Qe=[];for(let m=0;m<5;m++)Qe.push([73.2+m*6.4,p+.05,-39,e(3.18),.009,t(15.8)]);Ve("Franjas césped deportivo",Qe,w,c,Ne);function Le(m,_,T,D){ae("Línea blanca campo",T,.009,D,m,p+.066,_,z,!1,Ne)}for(const m of[71,101])Le(m,-39,.075,14);for(const m of[-46,-32])Le(86,m,30,.075);Le(86,-39,.075,14);const je=new Ze(new xr(1.85,1.92,48),z);je.rotation.x=-Math.PI/2,je.position.set(x(86),p+.072,g(-39)),je.scale.set(e(1),t(1),1),Ne.add(je);for(const m of[-1,1]){const _=86+m*15,T=_+m*.85;Le(_-m*3.2,-39,.075,6.1);for(const O of[-42.05,-35.95])Le(_-m*1.6,O,3.2,.075);Le(_-m*2.2,-39,.13,.13);const D=new Ft;D.name="Portería con red 3D",D.userData.photoReference="CAFETERIA-R13",Ne.add(D);for(const O of[-40.65,-37.35])_e([_,p+.06,O],[_,p+1.71,O],.035,z,D),_e([_,p+1.71,O],[T,p+1.45,O],.025,z,D),_e([T,p+.06,O],[T,p+1.45,O],.025,z,D);_e([_,p+1.71,-40.65],[_,p+1.71,-37.35],.035,z,D);const H=[],N=(O,ne)=>H.push(x(O[0]),O[1],g(O[2]),x(ne[0]),ne[1],g(ne[2]));for(let O=0;O<=16;O++){const ne=-40.65+O*3.3/16;N([_,p+1.71,ne],[T,p+1.45,ne]),N([T,p+1.45,ne],[T,p+.06,ne])}for(let O=0;O<8;O++){const ne=p+.08+O*.195;N([T,ne,-40.65],[T,ne,-37.35]);for(const ge of[-40.65,-37.35])N([_,ne,ge],[T,ne,ge])}const X=new Qt;X.setAttribute("position",new Ot(H,3)),D.add(new mr(X,new Us({color:"#e4e3d9",transparent:!0,opacity:.85})))}function ht(m,_){const T=Math.hypot(_[0]-m[0],_[1]-m[1]),D=(_[0]-m[0])/T,H=(_[1]-m[1])/T,N=Math.abs(D)>.5;ae("Muro amarillo perimetral campo",N?T:.17,.58,N?.17:T,(m[0]+_[0])/2,p+.29,(m[1]+_[1])/2,j,!0,Ne);const X=[],O=(De,rt,kt,yt,ft,Ht)=>X.push(x(De),rt,g(kt),x(yt),ft,g(Ht));for(let De=0;De<=Math.ceil(T/.19);De++){const rt=Math.min(T,De*.19),kt=m[0]+D*rt,yt=m[1]+H*rt;O(kt,p+.58,yt,kt,p+3.55,yt)}for(let De=p+.58;De<=p+3.56;De+=.19)O(m[0],De,m[1],_[0],De,_[1]);const ne=new Qt;ne.setAttribute("position",new Ot(X,3));const ge=new mr(ne,new Us({color:"#293436"}));ge.name="Malla metálica campo",Ne.add(ge);const we=[];for(let De=0;De<=Math.ceil(T/2.4);De++){const rt=Math.min(T,De*2.4);we.push([m[0]+D*rt,p+1.8,m[1]+H*rt,.065,3.6,.065])}Ve("Postes del cerramiento",we,I,c,Ne);for(const De of[p+.62,p+3.55])_e([m[0],De,m[1]],[_[0],De,_[1]],.026,I,Ne)}const Ie=f.gateX-f.gateWidth/2,le=f.gateX+f.gateWidth/2;ht([70,-47],[102,-47]),ht([70,-47],[70,-31]),ht([102,-47],[102,-31]),ht([70,-31],[Ie,-31]),ht([le,-31],[102,-31]);const ce=n("Portón deportivo abierto R22",x(Ie),p,g(-31));ce.userData.photoReference="CAFETERIA-R13";const Ue=new Ft;Ue.userData.photoReference="CAFETERIA-R13",ce.add(Ue),Ue.rotation.y=3*Math.PI/2;const ye=e(f.gateWidth);for(let m=0;m<=12;m++)s(Ue,.035,2.65,.035,ye*m/12,1.325,0,I);for(const m of[.08,1.25,2.65])s(Ue,ye,.06,.055,ye/2,m,0,I);const Ce={x0:x(Ie)-.06,x1:x(Ie)+.06,z0:g(-31),z1:g(-31)+ye},dt={x0:x(le),x1:x(Ie),z0:g(-31)-.06,z1:g(-31)+.06};u.push(Ce);let Nt=Math.PI/2,Z=null,Fe=!1;function be(m,_){var H;const T=!_||_.floor!==0||Math.hypot(_.x-x(f.gateX),_.z-g(-31))<3.5||((H=_.peers)==null?void 0:H.some(N=>N.floor===0&&Math.hypot(N.x-x(f.gateX),N.z-g(-31))<3.5)),D=Z===null?.03:Math.min(.08,Math.max(0,(m-Z)/1e3));if(Z=m,Nt=dr.clamp(Nt+(T?1:-1)*D*4,0,Math.PI/2),Ue.rotation.y=Math.PI+Nt,T&&Fe){const N=u.indexOf(dt);N>=0&&u.splice(N,1),Fe=!1}else!T&&Nt<.03&&!Fe&&(u.push(dt),Fe=!0)}ce.userData.updateGate=be,S("Acceso al campo deportivo R22",f.gateX,-30.8,2.3,1.6,p+.035,"concrete");const Te=[];for(let m=0;m<13;m++){const _=70.4+m*2.45;Math.abs(_-f.gateX)<1.65||(Te.push([_,p+.48,-29.4,1,1,1]),u.push({x0:x(_)-.09,x1:x(_)+.09,z0:g(-29.4)-.09,z1:g(-29.4)+.09}))}Ve("Bolardos cilíndricos amarillos R22",Te,j,new fn(.078,.095,.96,12)),pe("Jugar fútbol · E",f.gateX,-32.15,"Partido de tres minutos contra NPC. Elige equipo. El portón se abre automáticamente al acercarte.",{football:!0,range:2});const Pe=n("Punto de llegada campo R22.2",x(62.3),p,g(-25.2));Pe.userData.visualOnly=!0,Pe.userData.photoReference="CAFETERIA-R13";const Oe=n("Señal de acceso al campo R22.2",x(74.5),p,g(-28.2));Oe.userData.photoReference="CAFETERIA-R13",s(Oe,.08,1.65,.08,0,.825,0,I),h(Oe,`CAMPO DE FÚTBOL
↑ ACCESO`,2.15,.66,0,1.78,0,"#174a98");const We=n("Señal junto a escaleras azules R22.4",x(64.2),p,g(-28));We.userData.photoReference="CAFETERIA-R13",s(We,.075,1.55,.075,0,.775,0,I),h(We,"CAMPO DE FÚTBOL →",2.15,.46,0,1.67,0,"#174a98",Math.PI/2);const tt=P2(x2,Ne,{x:x(86),z:g(-39)},{halfX:e(15),halfZ:t(7),goalHalf:t(1.65),ground:p+.06});i.userData.football=tt,S("Patio posterior talleres deportivos R22",86,-51.8,38,8.2,p,"road");for(let m=0;m<3;m++){const _=74+m*12,T=10.8,D=7,H=-53,N=3.9+m*.2,X=H+D/2,O=H-D/2,ne=n("Taller industrial R22 "+(m+1));ne.userData.photoReference="CAFETERIA-R13",ae("Muro posterior taller",T,N,.22,_,p+N/2,O,y,!0,ne);for(const rt of[-1,1])ae("Muro lateral taller",.22,N,D,_+rt*T/2,p+N/2,H,y,!0,ne),ae("Paño frontal taller",T/2-1,N,.22,_+rt*(T/4+.5),p+N/2,X,z,!0,ne),ae("Columna azul taller",.23,N,.3,_+rt*(T/2-.15),p+N/2,X+.03,b,!0,ne),ae("Ventanal horizontal taller",T/2-1.5,1.02,.045,_+rt*(T/4+.5),p+2.63,X+.13,d.glass,!1,ne);const ge=.27,we=Math.tan(ge)*e(T/2);for(const rt of[-1,1]){const kt=ae("Cubierta metálica a dos aguas",T/2/Math.cos(ge)+.18,.12,D+.4,_+rt*T/4,p+N+we/2,H,y,!1,ne);kt.rotation.z=rt*ge;for(let yt=0;yt<15;yt++){const ft=ae("Nervadura cubierta",T/2/Math.cos(ge),.025,.035,_+rt*T/4,p+N+we/2+.075,H-D/2+yt*D/14,re,!1,ne);ft.rotation.z=rt*ge}}const De=new bi;De.moveTo(-e(T/2),0),De.lineTo(e(T/2),0),De.lineTo(0,we),De.closePath();for(const rt of[X,O]){const kt=new Ze(new so(De),new hn({color:"#b9b1a2",roughness:.96,side:on}));kt.position.set(x(_),p+N,g(rt)),kt.name="Tímpano taller industrial",ne.add(kt)}ae("Dintel superior taller",2.1,N-2.6,.26,_,p+(N+2.6)/2,X,b,!1,ne),S("Recepción taller "+(m+1),_,H,T-.35,D-.35,p,"concrete");for(const rt of[-1,1]){ae("Mesa de trabajo provisional",1.45,.12,.72,_+rt*2,p+.9,H+.5,L,!0,ne);for(const kt of[-.6,.6])for(const yt of[-.25,.25])ae("Pata mesa taller",.055,.84,.055,_+rt*2+kt,p+.42,H+.5+yt,I,!1,ne);ae("Armario técnico provisional",.8,1.8,.48,_+rt*3,p+.9,H-2.5,b,!0,ne)}pe("Taller industrial "+(m+1),_,X-.8,"Área de formación técnica provisional. La distribución interior no está confirmada por las fotografías.")}const wt=n("Edificación académica azul y blanca R22");wt.userData.photoReference="CAFETERIA-R13",S("Acceso académico vía principal R22",100,-16.8,25,3.4,p+.12,"concrete");const Dt=-15,V=-6.5;ae("Muro beige longitudinal R22",27,5.6,.26,91.5,p+2.8,Dt,y,!0,wt);for(const m of[107.2,113.8])ae("Columna alta azul SENATI R22",.48,6.2,.7,m,p+3.1,Dt-.25,b,!0,wt);for(const m of[107.95,113.05])ae("Paño blanco académico R22",1.5,3.2,.22,m,p+1.6,Dt,z,!0,wt),ae("Vidrio académico R22",1.35,2.3,.055,m,p+1.5,Dt-.14,d.glass,!1,wt);ae("Volumen superior acceso",7.3,2.25,8.5,110.5,p+4.35,(Dt+V)/2,z,!1,wt),ae("Cubierta entrada académica",7.6,.22,8.7,110.5,p+5.6,(Dt+V)/2,b,!1,wt),ae("Muro posterior recepción",7.3,3.25,.24,110.5,p+1.625,V,y,!0,wt);for(const m of[106.9,114.1])ae("Muro lateral recepción",.23,3.25,8.4,m,p+1.625,(Dt+V)/2,y,!0,wt);S("Recepción académica R22",110.5,-10.75,7,8.1,p+.12,"tile"),h(wt,"SENATI",e(5.8),.72,x(110.5),p+3.7,g(Dt-.36),"#174a98",0).name="Letrero SENATI R22",h(wt,`SENATI
TECNOLOGÍA Y
FORMACIÓN`,e(1.75),3.2,x(88),p+2.5,g(Dt-.15),"#174a98",0).name="Banner institucional vía principal R22",pe("Información académica R22",110.5,-14,"Recepción académica recreada. Las aulas no visibles no se han modelado.");const R=i.getObjectByName("Relieve distante vía lateral R21");if(R){let H=function(O,ne){const ge=(O-135)/92,we=Math.sin(Math.PI*Math.min(1,Math.max(0,ge)));return Math.max(0,we*(22+10*Math.sin(ne*.035)+7*Math.cos(ne*.061)+3*Math.sin(ne*.115)))};for(const O of[...R.children])R.remove(O),($=O.geometry)==null||$.dispose(),(ue=O.material)==null||ue.dispose();R.position.set(0,-1.3,0);const m=[],_=[],T=18,D=60;for(let O=0;O<=T;O++)for(let ne=0;ne<=D;ne++){const ge=135+O*92/T,we=-130+ne*260/D;if(m.push(e(ge),H(ge,we),t(we)),O<T&&ne<D){const De=O*(D+1)+ne;_.push(De,De+D+1,De+1,De+1,De+D+1,De+D+2)}}const N=new Qt;N.setAttribute("position",new Ot(m,3)),N.setIndex(_),N.computeVertexNormals(),R.add(new Ze(N,new hn({color:"#78828e",roughness:1,side:on})));const X=[];for(let O=0;O<480;O++){const ne=145+O*47%540/10,ge=-73+O*73%1460/10,we=.65+O%4*.24;X.push([ne,H(ne,ge)+we/2-.18,ge,e(.8+O%3*.35),we,t(.7+O%5*.16)])}for(let O=0;O<4;O++)Ve("Viviendas lejanas instanciadas "+O,X.filter((ne,ge)=>ge%4===O),[z,y,L,a("#b09b86",.96)][O],c,R)}const fe=[];function W(m,_,T,D,H){const N=n(H?"Árbol florido vía R22":"Árbol ornamental vía R22",x(m),p+.12,g(_));N.userData.photoReference="CAFETERIA-R13",r(N,[0,0,0],[.24,T*.54,.1],.18,A),r(N,[.24,T*.54,.1],[.55,T*.86,0],.11,A);const X=new Ft;X.userData.photoReference="CAFETERIA-R13",N.add(X),fe.push(X);const O=new Mn(l,Y,94);for(let ne=0;ne<94;ne++){const ge=ne*2.399963,we=D*Math.sqrt((ne+.5)/94);he.position.set(Math.cos(ge)*we,T*.83+Math.sin(ne*2.1)*.35,Math.sin(ge)*we*.75),he.scale.set(.25+ne%5*.055,.14+ne%3*.04,.31),he.rotation.set(ne*.23,ge,0),he.updateMatrix(),O.setMatrixAt(ne,he.matrix)}O.instanceMatrix.needsUpdate=!0,O.computeBoundingSphere(),O.castShadow=!0,X.add(O);for(let ne=0;ne<9;ne++){const ge=ne*2.399963,we=Math.cos(ge)*D,De=Math.sin(ge)*D*.75;r(N,[.2,T*.43,0],[we*.77,T*.77,De*.77],.06,A);for(let rt=0;rt<3;rt++)r(N,[we*.65,T*.71,De*.65],[we*(.9+rt*.08)+.17,T*.83+rt*.1,De*(.9+rt*.08)],.018,A)}if(H){const ne=new Mn(l,ee,55);for(let ge=0;ge<55;ge++){const we=ge*2.399963,De=D*.92*Math.sqrt((ge+.5)/55);he.position.set(Math.cos(we)*De,T*.86+Math.sin(ge)*.21,Math.sin(we)*De*.72),he.scale.set(.13,.09,.15),he.updateMatrix(),ne.setMatrixAt(ge,he.matrix)}ne.instanceMatrix.needsUpdate=!0,ne.computeBoundingSphere(),X.add(ne);for(let ge=0;ge<11;ge++){const we=ge*2.4;r(N,[Math.cos(we)*D*.7,T*.78,Math.sin(we)*D*.53],[Math.cos(we)*D*.73,T*.78-.46,Math.sin(we)*D*.55],.027,A)}}u.push({x0:x(m)-.22,x1:x(m)+.22,z0:g(_)-.22,z1:g(_)+.22})}for(const[m,_]of[73,82,91,100,105].entries())W(_,-17.9,3.7+m%3*.45,1.2+m%2*.3,m%2===0);const me=[];new mi(1,1,1);const ie=new ni(.15,10,8),He=a("#b58c6d",.91),E=a("#245394",.91);for(let m=0;m<5;m++){const _=n("Estudiante en circulación R22 "+(m+1),x(72+m*7),p+.12,g(m%2?-20.1:-30));_.userData.photoReference="CAFETERIA-R13",s(_,.34,.51,.22,0,1.08,0,m%3===0?z:E),s(_,.28,.37,.13,0,1.07,-.16,I);const T=new Ze(ie,He);T.position.y=1.48,_.add(T);const D=[];for(const H of[-1,1]){const N=new Ft;N.userData.photoReference="CAFETERIA-R13",N.position.set(H*.1,.8,0),_.add(N),s(N,.16,.7,.17,0,-.35,0,I),s(N,.17,.1,.23,0,-.75,.04,I),D.push(N),s(_,.12,.42,.13,H*.24,1.02,0,He)}me.push({g:_,legs:D,x:72+m*7,z:m%2?-20.1:-30,phase:m*1.7})}const U=new hn({color:"#e6e3d9",roughness:.6,emissive:"#ffe4b5",emissiveIntensity:0}),G=[];for(const[m,_]of[67,77,88,99,110].entries()){const T=n("Alumbrado vía R22",x(_),p,g(-21.65));T.userData.photoReference="CAFETERIA-R13";const D=a(m===0?"#858e91":"#874438",.86,.2);r(T,[0,0,0],[0,5.1,0],.055,D);for(const N of m===0?[-1,1]:[-1]){const X=new xl([new J(0,4.75,0),new J(0,5.12,N*.18),new J(0,5.52,N*.85),new J(0,5.58,N*1.25)]);T.add(new Ze(new ro(X,12,.035,6,!1),D)),s(T,.24,.09,.36,0,5.55,N*1.3,I),s(T,.18,.024,.3,0,5.49,N*1.3,U)}const H=new oo("#ffe1b4",0,11,2);H.position.set(0,5.35,-1.1),T.add(H),G.push(H)}let C=null,B=-1/0;const se=i.userData.tickCafeR16;return i.userData.tickCafeR16=(m,_)=>{var D,H,N;if(se==null||se(m,_),!C&&m-B>1e3){let X=i;for(;X.parent;)X=X.parent;C=X.getObjectByName("Cielo atmosférico · solo visual"),B=m}const T=((N=(H=(D=C==null?void 0:C.material)==null?void 0:D.uniforms)==null?void 0:H.night)==null?void 0:N.value)||0;U.emissiveIntensity=T*1.7;for(const X of G)X.intensity=T&&_&&Math.hypot(_.x-X.parent.position.x,_.z-X.parent.position.z)<13?T*35:0;for(let X=0;X<fe.length;X++)fe[X].rotation.z=.008*Math.sin(m*.0012+X);be(m,_);for(const X of me){const O=m*55e-5+X.phase,ne=x(X.x+1.35*Math.sin(O));if(!_||Math.hypot(_.x-ne,_.z-X.g.position.z)>.75)X.g.position.x=ne,X.g.rotation.y=Math.cos(O)>0?Math.PI/2:-Math.PI/2,X.legs[0].rotation.x=.28*Math.sin(m*.006+X.phase),X.legs[1].rotation.x=-X.legs[0].rotation.x;else for(const ge of X.legs)ge.rotation.x=0}tt.update(m,_)},{zone:v,field:Ne,game:tt}}const Ux=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],Ae=(i,e=.83,t=0)=>new hn({color:i,roughness:e,metalness:t}),L2=dr.clamp;function zx(i,e){const t={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return t?Math.abs(Number(i.pos_x)-t.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2+t.frontOffset))<.03:!1}function Nx(i,e){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2-1.5))<.03}function as(i,e,t,n,s,r){const o=i/2,a=e/2,h=new Qt;h.setAttribute("position",new Ot([-o,r,-a,o,r,-a,o,s,a,-o,s,a,-o,n,-a,o,n,-a,o,t,a,-o,t,a],3)),h.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const u=h.toNonIndexed();return u.computeVertexNormals(),u}function U2(i,{width:e=56,depth:t=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:o}={}){var ie,He;const a=new Ft;a.name="Exterior · recorrido del video 1–7",i.add(a);const h=e/56,u=t/38,l=E=>E*h,c=E=>E*u,d=[...r],f=[],p=[],v={blue:Ae(n),white:Ae("#ecece6"),concrete:Ae("#aaa79e"),stone:Ae("#6c706e"),yellow:Ae("#d6ad59"),steel:Ae("#adb7b9",.29,.75),black:Ae("#232e34"),red:Ae("#a53b34"),green:Ae("#78a349"),grass:Ae("#648c40"),foliage:Ae("#34633d"),leaf:Ae("#487a44"),trunk:Ae("#75634d"),glass:Ae("#253d42",.26,.3),orange:Ae("#ed783a"),bag:Ae("#40ac69"),violet:Ae("#a29dc4"),lilac:Ae("#c0badb")},x=new mi(1,1,1),g=new cr(1,1);function S(E,U,G,C,B,se,$,ue,m=!1){const _=new Ze(x,ue);if(_.scale.set(U,G,C),_.position.set(B,se,$),_.castShadow=G>.15,_.receiveShadow=!0,E.add(_),m){_.updateWorldMatrix(!0,!1);const T=new Ai().setFromObject(_);d.push({x0:T.min.x,x1:T.max.x,z0:T.min.z,z1:T.max.z})}return _}function b(E,U=0,G=0,C=0){const B=new Ft;return B.name=E,B.position.set(U,G,C),a.add(B),p.push(E),B}function y(E,U,G,C=.035,B=v.steel){const se=new J(...U),$=new J(...G),ue=$.clone().sub(se),m=new Ze(new fn(C,C,ue.length(),6),B);return m.position.copy(se.add($).multiplyScalar(.5)),m.quaternion.setFromUnitVectors(new J(0,1,0),ue.normalize()),E.add(m),m}function z(E){const U=document.createElement("canvas");U.width=U.height=256;const G=U.getContext("2d");G.fillStyle=E==="asphalt"?"#26292c":E==="road"?"#a8a9a6":E==="brick"?"#8d9290":E==="grass"?"#6f9245":E==="tile"?"#bcbeb9":"#b5b4ad",G.fillRect(0,0,256,256);let C=78;const B=()=>(C=C*1664525+1013904223>>>0,C/4294967296);for(let $=0;$<2400;$++){const ue=B();G.fillStyle=`rgba(${ue>.5?"255,255,230":"40,48,30"},.09)`,G.fillRect(B()*256,B()*256,1+B()*3,1+B()*3)}if(G.strokeStyle=E==="brick"?"#616a68":"#92948e",G.lineWidth=1,E==="brick")for(let $=-32;$<288;$+=32)for(let ue=-64;ue<288;ue+=64)G.strokeRect(ue+($%64?32:0),$,64,32);else if(E==="tile")for(let $=0;$<4;$++)G.strokeRect($*64,0,64,256);else if(E==="road"){G.strokeStyle="#7f817e",G.lineWidth=2,G.strokeRect(0,0,256,256),G.lineWidth=1,G.strokeStyle="#8d8f8b";for(let $=0;$<3;$++){G.beginPath();let ue=B()*256,m=B()*256;G.moveTo(ue,m);for(let _=0;_<7;_++)ue+=(B()-.5)*60,m+=(B()-.2)*40,G.lineTo(ue,m);G.stroke()}}else E!=="grass"&&E!=="asphalt"&&G.strokeRect(0,0,256,256);const se=new Pn(U);return se.colorSpace=cn,se.wrapS=se.wrapT=kn,E==="brick"&&(se.center.set(.5,.5),se.rotation=Math.PI/4),se}const I={road:z("road"),asphalt:z("asphalt"),brick:z("brick"),concrete:z("concrete"),grass:z("grass"),tile:z("tile")},j=new Map;function L(E,U,G,C,B,se=0,$="concrete"){U=l(U),G=c(G),C=l(C),B=c(B);const ue=`${$}:${C}:${B}`;if(!j.has(ue)){const _=I[$].clone(),T=$==="tile"?4:$==="brick"?2:$==="road"?6:4,D=$==="tile"?1.18:T;_.repeat.set(C/T,B/D),j.set(ue,new hn({map:_,roughness:.97}))}const m=S(a,C,.12,B,U,se-.06+(f.length+1)*15e-5,G,j.get(ue));if(m.name=E,se>-1.1){const _=se-.1,T=S(a,C-.02,_+1.31,B-.02,U,(_-1.31)/2,G,v.concrete);T.name="Relleno · "+E}return f.push({x0:U-C/2,x1:U+C/2,z0:G-B/2,z1:G+B/2,y:se}),m}function w(E,U,G,C,B,se,$,ue="#1251cb",m=0){const _=document.createElement("canvas");_.width=1024,_.height=512;const T=_.getContext("2d");T.fillStyle=ue,T.fillRect(0,0,1024,512),T.fillStyle="#fff",T.textAlign="center",T.textBaseline="middle";const D=U.split(`
`);T.font=`bold ${D.length>3?49:68}px Arial`,D.forEach((X,O)=>T.fillText(X,512,256+(O-(D.length-1)/2)*86,970));const H=new Pn(_);H.colorSpace=cn;const N=new Ze(new Sn(G,C),new In({map:H,side:on}));return N.position.set(B,se,$),N.rotation.y=m,E.add(N),N}function A(E,U,G){y(E,[U[0],U[1]+1,U[2]],[G[0],G[1]+1,G[2]]);const C=Math.ceil(Math.hypot(G[0]-U[0],G[2]-U[2])/1.8);for(let B=0;B<=C;B++){let se=B/C;const $=U.map((ue,m)=>ue+(G[m]-ue)*se);y(E,$,[$[0],$[1]+1,$[2]],.027)}}function Y(E,U,G,C,B,se,$,ue=0,m=!1){const _=b(E,l(U),0,c(G));_.rotation.y=ue;const T=8;for(let D=0;D<T;D++){const H=($-se)*(D+1)/T;S(_,C,H,B/T,0,se+H/2,B/2-(D+.5)*B/T,m?v.yellow:v.stone),S(_,C,.022,.055,0,se+H+.012,B/2-D*B/T-.04,v.steel)}for(const D of[-C/2+.16,0,C/2-.16])A(_,[D,se,B/2],[D,$,-B/2]);f.push({x0:l(U)-C/2,x1:l(U)+C/2,z0:c(G)-B/2,z1:c(G)+B/2,stairs:!0,x:l(U),z:c(G),rot:ue,w:C,run:B,low:se,high:$})}function ee(E,U,G,C,B,se,$,ue=0,m){const _=b(E,l(U),0,c(G));_.rotation.y=ue;const T=new Ze(as(C,B,se,$,m??se-.13,m??$-.13),v.concrete);T.name="Superficie de la rampa",T.receiveShadow=!0,_.add(T);for(const D of[-1,1]){const H=D*C/2,N=new Ze(as(.16,B,se+.69,$+.69,se-.05,$-.05),D<0?v.blue:v.white);N.position.x=H,N.castShadow=N.receiveShadow=!0,_.add(N),A(_,[H,se,B/2],[H,$,-B/2]),N.updateWorldMatrix(!0,!1);const X=new Ai().setFromObject(N);d.push({x0:X.min.x,x1:X.max.x,z0:X.min.z,z1:X.max.z})}if(m===void 0)for(let D=.18;D<B;D+=.18){const H=se+($-se)*D/B;S(_,C,.012,.018,0,H+.012,B/2-D,v.stone)}f.push({ramp:!0,x:l(U),z:c(G),rot:ue,w:C,run:B,low:se,high:$})}function re(E,U,G=0,C=!1,B=!1,se=C?6.3:4.1){E=l(E),U=c(U);const $=b(C?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",E,G,U),ue=se,m=C?ue/6.3:1;if(y($,[0,0,0],[.13*m,ue,0],C?.21*m:.15,v.trunk),y($,[0,0,0],[.025*m,1.1*m,0],C?.22*m:.16,v.white),C)for(let _=0;_<9;_++){let T=_*Math.PI*2/9;const D=new Ze(g,v.leaf);D.scale.set(.46*m,.18*m,2.1*m),D.position.set(Math.sin(T)*1.2*m,ue-.25*m,Math.cos(T)*1.2*m),D.rotation.set(-.25,T,0),$.add(D)}else for(let _=0;_<5;_++){let T=_*2.4;y($,[.06,2.1,0],[Math.cos(T),ue-.5,Math.sin(T)],.055,v.trunk);const D=new Ze(g,_%2?v.foliage:v.leaf);if(D.scale.set(1.45,.9,1.35),D.position.set(Math.cos(T)*.65,ue-.2+_%2*.35,Math.sin(T)*.65),D.castShadow=!0,$.add(D),B){const H=new Ze(g,Ae("#bc684c"));H.scale.set(.9,.18,.7),H.position.copy(D.position).add(new J(0,.8,0)),$.add(H)}}return d.push({x0:E-.25,x1:E+.25,z0:U-.25,z1:U+.25}),$}function he(E,U,G,C,B=0,se=!1){const $=l(E),ue=c(U),m=l(G),_=c(C),T=b("Jardinera elevada · piedra y césped");if(S(T,m,.45,_,$,B-.22,ue,v.stone,!0),L("Césped",E,U,G-.16,C-.16,B+.02,"grass"),se)for(let D=0;D<Math.ceil(G/.9);D++){const H=l(E-G/2+(D+.5)*G/Math.ceil(G/.9)),N=new Ze(g,v.foliage);N.scale.set(.75,.9,.72),N.position.set(H,B+.8,ue),T.add(N);for(let X=0;X<3;X++){const O=new Ze(g,X%2?v.violet:v.lilac);O.scale.set(.1,.08,.1),O.position.set(H+.35*Math.cos(D+X*2),B+1+X*.15,ue+.6),T.add(O)}}return T}function ae(E,U,G=0){const C=b("Agave",l(E),G,c(U));for(let B=0;B<9;B++){const se=B*2.4,$=new Ze(new cs(.11,.85,4),v.leaf);$.position.set(Math.cos(se)*.22,.32,Math.sin(se)*.22),$.rotation.set(Math.cos(se)*.5,0,Math.sin(se)*.5),C.add($)}}function _e(E,U,G=0,C=0){const B=b("Banca de granito oscuro",l(E),C,c(U));B.rotation.y=G,S(B,3.3,.16,.72,0,.47,0,v.black,!0);for(const se of[-1.2,1.2])S(B,.24,.4,.62,se,.2,0,v.stone)}function Ve(E,U,G=!1){const C=b(G?"Farola doble":"Poste rojo con luminaria",l(E),-1.15,c(U));S(C,.3,.3,.3,0,.15,0,v.red),y(C,[0,0,0],[0,6,0],.065,G?v.steel:v.red);for(const B of G?[-1,1]:[1])y(C,[0,5.5,0],[B*.95,6.2,0],.045),S(C,.43,.09,.22,B*1,6.2,0,v.white)}function pe(E,U,G=-1.15){const C=b("Cono naranja",l(E),G,c(U));S(C,.45,.045,.45,0,.025,0,v.orange);const B=new Ze(new cs(.19,.67,10),v.orange);B.position.y=.36,C.add(B);const se=new Ze(new fn(.1,.13,.11,10),v.white);se.position.y=.4,C.add(se)}function Re(E,U,G,C,B=0,se=!1){const $=b(E,l(U),0,c(G));$.rotation.y=B;for(let ue=-C/2;ue<=C/2;ue+=se?.2:.35)S($,.035,2.45,.035,ue,1.23,0,v.black);for(const ue of[.2,1.2,2.4])S($,C,.055,.065,0,ue,0,v.black);for(const ue of[-C/2,C/2])S($,.12,2.65,.12,ue,1.32,0,v.black);se&&A($,[-C/2,0,0],[C/2,0,0])}function Ne(E,U,G="#d9dfe0",C=0,B=!1,se=!1){const $=b(B?"Camión de prácticas":se?"Furgón estacionado":"Auto estacionado",l(E),-1.15,c(U));$.rotation.y=C;const ue=Ae(G,.4,.25);S($,1.85,.57,B?5.8:4.1,0,.68,0,ue,!0),S($,1.67,se?1.55:.82,B?1.7:se?3.4:2.25,0,se?1.7:1.28,B?1.85:-.1,ue),S($,1.52,.52,.035,0,se?1.95:1.48,B?2.72:se?1.72:1.04,v.glass);for(const m of[-1,1]){S($,.03,.49,B?1.38:1.9,m*.85,1.45,B?1.85:-.1,v.glass);for(const _ of[-1.36,1.36]){const T=new Ze(new fn(.35,.35,.18,12),v.black);T.rotation.z=Math.PI/2,T.position.set(m*.91,.36,_),$.add(T)}S($,.39,.15,.04,m*.55,.75,B?2.93:2.07,v.white)}if(B){S($,1.88,.16,4,0,1.02,-.9,v.stone);for(const m of[-2.7,-.9,.8])S($,1.85,.43,.07,0,1.3,m,v.white)}}L("Suelo general",4,0,144,112,-1.3),L("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),L("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),L("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const Qe=s?s.westX/h:-29;L("Plaza de las zonas de seguridad 3 y 4",(Qe-49)/2,0,Qe+49,46,0),L("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),o||L("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),L("Vereda junto a talleres",0,-30.1,88,2.2,-.96),L("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),L("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const Le=-34.4,je=b("Acceso 2 · muro azul y escalinata"),ht=b("Vía lateral y jardines R21");ht.userData.photoReference="CAFETERIA-R13",ht.userData.visualRevision="SIDE-ROAD-R21";const Ie={wallStart:-17.45,wallEnd:23.5,wallZ:21.2,walkZ:22.2,walkWidth:1.45,walkY:-.96};{const E=Ae("#16417d",.89),U=Ae("#a39f94",.96),G=Ae("#c8a34c",.93),C=Ae("#525858",.97),B=Ae("#a3abad",.42,.6);E.userData.senatiSurface="concrete",U.userData.senatiSurface="concrete",B.userData.senatiSurface="metal";const{wallStart:se,wallEnd:$,wallZ:ue,walkY:m}=Ie,_=S(je,l($-se),1.9,c(.29),l((se+$)/2),-.2,c(ue),E,!0);_.name="Muro azul longitudinal junto a pirámide";const T=S(je,l($-se),.065,c(.35),l((se+$)/2),.785,c(ue),E);T.name="Coronación del muro azul";const D=document.createElement("canvas");D.width=D.height=256;const H=D.getContext("2d");H.fillStyle="#5d6563",H.fillRect(0,0,256,256);for(let ne=-2;ne<18;ne++)for(let ge=-2;ge<18;ge++){const we=((ne-ge)%4+4)%4;if(we!==0&&we!==3)continue;const De=129+(ne*17+ge*31+1e3)%22;H.fillStyle="rgb("+De+","+(De+3)+","+(De+1)+")",H.fillRect(ne*16+1,ge*16+1,(we===0?32:16)-2,(we===0?16:32)-2)}const N=new Pn(D);N.colorSpace=cn,N.wrapS=N.wrapT=kn,N.repeat.set(l($-se)/1.7,c(Ie.walkWidth)/1.7),N.rotation=Math.PI/4;const X=L("Vereda adoquinada de la pista",(se+$)/2,Ie.walkZ,$-se,Ie.walkWidth,m,"brick");X.material=new hn({map:N,roughness:.96}),X.material.userData.senatiSurface="concrete";for(let ne=se;ne<$;ne+=2.4){const ge=Math.min(2.4,$-ne),we=S(ht,l(ge),.18,c(.13),l(ne+ge/2),-1.055,c(Ie.walkZ+Ie.walkWidth/2),Math.round((ne-se)/2.4)%4===0?G:U);we.name="Bordillo lateral de concreto"}for(const ne of[-13.4,-3.5,6.1,15.7]){const ge=S(ht,.48,.012,.43,l(ne),m+.012,c(22.13),C);ge.name="Registro técnico vereda R21";for(let we=0;we<6;we++)S(ht,.018,.01,.37,l(ne)+(we-2.5)*.066,m+.022,c(22.13),B)}const O=b("Seto recortado junto al muro azul");O.userData.photoReference="CAFETERIA-R13";for(const[ne,ge]of[[-2.2,3.1],[8.9,2.2],[19.2,3],[29,3]]){const we=S(O,l(ge),.42,c(.55),l(ne),-.78,c(33.05),v.foliage,!0);we.name="Seto bajo jardín académico"}for(const ne of[-2,10,22,33])re(ne/h,33.2/u,-.96,!1,!1,5.4);for(const ne of[4,16,28]){const ge=b("Palma cica",ne,-.96,34.4);for(let we=0;we<10;we++){const De=we*Math.PI*2/10,rt=new Ze(new cs(.09,1.5,4),v.leaf);rt.position.set(Math.cos(De)*.5,.8,Math.sin(De)*.5),rt.rotation.set(Math.sin(De)*1,0,Math.cos(De)*1),ge.add(rt)}S(ge,.14,.8,.14,0,.4,0,v.trunk)}}o||L("Terraza trasera",32.3/h,0,3.9/h,59/u,0,"concrete"),S(a,l(87),.18,.16,0,-1.08,c(31.6),v.yellow);for(const E of[-28.2,-22.55])S(a,l(89),.16,.14,0,-1.08,c(E),v.yellow);const le=b("Patio de circulación y corredores R20");le.userData.photoReference="CAFETERIA-R13",le.userData.visualRevision="CIRCULATION-R20";{let T=function(et,Se,xe,ze,K,M,P,q,k=!1){const F=S(le,l(Se),xe,c(ze),l(K),M,c(P),q,k);return F.name=et,F},D=function(et,Se,xe=.035,ze=$){return y(le,[l(et[0]),et[1],c(et[2])],[l(Se[0]),Se[1],c(Se[2])],xe,ze)},H=function(et,Se,xe,ze){const K=new Ft;K.name=et,K.position.set(l(Se),-1.15,c(xe)),K.userData.campusAction={kind:"info",title:et,body:ze,range:1.5,priority:-2},le.add(K)},ge=function(et,Se,xe,ze){const K=b(et,l(Se),0,c(24.8));K.userData.photoReference="CAFETERIA-R13",K.userData.circulationR20=!0;const M=l(xe),P=c(ne),q=(O-X)/N;for(let k=0;k<N;k++){const F=(k+1)*q,oe=S(K,M,F,P/N,0,X+F/2,P/2-(k+.5)*P/N,C);oe.name="Peldaño R20 "+(k+1);const Q=S(K,M,.012,.025,0,X+F+.006,P/2-k*P/N-.021,$);Q.name="Nariz de peldaño"}f.push({stairs:!0,stepCount:N,x:l(Se),z:c(24.8),rot:0,w:M,run:P,low:X,high:O});for(const k of[-1,1]){const F=k*(M/2+.07),oe=l(Se)+F,Q=ze?.82:.12,Ee=new Ze(as(ze?.24:.14,P,X+Q,O+Q,-1.3,-1.3),ze?Ae("#153a74",.94):C);Ee.name="Protección lateral inclinada R20",Ee.position.x=F,Ee.castShadow=Ee.receiveShadow=!0,K.add(Ee),A(K,[F,X,P/2],[F,O,-P/2]),ze&&(y(K,[F,X+Q,P/2],[F,O+Q,-P/2],.045,$),y(K,[F-k*.145,X+.65,P/2],[F-k*.145,O+.65,-P/2],.035,$)),d.push({x0:oe-(ze?.12:.075),x1:oe+(ze?.12:.075),z0:c(23),z1:c(26.6)})}return K},gt=function(et,Se,xe,ze,K,M){const P=b(et,l(Se),we,c(xe));P.userData.photoReference="CAFETERIA-R13",y(P,[0,0,0],[.22,ze*.58,.1],.16,m),y(P,[.22,ze*.58,.1],[.65,ze*.88,.12],.105,m);const q=new Ft;q.position.set(.3,ze*.7,0),q.userData.photoReference="CAFETERIA-R13",P.add(q),Ht.push(q);for(let F=0;F<7;F++){const oe=F*2.399963,Q=Math.cos(oe),Ee=Math.sin(oe);y(P,[.18,ze*.43,0],[Q*K*.72,ze*.84,Ee*K*.58],.045,m)}const k=new Mn(g,_,78);k.name="Follaje irregular R20";for(let F=0;F<78;F++){const oe=F*2.399963,Q=K*Math.sqrt((F+.5)/78);Me.position.set(Math.cos(oe)*Q,ze*.16+Math.sin(F*1.9)*.38,Math.sin(oe)*Q*.77);const Ee=.27+F%5*.065;Me.scale.set(Ee*1.6,Ee*.72,Ee*1.25),Me.rotation.set(F*.22,oe,0),Me.updateMatrix(),k.setMatrixAt(F,Me.matrix)}k.instanceMatrix.needsUpdate=!0,k.computeBoundingSphere(),k.castShadow=!0,q.add(k);{const F=new Mn(g,st,33);for(let oe=0;oe<33;oe++){const Q=oe*2.399963,Ee=K*.9*Math.sqrt((oe+.5)/33);Me.position.set(Math.cos(Q)*Ee,ze*.16+.42+Math.sin(oe)*.19,Math.sin(Q)*Ee*.7),Me.scale.set(.18,.13,.2),Me.updateMatrix(),F.setMatrixAt(oe,Me.matrix)}F.instanceMatrix.needsUpdate=!0,F.computeBoundingSphere(),q.add(F)}return d.push({x0:l(Se)-.24,x1:l(Se)+.24,z0:c(xe)-.24,z1:c(xe)+.24}),P};const E=Ae("#12468e",.94),U=Ae("#16365d",.91),G=Ae("#cbc7ba",.96),C=Ae("#a29e94",.95);Ae("#87393e",.92);const B=Ae("#263238",.89),se=Ae("#d1a249",.88),$=Ae("#b3b9b9",.37,.65),ue=Ae("#79674e",.97),m=Ae("#736047",.96),_=Ae("#3e6237",.96);for(const et of[E,G,C])et.userData.senatiSurface="concrete";$.userData.senatiSurface="metal",L("Corredor inferior R20 · pavimento",-39.3,32.65,19.4,12.1,-1.15,"road"),L("Descanso inferior derecho R20",-47.05,27.35,3.8,1.5,-1.15,"road");const N=8,X=-1.15,O=0,ne=3.6;ge("Escalinata amarilla del inicio",Le,5.8,!0),ge("Escalera central del patio R20",-40.9,3.6,!1),ge("Escalera junto a Administración R20",-46.3,2.5,!1);for(const[et,Se]of[[-49,-47.72],[-44.88,-42.84],[-38.96,-37.44],[-31.34,-30.3]]){T("Borde macizo del patio superior",Se-et,.18,.18,(et+Se)/2,.09,23,E,!0),D([et,.94,23],[Se,.94,23],.035);for(const xe of[et,Se])D([xe,.08,23],[xe,.94,23],.028)}const we=-1.15,De=2.12,rt=32.1,kt=37.75;T("Losa superior terraza R20",19.4,.24,5.9,-39.3,De-.12,34.95,C),T("Viga azul longitudinal continua",19.5,.48,.33,-39.3,De-.34,rt,E);for(const et of[-48.85,-44.5,-40.2,-35.9,-31.65,-29.7])T("Columna azul corredor inferior",.24,De-we-.3,.26,et,(De+we-.3)/2,rt,E,!0);for(const[et,Se]of[[-43.25,-40.85],[-39.55,-37.35],[-36.05,-33.85],[-32.55,-29.65]]){const xe=(et+Se)/2,ze=Se-et;T("Muro modular de bloques claros",ze,2.26,.24,xe,we+1.13,35.7,v.white,!0),T("Franja inferior azul oscuro",ze,.62,.07,xe,we+.31,35.55,U);for(let M=we+.72,P=0;M<we+2.2;M+=.2,P++){T("Junta horizontal de bloques",ze,.012,.012,xe,M,35.5,C);for(let q=et+.18+P%2*.2;q<Se-.08;q+=.4)T("Junta vertical de ladrillo",.012,.19,.012,q,M+.095,35.5,C)}T("Ventana horizontal bajo cubierta",ze,.36,.065,xe,1.43,35.52,B);const K=w(le,`INFORMACIÓN
AVISOS`,l(Math.min(1.3,ze-.2)),.6,l(xe),we+1.48,c(35.48),"#813e43");K.name="Panel informativo corredor R20"}for(const et of[-40.2,-36.7,-33.2])T("Dintel de acceso modular",1.24,.38,.24,et,1.3,35.7,U),T("Marco lateral de acceso",.09,2.18,.12,et-.57,we+1.09,35.56,B),T("Marco lateral de acceso",.09,2.18,.12,et+.57,we+1.09,35.56,B),T("Hoja azul de puerta académica abierta",.075,2.08,.98,et+.53,we+1.04,36.23,U,!0);T("Límite posterior del pabellón",13.9,2.95,.24,-36.55,we+1.475,kt,G,!0);for(const et of[-48.9,-44.6])for(const Se of[34.9,37.55])T("Columna del pasadizo abierto derecho",.15,2.92,.16,et,we+1.46,Se,B,!0);for(const et of[-46.65,-42,-37.7,-33.4])T("Luminaria bajo corredor",.72,.045,.18,et,1.84,33.25,v.white);for(const et of[32.03,37.87]){for(let Se=-48.9;Se<=-29.65;Se+=1.6)D([Se,De,et],[Se,De+1.03,et],.027);for(const Se of[.26,.57,1.02])D([-48.9,De+Se,et],[-29.65,De+Se,et],.028)}for(const et of[-48.9]){for(const Se of[32.03,34,36,37.87])D([et,De,Se],[et,De+1.03,Se],.027);for(const Se of[.26,.57,1.02])D([et,De+Se,32.03],[et,De+Se,37.87],.028)}T("Caseta técnica blanca de terraza",3.25,1.35,1.95,-39.5,De+.675,36.25,G),T("Cubierta de caseta técnica",3.45,.12,2.12,-39.5,De+1.41,36.25,B);for(const et of[-40.2,-38.8])T("Conducto de ventilación",.24,.68,.24,et,De+1.67,36.25,$);const yt=new fn(.065,.079,.73,12),ft=[-47.85,-44.2,-42.85,-38.8,-37.6,-35.7,-33.9,-31.8,-30.2];for(const et of ft){const Se=new Ze(yt,se);Se.name="Bolardo amarillo R20",Se.position.set(l(et),we+.365,c(30.45)),Se.castShadow=!0,le.add(Se),d.push({x0:l(et)-.08,x1:l(et)+.08,z0:c(30.45)-.08,z1:c(30.45)+.08})}const Ht=[],Me=new ln,st=Ae("#bd542d",.93);for(const[et,Se,xe,ze]of[[-37.8,30.95,1.05,.85]])T("Jardinera inferior de concreto",xe,.22,ze,et,we+.11,Se,G,!0),T("Tierra jardinera inferior",xe-.14,.025,ze-.14,et,we+.23,Se,ue);gt("Árbol florido de circulación R20",-37.8,30.95,4.1,2.2);for(const[et,Se,xe,ze]of[[-43.3,21.9,1.35,.8],[-44.7,22.4,.85,.85],[-42,20.7,1.1,.65]])T("Reparación de pavimento patio superior",xe,.012,ze,et,.017,Se,C);T("Marco de registro técnico R20",.74,.012,.56,-43.3,.024,21.9,B),T("Tapa de registro técnico R20",.66,.012,.48,-43.3,.032,21.9,G),H("Panel de circulación académica",-41,34.6,"Corredor inferior del campus. Las conexiones de la terraza superior se mantienen pendientes de referencia fotográfica."),H("Información de seguridad del desnivel",-45,31.35,"Utiliza las escaleras y pasamanos. Los bolardos separan las áreas de circulación.");const Xe=b("NPC corredor inferior R20",l(-39),we,c(33.55));Xe.userData.photoReference="CAFETERIA-R13";const ct=Ae("#ba9073",.9);S(Xe,.38,.51,.23,0,1.09,0,E);const $e=new Ze(new ni(.16,12,8),ct);$e.position.y=1.5,Xe.add($e);const _t=[];for(const et of[-1,1]){const Se=new Ft;Se.position.set(et*.105,.85,0),Se.userData.photoReference="CAFETERIA-R13",Xe.add(Se),S(Se,.16,.72,.18,0,-.36,0,B),S(Se,.18,.1,.24,0,-.76,.04,B),_t.push(Se),S(Xe,.12,.43,.13,et*.25,1.07,0,ct)}le.userData.animate=et=>{const Se=et*.001;Xe.position.x=l(-39+2.2*Math.sin(Se*.36)),Xe.rotation.y=Math.cos(Se*.36)>0?Math.PI/2:-Math.PI/2,_t[0].rotation.x=.32*Math.sin(Se*6),_t[1].rotation.x=-_t[0].rotation.x;for(let xe=0;xe<Ht.length;xe++)Ht[xe].rotation.z=.015*Math.sin(Se*1.2+xe)}}for(let E=0;E<8;E++)S(a,l(.45),.012,c(4.8),l(Le+E*.75-2.625),-1.135,c(29),v.white);for(const E of[-8,14])for(let U=0;U<8;U++){const G=S(ht,l(2.6),.008,c(.43),l(E),-1.138,c(24.25+U*.83),v.white);G.name="Paso peatonal lateral R21"}const ce=-29,Ue=-18.8,ye=24.35;ee("Rampa junto al acceso 2",(ce+Ue)/2,ye,c(2.2),l(Ue-ce),-1.15,0,Math.PI/2,-1.27),L("Descanso inferior de la rampa frontal",Ue+.9,ye,1.8,2.2,-1.15),S(je,l(2.3),1.03,c(3.25),l(ce-1.15),-.635,c(23.825),v.concrete),L("Descanso superior de la rampa frontal",ce-1.15,23.825,2.3,3.25,0,"brick"),S(je,l(2.3),.69,.16,l(ce-1.15),.345,c(25.45),v.blue,!0);for(const E of[8,-8]){const U=b("Zona de seguridad circular",l(-39),.022,c(E)),G=new Ze(new lr(4.3,64),Ae("#83b3a2"));G.rotation.x=-Math.PI/2,U.add(G);const C=new Ze(new xr(4.25,4.36,64),v.yellow);C.rotation.x=-Math.PI/2,C.position.y=.005,U.add(C);const B=w(U,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");B.rotation.x=-Math.PI/2}for(const E of[12,-13]){const U=he(-30.1,E,3.4,5.8,0);ae(-30.5,E-1),ae(-29.4,E+1),re(-30,E,0),_e(-32.9,E,Math.PI/2),w(U,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,l(-28.25),2,c(E),"#147faa",-Math.PI/2)}if(s){const{westX:E,blueX:U,recessStart:G,recessEnd:C,blueStart:B,doorX:se,doorZ:$,halfWidth:ue}=s,m=l(-31.8),_=se-m;L("Atrio de concreto de la entrada",(m+se)/(2*h),(G+C)/(2*u),_/h,(C-G)/u,0,"concrete");const T=l(3.6);L("Losetas grises bajo el pórtico",(se-T/2)/h,$/u,T/h,(2*ue+.36)/u,0,"tile");const D=b("Borde amarillo y rejilla frente al acceso");S(D,.065,.016,c(2.55),se-l(2.5),.016,$,v.yellow);const H=E-l(1.6);S(D,.58,.018,2*ue+.17,H,.014,$,v.stone);for(let rt=0;rt<9;rt++)S(D,.021,.008,2*ue+.11,H-.25+rt*.062,.026,$,v.black);const N=.18,X=E-l(2.6),O=$-ue-.55,ne=B-.05,ge=(rt,kt,yt,ft,Ht)=>L(rt,(kt+yt)/(2*h),(ft+Ht)/(2*u),(yt-kt)/h,(Ht-ft)/u,N,"concrete");ge("Vereda elevada izquierda",X,E,-c(19),O),ge("Vereda elevada derecha",X,E,ne,c(19)),ge("Vereda elevada bajo el pórtico",E,U,ne,C);for(const[rt,kt]of[[-c(19),O],[ne,c(19)]])S(a,.18,N+.012,kt-rt,X+.07,(N+.012)/2,(rt+kt)/2,v.yellow);for(const rt of[O,ne])S(a,E-X,.02,.12,(E+X)/2,N+.008,rt,v.yellow);const we=(U-l(.75))/h,De=(B+(C-B)*.57)/u;he(we,De,1.1,2.3,N),re(we,De,N,!0,!1,2.68),ae(we-.2,De+.72,N);for(const rt of[.34,.82])_e((E-l(.75))/h,(B+(C-B)*rt)/u,Math.PI/2,N)}{let O=function(te,ve,Ge,at,Je,lt,pt,Lt,Kt=!1){const Vt=S(E,l(ve),Ge,c(at),l(Je),lt,c(pt),Lt,Kt);return Vt.name=te,Vt},ne=function(te,ve,Ge,at,Je,lt){const pt=at-Ge,Lt=lt-Je,Kt=(Ge+at)/2,Vt=(Je+lt)/2;O(te,.028,Lt,pt,ve,Vt,Kt,D,!0);for(const Be of[Ge,at])O("Montante de mampara",.075,Lt+.06,.065,ve+.018,Vt,Be,se);for(const Be of[Je,lt])O("Marco horizontal",.075,.065,pt,ve+.018,Be,Kt,se);O("Travesaño negro superior",.06,.048,pt,ve+.026,lt-.56,Kt,se);for(const Be of[1.1,1.29])O("Franja ámbar del vidrio",.014,.064,pt-.1,ve+.029,Be,Kt,ue)},Pt=function(te,ve,Ge,at,Je,lt,pt,Lt,Kt=!1){return O(te,k(at-ve),lt,F(Je-Ge),P((ve+at)/2),pt,q((Ge+Je)/2),Lt,Kt)},At=function(te,ve,Ge,at,Je){const lt=new Ft;return lt.name=te,lt.position.set(l(ve),Ge,c(at)),lt.userData.campusAction=Je,E.add(lt),lt},vt=function(te,ve,Ge,at){return At(te,P(ve),0,q(Ge),at)},Zt=function(te,ve,Ge,at){const Je=new Mn(ve,Ge,at.length);Je.name=te;for(let lt=0;lt<at.length;lt++){const[pt,Lt,Kt,Vt,Be,zt]=at[lt];Wt.position.set(l(pt),Lt,c(Kt)),Wt.scale.set(l(Vt),Be,c(zt)),Wt.rotation.set(0,0,0),Wt.updateMatrix(),Je.setMatrixAt(lt,Wt.matrix)}return Je.instanceMatrix.needsUpdate=!0,Je.computeBoundingSphere(),Je.castShadow=Je.receiveShadow=!0,E.add(Je),Je},Zn=function(te,ve,Ge,at,Je,lt){const pt=new Ze(ve,Ge);return pt.name=te,pt.position.set(l(at),Je,c(lt)),pt.castShadow=pt.receiveShadow=!0,E.add(pt),pt},gi=function(te,ve,Ge=!1){O("Mesa rectangular de cafetería",.72,.065,1.12,te,.76,ve,Ge?T:C);for(const lt of[-.27,.27])for(const pt of[-.46,.46])O("Pata metálica de mesa",.045,.72,.045,te+lt,.36,ve+pt,se);const at=l(-52+te),Je=c(3+ve);d.push({x0:at-.46,x1:at+.46,z0:Je-.46,z1:Je+.46});for(const lt of[-1,1]){O("Asiento de silla",.38,.09,.38,te+.74*lt,.45,ve,T),At("Asiento cafetería",te+.74*lt,0,ve,{kind:"bench",title:"Sentarse · silla de cafetería",seatTop:.495,yaw:lt>0?Math.PI/2:-Math.PI/2,range:1.2,priority:-1}),O("Respaldo de silla",.065,.37,.39,te+.93*lt,.68,ve,T);for(const pt of[-.14,.14])for(const Lt of[-.14,.14])O("Pata de silla",.032,.43,.032,te+.74*lt+pt,.22,ve+Lt,se)}},ci=function(te,ve,Ge,at,Je){O(te,at,.36,Je,ve,.23,Ge,_,!0),O("Base rojiza de banca",at+.025,.08,Je+.025,ve,.04,Ge,m),O("Coronación rojiza de banca",at+.09,.075,Je+.09,ve,.4125,Ge,m)};const E=b("Cafetería y caseta técnica",l(-52),0,c(3));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="CAFE-R18",E.userData.interiorRevision="CAFE-INTERIOR-R26";const U=Ae("#123b79",.96),G=Ae("#103366",.92),C=Ae("#898276",.96),B=Ae("#b7b7ac",.87),se=Ae("#242b30",.43,.52),$=Ae("#bfc4c5",.3,.72),ue=Ae("#ce8d36",.57),m=Ae("#843f36",.8),_=Ae("#a39c90",.96),T=Ae("#bda078",.82);T.name="Madera cafetería",T.userData.senatiSurface="wood";const D=new Wn({color:"#a9c1bf",metalness:0,roughness:.21,transparent:!0,opacity:.24,depthWrite:!1,side:on,envMapIntensity:.8,clearcoat:.25});D.userData.senatiAuthored=!0;const H=Ae("#eeebe0",.9),N=Ae("#535753",.88),X=new hn({color:"#f0e5c7",emissive:"#fff0c8",emissiveIntensity:.65,roughness:.7});C.userData.senatiSurface="concrete",U.userData.senatiSurface="concrete",se.userData.senatiSurface="metal",_.userData.senatiSurface="concrete",L("Cafetería · piso y paso lateral",-52,3,7.6,12.2,0,"road"),L("Cafetería · ampliación de planta R25",-54.575,2.05,9.95,7.96,0,"road"),L("Cafetería · terraza de concreto",-50.5,-5.65,10.1,6.5,0,"tile"),L("Salida posterior pasadizo R17",-55.05,7.55,1.75,2.3,0,"road"),L("Conexión posterior al patio R17",-54.8,9.18,1.95,1.05,0,"road"),O("Muro superior rugoso del edificio lateral",5.9,2.75,.34,-.55,6.5,5.68,C),O("Canto superior del edificio lateral",5.9,.25,.62,-.55,7.94,5.62,C);for(const te of[-2.95,-.85,1.25,2.35])O("Pilar estructural izquierdo",.24,2.65,.48,te,6.47,5.42,C),O("Viga estructural izquierda",1.72,.2,.36,te+.62,5.44,5.4,C);for(const te of[-1.9,.2,1.85])O("Vano oscuro retranqueado nivel superior",1.32,1.54,.055,te,6.55,5.48,N);O("Techo bajo continuo del pasadizo",5.75,.16,2.25,-.38,2.8,4.39,B);for(const te of[-2.25,-.65,.95])O("Luz del pasadizo",.28,.035,.46,te,2.7,4.36,X);const ge=Ae("#a7282b",.78,.15);for(const te of[1.75,2.15]){y(E,[l(te),.1,c(5.31)],[l(te),2.68,c(5.31)],.055,ge);for(const ve of[.55,1.75,2.45])O("Abrazadera contra incendios",.15,.085,.12,te,ve,5.31,ge)}O("Gabinete rojo pasadizo",.48,.83,.19,1.25,1.15,5.3,ge),O("Visor gabinete pasadizo",.31,.55,.025,1.25,1.15,5.19,D);const we=w(E,`INFORMACIÓN
SEGURIDAD`,l(1),.68,l(.05),1.85,c(5.36),"#245184",Math.PI);we.name="Panel de avisos del pasadizo",O("Muro posterior de cafetería",.18,3.15,8.1,-7.64,1.575,-.95,N,!0),O("Muro lateral derecho azul",10.1,3.15,.18,-2.66,1.575,-5.03,U,!0),O("Muro lateral del salón hacia pasillo",10.1,3.15,.18,-2.66,1.575,3.12,G,!0),O("Muro alto del corredor izquierdo",5,5.15,.3,-.05,2.575,5.65,C,!0),O("Zócalo azul del corredor",5.05,1.05,.34,-.05,.525,5.46,U);for(const te of[-1.65,-.1,1.45]){O("Ventana lateral del corredor",1.25,1.34,.06,te,1.83,5.44,D);for(const ve of[te-.625,te+.625])O("Marco lateral del corredor",.065,1.44,.085,ve,1.83,5.39,se);for(const ve of[1.16,2.5])O("Marco horizontal lateral",1.28,.065,.085,te,ve,5.39,se)}const De=3.03-406*7.96/642,rt=.83,kt=2.32;for(const[te,[ve,Ge]]of[[-3.93,De-rt],[De+rt,-.04],[.04,1.48],[1.55,3]].entries())ne("Mampara cafetería "+(te+1),2.42,ve,Ge,.09,2.77);O("Jamba azul central",.18,2.91,.14,2.44,1.455,De-rt-.07,U,!0),O("Inserto beige vertical de columna",.035,1.58,.1,2.545,1.25,De-rt-.07,C),O("Jamba azul derecha",.27,2.91,.32,2.44,1.455,-5.02,U,!0),O("Cierre opaco inferior de fachada según plano",.18,2.91,1.02,2.42,1.455,-4.44,U,!0),O("Jamba secundaria de acceso",.18,2.91,.14,2.44,1.455,De+rt+.07,U,!0),O("Jamba azul izquierda del acceso",.28,2.91,.24,2.44,1.455,3.11,U,!0);const yt=[];for(const te of[-1,1]){const ve=new Ft;ve.name="Puerta corredera de acceso "+te,ve.userData.photoReference="CAFETERIA-R13",E.add(ve);const Ge=De+te*.43;S(ve,l(.045),2.5,c(.83),0,1.28,0,D);for(const at of[-.415,.415])S(ve,l(.085),2.59,c(.048),0,1.29,c(at),se);for(const at of[.035,2.54])S(ve,l(.085),.065,c(.86),0,at,0,se);for(const at of[1.1,1.29])S(ve,l(.052),.058,c(.77),0,at,0,ue);S(ve,l(.12),.38,.045,l(.04),1.22,c(-te*.31),$),ve.position.set(l(2.32),0,c(Ge+te*.83)),yt.push({g:ve,z:Ge,side:te})}const ft={x0:l(-52+kt-.05),x1:l(-52+kt+.05),z0:c(3+De-rt-.06),z1:c(3+De+rt+.06)};let Ht=1,Me=null,st=!1;E.userData.updateDoors=(te,ve)=>{var Je;const Ge=!ve||(ve.floor===void 0||ve.floor===0)&&Math.hypot((ve.x-l(-49.68))/h,(ve.z-c(3+De))/u)<2.05||!!((Je=ve==null?void 0:ve.peers)!=null&&Je.some(lt=>lt.floor===0&&Math.hypot((lt.x-l(-49.68))/h,(lt.z-c(3+De))/u)<2.05)),at=Me===null?.03:Math.max(0,Math.min(.08,(te-Me)/1e3));Me=te,Ht=dr.clamp(Ht+(Ge?1:-1)*at*2.7,0,1);for(const{g:lt,z:pt,side:Lt}of yt)lt.position.z=c(pt+Lt*.83*Ht);if(Ge&&st){const lt=d.indexOf(ft);lt>=0&&d.splice(lt,1),st=!1}else!Ge&&Ht<.03&&!st&&(d.push(ft),st=!0)},O("Carril superior puertas",.14,.075,3.24,2.31,2.67,De,se),O("Dintel de acceso",.16,.12,1.68,2.46,2.8,De,se),O("Umbral sin desnivel",.48,.024,1.55,2.43,.012,De,$),O("Marquesina azul frontal",.68,.78,10.55,2.69,3.1,.19,U),O("Techo y volado de cafetería",5.83,.2,10.66,.04,3.43,.19,G),O("Extensión posterior de cubierta R25",5.02,.2,8.28,-5.32,3.43,-.95,G),O("Sofito claro del volado",.94,.12,10.46,2.5,2.71,.19,B),O("Remate superior azul",.73,.075,10.59,2.69,3.53,.19,G);for(const te of[-4.77,4.72])O("Luminaria exterior de marquesina",.19,.29,.38,3.09,3.23,te,C),O("Difusor luminaria exterior",.05,.2,.29,3.2,3.22,te,X);for(const te of[-4.15,-2.1,.15,2.12,4.35])O("Luminaria bajo marquesina",.32,.035,.48,2.53,2.63,te,X);const gt=document.createElement("canvas");gt.width=2048,gt.height=192;const Xe=gt.getContext("2d");Xe.clearRect(0,0,2048,192),Xe.textAlign="center",Xe.textBaseline="middle",Xe.font="700 126px Arial",Xe.lineJoin="round",Xe.lineWidth=8,Xe.strokeStyle="#102346",Xe.fillStyle="#e6e2d5",Xe.strokeText("CAFETERÍA",760,100,900),Xe.fillText("CAFETERÍA",760,96,900);const ct=1300,$e=96,_t=69;Xe.beginPath();for(let te=0;te<6;te++){const ve=te*Math.PI/3,Ge=ct+_t*Math.cos(ve),at=$e+_t*Math.sin(ve);te?Xe.lineTo(Ge,at):Xe.moveTo(Ge,at)}Xe.closePath(),Xe.fill(),Xe.strokeStyle="#17396d",Xe.lineWidth=14,Xe.lineCap="square",Xe.beginPath(),Xe.moveTo(ct+_t*.45,$e-_t*.34),Xe.lineTo(ct-_t*.3,$e-_t*.34),Xe.lineTo(ct-_t*.42,$e-_t*.05),Xe.lineTo(ct+_t*.42,$e+_t*.05),Xe.lineTo(ct+_t*.3,$e+_t*.34),Xe.lineTo(ct-_t*.45,$e+_t*.34),Xe.stroke(),Xe.font="700 108px Arial",Xe.fillStyle="#e6e2d5",Xe.strokeStyle="#102346",Xe.lineWidth=7,Xe.strokeText("SENATI",1660,100,620),Xe.fillText("SENATI",1660,96,620);const et=new Pn(gt);et.colorSpace=cn;const Se=new Ze(new Sn(c(10.2),.64),new hn({map:et,transparent:!0,depthWrite:!1,alphaTest:.08,roughness:.56,metalness:.35}));Se.name="Letrero CAFETERÍA · isotipo · SENATI",Se.position.set(l(3.043),3.1,c(.19)),Se.rotation.y=Math.PI/2,E.add(Se);const xe=document.createElement("canvas");xe.width=512,xe.height=48;const ze=xe.getContext("2d");ze.drawImage(gt,0,0,512,48);const K=(ie=ze.getImageData(0,0,512,48))==null?void 0:ie.data;if(K){let lt=function(pt,Lt,Kt,Vt){const Be=[pt,Lt,0],zt=[Kt,Vt,0],Gt=[Kt,Vt,-at],Xt=[pt,Lt,-at];te.push(...Be,...zt,...Gt,...Be,...Gt,...Xt)};const te=[],ve=c(10.2)/512,Ge=.64/48,at=l(.055),Je=(pt,Lt)=>pt>=0&&pt<512&&Lt>=0&&Lt<48&&K[(Lt*512+pt)*4+3]>110;for(let pt=0;pt<48;pt++)for(let Lt=0;Lt<512;Lt++)if(Je(Lt,pt)){const Kt=Lt*ve-c(10.2)/2,Vt=Kt+ve,Be=.32-pt*Ge,zt=Be-Ge;Je(Lt-1,pt)||lt(Kt,zt,Kt,Be),Je(Lt+1,pt)||lt(Vt,Be,Vt,zt),Je(Lt,pt-1)||lt(Kt,Be,Vt,Be),Je(Lt,pt+1)||lt(Vt,zt,Kt,zt)}if(te.length){const pt=new Qt;pt.setAttribute("position",new Ot(te,3)),pt.computeVertexNormals();const Lt=new Ze(pt,new hn({color:"#c7c5bb",roughness:.65,side:on}));Lt.name="Relieve tridimensional de letras cafetería",Lt.position.copy(Se.position),Lt.position.x+=at,Lt.rotation.y=Math.PI/2,Lt.castShadow=!0,E.add(Lt),Se.position.x+=at+.002}}for(const te of[-3.15,-.05]){const ve=O("Cubierta inclinada posterior",4.25,.12,3.2,-.62,4.02,te,G);ve.rotation.x=.27;const Ge=new bi;Ge.moveTo(-c(1.55),0),Ge.lineTo(c(1.55),0),Ge.lineTo(c(1.55),.84),Ge.closePath();const at=new Ze(new Yi(Ge,{depth:l(.1),bevelEnabled:!1}),C);at.rotation.y=Math.PI/2,at.position.set(l(1.48),3.48,c(te)),E.add(at),at.name="Tímpano metálico de cubierta";for(let lt=0;lt<15;lt++){const pt=-1.45+lt*.2,Lt=(1.55-pt)*.27;O("Nervadura de tímpano",.035,Lt,.038,1.59,3.48+Lt/2,te+pt,se)}const Je=O("Remate azul de cubierta",.14,.13,3.25,1.57,4.02,te,U);Je.rotation.x=.27}const M={width:9.95,depth:7.96,xMin:-7.55,xMax:2.4,zMin:-4.93,zMax:3.03,reference:{left:34,right:838,top:4,bottom:646},stoolCount:6,entranceZ:De};E.userData.interiorDimensions=M;const P=te=>M.xMin+(te-34)*M.width/804,q=te=>M.zMax-(te-4)*M.depth/642,k=te=>te*M.width/804,F=te=>te*M.depth/642,oe=Ae("#625b56",.94),Q=Ae("#e2e2dc",.86),Ee=Ae("#202020",.25,.1),ke=Ae("#424542",.78),Ye=Ae("#c5a476",.67),ot=Ae("#aeb6b7",.36,.63),qe=Ae("#303331",.71,.28),ut=Ae("#a53235",.72),xt=new hn({color:"#f3f4ef",emissive:"#ffffff",emissiveIntensity:1.4,roughness:.55}),it=new Wn({color:"#a8bdc3",roughness:.15,transparent:!0,opacity:.25,depthWrite:!1,side:on,clearcoat:.45});Ee.userData.senatiAuthored=!0,it.userData.senatiAuthored=!0,ot.userData.senatiSurface="metal",Ye.userData.senatiSurface="wood",O("Revestimiento interior posterior",.035,2.9,7.96,-7.525,1.45,-.95,oe);for(const te of[-4.925,3.015])O("Revestimiento interior lateral",9.95,2.9,.035,-2.575,1.45,te,oe);O("Cielo raso blanco cafetería",9.95,.09,7.96,-2.575,2.98,-.95,Q);const Ct=document.createElement("canvas");Ct.width=Ct.height=256;const de=Ct.getContext("2d");de.fillStyle="#bebdb5",de.fillRect(0,0,256,256),de.strokeStyle="#96958e",de.lineWidth=2,de.strokeRect(1,1,254,254);for(let te=0;te<90;te++)de.fillStyle=te%2?"rgba(255,255,255,.045)":"rgba(50,45,40,.025)",de.fillRect(te*37%256,te*71%256,4,3);const nt=new Pn(Ct);nt.colorSpace=cn,nt.wrapS=nt.wrapT=kn,nt.repeat.set(l(M.width),c(M.depth));const St=new Wn({map:nt,roughness:.3,metalness:.03,clearcoat:.45,clearcoatRoughness:.35,bumpMap:nt,bumpScale:.003});St.userData.senatiAuthored=!0;const bt=new Ze(new Sn(l(M.width),c(M.depth)),St);bt.name="Cerámica pulida interior R24",bt.rotation.x=-Math.PI/2,bt.position.set(l(-2.575),.035,c(-.95)),bt.receiveShadow=!0,E.add(bt),Pt("Mostrador de atención",160,325,505,373,1.04,.52,ke,!0),Pt("Tramo superior de barra en L",34,294,255,325,1.04,.52,ke,!0),Pt("Encimera negra principal",160,322,507,376,.1,1.09,Ee),Pt("Encimera negra tramo superior",34,294,255,325,.1,1.09,Ee),Pt("Retorno angular de barra",34,325,160,494,1.04,.52,ke,!0),Pt("Encimera negra retorno",34,325,163,494,.1,1.09,Ee),Pt("Zócalo negro barra",160,325,505,373,.09,.045,qe),Pt("Columna estructural interior R24",492,8,563,280,2.94,1.47,oe,!0),Pt("Revestimiento claro columna",492,200,563,280,1.1,.55,ot);const Mt=new Ze(new fn(.075,.075,.39,14),ut);Mt.name="Extintor interior",Mt.position.set(l(P(536)),.78,c(q(289))),E.add(Mt),O("Cabezal extintor",.1,.065,.11,P(536),1,q(289),qe),w(E,"EXTINTOR",.4,.2,l(P(536)),1.45,c(q(282)),"#a53235",Math.PI).name="Señal extintor interior",w(E,"SALIDA",c(.58),.22,l(2.29),2.73,c(De),"#376b4a",-Math.PI/2).name="Señal SALIDA interior R25";for(const te of[140,350,570,750])for(const ve of[125,330,550]){O("Luminaria rectangular de techo",.55,.08,.36,P(te),2.89,q(ve),ot);for(const Ge of[-.1,.1])O("Difusor blanco de techo",.44,.035,.12,P(te),2.832,q(ve)+Ge,xt)}for(const[te,ve]of[[220,210],[650,450]]){const Ge=new oo("#fff5df",4.5,6.5,2);Ge.position.set(l(P(te)),2.72,c(q(ve))),Ge.name="Luz interior cafetería R25",E.add(Ge)}At("Avisos del pasadizo",.25,0,4.85,{kind:"info",title:"Información del pasadizo",body:"Avisos de cafetería y seguridad. Consulta los canales oficiales.",range:1.05,priority:-2}),vt("Atención cafetería",530,380,{kind:"vending",machine:"cafe",title:"Menú de cafetería",range:1.25,priority:-3});const Bt=[],Ut=[],Jt=[],Wt=new ln,$t=[[190,423],[257,420],[324,417],[390,414],[455,410],[90,565]];M.stools=$t.map(([te,ve])=>({x:P(te),z:q(ve)}));for(const[te,[ve,Ge]]of $t.entries()){const at=P(ve),Je=q(Ge);for(const lt of[-.19,.19])for(const pt of[-.19,.19])Ut.push([at+lt,.375,Je+pt,.032,.75,.032]);for(const lt of[-.19,.19])Ut.push([at,.29,Je+lt,.4,.028,.028]);for(const lt of[-.19,.19])Ut.push([at+lt,.29,Je,.028,.028,.4]);for(const lt of[-.18,.18])Ut.push([at+lt,.91,Je-.22,.032,.4,.032]);Bt.push([at,.78,Je,.46,.075,.46]);for(const lt of[-.18,.18])Jt.push([at+lt,1.065,Je-.23,.065,.27,.042]);for(const lt of[.947,1.023,1.099,1.175])Jt.push([at,lt,Je-.23,.34,.044,.042]);At("Taburete alto R25 "+(te+1),at,0,Je,{kind:"bench",title:"Sentarse · taburete de cafetería",seatTop:.8175,yaw:Math.PI,range:.92,priority:0}),d.push({x0:l(-52+at-.24),x1:l(-52+at+.24),z0:c(3+Je-.25),z1:c(3+Je+.24)})}Zt("Taburetes R24 · tubos y reposapiés",x,qe,Ut),Zt("Taburetes R24 · asientos",new fn(.5,.5,1,20),Ye,Bt),Zt("Taburetes R24 · respaldos ranurados",x,Ye,Jt);const tn=[[],[],[],[]],gn=[Ae("#a74a35",.73),Ae("#c2ba87",.75),Ae("#75945d",.74),Ae("#a8c4d1",.58)];for(const[te,[ve,Ge]]of[[63,192],[225,339],[378,464]].entries()){const at=(ve+Ge)/2,Je=P(at),lt=k(Ge-ve);q(91);const pt=q(150),Lt=q(31),Kt=Lt-pt;O("Refrigerador vertical R24 "+te,lt,2.02,.08,Je,1.01,Lt-.04,qe);for(const Vt of[-1,1])O("Costado de refrigerador",.065,2.02,Kt,Je+Vt*(lt-.065)/2,1.01,(Lt+pt)/2,qe);for(const Vt of[.075,1.945])O("Remate refrigerador",lt,.15,Kt,Je,Vt,(Lt+pt)/2,qe);d.push({x0:l(-52+Je-lt/2),x1:l(-52+Je+lt/2),z0:c(3+pt-.06),z1:c(3+Lt)}),O("Interior refrigerador",lt-.13,1.63,.035,Je,1.04,Lt-.1,ot),O("Puerta acristalada refrigerador",lt-.14,1.64,.025,Je,1.04,pt-.025,it);for(const Vt of[-lt/2+.045,lt/2-.045])O("Marco vertical refrigerador",.055,1.74,.055,Je+Vt,1.04,pt-.04,qe);O("Franja superior refrigerador",lt-.08,.24,.06,Je,1.88,pt-.04,te===0?ut:qe);for(let Vt=0;Vt<4;Vt++){const Be=.36+Vt*.38;if(O("Estante refrigerador",lt-.17,.035,Kt-.15,Je,Be,(Lt+pt)/2,ot),te===0)for(let zt=0;zt<6;zt++)tn[(Vt+zt)%4].push([Je+(zt-2.5)*(lt-.28)/6,Be+.13,pt+.18,.1,.22,.1])}O("Tira LED refrigerador",lt-.15,.025,.035,Je,1.77,pt-.06,xt)}for(const[te,ve,Ge,at]of[[63,162,"drink","#51686e"],[202,342,"snack","#607577"]]){Pt("Expendedora "+Ge,te,216,ve,270,.66,.33,Ae(at,.82),!0),Pt("Base vitrina baja "+Ge,te+4,220,ve-4,266,.055,.7,ot),Pt("Tapa acristalada vitrina "+Ge,te+4,220,ve-4,266,.035,.99,it);for(const Je of[220,266])Pt("Frente acristalado vitrina "+Ge,te+4,Je,ve-4,Je+2,.28,.85,it);for(const Je of[te+4,ve-6])Pt("Lateral acristalado vitrina "+Ge,Je,220,Je+2,266,.28,.85,it);for(let Je=0;Je<4;Je++)tn[Je].push([P(te+(Je+1)*(ve-te)/5),.78,q(245),.12,.13,.12]);vt("Comprar en expendedora "+Ge,(te+ve)/2,292,{kind:"vending",machine:Ge,title:Ge==="drink"?"Vitrina de bebidas":"Vitrina de snacks",range:1.1,priority:-2})}const yn=P(663.5),Rn=q(229),Ln=k(177),Tn=F(162);Pt("Vitrina refrigerada principal · base",575,148,752,310,.44,.22,ot,!0),O("Zócalo vitrina principal",Ln-.05,.1,Tn-.06,yn,.055,Rn,qe);const En=[[-.5,.46],[-.5,.86],[-.45,1],[-.36,1.12],[-.2,1.21],[.02,1.25],[.5,1.25]],Ki=[],oi=[];for(let te=0;te<En.length;te++){const[ve,Ge]=En[te],at=Rn+ve*Tn;if(Ki.push(l(yn-Ln/2),Ge,c(at),l(yn+Ln/2),Ge,c(at)),te){const Je=te*2;oi.push(Je-2,Je-1,Je,Je-1,Je+1,Je)}}const ai=new Qt;ai.setAttribute("position",new Ot(Ki,3)),ai.setIndex(oi),ai.computeVertexNormals();const Pi=new Ze(ai,it);Pi.name="Cristal curvo real vitrina R24",E.add(Pi);for(const te of[yn-Ln/2,yn+Ln/2]){const ve=new bi;for(const[at,[Je,lt]]of En.entries())at?ve.lineTo(-c(Je*Tn),lt-.46):ve.moveTo(-c(Je*Tn),lt-.46);ve.lineTo(-c(Tn/2),0),ve.closePath();const Ge=new Ze(new so(ve),it);Ge.rotation.y=Math.PI/2,Ge.position.set(l(te),.46,c(Rn)),Ge.name="Lateral transparente vitrina",E.add(Ge);for(let at=1;at<En.length;at++){const[Je,lt]=[En[at-1],En[at]];y(E,[l(te),Je[1],c(Rn+Je[0]*Tn)],[l(te),lt[1],c(Rn+lt[0]*Tn)],.018,qe)}}O("Fondo vitrina principal",Ln,.74,.055,yn,.81,Rn+Tn/2,ot);for(const te of[.55,.86]){O("Estante vitrina curva",Ln-.12,.035,Tn-.18,yn,te,Rn,ot);for(let ve=0;ve<7;ve++)tn[ve%4].push([yn+(ve-3)*(Ln-.3)/7,te+.08,Rn-.32,.18,.12,.13])}O("Iluminación interna vitrina",Ln-.15,.035,.045,yn,1.19,Rn+.15,xt),vt("Consultar vitrina refrigerada R25",664,345,{kind:"vending",machine:"cafe",title:"Vitrina · menú virtual",range:1,priority:-2});for(let te=0;te<4;te++)Zt("Productos instanciados R25 "+te,new fn(.5,.5,1,10),gn[te],tn[te]);for(const te of[265,330]){const ve=new Ze(new fn(.055,.045,.095,14),Q);ve.name="Taza sobre barra",ve.position.set(l(P(te)),1.188,c(q(350))),E.add(ve),O("Plato sobre barra",.16,.018,.16,P(te),1.15,q(350),Q)}O("Caja de atención",.3,.13,.31,P(465),1.205,q(350),qe),O("Pantalla caja",.25,.24,.06,P(465),1.36,q(341),ot);for(const te of[127,282,421])w(E,"MENÚ VIRTUAL",.78,.28,l(P(te)),2.48,c(2.96),"#393937",Math.PI).name="Menú sobre refrigeradores R25";new fn(.51,.51,.1,16),new fn(.045,.045,.75,10);const li=Ae("#804e43",.94);li.userData.senatiSurface="concrete",O("Pavimento rojizo de descanso",1.3,.035,3.3,4.05,.018,-6.45,li),O("Pavimento rojizo de descanso · segundo tramo",2.1,.035,3.4,4.45,.018,-9.52,li),ci("Murete frontal de terraza · piedra",4.95,-6.45,.55,3.3),ci("Giro angular de banca",5.35,-8.1,1.35,.55),ci("Banca continua derecha",5.75,-9.52,.55,2.84),ci("Retorno lateral del murete",3.48,-10.95,4.54,.55);for(const te of[-5.25,-6.3,-7.35])At("Banca arquitectónica R17",4.95,0,te,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});for(const te of[-8.85,-9.85])At("Banca arquitectónica R17",5.75,0,te,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});At("Banca arquitectónica R17",3.15,0,-10.95,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:Math.PI,range:1.2});for(const[te,[ve,Ge]]of[[-4,De-1],[De+1,-.5]].entries())if(!(Ge<=ve)){O(te===0?"Base azul bajo baranda del ventanal":"Base azul bajo baranda · segundo tramo",.37,.26,Ge-ve,3.48,.13,(ve+Ge)/2,U,!0);for(const at of[ve+.035,Ge-.035])O("Poste acero inoxidable",.045,.69,.045,3.48,.605,at,$);O("Pasamanos de acero inoxidable",.07,.06,Ge-ve,3.48,.97,(ve+Ge)/2,$)}for(const te of[.18,2.68])for(const ve of[-6.6,-9.2])gi(te,ve,!0);for(const[te,ve,Ge]of[[1.43,-7.9,3.2],[-.55,-8,2.2]]){O("Mástil de sombrilla",.055,2.35,.055,te,1.175,ve,se);const at=[-Ge/2,0,-Ge/2,Ge/2,0,-Ge/2,Ge/2,0,Ge/2,-Ge/2,0,Ge/2,0,.4,0],Je=new Qt;Je.setAttribute("position",new Ot(at,3)),Je.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]),Je.computeVertexNormals();const lt=new Ze(Je,new hn({color:"#e7e2d1",roughness:.96,side:on}));lt.name="Sombrilla cuadrangular crema",lt.position.set(l(te),2.35,c(ve)),lt.castShadow=!0,E.add(lt);for(const pt of[-1,1])for(const Lt of[-1,1])y(E,[l(te),2.48,c(ve)],[l(te+pt*Ge/2),2.35,c(ve+Lt*Ge/2)],.018,se);Zn("Remate superior de sombrilla",new ni(.05,8,6),H,te,2.8,ve)}O("Jardinera rectangular integrada",.8,.025,1.1,6.1,.016,-5.05,Ae("#77664d",.96));const Qi=new Mn(g,v.leaf,22),Et=new ln;for(let te=0;te<22;te++)Et.position.set(l(6.1+(te%4-1.5)*.16),.11+te%3*.04,c(-5.5+Math.floor(te/4)*.18)),Et.scale.set(.12,.13,.12),Et.updateMatrix(),Qi.setMatrixAt(te,Et.matrix);Qi.instanceMatrix.needsUpdate=!0,E.add(Qi);for(const[te,ve,Ge]of[[3.1,4.15,.66],[5.1,3.8,.62]])O("Marco de registro técnico",Ge,.016,.58,te,.009,ve,se),O("Tapa de registro técnico",Ge-.06,.018,.52,te,.017,ve,C);O("Jardinera pequeña de la terraza",.65,.32,.93,3.62,.16,-5.25,m,!0);for(let te=0;te<6;te++){const ve=new Ze(g,v.leaf);ve.name="Vegetación de jardinera cafetería",ve.position.set(l(3.62+(te%2-.5)*.24),.45+te%3*.035,c(-5.58+te*.13)),ve.scale.set(.16,.22,.13),E.add(ve)}for(const te of[-4.82,-4.29])O("Papelera azul frente a cafetería",.37,.66,.38,3.03,.33,te,U,!0)}{let m=function(yt,ft,Ht,Me,st,gt,Xe,ct,$e=!1){const _t=S(E,l(ft),Ht,c(Me),l(st),gt,c(Xe),ct,$e);return _t.name=yt,_t},De=function(yt,ft,Ht,Me,st,gt,Xe,ct="center"){const $e=document.createElement("canvas");$e.width=2048,$e.height=Math.round(2048*Me/Ht);const _t=$e.getContext("2d");_t.clearRect(0,0,$e.width,$e.height),_t.font="900 "+Math.round($e.height*Xe)+"px Arial",_t.textAlign=ct,_t.textBaseline="middle";const et=ct==="left"?42:$e.width/2,Se=$e.height/ft.length;for(const[K,M]of ft.entries()){const P=Se*(K+.5);_t.fillStyle="#142741",_t.fillText(M,et+13,P+17,$e.width-85),_t.fillStyle="#a7a393",_t.fillText(M,et+6,P+8,$e.width-85),_t.fillStyle="#eee8d6",_t.fillText(M,et,P,$e.width-85)}const xe=new Pn($e);xe.colorSpace=cn;const ze=new Ze(new Sn(c(Ht),Me),new In({map:xe,transparent:!0,alphaTest:.08,depthWrite:!1}));ze.name=yt,ze.rotation.y=Math.PI/2,ze.position.set(l(.43),gt,c(st)),E.add(ze)};const E=b("Escuela de Administración Industrial",l(-47.2),0,c(15.8));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="ADMIN-R14";const U=Ae("#00469b",.88),G=Ae("#103478",.84);Ae("#8d8273",.94);const C=Ae("#9fa7a9",.38,.65),B=Ae("#e7e2cf",.54,.12),se=Ae("#b31d29",.52,.15),$=Ae("#20242a",.67),ue=Ae("#557d9b",.61,.15);L("Administración · vereda local",-50,15.8,8.8,12.2,0,"road");const _=[[-5.5,0],[5.5,0],[4.28,5.4],[4.15,6.18],[-4.62,6.18],[-4.72,5.78],[-5.36,5.42]],T=new bi;_.forEach(([yt,ft],Ht)=>Ht?T.lineTo(c(yt),ft):T.moveTo(c(yt),ft)),T.closePath();const D=new Yi(T,{depth:l(.42),bevelEnabled:!1}),H=new Ze(D,U);H.name="Muro azul principal trapezoidal",H.rotation.y=Math.PI/2,H.castShadow=H.receiveShadow=!0,E.add(H),d.push({x0:l(-47.2),x1:l(-46.78),z0:c(10.3),z1:c(21.3)}),m("Zócalo azul inferior",.44,.12,10.85,.2,.06,0,G);const N=new bi;for(let yt=0;yt<6;yt++){const ft=yt*Math.PI/3,Ht=c(.57*Math.cos(ft)),Me=.57*Math.sin(ft);yt?N.lineTo(Ht,Me):N.moveTo(Ht,Me)}N.closePath();const X=new Ze(new Yi(N,{depth:.075,bevelEnabled:!1}),B);X.name="Isotipo SENATI en relieve",X.rotation.y=Math.PI/2,X.position.set(l(.425),4.96,c(3.04)),X.castShadow=!0,E.add(X);const O=document.createElement("canvas");O.width=O.height=256;const ne=O.getContext("2d");ne.clearRect(0,0,256,256),ne.strokeStyle="#123478",ne.lineWidth=22,ne.lineCap="square",ne.lineJoin="miter",ne.beginPath();for(const[yt,[ft,Ht]]of[[190,76],[87,76],[65,117],[181,137],[159,180],[66,180]].entries())yt?ne.lineTo(ft,Ht):ne.moveTo(ft,Ht);ne.stroke();const ge=new Pn(O);ge.colorSpace=cn;const we=new Ze(new Sn(c(1.1),1.1),new In({map:ge,transparent:!0,alphaTest:.08,depthWrite:!1}));we.name="Marca azul del isotipo",we.rotation.y=Math.PI/2,we.position.set(l(.425)+.079,4.96,c(3.04)),E.add(we),De("Texto SENATI",["SENATI"],3.1,.67,3.04,3.92,.81),De("Texto Escuela de Administración Industrial",["Escuela de","Administración","Industrial"],5.55,2,-1.3,4.68,.29,"left"),m("Hueco oscuro bajo toldo",.045,.56,2.52,.435,2.15,1.9,$);for(const yt of[.95,1.9,2.85])m("Marco de ventana bajo toldo",.065,.59,.055,.46,2.15,yt,G);const rt=m("Toldo azul inclinado",.75,.14,2.73,.82,2.48,1.9,ue);rt.rotation.z=-.17;for(const yt of[.65,1.9,3.15])y(E,[l(.45),1.77,c(yt)],[l(1.16),2.42,c(yt)],.055,G);m("Gabinete rojo de extintor",.25,.87,.5,.55,1.15,-3.72,se),m("Hueco negro del gabinete",.025,.67,.35,.687,1.15,-3.72,$);const kt=new Ze(new fn(.09,.09,.47,12),se);kt.name="Extintor de la escuela",kt.position.set(l(.7),1.12,c(-3.72)),E.add(kt),m("Etiqueta del extintor",.03,.16,.14,.79,1.19,-3.72,B),m("Visor transparente del gabinete",.018,.68,.36,.81,1.15,-3.72,new Wn({color:"#c9d7df",roughness:.27,transparent:!0,opacity:.18,depthWrite:!1}));for(const yt of[-3.72,-4.15])m("Placa de seguridad",.03,.3,.22,.45,2.13,yt,B);m("Placa eléctrica lateral",.035,.37,.34,.45,2.34,4.32,C),m("Murete azul hacia cafetería",.43,.79,1.62,.2,.395,-6.28,U,!0),m("Remate del murete",.47,.06,1.66,.2,.82,-6.28,G);for(const yt of[.95,2.25,3.5])y(E,[l(yt),0,c(5.82)],[l(yt),.94,c(5.82)],.036,C);y(E,[l(.95),.94,c(5.82)],[l(3.5),.94,c(5.82)],.044,C);for(const yt of[2.3,-1.9])y(E,[l(-.12),6.16,c(yt)],[l(-.12),6.96,c(yt)],.035,C),m("Foco sobre fachada",.27,.18,.36,.02,6.98,yt,$),m("Difusor de foco",.025,.12,.27,.17,6.97,yt,B)}{let H=function(Se,xe,ze,K,M,P,q,k,F=!1){const[oe,Q]=D(M,q),Ee=S(E,l(xe),ze,c(K),oe,P,Q,k,F);return Ee.name=Se,Ee},N=function(Se,xe,ze=.035,K=ue){const[M,P]=D(Se[0],Se[2]),[q,k]=D(xe[0],xe[2]);return y(E,[M,Se[1],P],[q,xe[1],k],ze,K)},X=function(Se,xe,ze,K,M,P,q,k="#245583",F=Math.PI){const[oe,Q]=D(M,q),Ee=w(E,xe,c(ze),K,oe,P,Q,k,F);return Ee.name=Se,Ee},O=function(Se,xe,ze,K,M,P){H(Se+" marco",M,P+.09,.065,xe,K,ze,C),H(Se+" vidrio",M-.08,P,.025,xe,K,ze-.048,T);for(let q=-M/2+.2;q<M/2;q+=.43)H("Montante ventana alta",.034,P,.035,xe+q,K,ze-.068,C)},st=function(Se,xe,ze){for(let K=0;K<9;K++){const M=ze+(K+1)*rt;H(Se+" · peldaño "+(K+1),we,M,De,ge,M/2,xe+(K+.5)*De,se),H("Nariz de peldaño",we,.026,.045,ge,M+.009,xe+K*De+.025,$)}f.push({stairs:!0,x:l(ge),z:c(xe+9*De/2),rot:Math.PI,w:l(we),run:c(9*De),low:ze,high:ze+9*rt})},gt=function(Se,xe,ze,K){H(Se,we,K,ze-xe,ge,K/2,(xe+ze)/2,G),f.push({x0:l(ge-we/2),x1:l(ge+we/2),z0:c(xe),z1:c(ze),y:K})};const E=b("Patio interior junto a cafetería",l(-51.35),0,c(15.4));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="PATIO-R15";const U=Ae("#888078",.96),G=Ae("#b8b4aa",.93),C=Ae("#343a3c",.84),B=Ae("#00469b",.88),se=Ae("#e6ac25",.81),$=Ae("#783d33",.81),ue=Ae("#aab2b6",.36,.65),m=Ae("#e5e1d5",.84);Ae("#776752",.98);const _=Ae("#4b773e",.94);U.userData.senatiSurface="concrete",G.userData.senatiSurface="concrete";const T=new Wn({color:"#607b83",roughness:.26,metalness:0,transparent:!0,opacity:.65,depthWrite:!1}),D=(Se,xe)=>[l(Se+51.35),c(xe-15.4)];L("Patio R15 · pavimento de concreto",-51.6,15.35,8,11.6,0,"road"),L("Acceso al patio R15",-51.35,9.65,5.9,2.2,0,"road"),H("Muro alto derecho de concreto",.25,5.8,10.9,-55.43,2.9,15.6,U,!0),H("Revestimiento interior del muro azul",.08,5.55,10.3,-47.29,2.775,15.75,U),H("Muro posterior izquierdo",3.48,5.68,.25,-49.08,2.84,21.08,U,!0),H("Muro posterior derecho",2.84,5.68,.25,-54,2.84,21.08,U,!0),H("Dintel posterior",1.76,3.16,.25,-51.72,4.1,21.08,U),L("Umbral posterior del patio",-51.72,21.61,1.7,1.24,0,"tile"),H("Fondo del acceso inferior",1.76,2.62,.16,-51.72,1.31,22.18,C,!0);for(const Se of[-52.56,-50.88])H("Lateral del vano posterior",.13,2.55,1.12,Se,1.275,21.65,B,!0);H("Marco superior acceso azul",1.82,.11,.18,-51.72,2.5,20.9,B),H("Losa superior y voladizo posterior",8.14,.24,2.55,-51.38,5.66,19.97,G),H("Canto superior de concreto",8.17,.47,.22,-51.38,5.82,18.7,U),H("Columna central blanca",.29,5.54,.29,-50.15,2.77,18.8,m,!0),H("Columna lateral del pórtico",.28,5.54,.28,-54.8,2.77,18.8,U,!0);for(const Se of[-53.9,-51.5,-49.15])H("Luminaria bajo losa",.35,.025,.2,Se,5.525,19.45,m);O("Ventanal horizontal superior",-51.35,20.91,5.03,7.55,.47),O("Ventanal inferior izquierdo",-49.1,20.91,2.2,3.15,.33),O("Ventanal inferior derecho",-54.05,20.91,2.2,2.65,.33),H("Vierteaguas rojizo superior",7.7,.075,.12,-51.36,4.73,20.79,$);const ne=re(-48.62,10.65,.6,!1,!0,6.15);ne.name="Árbol central del patio R15";for(let Se=0;Se<7;Se++){const xe=new Ze(g,_);xe.name="Follaje bajo del árbol",xe.scale.set(.52,.38,.52),xe.position.set(l(-48.62)+Math.cos(Se*2.4)*.62,3.95+Se%3*.28,c(10.65)+Math.sin(Se*2.4)*.52),xe.castShadow=!0,a.add(xe)}const ge=-54.22,we=1.55,De=.29,rt=.17,kt=11.15,yt=kt+9*De,ft=yt+1.12,Ht=ft+9*De,Me=18*rt;st("Tramo inferior",kt,0),gt("Descanso intermedio",yt,ft,9*rt),st("Tramo superior",ft,9*rt),gt("Descanso superior",Ht,19.35,Me);const Xe=ge+we/2+.11,ct=.82,$e=[[kt,0],[yt,9*rt],[ft,9*rt],[Ht,Me],[19.35,Me]];for(let Se=0;Se<$e.length-1;Se++){const[xe,ze]=$e[Se],[K,M]=$e[Se+1],P=new Ze(as(l(.2),c(K-xe),M+ct,ze+ct,0,0),B);P.name="Parapeto azul escalonado";const[q,k]=D(Xe,(xe+K)/2);P.position.set(q,0,k),P.castShadow=P.receiveShadow=!0,E.add(P),N([Xe,ze+ct,xe],[Xe,M+ct,K],.063,$),d.push({x0:l(Xe-.1),x1:l(Xe+.1),z0:c(xe),z1:c(K)})}const _t=-55.14;for(let Se=0;Se<$e.length-1;Se++){const[xe,ze]=$e[Se],[K,M]=$e[Se+1];N([_t,ze+1,xe],[_t,M+1,K],.035),N([_t,ze+.78,xe],[_t,ze+1,xe],.027)}H("Protección final del descanso superior",we,.96,.12,ge,Me+.48,19.38,B,!0),H("Remate de la protección superior",we,.075,.17,ge,Me+1,19.38,$),H("Puerta superior cerrada",1.03,2.15,.12,-54.2,4.15,20.85,C),H("Marco superior azul",1.15,.1,.14,-54.2,5.25,20.82,B),H("Banco murete izquierdo",.57,.46,5.15,-47.87,.23,17,U,!0),H("Coronación rojiza del banco",.63,.085,5.18,-47.87,.505,17,$),H("Banco de fondo",2.75,.46,.6,-49.16,.23,20.44,U,!0),H("Asiento de fondo",2.79,.085,.64,-49.16,.505,20.44,$),H("Marco de comunicados",1.64,1.02,.08,-49.4,1.52,20.75,m),X("Cartelera COMUNICADOS",`COMUNICADOS
HORARIOS · AVISOS`,1.48,.88,-49.4,1.52,20.69,"#31577d");for(let Se=0;Se<6;Se++)H("Hoja de comunicado",.17,.18,.012,-49.98+Se*.21,1.31,20.676,m);H("Tablero azul bajo escalera",.075,1.18,1.63,-53.22,1.5,15.12,B);for(let Se=0;Se<8;Se++)H("Aviso en tablero azul",.02,.31,.24,-53.17,1.28+Math.floor(Se/4)*.44,14.53+Se%4*.37,m);const et=["#2459af","#deded7","#9fa4a5","#785343","#353a3d"];for(let Se=0;Se<5;Se++){const xe=12.9+Se*.46,ze=Ae(et[Se],.72);H("Contenedor reciclaje "+(Se+1),.43,.73,.4,-52.77,.365,xe,ze,!0),H("Tapa contenedor",.46,.12,.43,-52.77,.79,xe,ze),H("Etiqueta reciclaje",.016,.21,.23,-52.54,.45,xe,m)}X("Señal de salida del patio","SALIDA",.65,.34,-54.85,3.7,20.69,"#2c8054");for(const Se of[12.1,18.1])H("Canaleta de pavimento",4.1,.008,.038,-50.6,.012,Se,C)}{let D=function(K,M,P,q,k,F,oe,Q,Ee=!1){const ke=S(E,l(M),P,c(q),l(k),F,c(oe),Q,Ee);return ke.name=K,ke},H=function(K,M,P,q){const k=new Ft;return k.name=K,k.position.set(l(M),0,c(P)),k.userData.campusAction=q,E.add(k),k},rt=function(K,M,P,q,k,F=!1){const oe=new Mn(we,k,M);oe.name=F?"Flores anaranjadas":"Follaje irregular instanciado";for(let Q=0;Q<M;Q++){const Ee=Q*2.399963,ke=q*Math.sqrt((Q+.5)/M);ge.position.set(P[0]+Math.cos(Ee)*ke,P[1]+Math.sin(Q*3.1)*q*.42,P[2]+Math.sin(Ee)*ke);const Ye=(F?.09:.31)*(1+Q%5*.12);ge.scale.set(Ye*1.4,Ye,Ye*1.15),ge.rotation.set(Q*.13,Ee,Q*.07),ge.updateMatrix(),oe.setMatrixAt(Q,ge.matrix)}return oe.instanceMatrix.needsUpdate=!0,oe.castShadow=!F,oe.receiveShadow=!0,oe.computeBoundingSphere(),K.add(oe),oe},kt=function(K,M,P){const q=new Ft;q.name="Palmera de hojas tridimensionales",q.position.set(l(K),.53,c(M)),E.add(q);const k=new Ze(new fn(.16,.25,P,10,10),T);k.position.y=P/2,k.castShadow=!0,q.add(k);const F=new Mn(new Qr(.19,.025,4,10),T,Math.floor(P/.32));for(let Q=0;Q<F.count;Q++)ge.position.set(0,.25+Q*.32,0),ge.rotation.set(Math.PI/2,0,0),ge.scale.setScalar(1.12-Q/F.count*.27),ge.updateMatrix(),F.setMatrixAt(Q,ge.matrix);F.instanceMatrix.needsUpdate=!0,q.add(F);const oe=new Ft;oe.position.y=P,q.add(oe),ne.push(oe);for(let Q=0;Q<12;Q++){const Ee=Q*Math.PI/6,ke=1.55+Q%3*.24,Ye=[],ot=[];for(let xt=0;xt<=8;xt++){const it=xt/8,Pt=ke*it,At=.65*Math.sin(Math.PI*it)-.75*it*it,vt=.27*Math.sin(Math.PI*it)+.018;for(const Ct of[-1,0,1])Ye.push(Math.cos(Ee)*Pt+Math.sin(Ee)*Ct*vt,At+(Ct===0?.065:0),Math.sin(Ee)*Pt-Math.cos(Ee)*Ct*vt);if(xt<8){const Ct=xt*3;ot.push(Ct,Ct+3,Ct+1,Ct+1,Ct+3,Ct+4,Ct+1,Ct+4,Ct+2,Ct+2,Ct+4,Ct+5)}}const qe=new Qt;qe.setAttribute("position",new Ot(Ye,3)),qe.setIndex(ot),qe.computeVertexNormals();const ut=new Ze(qe,new hn({color:Q%3===0?"#657942":"#3f6b35",roughness:.94,side:on}));ut.castShadow=!0,oe.add(ut)}},Se=function(K,M,P,q){const k=new Ft;k.name=K,k.position.set(l(M),0,c(P)),k.rotation.y=q,E.add(k),S(k,.39,.52,.24,0,1.12,0,$e);const F=new Ze(new ni(.17,12,8),ct);F.position.y=1.52,k.add(F);const oe=new Ze(new ni(.172,12,8,0,Math.PI*2,0,Math.PI*.52),et);oe.position.y=1.55,k.add(oe);const Q=[];for(const Ee of[-1,1]){const ke=new Ft;ke.position.set(Ee*.25,1.34,0),k.add(ke),S(ke,.12,.43,.13,0,-.21,0,ct);const Ye=new Ft;Ye.position.set(Ee*.105,.86,0),k.add(Ye),S(Ye,.17,.72,.19,0,-.36,0,_t),S(Ye,.18,.11,.25,0,-.75,.03,se),Q.push(ke,Ye)}return k.traverse(Ee=>{Ee.isGroup&&(Ee.userData.photoReference="CAFETERIA-R13")}),{g:k,limbs:Q}};const E=b("Plaza cafetería · reconstrucción R16");E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="PLAZA-R16";const U=Ae("#00469b",.89),G=Ae("#898276",.97),C=Ae("#783e35",.83),B=Ae("#777f83",.83,.35),se=Ae("#252a2e",.68,.35),$=Ae("#b52630",.64,.25),ue=Ae("#d2aa4d",.88),m=Ae("#71654d",.96),_=Ae("#496b37",.94),T=Ae("#71604d",.98);G.userData.senatiSurface="concrete",U.userData.senatiSurface="concrete",B.userData.senatiSurface="metal",T.userData.senatiSurface="bark",D("Remate de cubierta del pasaje",1.05,.18,2.24,-55.1,2.81,7.55,B);const N=new bi;N.moveTo(c(0),0),N.lineTo(c(2.1),0),N.lineTo(c(2.1),.7),N.lineTo(0,2.42),N.closePath();const X=new Ze(new Yi(N,{depth:l(.12),bevelEnabled:!1}),U);X.name="Zócalo azul diagonal junto a cafetería",X.rotation.y=Math.PI/2,X.position.set(l(-54.36),0,c(11.12)),E.add(X),D("Jardinera azul frontal",.88,.58,1.52,-48.62,.29,10.65,U,!0),D("Tierra jardinera azul",.68,.035,1.32,-48.62,.6,10.65,m);const O=a.getObjectByName("Árbol central del patio R15"),ne=[],ge=new ln,we=new cr(1,1),De=Ae("#bc683f",.88);if(O){const K=new Ft;K.name="Copa natural R16",O.add(K),rt(K,62,[0,5.55,0],1.65,_),rt(K,26,[0,6.15,.12],1.55,De,!0),ne.push(K),O.traverse(M=>{M.isMesh&&M.material===v.trunk&&(M.material=T)})}D("Jardinera de palmeras",3.3,.48,4,-49.15,.24,-10.72,G,!0),D("Tierra de jardinera de palmeras",3.07,.055,3.75,-49.15,.505,-10.72,m),D("Borde de jardinera de palmeras",.14,.09,4,-47.45,.52,-10.72,C),kt(-49.9,-11.6,7.8),kt(-48.7,-9.55,6.65),rt(E,42,[l(-48.55),2.1,c(-10.8)],.89,_),D("Edificio azul posterior terraza",1.35,4.55,6,-55.965,2.275,-6.55,U,!0),D("Zócalo beige edificio posterior",.36,1.15,6,-55.42,.575,-6.55,G),D("Remate superior edificio posterior",.65,.2,6.15,-55.36,4.59,-6.55,U);for(const K of[-8.45,-6.85,-5.25])D("Marco negro ventana posterior",.09,.9,.88,-55.24,3.25,K,se),D("Cristal ventana posterior",.035,.76,.72,-55.18,3.25,K,v.glass),D("Montante ventana posterior",.06,.78,.04,-55.15,3.25,K,se);for(let K=0;K<14;K++){const M=-9.4+K*.43;y(E,[l(-55.37),4.69,c(M)],[l(-55.37),5.05,c(M+.21)],.014,B),y(E,[l(-55.37),5.05,c(M+.21)],[l(-55.37),4.69,c(M+.43)],.014,B)}const yt=new Ft;yt.name="Árbol denso extremo derecho R17",yt.position.set(l(-49.55),.53,c(-12.1)),yt.userData.photoReference="CAFETERIA-R13",E.add(yt),y(yt,[0,0,0],[.14,4.5,.08],.17,T);for(let K=0;K<7;K++){const M=K*2.4,P=Math.cos(M),q=Math.sin(M);y(yt,[.1,2+K*.27,0],[P*1.1,4.4+K*.2,q*.85],.065,T),rt(yt,23,[P*.85,4.5+K*.2,q*.7],.75,_)}const ft=new Ft;ft.name="Árbol posterior de ramas finas",ft.position.set(l(-54.4),0,c(-8.7)),ft.userData.photoReference="CAFETERIA-R13",E.add(ft),y(ft,[0,0,0],[.18,3.75,0],.1,T);for(let K=0;K<11;K++){const M=K*2.399963,P=Math.cos(M),q=Math.sin(M),k=2.15+K*.12;y(ft,[.1,k,0],[P*.95,k+1.2,q*.82],.035,T);for(let F=0;F<3;F++)y(ft,[P*.67,k+.82,q*.57],[P*(1.1+F*.12)+q*.24,k+1.25+F*.15,q*(1+F*.08)-P*.24],.015,T)}L("Plataforma industrial junto a cafetería",-53.48,-14.65,4.8,11,0,"road"),D("Cerramiento posterior industrial",.2,3.4,10.6,-55.15,1.7,-14.75,G,!0);const Ht=D("Cubierta industrial inclinada",3.25,.15,10.7,-53.57,4.04,-14.75,B);Ht.rotation.z=.09;for(const K of[-19.8,-16.45,-13.1,-9.75])D("Columna metálica industrial",.17,3.8,.17,-52.05,1.9,K,se,!0),D("Viga transversal industrial",3.14,.16,.17,-53.5,3.76,K,se);D("Viga longitudinal industrial",.18,.27,10.55,-52.05,3.74,-14.75,se);const Me=new Mn(x,B,18);Me.name="Nervaduras de cerramiento metálico";for(let K=0;K<18;K++)ge.position.set(l(-49)+2.78,1.4,c(-15)-1.25+K*.147),ge.scale.set(.065,2.57,.035),ge.rotation.set(0,0,0),ge.updateMatrix(),Me.setMatrixAt(K,ge.matrix);Me.instanceMatrix.needsUpdate=!0,Me.receiveShadow=!0,E.add(Me);const st=w(E,`SEGURIDAD INDUSTRIAL
USAR EPP
ACCESO AUTORIZADO`,.94,.72,l(-49)+2.83,2.32,c(-15),"#345c80",Math.PI/2);st.name="Cartel de seguridad industrial",H("Información de seguridad industrial",-45.65,-15,{kind:"info",title:"Seguridad industrial",body:"En los talleres, utiliza el equipo de protección indicado y sigue las instrucciones del responsable. Simulación educativa.",range:1.4,priority:-2}),D("Banca de descanso industrial",.55,.45,2.5,-45.7,.225,-17.2,G,!0),D("Asiento banca industrial",.58,.08,2.53,-45.7,.49,-17.2,C);for(const K of[-17.95,-17.2,-16.45])H("Asiento descanso industrial",-45.7,K,{kind:"bench",title:"Sentarse · banca exterior",seatTop:.53,yaw:-Math.PI/2,range:1.35});L("Vereda elevada cafetería R16",-44.9,-.5,1,8.7,.13,"road");for(const[K,M]of[[-3.65,2.2],[2.7,2.25]])D("Bordillo amarillo de vereda",.12,.13,M,-44.38,.065,K,ue);const gt=new Ft;gt.name="Hidrante rojo cafetería",gt.position.set(l(-44.75),0,c(4.1)),E.add(gt);for(const[K,M,P,q]of[[.23,.25,.12,.06],[.12,.14,.95,.59],[.18,.15,.16,1.12]]){const k=new Ze(new fn(K,M,P,16),$);k.position.y=q,k.castShadow=!0,gt.add(k)}for(const K of[-1,1]){const M=new Ze(new fn(.1,.1,.18,12),$);M.rotation.z=Math.PI/2,M.position.set(K*.19,.82,0),gt.add(M)}d.push({x0:l(-44.75)-.24,x1:l(-44.75)+.24,z0:c(4.1)-.24,z1:c(4.1)+.24}),H("Hidrante · información",-44.2,4.1,{kind:"info",title:"Hidrante contra incendios",body:"Equipo de emergencia. No manipular sin autorización y capacitación.",range:1.25});for(const K of a.children.filter(M=>M.name==="Zona de seguridad circular")){const M=K.children.find(k=>{var F;return((F=k.geometry)==null?void 0:F.type)==="CircleGeometry"}),P=K.children.find(k=>{var F;return((F=k.geometry)==null?void 0:F.type)==="RingGeometry"});M&&(M.material=Ae("#679b89",.94)),P&&(P.material=ue);const q=K.children.find(k=>{var F;return((F=k.geometry)==null?void 0:F.type)==="PlaneGeometry"});if(q){K.remove(q),q.geometry.dispose(),(He=q.material.map)==null||He.dispose(),q.material.dispose();const k=document.createElement("canvas");k.width=1024,k.height=512;const F=k.getContext("2d");F.clearRect(0,0,1024,512),F.fillStyle="#f0f0e8",F.textAlign="center",F.textBaseline="middle",F.font="bold 156px Arial",F.fillText("ZONA",512,156,940),F.fillText("SEGURA",512,345,940);const oe=new Pn(k);oe.colorSpace=cn;const Q=new Ze(new Sn(5.45,2.72),new In({map:oe,transparent:!0,alphaTest:.1,depthWrite:!1}));Q.name="Pintura ZONA SEGURA",Q.position.y=.012,Q.rotation.x=-Math.PI/2,Q.rotateZ(Math.PI/2),K.add(Q)}}for(let K=0;K<5;K++)H("Reciclaje "+K,-52.25,12.9+K*.46,{kind:"recycle",title:"Separar residuos",range:1,priority:-2});H("Panel de comunicados",-49.4,19.45,{kind:"info",title:"Comunicados de Administración Industrial",body:"Consulta los avisos y horarios en los canales oficiales de tu escuela. Panel de simulación.",range:1.35,priority:-2});for(const K of[15.5,17,18.5])H("Banco patio",-47.87,K,{kind:"bench",title:"Sentarse · banco del patio",seatTop:.55,yaw:Math.PI/2,range:1.4});const Xe=b("Relieve lejano de Lima R16",l(-187),-1.3,0);Xe.userData.visualOnly=!0;for(let K=0;K<2;K++){const M=[],P=[];for(let oe=0;oe<=90;oe++){const Q=-160+oe*320/90,Ee=12+5*Math.sin(oe*.17+K)+2.5*Math.cos(oe*.34)+1.4*Math.sin(oe*.69);if(M.push(-K*26,0,c(Q),-K*26-l(6+5*Math.sin(oe*.45)),Math.max(4,Ee+K*6),c(Q)),oe<90){const ke=oe*2;P.push(ke,ke+1,ke+2,ke+1,ke+3,ke+2)}}const k=new Qt;k.setAttribute("position",new Ot(M,3)),k.setIndex(P),k.computeVertexNormals();const F=new Ze(k,new hn({color:K?"#a6a8ae":"#92969e",roughness:1,side:on}));Xe.add(F)}const ct=Ae("#ba8e6b",.85),$e=Ae("#145395",.87),_t=Ae("#26323d",.89),et=Ae("#3a3029",.94),xe=Se("NPC atención de cafetería",-55.45,2.62,0),ze=Se("NPC estudiante del patio",-45.3,.1,0);a.userData.tickCafeR16=(K,M)=>{var F,oe,Q;(Q=(F=a.getObjectByName("Cafetería y caseta técnica"))==null?void 0:(oe=F.userData).updateDoors)==null||Q.call(oe,K,M);const P=K*.001;for(let Ee=0;Ee<ne.length;Ee++)ne[Ee].rotation.z=.022*Math.sin(P*1.15+Ee),ne[Ee].rotation.x=.013*Math.cos(P*.92+Ee);xe.limbs[0].rotation.x=-.2-.18*Math.sin(P*2),xe.limbs[2].rotation.x=-.22-.14*Math.cos(P*2.2);const q=P*.42;ze.g.position.z=c(.4+1.65*Math.sin(q)),ze.g.rotation.y=Math.cos(q)>0?0:Math.PI;const k=.45*Math.sin(P*7);ze.limbs[0].rotation.x=k,ze.limbs[1].rotation.x=-k,ze.limbs[2].rotation.x=-k,ze.limbs[3].rotation.x=k}}const Ce=b("Caseta con puertas grises y avisos",l(-28.7),0,c(16.2));S(Ce,4.3,2.8,3.1,0,1.4,0,v.white),S(Ce,4.5,.16,3.3,0,2.9,0,v.white);for(const E of[-.8,.8])S(Ce,.04,2.25,1.3,-2.17,1.16,E,v.stone),w(Ce,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,E,"#9b7625",-Math.PI/2);const dt=b("ETI y patio de circulación R19");dt.userData.photoReference="CAFETERIA-R13",dt.userData.visualRevision="ETI-R19",dt.userData.accessRevision="ETI-ACCESS-R19.3";{let D=function(de,nt,St,bt,Mt,Bt,Ut,Jt,Wt=!1){const $t=S(dt,l(nt),St,c(bt),l(Mt),Bt,c(Ut),Jt,Wt);return $t.name=de,$t},H=function(de,nt,St,bt){const Mt=new Ft;return Mt.name=de,Mt.position.set(l(nt),0,c(St)),Mt.userData.campusAction={kind:"info",title:de,body:bt,range:1.45,priority:-2},dt.add(Mt),Mt},N=function(de,nt,St,bt=dt){const Mt=new Mn(x,St,nt.length);Mt.name=de;for(let Bt=0;Bt<nt.length;Bt++){const[Ut,Jt,Wt,$t,Zt,tn]=nt[Bt];T.position.set(l(Ut),Jt,c(Wt)),T.scale.set(l($t),Zt,c(tn)),T.rotation.set(0,0,0),T.updateMatrix(),Mt.setMatrixAt(Bt,T.matrix)}return Mt.instanceMatrix.needsUpdate=!0,Mt.computeBoundingSphere(),Mt.castShadow=Mt.receiveShadow=!0,bt.add(Mt),Mt},O=function(de,nt){const St=new Ft;St.name=nt,St.userData.photoReference="CAFETERIA-R13",X.add(St),S(St,l(5.5),2.65,c(2.7),0,de+1.325,0,E,de===0);for(const bt of[-1.37,1.37]){const Mt=[];for(let Bt=0;Bt<28;Bt++)Mt.push([-2.61+Bt*.193,de+1.33,bt,.055,2.39,.085]);N("Corrugado longitudinal de acero",Mt,E,St)}for(const bt of[-2.77,2.77])for(const Mt of[-1.31,1.31])S(St,l(.12),2.69,c(.13),l(bt),de+1.325,c(Mt),U);for(const bt of[-1.37,1.37])for(const Mt of[.09,2.55])S(St,l(5.6),.15,c(.12),0,de+Mt,c(bt),U);for(const bt of[-.67,.67]){S(St,l(.06),2.35,c(1.23),l(2.78),de+1.33,c(bt),E);for(const Mt of[.28,2.35])S(St,l(.1),.16,c(.21),l(2.83),de+Mt,c(bt),U);for(const Mt of[-.36,.36])S(St,l(.09),2.09,c(.045),l(2.85),de+1.32,c(bt+Mt),v.steel);S(St,l(.12),.07,c(.28),l(2.91),de+1.14,c(bt),U)}for(const bt of[-2.55,2.55])for(const Mt of[-1.15,1.15])S(St,l(.35),.15,c(.35),l(bt),de+.075,c(Mt),U);return St},ge=function(de,nt,St,bt,Mt,Bt,Ut,Jt,Wt=!1){const $t=S(ne,l(nt),St,c(bt),l(Mt),Bt,c(Ut),Jt,Wt);return $t.name=de,$t},_t=function(de,nt){const St=[];for(let bt=0;bt<=nt+.001;bt+=.25)St.push([bt,1.2,0,.035,2.38,.035]);for(let bt=.15;bt<2.4;bt+=.27)St.push([nt/2,bt,0,nt,.028,.035]);N("Malla negra cuadriculada",St,U,de),S(de,l(nt),.075,.065,l(nt/2),2.43,0,U),S(de,l(nt),.075,.065,l(nt/2),.08,0,U)},Q=function(de,nt,St,bt,Mt,Bt=0){const Ut=b(de,l(nt),Bt,c(St));Ut.userData.photoReference="CAFETERIA-R13";const Jt=Ae(bt,.65,.18),Wt=new fn(.36,.36,.19,16);S(Ut,1.9,.28,Mt,0,.62,0,U,!0),S(Ut,1.83,1.5,1.55,0,1.49,-Mt/2+.79,Jt),S(Ut,1.56,.62,.035,0,1.79,-Mt/2-.002,v.glass);for(const Zt of[-1,1]){S(Ut,.035,.57,1.05,Zt*.926,1.8,-Mt/2+.78,v.glass);for(const tn of[-Mt/2+.82,Mt/2-.92]){const gn=new Ze(Wt,$);gn.rotation.z=Math.PI/2,gn.position.set(Zt*.94,.36,tn),Ut.add(gn);const yn=new Ze(new fn(.17,.17,.205,12),E);yn.rotation.z=Math.PI/2,yn.position.copy(gn.position),Ut.add(yn)}S(Ut,.31,.18,.05,Zt*.66,.69,Mt/2+.02,se)}const $t=Mt-1.64;S(Ut,1.9,.15,$t,0,.91,.76,Jt);for(const Zt of[-1,1])for(let tn=0;tn<5;tn++)S(Ut,.045,.055,$t,Zt*.92,1.2+tn*.32,.76,Jt);for(const Zt of[-1,1])for(const tn of[-.7,.75,Mt/2-.1])S(Ut,.065,1.72,.065,Zt*.93,1.75,tn,E);for(let Zt=0;Zt<6;Zt++)S(Ut,1.88,.06,.065,0,1.12+Zt*.29,Mt/2-.055,Jt);for(const Zt of[-.93,0,.93])S(Ut,.065,1.74,.07,Zt,1.74,Mt/2-.07,E);return S(Ut,1.98,.12,.14,0,.48,Mt/2+.09,U),Ut};const E=Ae("#737d80",.84,.34),U=Ae("#292f34",.82,.25),G=Ae("#d9d9d3",.94),C=Ae("#16447b",.9),B=Ae("#898276",.96),se=Ae("#a32d38",.83),$=Ae("#292b2c",.96),ue=Ae("#a98054",.96),m=Ae("#3f6136",.95),_=Ae("#d2aa4d",.92);for(const de of[G,B,C])de.userData.senatiSurface="concrete";E.userData.senatiSurface="metal";const T=new ln,X=b("Contenedor gris de apoyo",l(-49),0,c(-15));X.userData.photoReference="CAFETERIA-R13",O(0,"Contenedor inferior R19"),O(2.65,"Contenedor superior R19");const ne=b("Escuela de Tecnologías de la Información",l(-46.3),0,c(-23.5));ne.userData.photoReference="CAFETERIA-R13",ne.userData.visualRevision="ETI-R19",L("Planta baja ETI y acceso",-46.3,-23.5,5.7,9.5,0,"road"),L("Galería peatonal y estacionamiento ETI",-43.25,-23.85,2.5,8.6,0,"road"),ge("Muro frontal ETI soporte del banner",5.65,6.18,.25,0,3.09,4.62,C,!0),ge("Muro posterior ETI",5.65,6.18,.24,0,3.09,-4.62,G,!0),ge("Muro izquierdo ETI",.25,6.18,9.05,-2.72,3.09,0,G,!0),ge("Losa entre niveles ETI",5.67,.23,9.32,0,3.1,0,G),ge("Fachada superior blanca ETI",.2,2.84,9.25,2.73,4.63,0,G);for(const[de,nt]of[[-3.25,2.65],[1.95,5.05]])ge("Muro retranqueado planta inferior",.2,2.88,nt,1.95,1.44,de,B,!0);for(const de of[-4.42,0,4.39])ge("Pilar inferior ETI",.25,3,.25,2.65,1.5,de,G,!0);ge("Dintel acceso ETI",.3,.4,1.48,1.95,2.68,-1.25,C);const we=new Wn({color:"#526c76",roughness:.27,transparent:!0,opacity:.75,depthWrite:!1});for(let de=0;de<7;de++){const nt=-3.75+de*1.25;ge("Marco ventana superior ETI "+(de+1),.065,1.55,1.12,2.86,4.73,nt,U),ge("Vidrio ventana superior ETI",.035,1.4,.96,2.905,4.73,nt,we),ge("Montante ventana ETI",.06,1.42,.05,2.94,4.73,nt,U)}ge("Jardinera longitudinal ETI",.57,.4,8.85,2.96,3.61,0,G),ge("Tierra de jardinera ETI",.43,.045,8.7,2.99,3.83,0,ue);const De=new Mn(g,m,60);De.name="Vegetación jardinera segundo nivel";for(let de=0;de<60;de++)T.position.set(l(2.98)+(de%2-.5)*.13,3.95+de%3*.05,c(-4.22+de*.143)),T.scale.set(.17,.22,.15),T.rotation.set(de*.27,de*.41,0),T.updateMatrix(),De.setMatrixAt(de,T.matrix);De.instanceMatrix.needsUpdate=!0,De.computeBoundingSphere(),ne.add(De);const rt=ge("Cubierta metálica inclinada ETI",6.12,.17,9.78,0,6.29,0,C);rt.rotation.z=-.065;const kt=ge("Alero sobresaliente ETI",6.16,.16,.35,0,6.29,4.84,U);kt.rotation.z=-.065;const yt=document.createElement("canvas");yt.width=1024,yt.height=1280;const ft=yt.getContext("2d");ft.fillStyle="#071c3b",ft.fillRect(0,0,1024,1280),ft.fillStyle="#092a56",ft.fillRect(0,0,1024,800);for(let de=0;de<9;de++){const nt=32+de*113;ft.fillStyle=de%2?"#123d6c":"#0a2449",ft.fillRect(nt,45,86,650);for(let St=0;St<19;St++)ft.fillStyle=(St+de)%4===0?"#45b8ed":"#1a5589",ft.fillRect(nt+8,70+St*30,65,4),ft.fillStyle="#7ed0f4",ft.fillRect(nt+13,75+St*30,5,5)}ft.fillStyle="#e5edf5",ft.textAlign="left",ft.font="bold 58px Arial",ft.fillText("ETI",735,90,230),ft.font="bold 44px Arial",ft.fillText("SENATI",735,145,255),ft.beginPath();for(let de=0;de<6;de++){const nt=de*Math.PI/3,St=678+38*Math.cos(nt),bt=91+38*Math.sin(nt);de?ft.lineTo(St,bt):ft.moveTo(St,bt)}ft.closePath(),ft.fill(),ft.strokeStyle="#12355c",ft.lineWidth=8,ft.beginPath(),ft.moveTo(695,76),ft.lineTo(667,76),ft.lineTo(660,90),ft.lineTo(695,96),ft.lineTo(688,108),ft.lineTo(662,108),ft.stroke(),ft.fillStyle="#06152b",ft.fillRect(0,520,1024,285),ft.fillStyle="#f2f4f4",ft.font="bold 62px Arial";for(const[de,nt]of["ESCUELA DE","TECNOLOGÍAS DE","LA INFORMACIÓN"].entries())ft.fillText(nt,50,598+de*72,930);ft.fillStyle="#07529a",ft.fillRect(0,805,1024,305),ft.fillStyle="#93b9d8";for(let de=0;de<10;de++)for(let nt=0;nt<2;nt++)ft.fillRect(54+nt*492,844+de*22,250+de*71%150,3);ft.fillStyle="#e7e9e6",ft.fillRect(0,1110,1024,170),ft.fillStyle="#8d9ca9";for(let de=0;de<5;de++)ft.fillRect(70+de*192,1180,85,8);const Ht=new Pn(yt);Ht.colorSpace=cn;const Me=new Ze(new Sn(l(5.4),5.94),new In({map:Ht}));Me.name="Banner institucional ETI R19",Me.position.set(0,3.1,c(4.76)),ne.add(Me),H("Información Escuela de Tecnologías de la Información",-43,-19.1,"Escuela de Tecnologías de la Información (ETI) · SENATI. Consulta la oferta académica vigente en los canales oficiales. El banner reproduce únicamente el texto identificable en la referencia."),H("Acceso planta baja ETI",-43,-24.75,"Acceso al espacio de recepción recreado. Las aulas superiores no se modelan sin fotografías adicionales.");const st={x:-39,z:-25,w:5.5,run:4,low:-1.15,high:0},gt=b("Rampa continua de acceso industrial R19.3",l(st.x),0,c(st.z));gt.userData.photoReference="CAFETERIA-R13",gt.userData.accessRevision="ETI-ACCESS-R19.3",gt.rotation.y=Math.PI;const Xe=l(st.w),ct=c(st.run),$e=new Ze(as(Xe,ct,st.low,st.high,-1.3,-1.3),B);$e.name="Pavimento transitable de acceso ETI",$e.receiveShadow=!0,gt.add($e),f.push({ramp:!0,x:l(st.x),z:c(st.z),rot:Math.PI,w:Xe,run:ct,low:st.low,high:st.high});for(const de of[-1,1]){const nt=de*(Xe/2+.07),St=new Ze(as(.14,ct,st.low+.16,st.high+.16,-1.3,-1.3),B);St.name="Bordillo lateral rampa ETI",St.position.x=nt,St.receiveShadow=!0,gt.add(St),A(gt,[nt,st.low,ct/2],[nt,st.high,-ct/2]);const bt=l(st.x)-nt;d.push({x0:bt-.075,x1:bt+.075,z0:c(-27),z1:c(-23)})}const et=b("Reja junto a los contenedores",l(-43.55),0,c(-20.5));et.userData.photoReference="CAFETERIA-R13",_t(et,1.35),S(et,l(1.35),.1,c(.1),l(.675),.08,0,U,!0);for(const de of[-42.05,-35.95])D("Columna de portón central",.16,2.65,.16,de,1.325,-20.5,U,!0);const Se=b("Portón abierto de paso al taller",l(-42.05),0,c(-20.5)),xe=b("Portón abierto de paso al taller",l(-35.95),0,c(-20.5));for(const de of[Se,xe])de.userData.photoReference="CAFETERIA-R13",_t(de,2.85);Se.rotation.y=Math.PI/2,xe.rotation.y=Math.PI/2;for(const de of[-42.05,-35.95])d.push({x0:l(de)-.05,x1:l(de)+.05,z0:c(-23.35),z1:c(-20.5)});H("Portón de acceso industrial",-41,-19.4,"Portón mantenido abierto para el recorrido. Circula por la zona central y respeta la señalización. En el campus real, el acceso a talleres depende del personal autorizado.");const ze=b("Zona de seguridad ETI R19",l(-43),.023,c(-17));ze.userData.photoReference="CAFETERIA-R13";const K=new Ze(new lr(Math.min(l(1.13),c(1.13)),48),Ae("#679b89",.94));K.rotation.x=-Math.PI/2,ze.add(K);const M=Math.min(l(1.13),c(1.13)),P=new Ze(new xr(M-.08,M+.025,48),_);P.rotation.x=-Math.PI/2,P.position.y=.003,ze.add(P);const q=document.createElement("canvas");q.width=512,q.height=256;const k=q.getContext("2d");k.clearRect(0,0,512,256),k.font="bold 80px Arial",k.textAlign="center",k.textBaseline="middle",k.fillStyle="#f4f2e8",k.fillText("ZONA",256,79,480),k.fillText("SEGURA",256,176,480);const F=new Pn(q);F.colorSpace=cn;const oe=new Ze(new Sn(M*1.65,M*.85),new In({map:F,transparent:!0,alphaTest:.1,depthWrite:!1}));oe.rotation.x=-Math.PI/2,oe.rotation.z=Math.PI,oe.position.y=.007,ze.add(oe),Q("Camión blanco de carga con rejillas",-34.1,-18.1,"#d4d3cb",5.5),Q("Vehículo azul detrás del portón",-43,-26.65,"#315674",2.65);const Ee=b("Carretilla de carga R19",l(-32.4),0,c(-18.2));Ee.userData.photoReference="CAFETERIA-R13",S(Ee,.82,.095,1.15,0,.19,0,U,!0);for(const de of[-1,1])for(const nt of[-.43,.43]){const St=new Ze(new fn(.11,.11,.08,10),$);St.rotation.z=Math.PI/2,St.position.set(de*.35,.11,nt),Ee.add(St)}y(Ee,[.34,.24,.5],[.34,1.05,.5],.032,E),y(Ee,[-.34,.24,.5],[-.34,1.05,.5],.032,E),y(Ee,[-.34,1.05,.5],[.34,1.05,.5],.032,E);for(let de=0;de<3;de++)for(let nt=0;nt<2;nt++)S(Ee,.35,.32,.52,(nt-.5)*.37,.4+de*.32,-.04,ue),S(Ee,.045,.012,.52,(nt-.5)*.37,.565+de*.32,-.04,B);H("Zona de carga y descarga",-35.65,-16.3,"Zona de carga recreada. Mantén libre el carril central y evita el área de maniobra. Vehículos estacionados de ambientación, no conducibles."),L("Vereda de carga ETI R19",-31.8,-18.65,1.65,7.15,.12,"brick");for(const de of[-15.45,-21.6])D("Bordillo amarillo vereda ETI",.12,.12,1.2,-32.67,.06,de,_);const ke=[];for(let de=0;de<18;de++)ke.push([-32.65,.017,-14.4+de*.08,.38,.02,.035]);N("Rejilla de drenaje ETI",ke,U);const Ye=a.children.find(de=>de.name==="Árbol de tronco blanqueado"&&Math.abs(de.position.x-l(-30))<.2&&Math.abs(de.position.z-c(-13))<.2);if(Ye){const de=new Ft;de.name="Copa irregular ETI",de.userData.photoReference="CAFETERIA-R13",Ye.add(de);const nt=new Mn(g,m,85);for(let St=0;St<85;St++){const bt=St*2.399963,Mt=1.6*Math.sqrt((St+.5)/85);T.position.set(Math.cos(bt)*Mt,4+Math.sin(St*2.1)*.72,Math.sin(bt)*Mt),T.scale.set(.31+St%4*.055,.29,.36),T.rotation.set(St*.18,bt,0),T.updateMatrix(),nt.setMatrixAt(St,T.matrix)}nt.instanceMatrix.needsUpdate=!0,nt.computeBoundingSphere(),nt.castShadow=!0,de.add(nt),Ye.userData.etiCrown=de}const ot=re(-30,-14.8,.02,!0,!1,7.2);ot.name="Palmera alta junto a ETI R19",ot.userData.photoReference="CAFETERIA-R13";const qe=b("Farola doble patio ETI",l(-36),0,c(-22));qe.userData.photoReference="CAFETERIA-R13",y(qe,[0,0,0],[0,5.7,0],.055,E);for(const de of[-1,1])y(qe,[0,5.3,0],[de*.95,5.85,0],.038,E),S(qe,.3,.085,.16,de*.95,5.85,0,G);for(let de=0;de<3;de++)y(dt,[l(-50),5.8+de*.45,c(-24.5)],[l(-28),5.6+de*.45,c(-24.5)],.009,U);const ut=b("NPC mantenimiento ETI R19",l(-35.35),0,c(-15.65));ut.userData.photoReference="CAFETERIA-R13";const xt=Ae("#e56d22",.89),it=Ae("#aa795b",.9),Pt=Ae("#e9d99a",.85);S(ut,.39,.52,.24,0,1.08,0,xt),S(ut,.41,.075,.25,0,1.04,0,Pt);for(const de of[-.11,.11])S(ut,.065,.49,.252,de,1.08,0,Pt);const At=new Ze(new ni(.16,12,8),it);At.position.y=1.49,ut.add(At);const vt=[];for(const de of[-1,1]){const nt=new Ft;nt.userData.photoReference="CAFETERIA-R13",nt.position.set(de*.105,.83,0),ut.add(nt),S(nt,.17,.7,.18,0,-.35,0,U),S(nt,.18,.11,.25,0,-.75,.04,$),vt.push(nt),S(ut,.13,.44,.14,de*.27,1.08,0,it)}const Ct=a.userData.tickCafeR16;a.userData.tickCafeR16=(de,nt)=>{Ct==null||Ct(de,nt);const St=de*.001;ut.position.z=c(-15.1+.65*Math.sin(St*.7)),ut.rotation.y=Math.cos(St*.7)>0?0:Math.PI,vt[0].rotation.x=.28*Math.sin(St*6),vt[1].rotation.x=-vt[0].rotation.x,Ye!=null&&Ye.userData.etiCrown&&(Ye.userData.etiCrown.rotation.z=.012*Math.sin(St*1.1))}}const Nt=b("Taller longitudinal de vidrio y portones azules",0,-1.15,c(-37));S(Nt,l(83),.9,c(11),0,.45,0,v.white,!0),S(Nt,l(83),4.9,c(10.5),0,3.35,0,v.glass),S(Nt,l(85),.45,c(12),0,6,0,v.stone);for(let E=-40;E<=40;E+=4)S(Nt,.1,5.2,.13,l(E),3.1,c(5.3),v.black);for(const E of[-31,-20,12,27]){S(Nt,6,4.7,.14,l(E),3,c(5.35),v.blue);for(let U=.9;U<5.3;U+=.14)S(Nt,5.94,.019,.04,l(E),U,c(5.44),v.black);w(Nt,"TALLER",2.6,.45,l(E),5.6,c(5.45))}for(const E of[-32,-5,31])Ne(E,-26.2,"#e5e7df",Math.PI/2,!0),pe(E-3,-23.4),pe(E+3,-23.4);Re("Vallado móvil naranja",-35.5,-26,1.8,Math.PI/2);{const E=a.getObjectByName("Vallado móvil naranja");E.position.y=-1.15,d.push({x0:l(-35.5)-.07,x1:l(-35.5)+.07,z0:c(-26)-.9,z1:c(-26)+.9})}for(const E of[-35.25,-34.85,-34.45,-34.05])pe(E,-27.85);for(const[E,U]of[[-8,0],[0,4],[6.6,11]])he((E+U)/2,34.2,U-E,3.4,-1);for(const E of[-5,2,9])re(E,34.2,-1,E===2,E===-5),ae(E+3.2,34.2,-.95);const Z=b("Gabinete rojo e hidrante",l(17),-1.15,c(-28.1));S(Z,.7,1.45,.28,0,1,0,v.red,!0),w(Z,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const E of[-.26,.26])S(Z,.05,.35,.06,E,.18,0,v.red);y(a,[l(24),0,c(-18.8)],[l(24),3,c(-18.8)],.075,v.red),y(a,[l(24),.4,c(-18.8)],[l(25),.4,c(-18.8)],.075,v.red);for(const E of[-28.1]){S(a,l(82),.02,.2,0,-1.132,c(E),v.black);for(let U=-40;U<=40;U+=1)S(a,.05,.025,.23,l(U),-1.12,c(E),v.steel)}for(const E of[-25,-8,10,26,40])for(const U of[-25.3,26.4])S(a,.75,.012,.75,l(E),-1.132,c(U),v.stone);for(let E=0;E<10;E++){const U=-27+E*5.8;S(a,7,.012,.08,l(49),-1.135,c(U),v.white),Ne(49,U+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][E%4],-Math.PI/2,!1,E===4)}for(let E=0;E<7;E++)S(a,5,.012,.45,l(39),-1.13,c(-17+E*.8),v.white);for(let E=0;E<12;E++){const U=S(a,4,.012,.08,l(38),-1.13,c(3+E*1.2),v.yellow);U.rotation.y=-.6}for(const E of[-8,10]){const U=b("Zona de seguridad del estacionamiento",l(42),-1.13,c(E)),G=new Ze(new lr(3.3,48),Ae("#83b3a2"));G.rotation.x=-Math.PI/2,U.add(G);const C=w(U,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");C.rotation.x=-Math.PI/2}const Fe=o?R2(o,{sx:h,sz:u,root:a,M:v,surface:L,box:S,rail:A,stairs:Y,ramp:ee,tree:re,planter:he,bench:_e,collisions:d}):null;if(!o){Y("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),Y("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),ee("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),ee("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),L("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),L("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),L("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),he(36,-15.5,4,6,0),re(36,-17,0,!0),re(36,-14,0,!1,!0);for(const U of[-8,-3])_e(35.4,U,Math.PI/2);const E=b("Monolito rojizo con pedestal azul",l(36),0,c(-1));S(E,.9,.45,.9,0,.22,0,v.blue,!0),S(E,.65,2.05,.65,0,1.47,0,Ae("#bc7259"));for(let U=0;U<4;U++){const G=new Ze(new Qr(.17,.025,5,12),v.trunk);G.position.set(0,.82+U*.43,.333),E.add(G)}}const be=b("Toldo azul del jardín exterior",l(37),-1.15,c(39));S(be,15,.12,6,0,3,0,Ae("#478e9f"));for(const E of[-7,0,7])for(const U of[-2.8,2.8])y(be,[E,0,U],[E,3,U],.055,v.black),S(be,.4,.25,.4,E,.12,U,v.yellow);for(const E of[16,24,33])re(E,34,-1,!1);for(const E of[17,23,30])ae(E,34,-.95);const Te=b("Mantenimiento de jardines · bolsas y carretilla");for(let E=0;E<13;E++){const U=new Ze(g,v.bag);U.scale.set(.35+E%3*.05,.32,.3),U.position.set(l(15+E*1.38),-.65,c(32.4+E%2*2.7)),Te.add(U);const G=new Ze(new cs(.1,.15,5),v.bag);G.position.copy(U.position).add(new J(0,.35,0)),Te.add(G)}const Pe=b("Carretilla de jardinería",l(17),-1.05,c(29));S(Pe,1.3,.15,.85,0,.35,0,v.trunk);for(const E of[-.5,.5]){y(Pe,[E,.1,0],[E,1,-.7],.028,v.black);const U=new Ze(new fn(.16,.16,.08,10),v.black);U.rotation.z=Math.PI/2,U.position.set(E,.16,.3),Pe.add(U)}for(let E=0;E<3;E++)S(Pe,.25,.4,.25,-.4+E*.38,.64,0,[v.red,v.yellow,v.green][E]);for(const E of[-25,-7,15,31])Ve(E,-28);Ve(42,-20,!0),Ve(-44,22,!0);for(const E of[-14,12]){const U=b("Papelera exterior",l(-32),0,c(E));S(U,.48,.82,.48,0,.41,0,v.black)}const Oe=b("Señal de salida y punto de reunión",l(37),-1.15,c(-25));y(Oe,[0,0,0],[0,3,0],.045),w(Oe,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const We=b("Pabellón colindante blanco y rojo",0,-1.15,c(-53));We.userData.photoReference="CAFETERIA-R13";{const E=Ae("#d2d3d1",.87,.16),U=Ae("#51595c",.9),G=Ae("#a63039",.87),C=Ae("#303b42",.9);E.userData.senatiSurface="metal",S(We,l(100),8.6,c(5),0,4.3,0,E),S(We,l(100.2),.55,c(5.2),0,8.52,0,U);const B=new Mn(x,U,29),se=new ln;for(let $=0;$<29;$++)se.position.set(0,.4+$*.28,c(2.525)),se.scale.set(l(100),.025,.04),se.updateMatrix(),B.setMatrixAt($,se.matrix);B.instanceMatrix.needsUpdate=!0,We.add(B);for(let $=0;$<24;$++){const ue=-46+$*4,m=3.8+$*7%5*.82;S(We,l(2.8),.92,.045,l(ue),m,c(2.57),$%4===3?U:G)}for(let $=-46;$<49;$+=8)S(We,l(4.4),2.75,.055,l($),1.5,c(2.58),C),S(We,l(4.65),.15,.12,l($),2.94,c(2.64),U)}const tt=b("Pabellón colindante del inicio");tt.userData.photoReference="CAFETERIA-R13",tt.userData.visualRevision="ACADEMIC-R21";{let D=function(xe,ze,K,M,P,q,k,F,oe,Q=!1){const Ee=S(xe,l(K),M,c(P),l(q),k,c(F),oe,Q);return Ee.name=ze,Ee},N=function(xe,ze,K,M,P,q,k){const F=new Ft;F.name=xe,F.userData.photoReference="CAFETERIA-R13",tt.add(F);const oe=(ze+K)/2,Q=K-ze,Ee=P-M;L(xe+" · suelo de recepción",oe,M+.8,Q,1.6,H,"tile"),D(F,"Muro posterior académico",Q,6.15,.25,oe,2.35,P,q,!0),D(F,"Muro lateral académico",.23,6.15,Ee,ze,2.35,(M+P)/2,q,!0),D(F,"Muro lateral académico",.23,6.15,Ee,K,2.35,(M+P)/2,q,!0),D(F,"Límite posterior de recepción",Q,2.7,.22,oe,H+1.35,M+1.6,C,!0);for(const[ut,xt]of[[ze,k-.74],[k+.74,K]]){const it=xt-ut;D(F,"Paño inferior académico",it,2.68,.24,(ut+xt)/2,H+1.34,M,q,!0),D(F,"Zócalo oscuro",it,.34,.055,(ut+xt)/2,H+.17,M-.15,se)}D(F,"Dintel entrada académica",1.48,.36,.25,k,H+2.51,M,G);for(const ut of[k-.72,k+.72])D(F,"Marco entrada académica",.09,2.3,.1,ut,H+1.15,M-.12,B);D(F,"Franja azul entre niveles",Q+.06,.29,.31,oe,2.08,M-.045,G),D(F,"Volumen superior académico",Q,2.86,Ee,oe,3.77,(M+P)/2,q);const ke=D(F,"Cubierta metálica inclinada académica",Q+.38,.16,Ee+.55,oe,5.35,(M+P)/2,se);ke.rotation.x=.028,D(F,"Alero oscuro frontal",Q+.4,.16,.43,oe,5.47,M-.14,C);function Ye(ut,xt,it,Pt){D(F,"Marco ventana académica",it+.1,Pt+.1,.08,ut,xt,M-.15,B),D(F,"Vidrio oscuro académico",it,Pt,.035,ut,xt,M-.207,v.glass);for(const At of[-it/4,it/4])D(F,"Montante de ventana",.05,Pt,.055,ut+At,xt,M-.24,B)}if(q===E)for(let ut=ze+1.8;ut<K-1;ut+=3)Ye(ut,3.75,2.55,1.26),Math.abs(ut-k)>2.2&&Ye(ut,.84,2.55,1.28);else{Ye(ze+2.15,3.14,1.65,3.28),D(F,"Sección vertical azul de edificio beige",.94,4.8,.3,ze+.7,1.68,M-.04,G);for(let xt=ze+4.25;xt<K-1.2;xt+=2.9)Math.abs(xt-k)>2.1&&Ye(xt,.85,2.48,1.25);const ut=D(F,"Marquesina metálica corrugada",Q-3,.11,1,oe+.85,1.77,M-.54,B);ut.rotation.x=-.12;for(let xt=ze+2;xt<K-.2;xt+=.25){const it=D(F,"Nervadura marquesina",.04,.045,1.02,xt,1.83,M-.54,C);it.rotation.x=-.12}}L(xe+" · descanso de acceso",k,M-.13,1.8,.56,H,"tile");const ot=M-.41-36.8;ee("Rampa de acceso · "+xe,k,36.8+ot/2,l(1.65),c(ot),-.96,H,Math.PI,-1.28);const qe=new Ft;return qe.name="Información · "+xe,qe.position.set(l(k),H,c(M+.4)),qe.userData.campusAction={kind:"info",title:xe,body:"Acceso de recepción recreado a partir de fotografías. Las aulas no visibles no se han reconstruido.",range:1.25,priority:-2},F.add(qe),F},kt=function(xe,ze,K){const M=new Ft;M.name="Cactus columnar",M.position.set(l(xe),.15,c(ze)),M.userData.photoReference="CAFETERIA-R13",X.add(M);const P=new fn(.067,.088,K,9),q=new Ze(P,m);q.position.y=K/2,q.castShadow=!0,M.add(q);for(const k of[-1,1]){const F=K*(k<0?.38:.58),oe=k*.16;y(M,[0,F,0],[oe,F+.04,0],.048,m),y(M,[oe,F+.04,0],[oe,F+.33,0],.048,m)}};const E=Ae("#e1e2dc",.94),U=Ae("#91877a",.96),G=Ae("#16447e",.9),C=Ae("#303b3f",.87),B=Ae("#788589",.65,.35),se=Ae("#383e41",.92),$=Ae("#8a7c63",.96),ue=Ae("#496b3f",.94),m=Ae("#4b785b",.93),_=Ae("#cba64f",.92),T=Ae("#b3ada0",.97);for(const xe of[E,U,G,T])xe.userData.senatiSurface="concrete";B.userData.senatiSurface="metal";const H=-.72;{let vt=function(Et,te,ve,Ge,at,Je,lt=!1){const Lt=lt?Ye:qe,Kt=(Vt,Be,zt,Gt,Xt,an,rn=!1,mn=0)=>{if(!(zt-Be<.001||Xt-Gt<.001))return lt?Q(Vt,.23,Xt-Gt,zt-Be,Lt+mn,(Gt+Xt)/2,(Be+zt)/2,an,rn):Q(Vt,zt-Be,Xt-Gt,.23,(Be+zt)/2,(Gt+Xt)/2,Lt+mn,an,rn)};Kt("Antepecho blanco médico",at[0][0],Je,Et,ve,K,!lt&&Et<0),Kt("Dintel blanco médico",at[0][0],Je,Ge,te,K,!1);for(let Vt=0;Vt<at.length;Vt++){const[Be,zt]=at[Vt];Vt>0&&Kt("Pilar blanco entre ventanas",at[Vt-1][1],Be,ve,Ge,K,Et<0);const Gt=(Xt,an,rn,mn,Fn,Jn=0)=>Kt("Marco / cristal Servicio Médico",Xt,an,rn,mn,Fn,!1,Jn);Gt(Be,zt,ve,ve+.055,P,-.035),Gt(Be,zt,Ge-.055,Ge,P,-.035);for(const Xt of[Be,zt,(Be+zt)/2,Be+(zt-Be)*.25,Be+(zt-Be)*.75])Gt(Xt-.027,Xt+.027,ve,Ge,P,-.035);Gt(Be,zt,Ge-.25,Ge-.2,P,-.035),Gt(Be+.035,zt-.035,ve+.05,Ge-.05,q,.025),Et<0&&!lt&&Q("Colisión de ventanal médico",zt-Be,.04,.18,(Be+zt)/2,it-.03,qe,K,!0)}Kt("Pilar extremo blanco",at.at(-1)[1],Je,ve,Ge,K,Et<0)},Ut=function(Et,te,ve,Ge,at,Je){var zt,Gt;const lt=document.createElement("canvas");lt.width=160,lt.height=40;const pt=lt.getContext("2d");pt.clearRect(0,0,160,40),pt.fillStyle="#fff",pt.font="bold 27px Arial",pt.textAlign="center",pt.textBaseline="middle",pt.fillText(Et,80,20,154);const Lt=(Gt=(zt=pt.getImageData)==null?void 0:zt.call(pt,0,0,160,40))==null?void 0:Gt.data;if(!Lt){const Xt=S(xe,l(te),ve,.022,l(Ge),at,c(Je),P);Xt.name=Et;return}const Kt=[];for(let Xt=0;Xt<40;Xt++){let an=-1;for(let rn=0;rn<=160;rn++){const mn=rn<160&&Lt[(Xt*160+rn)*4+3]>125;mn&&an<0&&(an=rn),!mn&&an>=0&&(Kt.push([an,rn,Xt]),an=-1)}}if(!Kt.length)return;const Vt=new Mn(x,P,Kt.length),Be=new ln;Vt.name="Letras metálicas 3D · "+Et;for(let Xt=0;Xt<Kt.length;Xt++){const[an,rn,mn]=Kt[Xt];Be.position.set(l(Ge+(80-(an+rn)/2)*te/160),at+(20-mn-.5)*ve/40,c(Je)),Be.scale.set(l((rn-an)*te/160),ve/40,.035),Be.updateMatrix(),Vt.setMatrixAt(Xt,Be.matrix)}Vt.instanceMatrix.needsUpdate=!0,Vt.computeBoundingSphere(),Vt.castShadow=!0,xe.add(Vt)};const xe=new Ft;xe.name="Edificio académico blanco R21",xe.userData.photoReference="CAFETERIA-R13",xe.userData.visualRevision="MEDICAL-R23",tt.add(xe);const ze={left:-26.2,right:-8,front:32.12,back:49.8,passX:-28,passW:3.1,low:-1.15,landing:-.65,roof:2.12};xe.userData.dimensions=ze;const K=Ae("#e4e4df",.94),M=Ae("#173766",.93),P=Ae("#b9baba",.48,.57),q=new Wn({color:"#798b90",roughness:.35,metalness:.08,transparent:!0,opacity:.7}),k=Ae("#9f3036",.88,.15),F=Ae("#b6b6ae",.88),oe=Ae("#527a3b",.95);K.userData.senatiSurface="concrete",M.userData.senatiSurface="concrete",P.userData.senatiSurface="metal";const Q=(Et,te,ve,Ge,at,Je,lt,pt,Lt=!1)=>D(xe,Et,te,ve,Ge,at,Je,lt,pt,Lt),Ee=(Et,te,ve=.025,Ge=P)=>y(xe,[l(Et[0]),Et[1],c(Et[2])],[l(te[0]),te[1],c(te[2])],ve,Ge),ke=(Et,te,ve,Ge,at)=>{const Je=new Ft;return Je.name=Et,Je.position.set(l(te),ve,c(Ge)),Je.userData.campusAction=at,xe.add(Je),Je},{left:Ye,right:ot,front:qe,back:ut,low:xt,landing:it,roof:Pt}=ze,At=(Ye+ot)/2,Ct=-9.25,de=[[-25.45,-23],[-22.65,-20.2],[-19.85,-17.4],[-17.05,-14.6],[-14.25,-11.8]];Q("Muro azul institucional médico",.78,2.78,.28,-25.85,it+1.39,qe-.045,G,!0),vt(it,2.02,.42,1.42,de,-10.95),Q("Pilar junto a puerta secundaria",.55,2.65,.25,-10.67,it+1.325,qe,K,!0),Q("Pilar extremo acceso secundario",.42,2.65,.25,-8.18,it+1.325,qe,K,!0),Q("Dintel puerta secundaria",2.05,.38,.25,Ct,it+2.46,qe,K);for(const Et of[Ct-.85,Ct+.85])Q("Marco puerta secundaria",.075,2.25,.1,Et,it+1.125,qe-.13,P);Q("Zócalo negro médico",15.1,.2,.1,-18.65,it+.1,qe-.18,se),Q("Franja azul entre niveles médico",ot-Ye+.12,.3,.46,At,2.08,qe-.14,G),vt(2.23,5.28,3.04,4.6,[[-26.08,-23.35],[-22.98,-20.25],[-19.88,-17.15],[-16.78,-14.05],[-13.68,-10.95],[-10.58,-8.12]],ot),Q("Losa entre niveles",ot-Ye,.18,ut-qe,At,2.18,(ut+qe)/2,K),Q("Muro lateral este médico",.23,5.94,ut-qe,ot,(5.28+it)/2,(ut+qe)/2,K,!0),Q("Muro posterior médico",ot-Ye,5.94,.24,At,(5.28+it)/2,ut,K,!0);for(const[Et,te]of[[qe,34.45],[35.95,ut]])Q("Muro lateral médico con vano real",.24,2.68,te-Et,Ye,it+1.34,(Et+te)/2,K,!0);Q("Dintel puerta lateral Servicio Médico",.24,.45,1.5,Ye,it+2.44,35.2,K);for(const Et of[34.45,35.95])Q("Marco puerta lateral médico",.09,2.2,.07,Ye-.12,it+1.1,Et,P);vt(2.23,5.28,3.1,4.55,[[32.24,34.6],[35,37.5],[38,40.6]],ut,!0);const St=Q("Cubierta metálica azul Servicio Médico",ot-Ye+.45,.15,ut-qe+.48,At,5.34,(ut+qe)/2,M);St.rotation.x=.012,Q("Alero superior oscuro médico",ot-Ye+.45,.13,.35,At,5.34,qe-.2,M),Q("Volumen técnico posterior médico",5.8,1.04,4.2,-17.9,5.66,46.7,K),Q("Cubierta técnica posterior médico",6.02,.13,4.45,-17.9,6.24,46.7,M),Q("Aire acondicionado exterior médico",.82,.56,.29,-19.65,1.73,qe-.22,K);const bt=new Ze(new fn(.2,.2,.035,20),C);bt.rotation.x=Math.PI/2,bt.position.set(l(-19.65),1.73,c(qe-.39)),xe.add(bt);const Mt=a.getObjectByName("Isotipo SENATI en relieve"),Bt=a.getObjectByName("Marca azul del isotipo");for(const[Et,te]of[[Mt,qe-.21],[Bt,qe-.255]])if(Et){const ve=Et.clone();ve.name="Isotipo SENATI Servicio Médico",ve.rotation.set(0,Math.PI,0),ve.scale.set(.4,.4,.4),ve.position.set(l(-25.85),1.72,c(te)),xe.add(ve)}Ut("SENATI",.64,.21,-25.85,1.31,qe-.23),Ut("Servicio",.7,.23,-25.85,.86,qe-.23),Ut("Médico",.65,.23,-25.85,.6,qe-.23);const Jt=-29.55,Wt=-26.33,$t=Wt-Jt,Zt=(Jt+Wt)/2;Q("Losa de unión terraza existente",$t,.24,5.9,Zt,Pt-.12,34.95,F),Q("Viga azul continua del pasadizo",$t,.48,.33,Zt,Pt-.34,32.1,G),Q("Muro blanco lateral del pasadizo",.22,2.45,7.55,Jt,it+1.225,36.15,K,!0),Q("Zócalo oscuro del pasadizo",.07,.16,7.55,Jt+.14,it+.08,36.15,se);for(const Et of[33.4,35.4,37])Q("Luminaria interior Servicio Médico",.72,.045,.18,Zt,1.85,Et,K);for(const Et of[32.03,37.87]){for(const te of[.26,.57,1.02])Ee([-29.65,Pt+te,Et],[Ye,Pt+te,Et]);for(const te of[-28.9,-27.5,Ye])Ee([te,Pt,Et],[te,Pt+1.03,Et])}L("Pasadizo cubierto Servicio Médico R23",Zt,36.1,$t-.24,8.82,it,"tile");const tn=b("Escalera Servicio Médico R23",l(Zt),0,c(31.05));tn.userData.photoReference="CAFETERIA-R13",tn.rotation.y=Math.PI;const gn=c(1.3),yn=l(2.75),Rn=(it-xt)/3;for(let Et=0;Et<3;Et++){const te=(Et+1)*Rn,ve=S(tn,yn,te,gn/3,0,xt+te/2,gn/2-(Et+.5)*gn/3,F);ve.name="Peldaño médico "+(Et+1);const Ge=S(tn,yn,.095,.024,0,xt+te-.047,gn/2-Et*gn/3-.008,_);Ge.name="Contrahuella ocre médico"}f.push({stairs:!0,stepCount:3,x:l(Zt),z:c(31.05),rot:Math.PI,w:yn,run:gn,low:xt,high:it});for(const Et of[-1,1]){const te=Et*(yn/2+.1),ve=new Ze(as(.18,gn,xt+.56,it+.56,xt-.08,xt-.08),G);ve.name="Murete azul macizo Servicio Médico",ve.position.x=te,ve.castShadow=ve.receiveShadow=!0,tn.add(ve);const Ge=l(Zt)-te;d.push({x0:Ge-.09,x1:Ge+.09,z0:c(30.4),z1:c(31.7)})}L("Camino adoquinado Servicio Médico R23",Zt,29.92,2.8,.96,xt,"brick");const Ln=new Ze(as(l(2.6),c(1.9),xt,it,xt-.12,xt-.12),F);Ln.name="Rampa posterior del pasadizo R23",Ln.position.set(l(Zt),0,c(41.45)),xe.add(Ln),f.push({ramp:!0,x:l(Zt),z:c(41.45),rot:0,w:l(2.6),run:c(1.9),low:xt,high:it});const Tn=-9.25;L("Acceso alternativo médico",Tn,29,1.75,2.8,xt,"concrete"),ee("Rampa de acceso · Edificio académico blanco R21",Tn,30.7,l(1.55),c(2.2),xt,it,Math.PI,-1.28),L("Descanso entrada alternativa médica",Tn,32,1.68,.44,it,"tile"),L("Interior provisional Servicio Médico",At,37.2,ot-Ye-.35,10.15,it,"tile"),L("Umbral lateral Servicio Médico",Ye,35.2,.9,1.46,it,"tile"),Q("Tabique consultorio provisional",.16,2.65,3,-19.9,it+1.325,37.9,K,!0),Q("Tabique posterior recepción médica",ot-Ye-.35,2.65,.2,At,it+1.325,42,K,!0),Q("Mostrador médico",1.55,1.02,.55,-23.1,it+.51,37.75,G,!0),Q("Cubierta mostrador",1.65,.08,.68,-23.1,it+1.06,37.75,K),Q("Camilla provisional",.75,.68,1.88,-17.7,it+.34,38.6,P,!0),Q("Colchón camilla",.78,.15,1.9,-17.7,it+.755,38.6,K),Q("Escritorio consultorio",1.3,.76,.64,-15.6,it+.38,39.3,F,!0),Q("Armario médico",.8,1.85,.42,-13.5,it+.925,41.65,K,!0);for(const Et of[-24.7,-23.9,-23.1]){Q("Asiento de sala de espera",.48,.11,.49,Et,it+.45,33.1,M,!0),Q("Respaldo sala de espera",.48,.48,.08,Et,it+.72,32.87,M);for(const te of[-.17,.17])Q("Pata asiento",.055,.4,.055,Et+te,it+.2,33.1,P);ke("Asiento médico "+Et,Et,it,33.1,{kind:"chair",title:"Sentarse · Servicio Médico",seatTop:it+.5,yaw:0,range:1.4,priority:1})}const En=new Ft;En.name="NPC atención Servicio Médico",En.userData.photoReference="CAFETERIA-R13",En.position.set(l(-23.1),it,c(38.35)),xe.add(En),S(En,.38,.55,.23,0,1.1,0,K);const Ki=new Ze(new ni(.15,12,8),Ae("#b68e71",.9));Ki.position.y=1.51,En.add(Ki);for(const Et of[-1,1])S(En,.15,.74,.18,Et*.1,.4,0,M),S(En,.12,.47,.14,Et*.26,1.06,0,K);ke("Información Servicio Médico",-23.1,it,37,{kind:"info",title:"Servicio Médico · orientación",body:"Recepción virtual. En una emergencia real, avisa al personal del campus o a los servicios de emergencia. El interior es una propuesta del videojuego.",range:1.6,priority:2}),ke("Edificio académico blanco R21",Tn,it,32.5,{kind:"info",title:"Edificio académico blanco R21",body:"Servicio Médico · acceso alternativo y recepción virtual.",range:1.25,priority:-2});for(const[Et,te]of[[-25.9,-10.5],[-32.15,-30]]){L("Jardín Servicio Médico R23",(Et+te)/2,31.2,te-Et,1.16,-1,"grass");for(const ve of[Et,te])Q("Bordillo jardín médico",.085,.15,1.2,ve,-1.075,31.2,_);for(let ve=Et+.15;ve<te;ve+=1.45)Q("Poste blanco jardín médico",.037,.44,.037,ve,-.78,30.62,K);Ee([Et+.12,-.66,30.62],[te-.12,-.66,30.62],.009,K),Ee([Et+.12,-.82,30.62],[te-.12,-.82,30.62],.009,K)}const oi=b("Árbol cónico Servicio Médico R23",l(-20.3),-1,c(31.22));oi.userData.photoReference="CAFETERIA-R13",y(oi,[0,0,0],[0,4.25,0],.095,v.trunk);const ai=new Mn(g,oe,125),Pi=new ln;for(let Et=0;Et<125;Et++){const te=(Et+.5)/125,ve=Et*2.399963,Ge=(.62*(1-te)+.09)*(.35+.65*(Et*19%31)/31);Pi.position.set(Math.cos(ve)*Ge,.35+te*3.85,Math.sin(ve)*Ge);const at=.24*(1-te)+.08;Pi.scale.set(at*1.4,at*1.55,at*1.25),Pi.rotation.set(0,ve,Et*.11),Pi.updateMatrix(),ai.setMatrixAt(Et,Pi.matrix)}ai.instanceMatrix.needsUpdate=!0,ai.computeBoundingSphere(),ai.castShadow=!0,oi.add(ai),d.push({x0:l(-20.3)-.12,x1:l(-20.3)+.12,z0:c(31.22)-.12,z1:c(31.22)+.12});const Zn=-31.3,gi=31.35;Q("Base gabinete contra incendios médico",.88,.19,.67,Zn,-.99,gi,F,!0),Q("Gabinete rojo Servicio Médico",.79,.96,.24,Zn,-.13,gi,k,!0);for(const Et of[Zn-.33,Zn+.33])Q("Soporte gabinete rojo",.065,.54,.065,Et,-.625,gi,k);Ee([Zn-.52,-.91,gi],[Zn-.52,.7,gi],.04,k),Ee([Zn-.63,.65,gi],[Zn-.41,.65,gi],.046,k),ke("Gabinete médico información",Zn,-1.15,gi-.55,{kind:"info",title:"Gabinete contra incendios",body:"Equipo de protección. No manipular sin capacitación ni autorización.",range:1.4});const li=-30.4,ci=30;for(const Et of[li-.34,li+.34])Q("Soporte panel orientación",.045,1.4,.045,Et,-.45,ci,P);Q("Panel orientación médico",.74,1,.07,li,-.24,ci,K,!0),Q("Cubierta blanca panel orientación",.9,.075,.23,li,.3,ci,K);const Qi=w(xe,`SENATI
ORIENTACIÓN
↑ SERVICIO MÉDICO`,l(.7),.9,l(li),-.24,c(ci-.05),"#174a98",Math.PI);Qi.name="Panel institucional de orientación R23",ke("Panel mapa Servicio Médico",li,-1.15,ci-.55,{kind:"info",title:"Orientación · Servicio Médico",body:"Estás junto al corredor inferior y la vía lateral. Servicio Médico: sube las tres gradas. Corredor académico: continúa a la derecha. Consulta el minimapa del campus.",range:1.55,priority:1})}N("Edificio académico beige R21",-6.8,18,39.7,49.8,U,5.3),L("Vereda longitudinal académica R21",4.9,36.15,26.6,1.3,-.96,"brick");for(const xe of[5.3])L("Senda de acceso a edificio R21",xe,33.65,1.72,3.7,-.96,"concrete");const X=b("Jardín árido junto a la pirámide R21");X.userData.photoReference="CAFETERIA-R13";const O=-27.55,ne=21,ge=2.65,we=1.25;D(X,"Jardinera árida de piedra",ge,.12,we,O,.06,ne,T,!0),D(X,"Tierra jardín árido",ge-.12,.025,we-.12,O,.127,ne,$);for(const xe of[ne-we/2,ne+we/2])D(X,"Borde amarillo jardín árido",ge,.15,.1,O,.075,xe,_);for(const xe of[O-ge/2,O+ge/2])D(X,"Borde amarillo jardín árido",.1,.15,we,xe,.075,ne,_);const De=new ln,rt=new Mn(new cr(1,0),T,170);rt.name="Piedras ornamentales instanciadas";for(let xe=0;xe<170;xe++){const ze=O-ge*.45+ge*.9*(xe*71%173)/173,K=ne-we*.4+we*.8*(xe*43%179)/179;De.position.set(l(ze),.16,c(K)),De.scale.set(.035+xe%4*.013,.025+xe%3*.008,.04+xe%5*.009),De.rotation.set(xe*.42,xe*.87,0),De.updateMatrix(),rt.setMatrixAt(xe,De.matrix)}rt.instanceMatrix.needsUpdate=!0,rt.computeBoundingSphere(),X.add(rt),kt(O-.8,ne+.12,1.22),kt(O+.18,ne-.3,1.55),kt(O+.94,ne+.16,1.03);for(const[xe,ze]of[[O-.3,ne+.28],[O+.55,ne+.27]]){const K=new Ft;K.name="Agave jardín árido",K.position.set(l(xe),.15,c(ze)),K.userData.photoReference="CAFETERIA-R13",X.add(K);for(let M=0;M<9;M++){const P=M*2.399963,q=[-.06,0,0,.06,0,0,.065,.22,.23,0,.6,.43,-.065,.22,.23],k=new Qt;k.setAttribute("position",new Ot(q,3)),k.setIndex([0,1,2,0,2,4,4,2,3]),k.computeVertexNormals();const F=new Ze(k,new hn({color:"#3f6654",roughness:.93,side:on}));F.rotation.y=P,K.add(F)}}const yt=new Ze(new fn(.18,.13,.27,12),E);yt.position.set(l(O-.18),.28,c(ne-.32)),X.add(yt);const ft=new hn({color:"#dfddd0",roughness:.58,emissive:"#ffdeaa",emissiveIntensity:0});for(const xe of[-15,-3,9,21,31]){const ze=xe===31?31.85:23.03,K=xe===31?-1.15:-.96,M=b("Poste rojo con luminaria",l(xe),K,c(ze));M.userData.photoReference="CAFETERIA-R13";const P=Ae("#874438",.89,.12),q=new xl([new J(0,0,0),new J(0,4,0),new J(0,4.85,.16),new J(0,5.35,.85),new J(0,5.48,1.3)]),k=new Ze(new ro(q,22,.047,7,!1),P);k.castShadow=!0,M.add(k),S(M,.24,.14,.24,0,.07,0,B),S(M,.2,.105,.38,0,5.45,1.34,se),S(M,.16,.025,.29,0,5.39,1.34,ft)}const Ht=[];for(const xe of[-26,-12,2]){const K=a.children.filter(q=>/Árbol de tronco blanqueado|Palmera de tronco blanqueado/.test(q.name)).find(q=>Math.abs(q.position.x-l(xe))<.1&&Math.abs(q.position.z-c(34.2))<.1);if(!K||K.name.includes("Palmera"))continue;const M=new Ft;M.userData.photoReference="CAFETERIA-R13",M.position.y=4,K.add(M),Ht.push(M);const P=new Mn(g,ue,42);for(let q=0;q<42;q++){const k=q*2.399963,F=1.45*Math.sqrt((q+.5)/42);De.position.set(Math.cos(k)*F,.15+Math.sin(q*2.1)*.33,Math.sin(k)*F),De.scale.set(.44,.22,.38),De.rotation.set(q*.1,k,0),De.updateMatrix(),P.setMatrixAt(q,De.matrix)}P.instanceMatrix.needsUpdate=!0,P.computeBoundingSphere(),P.castShadow=!0,M.add(P)}for(const[xe,ze]of[[7.4,34.2]]){const K=b("Árbol cónico académico R21",l(xe),-1,c(ze));K.userData.photoReference="CAFETERIA-R13",y(K,[0,0,0],[0,3.9,0],.1,v.trunk);for(let M=0;M<6;M++){const P=new Ze(new cs(.67-M*.078,1.1,9),ue);P.position.y=1.1+M*.54,P.castShadow=!0,K.add(P)}}const Me=b("Relieve distante vía lateral R21",l(195),-1.3,0);Me.userData.visualOnly=!0;const st=[],gt=[];for(let xe=0;xe<=72;xe++){const ze=-100+xe*200/72,K=11+4.8*Math.sin(xe*.16)+2.4*Math.cos(xe*.35)+1.1*Math.sin(xe*.81);if(st.push(0,0,c(ze),l(6+2*Math.sin(xe*.3)),Math.max(4,K),c(ze)),xe<72){const M=xe*2;gt.push(M,M+1,M+2,M+1,M+3,M+2)}}const Xe=new Qt;Xe.setAttribute("position",new Ot(st,3)),Xe.setIndex(gt),Xe.computeVertexNormals(),Me.add(new Ze(Xe,new hn({color:"#96979a",roughness:1,side:on})));const ct=b("NPC vía académica R21",l(-4.5),-.96,c(36.15));ct.userData.photoReference="CAFETERIA-R13",S(ct,.38,.52,.24,0,1.1,0,G);const $e=new Ze(new ni(.16,12,8),Ae("#b98b6e",.9));$e.position.y=1.51,ct.add($e);const _t=[];for(const xe of[-1,1]){const ze=new Ft;ze.userData.photoReference="CAFETERIA-R13",ze.position.set(xe*.105,.85,0),ct.add(ze),S(ze,.17,.7,.19,0,-.35,0,C),S(ze,.18,.11,.25,0,-.75,.03,se),_t.push(ze)}let et=null,Se=-1/0;ht.userData.animate=xe=>{var K,M,P;const ze=xe*.001;if(!et&&xe-Se>1e3){let q=a;for(;q.parent;)q=q.parent;et=q.getObjectByName("Cielo atmosférico · solo visual"),Se=xe}ft.emissiveIntensity=(((P=(M=(K=et==null?void 0:et.material)==null?void 0:K.uniforms)==null?void 0:M.night)==null?void 0:P.value)||0)*1.8,ct.position.x=l(-4.5+2.3*Math.sin(ze*.38)),ct.rotation.y=Math.cos(ze*.38)>0?Math.PI/2:-Math.PI/2,_t[0].rotation.x=.29*Math.sin(ze*6),_t[1].rotation.x=-_t[0].rotation.x;for(let q=0;q<Ht.length;q++)Ht[q].rotation.z=.013*Math.sin(ze*1.1+q)}}{const E=a.userData.tickCafeR16;a.userData.tickCafeR16=(U,G)=>{var C,B;E==null||E(U,G),(B=(C=le.userData).animate)==null||B.call(C,U)}}{const E=a.userData.tickCafeR16;a.userData.tickCafeR16=(U,G)=>{var C,B;E==null||E(U,G),(B=(C=ht.userData).animate)==null||B.call(C,U)}}I2({root:a,X:l,Z:c,group:b,box:S,beam:y,surface:L,mat:Ae,board:w,collisions:d,leafGeo:g,boxGeo:x,M:v});const wt={left:l(-102),right:l(65),back:c(-44),front:c(59.5)},Dt=[{n:1,x:l(Le),z:c(29),time:"00:00"},{n:2,x:l(Le),z:c(21),time:"00:24"},{n:3,x:l(-39),z:c(8),time:"00:51"},{n:4,x:l(-39),z:c(-8),time:"01:12"},{n:5,x:l(0),z:c(-25),time:"02:03"},{n:6,x:l(42),z:c(-21),time:"03:18"},{n:7,x:l(33),z:c(29),time:"04:54"}];function V(E,U,G){const C=U-E.x,B=G-E.z;return{x:Math.cos(E.rot)*C-Math.sin(E.rot)*B,z:Math.sin(E.rot)*C+Math.cos(E.rot)*B}}function R(E,U){for(const C of f.filter(B=>B.ramp||B.stairs)){const B=V(C,E,U);if(Math.abs(B.x)<=C.w/2+.025&&Math.abs(B.z)<=C.run/2+.025){const se=L2((C.run/2-B.z)/C.run,0,1);return C.low+(C.high-C.low)*(C.stepCount?Math.max(0,Math.min(C.stepCount,Math.ceil(se*C.stepCount-1e-8)))/C.stepCount:se)}}let G=-1.15;for(const C of f)C.ramp||C.stairs||E>=C.x0&&E<=C.x1&&U>=C.z0&&U<=C.z1&&(G=Math.max(G,C.y));return G}function fe(E,U,G=.18){const{x:C,z:B}=U;if(C<wt.left+G||C>wt.right-G||B<wt.back+G||B>wt.front-G)return!1;const se=C>=l(-56)+G&&C<=l(65)-G&&B>=c(-44)+G&&B<=c(43)-G,$=C<=l(-49)+G&&C>=l(-102)+G&&B>=c(9)+G&&B<=c(59.5)-G,ue=C>=l(-59.55)+G&&C<=l(-55.5)&&B>=c(-1.93)+G&&B<=c(6.03)-G;return!se&&!$&&!ue||d.some(m=>C>m.x0-G&&C<m.x1+G&&B>m.z0-G&&B<m.z1+G)?!1:Math.abs(R(C,B)-R(E.x,E.z))<=.3}const W=new Map;a.updateWorldMatrix(!0,!0);const me=a.matrixWorld.clone().invert();a.traverse(E=>{var G;if(!E.isMesh||!E.geometry.parameters||E.material.map||Array.isArray(E.material)||((G=E.parent)==null?void 0:G.userData.photoReference)==="CAFETERIA-R13")return;const U=JSON.stringify(E.geometry.parameters)+"/"+E.geometry.type+"/"+E.material.uuid;W.has(U)||W.set(U,[]),W.get(U).push(E)});for(const E of W.values()){if(E.length<3)continue;const U=E[0],G=new Mn(U.geometry,U.material,E.length);G.name="Mobiliario exterior repetido",G.castShadow=E.some(C=>C.castShadow),G.receiveShadow=!0,E.forEach((C,B)=>{G.setMatrixAt(B,me.clone().multiply(C.matrixWorld)),C.removeFromParent()}),G.instanceMatrix.needsUpdate=!0,a.add(G)}return{root:a,bounds:wt,route:Dt,collisions:d,heightAt:R,canWalk:fe,inventory:p,rearAtrium:Fe}}const $i=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1,reflections:!1,particles:0,post:!1,ao:!1,bloom:!1,msaa:0}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:2048,enabled:!0,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:23e5,bump:!0,reflections:!0,particles:100,post:!1,ao:!1,bloom:!1,msaa:2}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:3072,enabled:!0,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:36e5,bump:!0,reflections:!0,particles:180,post:!0,ao:!0,bloom:!1,msaa:2}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0,reflections:!0,particles:320,post:!0,ao:!0,bloom:!0,msaa:4})});function du(i,e="alto"){return Object.hasOwn($i,i)?i:Object.hasOwn($i,e)?e:"alto"}function z2(i,e,t,n,s=1){return Math.max(.55,Math.min(e,i.dpr,Math.sqrt(i.pixels/Math.max(1,t*n)))*Math.max(.65,Math.min(1,s)))}function N2(i,e){return e<48?Math.max(.65,i-.1):e<54?Math.max(.65,i-.05):e>=59?Math.min(1,i+.025):i}const Ka=Object.freeze({day:{sky:13889023,ground:11314074,hemi:1.48,sun:2.28,fill:.36,sunColor:16774630,environment:1.18},sunset:{sky:15841680,ground:9269353,hemi:1.15,sun:1.68,fill:.4,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1582915,ground:5464445,hemi:.75,sun:.24,fill:.42,sunColor:10863862,environment:.32}}),F2=Object.freeze(["shadows","reflections","particles","post","ao","bloom"]);function pu(i={}){const e={};for(const t of F2)typeof(i==null?void 0:i[t])=="boolean"&&(e[t]=i[t]);return typeof(i==null?void 0:i.resolution)=="number"&&Number.isFinite(i.resolution)&&(e.resolution=Math.max(.65,Math.min(1,i.resolution))),typeof(i==null?void 0:i.cycle)=="number"&&Number.isFinite(i.cycle)&&(e.cycle=Math.max(60,Math.min(1800,i.cycle))),e}function ao(i,e={}){const t=$i[du(i)],n=pu(e);return{shadows:n.shadows??t.enabled,reflections:n.reflections??t.reflections,particles:n.particles===!1?0:n.particles===!0?Math.max(100,t.particles):t.particles,post:n.post??t.post,ao:n.ao??t.ao,bloom:n.bloom??t.bloom,resolution:n.resolution??1,cycle:n.cycle??360}}function O2(i={}){return{exposure:Math.max(.65,Math.min(1.65,Number.isFinite(i.exposure)?i.exposure:1)),fov:Math.max(32,Math.min(85,Number.isFinite(i.fov)?i.fov:55)),hideParticles:i.hideParticles===!0}}const Ph=360;function B2(i,e=Ph){e=Math.max(60,Number(e)||Ph);const t=(i%e+e)%e/e*4,n=Math.floor(t),s=t-n,r=["day","sunset","night","sunset"];return{from:r[n],to:r[(n+1)%4],mix:s*s*(3-2*s)}}const Dh={rain:["#60788d","#adbfce","#c0cbd3"],day:["#4b9cec","#d3edff","#f4f9ff"],sunset:["#7967ab","#f3bb83","#ffe0b3"],night:["#111c43","#263f66","#667c9b"]};function Ac(i){return{...Ka[i]||Ka.day,hemiColor:i==="night"?11192056:11917055,palette:Dh[i]||Dh.day,night:i==="night"?1:0,cloudAmount:i==="rain"?.96:i==="night"?.27:.69}}function ed(i,e,t){const n=(o,a)=>o+(a-o)*t,s=(o,a)=>new It(o).lerp(new It(a),t),r={};for(const o of["hemi","sun","fill","environment","night","cloudAmount"])r[o]=n(i[o],e[o]);for(const o of["sky","ground","hemiColor","sunColor"])r[o]=s(i[o],e[o]);return r.palette=i.palette.map((o,a)=>s(o,e.palette[a])),r}function Qa(i,e,t){var h,u;const{scene:n,hemi:s,sun:r,fill:o}=i;e.currentClimate=t,(h=n.background)!=null&&h.isColor?n.background.set(t.sky):n.background=new It(t.sky),(u=n.fog)==null||u.color.copy(n.background);const a=e.preview?0:e.interiorBlend||0;if(s&&(s.intensity=t.hemi+(Math.max(.95,t.hemi)-t.hemi)*a,s.groundColor.set(t.ground),s.color.set(t.hemiColor)),r&&(r.color.set(t.sunColor),r.intensity=t.sun),o&&(o.intensity=t.fill+.16*a),n.environmentIntensity=e.environmentBase*t.environment,e.sky){e.sky.visible=!e.preview;const l=e.sky.material.uniforms;for(const[c,d]of["zenith","horizon","cloud"].entries())l[d].value.set(t.palette[c]);l.night.value=t.night,l.cloudAmount.value=t.cloudAmount}}function k2(i,e,t){var o;const{from:n,to:s,mix:r}=B2(t,(o=e.features)==null?void 0:o.cycle);Qa(i,e,ed(Ac(n),Ac(s),r))}function V2(i=320){const e=new Qt,t=new Float32Array(i*6),n=[];let s=71;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296);for(let h=0;h<i;h++)n.push([(r()-.5)*24,r()*12,(r()-.5)*24,7+r()*4]);e.setAttribute("position",new Nn(t,3).setUsage(pf)),e.setDrawRange(0,i*2);const o=new Us({color:12049407,transparent:!0,opacity:.28,depthWrite:!1}),a=new mr(e,o);return a.name="Lluvia visual de sesión",a.frustumCulled=!1,a.visible=!1,a.userData.visualOnly=!0,{mesh:a,update(h,u,l=i){a.position.set(u.x,u.y-3,u.z);const c=Math.min(i,l);e.setDrawRange(0,c*2);for(let d=0;d<c;d++){const f=n[d];f[1]-=f[3]*Math.min(.05,Math.max(0,h)),f[1]<0&&(f[1]+=12);const p=d*6;t.set([f[0],f[1],f[2],f[0]+.055,f[1]+.36,f[2]+.035],p)}e.attributes.position.needsUpdate=!0},dispose(){a.removeFromParent(),e.dispose(),o.dispose()}}}function G2(i=64){const e=new Qt,t=new Float32Array(i*3);for(let r=0;r<i;r++){const o=r*2.399963,a=4+r%17*.78;t.set([Math.cos(o)*a,r%11*.6,Math.sin(o)*a],r*3)}e.setAttribute("position",new Nn(t,3));const n=new eu({color:16769968,size:.045,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0}),s=new Cf(e,n);return s.name="Partículas ambientales · solo visual",s.userData.visualOnly=!0,s.frustumCulled=!1,s.visible=!1,{mesh:s,update(r,o,a){s.position.set(o.x,o.y-3+Math.sin(r*4e-4)*.4,o.z),s.rotation.y=r*35e-6,e.setDrawRange(0,Math.min(i,a))}}}function H2(){const i=new _n({uniforms:{zenith:{value:new It("#4b9cec")},horizon:{value:new It("#d3edff")},cloud:{value:new It("#f4f9ff")},time:{value:0},night:{value:0},cloudAmount:{value:.7}},vertexShader:`varying vec3 vDirection;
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
   }`,side:Un,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),e=new Ze(new mi(1,1,1),i);return e.name="Cielo atmosférico · solo visual",e.scale.setScalar(450),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.visualRevision="R6.1-CAMPUS",e}function W2(i,e){const t=Math.max(6,Math.min(180,Number(e)||56));return i?{left:-t,right:t,top:t,bottom:-t,near:.2,far:35}:{left:-t,right:t,top:t*.83,bottom:-t*.83,near:1,far:t*3.6}}class X2 extends bf{constructor(){super();const e=new mi;e.deleteAttribute("uv");const t=new hn({side:Un}),n=new hn,s=new oo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Ze(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Mn(e,n,6),a=new ln;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const h=new Ze(e,nr(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const u=new Ze(e,nr(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const l=new Ze(e,nr(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);const c=new Ze(e,nr(43));c.position.set(-.462,8.89,14.52),c.scale.set(4.38,5.441,.088),this.add(c);const d=new Ze(e,nr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const f=new Ze(e,nr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function nr(i){return new kf({color:0,emissive:16777215,emissiveIntensity:i})}const na=new J(Math.cos(48*Math.PI/180)*Math.sin(46*Math.PI/180),Math.sin(48*Math.PI/180),Math.cos(48*Math.PI/180)*Math.cos(46*Math.PI/180)).normalize();let Wi=null;function q2(){if(Wi)return Wi;const i=512,e=256,t=new Float32Array(i*e*4);for(let n=0;n<e;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,o=(n+.5)/e,a=Math.PI*o,h=(r-.5)*2*Math.PI,u=Math.cos(a),l=Math.sin(a)*Math.cos(h),c=Math.sin(a)*Math.sin(h),d=Math.exp(-Math.abs(u)*5),f=Math.max(0,l*na.x+u*na.y+c*na.z),p=24*Math.pow(f,1800)+1.7*Math.pow(f,48),v=(n*i+s)*4,x=u>0;t.set([(x?.32+.42*d:.19)+p,(x?.57+.26*d:.17)+p*.89,(x?.98+.04*d:.14)+p*.73,1],v)}return Wi=new Mr(t,i,e,jn,fi),Wi.mapping=Wr,Wi.colorSpace=fs,Wi.minFilter=Wi.magFilter=si,Wi.needsUpdate=!0,Wi}function j2(i,e=!1){const t=new $a(i);let n;try{return e?(n=new X2,t.fromScene(n,.05)):t.fromEquirectangular(q2())}finally{n==null||n.dispose(),t.dispose()}}function td(i,e,t,n=!1){var s;if(!e.sky){const r=H2();i.add(r),e.sky=r}e.sky.visible=!n,n||(i.fog||(i.fog=new dl(13623541,.0028)),i.fog.isFogExp2&&(i.fog.density=t==="rain"?.005:t==="night"?.0032:.0016),i.fog.color.copy((s=i.background)!=null&&s.isColor?i.background:new It(13889023)))}function Y2(i,e,t){if(!i)return;e?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(na).multiplyScalar(Math.max(65,t*1.65)),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,W2(e,t)),n.updateProjectionMatrix(),i.shadow.bias=-3e-4,i.shadow.normalBias=.028,i.shadow.radius=2.5,i.shadow.needsUpdate=!0}const Rs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ns{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Z2=new _l(-1,1,1,-1,0,1);class J2 extends Qt{constructor(){super(),this.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ot([0,2,0,0,2,0],2))}}const $2=new J2;class Sl{constructor(e){this._mesh=new Ze($2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Z2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class K2 extends Ns{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof _n?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ei.clone(e.uniforms),this.material=new _n({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Sl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ih extends Ns{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Q2 extends Ns{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ex{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ke);this._width=n.width,this._height=n.height,t=new Xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ri}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new K2(Rs),this.copyPass.material.blending=Dn,this.clock=new Xf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ih!==void 0&&(o instanceof Ih?n=!0:o instanceof Q2&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ke);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class tx extends Ns{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new It}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const qo={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ke},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new nn},cameraProjectionMatrixInverse:{value:new nn},cameraWorldMatrix:{value:new nn},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new J(-1,-1,-1)},sceneBoxMax:{value:new J(1,1,1)}},vertexShader:`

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
		}`},jo={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},lc={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function nx(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=ix(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=t[o],h=2*Math.PI*a/n,u=new J(Math.cos(h),Math.sin(h),0).normalize();s[o*4]=(u.x*.5+.5)*255,s[o*4+1]=(u.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new Mr(s,e,e);return r.wrapS=kn,r.wrapT=kn,r.needsUpdate=!0,r}function ix(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}const Yo={defines:{SAMPLES:16,SAMPLE_VECTORS:nd(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ke},cameraProjectionMatrixInverse:{value:new nn},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function nd(i,e,t){const n=sx(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function sx(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new J(Math.cos(r),Math.sin(r),o))}return n}class rx{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,h=Math.floor(e+a),u=Math.floor(t+a),l=(3-Math.sqrt(3))/6,c=(h+u)*l,d=h-c,f=u-c,p=e-d,v=t-f;let x,g;p>v?(x=1,g=0):(x=0,g=1);const S=p-x+l,b=v-g+l,y=p-1+2*l,z=v-1+2*l,I=h&255,j=u&255,L=this.perm[I+this.perm[j]]%12,w=this.perm[I+x+this.perm[j+g]]%12,A=this.perm[I+1+this.perm[j+1]]%12;let Y=.5-p*p-v*v;Y<0?n=0:(Y*=Y,n=Y*Y*this._dot(this.grad3[L],p,v));let ee=.5-S*S-b*b;ee<0?s=0:(ee*=ee,s=ee*ee*this._dot(this.grad3[w],S,b));let re=.5-y*y-z*z;return re<0?r=0:(re*=re,r=re*re*this._dot(this.grad3[A],y,z)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a;const u=(e+t+n)*.3333333333333333,l=Math.floor(e+u),c=Math.floor(t+u),d=Math.floor(n+u),f=1/6,p=(l+c+d)*f,v=l-p,x=c-p,g=d-p,S=e-v,b=t-x,y=n-g;let z,I,j,L,w,A;S>=b?b>=y?(z=1,I=0,j=0,L=1,w=1,A=0):S>=y?(z=1,I=0,j=0,L=1,w=0,A=1):(z=0,I=0,j=1,L=1,w=0,A=1):b<y?(z=0,I=0,j=1,L=0,w=1,A=1):S<y?(z=0,I=1,j=0,L=0,w=1,A=1):(z=0,I=1,j=0,L=1,w=1,A=0);const Y=S-z+f,ee=b-I+f,re=y-j+f,he=S-L+2*f,ae=b-w+2*f,_e=y-A+2*f,Ve=S-1+3*f,pe=b-1+3*f,Re=y-1+3*f,Ne=l&255,Qe=c&255,Le=d&255,je=this.perm[Ne+this.perm[Qe+this.perm[Le]]]%12,ht=this.perm[Ne+z+this.perm[Qe+I+this.perm[Le+j]]]%12,Ie=this.perm[Ne+L+this.perm[Qe+w+this.perm[Le+A]]]%12,le=this.perm[Ne+1+this.perm[Qe+1+this.perm[Le+1]]]%12;let ce=.6-S*S-b*b-y*y;ce<0?s=0:(ce*=ce,s=ce*ce*this._dot3(this.grad3[je],S,b,y));let Ue=.6-Y*Y-ee*ee-re*re;Ue<0?r=0:(Ue*=Ue,r=Ue*Ue*this._dot3(this.grad3[ht],Y,ee,re));let ye=.6-he*he-ae*ae-_e*_e;ye<0?o=0:(ye*=ye,o=ye*ye*this._dot3(this.grad3[Ie],he,ae,_e));let Ce=.6-Ve*Ve-pe*pe-Re*Re;return Ce<0?a=0:(Ce*=Ce,a=Ce*Ce*this._dot3(this.grad3[le],Ve,pe,Re)),32*(s+r+o+a)}noise4d(e,t,n,s){const r=this.grad4,o=this.simplex,a=this.perm,h=(Math.sqrt(5)-1)/4,u=(5-Math.sqrt(5))/20;let l,c,d,f,p;const v=(e+t+n+s)*h,x=Math.floor(e+v),g=Math.floor(t+v),S=Math.floor(n+v),b=Math.floor(s+v),y=(x+g+S+b)*u,z=x-y,I=g-y,j=S-y,L=b-y,w=e-z,A=t-I,Y=n-j,ee=s-L,re=w>A?32:0,he=w>Y?16:0,ae=A>Y?8:0,_e=w>ee?4:0,Ve=A>ee?2:0,pe=Y>ee?1:0,Re=re+he+ae+_e+Ve+pe,Ne=o[Re][0]>=3?1:0,Qe=o[Re][1]>=3?1:0,Le=o[Re][2]>=3?1:0,je=o[Re][3]>=3?1:0,ht=o[Re][0]>=2?1:0,Ie=o[Re][1]>=2?1:0,le=o[Re][2]>=2?1:0,ce=o[Re][3]>=2?1:0,Ue=o[Re][0]>=1?1:0,ye=o[Re][1]>=1?1:0,Ce=o[Re][2]>=1?1:0,dt=o[Re][3]>=1?1:0,Nt=w-Ne+u,Z=A-Qe+u,Fe=Y-Le+u,be=ee-je+u,Te=w-ht+2*u,Pe=A-Ie+2*u,Oe=Y-le+2*u,We=ee-ce+2*u,tt=w-Ue+3*u,wt=A-ye+3*u,Dt=Y-Ce+3*u,V=ee-dt+3*u,R=w-1+4*u,fe=A-1+4*u,W=Y-1+4*u,me=ee-1+4*u,ie=x&255,He=g&255,E=S&255,U=b&255,G=a[ie+a[He+a[E+a[U]]]]%32,C=a[ie+Ne+a[He+Qe+a[E+Le+a[U+je]]]]%32,B=a[ie+ht+a[He+Ie+a[E+le+a[U+ce]]]]%32,se=a[ie+Ue+a[He+ye+a[E+Ce+a[U+dt]]]]%32,$=a[ie+1+a[He+1+a[E+1+a[U+1]]]]%32;let ue=.6-w*w-A*A-Y*Y-ee*ee;ue<0?l=0:(ue*=ue,l=ue*ue*this._dot4(r[G],w,A,Y,ee));let m=.6-Nt*Nt-Z*Z-Fe*Fe-be*be;m<0?c=0:(m*=m,c=m*m*this._dot4(r[C],Nt,Z,Fe,be));let _=.6-Te*Te-Pe*Pe-Oe*Oe-We*We;_<0?d=0:(_*=_,d=_*_*this._dot4(r[B],Te,Pe,Oe,We));let T=.6-tt*tt-wt*wt-Dt*Dt-V*V;T<0?f=0:(T*=T,f=T*T*this._dot4(r[se],tt,wt,Dt,V));let D=.6-R*R-fe*fe-W*W-me*me;return D<0?p=0:(D*=D,p=D*D*this._dot4(r[$],R,fe,W,me)),27*(l+c+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class Mi extends Ns{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=nx(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Xn(this.width,this.height,{type:ri}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new _n({defines:Object.assign({},qo.defines),uniforms:Ei.clone(qo.uniforms),vertexShader:qo.vertexShader,fragmentShader:qo.fragmentShader,blending:Dn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Bf,this.normalMaterial.blending=Dn,this.pdMaterial=new _n({defines:Object.assign({},Yo.defines),uniforms:Ei.clone(Yo.uniforms),vertexShader:Yo.vertexShader,fragmentShader:Yo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new _n({defines:Object.assign({},jo.defines),uniforms:Ei.clone(jo.uniforms),vertexShader:jo.vertexShader,fragmentShader:jo.fragmentShader,blending:Dn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new _n({uniforms:Ei.clone(Rs.uniforms),vertexShader:Rs.vertexShader,fragmentShader:Rs.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:aa,blendDst:ir,blendEquation:hi,blendSrcAlpha:oa,blendDstAlpha:ir,blendEquationAlpha:hi}),this.blendMaterial=new _n({uniforms:Ei.clone(lc.uniforms),vertexShader:lc.vertexShader,fragmentShader:lc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Dc,blendSrc:aa,blendDst:ir,blendEquation:hi,blendSrcAlpha:oa,blendDstAlpha:ir,blendEquationAlpha:hi}),this._fsQuad=new Sl(null),this._originalClearColor=new It,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new ml,this.depthTexture.format=Ls,this.depthTexture.type=Is,this.normalRenderTarget=new Xn(this.width,this.height,{minFilter:Vn,magFilter:Vn,type:ri,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=nd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Mi.OUTPUT.Off:break;case Mi.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Mi.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Mi.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Mi.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Mi.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Mi.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new rx,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){const h=o,u=a;s[(o*e+a)*4]=(t.noise(h,u)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(h+e,u)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(h,u+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(h+e,u+e)*.5+.5)*255}const r=new Mr(s,e,e,jn,di);return r.wrapS=kn,r.wrapT=kn,r.needsUpdate=!0,r}}Mi.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const ox={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class vr extends Ns{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ke(e.x,e.y):new Ke(256,256),this.clearColor=new It(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Xn(r,o,{type:ri}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const c=new Xn(r,o,{type:ri});c.texture.name="UnrealBloomPass.h"+l,c.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(c);const d=new Xn(r,o,{type:ri});d.texture.name="UnrealBloomPass.v"+l,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=ox;this.highPassUniforms=Ei.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _n({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const h=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(h[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new Ke(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ei.clone(Rs.uniforms),this.blendMaterial=new _n({uniforms:this.copyUniforms,vertexShader:Rs.vertexShader,fragmentShader:Rs.fragmentShader,blending:ia,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new It,this._oldClearAlpha=1,this._basic=new In,this._fsQuad=new Sl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ke(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this._fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[h].uniforms.direction.value=vr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=vr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[h];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new _n({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ke(.5,.5)},direction:{value:new Ke(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new _n({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}vr.BlurDirectionX=new Ke(1,0);vr.BlurDirectionY=new Ke(0,1);const Zo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class ax extends Ns{constructor(){super(),this.uniforms=Ei.clone(Zo.uniforms),this.material=new Of({name:Zo.name,uniforms:this.uniforms,vertexShader:Zo.vertexShader,fragmentShader:Zo.fragmentShader}),this._fsQuad=new Sl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},sn.getTransfer(this._outputColorSpace)===un&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ic?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Lc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Uc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===il?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===zc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class lx{constructor(e,t,n){const s=e.getSize(new Ke),r=new Xn(Math.max(1,s.x),Math.max(1,s.y),{type:ri,depthBuffer:!0,samples:Math.min(4,e.capabilities.maxSamples||0)});this.composer=new ex(e,r),this.renderPass=new tx(t,n),this.ao=new Mi(t,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=Mi.OUTPUT.Default,this.ao.blendIntensity=.4,this.ao.updateGtaoMaterial({radius:.46,distanceExponent:1.35,thickness:.23,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new vr(s,.1,.28,1.15),this.output=new ax;for(const o of[this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(o);this.size=new Ke,this.ratio=0}render(e,t,n,{ao:s=!0,bloom:r=!0,msaa:o=2,aoScale:a=.5}={}){const h=e.getSize(new Ke),u=e.getPixelRatio(),l=Math.min(o,e.capabilities.maxSamples||0);this.composer.renderTarget1.samples!==l&&(this.composer.renderTarget1.samples=l,this.composer.renderTarget2.samples=l,this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.ratio=0),(!h.equals(this.size)||this.ratio!==u||this.aoScale!==a)&&(this.aoScale=a,this.size.copy(h),this.ratio=u,this.composer.setPixelRatio(u),this.composer.setSize(h.x,h.y),this.ao.setSize(Math.max(1,Math.floor(h.x*u*a)),Math.max(1,Math.floor(h.y*u*a)))),this.renderPass.scene=t,this.renderPass.camera=n,this.ao.scene=t,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const c=[],d=this.ao.render;this.ao.render=function(...f){t.traverseVisible(p=>{var v,x;p.isMesh&&(p.name==="Cielo atmosférico · solo visual"||(Array.isArray(p.material)?p.material.some(g=>g.transparent||g.alphaTest>0):(v=p.material)!=null&&v.transparent||((x=p.material)==null?void 0:x.alphaTest)>0)||p.userData.visualOnly)&&(c.push(p),p.visible=!1)});try{return d.apply(this,f)}finally{for(const p of c)p.visible=!0;c.length=0}};try{this.composer.render()}finally{this.ao.render=d}}dispose(){var e;for(const t of[this.renderPass,this.ao,this.bloom,this.output])(e=t.dispose)==null||e.call(t);this.composer.dispose()}}const cc=new Map;function Jo(i,e){let t=Math.imul(i+61,374761393)+Math.imul(e+97,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function ti(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=i-n,o=e-s;r=r*r*(3-2*r),o=o*o*(3-2*o);const a=d=>(d%t+t)%t,h=Jo(a(n),a(s)),u=Jo(a(n+1),a(s)),l=Jo(a(n),a(s+1)),c=Jo(a(n+1),a(s+1));return(h+(u-h)*r)*(1-o)+(l+(c-l)*r)*o}function cx(i,e,t){if(i==="tile"){const n=Math.min(e%.25,.25-e%.25,t%.25,.25-t%.25);return Math.min(1,n/.009)*.8+ti(e*16,t*16,16)*.025}return i==="asphalt"?.5+.16*(ti(e*128,t*128,128)-.5)+.12*(ti(e*64,t*64,64)-.5):i==="bark"?.5+.15*Math.sin(e*2*Math.PI*18+ti(e*8,t*8,8)*2)+.12*ti(e*64,t*8,8):i==="wood"?.5+.12*Math.sin(t*2*Math.PI*18+ti(e*8,t*8,8)*1.7)+.04*ti(e*32,t*32,32):i==="metal"?.5+.045*ti(e*64,t*64,64)+.026*Math.sin(t*2*Math.PI*64):i==="plastic"?.5+.025*ti(e*32,t*32,32):i==="fabric"?.5+.08*Math.sin(e*2*Math.PI*48)*Math.sin(t*2*Math.PI*48)+.05*ti(e*16,t*16,16):.5+.2*(ti(e*8,t*8,8)-.5)+.13*(ti(e*32,t*32,32)-.5)+.06*(ti(e*128,t*128,128)-.5)}function uc(i,e,t){const n=new Mr(i,e,e);return n.wrapS=n.wrapT=kn,n.repeat.set(t,t),n.magFilter=si,n.minFilter=ji,n.generateMipmaps=!0,n.needsUpdate=!0,n}function id(i){if(cc.has(i))return cc.get(i);const e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(e*e*4),r=new Uint8Array(e*e*4);for(let u=0;u<e;u++)for(let l=0;l<e;l++)t[u*e+l]=cx(i,l/e,u/e);const o=(u,l)=>t[(l+e)%e*e+(u+e)%e];for(let u=0;u<e;u++)for(let l=0;l<e;l++){const c=(u*e+l)*4,d=(o(l+1,u)-o(l-1,u))*2,f=(o(l,u+1)-o(l,u-1))*2,p=Math.hypot(d,f,1);n.set([Math.round(127.5*(1-d/p)),Math.round(127.5*(1-f/p)),Math.round(127.5*(1+1/p)),255],c);const v=Math.round(dr.clamp((i==="tile"?.62:i==="wood"?.66:i==="metal"?.4:i==="plastic"?.52:i==="fabric"?.9:i==="asphalt"?.78:.85)+(o(l,u)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([v,v,v,255],c);const x=Math.round(255*(.76+.24*dr.clamp(o(l,u),0,1)));r.set([x,x,x,255],c)}const a=i==="tile"?5:i==="fabric"?1:3,h={normal:uc(n,e,a),rough:uc(s,e,a),ao:uc(r,e,a)};return cc.set(i,h),h}function ux(i){var t,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(t=i.userData)!=null&&t.senatiAuthored)return null;if(["fabric","wood","metal","plastic","concrete","tile","asphalt","bark"].includes((n=i.userData)==null?void 0:n.senatiSurface))return i.userData.senatiSurface;if(i.metalness>=.45&&!i.map)return"metal";if(!i.map&&/madera|wood/i.test(i.name))return"wood";if(!i.map&&/pl[aá]stico|plastic/i.test(i.name))return"plastic";const e=i.map;return e?((s=e.image)==null?void 0:s.width)===128&&e.image.height===128&&e.repeat.x===3&&e.repeat.y===3&&i.roughness>=.85?"concrete":((r=e.image)==null?void 0:r.width)===256&&e.image.height===256&&e.repeat.x===5&&e.repeat.y===5?"tile":null:null}function hx(i,e,t,n){const s=t?id(e):null,r=s&&!n.normalMap?s.normal:n.normalMap,o=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===o||(i.normalMap=r,i.roughnessMap=o,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(e==="concrete"?.28:e==="tile"?.18:e==="metal"?.08:e==="plastic"?.07:e==="wood"?.16:.2),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const ur=new Map,hc=new Map;function fx(i,e=3,t=3){const n=i+":"+e+":"+t;if(hc.has(n))return hc.get(n);const s=id(i),r=a=>{const h=a.clone();return h.repeat.set(e,t),h.needsUpdate=!0,h},o={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return hc.set(n,o),o}function dx(i,e,t=3,n=3){const s=fx(e,t,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.75,i.normalScale.setScalar(e==="asphalt"?.45:e==="concrete"?.23:e==="bark"?.3:.18),i.roughness=1,i.metalness=0,i.userData.senatiSurface=e,i.userData.senatiAuthored=!0,i}function px(i="#0047BA"){return new Wn({color:i,metalness:.35,roughness:.32,clearcoat:.4,clearcoatRoughness:.22})}function mx(){if(ur.has("office"))return ur.get("office");const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#111820",e.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)e.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",e.fillRect(s*32+4,n*42+4,24,13),e.fillStyle="#202831",e.fillRect(s*32+6,n*42+21,20,17);const t=new Pn(i);return t.colorSpace=cn,t.wrapS=t.wrapT=kn,ur.set("office",t),t}function gx({color:i="#1e2d38",opacity:e=1,office:t=!0}={}){return new Wn({color:i,roughness:.2,metalness:.05,ior:1.46,reflectivity:.55,clearcoat:.48,clearcoatRoughness:.16,envMapIntensity:1.05,transparent:e<1,opacity:e,depthWrite:e===1,side:e<1?on:Ni,emissive:t?13030627:0,emissiveMap:t?mx():null,emissiveIntensity:t?.12:0})}function xx(i){const e="paint:"+i;return ur.has(e)||ur.set(e,new Wn({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),ur.get(e)}const Lh=new WeakMap,fc=new WeakMap;function vx(i){var n;if(fc.has(i))return fc.get(i);let e=i,t=!1;for(;e;){if((n=e.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){t=!0;break}e=e.parent}return fc.set(i,t),t}function _x(i,e){var u,l,c,d,f;if(!(e!=null&&e.isMeshStandardMaterial)&&!(e!=null&&e.isMeshBasicMaterial)||(u=e.userData)!=null&&u.senatiV20RenderMaterial||(l=e.userData)!=null&&l.senatiAuthored||e.transparent&&e.opacity<=.21)return null;const t=i.name||"",n=(c=e.color)==null?void 0:c.getHexString(),s=e.map;let r=i,o=!1,a=!1,h=!1;for(;r;){const p=r.name||"";o||(o=p.startsWith("Fachada larga")),a||(a=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(p)),h||(h=/^(Árbol de tronco|Palmera de tronco)/.test(p)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(t)?"letters":/^Luz de vestíbulo$/.test(t)?"lamp":/^Texto posterior completo$/.test(t)?"sign":/Mampara posterior| · ventana \d+$/.test(t)||o&&["2d434d","455860","5b727b","27333a"].includes(n)||e.isMeshPhysicalMaterial&&e.transparent&&e.opacity>.21&&!s?"glass":e.isMeshStandardMaterial&&((d=s==null?void 0:s.image)==null?void 0:d.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&e.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(t)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(t)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(t)?"tile":"concrete":((f=s==null?void 0:s.image)==null?void 0:f.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&e.roughness>=.8?"tile":h&&n==="75634d"?"bark":h&&["34633d","487a44","78a349","648c40"].includes(n)?"foliage":!s&&["253d42","2d434d","455860","5b727b","27333a"].includes(n)?"glass":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(t)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":a&&!s&&e.metalness===.25&&e.roughness===.4?"paint":null}function Mx(i,e){var s;let t=Lh.get(i);if(t||(t=new Map,Lh.set(i,t)),t.has(e))return t.get(e);let n;if(["concrete","tile","asphalt","bark"].includes(e)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(dx(n,e,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),e==="concrete"&&(n.normalScale.setScalar(.16),n.aoMapIntensity=.38),e==="tile"&&(n.normalScale.setScalar(.18),n.aoMapIntensity=.42),i.map&&i.map.rotation)for(const o of["normalMap","roughnessMap","aoMap"]){const a=n[o].clone();a.rotation=i.map.rotation,a.center.copy(i.map.center),a.offset.copy(i.map.offset),a.needsUpdate=!0,n[o]=a}}else e==="glass"?(n=gx({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity,n.roughness=.23,n.envMapIntensity=1.12,n.clearcoat=.4,n.clearcoatRoughness=.18):e==="panel"?n=px(i.color.clone()):e==="paint"?n=xx(i.color.getHexString().replace(/^/,"#")).clone():e==="foliage"?(n=i.clone(),n.roughness=.82,n.metalness=0,n.emissive.copy(i.color),n.emissiveIntensity=.075):e==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(e==="letters"||e==="lamp"||e==="sign")&&(n=new hn({color:i.color.clone(),map:i.map||null,roughness:e==="letters"?.25:.55,metalness:0,emissive:e==="lamp"?16768936:14412542,emissiveIntensity:e==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},t.set(e,n),n):i}function Sx(i){if(!i.isMesh||Array.isArray(i.material)||!vx(i))return;const e=i.material,t=_x(i,e);t&&(i.material=Mx(e,t))}const sd="senati3d.calidad-grafica",rd="senati3d.resolucion-adaptativa",dc=new WeakMap,yl="senati3d.visual-fase1";function Rc(){try{return pu(JSON.parse(mu(yl,"{}")))}catch{return{}}}function Uh(i){return{...Yn(i).features}}function zh(i,e,t){const n=Yn(i);return n.overrides=pu({...n.overrides,[e]:t}),n.features=ao(n.key,n.overrides),lo(yl,JSON.stringify(n.overrides)),n.context&&gu(n.context,n.key,{persist:!1}),{...n.features}}function yx(i){const e=Yn(i);return e.overrides={},lo(yl,"{}"),e.context&&gu(e.context,e.key,{persist:!1}),{...e.features}}function Fx(i,e=null){Yn(i).photo=e?O2(e):null}function Ox(i,e){Yn(i).interior=e}function Ex({mobile:i=!1}={}){return i?"equilibrado":"alto"}function mu(i,e){try{return localStorage.getItem(i)??e}catch{return e}}function lo(i,e){try{localStorage.setItem(i,e)}catch{}}function od(){var i;return du(mu(sd,Ex({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function ad(){return mu(rd,"true")==="true"}function ld(){return Rc().ao??ao(od()).ao}function bx(i,e){const t=Yn(i);t.overrides={...t.overrides,ao:!!e,...e?{post:!0}:{}},t.features=ao(t.key,t.overrides),t.postFailed=!1,lo(yl,JSON.stringify(t.overrides))}function Yn(i){return dc.has(i)||dc.set(i,{key:"alto",adaptive:1,auto:ad(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,overrides:Rc(),features:ao("alto",Rc()),contact:ld(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),dc.get(i)}function el(i,e){const t=i.getSize(new Ke),n=z2($i[e.key],window.devicePixelRatio||1,t.x,t.y,e.auto?e.adaptive:1)*e.features.resolution,s=Math.max(.55,n);Math.abs(s-i.getPixelRatio())>.015&&i.setPixelRatio(s),e.lastDpr=s}function Tx(i,e,t){const n=e.preview?"preview":"campus";if(e.environments??(e.environments={}),!e.environments[n])try{e.environments[n]=j2(i,e.preview)}catch(s){console.warn("IBL no disponible",s)}e.environment=e.environments[n]??null}function wx(i,e,t){const n=$i[e.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,o=new Set;t.traverseVisible(a=>{var h;if(!(!a.isMesh||!a.material)){Sx(a);for(const u of Array.isArray(a.material)?a.material:[a.material]){if(!u||r.has(u))continue;r.add(u);const l=ux(u);let c=e.materialState.get(u);if((h=u.userData)!=null&&h.senatiAuthored){c||(c={authored:!0,normalMap:u.normalMap,roughnessMap:u.roughnessMap,aoMap:u.aoMap,roughness:u.roughness},e.materialState.set(u,c));const d=n.bump?c.normalMap:null,f=n.bump?c.roughnessMap:null,p=n.bump?c.aoMap:null;(u.normalMap!==d||u.roughnessMap!==f||u.aoMap!==p)&&(u.normalMap=d,u.roughnessMap=f,u.aoMap=p,u.roughness=n.bump?c.roughness:.85,u.needsUpdate=!0)}l&&!c&&(c={kind:l,normalMap:u.normalMap,roughnessMap:u.roughnessMap,normalScale:u.normalScale.clone(),roughness:u.roughness},e.materialState.set(u,c)),c&&!c.authored&&hx(u,c.kind,n.bump,c);for(const d of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const f=u[d];if(!f||f.isRenderTargetTexture||o.has(f))continue;o.add(f);const p=Math.min(s,n.anisotropy);f.anisotropy!==p&&(f.anisotropy=p,f.needsUpdate=!0)}}}})}function Bx(i,e="day"){const{renderer:t,scene:n}=i,s=Yn(t),r=Object.hasOwn(Ka,e)?e:"day";s.climate=r,s.autoClimate=e==="auto",s.climateContext=i,s.cycleStart=performance.now(),s.lastClimate=-1/0,td(n,s,r,s.preview),s.environmentBase=$i[s.key].environment;const o=Ac(r);s.currentClimate&&!s.preview&&!s.autoClimate?s.climateTransition={from:s.currentClimate,to:o,start:performance.now()}:(s.climateTransition=null,Qa(i,s,o)),t.shadowMap.needsUpdate=!0}function gu(i,e,{persist:t=!0}={}){var l,c,d;const{renderer:n,sun:s,scene:r,shadowRadius:o=54}=i,a=du(e),h=$i[a],u=Yn(n);if(u.context=i,u.key=a,u.adaptive=1,u.lastScan=-1/0,u.preview=o<10,u.features=ao(a,u.overrides),u.postFailed=!1,n.outputColorSpace=cn,n.toneMapping=il,n.toneMappingExposure=h.exposure,n.shadowMap.enabled=u.features.shadows,n.shadowMap.type=Pc,n.shadowMap.autoUpdate=!1,s){s.castShadow=u.features.shadows;const f=n.capabilities.maxTextureSize||4096,p=Math.max(512,Math.min(h.shadow,f));(s.shadow.mapSize.x!==p||s.shadow.mapSize.y!==p)&&((l=s.shadow.map)==null||l.dispose(),s.shadow.map=null,s.shadow.mapSize.set(p,p)),Y2(s,u.preview,o),s.shadow.needsUpdate=!0}u.features.reflections&&Tx(n,u),r.environment=u.features.reflections?((c=u.environment)==null?void 0:c.texture)??null:null,td(r,u,u.climate,u.preview),u.environmentBase=h.environment,r.environmentIntensity=h.environment*(((d=u.currentClimate)==null?void 0:d.environment)??Ka[u.climate].environment),el(n,u),n.shadowMap.needsUpdate=!0,t&&lo(sd,a);for(const f of u.controlSync||[])f();return a}function Ax(i,e){const t=Yn(i);t.auto=!!e,t.adaptive=1,lo(rd,String(t.auto)),el(i,t)}function kx(i,e,t){const n=Yn(i);n.weatherOutside=t,n.weatherScene=e}function Vx(i,e,t){var p,v,x,g,S,b,y;const n=Yn(i),s=performance.now(),r=$i[n.key],o=Math.min(.05,Math.max(0,(s-(n.lastWeatherFrame??s))/1e3));if(n.lastWeatherFrame=s,(p=n.sky)!=null&&p.visible&&n.sky.material.uniforms.time&&(n.sky.material.uniforms.time.value=s/1e3),n.climateContext){const z=!n.preview&&((v=n.interior)==null?void 0:v.call(n))===!0?1:0;if(n.interiorBlend=(n.interiorBlend||0)+(z-(n.interiorBlend||0))*Math.min(1,o*3),s-n.lastClimate>=80){if(n.autoClimate&&!n.preview)k2(n.climateContext,n,(s-n.cycleStart)/1e3);else if(n.climateTransition){const I=Math.min(1,(s-n.climateTransition.start)/1400);Qa(n.climateContext,n,ed(n.climateTransition.from,n.climateTransition.to,I*I*(3-2*I))),I===1&&(n.climateTransition=null)}else n.interior&&n.currentClimate&&Math.abs((n.lastInteriorBlend??-1)-n.interiorBlend)>.005&&(Qa(n.climateContext,n,n.currentClimate),n.lastInteriorBlend=n.interiorBlend);n.lastClimate=s}}const a=n.climate==="rain"&&!n.autoClimate&&!n.preview&&n.weatherScene===e&&((x=n.weatherOutside)==null?void 0:x.call(n))&&n.features.particles>0&&!((g=n.photo)!=null&&g.hideParticles);a&&!n.rain&&(n.rain=V2(),e.add(n.rain.mesh)),n.rain&&(n.rain.mesh.visible=!!a,a&&n.rain.update(o,t.position,n.features.particles));const h=!a&&!n.preview&&n.weatherScene===e&&((S=n.weatherOutside)==null?void 0:S.call(n))&&n.features.particles>0&&!((b=n.photo)!=null&&b.hideParticles);if(h&&!n.motes&&(n.motes=G2(),e.add(n.motes.mesh)),n.motes&&(n.motes.mesh.visible=!!h,h&&n.motes.update(s,t.position,Math.ceil(n.features.particles/5))),n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=N2(n.adaptive,n.fps),el(i,n)),n.stats)){const z=i.getDrawingBufferSize(new Ke);n.stats.textContent=n.fps+" FPS · "+z.x+" × "+z.y+" px · escala "+Math.round(n.adaptive*100)+"%"}s-n.lastScan>=3500&&(wx(i,n,e),el(i,n),n.lastScan=s);const u=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%u===0&&(i.shadowMap.needsUpdate=!0);const l=n.features.post&&(n.features.ao||n.features.bloom)&&!n.postFailed&&!n.preview&&n.adaptive>=.79&&t.isPerspectiveCamera,c=i.toneMappingExposure,d=t.fov;n.photo&&(i.toneMappingExposure=n.photo.exposure,t.isPerspectiveCamera&&(t.fov=n.photo.fov,t.updateProjectionMatrix()));let f=!1;try{if(l)try{n.post||(n.post=new lx(i,e,t)),n.post.render(i,e,t,{ao:n.features.ao,bloom:n.features.bloom,msaa:r.msaa,aoScale:n.key==="ultra"?.7:.5}),f=n.features.ao}catch(z){n.postFailed=!0,(y=n.post)==null||y.dispose(),n.post=null,console.warn("Oclusión desactivada:",z),i.setRenderTarget(null),i.render(e,t)}else i.render(e,t)}finally{n.photo&&(i.toneMappingExposure=c,t.isPerspectiveCamera&&(t.fov=d,t.updateProjectionMatrix()))}return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:f,quality:n.key,features:{...n.features},calls:i.info.render.calls,triangles:i.info.render.triangles}}function Gx({container:i,renderer:e,sun:t,scene:n,shadowRadius:s=54,onChange:r}){const o={renderer:e,sun:t,scene:n,shadowRadius:s};let a=od();const h=document.createElement("label");h.className="graphics-quality-control",h.htmlFor="senati-graphics-quality";const u=document.createElement("span");u.className="graphics-quality-title",u.textContent="Calidad visual · FASE 1";const l=document.createElement("select");l.id="senati-graphics-quality",l.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[S,b]of Object.entries($i)){const y=document.createElement("option");y.value=S,y.textContent=b.label,l.append(y)}const c=document.createElement("small");c.className="graphics-quality-caption",c.textContent="Iluminación estilizada, PBR, reflejos y calidad configurable en vivo.";const d=document.createElement("label");d.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const f=document.createElement("input");f.type="checkbox",f.checked=ad(),d.append(f,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const p=document.createElement("label");p.style.cssText=d.style.cssText;const v=document.createElement("input");v.type="checkbox",v.checked=ld(),v.id="senati-contact-visual",p.append(v,document.createTextNode("Oclusión ambiental · GTAO"));const x=document.createElement("small");x.className="graphics-quality-caption",x.textContent="Midiendo FPS · objetivo 60",Yn(e).stats=x,h.append(u,l,c,x),i&&(i.append(h,d,p),Cx(i,e,{excludeAO:!0})),v.addEventListener("change",()=>bx(e,v.checked));const g=S=>(a=gu(o,S),l.value=a,v.checked=Yn(e).features.ao,r&&r(a),a);return l.addEventListener("change",()=>g(l.value)),f.addEventListener("change",()=>Ax(e,f.checked)),g(a),{select:l,apply:g,get value(){return a}}}let $o=null;function Rx(){if(typeof document>"u")return null;if($o)return $o;const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");if(!e)return null;e.fillStyle="#e8edf3",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)e.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",e.fillRect(s+2,n+2,60,60),e.fillStyle="rgba(255,255,255,0.17)",e.fillRect(s+3,n+3,58,2);e.strokeStyle="rgba(74,97,123,.19)",e.lineWidth=2;for(let n=0;n<=256;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();const t=new Pn(i);return t.colorSpace=cn,t.wrapS=t.wrapT=kn,t.repeat.set(5,5),t.anisotropy=8,$o=t,$o}function Cx(i,e,{excludeAO:t=!1}={}){var h;const n=document.createElement("details");n.className="graphics-quality-control";const s=document.createElement("summary");s.textContent="Ajustes gráficos avanzados",n.append(s);const r=[];for(const[u,l]of[["shadows","Sombras dinámicas"],["reflections","Reflejos ambientales"],["particles","Partículas y lluvia"],["post","Posprocesamiento"],["ao","Oclusión ambiental"],["bloom","Brillo suave"]]){if(u==="ao"&&t)continue;const c=document.createElement("label"),d=document.createElement("input");c.style.cssText="display:flex;gap:7px;align-items:center;font-size:11px",d.type="checkbox",d.onchange=()=>zh(e,u,d.checked),c.append(d,document.createTextNode(l)),n.append(c),r.push(()=>{d.checked=!!Uh(e)[u]})}for(const[u,l,c,d,f]of[["resolution","Escala manual",.65,1,.05],["cycle","Duración ciclo (s)",60,1800,60]]){const p=document.createElement("label"),v=document.createElement("input"),x=document.createElement("small");p.textContent=l,v.type="range",v.min=c,v.max=d,v.step=f,v.oninput=()=>{x.textContent=v.value},v.onchange=()=>zh(e,u,Number(v.value)),p.append(v,x),n.append(p),r.push(()=>{v.value=Uh(e)[u],x.textContent=v.value})}const o=document.createElement("button");o.type="button",o.textContent="Restaurar valores del perfil",o.onclick=()=>{yx(e),a()},n.append(o);const a=()=>r.forEach(u=>u());return((h=Yn(e)).controlSync??(h.controlSync=[])).push(a),n.addEventListener("toggle",a),n.addEventListener("focusin",a),i.append(n),a(),n}const en=(i,e=.77,t=0)=>new hn({color:i,roughness:e,metalness:t});function Rt(i,e,t,n,s,r,o,a,h=!0){const u=new Ze(new mi(Math.max(.005,e),Math.max(.005,t),Math.max(.005,n)),a);return u.position.set(s,r,o),u.castShadow=h,u.receiveShadow=!0,i.add(u),u}function Li(i,e,t,n,s){const r=new J(...e),o=new J(...t),a=o.clone().sub(r),h=new Ze(new fn(n*.87,n,a.length(),10),s);return h.position.copy(r).add(o).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new J(0,1,0),a.normalize()),h.castShadow=!0,i.add(h),h}function ys(i,e,t,n,s,r){const o=new bi;s.forEach(([u,l],c)=>c?o.lineTo(-u,l):o.moveTo(-u,l)),o.closePath();const a=new Yi(o,{depth:n-t,bevelEnabled:!1});a.rotateY(Math.PI/2),a.translate(t,0,0);const h=new Ze(a,r);return h.name=e,h.castShadow=h.receiveShadow=!0,i.add(h),h}function tl(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,o],a)=>a?i.lineTo(r,o):i.moveTo(r,o)),i.closePath(),i.fill(),i.restore()}function Nh(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#f0efec",e.fillRect(0,0,128,128);let t=812;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let r=0;r<2100;r++)e.fillStyle=r%3===0?"#ffffff60":"#60564c23",e.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new Pn(i);return s.colorSpace=cn,s.wrapS=s.wrapT=kn,s.repeat.set(3,3),s}function Ko(i,{width:e,height:t,x:n,y:s,z:r,rotation:o=0,color:a,lines:h=[]}){const u=document.createElement("canvas");u.width=1600,u.height=Math.min(1600,Math.max(140,Math.round(1600*t/e)));const l=u.getContext("2d"),c=u.width,d=u.height;if(a&&(l.fillStyle=a,l.fillRect(0,0,c,d)),l.textBaseline="middle",h.length){const x=d*.135;tl(l,c*.14,d*.16,x),l.fillStyle="white",l.font=`800 ${x}px Arial`,l.textAlign="left",l.fillText("SENATI",c*.23,d*.16,c*.68),l.font=`600 ${d*.087}px Arial`,h.forEach((g,S)=>l.fillText(g,c*.095,d*(.35+.109*S),c*.83))}else tl(l,c*.25,d*.5,d*.7),l.fillStyle="white",l.font=`900 ${d*.92}px Arial`,l.textAlign="center",l.fillText("SENATI",c*.56,d*.51,c*.61);const f=new Pn(u);f.colorSpace=cn;const p=new In({map:f,transparent:!a,depthWrite:!!a}),v=new Ze(new Sn(e,t),p);return v.position.set(n,s,r),v.rotation.y=o,i.add(v),v}function Px({shell:i,envelope:e,structure:t,roof:n,width:s,depth:r,levelHeight:o,levels:a,front:h,back:u,walkBounds:l,facadeColor:c,signColor:d}){const f=Me=>Me*s/56,p=Me=>Me*r/38,v=o*a,x=s*(27.8/34),g=f(1.15),S=g-x/2,b=g+x/2,y=en(c,.91),z=en(new It(c).lerp(new It("#d5d0c7"),.3),.87);y.map=z.map=Nh();const I=en("#242c2e",.94),j=en("#a8aba9",.56,.25),L=en("#d4d9da",.4,.38),w=en("#e5e7e7",.74),A=en(d,.65),Y=en(new It(d).multiplyScalar(.64),.7),ee=["#2d434d","#455860","#5b727b","#27333a"].map(Me=>en(Me,.29,.13)),re=new Wn({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:on}),he=new hn({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),ae=[],_e=p(6.2),Ve=_e/a,pe=.6,Re=(Me,st)=>(Me>0?h:u)+Me*(p(.14)+_e*(1-st/v)),Ne=(Me,st)=>Re(Me,st*o)-Me*Ve*.4,Qe=(Me,st)=>Ne(Me,st)+Me*.45,Le=Me=>b-Me*pe;Rt(e,x,.48,r-2.4,g,-.18,0,z);for(const Me of[1,-1]){const st=new Ft;st.name=Me>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add(st);const gt=15;for(let K=0;K<a;K++){const M=K*o,P=Ne(Me,K),q=Le(K),k=q-S,F=(S+q)/2,oe=k/gt,Q=M+o*.52,Ee=o*.42;Rt(st,k,o,.5,F,M+o/2,P-Me*.25,I),Rt(st,k,o*.3,.34,F,M+o*.15,P+Me*.13,z),Rt(st,k,o*.26,.62,F,M+o*.87,P+Me*.14,y);for(let ke=0;ke<gt;ke++){const Ye=S+oe*(ke+.5),ot=ee[(K*3+ke*7+(Me>0?0:2))%ee.length];Rt(st,oe-.085,Ee,.05,Ye,Q,P+Me*.03,ot,!1),Rt(st,.045,Ee,.11,Ye+oe/2-.025,Q,P+Me*.07,j,!1),Rt(st,oe-.04,.055,.11,Ye,Q+Ee*.26,P+Me*.07,j,!1),(ke+K)%3===0&&Rt(st,.038,Ee*.74,.085,Ye,Q-Ee*.11,P+Me*.065,j,!1);for(const qe of[.33,.66])Rt(st,.03,Ee,.05,Ye-oe/2+oe*qe,Q,P+Me*.06,I,!1)}for(const ke of[Q-Ee/2,Q+Ee/2])Rt(st,k,.075,.2,F,ke,P+Me*.06,j,!1);for(let ke=0;ke<=5;ke++){const Ye=S+k*ke/5,ot=P+Me*.27,qe=P+Me*.3;ys(t,"Contrafuerte escalonado",Ye-f(.38),Ye+f(.38),[[ot-.48,M],[ot+.48,M],[qe+.25,M+o*.74],[qe-.25,M+o*.74]],y)}for(const[ke,Ye]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(Ye!==K)continue;const ot=S+oe*(ke+.5),qe=M+o*.3+.25;Rt(st,.88,.49,.36,ot,qe,P+Me*.11,w);const ut=new Ze(new fn(.17,.17,.024,14),I);ut.rotation.x=Math.PI/2,ut.position.set(ot-.13,qe,P+Me*.3),st.add(ut);for(let xt=0;xt<4;xt++)Rt(st,.19,.018,.026,ot+.22,qe-.12+.08*xt,P+Me*.3,j,!1)}}const Xe=Ne(Me,a-1)+Me*.1,ct=Le(a-1),$e=(ct-S)*.97,_t=(S+ct)/2,et=Math.min(5.6,o*1.45),Se=v+et/2+.17;Rt(i,$e,et,.28,_t,Se,Xe,A),Ko(i,{width:$e-.16,height:et-.14,x:_t,y:Se,z:Xe+Me*.151,rotation:Me>0?0:Math.PI,color:d});for(let K=0;K<10;K++){const M=_t+(K/9-.5)*$e*.94;Rt(i,.09,.27,.13,M,v+.14,Xe,I),Li(i,[M,v+.08,Xe-Me*1.2],[M,Se+.18,Xe-Me*.15],.028,I)}const xe=en("#7d848a",.62,.3);for(const K of[_t-$e/2+.08,_t+$e/2-.08]){const M=Xe-Me*p(3.6),P=Xe-Me*.16;ys(i,"Armazón lateral del letrero",K-.05,K+.05,[[M,v+.2],[P,v+.2],[P,Se+et/2]],xe);for(const q of[.33,.66])Li(i,[K,v+.2,M+(P-M)*q],[K,v+.2+(et+.1)*q,M+(P-M)*q],.055,I)}const ze=Qe(Me,0)+Me*.3;ae.push({x0:S,x1:b,z0:Math.min(Me>0?h:u,ze),z1:Math.max(Me>0?h:u,ze)})}const je=l.left,ht=Math.min(je-f(4),S-f(.12)),Ie=p(-3.25),le=p(10.6),ce=le-Ie,Ue=(Ie+le)/2,ye=p(-.75),Ce=Math.min(1.32,ce*.113),dt=Math.min(3.2,o*.67),Nt=o*1.29,Z=Nt-.29,Fe=Ce*2+Math.min(.85,ce*.067),be=ye-Fe/2,Te=ye+Fe/2,Pe=Re(-1,0),Oe=Re(1,0),We=en(new It(c).multiplyScalar(.79),.94);We.map=y.map,We.color.set(c).multiplyScalar(.92);const tt=en(new It(d).multiplyScalar(.58),.72),wt=[[Pe,0],[Ie,0],[Ie,v+.21],[Math.min(Ie-p(2),Re(-1,v)-p(.16)),v+.21]],Dt=[[le,0],[Oe,0],[Math.max(le+p(1.8),Re(1,v-o*.82)+p(.16)),v-o*.82],[le,v-o*.82]];ys(e,"Muro lateral de concreto junto a la entrada",ht,je+.1,wt,We),ys(e,"Volumen inclinado a la derecha de la entrada",ht,je+.1,Dt,We),ae.push({x0:ht,x1:je,z0:Pe,z1:Ie},{x0:ht,x1:je,z0:le,z1:Oe});const V=new Ft;V.name="Entrada principal · plaza lateral",V.position.set(je,0,ye),V.rotation.y=-Math.PI/2,i.add(V);const R=new Ft;R.name="Puerta principal de vidrio de dos hojas",V.add(R);const fe=[];for(const Me of[-1,1]){const st=new Ft;st.name=Me<0?"Hoja izquierda":"Hoja derecha",st.position.x=Me*Ce,R.add(st),fe.push(st);const gt=-Me*(Ce-.027)/2,Xe=Ce-.035;Rt(st,Xe-.075,dt-.11,.043,gt,dt/2,0,re,!1);for(const $e of[-1,1])Rt(st,.047,dt,.071,gt+$e*Xe/2,dt/2,0,L,!1);for(const $e of[.035,dt-.025])Rt(st,Xe,.054,.071,gt,$e,0,L,!1);Rt(st,Xe-.087,.29,.015,gt,1.08,.027,he,!1);const ct=-Me*(Ce-.16);Li(st,[ct,.93,.075],[ct,1.3,.075],.018,L);for(const $e of[.96,1.27])Rt(st,.028,.025,.063,ct,$e,.05,L,!1)}function W(){fe[0].rotation.y=-Math.PI*.49,fe[1].rotation.y=Math.PI*.49}W();const me=Fe/2-Ce;for(const Me of[-1,1])Rt(R,me-.035,dt,.049,Me*(Ce+me/2),dt/2,0,re,!1),Rt(R,.063,Z,.094,Me*Fe/2,Z/2,0,L,!1),Rt(R,.061,dt,.097,Me*(Ce+.04),dt/2,0,L,!1);const ie=Z-dt;Rt(R,Fe,ie,.06,0,dt+ie/2,0,re,!1);for(let Me=1;Me<4;Me++)Rt(R,.052,ie,.1,-Fe/2+Fe*Me/4,dt+ie/2,.01,L,!1);for(let Me=0;Me<=3;Me++)Rt(R,Fe,.055,.1,0,dt+ie*Me/3,.01,L,!1);const He=Math.min(.53,ie*.29);Rt(R,2*Ce,He,.075,0,dt+He/2+.09,.058,Y);{const Me=2*Ce-.045,st=He-.03,gt=Ko(R,{width:Me,height:st,x:0,y:dt+He/2+.09,z:.099,color:d}),Xe=gt.material.map.image,ct=Xe.getContext("2d"),$e=Xe.width,_t=$e*st/Me;ct.save(),ct.scale(1,Xe.height/_t),ct.fillStyle=d,ct.fillRect(0,0,$e,_t),tl(ct,$e*.17,_t*.5,_t*.68),ct.fillStyle="#fff",ct.textAlign="left",ct.textBaseline="middle",ct.font=`800 ${_t*.62}px Arial`,ct.fillText("SENATI",$e*.34,_t*.53,$e*.58),ct.restore(),gt.material.map.needsUpdate=!0}const E=Te+.045,U=le-E,G=E+U*.5,C=Math.min(1.05,U*.085),B=Nt-.22,se=B*.6,$=new Ft;$.name="Muro azul y directorio de escuelas",i.add($);const ue=je-Math.min(f(2.3),je-ht-1),m=je+.1-ue,_=ue+m/2;Rt($,m,B,G-C/2-E,_,B/2,(E+G-C/2)/2,tt),Rt($,m,B,le-G-C/2,_,B/2,(le+G+C/2)/2,tt),Rt($,m,se,C,_,se/2,G,tt),Rt($,.09,B-se,C,ue+.55,(se+B)/2,G,I),ae.push({x0:ue,x1:je,z0:E,z1:le}),Rt($,.28,B,be-Ie,je-.04,B/2,(be+Ie)/2,y);const T=(G-C/2-E)*.91;Ko($,{width:T,height:B*.69,x:ue-.014,y:B*.6,z:E+T*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const D=je-ht,H=new Ft;H.name="Vuelos, barandas y paños azules del lateral",e.add(H);const N=[Nt,o*1.72,o*3.52];for(const Me of N){if(Me>=v-.55||Me===Nt)continue;if(Me>o*2.5){const $e=D-.9;Rt(H,$e,.3,ce,je+.1-$e/2,Me,Ue,We),Rt(H,$e,.055,ce,je+.1-$e/2,Me-.18,Ue,tt);continue}const st=Nt-.22,gt=Me-.2,Xe=ht+.3;Rt(H,je+.1-Xe,gt-st,ce,(je+.1+Xe)/2,(gt+st)/2,Ue,y),Rt(H,je+.1-Xe,.07,ce,(je+.1+Xe)/2,st-.03,Ue,w);const ct=Xe+.08;for(const $e of[gt+.32,gt+.55])Li(H,[ct,$e,Ie+.12],[ct,$e,le-.12],.024,L);for(let $e=0;$e<=16;$e++){const _t=Ie+.12+(ce-.24)*$e/16;Li(H,[ct,gt,_t],[ct,gt+.58,_t],.027,L)}}const X=o*1.72-.2,O=Math.min(v-.55,o*3.52-.33);if(O>X){const Me=O-X,st=(O+X)/2,gt=G-C/2-E,Xe=le-(G+C/2);Rt(H,.3,Me,gt,je-.22,st,E+gt/2,tt),Rt(H,.3,Me,Xe,je-.22,st,le-Xe/2,tt),Rt(H,.09,Me,C,je+.03,st,G,I);const ct=E-Ie,$e=en(new It(c).multiplyScalar(.4),.95);Rt(H,.12,Me,ct,je+.05,st,Ie+ct/2,$e);const _t=Math.min(1.3,D-.4),et=4,Se=M=>Ie+ct*M/et,xe=M=>X+Me*M/et,ze=[[Ie,X],[E,X]];for(let M=et-1;M>=0;M--)ze.push([Se(M+1),xe(M+1)],[Se(M),xe(M+1)]);ys(H,"Escalera de concreto pegada a la pared sobre la puerta",je+.1-_t,je+.1,ze,en(new It(c).multiplyScalar(.5),.95));const K=en(new It(c).lerp(new It("#e4e0d8"),.35),.97);K.map=y.map;for(let M=1;M<=et;M++){const P=(Se(M)+Se(M-1))/2,q=ct/et;Rt(H,_t+.22,.1,q+.08,je+.1-(_t+.22)/2,xe(M)+.05,P,K,!1),Rt(H,.1,.26,q,je+.1-_t-.12,xe(M)-.1,P,en(new It(c).multiplyScalar(.62),.95),!1),Rt(H,.05,Me/et-.3,q-.04,je+.1-_t-.1,xe(M)-.28-(Me/et-.3)/2,P,w,!1)}}Rt(H,.24,v-O,ce,je+.06,(v+O)/2,Ue,y);for(const Me of[o*3.98,o*4.62]){if(Me>=v-.65)continue;const st=12,gt=ce/st,Xe=o*.3;for(let ct=0;ct<st;ct++){const $e=Ie+(ct+.5)*gt;Rt(H,.085,Xe,gt-.05,je-.25,Me,$e,ee[ct%ee.length],!1),Rt(H,.12,Xe,.055,je-.29,Me,$e+gt/2,w,!1)}for(const ct of[-1,1])Rt(H,.14,.08,ce,je-.3,Me+ct*Xe/2,Ue,w,!1)}ne();function ne(){const Me=new Ft;Me.name="Fachada SENATI · volúmenes de la referencia",i.add(Me);const st=en("#d9dcda",.78),gt=en("#b4b8b6",.85),Xe=je-ht,ct=o*1.02,$e=v-ct/2+.4,_t=Xe+1.35,et=je-_t/2+.1;Rt(Me,_t,ct,ce*.97,et,$e,Ue,st);for(let Q=1;Q<12;Q++)Rt(Me,.025,ct-.12,.05,et-_t/2-.012,$e,Ue+ce*.97*(Q/12-.5),gt,!1);const Se=v-o*.82;ys(Me,"Cierre superior del paño derecho",je+.9,je+1.25,[[le,Se-.1],[Re(1,Se),Se-.1],[Re(1,v),v+.2],[le,v+.2]],y);const xe=Math.min(p(3.5),ce*.27),ze=v+o*.86,K=je+.8,M=ht-1.45,P=We.clone();P.color.multiplyScalar(1.08),Rt(Me,K-M,ze+1.35,xe,(K+M)/2,(ze-1.35)/2,le+xe/2-.12,P),ae.push({x0:M,x1:ht,z0:le-.12,z1:le+xe-.12});for(let Q=0;Q<6;Q++){const Ee=Ie-p(2.6)+Q*(ce+p(1.6))/6;Li(Me,[ht+.35,v,Ee],[ht+.35,v+1.55,Ee],.03,L),Rt(Me,.22,.24,.3,ht+.28,v+1.6,Ee,w)}const q=Math.min(p(2.7),ce*.2),k=o*1.18,F=.55,oe=(Q,Ee,ke,Ye,ot,qe,ut,xt)=>{const it=Ko(Me,{width:Ee,height:ke,x:Ye,y:ot,z:qe,rotation:ut,color:xt}),Pt=it.material.map.image,At=Pt.getContext("2d"),vt=Pt.width,Ct=vt*ke/Ee;At.save(),At.scale(1,Pt.height/Ct),At.fillStyle=xt,At.fillRect(0,0,vt,Ct),tl(At,vt*.22,Ct*.075,vt*.17),At.fillStyle="#fff",At.textAlign="left",At.textBaseline="middle",At.font=`800 ${vt*.14}px Arial`,At.fillText("SENATI",vt*.35,Ct*.075,vt*.55),At.textAlign="center",At.font=`800 ${vt*.13}px Arial`,Q.forEach((bt,Mt)=>At.fillText(bt,vt*.5,Ct*(.18+.095*Mt),vt*.9)),At.fillStyle="#35b8e8",At.fillRect(vt*.08,Ct*.43,vt*.84,Ct*.012);for(let bt=0;bt<7;bt++)At.fillRect(vt*.12,Ct*(.5+.06*bt),vt*(.76-.07*(bt%3)),Ct*.009);At.restore(),it.material.map.needsUpdate=!0,it.name="Banderola · "+Q.join(" ");const de={x:Math.sin(ut),z:Math.cos(ut)},nt={x:Math.cos(ut),z:-Math.sin(ut)},St=Rt(Me,Ee+.1,ke+.1,.12,Ye-de.x*.07,ot,qe-de.z*.07,L);St.rotation.y=ut;for(const bt of[-.32,.32])for(const Mt of[-.3,.3]){const Bt=Ye+nt.x*Ee*Mt,Ut=qe+nt.z*Ee*Mt;Li(Me,[Bt-de.x*.12,ot+ke*bt,Ut-de.z*.12],[Bt-de.x*F,ot+ke*bt,Ut-de.z*F],.035,L)}};oe(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],q,k,ht-F,k/2+.62,Ie-q/2-p(.35),-Math.PI/2,"#0b3f9c"),oe(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,Xe*.8),k*.9,ht+(je-ht)*.42,k*.45+.62,Ie+F,0,"#0a6f9e")}const ge=1.35,we=-.012,De=Re(-1,0)-.86,rt=Re(1,0)+.86,kt=(Me,st,gt,Xe,ct,$e,_t=we)=>{const et=Rt(i,gt-st,ge+_t,ct-Xe,(st+gt)/2,(_t-ge)/2,(Xe+ct)/2,$e);et.name=Me};kt("Relleno de la base",je,b+.3,De+.2,rt-.2,y,-.4),kt("Base del paño izquierdo",ht+.02,je,De+.2,Ie,y),kt("Base del paño derecho",ht+.02,je,le,rt-.2,y);for(const[Me,st]of[[De-.08,De+.22],[rt-.22,rt+.08]])kt("Muro azul de la base",ht,b+.55,Me,st,A,.1);kt("Muro azul del extremo",b+.25,b+.55,De+.22,rt-.22,A,.1);for(let Me=0;Me<a;Me++){const st=Ne(-1,Me)-.2,gt=Ne(1,Me)+.2,Xe=Le(Me);Rt(e,.43,o,gt-st,Xe+.115,Me*o+o/2,(st+gt)/2,y),Rt(e,.9,o*.26,gt-st+.5,Xe+.1,Me*o+o*.87,(st+gt)/2,y)}const yt=(()=>{const Me=new Ft;Me.name="Posterior V17 · volúmenes y portal abierto",e.add(Me);const st=b,gt=Be=>st+f(Be),Xe=p,ct=v,$e=o,_t=en("#eaeae4",.78),et=en("#f3f4f0",.66),Se=en("#BFA78F",.91),xe=en("#8A7B6E",.96),ze=Nh();Se.map=xe.map=ze,Se.bumpMap=xe.bumpMap=ze,Se.bumpScale=.045,xe.bumpScale=.035;const K=en("#0047AB",.62),M=en("#162631",.26,.23),P=en("#17467A",.21,.2),q=new Wn({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:on}),k=(Be,zt,Gt,Xt,an,rn,mn,Fn,Jn=!0)=>{const Di=Rt(Me,Gt-zt,an-Xt,mn-rn,(zt+Gt)/2,(Xt+an)/2,(rn+mn)/2,Fn,Jn);return Di.name=Be,Di},F=(Be,zt,Gt,Xt,an,rn,mn,Fn)=>{const Jn=k(Be,zt,Gt,Xt,an,rn,mn,Fn);return an>1&&ae.push({x0:zt,x1:Gt,z0:rn,z1:mn}),Jn},oe=gt(10),Q=oe-4,Ee=Q-.24,ke=oe-.7,Ye=ke-1.35,ot=oe+3.2,qe=Xe(-14.6);for(const Be of[1,-1]){const zt=Be>0?Xe(14.65):qe,Gt=Re(Be,0),Xt=Re(Be,ct),an=Be>0?Ye-.18:Q;ys(Me,Be>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",gt(-4.1),an,[[zt,0],[Gt,0],[Xt,ct+.12],[zt,ct+.12]],Se),ae.push({x0:gt(-4.1),x1:an,z0:Math.min(zt,Gt),z1:Math.max(zt,Gt)})}F("Aleta azul SENATI",gt(-.2),Ye,0,ct+2.85,Xe(12.7),Xe(15.05),K);function ut({name:Be,x0:zt,x1:Gt,y0:Xt,y1:an,z0:rn,z1:mn,winY0:Fn,winY1:Jn,count:Di,gap:ms,material:$n,glass:Fs=M}){const Fi=Gt-.24,xu=(mn-rn)/Di;k(Be+" · fondo",zt,Fi,Xt,an,rn,mn,$n),k(Be+" · antepecho",Fi,Gt,Xt,Fn,rn,mn,$n),k(Be+" · dintel",Fi,Gt,Jn,an,rn,mn,$n);for(let co=0;co<Di;co++){const bl=rn+co*xu,vu=bl+xu,_u=bl+ms/2,Mu=vu-ms/2;k(Be+" · machón",Fi,Gt,Fn,Jn,bl,_u,$n),k(Be+" · ventana "+(co+1),Fi+.025,Fi+.065,Fn+.035,Jn-.035,_u+.035,Mu-.035,Fs,!1),k(Be+" · machón",Fi,Gt,Fn,Jn,Mu,vu,$n)}}const xt=Xe(6.9),it=Xe(12.2);for(let Be=0;Be<2;Be++)ut({name:"Bloque blanco inferior N"+(Be+1),x0:gt(.05),x1:ke,y0:Be*$e,y1:(Be+1)*$e,z0:xt,z1:it,winY0:Be*$e+$e*.3,winY1:Be*$e+$e*.72,count:1,gap:(it-xt)*.58,material:_t});ae.push({x0:gt(.05),x1:ke,z0:xt,z1:it});const Pt=Xe(.65),At=Xe(12.55),vt=ct-.13,Ct=ct-$e*1.85;ut({name:"Voladizo superior blanco",x0:gt(-.85),x1:ot,y0:Ct,y1:vt,z0:Pt,z1:At,winY0:Ct+$e*.47,winY1:Ct+$e*.88,count:7,gap:(At-Pt)/7*.48,material:_t}),k("Sofito del gran voladizo blanco",oe,ot-.015,Ct-.1,Ct-.008,Pt,At,et),k("Paño oscuro bajo voladizo blanco",gt(.1),Ye-.28,2*$e,Ct-.11,xt,it,M);for(const Be of[2*$e+.11,2*$e+.61])k("Baranda de bloque blanco",ke-.1,ke-.055,Be,Be+.045,xt,it,L,!1);for(let Be=xt+.12;Be<it;Be+=.9)k("Poste de baranda de bloque blanco",ke-.12,ke-.045,2*$e,2*$e+.66,Be,Be+.045,L,!1);for(let Be=1;Be<7;Be++)k("Junta de revestimiento blanco",ot+.002,ot+.008,Ct+$e*.91,vt-.08,Pt+(At-Pt)*Be/7-.009,Pt+(At-Pt)*Be/7+.009,et,!1);const de=Xe(-9.65),nt=Xe(-1.1),St=(de+nt)/2,bt=nt-de,Mt=Math.min($e*2-.18,ct*.45),Bt=oe+.55,Ut=Bt-3.5,Jt=gt(.65),Wt=p(.56),$t=Xe(-10.65),Zt=Xe(.6);F("Jamba estructural posterior derecha",gt(-.25),oe,0,Mt,$t,de-Wt,Se),F("Jamba estructural posterior izquierda",gt(-.25),oe,0,Mt,nt+Wt,Zt,Se);for(const[Be,zt,Gt]of[["derecha",de-Wt,de],["izquierda",nt,nt+Wt]])F("Marco blanco lateral "+Be,Jt,Bt,0,Mt+.38,zt,Gt,et);k("Gran marquesina de concreto",Ut-.65,Bt+.22,Mt,Mt+.55,de-Wt,nt+Wt,Se),k("Sofito blanco del portal",Ut-.65,Bt+.2,Mt-.065,Mt-.008,de-Wt,nt+Wt,et,!1),k("Cielo raso del portal",Jt,Ut-.65,Mt-.09,Mt,de,nt,_t),k("Pavimento del vestíbulo",Jt,Bt+.22,-.09,.035,de-Wt,nt+Wt,_t,!1);const tn=[.035,Math.min(2.5,Mt*.32),Mt*.53,Mt*.765,Mt-.025],gn=bt/4;for(let Be=0;Be<4;Be++)for(let zt=0;zt<4;zt++){const Gt=de+zt*gn,Xt=Gt+gn,an=tn[Be]+.055,rn=tn[Be+1]-.055,mn=k("Mampara posterior "+(Be+1)+"×"+(zt+1),Ut-.035,Ut+.015,an,rn,Gt+.055,Xt-.055,Be===0?q:Be===1&&zt%2===0?P:zt===1?M:P,!1);Be===0&&[1,2].includes(zt)&&(mn.name+=" · hoja corrediza")}for(let Be=0;Be<=4;Be++)k("Montante aluminio",Ut+.025,Ut+.13,tn[0],Mt,de+gn*Be-.045,de+gn*Be+.045,L,!1);for(const Be of tn)k("Travesaño aluminio",Ut+.025,Ut+.13,Be-.035,Be+.035,de,nt,L,!1);for(const Be of[St-.22,St+.22])k("Tirador de puerta",Ut+.15,Ut+.22,.92,1.52,Be-.027,Be+.027,L,!1);k("Carril de puertas corredizas",Ut-.12,Ut+.2,tn[1]-.045,tn[1]+.045,de+gn,nt-gn,L,!1),k("Fondo del vestíbulo posterior",Jt,Jt+.2,0,Mt-.09,de,nt,en("#364954",.85),!1);const yn=new In({color:"#fff4d9"});for(const Be of[St-gn,St,St+gn])k("Luz de vestíbulo",Jt+.55,Ut-.8,Mt-.15,Mt-.11,Be-.12,Be+.12,yn,!1);const Rn=Mt+.55,Ln=Math.max(Rn+.9,ct-$e*1.72);k("Cuerpo beige del logotipo SENATI",gt(-.3),oe,Rn,Ln,$t,Zt,Se),k("Remate vertical del cuerpo central",gt(-.3),oe,Ln,ct,$t,Zt,Se);const Tn=Xe(-14.6),En=$t;F("Zócalo del ala posterior derecha",gt(-.3),Q,0,$e,Tn,En,Se);for(let Be=1;Be<a;Be++){const zt=Be*$e,Gt=(Be+1)*$e,Xt=Ee-Be*.1;ut({name:"Concreto escalonado alto "+Be,x0:gt(-.3),x1:Xt,y0:zt,y1:Gt,z0:Tn,z1:En,winY0:zt+$e*.27,winY1:zt+$e*.66,count:2,gap:(En-Tn)*.07,material:Se,glass:Be===a-2?P:M}),k("Fascia de concreto "+Be,Xt,Q,Gt-.21,Gt,Tn,En,xe)}for(let Be=Rn+$e;Be<ct-.2;Be+=$e)k("Junta horizontal de concreto",oe+.003,oe+.009,Be,Be+.023,$t+.05,Zt-.05,xe,!1);function Ki(Be,zt,Gt,Xt,an,rn,mn=[]){const Fn=new bi;zt.forEach(([ms,$n],Fs)=>Fs?Fn.lineTo(ms*an,$n*rn):Fn.moveTo(ms*an,$n*rn)),Fn.closePath();for(const ms of mn){const $n=new Ja;ms.forEach(([Fs,El],Fi)=>Fi?$n.lineTo(Fs*an,El*rn):$n.moveTo(Fs*an,El*rn)),$n.closePath(),Fn.holes.push($n)}const Jn=new Yi(Fn,{depth:.1,bevelEnabled:!1});Jn.rotateY(Math.PI/2);const Di=new Ze(Jn,et);Di.position.set(oe+.035,Xt,Gt),Di.name=Be,Di.castShadow=!0,Me.add(Di)}const oi=Ln-Rn,ai=Rn+oi*.7,Pi=Math.min(p(2.7),oi*.56),Zn=oi*.44;Ki("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],St,ai,Pi,Zn);const li={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},ci=Math.min(p(6.8),bt*.83),Qi=ci/7.1,Et=Math.min($e*.45,oi*.27);[..."SENATI"].forEach((Be,zt)=>Ki("Letra "+Be,li[Be].map(([Gt,Xt])=>[Gt-.5,Xt-.5]),St+(2.5-zt)*Qi*1.18,Rn+oi*.245,Qi,Et,Be==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const te=Xe(-15.1),ve=Xe(12.25),Ge=Math.min(2.65,$e*.73),at=ct+.4+Ge/2,Je=oe+.35,lt=ve-te;k("Cartel azul posterior completo",Je-.22,Je,at-Ge/2,at+Ge/2,te,ve,K);const pt=document.createElement("canvas");pt.width=3072,pt.height=Math.round(pt.width*Ge/lt);const Lt=pt.getContext("2d");Lt.fillStyle="#0047AB",Lt.fillRect(0,0,pt.width,pt.height),Lt.fillStyle="#fff",Lt.font=`700 ${Math.floor(pt.height*.38)}px Arial`,Lt.textBaseline="middle",Lt.textAlign="center",Lt.fillText("Excelencia en",pt.width/2,pt.height*.28,pt.width*.93),Lt.fillText("Formación Tecnológica",pt.width/2,pt.height*.72,pt.width*.93);const Kt=new Pn(pt);Kt.colorSpace=cn;const Vt=new Ze(new Sn(lt-.06,Ge-.06),new In({map:Kt}));Vt.name="Texto posterior completo",Vt.rotation.y=Math.PI/2,Vt.position.set(Je+.018,at,(te+ve)/2),Me.add(Vt);for(const Be of[te+.3,ve-.3,(te+ve)/2])Li(Me,[gt(.7),ct+.18,Be],[Je-.23,at-Ge*.34,Be],.09,j);return ae.push({x0:gt(-.25),x1:Ut+.03,z0:de,z1:nt}),{baseX:gt(-.35),frontX:Math.max(Bt+.22,ke,oe),lowFace:ke,logoFace:oe,cantFace:ot,wingFace:Q,blueFace:Ye,doorX:Ut,doorZ:St,doorZ0:de,doorZ1:nt,z0:Re(-1,0),z1:Re(1,0),leftBlockZ:Xe(9.5)}})(),ft=je-.06,Ht=b+1.35;return Rt(n,Ht-ft,.45,Ne(1,a-1)-Ne(-1,a-1)+1,(ft+Ht)/2,v+.15,(Ne(1,a-1)+Ne(-1,a-1))/2,z),{entry:{side:"left",x:je,z:ye,halfWidth:Ce,frontZ:h,approach:{x:ht-f(6.6),z:ye,yaw:-Math.PI/2}},entranceLayout:{westX:ht,blueX:ue,recessStart:Ie,recessEnd:le,blueStart:E,doorX:je,doorZ:ye,halfWidth:Ce},rightBoundary:b+.7,obstacles:ae,rear:yt,setDoorOpen:W}}function Fh({shell:i,envelope:e,roof:t,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const o of[i,e])o.traverse(a=>{a.isMesh&&a.userData.originalMaterial&&(a.material=s==="transparente"?a.userData.ghostMaterial:a.userData.originalMaterial)});i.visible=s!=="estructura",e.visible=s!=="estructura",n.visible=s!=="exterior",t.visible=!!r&&s!=="estructura"}function Dx(i,e,t){const n=r=>({...r,x0:e(r.x0),x1:e(r.x1),z0:t(r.z0),z1:t(r.z1)}),s=r=>({...r,x:e(r.x),xMin:e(r.xMin),xMax:e(r.xMax),zTop:t(r.zTop),zBottom:t(r.zBottom),...r.accessZ===void 0?{}:{z:t(r.z),accessZ:t(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:e(r.x),z:t(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function Hx(i,{width:e=Tc,depth:t=wc,levelHeight:n=v2,levels:s=6,mode:r="exterior",roofVisible:o=!1,facadeColor:a="#988e83",signColor:h="#1251cb"}={}){const u=new Ft;u.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(u);const{x:l,z:c}=_2(e,t);u.scale.set(1,1,1);const d=W=>W*l,f=W=>W*c,p=Dx(Xi,d,f),v=Kf.map(W=>({...W,x0:d(W.x0),x1:d(W.x1),z0:f(W.z0),z1:f(W.z1)})),x=E2.map(W=>({...W,x:d(W.x),z:f(W.z)})),g=y2.map(W=>({axis:W.axis,x0:d(W.x0),x1:d(W.x1),z0:f(W.z0),z1:f(W.z1)})),S=b2.map(W=>({...W,x:d(W.x),xMin:d(W.xMin),xMax:d(W.xMax),zTop:f(W.zTop),zBottom:f(W.zBottom)})),b=hu.map(W=>({...W,x:d(W.x),xMin:d(W.xMin),xMax:d(W.xMax),z:f(W.z),zTop:f(W.zTop),zBottom:f(W.zBottom),accessZ:f(W.accessZ)})),y=b[0],z=S2.map(W=>({...W,x0:d(W.x0),x1:d(W.x1),z0:f(W.z0),z1:f(W.z1)})),I=new Ft;I.name="Fachada",u.add(I);const j=new Ft;j.name="Soportes inclinados visibles",u.add(j);const L=new Ft;L.name="Muros envolventes",u.add(L);const w=new Ft;w.name="Losas esquemáticas (no verificadas)",u.add(w);const A=new Ft;A.name="Azotea",u.add(A);const Y=new Ft;Y.name="Acceso y entorno referencial",u.add(Y);const ee=en(h,.48),re=new Wn({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:on}),he=n*s,ae={left:d(-13.02*56/34),right:d(14.48*56/34),back:f(-8.7*38/20),front:f(8.7*38/20)},_e=Math.max(t/2-2.2,ae.front+.2),Ve=Math.min(-t/2+1.16,ae.back-.2),pe=Px({shell:I,envelope:L,structure:j,roof:A,width:e,depth:t,levelHeight:n,levels:s,front:_e,back:Ve,walkBounds:ae,facadeColor:a,signColor:h}),Re=new hn({color:16777215,roughness:.82,map:Rx()}),Ne=en(5268851,.58,.26),Qe=en(15001835,.63),Le=en(15921386,.88),je=en(16317179,.43),ht=en(9727050,.77);en(4685223,.73);const Ie=en(5465979,.34,.62),le=new Ft;le.name="Dos escaleras · comunicación vertical",w.add(le);const ce=new Ft;ce.name="Ascensor didáctico · cabina y puertas",w.add(ce);const Ue=[],ye=Array.from({length:s},()=>[]),Ce=.12,dt=n-.17,Nt=[...S.map(W=>({x0:W.xMin,x1:W.xMax,z0:W.zTop,z1:W.zBottom})),...b.map(W=>({x0:W.xMin,x1:W.xMax,z0:W.zTop,z1:W.zBottom}))];function Z(W,me){const ie=p.atrium,He={x0:ie.x0,x1:ie.x1,z0:ie.z0,z1:ie.z1},E=me?[...Nt,He,...Math.abs(W-n)<.001?p.stairs.map(C=>({x0:C.xMin,x1:C.xMax,z0:C.zTop,z1:C.zBottom})):[]]:[],U=[ae.left,ae.right,...me?E.flatMap(C=>[C.x0,C.x1]):[]].sort((C,B)=>C-B),G=[ae.back,ae.front,...me?E.flatMap(C=>[C.z0,C.z1]):[]].sort((C,B)=>C-B);for(let C=0;C<U.length-1;C++)for(let B=0;B<G.length-1;B++){const se=U[C],$=U[C+1],ue=G[B],m=G[B+1],_=(se+$)/2,T=(ue+m)/2;me&&E.some(D=>_>D.x0&&_<D.x1&&T>D.z0&&T<D.z1)||$-se<.01||m-ue<.01||Rt(w,$-se,.15,m-ue,_,W,(ue+m)/2,Re,!1)}}const Fe=(W,me,ie,He,E,U=dt)=>{He-ie>.04&&Rt(W,Ce,U,He-ie,me,E+U/2,(ie+He)/2,Le,!1)},be=(W,me,ie,He,E,U=dt)=>{He-ie>.04&&Rt(W,He-ie,U,Ce,(ie+He)/2,E+U/2,me,Le,!1)};function Te(W,me="#24527a"){const ie=document.createElement("canvas");ie.width=1024,ie.height=192;const He=ie.getContext("2d");He.fillStyle=me,He.fillRect(0,0,ie.width,ie.height),He.fillStyle="#fff",He.textAlign="center",He.textBaseline="middle",He.font="bold 79px Arial",He.fillText(W,512,96,996);const E=new Pn(ie);return E.colorSpace=cn,new In({map:E,side:on})}function Pe(W,me,ie,He,E=2.7,U="#24527a",G=.06){const C=new Ze(new Sn(E,.36),Te(me,U));C.rotation.x=-Math.PI/2,C.position.set(ie,G,He),W.add(C)}function Oe(W,me,ie,He){const E=.72*l,U=2*E-.04,G=new Ft;G.position.set(me.x-E+.02,He,me.z),W.add(G),Rt(G,U,2.4,.052,U/2,1.22,0,me.kind==="bathroom"?Le:re,!1),Rt(G,.04,2.4,.07,U-.02,1.22,0,Ie,!1),Ue.push({floor:ie,id:me.id,label:me.label,x:me.x,z:me.z,side:"z",pivot:G,rotation:(me.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:E}),be(W,me.z,me.x-E,me.x+E,He+2.44,Math.max(.05,dt-2.44))}function We(W,me,ie,He,E,U){const G=U("#506573",.58,.26);function C(B,se,$,ue){E(W,B,1.05,se,$,He+.6,ue,G,!1),ie.push({x0:$-B/2,x1:$+B/2,z0:ue-se/2,z1:ue+se/2})}for(const B of me){for(const se of[B.xMin-.07,B.xMax+.07])C(.1,B.zBottom-B.zTop,se,(B.zTop+B.zBottom)/2);C(B.xMax-B.xMin+.2,.1,B.x,B.zBottom+.07)}}function tt(W,me,ie,He,E,U,G,C,B){const se=C("#f7f8f4",.34),$=C("#b8d7db",.67),ue=C("#e0e7e8",.81),m=C("#7a8994",.45,.35);function _(T,D,H,N,X,O,ne){G(W,T,D,H,N,E+X,O,ne,!1),He.push({x0:N-T/2,x1:N+T/2,z0:O-H/2,z1:O+H/2})}for(const T of me){const D=(T.x0+T.x1)/2,H=(T.z0+T.z1)/2,N=T.x1-T.x0,X=T.z1-T.z0,O=T.side==="upper"?-1:1,ne=O<0?T.z0:T.z1;G(W,N-.16,.018,X-.16,D,E+.09,H,$,!1),B(W,T.label,D,H,Math.min(N-.3,3.2),"#17677b",E+.113);const ge=ne-O*.83;for(const we of[-N*.24,N*.24]){const De=D+we;_(.48,.39,.66,De,.25,ge,se),_(.48,.44,.22,De,.65,ge+O*.25,se),G(W,.44,.045,.46,De,E+.48,ge-O*.05,se,!1)}_(.1,2.02,Math.min(2,X*.27),D,1.02,ne-O*Math.min(1,X*.135),ue);for(const we of[H-.55,H+.55]){const De=T.x0+.43;_(.64,.1,.78,De,.82,we,se),_(.28,.65,.26,De,.41,we,se),G(W,.045,.19,.045,De-.16,E+.96,we,m,!1)}G(W,.035,.8,1.65,T.x0+.07,E+1.49,H,m,!1)}for(const T of ie){for(const D of[T.xMin-.075,T.xMax+.075])_(.12,U-.17,T.zBottom-T.zTop,D,(U-.17)/2,(T.zTop+T.zBottom)/2,ue);B(W,T.name,T.x,T.zBottom+.85,3.25,"#20684b",E+.101),B(W,"ESCALERA / SALIDA",T.x,T.zTop-.85,3.1,"#20684b",E+.101)}}for(let W=0;W<s;W++){const me=W*n;Z(me,W!==0);const ie=new Ft;ie.name=`Planta ${W+1} · salas, pasillos, dos escaleras y ascensor`,w.add(ie);const He=W===0?p.rooms:v,E=W===0?p.bathrooms:z,U=W===0?p.stairs:S,G=W===0?p.elevators:b;for(const C of W===0?p.walls:g)C.axis==="z"?be(ie,C.z0,C.x0,C.x1,me):Fe(ie,C.x0,C.z0,C.z1,me),ye[W].push({x0:Math.min(C.x0,C.x1)-.11,x1:Math.max(C.x0,C.x1)+.11,z0:Math.min(C.z0,C.z1)-.11,z1:Math.max(C.z0,C.z1)+.11});for(const C of G)ye[W].push({x0:C.xMin-.12,x1:C.xMin+.12,z0:C.zTop-.12,z1:C.zBottom+.12},{x0:C.xMax-.12,x1:C.xMax+.12,z0:C.zTop-.12,z1:C.zBottom+.12},{x0:C.xMin-.12,x1:C.xMax+.12,z0:C.zTop-.12,z1:C.zTop+.12},{x0:C.xMin-.12,x1:C.xMax+.12,z0:C.zBottom-.12,z1:C.zBottom+.12});for(const C of W===0?p.doors:x)Oe(ie,C,W,me);W!==0&&tt(ie,E,U,ye[W],me,n,Rt,en,Pe);for(const C of He){const B=(C.x0+C.x1)/2,se=(C.z0+C.z1)/2;if(W!==0&&Pe(ie,`${W+1} · ${C.label}`,B,se,Math.min(2.8,C.x1-C.x0-.2),"#2e5680",me+.09),C.pcs){const $=B+(C.side==="lower"?-1.7*l:0),ue=C.z0+.75;Rt(ie,Math.min(1.6,C.x1-C.x0-.22),.8,.07,$,me+1.69,C.z0+.18,je,!1),Rt(ie,1.05,.08,.56,$,me+.78,ue,ht);for(const m of[-.44,.44])Rt(ie,.07,.74,.45,$+m,me+.39,ue,ht,!1);ye[W].push({x0:$-.525,x1:$+.525,z0:ue-.28,z1:ue+.28})}}W!==0&&Pe(ie,"GALERÍA · PISO "+(W+1),0,f(5.55),4.1,"#246a61",me+.092),W===1&&We(ie,p.stairs,ye[W],me,Rt,en);for(const C of G){Pe(ie,C.id.toUpperCase(),C.x,C.accessZ+.2,1.85,"#126f7a",me+.075);const B=new Ze(new Sn(1.65,.4),Te(C.id.toUpperCase()+" · "+(W+1),"#125b71"));B.position.set(C.x,me+2.9,C.zBottom+.08),ie.add(B)}}A2({parent:w,levelHeight:n,levels:s,X:d,Z:f,floorWallBoxes:ye,put:Rt,mat:en});for(const[W,me,ie]of[...p.stairs.map(He=>[He,0,Math.min(1,s-1)]),...S.map(He=>[He,1,s-1])]){const E=(W.zBottom-W.zTop)/21;for(let U=me;U<ie;U++)for(let G=0;G<21;G++){const C=(G+1)*n/21,B=W.zBottom-(G+.5)*E;if(Rt(le,W.xMax-W.xMin-.16,.13,E+.02,W.x,U*n+C-.06,B,Qe,!1),G%4===0)for(const se of[W.xMin+.1,W.xMax-.1])Li(le,[se,U*n+C+.06,B],[se,U*n+C+1.03,B],.019,Ne)}for(let U=me;U<ie;U++)for(const G of[W.xMin+.1,W.xMax-.1])Li(le,[G,U*n+1.11,W.zBottom],[G,(U+1)*n+1.11,W.zTop],.03,Ne)}for(const[W,me,ie]of[...p.elevators.map(He=>[He,0,1]),...b.map(He=>[He,1,s])]){if(ie<=me)continue;const He=(ie-me)*n,E=(me+ie)*n/2;for(const U of[W.xMin,W.xMax])Rt(ce,.11,He,W.zBottom-W.zTop,U,E,(W.zBottom+W.zTop)/2,Ie,!1);Rt(ce,W.xMax-W.xMin,He,.11,W.x,E,W.zTop,Ie,!1);for(let U=me;U<ie;U++){const G=U*n;for(const C of[W.x-.5,W.x+.5])Rt(ce,.96,2.48,.07,C,G+1.28,W.zBottom,re,!1);Rt(ce,W.xMax-W.xMin,.12,.08,W.x,G+2.57,W.zBottom,Ie,!1),Rt(ce,.14,.38,.1,W.xMax+.12,G+1.35,W.zBottom+.22,ee,!1)}}function wt(W,me,ie){const He=Ue.find(E=>E.floor===W&&E.id===me);return He?(He.open=!!ie,He.pivot.rotation.y=He.open?He.rotation:0,!0):!1}const Dt=S,V=y,R={left:d(-8.7*56/34),right:d(8.45*56/34),back:f(-3.15*38/20),front:f(2.3*38/20)},fe=U2(Y,{width:e,depth:t*1.14,signColor:h,entrance:pe.entranceLayout,buildingObstacles:pe.obstacles,rear:pe.rear});for(const W of[I,L])W.traverse(me=>{if(me.isMesh&&me.material){if(me.position.y>he+.45)return;me.userData.originalMaterial=me.material;const ie=me.material.clone();ie.transparent=!0,ie.opacity=.2,ie.depthWrite=!1,me.userData.ghostMaterial=ie}});return Fh({shell:I,envelope:L,roof:A,interior:w,mode:r,roofVisible:o}),{root:u,roof:A,shell:I,envelope:L,interior:w,structure:j,environment:Y,campus:fe,footprint:{left:ae.left,right:pe.rightBoundary,back:Ve,front:_e},classroomDoors:Ue,setClassroomDoorOpen:wt,classroomBounds:R,scaleX:l,scaleZ:c,width:e,depth:t,setDoorOpen:pe.setDoorOpen,entry:pe.entry,stairs:Dt[1],staircases:Dt,elevator:V,elevators:b,rooms:v,bathrooms:z,ground:p,roomsByFloor:W=>W===0?p.rooms:v,stairsByFloor:W=>W===0?p.stairs:W===1?[...p.stairs,...S]:S,elevatorsByFloor:W=>W===0?p.elevators:b,firstFloorWalls:ye[0],floorWallBoxes:ye,firstFloorIsEV52:!0,walkBounds:{left:ae.left,right:ae.right,back:ae.back,front:ae.front},setMode(W,me){Fh({shell:I,envelope:L,roof:A,interior:w,mode:W,roofVisible:me})}}}export{_2 as $,il as A,Ai as B,It as C,Cp as D,$d as E,Qc as F,Ft as G,wp as H,mi as I,Us as J,ni as K,Ic as L,Wn as M,bi as N,Yi as O,ii as P,oo as Q,Pp as R,bf as S,Qr as T,Pn as U,J as V,g2 as W,In as X,Mn as Y,ln as Z,kn as _,Pc as a,Ix as a0,w2 as a1,fn as a2,ro as a3,xl as a4,cs as a5,nu as a6,x2 as a7,kx as a8,Ux as a9,Rf as aa,qd as ab,wf as ac,Xi as ad,Kf as ae,gu as af,Ox as ag,ad as ah,ld as ai,od as aj,Uh as ak,Lx as al,Cx as am,Ax as an,bx as ao,Fx as ap,cu as aq,Up as ar,cd as as,ud as at,_r as au,Dp as av,no as aw,pi as ax,cn as b,ls as c,on as d,dr as e,v2 as f,wc as g,Tc as h,Ke as i,zx as j,Nx as k,Xf as l,Gx as m,hn as n,Ze as o,Lp as p,Bx as q,Vx as r,Qt as s,Nn as t,Cf as u,eu as v,Sn as w,Ip as x,Hx as y,mr as z};
