/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ld={ROTATE:0,DOLLY:1,PAN:2},cd={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Dh=0,ic=1,Ih=2,vc=1,_c=2,ci=3,pi=0,gn=1,kt=2,dn=0,is=1,Ho=2,sc=3,rc=4,Mc=5,Hn=100,Lh=101,Uh=102,zh=103,Nh=104,Ns=200,Fh=201,Oh=202,Bh=203,Wo=204,Xo=205,qo=206,kh=207,jo=208,Vh=209,Gh=210,Hh=211,Wh=212,Xh=213,qh=214,Yo=0,Zo=1,Jo=2,rs=3,$o=4,Ko=5,Qo=6,ea=7,Ga=0,jh=1,Yh=2,Ai=0,Sc=1,yc=2,Ec=3,Ha=4,bc=5,Tc=6,wc=7,Ac=300,os=301,as=302,Ar=303,ta=304,Fr=306,Tn=1e3,ki=1001,na=1002,Sn=1003,Zh=1004,xr=1005,Bn=1006,Bo=1007,Ti=1008,qn=1009,Rc=1010,Cc=1011,Ws=1012,Wa=1013,Vi=1014,Wn=1015,kn=1016,Xa=1017,qa=1018,ls=1020,Pc=35902,Dc=35899,Ic=1021,Lc=1022,Pn=1023,Xs=1026,cs=1027,ja=1028,Ya=1029,Uc=1030,Za=1031,Ja=1033,Mr=33776,Sr=33777,yr=33778,Er=33779,ia=35840,sa=35841,ra=35842,oa=35843,aa=36196,la=37492,ca=37496,ua=37808,ha=37809,fa=37810,da=37811,pa=37812,ma=37813,ga=37814,xa=37815,va=37816,_a=37817,Ma=37818,Sa=37819,ya=37820,Ea=37821,ba=36492,Ta=36494,wa=36495,Aa=36283,Ra=36284,Ca=36285,Pa=36286,Jh=3200,$h=3201,Or=0,Kh=1,bi="",Xt="srgb",Gi="srgb-linear",Rr="linear",Wt="srgb",Qi=7680,oc=519,Qh=512,ef=513,tf=514,zc=515,nf=516,sf=517,rf=518,of=519,Da=35044,af=35048,ac="300 es",ii=2e3,Cr=2001;class Hi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let pu=1234567;const Bs=Math.PI/180,Pr=180/Math.PI;function di(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function Ut(i,e,t){return Math.max(e,Math.min(t,i))}function Nc(i,e){return(i%e+e)%e}function ud(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function hd(i,e,t){return i!==e?(t-i)/(e-i):0}function br(i,e,t){return(1-t)*i+t*e}function fd(i,e,t,n){return br(i,e,1-Math.exp(-t*n))}function dd(i,e=1){return e-Math.abs(Nc(i,e*2)-e)}function pd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function md(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function gd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function xd(i,e){return i+Math.random()*(e-i)}function vd(i){return i*(.5-Math.random())}function _d(i){i!==void 0&&(pu=i);let e=pu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Md(i){return i*Bs}function Sd(i){return i*Pr}function yd(i){return(i&i-1)===0&&i!==0}function Ed(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function bd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Td(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),h=o(t/2),u=r((e+n)/2),l=o((e+n)/2),c=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*l,h*c,h*d,a*u);break;case"YZY":i.set(h*d,a*l,h*c,a*u);break;case"ZXZ":i.set(h*c,h*d,a*l,a*u);break;case"XZX":i.set(a*l,h*p,h*f,a*u);break;case"YXY":i.set(h*f,a*l,h*p,a*u);break;case"ZYZ":i.set(h*p,h*f,a*l,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ti(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const qs={DEG2RAD:Bs,RAD2DEG:Pr,generateUUID:di,clamp:Ut,euclideanModulo:Nc,mapLinear:ud,inverseLerp:hd,lerp:br,damp:fd,pingpong:dd,smoothstep:pd,smootherstep:md,randInt:gd,randFloat:xd,randFloatSpread:vd,seededRandom:_d,degToRad:Md,radToDeg:Sd,isPowerOfTwo:yd,ceilPowerOfTwo:Ed,floorPowerOfTwo:bd,setQuaternionFromProperEuler:Td,normalize:qt,denormalize:ti};class Xe{constructor(e=0,t=0){Xe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ks{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let h=n[s+0],u=n[s+1],l=n[s+2],c=n[s+3];const d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(a===0){e[t+0]=h,e[t+1]=u,e[t+2]=l,e[t+3]=c;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=v;return}if(c!==v||h!==d||u!==f||l!==p){let x=1-a;const g=h*d+u*f+l*p+c*v,S=g>=0?1:-1,b=1-g*g;if(b>Number.EPSILON){const z=Math.sqrt(b),I=Math.atan2(z,g*S);x=Math.sin(x*I)/z,a=Math.sin(a*I)/z}const y=a*S;if(h=h*x+d*y,u=u*x+f*y,l=l*x+p*y,c=c*x+v*y,x===1-a){const z=1/Math.sqrt(h*h+u*u+l*l+c*c);h*=z,u*=z,l*=z,c*=z}}e[t]=h,e[t+1]=u,e[t+2]=l,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],h=n[s+1],u=n[s+2],l=n[s+3],c=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+l*c+h*f-u*d,e[t+1]=h*p+l*d+u*c-a*f,e[t+2]=u*p+l*f+a*d-h*c,e[t+3]=l*p-a*c-h*d-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,h=Math.sin,u=a(n/2),l=a(s/2),c=a(r/2),d=h(n/2),f=h(s/2),p=h(r/2);switch(o){case"XYZ":this._x=d*l*c+u*f*p,this._y=u*f*c-d*l*p,this._z=u*l*p+d*f*c,this._w=u*l*c-d*f*p;break;case"YXZ":this._x=d*l*c+u*f*p,this._y=u*f*c-d*l*p,this._z=u*l*p-d*f*c,this._w=u*l*c+d*f*p;break;case"ZXY":this._x=d*l*c-u*f*p,this._y=u*f*c+d*l*p,this._z=u*l*p+d*f*c,this._w=u*l*c-d*f*p;break;case"ZYX":this._x=d*l*c-u*f*p,this._y=u*f*c+d*l*p,this._z=u*l*p-d*f*c,this._w=u*l*c+d*f*p;break;case"YZX":this._x=d*l*c+u*f*p,this._y=u*f*c+d*l*p,this._z=u*l*p-d*f*c,this._w=u*l*c-d*f*p;break;case"XZY":this._x=d*l*c-u*f*p,this._y=u*f*c-d*l*p,this._z=u*l*p+d*f*c,this._w=u*l*c+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],h=t[9],u=t[2],l=t[6],c=t[10],d=n+a+c;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(l-h)*f,this._y=(r-u)*f,this._z=(o-s)*f}else if(n>a&&n>c){const f=2*Math.sqrt(1+n-a-c);this._w=(l-h)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+u)/f}else if(a>c){const f=2*Math.sqrt(1+a-n-c);this._w=(r-u)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(h+l)/f}else{const f=2*Math.sqrt(1+c-n-a);this._w=(o-s)/f,this._x=(r+u)/f,this._y=(h+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,h=t._y,u=t._z,l=t._w;return this._x=n*l+o*a+s*u-r*h,this._y=s*l+o*h+r*a-n*u,this._z=r*l+o*u+n*h-s*a,this._w=o*l-n*a-s*h-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const h=1-a*a;if(h<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const u=Math.sqrt(h),l=Math.atan2(u,a),c=Math.sin((1-t)*l)/u,d=Math.sin(t*l)/u;return this._w=o*c+this._w*d,this._x=n*c+this._x*d,this._y=s*c+this._y*d,this._z=r*c+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${constructor(e=0,t=0,n=0){$.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,h=e.w,u=2*(o*s-a*n),l=2*(a*t-r*s),c=2*(r*n-o*t);return this.x=t+h*u+o*c-a*l,this.y=n+h*l+a*u-r*c,this.z=s+h*c+r*l-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,h=t.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pl.copy(this).projectOnVector(e),this.sub(pl)}reflect(e){return this.sub(pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pl=new $,mu=new Ks;class It{constructor(e,t,n,s,r,o,a,h,u){It.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,u)}set(e,t,n,s,r,o,a,h,u){const l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=h,l[6]=n,l[7]=o,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],h=n[6],u=n[1],l=n[4],c=n[7],d=n[2],f=n[5],p=n[8],v=s[0],x=s[3],g=s[6],S=s[1],b=s[4],y=s[7],z=s[2],I=s[5],q=s[8];return r[0]=o*v+a*S+h*z,r[3]=o*x+a*b+h*I,r[6]=o*g+a*y+h*q,r[1]=u*v+l*S+c*z,r[4]=u*x+l*b+c*I,r[7]=u*g+l*y+c*q,r[2]=d*v+f*S+p*z,r[5]=d*x+f*b+p*I,r[8]=d*g+f*y+p*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],l=e[8];return t*o*l-t*a*u-n*r*l+n*a*h+s*r*u-s*o*h}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],l=e[8],c=l*o-a*u,d=a*h-l*r,f=u*r-o*h,p=t*c+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=c*v,e[1]=(s*u-l*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(l*t-s*h)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*h-u*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*o+u*a)+o+e,-s*u,s*h,-s*(-u*o+h*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ml.makeScale(e,t)),this}rotate(e){return this.premultiply(ml.makeRotation(-e)),this}translate(e,t){return this.premultiply(ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ml=new It;function lf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cf(){const i=Ia("canvas");return i.style.display="block",i}const gu={};function Dr(i){i in gu||(gu[i]=!0,console.warn(i))}function wd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const xu=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vu=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ad(){const i={enabled:!0,workingColorSpace:Gi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Wt&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Wt&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Dr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Dr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gi]:{primaries:e,whitePoint:n,transfer:Rr,toXYZ:xu,fromXYZ:vu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:Wt,toXYZ:xu,fromXYZ:vu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}const Bt=Ad();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let gs;class uf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gs===void 0&&(gs=Ia("canvas")),gs.width=e.width,gs.height=e.height;const s=gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ia("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ri(t[n]/255)*255):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Rd=0;class $a{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gl(s[o].image)):r.push(gl(s[o]))}else r=gl(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function gl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Cd=0;const xl=new $;class xn extends Hi{constructor(e=xn.DEFAULT_IMAGE,t=xn.DEFAULT_MAPPING,n=ki,s=ki,r=Bn,o=Ti,a=Pn,h=qn,u=xn.DEFAULT_ANISOTROPY,l=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=di(),this.name="",this.source=new $a(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xl).x}get height(){return this.source.getSize(xl).y}get depth(){return this.source.getSize(xl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ac)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tn:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tn:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Ac;xn.DEFAULT_ANISOTROPY=1;class Yt{constructor(e=0,t=0,n=0,s=1){Yt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const h=e.elements,u=h[0],l=h[4],c=h[8],d=h[1],f=h[5],p=h[9],v=h[2],x=h[6],g=h[10];if(Math.abs(l-d)<.01&&Math.abs(c-v)<.01&&Math.abs(p-x)<.01){if(Math.abs(l+d)<.1&&Math.abs(c+v)<.1&&Math.abs(p+x)<.1&&Math.abs(u+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(u+1)/2,y=(f+1)/2,z=(g+1)/2,I=(l+d)/4,q=(c+v)/4,F=(p+x)/4;return b>y&&b>z?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=I/n,r=q/n):y>z?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=I/s,r=F/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=q/r,s=F/r),this.set(n,s,r,t),this}let S=Math.sqrt((x-p)*(x-p)+(c-v)*(c-v)+(d-l)*(d-l));return Math.abs(S)<.001&&(S=1),this.x=(x-p)/S,this.y=(c-v)/S,this.z=(d-l)/S,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this.w=Ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this.w=Ut(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hf extends Hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new xn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new $a(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends hf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Fc extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ff extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ri{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jr.copy(n.boundingBox)),Jr.applyMatrix4(e.matrixWorld),this.union(Jr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),$r.subVectors(this.max,or),xs.subVectors(e.a,or),vs.subVectors(e.b,or),_s.subVectors(e.c,or),Di.subVectors(vs,xs),Ii.subVectors(_s,vs),qi.subVectors(xs,_s);let t=[0,-Di.z,Di.y,0,-Ii.z,Ii.y,0,-qi.z,qi.y,Di.z,0,-Di.x,Ii.z,0,-Ii.x,qi.z,0,-qi.x,-Di.y,Di.x,0,-Ii.y,Ii.x,0,-qi.y,qi.x,0];return!vl(t,xs,vs,_s,$r)||(t=[1,0,0,0,1,0,0,0,1],!vl(t,xs,vs,_s,$r))?!1:(Kr.crossVectors(Di,Ii),t=[Kr.x,Kr.y,Kr.z],vl(t,xs,vs,_s,$r))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const gi=[new $,new $,new $,new $,new $,new $,new $,new $],Jn=new $,Jr=new ri,xs=new $,vs=new $,_s=new $,Di=new $,Ii=new $,qi=new $,or=new $,$r=new $,Kr=new $,ji=new $;function vl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ji.fromArray(i,r);const a=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),h=e.dot(ji),u=t.dot(ji),l=n.dot(ji);if(Math.max(-Math.max(h,u,l),Math.min(h,u,l))>a)return!1}return!0}const Pd=new ri,ar=new $,_l=new $;class Wi{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Pd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);const t=ar.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ar,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(_l)),this.expandByPoint(ar.copy(e.center).sub(_l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const xi=new $,Ml=new $,Qr=new $,Li=new $,Sl=new $,eo=new $,yl=new $;class Br{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ml.copy(e).add(t).multiplyScalar(.5),Qr.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(Ml);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Qr),a=Li.dot(this.direction),h=-Li.dot(Qr),u=Li.lengthSq(),l=Math.abs(1-o*o);let c,d,f,p;if(l>0)if(c=o*h-a,d=o*a-h,p=r*l,c>=0)if(d>=-p)if(d<=p){const v=1/l;c*=v,d*=v,f=c*(c+o*d+2*a)+d*(o*c+d+2*h)+u}else d=r,c=Math.max(0,-(o*d+a)),f=-c*c+d*(d+2*h)+u;else d=-r,c=Math.max(0,-(o*d+a)),f=-c*c+d*(d+2*h)+u;else d<=-p?(c=Math.max(0,-(-o*r+a)),d=c>0?-r:Math.min(Math.max(-r,-h),r),f=-c*c+d*(d+2*h)+u):d<=p?(c=0,d=Math.min(Math.max(-r,-h),r),f=d*(d+2*h)+u):(c=Math.max(0,-(o*r+a)),d=c>0?r:Math.min(Math.max(-r,-h),r),f=-c*c+d*(d+2*h)+u);else d=o>0?-r:r,c=Math.max(0,-(o*d+a)),f=-c*c+d*(d+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(Ml).addScaledVector(Qr,d),f}intersectSphere(e,t){xi.subVectors(e.center,this.origin);const n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,h;const u=1/this.direction.x,l=1/this.direction.y,c=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),l>=0?(r=(e.min.y-d.y)*l,o=(e.max.y-d.y)*l):(r=(e.max.y-d.y)*l,o=(e.min.y-d.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),c>=0?(a=(e.min.z-d.z)*c,h=(e.max.z-d.z)*c):(a=(e.max.z-d.z)*c,h=(e.min.z-d.z)*c),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,s,r){Sl.subVectors(t,e),eo.subVectors(n,e),yl.crossVectors(Sl,eo);let o=this.direction.dot(yl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,e);const h=a*this.direction.dot(eo.crossVectors(Li,eo));if(h<0)return null;const u=a*this.direction.dot(Sl.cross(Li));if(u<0||h+u>o)return null;const l=-a*Li.dot(yl);return l<0?null:this.at(l/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ft{constructor(e,t,n,s,r,o,a,h,u,l,c,d,f,p,v,x){Ft.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,u,l,c,d,f,p,v,x)}set(e,t,n,s,r,o,a,h,u,l,c,d,f,p,v,x){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=h,g[2]=u,g[6]=l,g[10]=c,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ft().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ms.setFromMatrixColumn(e,0).length(),r=1/Ms.setFromMatrixColumn(e,1).length(),o=1/Ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),u=Math.sin(s),l=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){const d=o*l,f=o*c,p=a*l,v=a*c;t[0]=h*l,t[4]=-h*c,t[8]=u,t[1]=f+p*u,t[5]=d-v*u,t[9]=-a*h,t[2]=v-d*u,t[6]=p+f*u,t[10]=o*h}else if(e.order==="YXZ"){const d=h*l,f=h*c,p=u*l,v=u*c;t[0]=d+v*a,t[4]=p*a-f,t[8]=o*u,t[1]=o*c,t[5]=o*l,t[9]=-a,t[2]=f*a-p,t[6]=v+d*a,t[10]=o*h}else if(e.order==="ZXY"){const d=h*l,f=h*c,p=u*l,v=u*c;t[0]=d-v*a,t[4]=-o*c,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*l,t[9]=v-d*a,t[2]=-o*u,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){const d=o*l,f=o*c,p=a*l,v=a*c;t[0]=h*l,t[4]=p*u-f,t[8]=d*u+v,t[1]=h*c,t[5]=v*u+d,t[9]=f*u-p,t[2]=-u,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){const d=o*h,f=o*u,p=a*h,v=a*u;t[0]=h*l,t[4]=v-d*c,t[8]=p*c+f,t[1]=c,t[5]=o*l,t[9]=-a*l,t[2]=-u*l,t[6]=f*c+p,t[10]=d-v*c}else if(e.order==="XZY"){const d=o*h,f=o*u,p=a*h,v=a*u;t[0]=h*l,t[4]=-c,t[8]=u*l,t[1]=d*c+v,t[5]=o*l,t[9]=f*c-p,t[2]=p*c-f,t[6]=a*l,t[10]=v*c+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dd,e,Id)}lookAt(e,t,n){const s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Ui.crossVectors(n,Un),Ui.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Ui.crossVectors(n,Un)),Ui.normalize(),to.crossVectors(Un,Ui),s[0]=Ui.x,s[4]=to.x,s[8]=Un.x,s[1]=Ui.y,s[5]=to.y,s[9]=Un.y,s[2]=Ui.z,s[6]=to.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],h=n[8],u=n[12],l=n[1],c=n[5],d=n[9],f=n[13],p=n[2],v=n[6],x=n[10],g=n[14],S=n[3],b=n[7],y=n[11],z=n[15],I=s[0],q=s[4],F=s[8],A=s[12],R=s[1],Y=s[5],ee=s[9],re=s[13],fe=s[2],oe=s[6],ve=s[10],Fe=s[14],pe=s[3],we=s[7],Le=s[11],je=s[15];return r[0]=o*I+a*R+h*fe+u*pe,r[4]=o*q+a*Y+h*oe+u*we,r[8]=o*F+a*ee+h*ve+u*Le,r[12]=o*A+a*re+h*Fe+u*je,r[1]=l*I+c*R+d*fe+f*pe,r[5]=l*q+c*Y+d*oe+f*we,r[9]=l*F+c*ee+d*ve+f*Le,r[13]=l*A+c*re+d*Fe+f*je,r[2]=p*I+v*R+x*fe+g*pe,r[6]=p*q+v*Y+x*oe+g*we,r[10]=p*F+v*ee+x*ve+g*Le,r[14]=p*A+v*re+x*Fe+g*je,r[3]=S*I+b*R+y*fe+z*pe,r[7]=S*q+b*Y+y*oe+z*we,r[11]=S*F+b*ee+y*ve+z*Le,r[15]=S*A+b*re+y*Fe+z*je,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],h=e[9],u=e[13],l=e[2],c=e[6],d=e[10],f=e[14],p=e[3],v=e[7],x=e[11],g=e[15];return p*(+r*h*c-s*u*c-r*a*d+n*u*d+s*a*f-n*h*f)+v*(+t*h*f-t*u*d+r*o*d-s*o*f+s*u*l-r*h*l)+x*(+t*u*c-t*a*f-r*o*c+n*o*f+r*a*l-n*u*l)+g*(-s*a*l-t*h*c+t*a*d+s*o*c-n*o*d+n*h*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],l=e[8],c=e[9],d=e[10],f=e[11],p=e[12],v=e[13],x=e[14],g=e[15],S=c*x*u-v*d*u+v*h*f-a*x*f-c*h*g+a*d*g,b=p*d*u-l*x*u-p*h*f+o*x*f+l*h*g-o*d*g,y=l*v*u-p*c*u+p*a*f-o*v*f-l*a*g+o*c*g,z=p*c*h-l*v*h-p*a*d+o*v*d+l*a*x-o*c*x,I=t*S+n*b+s*y+r*z;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/I;return e[0]=S*q,e[1]=(v*d*r-c*x*r-v*s*f+n*x*f+c*s*g-n*d*g)*q,e[2]=(a*x*r-v*h*r+v*s*u-n*x*u-a*s*g+n*h*g)*q,e[3]=(c*h*r-a*d*r-c*s*u+n*d*u+a*s*f-n*h*f)*q,e[4]=b*q,e[5]=(l*x*r-p*d*r+p*s*f-t*x*f-l*s*g+t*d*g)*q,e[6]=(p*h*r-o*x*r-p*s*u+t*x*u+o*s*g-t*h*g)*q,e[7]=(o*d*r-l*h*r+l*s*u-t*d*u-o*s*f+t*h*f)*q,e[8]=y*q,e[9]=(p*c*r-l*v*r-p*n*f+t*v*f+l*n*g-t*c*g)*q,e[10]=(o*v*r-p*a*r+p*n*u-t*v*u-o*n*g+t*a*g)*q,e[11]=(l*a*r-o*c*r-l*n*u+t*c*u+o*n*f-t*a*f)*q,e[12]=z*q,e[13]=(l*v*s-p*c*s+p*n*d-t*v*d-l*n*x+t*c*x)*q,e[14]=(p*a*s-o*v*s-p*n*h+t*v*h+o*n*x-t*a*x)*q,e[15]=(o*c*s-l*a*s+l*n*h-t*c*h-o*n*d+t*a*d)*q,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,h=e.z,u=r*o,l=r*a;return this.set(u*o+n,u*a-s*h,u*h+s*a,0,u*a+s*h,l*a+n,l*h-s*o,0,u*h-s*a,l*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,h=t._w,u=r+r,l=o+o,c=a+a,d=r*u,f=r*l,p=r*c,v=o*l,x=o*c,g=a*c,S=h*u,b=h*l,y=h*c,z=n.x,I=n.y,q=n.z;return s[0]=(1-(v+g))*z,s[1]=(f+y)*z,s[2]=(p-b)*z,s[3]=0,s[4]=(f-y)*I,s[5]=(1-(d+g))*I,s[6]=(x+S)*I,s[7]=0,s[8]=(p+b)*q,s[9]=(x-S)*q,s[10]=(1-(d+v))*q,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ms.set(s[0],s[1],s[2]).length();const o=Ms.set(s[4],s[5],s[6]).length(),a=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],$n.copy(this);const u=1/r,l=1/o,c=1/a;return $n.elements[0]*=u,$n.elements[1]*=u,$n.elements[2]*=u,$n.elements[4]*=l,$n.elements[5]*=l,$n.elements[6]*=l,$n.elements[8]*=c,$n.elements[9]*=c,$n.elements[10]*=c,t.setFromRotationMatrix($n),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ii,h=!1){const u=this.elements,l=2*r/(t-e),c=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let p,v;if(h)p=r/(o-r),v=o*r/(o-r);else if(a===ii)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Cr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=c,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ii,h=!1){const u=this.elements,l=2/(t-e),c=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let p,v;if(h)p=1/(o-r),v=o/(o-r);else if(a===ii)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Cr)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=c,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=p,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ms=new $,$n=new Ft,Dd=new $(0,0,0),Id=new $(1,1,1),Ui=new $,to=new $,Un=new $,_u=new Ft,Mu=new Ks;class jn{constructor(e=0,t=0,n=0,s=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],h=s[1],u=s[5],l=s[9],c=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,f),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _u.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_u,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";class Ka{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ld=0;const Su=new $,Ss=new Ks,vi=new Ft,no=new $,lr=new $,Ud=new $,zd=new Ks,yu=new $(1,0,0),Eu=new $(0,1,0),bu=new $(0,0,1),Tu={type:"added"},Nd={type:"removed"},ys={type:"childadded",child:null},El={type:"childremoved",child:null};class Zt extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zt.DEFAULT_UP.clone();const e=new $,t=new jn,n=new Ks,s=new $(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ft},normalMatrix:{value:new It}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=Zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(yu,e)}rotateY(e){return this.rotateOnAxis(Eu,e)}rotateZ(e){return this.rotateOnAxis(bu,e)}translateOnAxis(e,t){return Su.copy(e).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yu,e)}translateY(e){return this.translateOnAxis(Eu,e)}translateZ(e){return this.translateOnAxis(bu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?no.copy(e):no.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(lr,no,this.up):vi.lookAt(no,lr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(vi),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tu),ys.child=e,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nd),El.child=e,this.dispatchEvent(El),El.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tu),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,e,Ud),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,zd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const h=a.shapes;if(Array.isArray(h))for(let u=0,l=h.length;u<l;u++){const c=h[u];r(e.shapes,c)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let h=0,u=this.material.length;h<u;h++)a.push(r(e.materials,this.material[h]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const h=this.animations[a];s.animations.push(r(e.animations,h))}}if(t){const a=o(e.geometries),h=o(e.materials),u=o(e.textures),l=o(e.images),c=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),l.length>0&&(n.images=l),c.length>0&&(n.shapes=c),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const h=[];for(const u in a){const l=a[u];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Zt.DEFAULT_UP=new $(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kn=new $,_i=new $,bl=new $,Mi=new $,Es=new $,bs=new $,wu=new $,Tl=new $,wl=new $,Al=new $,Rl=new Yt,Cl=new Yt,Pl=new Yt;class Cn{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),_i.subVectors(n,t),bl.subVectors(e,t);const o=Kn.dot(Kn),a=Kn.dot(_i),h=Kn.dot(bl),u=_i.dot(_i),l=_i.dot(bl),c=o*u-a*a;if(c===0)return r.set(0,0,0),null;const d=1/c,f=(u*h-a*l)*d,p=(o*l-a*h)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,s,r,o,a,h){return this.getBarycoord(e,t,n,s,Mi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Mi.x),h.addScaledVector(o,Mi.y),h.addScaledVector(a,Mi.z),h)}static getInterpolatedAttribute(e,t,n,s,r,o){return Rl.setScalar(0),Cl.setScalar(0),Pl.setScalar(0),Rl.fromBufferAttribute(e,t),Cl.fromBufferAttribute(e,n),Pl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Rl,r.x),o.addScaledVector(Cl,r.y),o.addScaledVector(Pl,r.z),o}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),_i.subVectors(e,t),Kn.cross(_i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Kn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Cn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Es.subVectors(s,n),bs.subVectors(r,n),Tl.subVectors(e,n);const h=Es.dot(Tl),u=bs.dot(Tl);if(h<=0&&u<=0)return t.copy(n);wl.subVectors(e,s);const l=Es.dot(wl),c=bs.dot(wl);if(l>=0&&c<=l)return t.copy(s);const d=h*c-l*u;if(d<=0&&h>=0&&l<=0)return o=h/(h-l),t.copy(n).addScaledVector(Es,o);Al.subVectors(e,r);const f=Es.dot(Al),p=bs.dot(Al);if(p>=0&&f<=p)return t.copy(r);const v=f*u-h*p;if(v<=0&&u>=0&&p<=0)return a=u/(u-p),t.copy(n).addScaledVector(bs,a);const x=l*p-f*c;if(x<=0&&c-l>=0&&f-p>=0)return wu.subVectors(r,s),a=(c-l)/(c-l+(f-p)),t.copy(s).addScaledVector(wu,a);const g=1/(x+v+d);return o=v*g,a=d*g,t.copy(n).addScaledVector(Es,o).addScaledVector(bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},io={h:0,s:0,l:0};function Dl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class St{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Bt.workingColorSpace){if(e=Nc(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Dl(o,r,e+1/3),this.g=Dl(o,r,e),this.b=Dl(o,r,e-1/3)}return Bt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){const n=df[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return Bt.workingToColorSpace(Mn.copy(this),e),Math.round(Ut(Mn.r*255,0,255))*65536+Math.round(Ut(Mn.g*255,0,255))*256+Math.round(Ut(Mn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bt.workingColorSpace){Bt.workingToColorSpace(Mn.copy(this),t);const n=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let h,u;const l=(a+o)/2;if(a===o)h=0,u=0;else{const c=o-a;switch(u=l<=.5?c/(o+a):c/(2-o-a),o){case n:h=(s-r)/c+(s<r?6:0);break;case s:h=(r-n)/c+2;break;case r:h=(n-s)/c+4;break}h/=6}return e.h=h,e.s=u,e.l=l,e}getRGB(e,t=Bt.workingColorSpace){return Bt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Xt){Bt.workingToColorSpace(Mn.copy(this),e);const t=Mn.r,n=Mn.g,s=Mn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(io);const n=br(zi.h,io.h,t),s=br(zi.s,io.s,t),r=br(zi.l,io.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mn=new St;St.NAMES=df;let Fd=0;class oi extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=di(),this.name="",this.type="Material",this.blending=is,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wo,this.blendDst=Xo,this.blendEquation=Hn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wo&&(n.blendSrc=this.blendSrc),this.blendDst!==Xo&&(n.blendDst=this.blendDst),this.blendEquation!==Hn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const h=r[a];delete h.metadata,o.push(h)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class pn extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const sn=new $,so=new Xe;let Od=0;class vn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Od++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Da,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=qt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array),r=qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Da&&(e.usage=this.usage),e}}class Oc extends vn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Bc extends vn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Rt extends vn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Bd=0;const Vn=new Ft,Il=new Zt,Ts=new $,zn=new ri,cr=new ri,hn=new $;class Nt extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lf(e)?Bc:Oc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new It().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return Il.lookAt(e),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];cr.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(zn.min,cr.min),zn.expandByPoint(hn),hn.addVectors(zn.max,cr.max),zn.expandByPoint(hn)):(zn.expandByPoint(cr.min),zn.expandByPoint(cr.max))}zn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(hn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],h=this.morphTargetsRelative;for(let u=0,l=a.count;u<l;u++)hn.fromBufferAttribute(a,u),h&&(Ts.fromBufferAttribute(e,u),hn.add(Ts)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],h=[];for(let F=0;F<n.count;F++)a[F]=new $,h[F]=new $;const u=new $,l=new $,c=new $,d=new Xe,f=new Xe,p=new Xe,v=new $,x=new $;function g(F,A,R){u.fromBufferAttribute(n,F),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,R),d.fromBufferAttribute(r,F),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,R),l.sub(u),c.sub(u),f.sub(d),p.sub(d);const Y=1/(f.x*p.y-p.x*f.y);isFinite(Y)&&(v.copy(l).multiplyScalar(p.y).addScaledVector(c,-f.y).multiplyScalar(Y),x.copy(c).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(Y),a[F].add(v),a[A].add(v),a[R].add(v),h[F].add(x),h[A].add(x),h[R].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let F=0,A=S.length;F<A;++F){const R=S[F],Y=R.start,ee=R.count;for(let re=Y,fe=Y+ee;re<fe;re+=3)g(e.getX(re+0),e.getX(re+1),e.getX(re+2))}const b=new $,y=new $,z=new $,I=new $;function q(F){z.fromBufferAttribute(s,F),I.copy(z);const A=a[F];b.copy(A),b.sub(z.multiplyScalar(z.dot(A))).normalize(),y.crossVectors(I,A);const Y=y.dot(h[F])<0?-1:1;o.setXYZW(F,b.x,b.y,b.z,Y)}for(let F=0,A=S.length;F<A;++F){const R=S[F],Y=R.start,ee=R.count;for(let re=Y,fe=Y+ee;re<fe;re+=3)q(e.getX(re+0)),q(e.getX(re+1)),q(e.getX(re+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new $,r=new $,o=new $,a=new $,h=new $,u=new $,l=new $,c=new $;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),v=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,x),l.subVectors(o,r),c.subVectors(s,r),l.cross(c),a.fromBufferAttribute(n,p),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,x),a.add(l),h.add(l),u.add(l),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,h.x,h.y,h.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),l.subVectors(o,r),c.subVectors(s,r),l.cross(c),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(a,h){const u=a.array,l=a.itemSize,c=a.normalized,d=new u.constructor(h.length*l);let f=0,p=0;for(let v=0,x=h.length;v<x;v++){a.isInterleavedBufferAttribute?f=h[v]*a.data.stride+a.offset:f=h[v]*l;for(let g=0;g<l;g++)d[p++]=u[f++]}return new vn(d,l,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nt,n=this.index.array,s=this.attributes;for(const a in s){const h=s[a],u=e(h,n);t.setAttribute(a,u)}const r=this.morphAttributes;for(const a in r){const h=[],u=r[a];for(let l=0,c=u.length;l<c;l++){const d=u[l],f=e(d,n);h.push(f)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,h=o.length;a<h;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const u in h)h[u]!==void 0&&(e[u]=h[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const u=n[h];e.data.attributes[h]=u.toJSON(e.data)}const s={};let r=!1;for(const h in this.morphAttributes){const u=this.morphAttributes[h],l=[];for(let c=0,d=u.length;c<d;c++){const f=u[c];l.push(f.toJSON(e.data))}l.length>0&&(s[h]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const u in s){const l=s[u];this.setAttribute(u,l.clone(t))}const r=e.morphAttributes;for(const u in r){const l=[],c=r[u];for(let d=0,f=c.length;d<f;d++)l.push(c[d].clone(t));this.morphAttributes[u]=l}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,l=o.length;u<l;u++){const c=o[u];this.addGroup(c.start,c.count,c.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Au=new Ft,Yi=new Br,ro=new Wi,Ru=new $,oo=new $,ao=new $,lo=new $,Ll=new $,co=new $,Cu=new $,uo=new $;class Je extends Zt{constructor(e=new Nt,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){co.set(0,0,0);for(let h=0,u=r.length;h<u;h++){const l=a[h],c=r[h];l!==0&&(Ll.fromBufferAttribute(c,e),o?co.addScaledVector(Ll,l):co.addScaledVector(Ll.sub(t),l))}t.add(co)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(r),Yi.copy(e.ray).recast(e.near),!(ro.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(ro,Ru)===null||Yi.origin.distanceToSquared(Ru)>(e.far-e.near)**2))&&(Au.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(Au),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,c=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const x=d[p],g=o[x.materialIndex],S=Math.max(x.start,f.start),b=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let y=S,z=b;y<z;y+=3){const I=a.getX(y),q=a.getX(y+1),F=a.getX(y+2);s=ho(this,g,e,n,u,l,c,I,q,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let x=p,g=v;x<g;x+=3){const S=a.getX(x),b=a.getX(x+1),y=a.getX(x+2);s=ho(this,o,e,n,u,l,c,S,b,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const x=d[p],g=o[x.materialIndex],S=Math.max(x.start,f.start),b=Math.min(h.count,Math.min(x.start+x.count,f.start+f.count));for(let y=S,z=b;y<z;y+=3){const I=y,q=y+1,F=y+2;s=ho(this,g,e,n,u,l,c,I,q,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(h.count,f.start+f.count);for(let x=p,g=v;x<g;x+=3){const S=x,b=x+1,y=x+2;s=ho(this,o,e,n,u,l,c,S,b,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}}function kd(i,e,t,n,s,r,o,a){let h;if(e.side===gn?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,e.side===pi,a),h===null)return null;uo.copy(a),uo.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(uo);return u<t.near||u>t.far?null:{distance:u,point:uo.clone(),object:i}}function ho(i,e,t,n,s,r,o,a,h,u){i.getVertexPosition(a,oo),i.getVertexPosition(h,ao),i.getVertexPosition(u,lo);const l=kd(i,e,t,n,oo,ao,lo,Cu);if(l){const c=new $;Cn.getBarycoord(Cu,oo,ao,lo,c),s&&(l.uv=Cn.getInterpolatedAttribute(s,a,h,u,c,new Xe)),r&&(l.uv1=Cn.getInterpolatedAttribute(r,a,h,u,c,new Xe)),o&&(l.normal=Cn.getInterpolatedAttribute(o,a,h,u,c,new $),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const d={a,b:h,c:u,normal:new $,materialIndex:0};Cn.getNormal(oo,ao,lo,d.normal),l.face=d,l.barycoord=c}return l}class Yn extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const h=[],u=[],l=[],c=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(l,3)),this.setAttribute("uv",new Rt(c,2));function p(v,x,g,S,b,y,z,I,q,F,A){const R=y/q,Y=z/F,ee=y/2,re=z/2,fe=I/2,oe=q+1,ve=F+1;let Fe=0,pe=0;const we=new $;for(let Le=0;Le<ve;Le++){const je=Le*Y-re;for(let Pe=0;Pe<oe;Pe++){const He=Pe*R-ee;we[v]=He*S,we[x]=je*b,we[g]=fe,u.push(we.x,we.y,we.z),we[v]=0,we[x]=0,we[g]=I>0?1:-1,l.push(we.x,we.y,we.z),c.push(Pe/q),c.push(1-Le/F),Fe+=1}}for(let Le=0;Le<F;Le++)for(let je=0;je<q;je++){const Pe=d+je+oe*Le,He=d+je+oe*(Le+1),it=d+(je+1)+oe*(Le+1),Ce=d+(je+1)+oe*Le;h.push(Pe,He,Ce),h.push(He,it,Ce),pe+=6}a.addGroup(f,pe,A),f+=pe,d+=Fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function js(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function En(i){const e={};for(let t=0;t<i.length;t++){const n=js(i[t]);for(const s in n)e[s]=n[s]}return e}function Vd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function pf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Bt.workingColorSpace}const ni={clone:js,merge:En};var Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class nn extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=Hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=Vd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class kc extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ni=new $,Pu=new Xe,Du=new Xe;class On extends kc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(Bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,Pu,Du),t.subVectors(Du,Pu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Bs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const h=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*n/u,s*=o.width/h,n*=o.height/u}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ws=-90,As=1;class mf extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new On(ws,As,e,t);s.layers=this.layers,this.add(s);const r=new On(ws,As,e,t);r.layers=this.layers,this.add(r);const o=new On(ws,As,e,t);o.layers=this.layers,this.add(o);const a=new On(ws,As,e,t);a.layers=this.layers,this.add(a);const h=new On(ws,As,e,t);h.layers=this.layers,this.add(h);const u=new On(ws,As,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,h]=t;for(const u of t)this.remove(u);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,h,u,l]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,l),e.setRenderTarget(c,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Vc extends xn{constructor(e=[],t=os,n,s,r,o,a,h,u,l){super(e,t,n,s,r,o,a,h,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gf extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:dn});r.uniforms.tEquirect.value=t;const o=new Je(s,r),a=t.minFilter;return t.minFilter===Ti&&(t.minFilter=Bn),new mf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Tt extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Wd={type:"move"};class ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,h=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const v of e.hand.values()){const x=t.getJointPose(v,n),g=this._getHandJoint(u,v);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}const l=u.joints["index-finger-tip"],c=u.joints["thumb-tip"],d=l.position.distanceTo(c.position),f=.02,p=.005;u.inputState.pinching&&d>f+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=f-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wd)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Qa{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new St(e),this.density=t}clone(){return new Qa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Gc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new St(e),this.near=t,this.far=n}clone(){return new Gc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class xf extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class vf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Da,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const yn=new $;class Ir{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=qt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ti(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array),r=qt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new vn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ir(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class _f extends oi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Rs;const ur=new $,Cs=new $,Ps=new $,Ds=new Xe,hr=new Xe,Mf=new Ft,fo=new $,fr=new $,po=new $,Iu=new Xe,Ul=new Xe,Lu=new Xe;class Xd extends Zt{constructor(e=new _f){if(super(),this.isSprite=!0,this.type="Sprite",Rs===void 0){Rs=new Nt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vf(t,5);Rs.setIndex([0,1,2,0,2,3]),Rs.setAttribute("position",new Ir(n,3,0,!1)),Rs.setAttribute("uv",new Ir(n,2,3,!1))}this.geometry=Rs,this.material=e,this.center=new Xe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cs.setFromMatrixScale(this.matrixWorld),Mf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cs.multiplyScalar(-Ps.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;mo(fo.set(-.5,-.5,0),Ps,o,Cs,s,r),mo(fr.set(.5,-.5,0),Ps,o,Cs,s,r),mo(po.set(.5,.5,0),Ps,o,Cs,s,r),Iu.set(0,0),Ul.set(1,0),Lu.set(1,1);let a=e.ray.intersectTriangle(fo,fr,po,!1,ur);if(a===null&&(mo(fr.set(-.5,.5,0),Ps,o,Cs,s,r),Ul.set(0,1),a=e.ray.intersectTriangle(fo,po,fr,!1,ur),a===null))return;const h=e.ray.origin.distanceTo(ur);h<e.near||h>e.far||t.push({distance:h,point:ur.clone(),uv:Cn.getInterpolation(ur,fo,fr,po,Iu,Ul,Lu,new Xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function mo(i,e,t,n,s,r){Ds.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(hr.x=r*Ds.x-s*Ds.y,hr.y=s*Ds.x+r*Ds.y):hr.copy(Ds),i.copy(e),i.x+=hr.x,i.y+=hr.y,i.applyMatrix4(Mf)}class Qs extends xn{constructor(e=null,t=1,n=1,s,r,o,a,h,u=Sn,l=Sn,c,d){super(null,o,a,h,u,l,s,r,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class lc extends vn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Is=new Ft,Uu=new Ft,go=[],zu=new ri,qd=new Ft,dr=new Je,pr=new Wi;class fn extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new lc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),zu.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(zu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),pr.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),e.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),Uu.multiplyMatrices(n,Is),dr.matrixWorld=Uu,dr.raycast(e,go);for(let o=0,a=go.length;o<a;o++){const h=go[o];h.instanceId=r,h.object=this,t.push(h)}go.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new lc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(s*this.count),s,this.count,ja,Wn));const r=this.morphTexture.source.data.data;let o=0;for(let u=0;u<n.length;u++)o+=n[u];const a=this.geometry.morphTargetsRelative?1:1-o,h=s*e;r[h]=a,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const zl=new $,jd=new $,Yd=new It;class Oi{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=zl.subVectors(n,t).cross(jd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(zl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Yd.getNormalMatrix(e),s=this.coplanarPoint(zl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zi=new Wi,Zd=new Xe(.5,.5),xo=new $;class el{constructor(e=new Oi,t=new Oi,n=new Oi,s=new Oi,r=new Oi,o=new Oi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],h=r[2],u=r[3],l=r[4],c=r[5],d=r[6],f=r[7],p=r[8],v=r[9],x=r[10],g=r[11],S=r[12],b=r[13],y=r[14],z=r[15];if(s[0].setComponents(u-o,f-l,g-p,z-S).normalize(),s[1].setComponents(u+o,f+l,g+p,z+S).normalize(),s[2].setComponents(u+a,f+c,g+v,z+b).normalize(),s[3].setComponents(u-a,f-c,g-v,z-b).normalize(),n)s[4].setComponents(h,d,x,y).normalize(),s[5].setComponents(u-h,f-d,g-x,z-y).normalize();else if(s[4].setComponents(u-h,f-d,g-x,z-y).normalize(),t===ii)s[5].setComponents(u+h,f+d,g+x,z+y).normalize();else if(t===Cr)s[5].setComponents(h,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){Zi.center.set(0,0,0);const t=Zd.distanceTo(e.center);return Zi.radius=.7071067811865476+t,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(xo.x=s.normal.x>0?e.max.x:e.min.x,xo.y=s.normal.y>0?e.max.y:e.min.y,xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class us extends oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const La=new $,Ua=new $,Nu=new Ft,mr=new Br,vo=new Wi,Nl=new $,Fu=new $;class Sf extends Zt{constructor(e=new Nt,t=new us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)La.fromBufferAttribute(t,s-1),Ua.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=La.distanceTo(Ua);e.setAttribute("lineDistance",new Rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,e.ray.intersectsSphere(vo)===!1)return;Nu.copy(s).invert(),mr.copy(e.ray).applyMatrix4(Nu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,u=this.isLineSegments?2:1,l=n.index,d=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let v=f,x=p-1;v<x;v+=u){const g=l.getX(v),S=l.getX(v+1),b=_o(this,e,mr,h,g,S,v);b&&t.push(b)}if(this.isLineLoop){const v=l.getX(p-1),x=l.getX(f),g=_o(this,e,mr,h,v,x,p-1);g&&t.push(g)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=f,x=p-1;v<x;v+=u){const g=_o(this,e,mr,h,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){const v=_o(this,e,mr,h,p-1,f,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function _o(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(La.fromBufferAttribute(a,s),Ua.fromBufferAttribute(a,r),t.distanceSqToSegment(La,Ua,Nl,Fu)>n)return;Nl.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(Nl);if(!(u<e.near||u>e.far))return{distance:u,point:Fu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Ou=new $,Bu=new $;class Ys extends Sf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ou.fromBufferAttribute(t,s),Bu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ou.distanceTo(Bu);e.setAttribute("lineDistance",new Rt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Hc extends oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ku=new Ft,cc=new Br,Mo=new Wi,So=new $;class yf extends Zt{constructor(e=new Nt,t=new Hc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(s),Mo.radius+=r,e.ray.intersectsSphere(Mo)===!1)return;ku.copy(s).invert(),cc.copy(e.ray).applyMatrix4(ku);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,u=n.index,c=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,v=f;p<v;p++){const x=u.getX(p);So.fromBufferAttribute(c,x),Vu(So,x,h,s,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,v=f;p<v;p++)So.fromBufferAttribute(c,p),Vu(So,p,h,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Vu(i,e,t,n,s,r,o){const a=cc.distanceSqToPoint(i);if(a<t){const h=new $;cc.closestPointToPoint(i,h),h.applyMatrix4(n);const u=s.ray.origin.distanceTo(h);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class mn extends xn{constructor(e,t,n,s,r,o,a,h,u){super(e,t,n,s,r,o,a,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class tl extends xn{constructor(e,t,n=Vi,s,r,o,a=Sn,h=Sn,u,l=Xs,c=1){if(l!==Xs&&l!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:c};super(d,s,r,o,a,h,l,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $a(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Wc extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Xc extends Nt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],h=[],u=[],l=t/2,c=Math.PI/2*e,d=t,f=2*c+d,p=n*2+r,v=s+1,x=new $,g=new $;for(let S=0;S<=p;S++){let b=0,y=0,z=0,I=0;if(S<=n){const A=S/n,R=A*Math.PI/2;y=-l-e*Math.cos(R),z=e*Math.sin(R),I=-e*Math.cos(R),b=A*c}else if(S<=n+r){const A=(S-n)/r;y=-l+A*t,z=e,I=0,b=c+A*d}else{const A=(S-n-r)/n,R=A*Math.PI/2;y=l+e*Math.sin(R),z=e*Math.cos(R),I=e*Math.sin(R),b=c+d+A*c}const q=Math.max(0,Math.min(1,b/f));let F=0;S===0?F=.5/s:S===p&&(F=-.5/s);for(let A=0;A<=s;A++){const R=A/s,Y=R*Math.PI*2,ee=Math.sin(Y),re=Math.cos(Y);g.x=-z*re,g.y=y,g.z=z*ee,a.push(g.x,g.y,g.z),x.set(-z*re,I,z*ee),x.normalize(),h.push(x.x,x.y,x.z),u.push(R+F,q)}if(S>0){const A=(S-1)*v;for(let R=0;R<s;R++){const Y=A+R,ee=A+R+1,re=S*v+R,fe=S*v+R+1;o.push(Y,ee,re),o.push(ee,fe,re)}}}this.setIndex(o),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Vs extends Nt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],h=[],u=new $,l=new Xe;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let c=0,d=3;c<=t;c++,d+=3){const f=n+c/t*s;u.x=e*Math.cos(f),u.y=e*Math.sin(f),o.push(u.x,u.y,u.z),a.push(0,0,1),l.x=(o[d]/e+1)/2,l.y=(o[d+1]/e+1)/2,h.push(l.x,l.y)}for(let c=1;c<=t;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new Rt(o,3)),this.setAttribute("normal",new Rt(a,3)),this.setAttribute("uv",new Rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Qt extends Nt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};const u=this;s=Math.floor(s),r=Math.floor(r);const l=[],c=[],d=[],f=[];let p=0;const v=[],x=n/2;let g=0;S(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(f,2));function S(){const y=new $,z=new $;let I=0;const q=(t-e)/n;for(let F=0;F<=r;F++){const A=[],R=F/r,Y=R*(t-e)+e;for(let ee=0;ee<=s;ee++){const re=ee/s,fe=re*h+a,oe=Math.sin(fe),ve=Math.cos(fe);z.x=Y*oe,z.y=-R*n+x,z.z=Y*ve,c.push(z.x,z.y,z.z),y.set(oe,q,ve).normalize(),d.push(y.x,y.y,y.z),f.push(re,1-R),A.push(p++)}v.push(A)}for(let F=0;F<s;F++)for(let A=0;A<r;A++){const R=v[A][F],Y=v[A+1][F],ee=v[A+1][F+1],re=v[A][F+1];(e>0||A!==0)&&(l.push(R,Y,re),I+=3),(t>0||A!==r-1)&&(l.push(Y,ee,re),I+=3)}u.addGroup(g,I,0),g+=I}function b(y){const z=p,I=new Xe,q=new $;let F=0;const A=y===!0?e:t,R=y===!0?1:-1;for(let ee=1;ee<=s;ee++)c.push(0,x*R,0),d.push(0,R,0),f.push(.5,.5),p++;const Y=p;for(let ee=0;ee<=s;ee++){const fe=ee/s*h+a,oe=Math.cos(fe),ve=Math.sin(fe);q.x=A*ve,q.y=x*R,q.z=A*oe,c.push(q.x,q.y,q.z),d.push(0,R,0),I.x=oe*.5+.5,I.y=ve*.5*R+.5,f.push(I.x,I.y),p++}for(let ee=0;ee<s;ee++){const re=z+ee,fe=Y+ee;y===!0?l.push(fe,fe+1,re):l.push(fe+1,fe,re),F+=3}u.addGroup(g,F,y===!0?1:2),g+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bi extends Qt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Bi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class kr extends Nt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),u(n),l(),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(r.slice(),3)),this.setAttribute("uv",new Rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const b=new $,y=new $,z=new $;for(let I=0;I<t.length;I+=3)f(t[I+0],b),f(t[I+1],y),f(t[I+2],z),h(b,y,z,S)}function h(S,b,y,z){const I=z+1,q=[];for(let F=0;F<=I;F++){q[F]=[];const A=S.clone().lerp(y,F/I),R=b.clone().lerp(y,F/I),Y=I-F;for(let ee=0;ee<=Y;ee++)ee===0&&F===I?q[F][ee]=A:q[F][ee]=A.clone().lerp(R,ee/Y)}for(let F=0;F<I;F++)for(let A=0;A<2*(I-F)-1;A++){const R=Math.floor(A/2);A%2===0?(d(q[F][R+1]),d(q[F+1][R]),d(q[F][R])):(d(q[F][R+1]),d(q[F+1][R+1]),d(q[F+1][R]))}}function u(S){const b=new $;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(S),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function l(){const S=new $;for(let b=0;b<r.length;b+=3){S.x=r[b+0],S.y=r[b+1],S.z=r[b+2];const y=x(S)/2/Math.PI+.5,z=g(S)/Math.PI+.5;o.push(y,1-z)}p(),c()}function c(){for(let S=0;S<o.length;S+=6){const b=o[S+0],y=o[S+2],z=o[S+4],I=Math.max(b,y,z),q=Math.min(b,y,z);I>.9&&q<.1&&(b<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),z<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,b){const y=S*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function p(){const S=new $,b=new $,y=new $,z=new $,I=new Xe,q=new Xe,F=new Xe;for(let A=0,R=0;A<r.length;A+=9,R+=6){S.set(r[A+0],r[A+1],r[A+2]),b.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),I.set(o[R+0],o[R+1]),q.set(o[R+2],o[R+3]),F.set(o[R+4],o[R+5]),z.copy(S).add(b).add(y).divideScalar(3);const Y=x(z);v(I,R+0,S,Y),v(q,R+2,b,Y),v(F,R+4,y,Y)}}function v(S,b,y,z){z<0&&S.x===1&&(o[b]=S.x-1),y.x===0&&y.z===0&&(o[b]=z/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function g(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kr(e.vertices,e.indices,e.radius,e.details)}}const yo=new $,Eo=new $,Fl=new $,bo=new Cn;class Jd extends Nt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(Bs*t),o=e.getIndex(),a=e.getAttribute("position"),h=o?o.count:a.count,u=[0,0,0],l=["a","b","c"],c=new Array(3),d={},f=[];for(let p=0;p<h;p+=3){o?(u[0]=o.getX(p),u[1]=o.getX(p+1),u[2]=o.getX(p+2)):(u[0]=p,u[1]=p+1,u[2]=p+2);const{a:v,b:x,c:g}=bo;if(v.fromBufferAttribute(a,u[0]),x.fromBufferAttribute(a,u[1]),g.fromBufferAttribute(a,u[2]),bo.getNormal(Fl),c[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,c[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,c[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(c[0]===c[1]||c[1]===c[2]||c[2]===c[0]))for(let S=0;S<3;S++){const b=(S+1)%3,y=c[S],z=c[b],I=bo[l[S]],q=bo[l[b]],F=`${y}_${z}`,A=`${z}_${y}`;A in d&&d[A]?(Fl.dot(d[A].normal)<=r&&(f.push(I.x,I.y,I.z),f.push(q.x,q.y,q.z)),d[A]=null):F in d||(d[F]={index0:u[S],index1:u[b],normal:Fl.clone()})}}for(const p in d)if(d[p]){const{index0:v,index1:x}=d[p];yo.fromBufferAttribute(a,v),Eo.fromBufferAttribute(a,x),f.push(yo.x,yo.y,yo.z),f.push(Eo.x,Eo.y,Eo.z)}this.setAttribute("position",new Rt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,h=r-1,u;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),u=n[s]-o,u<0)a=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);const l=n[s],d=n[s+1]-l,f=(o-l)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),h=t||(o.isVector2?new Xe:new $);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new $,s=[],r=[],o=[],a=new $,h=new Ft;for(let f=0;f<=e;f++){const p=f/e;s[f]=this.getTangentAt(p,new $)}r[0]=new $,o[0]=new $;let u=Number.MAX_VALUE;const l=Math.abs(s[0].x),c=Math.abs(s[0].y),d=Math.abs(s[0].z);l<=u&&(u=l,n.set(1,0,0)),c<=u&&(u=c,n.set(0,1,0)),d<=u&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Ut(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(h.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ut(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(h.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class nl extends ai{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(e,t=new Xe){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let h=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const l=Math.cos(this.aRotation),c=Math.sin(this.aRotation),d=h-this.aX,f=u-this.aY;h=d*l-f*c+this.aX,u=d*c+f*l+this.aY}return n.set(h,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ef extends nl{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function qc(){let i=0,e=0,t=0,n=0;function s(r,o,a,h){i=r,e=a,t=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,u){s(o,a,u*(a-r),u*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,u,l,c){let d=(o-r)/u-(a-r)/(u+l)+(a-o)/l,f=(a-o)/l-(h-o)/(l+c)+(h-a)/c;d*=l,f*=l,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const To=new $,Ol=new qc,Bl=new qc,kl=new qc;class il extends ai{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new $){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let u,l;this.closed||a>0?u=s[(a-1)%r]:(To.subVectors(s[0],s[1]).add(s[0]),u=To);const c=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(To.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=To),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(u.distanceToSquared(c),f),v=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(l),f);v<1e-4&&(v=1),p<1e-4&&(p=v),x<1e-4&&(x=v),Ol.initNonuniformCatmullRom(u.x,c.x,d.x,l.x,p,v,x),Bl.initNonuniformCatmullRom(u.y,c.y,d.y,l.y,p,v,x),kl.initNonuniformCatmullRom(u.z,c.z,d.z,l.z,p,v,x)}else this.curveType==="catmullrom"&&(Ol.initCatmullRom(u.x,c.x,d.x,l.x,this.tension),Bl.initCatmullRom(u.y,c.y,d.y,l.y,this.tension),kl.initCatmullRom(u.z,c.z,d.z,l.z,this.tension));return n.set(Ol.calc(h),Bl.calc(h),kl.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new $().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Gu(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,h=i*a;return(2*t-2*n+r+o)*h+(-3*t+3*n-2*r-o)*a+r*i+t}function $d(i,e){const t=1-i;return t*t*e}function Kd(i,e){return 2*(1-i)*i*e}function Qd(i,e){return i*i*e}function Tr(i,e,t,n){return $d(i,e)+Kd(i,t)+Qd(i,n)}function ep(i,e){const t=1-i;return t*t*t*e}function tp(i,e){const t=1-i;return 3*t*t*i*e}function np(i,e){return 3*(1-i)*i*i*e}function ip(i,e){return i*i*i*e}function wr(i,e,t,n,s){return ep(i,e)+tp(i,t)+np(i,n)+ip(i,s)}class jc extends ai{constructor(e=new Xe,t=new Xe,n=new Xe,s=new Xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Xe){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wr(e,s.x,r.x,o.x,a.x),wr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class bf extends ai{constructor(e=new $,t=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new $){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wr(e,s.x,r.x,o.x,a.x),wr(e,s.y,r.y,o.y,a.y),wr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Yc extends ai{constructor(e=new Xe,t=new Xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Xe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tf extends ai{constructor(e=new $,t=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new $){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zc extends ai{constructor(e=new Xe,t=new Xe,n=new Xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Xe){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Tr(e,s.x,r.x,o.x),Tr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jc extends ai{constructor(e=new $,t=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Tr(e,s.x,r.x,o.x),Tr(e,s.y,r.y,o.y),Tr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $c extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Xe){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,h=s[o===0?o:o-1],u=s[o],l=s[o>s.length-2?s.length-1:o+1],c=s[o>s.length-3?s.length-1:o+2];return n.set(Gu(a,h.x,u.x,l.x,c.x),Gu(a,h.y,u.y,l.y,c.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Xe().fromArray(s))}return this}}var za=Object.freeze({__proto__:null,ArcCurve:Ef,CatmullRomCurve3:il,CubicBezierCurve:jc,CubicBezierCurve3:bf,EllipseCurve:nl,LineCurve:Yc,LineCurve3:Tf,QuadraticBezierCurve:Zc,QuadraticBezierCurve3:Jc,SplineCurve:$c});class wf extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new za[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],h=a.getLength(),u=h===0?0:1-o/h;return a.getPointAt(u,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,h=o.getPoints(a);for(let u=0;u<h.length;u++){const l=h[u];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new za[s.type]().fromJSON(s))}return this}}class Na extends wf{constructor(e){super(),this.type="Path",this.currentPoint=new Xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Yc(this.currentPoint.clone(),new Xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Zc(this.currentPoint.clone(),new Xe(e,t),new Xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new jc(this.currentPoint.clone(),new Xe(e,t),new Xe(n,s),new Xe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new $c(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+a,t+h,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,h){const u=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+u,t+l,n,s,r,o,a,h),this}absellipse(e,t,n,s,r,o,a,h){const u=new nl(e,t,n,s,r,o,a,h);if(this.curves.length>0){const c=u.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(u);const l=u.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class hi extends Na{constructor(e){super(e),this.uuid=di(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Na().fromJSON(s))}return this}}function sp(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Af(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,h,u;if(n&&(r=cp(i,e,r,t)),i.length>80*t){a=1/0,h=1/0;let l=-1/0,c=-1/0;for(let d=t;d<s;d+=t){const f=i[d],p=i[d+1];f<a&&(a=f),p<h&&(h=p),f>l&&(l=f),p>c&&(c=p)}u=Math.max(l-a,c-h),u=u!==0?32767/u:0}return Lr(r,o,t,a,h,u,0),o}function Af(i,e,t,n,s){let r;if(s===Mp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Hu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Hu(o/n|0,i[o],i[o+1],r);return r&&Zs(r,r.next)&&(zr(r),r=r.next),r}function hs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Zs(t,t.next)||en(t.prev,t,t.next)===0)){if(zr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Lr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&pp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const h=i.prev,u=i.next;if(r?op(i,n,s,r):rp(i)){e.push(h.i,i.i,u.i),zr(i),i=u.next,a=u.next;continue}if(i=u,i===a){o?o===1?(i=ap(hs(i),e),Lr(i,e,t,n,s,r,2)):o===2&&lp(i,e,t,n,s,r):Lr(hs(i),e,t,n,s,r,1);break}}}function rp(i){const e=i.prev,t=i,n=i.next;if(en(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,h=t.y,u=n.y,l=Math.min(s,r,o),c=Math.min(a,h,u),d=Math.max(s,r,o),f=Math.max(a,h,u);let p=n.next;for(;p!==e;){if(p.x>=l&&p.x<=d&&p.y>=c&&p.y<=f&&vr(s,a,r,h,o,u,p.x,p.y)&&en(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function op(i,e,t,n){const s=i.prev,r=i,o=i.next;if(en(s,r,o)>=0)return!1;const a=s.x,h=r.x,u=o.x,l=s.y,c=r.y,d=o.y,f=Math.min(a,h,u),p=Math.min(l,c,d),v=Math.max(a,h,u),x=Math.max(l,c,d),g=uc(f,p,e,t,n),S=uc(v,x,e,t,n);let b=i.prevZ,y=i.nextZ;for(;b&&b.z>=g&&y&&y.z<=S;){if(b.x>=f&&b.x<=v&&b.y>=p&&b.y<=x&&b!==s&&b!==o&&vr(a,l,h,c,u,d,b.x,b.y)&&en(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&vr(a,l,h,c,u,d,y.x,y.y)&&en(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=v&&b.y>=p&&b.y<=x&&b!==s&&b!==o&&vr(a,l,h,c,u,d,b.x,b.y)&&en(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=S;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&vr(a,l,h,c,u,d,y.x,y.y)&&en(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ap(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Zs(n,s)&&Cf(n,t,t.next,s)&&Ur(n,s)&&Ur(s,n)&&(e.push(n.i,t.i,s.i),zr(t),zr(t.next),t=i=s),t=t.next}while(t!==i);return hs(t)}function lp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xp(o,a)){let h=Pf(o,a);o=hs(o,o.next),h=hs(h,h.next),Lr(o,e,t,n,s,r,0),Lr(h,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function cp(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,h=r<o-1?e[r+1]*n:i.length,u=Af(i,a,h,n,!1);u===u.next&&(u.steiner=!0),s.push(gp(u))}s.sort(up);for(let r=0;r<s.length;r++)t=hp(s[r],t);return t}function up(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function hp(i,e){const t=fp(i,e);if(!t)return e;const n=Pf(t,i);return hs(n,n.next),hs(t,t.next)}function fp(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(Zs(i,t))return t;do{if(Zs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const c=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(c<=n&&c>r&&(r=c,o=t.x<t.next.x?t:t.next,c===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,h=o.x,u=o.y;let l=1/0;t=o;do{if(n>=t.x&&t.x>=h&&n!==t.x&&Rf(s<u?n:r,s,h,u,s<u?r:n,s,t.x,t.y)){const c=Math.abs(s-t.y)/(n-t.x);Ur(t,i)&&(c<l||c===l&&(t.x>o.x||t.x===o.x&&dp(o,t)))&&(o=t,l=c)}t=t.next}while(t!==a);return o}function dp(i,e){return en(i.prev,i,e.prev)<0&&en(e.next,i,i.next)<0}function pp(i,e,t,n){let s=i;do s.z===0&&(s.z=uc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,mp(s)}function mp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let h=t;for(;a>0||h>0&&o;)a!==0&&(h===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function uc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function gp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function vr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Rf(i,e,t,n,s,r,o,a)}function xp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!vp(i,e)&&(Ur(i,e)&&Ur(e,i)&&_p(i,e)&&(en(i.prev,i,e.prev)||en(i,e.prev,e))||Zs(i,e)&&en(i.prev,i,i.next)>0&&en(e.prev,e,e.next)>0)}function en(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Zs(i,e){return i.x===e.x&&i.y===e.y}function Cf(i,e,t,n){const s=Ao(en(i,e,t)),r=Ao(en(i,e,n)),o=Ao(en(t,n,i)),a=Ao(en(t,n,e));return!!(s!==r&&o!==a||s===0&&wo(i,t,e)||r===0&&wo(i,n,e)||o===0&&wo(t,i,n)||a===0&&wo(t,e,n))}function wo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ao(i){return i>0?1:i<0?-1:0}function vp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Cf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ur(i,e){return en(i.prev,i,i.next)<0?en(i,e,i.next)>=0&&en(i,i.prev,e)>=0:en(i,e,i.prev)<0||en(i,i.next,e)<0}function _p(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Pf(i,e){const t=hc(i.i,i.x,i.y),n=hc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Hu(i,e,t,n){const s=hc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Sp{static triangulate(e,t,n=2){return sp(e,t,n)}}class fi{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return fi.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Wu(e),Xu(n,e);let o=e.length;t.forEach(Wu);for(let h=0;h<t.length;h++)s.push(o),o+=t[h].length,Xu(n,t[h]);const a=Sp.triangulate(n,s);for(let h=0;h<a.length;h+=3)r.push(a.slice(h,h+3));return r}}function Wu(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Xu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class wi extends Nt{constructor(e=new hi([new Xe(.5,.5),new Xe(-.5,.5),new Xe(-.5,-.5),new Xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,h=e.length;a<h;a++){const u=e[a];o(u)}this.setAttribute("position",new Rt(s,3)),this.setAttribute("uv",new Rt(r,2)),this.computeVertexNormals();function o(a){const h=[],u=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,c=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:yp;let b,y=!1,z,I,q,F;g&&(b=g.getSpacedPoints(l),y=!0,d=!1,z=g.computeFrenetFrames(l,!1),I=new $,q=new $,F=new $),d||(x=0,f=0,p=0,v=0);const A=a.extractPoints(u);let R=A.shape;const Y=A.holes;if(!fi.isClockWise(R)){R=R.reverse();for(let Ue=0,Ee=Y.length;Ue<Ee;Ue++){const be=Y[Ue];fi.isClockWise(be)&&(Y[Ue]=be.reverse())}}function re(Ue){const be=10000000000000001e-36;let Re=Ue[0];for(let ze=1;ze<=Ue.length;ze++){const Ve=ze%Ue.length,Ye=Ue[Ve],mt=Ye.x-Re.x,vt=Ye.y-Re.y,k=mt*mt+vt*vt,C=Math.max(Math.abs(Ye.x),Math.abs(Ye.y),Math.abs(Re.x),Math.abs(Re.y)),de=be*C*C;if(k<=de){Ue.splice(Ve,1),ze--;continue}Re=Ye}}re(R),Y.forEach(re);const fe=Y.length,oe=R;for(let Ue=0;Ue<fe;Ue++){const Ee=Y[Ue];R=R.concat(Ee)}function ve(Ue,Ee,be){return Ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ue.clone().addScaledVector(Ee,be)}const Fe=R.length;function pe(Ue,Ee,be){let Re,ze,Ve;const Ye=Ue.x-Ee.x,mt=Ue.y-Ee.y,vt=be.x-Ue.x,k=be.y-Ue.y,C=Ye*Ye+mt*mt,de=Ye*k-mt*vt;if(Math.abs(de)>Number.EPSILON){const G=Math.sqrt(C),me=Math.sqrt(vt*vt+k*k),ne=Ee.x-mt/G,Be=Ee.y+Ye/G,E=be.x-k/me,N=be.y+vt/me,W=((E-ne)*k-(N-Be)*vt)/(Ye*k-mt*vt);Re=ne+Ye*W-Ue.x,ze=Be+mt*W-Ue.y;const P=Re*Re+ze*ze;if(P<=2)return new Xe(Re,ze);Ve=Math.sqrt(P/2)}else{let G=!1;Ye>Number.EPSILON?vt>Number.EPSILON&&(G=!0):Ye<-Number.EPSILON?vt<-Number.EPSILON&&(G=!0):Math.sign(mt)===Math.sign(k)&&(G=!0),G?(Re=-mt,ze=Ye,Ve=Math.sqrt(C)):(Re=Ye,ze=mt,Ve=Math.sqrt(C/2))}return new Xe(Re/Ve,ze/Ve)}const we=[];for(let Ue=0,Ee=oe.length,be=Ee-1,Re=Ue+1;Ue<Ee;Ue++,be++,Re++)be===Ee&&(be=0),Re===Ee&&(Re=0),we[Ue]=pe(oe[Ue],oe[be],oe[Re]);const Le=[];let je,Pe=we.concat();for(let Ue=0,Ee=fe;Ue<Ee;Ue++){const be=Y[Ue];je=[];for(let Re=0,ze=be.length,Ve=ze-1,Ye=Re+1;Re<ze;Re++,Ve++,Ye++)Ve===ze&&(Ve=0),Ye===ze&&(Ye=0),je[Re]=pe(be[Re],be[Ve],be[Ye]);Le.push(je),Pe=Pe.concat(je)}let He;if(x===0)He=fi.triangulateShape(oe,Y);else{const Ue=[],Ee=[];for(let be=0;be<x;be++){const Re=be/x,ze=f*Math.cos(Re*Math.PI/2),Ve=p*Math.sin(Re*Math.PI/2)+v;for(let Ye=0,mt=oe.length;Ye<mt;Ye++){const vt=ve(oe[Ye],we[Ye],Ve);Me(vt.x,vt.y,-ze),Re===0&&Ue.push(vt)}for(let Ye=0,mt=fe;Ye<mt;Ye++){const vt=Y[Ye];je=Le[Ye];const k=[];for(let C=0,de=vt.length;C<de;C++){const G=ve(vt[C],je[C],Ve);Me(G.x,G.y,-ze),Re===0&&k.push(G)}Re===0&&Ee.push(k)}}He=fi.triangulateShape(Ue,Ee)}const it=He.length,Ce=p+v;for(let Ue=0;Ue<Fe;Ue++){const Ee=d?ve(R[Ue],Pe[Ue],Ce):R[Ue];y?(q.copy(z.normals[0]).multiplyScalar(Ee.x),I.copy(z.binormals[0]).multiplyScalar(Ee.y),F.copy(b[0]).add(q).add(I),Me(F.x,F.y,F.z)):Me(Ee.x,Ee.y,0)}for(let Ue=1;Ue<=l;Ue++)for(let Ee=0;Ee<Fe;Ee++){const be=d?ve(R[Ee],Pe[Ee],Ce):R[Ee];y?(q.copy(z.normals[Ue]).multiplyScalar(be.x),I.copy(z.binormals[Ue]).multiplyScalar(be.y),F.copy(b[Ue]).add(q).add(I),Me(F.x,F.y,F.z)):Me(be.x,be.y,c/l*Ue)}for(let Ue=x-1;Ue>=0;Ue--){const Ee=Ue/x,be=f*Math.cos(Ee*Math.PI/2),Re=p*Math.sin(Ee*Math.PI/2)+v;for(let ze=0,Ve=oe.length;ze<Ve;ze++){const Ye=ve(oe[ze],we[ze],Re);Me(Ye.x,Ye.y,c+be)}for(let ze=0,Ve=Y.length;ze<Ve;ze++){const Ye=Y[ze];je=Le[ze];for(let mt=0,vt=Ye.length;mt<vt;mt++){const k=ve(Ye[mt],je[mt],Re);y?Me(k.x,k.y+b[l-1].y,b[l-1].x+be):Me(k.x,k.y,c+be)}}}le(),ce();function le(){const Ue=s.length/3;if(d){let Ee=0,be=Fe*Ee;for(let Re=0;Re<it;Re++){const ze=He[Re];Ae(ze[2]+be,ze[1]+be,ze[0]+be)}Ee=l+x*2,be=Fe*Ee;for(let Re=0;Re<it;Re++){const ze=He[Re];Ae(ze[0]+be,ze[1]+be,ze[2]+be)}}else{for(let Ee=0;Ee<it;Ee++){const be=He[Ee];Ae(be[2],be[1],be[0])}for(let Ee=0;Ee<it;Ee++){const be=He[Ee];Ae(be[0]+Fe*l,be[1]+Fe*l,be[2]+Fe*l)}}n.addGroup(Ue,s.length/3-Ue,0)}function ce(){const Ue=s.length/3;let Ee=0;De(oe,Ee),Ee+=oe.length;for(let be=0,Re=Y.length;be<Re;be++){const ze=Y[be];De(ze,Ee),Ee+=ze.length}n.addGroup(Ue,s.length/3-Ue,1)}function De(Ue,Ee){let be=Ue.length;for(;--be>=0;){const Re=be;let ze=be-1;ze<0&&(ze=Ue.length-1);for(let Ve=0,Ye=l+x*2;Ve<Ye;Ve++){const mt=Fe*Ve,vt=Fe*(Ve+1),k=Ee+Re+mt,C=Ee+ze+mt,de=Ee+ze+vt,G=Ee+Re+vt;st(k,C,de,G)}}}function Me(Ue,Ee,be){h.push(Ue),h.push(Ee),h.push(be)}function Ae(Ue,Ee,be){Et(Ue),Et(Ee),Et(be);const Re=s.length/3,ze=S.generateTopUV(n,s,Re-3,Re-2,Re-1);J(ze[0]),J(ze[1]),J(ze[2])}function st(Ue,Ee,be,Re){Et(Ue),Et(Ee),Et(Re),Et(Ee),Et(be),Et(Re);const ze=s.length/3,Ve=S.generateSideWallUV(n,s,ze-6,ze-3,ze-2,ze-1);J(Ve[0]),J(Ve[1]),J(Ve[3]),J(Ve[1]),J(Ve[2]),J(Ve[3])}function Et(Ue){s.push(h[Ue*3+0]),s.push(h[Ue*3+1]),s.push(h[Ue*3+2])}function J(Ue){r.push(Ue.x),r.push(Ue.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ep(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new za[s.type]().fromJSON(s)),new wi(n,e.options)}}const yp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],h=e[n*3+1],u=e[s*3],l=e[s*3+1];return[new Xe(r,o),new Xe(a,h),new Xe(u,l)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],h=e[t*3+2],u=e[n*3],l=e[n*3+1],c=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],v=e[r*3],x=e[r*3+1],g=e[r*3+2];return Math.abs(a-l)<Math.abs(o-u)?[new Xe(o,1-h),new Xe(u,1-c),new Xe(d,1-p),new Xe(v,1-g)]:[new Xe(a,1-h),new Xe(l,1-c),new Xe(f,1-p),new Xe(x,1-g)]}};function Ep(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Gs extends kr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Gs(e.radius,e.detail)}}class Kc extends kr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Kc(e.radius,e.detail)}}class rn extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),h=Math.floor(s),u=a+1,l=h+1,c=e/a,d=t/h,f=[],p=[],v=[],x=[];for(let g=0;g<l;g++){const S=g*d-o;for(let b=0;b<u;b++){const y=b*c-r;p.push(y,-S,0),v.push(0,0,1),x.push(b/a),x.push(1-g/h)}}for(let g=0;g<h;g++)for(let S=0;S<a;S++){const b=S+u*g,y=S+u*(g+1),z=S+1+u*(g+1),I=S+1+u*g;f.push(b,y,I),f.push(y,z,I)}this.setIndex(f),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(v,3)),this.setAttribute("uv",new Rt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Js extends Nt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],h=[],u=[],l=[];let c=e;const d=(t-e)/s,f=new $,p=new Xe;for(let v=0;v<=s;v++){for(let x=0;x<=n;x++){const g=r+x/n*o;f.x=c*Math.cos(g),f.y=c*Math.sin(g),h.push(f.x,f.y,f.z),u.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}c+=d}for(let v=0;v<s;v++){const x=v*(n+1);for(let g=0;g<n;g++){const S=g+x,b=S,y=S+n+1,z=S+n+2,I=S+1;a.push(b,y,I),a.push(y,z,I)}}this.setIndex(a),this.setAttribute("position",new Rt(h,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Js(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class sl extends Nt{constructor(e=new hi([new Xe(0,.5),new Xe(-.5,-.5),new Xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,h=0;if(Array.isArray(e)===!1)u(e);else for(let l=0;l<e.length;l++)u(e[l]),this.addGroup(a,h,l),a+=h,h=0;this.setIndex(n),this.setAttribute("position",new Rt(s,3)),this.setAttribute("normal",new Rt(r,3)),this.setAttribute("uv",new Rt(o,2));function u(l){const c=s.length/3,d=l.extractPoints(t);let f=d.shape;const p=d.holes;fi.isClockWise(f)===!1&&(f=f.reverse());for(let x=0,g=p.length;x<g;x++){const S=p[x];fi.isClockWise(S)===!0&&(p[x]=S.reverse())}const v=fi.triangulateShape(f,p);for(let x=0,g=p.length;x<g;x++){const S=p[x];f=f.concat(S)}for(let x=0,g=f.length;x<g;x++){const S=f[x];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let x=0,g=v.length;x<g;x++){const S=v[x],b=S[0]+c,y=S[1]+c,z=S[2]+c;n.push(b,y,z),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return bp(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new sl(n,e.curveSegments)}}function bp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Gn extends Nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const h=Math.min(o+a,Math.PI);let u=0;const l=[],c=new $,d=new $,f=[],p=[],v=[],x=[];for(let g=0;g<=n;g++){const S=[],b=g/n;let y=0;g===0&&o===0?y=.5/t:g===n&&h===Math.PI&&(y=-.5/t);for(let z=0;z<=t;z++){const I=z/t;c.x=-e*Math.cos(s+I*r)*Math.sin(o+b*a),c.y=e*Math.cos(o+b*a),c.z=e*Math.sin(s+I*r)*Math.sin(o+b*a),p.push(c.x,c.y,c.z),d.copy(c).normalize(),v.push(d.x,d.y,d.z),x.push(I+y,1-b),S.push(u++)}l.push(S)}for(let g=0;g<n;g++)for(let S=0;S<t;S++){const b=l[g][S+1],y=l[g][S],z=l[g+1][S],I=l[g+1][S+1];(g!==0||o>0)&&f.push(b,y,I),(g!==n-1||h<Math.PI)&&f.push(y,z,I)}this.setIndex(f),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(v,3)),this.setAttribute("uv",new Rt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Nr extends Nt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],h=[],u=[],l=new $,c=new $,d=new $;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){const v=p/s*r,x=f/n*Math.PI*2;c.x=(e+t*Math.cos(x))*Math.cos(v),c.y=(e+t*Math.cos(x))*Math.sin(v),c.z=t*Math.sin(x),a.push(c.x,c.y,c.z),l.x=e*Math.cos(v),l.y=e*Math.sin(v),d.subVectors(c,l).normalize(),h.push(d.x,d.y,d.z),u.push(p/s),u.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){const v=(s+1)*f+p-1,x=(s+1)*(f-1)+p-1,g=(s+1)*(f-1)+p,S=(s+1)*f+p;o.push(v,x,S),o.push(x,g,S)}this.setIndex(o),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Vr extends Nt{constructor(e=new Jc(new $(-1,-1,0),new $(-1,1,0),new $(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new $,h=new $,u=new Xe;let l=new $;const c=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(f,2));function v(){for(let b=0;b<t;b++)x(b);x(r===!1?t:0),S(),g()}function x(b){l=e.getPointAt(b/t,l);const y=o.normals[b],z=o.binormals[b];for(let I=0;I<=s;I++){const q=I/s*Math.PI*2,F=Math.sin(q),A=-Math.cos(q);h.x=A*y.x+F*z.x,h.y=A*y.y+F*z.y,h.z=A*y.z+F*z.z,h.normalize(),d.push(h.x,h.y,h.z),a.x=l.x+n*h.x,a.y=l.y+n*h.y,a.z=l.z+n*h.z,c.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=t;b++)for(let y=1;y<=s;y++){const z=(s+1)*(b-1)+(y-1),I=(s+1)*b+(y-1),q=(s+1)*b+y,F=(s+1)*(b-1)+y;p.push(z,I,F),p.push(I,q,F)}}function S(){for(let b=0;b<=t;b++)for(let y=0;y<=s;y++)u.x=b/t,u.y=y/s,f.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Vr(new za[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Df extends nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class jt extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Or,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xn extends jt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new St(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new St(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new St(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class If extends oi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Or,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Lf extends oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Or,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Uf extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class zf extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class rl extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new St(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Tp extends rl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Vl=new Ft,qu=new $,ju=new $;class Nf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new el,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;qu.setFromMatrixPosition(e.matrixWorld),t.position.copy(qu),ju.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ju),t.updateMatrixWorld(),Vl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Yu=new Ft,gr=new $,Gl=new $;class wp extends Nf{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xe(4,2),this._viewportCount=6,this._viewports=[new Yt(2,1,1,1),new Yt(0,1,1,1),new Yt(3,1,1,1),new Yt(1,1,1,1),new Yt(3,0,1,1),new Yt(1,0,1,1)],this._cubeDirections=[new $(1,0,0),new $(-1,0,0),new $(0,0,1),new $(0,0,-1),new $(0,1,0),new $(0,-1,0)],this._cubeUps=[new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,0,1),new $(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),gr.setFromMatrixPosition(e.matrixWorld),n.position.copy(gr),Gl.copy(n.position),Gl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Gl),n.updateMatrixWorld(),s.makeTranslation(-gr.x,-gr.y,-gr.z),Yu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yu,n.coordinateSystem,n.reversedDepth)}}class ol extends rl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class al extends kc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,h=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=l*this.view.offsetY,h=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ap extends Nf{constructor(){super(new al(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rp extends rl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Ap}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ff extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Of{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Zu=new Ft;class Cp{constructor(e,t,n=0,s=1/0){this.ray=new Br(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ka,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zu),this}intersectObject(e,t=!0,n=[]){return fc(e,this,n,t),n.sort(Ju),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)fc(e[s],this,n,t);return n.sort(Ju),n}}function Ju(i,e){return i.distance-e.distance}function fc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)fc(r[o],e,t,!0)}}class Pp{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ut(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ut(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Dp extends Ys{constructor(e=10,t=10,n=4473924,s=8947848){n=new St(n),s=new St(s);const r=t/2,o=e/t,a=e/2,h=[],u=[];for(let d=0,f=0,p=-a;d<=t;d++,p+=o){h.push(-a,0,p,a,0,p),h.push(p,0,-a,p,0,a);const v=d===r?n:s;v.toArray(u,f),f+=3,v.toArray(u,f),f+=3,v.toArray(u,f),f+=3,v.toArray(u,f),f+=3}const l=new Nt;l.setAttribute("position",new Rt(h,3)),l.setAttribute("color",new Rt(u,3));const c=new us({vertexColors:!0,toneMapped:!1});super(l,c),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const Ro=new ri;class Ip extends Ys{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Nt;r.setIndex(new vn(n,1)),r.setAttribute("position",new vn(s,3)),super(r,new us({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Ro.setFromObject(this.object),Ro.isEmpty())return;const e=Ro.min,t=Ro.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Lp extends Hi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function $u(i,e,t,n){const s=Up(n);switch(t){case Ic:return i*e;case ja:return i*e/s.components*s.byteLength;case Ya:return i*e/s.components*s.byteLength;case Uc:return i*e*2/s.components*s.byteLength;case Za:return i*e*2/s.components*s.byteLength;case Lc:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case Ja:return i*e*4/s.components*s.byteLength;case Mr:case Sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yr:case Er:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sa:case oa:return Math.max(i,16)*Math.max(e,8)/4;case ia:case ra:return Math.max(i,8)*Math.max(e,8)/2;case aa:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ha:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case da:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ma:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ga:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case va:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _a:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ea:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ba:case Ta:case wa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Aa:case Ra:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ca:case Pa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Up(i){switch(i){case qn:case Rc:return{byteLength:1,components:1};case Ws:case Cc:case kn:return{byteLength:2,components:1};case Xa:case qa:return{byteLength:2,components:4};case Vi:case Wa:case Wn:return{byteLength:4,components:1};case Pc:case Dc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Bf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function zp(i){const e=new WeakMap;function t(a,h){const u=a.array,l=a.usage,c=u.byteLength,d=i.createBuffer();i.bindBuffer(h,d),i.bufferData(h,u,l),a.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=i.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:c}}function n(a,h,u){const l=h.array,c=h.updateRanges;if(i.bindBuffer(u,a),c.length===0)i.bufferSubData(u,0,l);else{c.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<c.length;f++){const p=c[d],v=c[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,c[d]=v)}c.length=d+1;for(let f=0,p=c.length;f<p;f++){const v=c[f];i.bufferSubData(u,v.start*l.BYTES_PER_ELEMENT,l,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const h=e.get(a);h&&(i.deleteBuffer(h.buffer),e.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=e.get(a);(!l||l.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,h));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,h),u.version=a.version}}return{get:s,remove:r,update:o}}var Np=`#ifdef USE_ALPHAHASH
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
#endif`,Z0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,J0=`#ifdef USE_MORPHNORMALS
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
}`,Zm=`#include <common>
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:Np,alphahash_pars_fragment:Fp,alphamap_fragment:Op,alphamap_pars_fragment:Bp,alphatest_fragment:kp,alphatest_pars_fragment:Vp,aomap_fragment:Gp,aomap_pars_fragment:Hp,batching_pars_vertex:Wp,batching_vertex:Xp,begin_vertex:qp,beginnormal_vertex:jp,bsdfs:Yp,iridescence_fragment:Zp,bumpmap_pars_fragment:Jp,clipping_planes_fragment:$p,clipping_planes_pars_fragment:Kp,clipping_planes_pars_vertex:Qp,clipping_planes_vertex:e0,color_fragment:t0,color_pars_fragment:n0,color_pars_vertex:i0,color_vertex:s0,common:r0,cube_uv_reflection_fragment:o0,defaultnormal_vertex:a0,displacementmap_pars_vertex:l0,displacementmap_vertex:c0,emissivemap_fragment:u0,emissivemap_pars_fragment:h0,colorspace_fragment:f0,colorspace_pars_fragment:d0,envmap_fragment:p0,envmap_common_pars_fragment:m0,envmap_pars_fragment:g0,envmap_pars_vertex:x0,envmap_physical_pars_fragment:R0,envmap_vertex:v0,fog_vertex:_0,fog_pars_vertex:M0,fog_fragment:S0,fog_pars_fragment:y0,gradientmap_pars_fragment:E0,lightmap_pars_fragment:b0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:w0,lights_pars_begin:A0,lights_toon_fragment:C0,lights_toon_pars_fragment:P0,lights_phong_fragment:D0,lights_phong_pars_fragment:I0,lights_physical_fragment:L0,lights_physical_pars_fragment:U0,lights_fragment_begin:z0,lights_fragment_maps:N0,lights_fragment_end:F0,logdepthbuf_fragment:O0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:k0,logdepthbuf_vertex:V0,map_fragment:G0,map_pars_fragment:H0,map_particle_fragment:W0,map_particle_pars_fragment:X0,metalnessmap_fragment:q0,metalnessmap_pars_fragment:j0,morphinstance_vertex:Y0,morphcolor_vertex:Z0,morphnormal_vertex:J0,morphtarget_pars_vertex:$0,morphtarget_vertex:K0,normal_fragment_begin:Q0,normal_fragment_maps:em,normal_pars_fragment:tm,normal_pars_vertex:nm,normal_vertex:im,normalmap_pars_fragment:sm,clearcoat_normal_fragment_begin:rm,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:am,iridescence_pars_fragment:lm,opaque_fragment:cm,packing:um,premultiplied_alpha_fragment:hm,project_vertex:fm,dithering_fragment:dm,dithering_pars_fragment:pm,roughnessmap_fragment:mm,roughnessmap_pars_fragment:gm,shadowmap_pars_fragment:xm,shadowmap_pars_vertex:vm,shadowmap_vertex:_m,shadowmask_pars_fragment:Mm,skinbase_vertex:Sm,skinning_pars_vertex:ym,skinning_vertex:Em,skinnormal_vertex:bm,specularmap_fragment:Tm,specularmap_pars_fragment:wm,tonemapping_fragment:Am,tonemapping_pars_fragment:Rm,transmission_fragment:Cm,transmission_pars_fragment:Pm,uv_pars_fragment:Dm,uv_pars_vertex:Im,uv_vertex:Lm,worldpos_vertex:Um,background_vert:zm,background_frag:Nm,backgroundCube_vert:Fm,backgroundCube_frag:Om,cube_vert:Bm,cube_frag:km,depth_vert:Vm,depth_frag:Gm,distanceRGBA_vert:Hm,distanceRGBA_frag:Wm,equirect_vert:Xm,equirect_frag:qm,linedashed_vert:jm,linedashed_frag:Ym,meshbasic_vert:Zm,meshbasic_frag:Jm,meshlambert_vert:$m,meshlambert_frag:Km,meshmatcap_vert:Qm,meshmatcap_frag:e1,meshnormal_vert:t1,meshnormal_frag:n1,meshphong_vert:i1,meshphong_frag:s1,meshphysical_vert:r1,meshphysical_frag:o1,meshtoon_vert:a1,meshtoon_frag:l1,points_vert:c1,points_frag:u1,shadow_vert:h1,shadow_frag:f1,sprite_vert:d1,sprite_frag:p1},pt={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},ei={basic:{uniforms:En([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:En([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new St(0)}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:En([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:En([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:En([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new St(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:En([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:En([pt.points,pt.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:En([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:En([pt.common,pt.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:En([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:En([pt.sprite,pt.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distanceRGBA:{uniforms:En([pt.common,pt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distanceRGBA_vert,fragmentShader:Lt.distanceRGBA_frag},shadow:{uniforms:En([pt.lights,pt.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};ei.physical={uniforms:En([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};const Co={r:0,b:0,g:0},Ji=new jn,m1=new Ft;function g1(i,e,t,n,s,r,o){const a=new St(0);let h=r===!0?0:1,u,l,c=null,d=0,f=null;function p(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function v(b){let y=!1;const z=p(b);z===null?g(a,h):z&&z.isColor&&(g(z,1),y=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,y){const z=p(y);z&&(z.isCubeTexture||z.mapping===Fr)?(l===void 0&&(l=new Je(new Yn(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:js(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(I,q,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Ji.copy(y.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),l.material.uniforms.envMap.value=z,l.material.uniforms.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(m1.makeRotationFromEuler(Ji)),l.material.toneMapped=Bt.getTransfer(z.colorSpace)!==Wt,(c!==z||d!==z.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,c=z,d=z.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):z&&z.isTexture&&(u===void 0&&(u=new Je(new rn(2,2),new nn({name:"BackgroundMaterial",uniforms:js(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=z,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=Bt.getTransfer(z.colorSpace)!==Wt,z.matrixAutoUpdate===!0&&z.updateMatrix(),u.material.uniforms.uvTransform.value.copy(z.matrix),(c!==z||d!==z.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,c=z,d=z.version,f=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null))}function g(b,y){b.getRGB(Co,pf(i)),n.buffers.color.setClear(Co.r,Co.g,Co.b,y,o)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),h=y,g(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(b){h=b,g(a,h)},render:v,addToRenderList:x,dispose:S}}function x1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(R,Y,ee,re,fe){let oe=!1;const ve=c(re,ee,Y);r!==ve&&(r=ve,u(r.object)),oe=f(R,re,ee,fe),oe&&p(R,re,ee,fe),fe!==null&&e.update(fe,i.ELEMENT_ARRAY_BUFFER),(oe||o)&&(o=!1,y(R,Y,ee,re),fe!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(fe).buffer))}function h(){return i.createVertexArray()}function u(R){return i.bindVertexArray(R)}function l(R){return i.deleteVertexArray(R)}function c(R,Y,ee){const re=ee.wireframe===!0;let fe=n[R.id];fe===void 0&&(fe={},n[R.id]=fe);let oe=fe[Y.id];oe===void 0&&(oe={},fe[Y.id]=oe);let ve=oe[re];return ve===void 0&&(ve=d(h()),oe[re]=ve),ve}function d(R){const Y=[],ee=[],re=[];for(let fe=0;fe<t;fe++)Y[fe]=0,ee[fe]=0,re[fe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:ee,attributeDivisors:re,object:R,attributes:{},index:null}}function f(R,Y,ee,re){const fe=r.attributes,oe=Y.attributes;let ve=0;const Fe=ee.getAttributes();for(const pe in Fe)if(Fe[pe].location>=0){const Le=fe[pe];let je=oe[pe];if(je===void 0&&(pe==="instanceMatrix"&&R.instanceMatrix&&(je=R.instanceMatrix),pe==="instanceColor"&&R.instanceColor&&(je=R.instanceColor)),Le===void 0||Le.attribute!==je||je&&Le.data!==je.data)return!0;ve++}return r.attributesNum!==ve||r.index!==re}function p(R,Y,ee,re){const fe={},oe=Y.attributes;let ve=0;const Fe=ee.getAttributes();for(const pe in Fe)if(Fe[pe].location>=0){let Le=oe[pe];Le===void 0&&(pe==="instanceMatrix"&&R.instanceMatrix&&(Le=R.instanceMatrix),pe==="instanceColor"&&R.instanceColor&&(Le=R.instanceColor));const je={};je.attribute=Le,Le&&Le.data&&(je.data=Le.data),fe[pe]=je,ve++}r.attributes=fe,r.attributesNum=ve,r.index=re}function v(){const R=r.newAttributes;for(let Y=0,ee=R.length;Y<ee;Y++)R[Y]=0}function x(R){g(R,0)}function g(R,Y){const ee=r.newAttributes,re=r.enabledAttributes,fe=r.attributeDivisors;ee[R]=1,re[R]===0&&(i.enableVertexAttribArray(R),re[R]=1),fe[R]!==Y&&(i.vertexAttribDivisor(R,Y),fe[R]=Y)}function S(){const R=r.newAttributes,Y=r.enabledAttributes;for(let ee=0,re=Y.length;ee<re;ee++)Y[ee]!==R[ee]&&(i.disableVertexAttribArray(ee),Y[ee]=0)}function b(R,Y,ee,re,fe,oe,ve){ve===!0?i.vertexAttribIPointer(R,Y,ee,fe,oe):i.vertexAttribPointer(R,Y,ee,re,fe,oe)}function y(R,Y,ee,re){v();const fe=re.attributes,oe=ee.getAttributes(),ve=Y.defaultAttributeValues;for(const Fe in oe){const pe=oe[Fe];if(pe.location>=0){let we=fe[Fe];if(we===void 0&&(Fe==="instanceMatrix"&&R.instanceMatrix&&(we=R.instanceMatrix),Fe==="instanceColor"&&R.instanceColor&&(we=R.instanceColor)),we!==void 0){const Le=we.normalized,je=we.itemSize,Pe=e.get(we);if(Pe===void 0)continue;const He=Pe.buffer,it=Pe.type,Ce=Pe.bytesPerElement,le=it===i.INT||it===i.UNSIGNED_INT||we.gpuType===Wa;if(we.isInterleavedBufferAttribute){const ce=we.data,De=ce.stride,Me=we.offset;if(ce.isInstancedInterleavedBuffer){for(let Ae=0;Ae<pe.locationSize;Ae++)g(pe.location+Ae,ce.meshPerAttribute);R.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ae=0;Ae<pe.locationSize;Ae++)x(pe.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,He);for(let Ae=0;Ae<pe.locationSize;Ae++)b(pe.location+Ae,je/pe.locationSize,it,Le,De*Ce,(Me+je/pe.locationSize*Ae)*Ce,le)}else{if(we.isInstancedBufferAttribute){for(let ce=0;ce<pe.locationSize;ce++)g(pe.location+ce,we.meshPerAttribute);R.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let ce=0;ce<pe.locationSize;ce++)x(pe.location+ce);i.bindBuffer(i.ARRAY_BUFFER,He);for(let ce=0;ce<pe.locationSize;ce++)b(pe.location+ce,je/pe.locationSize,it,Le,je*Ce,je/pe.locationSize*ce*Ce,le)}}else if(ve!==void 0){const Le=ve[Fe];if(Le!==void 0)switch(Le.length){case 2:i.vertexAttrib2fv(pe.location,Le);break;case 3:i.vertexAttrib3fv(pe.location,Le);break;case 4:i.vertexAttrib4fv(pe.location,Le);break;default:i.vertexAttrib1fv(pe.location,Le)}}}}S()}function z(){F();for(const R in n){const Y=n[R];for(const ee in Y){const re=Y[ee];for(const fe in re)l(re[fe].object),delete re[fe];delete Y[ee]}delete n[R]}}function I(R){if(n[R.id]===void 0)return;const Y=n[R.id];for(const ee in Y){const re=Y[ee];for(const fe in re)l(re[fe].object),delete re[fe];delete Y[ee]}delete n[R.id]}function q(R){for(const Y in n){const ee=n[Y];if(ee[R.id]===void 0)continue;const re=ee[R.id];for(const fe in re)l(re[fe].object),delete re[fe];delete ee[R.id]}}function F(){A(),o=!0,r!==s&&(r=s,u(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:A,dispose:z,releaseStatesOfGeometry:I,releaseStatesOfProgram:q,initAttributes:v,enableAttribute:x,disableUnusedAttributes:S}}function v1(i,e,t){let n;function s(u){n=u}function r(u,l){i.drawArrays(n,u,l),t.update(l,n,1)}function o(u,l,c){c!==0&&(i.drawArraysInstanced(n,u,l,c),t.update(l,n,c))}function a(u,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,l,0,c);let f=0;for(let p=0;p<c;p++)f+=l[p];t.update(f,n,1)}function h(u,l,c,d){if(c===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<u.length;p++)o(u[p],l[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,l,0,d,0,c);let p=0;for(let v=0;v<c;v++)p+=l[v]*d[v];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function _1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const q=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(q){return!(q!==Pn&&n.convert(q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(q){const F=q===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(q!==qn&&n.convert(q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&q!==Wn&&!F)}function h(q){if(q==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";q="mediump"}return q==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const l=h(u);l!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);const c=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=p>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:z,maxSamples:I}}function M1(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Oi,a=new It,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){const f=c.length!==0||d||n!==0||s;return s=d,n=c.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,d){t=l(c,d,0)},this.setState=function(c,d,f){const p=c.clippingPlanes,v=c.clipIntersection,x=c.clipShadows,g=i.get(c);if(!s||p===null||p.length===0||r&&!x)r?l(null):u();else{const S=r?0:n,b=S*4;let y=g.clippingState||null;h.value=y,y=l(p,d,b,f);for(let z=0;z!==b;++z)y[z]=t[z];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function u(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(c,d,f,p){const v=c!==null?c.length:0;let x=null;if(v!==0){if(x=h.value,p!==!0||x===null){const g=f+v*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<g)&&(x=new Float32Array(g));for(let b=0,y=f;b!==v;++b,y+=4)o.copy(c[b]).applyMatrix4(S,a),o.normal.toArray(x,y),x[y+3]=o.constant}h.value=x,h.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function S1(i){let e=new WeakMap;function t(o,a){return a===Ar?o.mapping=os:a===ta&&(o.mapping=as),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ar||a===ta)if(e.has(o)){const h=e.get(o).texture;return t(h,o.mapping)}else{const h=o.image;if(h&&h.height>0){const u=new gf(h.height);return u.fromEquirectangularTexture(i,o),e.set(o,u),o.addEventListener("dispose",s),t(u.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const h=e.get(a);h!==void 0&&(e.delete(a),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Fs=4,Ku=[.125,.215,.35,.446,.526,.582],ts=20,Hl=new al,Qu=new St;let Wl=null,Xl=0,ql=0,jl=!1;const es=(1+Math.sqrt(5))/2,Ls=1/es,eh=[new $(-es,Ls,0),new $(es,Ls,0),new $(-Ls,0,es),new $(Ls,0,es),new $(0,es,-Ls),new $(0,es,Ls),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],y1=new $;class Fa{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=y1}=r;Wl=this._renderer.getRenderTarget(),Xl=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel(),jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,a),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wl,Xl,ql),this._renderer.xr.enabled=jl,e.scissorTest=!1,Po(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===os||e.mapping===as?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wl=this._renderer.getRenderTarget(),Xl=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel(),jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:kn,format:Pn,colorSpace:Gi,depthBuffer:!1},s=th(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=th(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E1(r)),this._blurMaterial=b1(r,e,t)}return s}_compileMaterial(e){const t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,Hl)}_sceneToCubeUV(e,t,n,s,r){const h=new On(90,1,t,n),u=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,f=c.toneMapping;c.getClearColor(Qu),c.toneMapping=Ai,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(s),c.clearDepth(),c.setRenderTarget(null));const v=new pn({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),x=new Je(new Yn,v);let g=!1;const S=e.background;S?S.isColor&&(v.color.copy(S),e.background=null,g=!0):(v.color.copy(Qu),g=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(h.up.set(0,u[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+l[b],r.y,r.z)):y===1?(h.up.set(0,0,u[b]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+l[b],r.z)):(h.up.set(0,u[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+l[b]));const z=this._cubeSize;Po(s,y*z,b>2?z:0,z,z),c.setRenderTarget(s),g&&c.render(x,h),c.render(e,h)}x.geometry.dispose(),x.material.dispose(),c.toneMapping=f,c.autoClear=d,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===os||e.mapping===as;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const h=this._cubeSize;Po(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(o,Hl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=eh[(s-r-1)%eh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const h=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,c=new Je(this._lodPlanes[s],u),d=u.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ts-1),v=r/p,x=isFinite(r)?1+Math.floor(l*v):ts;x>ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ts}`);const g=[];let S=0;for(let q=0;q<ts;++q){const F=q/v,A=Math.exp(-F*F/2);g.push(A),q===0?S+=A:q<x&&(S+=2*A)}for(let q=0;q<g.length;q++)g[q]=g[q]/S;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:b}=this;d.dTheta.value=p,d.mipInt.value=b-n;const y=this._sizeLods[s],z=3*y*(s>b-Fs?s-b+Fs:0),I=4*(this._cubeSize-y);Po(t,z,I,3*y,2*y),h.setRenderTarget(t),h.render(c,Hl)}}function E1(i){const e=[],t=[],n=[];let s=i;const r=i-Fs+1+Ku.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let h=1/a;o>i-Fs?h=Ku[o-i+Fs-1]:o===0&&(h=0),n.push(h);const u=1/(a-2),l=-u,c=1+u,d=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,p=6,v=3,x=2,g=1,S=new Float32Array(v*p*f),b=new Float32Array(x*p*f),y=new Float32Array(g*p*f);for(let I=0;I<f;I++){const q=I%3*2/3-1,F=I>2?0:-1,A=[q,F,0,q+2/3,F,0,q+2/3,F+1,0,q,F,0,q+2/3,F+1,0,q,F+1,0];S.set(A,v*p*I),b.set(d,x*p*I);const R=[I,I,I,I,I,I];y.set(R,g*p*I)}const z=new Nt;z.setAttribute("position",new vn(S,v)),z.setAttribute("uv",new vn(b,x)),z.setAttribute("faceIndex",new vn(y,g)),e.push(z),s>Fs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function th(i,e,t){const n=new bn(i,e,t);return n.texture.mapping=Fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Po(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function b1(i,e,t){const n=new Float32Array(ts),s=new $(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qc(),fragmentShader:`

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
	`}function T1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const h=a.mapping,u=h===Ar||h===ta,l=h===os||h===as;if(u||l){let c=e.get(a);const d=c!==void 0?c.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Fa(i)),c=u?t.fromEquirectangular(a,c):t.fromCubemap(a,c),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),c.texture;if(c!==void 0)return c.texture;{const f=a.image;return u&&f&&f.height>0||l&&f&&s(f)?(t===null&&(t=new Fa(i)),c=u?t.fromEquirectangular(a):t.fromCubemap(a),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),a.addEventListener("dispose",r),c.texture):null}}}return a}function s(a){let h=0;const u=6;for(let l=0;l<u;l++)a[l]!==void 0&&h++;return h===u}function r(a){const h=a.target;h.removeEventListener("dispose",r);const u=e.get(h);u!==void 0&&(e.delete(h),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function w1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Dr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function A1(i,e,t,n){const s={},r=new WeakMap;function o(c){const d=c.target;d.index!==null&&e.remove(d.index);for(const p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(c,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function h(c){const d=c.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function u(c){const d=[],f=c.index,p=c.attributes.position;let v=0;if(f!==null){const S=f.array;v=f.version;for(let b=0,y=S.length;b<y;b+=3){const z=S[b+0],I=S[b+1],q=S[b+2];d.push(z,I,I,q,q,z)}}else if(p!==void 0){const S=p.array;v=p.version;for(let b=0,y=S.length/3-1;b<y;b+=3){const z=b+0,I=b+1,q=b+2;d.push(z,I,I,q,q,z)}}else return;const x=new(lf(d)?Bc:Oc)(d,1);x.version=v;const g=r.get(c);g&&e.remove(g),r.set(c,x)}function l(c){const d=r.get(c);if(d){const f=c.index;f!==null&&d.version<f.version&&u(c)}else u(c);return r.get(c)}return{get:a,update:h,getWireframeAttribute:l}}function R1(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function h(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function u(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*o,p),t.update(f,n,p))}function l(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let x=0;for(let g=0;g<p;g++)x+=f[g];t.update(x,n,1)}function c(d,f,p,v){if(p===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<d.length;g++)u(d[g]/o,f[g],v[g]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,p);let g=0;for(let S=0;S<p;S++)g+=f[S]*v[S];t.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=u,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function C1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function P1(i,e,t){const n=new WeakMap,s=new Yt;function r(o,a,h){const u=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=l!==void 0?l.length:0;let d=n.get(a);if(d===void 0||d.count!==c){let A=function(){q.dispose(),n.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let b=0;f===!0&&(b=1),p===!0&&(b=2),v===!0&&(b=3);let y=a.attributes.position.count*b,z=1;y>e.maxTextureSize&&(z=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const I=new Float32Array(y*z*4*c),q=new Fc(I,y,z,c);q.type=Wn,q.needsUpdate=!0;const F=b*4;for(let R=0;R<c;R++){const Y=x[R],ee=g[R],re=S[R],fe=y*z*4*R;for(let oe=0;oe<Y.count;oe++){const ve=oe*F;f===!0&&(s.fromBufferAttribute(Y,oe),I[fe+ve+0]=s.x,I[fe+ve+1]=s.y,I[fe+ve+2]=s.z,I[fe+ve+3]=0),p===!0&&(s.fromBufferAttribute(ee,oe),I[fe+ve+4]=s.x,I[fe+ve+5]=s.y,I[fe+ve+6]=s.z,I[fe+ve+7]=0),v===!0&&(s.fromBufferAttribute(re,oe),I[fe+ve+8]=s.x,I[fe+ve+9]=s.y,I[fe+ve+10]=s.z,I[fe+ve+11]=re.itemSize===4?s.w:1)}}d={count:c,texture:q,size:new Xe(y,z)},n.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<u.length;v++)f+=u[v];const p=a.morphTargetsRelative?1:1-f;h.getUniforms().setValue(i,"morphTargetBaseInfluence",p),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function D1(i,e,t,n){let s=new WeakMap;function r(h){const u=n.render.frame,l=h.geometry,c=e.get(h,l);if(s.get(c)!==u&&(e.update(c),s.set(c,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==u&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,u))),h.isSkinnedMesh){const d=h.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return c}function o(){s=new WeakMap}function a(h){const u=h.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}const kf=new xn,sh=new tl(1,1),Vf=new Fc,Gf=new ff,Hf=new Vc,rh=[],oh=[],ah=new Float32Array(16),lh=new Float32Array(9),ch=new Float32Array(4);function er(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=rh[s];if(r===void 0&&(r=new Float32Array(s),rh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ll(i,e){let t=oh[e];t===void 0&&(t=new Int32Array(e),oh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function I1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function L1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function U1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function z1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function N1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;ch.set(n),i.uniformMatrix2fv(this.addr,!1,ch),an(t,n)}}function F1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;lh.set(n),i.uniformMatrix3fv(this.addr,!1,lh),an(t,n)}}function O1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;ah.set(n),i.uniformMatrix4fv(this.addr,!1,ah),an(t,n)}}function B1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function k1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function V1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function G1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function H1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function W1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function X1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function q1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function j1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(sh.compareFunction=zc,r=sh):r=kf,t.setTexture2D(e||r,s)}function Y1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gf,s)}function Z1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Hf,s)}function J1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Vf,s)}function $1(i){switch(i){case 5126:return I1;case 35664:return L1;case 35665:return U1;case 35666:return z1;case 35674:return N1;case 35675:return F1;case 35676:return O1;case 5124:case 35670:return B1;case 35667:case 35671:return k1;case 35668:case 35672:return V1;case 35669:case 35673:return G1;case 5125:return H1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return j1;case 35679:case 36299:case 36307:return Y1;case 35680:case 36300:case 36308:case 36293:return Z1;case 36289:case 36303:case 36311:case 36292:return J1}}function K1(i,e){i.uniform1fv(this.addr,e)}function Q1(i,e){const t=er(e,this.size,2);i.uniform2fv(this.addr,t)}function eg(i,e){const t=er(e,this.size,3);i.uniform3fv(this.addr,t)}function tg(i,e){const t=er(e,this.size,4);i.uniform4fv(this.addr,t)}function ng(i,e){const t=er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ig(i,e){const t=er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sg(i,e){const t=er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function rg(i,e){i.uniform1iv(this.addr,e)}function og(i,e){i.uniform2iv(this.addr,e)}function ag(i,e){i.uniform3iv(this.addr,e)}function lg(i,e){i.uniform4iv(this.addr,e)}function cg(i,e){i.uniform1uiv(this.addr,e)}function ug(i,e){i.uniform2uiv(this.addr,e)}function hg(i,e){i.uniform3uiv(this.addr,e)}function fg(i,e){i.uniform4uiv(this.addr,e)}function dg(i,e,t){const n=this.cache,s=e.length,r=ll(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||kf,r[o])}function pg(i,e,t){const n=this.cache,s=e.length,r=ll(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Gf,r[o])}function mg(i,e,t){const n=this.cache,s=e.length,r=ll(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Hf,r[o])}function gg(i,e,t){const n=this.cache,s=e.length,r=ll(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Vf,r[o])}function xg(i){switch(i){case 5126:return K1;case 35664:return Q1;case 35665:return eg;case 35666:return tg;case 35674:return ng;case 35675:return ig;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return og;case 35668:case 35672:return ag;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return ug;case 36295:return hg;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}class vg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$1(t.type)}}class _g{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xg(t.type)}}class Mg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Yl=/(\w+)(\])?(\[|\.)?/g;function uh(i,e){i.seq.push(e),i.map[e.id]=e}function Sg(i,e,t){const n=i.name,s=n.length;for(Yl.lastIndex=0;;){const r=Yl.exec(n),o=Yl.lastIndex;let a=r[1];const h=r[2]==="]",u=r[3];if(h&&(a=a|0),u===void 0||u==="["&&o+2===s){uh(t,u===void 0?new vg(a,i,e):new _g(a,i,e));break}else{let c=t.map[a];c===void 0&&(c=new Mg(a),uh(t,c)),t=c}}}class Vo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Sg(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function hh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const yg=37297;let Eg=0;function bg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const fh=new It;function Tg(i){Bt._getMatrix(fh,Bt.workingColorSpace,i);const e=`mat3( ${fh.elements.map(t=>t.toFixed(4))} )`;switch(Bt.getTransfer(i)){case Rr:return[e,"LinearTransferOETF"];case Wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+bg(i.getShaderSource(e),a)}else return r}function wg(i,e){const t=Tg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ag(i,e){let t;switch(e){case Sc:t="Linear";break;case yc:t="Reinhard";break;case Ec:t="Cineon";break;case Ha:t="ACESFilmic";break;case Tc:t="AgX";break;case wc:t="Neutral";break;case bc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Do=new $;function Rg(){Bt.getLuminanceCoefficients(Do);const i=Do.x.toFixed(4),e=Do.y.toFixed(4),t=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function Pg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Dg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function _r(i){return i!==""}function ph(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function dc(i){return i.replace(Ig,Ug)}const Lg=new Map;function Ug(i,e){let t=Lt[e];if(t===void 0){const n=Lg.get(e);if(n!==void 0)t=Lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return dc(t)}const zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gh(i){return i.replace(zg,Ng)}function Ng(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Fg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===vc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===_c?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ci&&(e="SHADOWMAP_TYPE_VSM"),e}function Og(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case os:case as:e="ENVMAP_TYPE_CUBE";break;case Fr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Bg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case as:e="ENVMAP_MODE_REFRACTION";break}return e}function kg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ga:e="ENVMAP_BLENDING_MULTIPLY";break;case jh:e="ENVMAP_BLENDING_MIX";break;case Yh:e="ENVMAP_BLENDING_ADD";break}return e}function Vg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Gg(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const h=Fg(t),u=Og(t),l=Bg(t),c=kg(t),d=Vg(t),f=Cg(t),p=Pg(r),v=s.createProgram();let x,g,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(_r).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(_r).join(`
`),g.length>0&&(g+=`
`)):(x=[xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),g=[xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?Lt.tonemapping_pars_fragment:"",t.toneMapping!==Ai?Ag("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,wg("linearToOutputTexel",t.outputColorSpace),Rg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_r).join(`
`)),o=dc(o),o=ph(o,t),o=mh(o,t),a=dc(a),a=ph(a,t),a=mh(a,t),o=gh(o),a=gh(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const b=S+x+o,y=S+g+a,z=hh(s,s.VERTEX_SHADER,b),I=hh(s,s.FRAGMENT_SHADER,y);s.attachShader(v,z),s.attachShader(v,I),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function q(Y){if(i.debug.checkShaderErrors){const ee=s.getProgramInfoLog(v)||"",re=s.getShaderInfoLog(z)||"",fe=s.getShaderInfoLog(I)||"",oe=ee.trim(),ve=re.trim(),Fe=fe.trim();let pe=!0,we=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(pe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,z,I);else{const Le=dh(s,z,"vertex"),je=dh(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+Y.name+`
Material Type: `+Y.type+`

Program Info Log: `+oe+`
`+Le+`
`+je)}else oe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",oe):(ve===""||Fe==="")&&(we=!1);we&&(Y.diagnostics={runnable:pe,programLog:oe,vertexShader:{log:ve,prefix:x},fragmentShader:{log:Fe,prefix:g}})}s.deleteShader(z),s.deleteShader(I),F=new Vo(s,v),A=Dg(s,v)}let F;this.getUniforms=function(){return F===void 0&&q(this),F};let A;this.getAttributes=function(){return A===void 0&&q(this),A};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(v,yg)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Eg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=z,this.fragmentShader=I,this}let Hg=0;class Wg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Xg(e),t.set(e,n)),n}}class Xg{constructor(e){this.id=Hg++,this.code=e,this.usedTimes=0}}function qg(i,e,t,n,s,r,o){const a=new Ka,h=new Wg,u=new Set,l=[],c=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(A){return u.add(A),A===0?"uv":`uv${A}`}function x(A,R,Y,ee,re){const fe=ee.fog,oe=re.geometry,ve=A.isMeshStandardMaterial?ee.environment:null,Fe=(A.isMeshStandardMaterial?t:e).get(A.envMap||ve),pe=Fe&&Fe.mapping===Fr?Fe.image.height:null,we=p[A.type];A.precision!==null&&(f=s.getMaxPrecision(A.precision),f!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",f,"instead."));const Le=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,je=Le!==void 0?Le.length:0;let Pe=0;oe.morphAttributes.position!==void 0&&(Pe=1),oe.morphAttributes.normal!==void 0&&(Pe=2),oe.morphAttributes.color!==void 0&&(Pe=3);let He,it,Ce,le;if(we){const Te=ei[we];He=Te.vertexShader,it=Te.fragmentShader}else He=A.vertexShader,it=A.fragmentShader,h.update(A),Ce=h.getVertexShaderID(A),le=h.getFragmentShaderID(A);const ce=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),Me=re.isInstancedMesh===!0,Ae=re.isBatchedMesh===!0,st=!!A.map,Et=!!A.matcap,J=!!Fe,Ue=!!A.aoMap,Ee=!!A.lightMap,be=!!A.bumpMap,Re=!!A.normalMap,ze=!!A.displacementMap,Ve=!!A.emissiveMap,Ye=!!A.metalnessMap,mt=!!A.roughnessMap,vt=A.anisotropy>0,k=A.clearcoat>0,C=A.dispersion>0,de=A.iridescence>0,G=A.sheen>0,me=A.transmission>0,ne=vt&&!!A.anisotropyMap,Be=k&&!!A.clearcoatMap,E=k&&!!A.clearcoatNormalMap,N=k&&!!A.clearcoatRoughnessMap,W=de&&!!A.iridescenceMap,P=de&&!!A.iridescenceThicknessMap,O=G&&!!A.sheenColorMap,ie=G&&!!A.sheenRoughnessMap,K=!!A.specularMap,ae=!!A.specularColorMap,m=!!A.specularIntensityMap,_=me&&!!A.transmissionMap,T=me&&!!A.thicknessMap,D=!!A.gradientMap,V=!!A.alphaMap,U=A.alphaTest>0,X=!!A.alphaHash,H=!!A.extensions;let te=Ai;A.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(te=i.toneMapping);const ge={shaderID:we,shaderType:A.type,shaderName:A.name,vertexShader:He,fragmentShader:it,defines:A.defines,customVertexShaderID:Ce,customFragmentShaderID:le,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:f,batching:Ae,batchingColor:Ae&&re._colorsTexture!==null,instancing:Me,instancingColor:Me&&re.instanceColor!==null,instancingMorph:Me&&re.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Gi,alphaToCoverage:!!A.alphaToCoverage,map:st,matcap:Et,envMap:J,envMapMode:J&&Fe.mapping,envMapCubeUVHeight:pe,aoMap:Ue,lightMap:Ee,bumpMap:be,normalMap:Re,displacementMap:d&&ze,emissiveMap:Ve,normalMapObjectSpace:Re&&A.normalMapType===Kh,normalMapTangentSpace:Re&&A.normalMapType===Or,metalnessMap:Ye,roughnessMap:mt,anisotropy:vt,anisotropyMap:ne,clearcoat:k,clearcoatMap:Be,clearcoatNormalMap:E,clearcoatRoughnessMap:N,dispersion:C,iridescence:de,iridescenceMap:W,iridescenceThicknessMap:P,sheen:G,sheenColorMap:O,sheenRoughnessMap:ie,specularMap:K,specularColorMap:ae,specularIntensityMap:m,transmission:me,transmissionMap:_,thicknessMap:T,gradientMap:D,opaque:A.transparent===!1&&A.blending===is&&A.alphaToCoverage===!1,alphaMap:V,alphaTest:U,alphaHash:X,combine:A.combine,mapUv:st&&v(A.map.channel),aoMapUv:Ue&&v(A.aoMap.channel),lightMapUv:Ee&&v(A.lightMap.channel),bumpMapUv:be&&v(A.bumpMap.channel),normalMapUv:Re&&v(A.normalMap.channel),displacementMapUv:ze&&v(A.displacementMap.channel),emissiveMapUv:Ve&&v(A.emissiveMap.channel),metalnessMapUv:Ye&&v(A.metalnessMap.channel),roughnessMapUv:mt&&v(A.roughnessMap.channel),anisotropyMapUv:ne&&v(A.anisotropyMap.channel),clearcoatMapUv:Be&&v(A.clearcoatMap.channel),clearcoatNormalMapUv:E&&v(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&v(A.clearcoatRoughnessMap.channel),iridescenceMapUv:W&&v(A.iridescenceMap.channel),iridescenceThicknessMapUv:P&&v(A.iridescenceThicknessMap.channel),sheenColorMapUv:O&&v(A.sheenColorMap.channel),sheenRoughnessMapUv:ie&&v(A.sheenRoughnessMap.channel),specularMapUv:K&&v(A.specularMap.channel),specularColorMapUv:ae&&v(A.specularColorMap.channel),specularIntensityMapUv:m&&v(A.specularIntensityMap.channel),transmissionMapUv:_&&v(A.transmissionMap.channel),thicknessMapUv:T&&v(A.thicknessMap.channel),alphaMapUv:V&&v(A.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(Re||vt),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:re.isPoints===!0&&!!oe.attributes.uv&&(st||V),fog:!!fe,useFog:A.fog===!0,fogExp2:!!fe&&fe.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:De,skinning:re.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:je,morphTextureStride:Pe,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&Y.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:st&&A.map.isVideoTexture===!0&&Bt.getTransfer(A.map.colorSpace)===Wt,decodeVideoTextureEmissive:Ve&&A.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(A.emissiveMap.colorSpace)===Wt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===kt,flipSided:A.side===gn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:H&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(H&&A.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return ge.vertexUv1s=u.has(1),ge.vertexUv2s=u.has(2),ge.vertexUv3s=u.has(3),u.clear(),ge}function g(A){const R=[];if(A.shaderID?R.push(A.shaderID):(R.push(A.customVertexShaderID),R.push(A.customFragmentShaderID)),A.defines!==void 0)for(const Y in A.defines)R.push(Y),R.push(A.defines[Y]);return A.isRawShaderMaterial===!1&&(S(R,A),b(R,A),R.push(i.outputColorSpace)),R.push(A.customProgramCacheKey),R.join()}function S(A,R){A.push(R.precision),A.push(R.outputColorSpace),A.push(R.envMapMode),A.push(R.envMapCubeUVHeight),A.push(R.mapUv),A.push(R.alphaMapUv),A.push(R.lightMapUv),A.push(R.aoMapUv),A.push(R.bumpMapUv),A.push(R.normalMapUv),A.push(R.displacementMapUv),A.push(R.emissiveMapUv),A.push(R.metalnessMapUv),A.push(R.roughnessMapUv),A.push(R.anisotropyMapUv),A.push(R.clearcoatMapUv),A.push(R.clearcoatNormalMapUv),A.push(R.clearcoatRoughnessMapUv),A.push(R.iridescenceMapUv),A.push(R.iridescenceThicknessMapUv),A.push(R.sheenColorMapUv),A.push(R.sheenRoughnessMapUv),A.push(R.specularMapUv),A.push(R.specularColorMapUv),A.push(R.specularIntensityMapUv),A.push(R.transmissionMapUv),A.push(R.thicknessMapUv),A.push(R.combine),A.push(R.fogExp2),A.push(R.sizeAttenuation),A.push(R.morphTargetsCount),A.push(R.morphAttributeCount),A.push(R.numDirLights),A.push(R.numPointLights),A.push(R.numSpotLights),A.push(R.numSpotLightMaps),A.push(R.numHemiLights),A.push(R.numRectAreaLights),A.push(R.numDirLightShadows),A.push(R.numPointLightShadows),A.push(R.numSpotLightShadows),A.push(R.numSpotLightShadowsWithMaps),A.push(R.numLightProbes),A.push(R.shadowMapType),A.push(R.toneMapping),A.push(R.numClippingPlanes),A.push(R.numClipIntersection),A.push(R.depthPacking)}function b(A,R){a.disableAll(),R.supportsVertexTextures&&a.enable(0),R.instancing&&a.enable(1),R.instancingColor&&a.enable(2),R.instancingMorph&&a.enable(3),R.matcap&&a.enable(4),R.envMap&&a.enable(5),R.normalMapObjectSpace&&a.enable(6),R.normalMapTangentSpace&&a.enable(7),R.clearcoat&&a.enable(8),R.iridescence&&a.enable(9),R.alphaTest&&a.enable(10),R.vertexColors&&a.enable(11),R.vertexAlphas&&a.enable(12),R.vertexUv1s&&a.enable(13),R.vertexUv2s&&a.enable(14),R.vertexUv3s&&a.enable(15),R.vertexTangents&&a.enable(16),R.anisotropy&&a.enable(17),R.alphaHash&&a.enable(18),R.batching&&a.enable(19),R.dispersion&&a.enable(20),R.batchingColor&&a.enable(21),R.gradientMap&&a.enable(22),A.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),A.push(a.mask)}function y(A){const R=p[A.type];let Y;if(R){const ee=ei[R];Y=ni.clone(ee.uniforms)}else Y=A.uniforms;return Y}function z(A,R){let Y;for(let ee=0,re=l.length;ee<re;ee++){const fe=l[ee];if(fe.cacheKey===R){Y=fe,++Y.usedTimes;break}}return Y===void 0&&(Y=new Gg(i,R,A,r),l.push(Y)),Y}function I(A){if(--A.usedTimes===0){const R=l.indexOf(A);l[R]=l[l.length-1],l.pop(),A.destroy()}}function q(A){h.remove(A)}function F(){h.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:y,acquireProgram:z,releaseProgram:I,releaseShaderCache:q,programs:l,dispose:F}}function jg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Yg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function vh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _h(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(c,d,f,p,v,x){let g=i[e];return g===void 0?(g={id:c.id,object:c,geometry:d,material:f,groupOrder:p,renderOrder:c.renderOrder,z:v,group:x},i[e]=g):(g.id=c.id,g.object=c,g.geometry=d,g.material=f,g.groupOrder=p,g.renderOrder=c.renderOrder,g.z=v,g.group=x),e++,g}function a(c,d,f,p,v,x){const g=o(c,d,f,p,v,x);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):t.push(g)}function h(c,d,f,p,v,x){const g=o(c,d,f,p,v,x);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):t.unshift(g)}function u(c,d){t.length>1&&t.sort(c||Yg),n.length>1&&n.sort(d||vh),s.length>1&&s.sort(d||vh)}function l(){for(let c=e,d=i.length;c<d;c++){const f=i[c];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:l,sort:u}}function Zg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new _h,i.set(n,[o])):s>=r.length?(o=new _h,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Jg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new St};break;case"SpotLight":t={position:new $,direction:new $,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new St,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new St,groundColor:new St};break;case"RectAreaLight":t={color:new St,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function $g(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Kg=0;function Qg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ex(i){const e=new Jg,t=$g(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new $);const s=new $,r=new Ft,o=new Ft;function a(u){let l=0,c=0,d=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let f=0,p=0,v=0,x=0,g=0,S=0,b=0,y=0,z=0,I=0,q=0;u.sort(Qg);for(let A=0,R=u.length;A<R;A++){const Y=u[A],ee=Y.color,re=Y.intensity,fe=Y.distance,oe=Y.shadow&&Y.shadow.map?Y.shadow.map.texture:null;if(Y.isAmbientLight)l+=ee.r*re,c+=ee.g*re,d+=ee.b*re;else if(Y.isLightProbe){for(let ve=0;ve<9;ve++)n.probe[ve].addScaledVector(Y.sh.coefficients[ve],re);q++}else if(Y.isDirectionalLight){const ve=e.get(Y);if(ve.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){const Fe=Y.shadow,pe=t.get(Y);pe.shadowIntensity=Fe.intensity,pe.shadowBias=Fe.bias,pe.shadowNormalBias=Fe.normalBias,pe.shadowRadius=Fe.radius,pe.shadowMapSize=Fe.mapSize,n.directionalShadow[f]=pe,n.directionalShadowMap[f]=oe,n.directionalShadowMatrix[f]=Y.shadow.matrix,S++}n.directional[f]=ve,f++}else if(Y.isSpotLight){const ve=e.get(Y);ve.position.setFromMatrixPosition(Y.matrixWorld),ve.color.copy(ee).multiplyScalar(re),ve.distance=fe,ve.coneCos=Math.cos(Y.angle),ve.penumbraCos=Math.cos(Y.angle*(1-Y.penumbra)),ve.decay=Y.decay,n.spot[v]=ve;const Fe=Y.shadow;if(Y.map&&(n.spotLightMap[z]=Y.map,z++,Fe.updateMatrices(Y),Y.castShadow&&I++),n.spotLightMatrix[v]=Fe.matrix,Y.castShadow){const pe=t.get(Y);pe.shadowIntensity=Fe.intensity,pe.shadowBias=Fe.bias,pe.shadowNormalBias=Fe.normalBias,pe.shadowRadius=Fe.radius,pe.shadowMapSize=Fe.mapSize,n.spotShadow[v]=pe,n.spotShadowMap[v]=oe,y++}v++}else if(Y.isRectAreaLight){const ve=e.get(Y);ve.color.copy(ee).multiplyScalar(re),ve.halfWidth.set(Y.width*.5,0,0),ve.halfHeight.set(0,Y.height*.5,0),n.rectArea[x]=ve,x++}else if(Y.isPointLight){const ve=e.get(Y);if(ve.color.copy(Y.color).multiplyScalar(Y.intensity),ve.distance=Y.distance,ve.decay=Y.decay,Y.castShadow){const Fe=Y.shadow,pe=t.get(Y);pe.shadowIntensity=Fe.intensity,pe.shadowBias=Fe.bias,pe.shadowNormalBias=Fe.normalBias,pe.shadowRadius=Fe.radius,pe.shadowMapSize=Fe.mapSize,pe.shadowCameraNear=Fe.camera.near,pe.shadowCameraFar=Fe.camera.far,n.pointShadow[p]=pe,n.pointShadowMap[p]=oe,n.pointShadowMatrix[p]=Y.shadow.matrix,b++}n.point[p]=ve,p++}else if(Y.isHemisphereLight){const ve=e.get(Y);ve.skyColor.copy(Y.color).multiplyScalar(re),ve.groundColor.copy(Y.groundColor).multiplyScalar(re),n.hemi[g]=ve,g++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=d;const F=n.hash;(F.directionalLength!==f||F.pointLength!==p||F.spotLength!==v||F.rectAreaLength!==x||F.hemiLength!==g||F.numDirectionalShadows!==S||F.numPointShadows!==b||F.numSpotShadows!==y||F.numSpotMaps!==z||F.numLightProbes!==q)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=x,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+z-I,n.spotLightMap.length=z,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=q,F.directionalLength=f,F.pointLength=p,F.spotLength=v,F.rectAreaLength=x,F.hemiLength=g,F.numDirectionalShadows=S,F.numPointShadows=b,F.numSpotShadows=y,F.numSpotMaps=z,F.numLightProbes=q,n.version=Kg++)}function h(u,l){let c=0,d=0,f=0,p=0,v=0;const x=l.matrixWorldInverse;for(let g=0,S=u.length;g<S;g++){const b=u[g];if(b.isDirectionalLight){const y=n.directional[c];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),c++}else if(b.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),f++}else if(b.isRectAreaLight){const y=n.rectArea[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(b.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),d++}else if(b.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(x),v++}}}return{setup:a,setupView:h,state:n}}function Mh(i){const e=new ex(i),t=[],n=[];function s(l){u.camera=l,t.length=0,n.length=0}function r(l){t.push(l)}function o(l){n.push(l)}function a(){e.setup(t)}function h(l){e.setupView(t,l)}const u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function tx(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Mh(i),e.set(s,[a])):r>=o.length?(a=new Mh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const nx=`void main() {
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
}`;function sx(i,e,t){let n=new el;const s=new Xe,r=new Xe,o=new Yt,a=new Uf({depthPacking:$h}),h=new zf,u={},l=t.maxTextureSize,c={[pi]:gn,[gn]:pi,[kt]:kt},d=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:nx,fragmentShader:ix}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Nt;p.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Je(p,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vc;let g=this.type;this.render=function(I,q,F){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||I.length===0)return;const A=i.getRenderTarget(),R=i.getActiveCubeFace(),Y=i.getActiveMipmapLevel(),ee=i.state;ee.setBlending(dn),ee.buffers.depth.getReversed()===!0?ee.buffers.color.setClear(0,0,0,0):ee.buffers.color.setClear(1,1,1,1),ee.buffers.depth.setTest(!0),ee.setScissorTest(!1);const re=g!==ci&&this.type===ci,fe=g===ci&&this.type!==ci;for(let oe=0,ve=I.length;oe<ve;oe++){const Fe=I[oe],pe=Fe.shadow;if(pe===void 0){console.warn("THREE.WebGLShadowMap:",Fe,"has no shadow.");continue}if(pe.autoUpdate===!1&&pe.needsUpdate===!1)continue;s.copy(pe.mapSize);const we=pe.getFrameExtents();if(s.multiply(we),r.copy(pe.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/we.x),s.x=r.x*we.x,pe.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/we.y),s.y=r.y*we.y,pe.mapSize.y=r.y)),pe.map===null||re===!0||fe===!0){const je=this.type!==ci?{minFilter:Sn,magFilter:Sn}:{};pe.map!==null&&pe.map.dispose(),pe.map=new bn(s.x,s.y,je),pe.map.texture.name=Fe.name+".shadowMap",pe.camera.updateProjectionMatrix()}i.setRenderTarget(pe.map),i.clear();const Le=pe.getViewportCount();for(let je=0;je<Le;je++){const Pe=pe.getViewport(je);o.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),ee.viewport(o),pe.updateMatrices(Fe,je),n=pe.getFrustum(),y(q,F,pe.camera,Fe,this.type)}pe.isPointLightShadow!==!0&&this.type===ci&&S(pe,F),pe.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(A,R,Y)};function S(I,q){const F=e.update(v);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new bn(s.x,s.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(q,null,F,d,v,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(q,null,F,f,v,null)}function b(I,q,F,A){let R=null;const Y=F.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(Y!==void 0)R=Y;else if(R=F.isPointLight===!0?h:a,i.localClippingEnabled&&q.clipShadows===!0&&Array.isArray(q.clippingPlanes)&&q.clippingPlanes.length!==0||q.displacementMap&&q.displacementScale!==0||q.alphaMap&&q.alphaTest>0||q.map&&q.alphaTest>0||q.alphaToCoverage===!0){const ee=R.uuid,re=q.uuid;let fe=u[ee];fe===void 0&&(fe={},u[ee]=fe);let oe=fe[re];oe===void 0&&(oe=R.clone(),fe[re]=oe,q.addEventListener("dispose",z)),R=oe}if(R.visible=q.visible,R.wireframe=q.wireframe,A===ci?R.side=q.shadowSide!==null?q.shadowSide:q.side:R.side=q.shadowSide!==null?q.shadowSide:c[q.side],R.alphaMap=q.alphaMap,R.alphaTest=q.alphaToCoverage===!0?.5:q.alphaTest,R.map=q.map,R.clipShadows=q.clipShadows,R.clippingPlanes=q.clippingPlanes,R.clipIntersection=q.clipIntersection,R.displacementMap=q.displacementMap,R.displacementScale=q.displacementScale,R.displacementBias=q.displacementBias,R.wireframeLinewidth=q.wireframeLinewidth,R.linewidth=q.linewidth,F.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const ee=i.properties.get(R);ee.light=F}return R}function y(I,q,F,A,R){if(I.visible===!1)return;if(I.layers.test(q.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&R===ci)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,I.matrixWorld);const re=e.update(I),fe=I.material;if(Array.isArray(fe)){const oe=re.groups;for(let ve=0,Fe=oe.length;ve<Fe;ve++){const pe=oe[ve],we=fe[pe.materialIndex];if(we&&we.visible){const Le=b(I,we,A,R);I.onBeforeShadow(i,I,q,F,re,Le,pe),i.renderBufferDirect(F,null,re,Le,I,pe),I.onAfterShadow(i,I,q,F,re,Le,pe)}}}else if(fe.visible){const oe=b(I,fe,A,R);I.onBeforeShadow(i,I,q,F,re,oe,null),i.renderBufferDirect(F,null,re,oe,I,null),I.onAfterShadow(i,I,q,F,re,oe,null)}}const ee=I.children;for(let re=0,fe=ee.length;re<fe;re++)y(ee[re],q,F,A,R)}function z(I){I.target.removeEventListener("dispose",z);for(const F in u){const A=u[F],R=I.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}const rx={[Yo]:Zo,[Jo]:Qo,[$o]:ea,[rs]:Ko,[Zo]:Yo,[Qo]:Jo,[ea]:$o,[Ko]:rs};function ox(i,e){function t(){let _=!1;const T=new Yt;let D=null;const V=new Yt(0,0,0,0);return{setMask:function(U){D!==U&&!_&&(i.colorMask(U,U,U,U),D=U)},setLocked:function(U){_=U},setClear:function(U,X,H,te,ge){ge===!0&&(U*=te,X*=te,H*=te),T.set(U,X,H,te),V.equals(T)===!1&&(i.clearColor(U,X,H,te),V.copy(T))},reset:function(){_=!1,D=null,V.set(-1,0,0,0)}}}function n(){let _=!1,T=!1,D=null,V=null,U=null;return{setReversed:function(X){if(T!==X){const H=e.get("EXT_clip_control");X?H.clipControlEXT(H.LOWER_LEFT_EXT,H.ZERO_TO_ONE_EXT):H.clipControlEXT(H.LOWER_LEFT_EXT,H.NEGATIVE_ONE_TO_ONE_EXT),T=X;const te=U;U=null,this.setClear(te)}},getReversed:function(){return T},setTest:function(X){X?ce(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(X){D!==X&&!_&&(i.depthMask(X),D=X)},setFunc:function(X){if(T&&(X=rx[X]),V!==X){switch(X){case Yo:i.depthFunc(i.NEVER);break;case Zo:i.depthFunc(i.ALWAYS);break;case Jo:i.depthFunc(i.LESS);break;case rs:i.depthFunc(i.LEQUAL);break;case $o:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case Qo:i.depthFunc(i.GREATER);break;case ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}V=X}},setLocked:function(X){_=X},setClear:function(X){U!==X&&(T&&(X=1-X),i.clearDepth(X),U=X)},reset:function(){_=!1,D=null,V=null,U=null,T=!1}}}function s(){let _=!1,T=null,D=null,V=null,U=null,X=null,H=null,te=null,ge=null;return{setTest:function(Te){_||(Te?ce(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(Te){T!==Te&&!_&&(i.stencilMask(Te),T=Te)},setFunc:function(Te,ke,nt){(D!==Te||V!==ke||U!==nt)&&(i.stencilFunc(Te,ke,nt),D=Te,V=ke,U=nt)},setOp:function(Te,ke,nt){(X!==Te||H!==ke||te!==nt)&&(i.stencilOp(Te,ke,nt),X=Te,H=ke,te=nt)},setLocked:function(Te){_=Te},setClear:function(Te){ge!==Te&&(i.clearStencil(Te),ge=Te)},reset:function(){_=!1,T=null,D=null,V=null,U=null,X=null,H=null,te=null,ge=null}}}const r=new t,o=new n,a=new s,h=new WeakMap,u=new WeakMap;let l={},c={},d=new WeakMap,f=[],p=null,v=!1,x=null,g=null,S=null,b=null,y=null,z=null,I=null,q=new St(0,0,0),F=0,A=!1,R=null,Y=null,ee=null,re=null,fe=null;const oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ve=!1,Fe=0;const pe=i.getParameter(i.VERSION);pe.indexOf("WebGL")!==-1?(Fe=parseFloat(/^WebGL (\d)/.exec(pe)[1]),ve=Fe>=1):pe.indexOf("OpenGL ES")!==-1&&(Fe=parseFloat(/^OpenGL ES (\d)/.exec(pe)[1]),ve=Fe>=2);let we=null,Le={};const je=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),He=new Yt().fromArray(je),it=new Yt().fromArray(Pe);function Ce(_,T,D,V){const U=new Uint8Array(4),X=i.createTexture();i.bindTexture(_,X),i.texParameteri(_,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(_,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let H=0;H<D;H++)_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY?i.texImage3D(T,0,i.RGBA,1,1,V,0,i.RGBA,i.UNSIGNED_BYTE,U):i.texImage2D(T+H,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,U);return X}const le={};le[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(rs),be(!1),Re(ic),ce(i.CULL_FACE),Ue(dn);function ce(_){l[_]!==!0&&(i.enable(_),l[_]=!0)}function De(_){l[_]!==!1&&(i.disable(_),l[_]=!1)}function Me(_,T){return c[_]!==T?(i.bindFramebuffer(_,T),c[_]=T,_===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=T),_===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=T),!0):!1}function Ae(_,T){let D=f,V=!1;if(_){D=d.get(T),D===void 0&&(D=[],d.set(T,D));const U=_.textures;if(D.length!==U.length||D[0]!==i.COLOR_ATTACHMENT0){for(let X=0,H=U.length;X<H;X++)D[X]=i.COLOR_ATTACHMENT0+X;D.length=U.length,V=!0}}else D[0]!==i.BACK&&(D[0]=i.BACK,V=!0);V&&i.drawBuffers(D)}function st(_){return p!==_?(i.useProgram(_),p=_,!0):!1}const Et={[Hn]:i.FUNC_ADD,[Lh]:i.FUNC_SUBTRACT,[Uh]:i.FUNC_REVERSE_SUBTRACT};Et[zh]=i.MIN,Et[Nh]=i.MAX;const J={[Ns]:i.ZERO,[Fh]:i.ONE,[Oh]:i.SRC_COLOR,[Wo]:i.SRC_ALPHA,[Gh]:i.SRC_ALPHA_SATURATE,[jo]:i.DST_COLOR,[qo]:i.DST_ALPHA,[Bh]:i.ONE_MINUS_SRC_COLOR,[Xo]:i.ONE_MINUS_SRC_ALPHA,[Vh]:i.ONE_MINUS_DST_COLOR,[kh]:i.ONE_MINUS_DST_ALPHA,[Hh]:i.CONSTANT_COLOR,[Wh]:i.ONE_MINUS_CONSTANT_COLOR,[Xh]:i.CONSTANT_ALPHA,[qh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ue(_,T,D,V,U,X,H,te,ge,Te){if(_===dn){v===!0&&(De(i.BLEND),v=!1);return}if(v===!1&&(ce(i.BLEND),v=!0),_!==Mc){if(_!==x||Te!==A){if((g!==Hn||y!==Hn)&&(i.blendEquation(i.FUNC_ADD),g=Hn,y=Hn),Te)switch(_){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ho:i.blendFunc(i.ONE,i.ONE);break;case sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",_);break}else switch(_){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ho:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",_);break}S=null,b=null,z=null,I=null,q.set(0,0,0),F=0,x=_,A=Te}return}U=U||T,X=X||D,H=H||V,(T!==g||U!==y)&&(i.blendEquationSeparate(Et[T],Et[U]),g=T,y=U),(D!==S||V!==b||X!==z||H!==I)&&(i.blendFuncSeparate(J[D],J[V],J[X],J[H]),S=D,b=V,z=X,I=H),(te.equals(q)===!1||ge!==F)&&(i.blendColor(te.r,te.g,te.b,ge),q.copy(te),F=ge),x=_,A=!1}function Ee(_,T){_.side===kt?De(i.CULL_FACE):ce(i.CULL_FACE);let D=_.side===gn;T&&(D=!D),be(D),_.blending===is&&_.transparent===!1?Ue(dn):Ue(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),o.setFunc(_.depthFunc),o.setTest(_.depthTest),o.setMask(_.depthWrite),r.setMask(_.colorWrite);const V=_.stencilWrite;a.setTest(V),V&&(a.setMask(_.stencilWriteMask),a.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),a.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),Ve(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(_){R!==_&&(_?i.frontFace(i.CW):i.frontFace(i.CCW),R=_)}function Re(_){_!==Dh?(ce(i.CULL_FACE),_!==Y&&(_===ic?i.cullFace(i.BACK):_===Ih?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),Y=_}function ze(_){_!==ee&&(ve&&i.lineWidth(_),ee=_)}function Ve(_,T,D){_?(ce(i.POLYGON_OFFSET_FILL),(re!==T||fe!==D)&&(i.polygonOffset(T,D),re=T,fe=D)):De(i.POLYGON_OFFSET_FILL)}function Ye(_){_?ce(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function mt(_){_===void 0&&(_=i.TEXTURE0+oe-1),we!==_&&(i.activeTexture(_),we=_)}function vt(_,T,D){D===void 0&&(we===null?D=i.TEXTURE0+oe-1:D=we);let V=Le[D];V===void 0&&(V={type:void 0,texture:void 0},Le[D]=V),(V.type!==_||V.texture!==T)&&(we!==D&&(i.activeTexture(D),we=D),i.bindTexture(_,T||le[_]),V.type=_,V.texture=T)}function k(){const _=Le[we];_!==void 0&&_.type!==void 0&&(i.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function de(){try{i.compressedTexImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function G(){try{i.texSubImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function me(){try{i.texSubImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function Be(){try{i.compressedTexSubImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function E(){try{i.texStorage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function N(){try{i.texStorage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function W(){try{i.texImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function P(){try{i.texImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function O(_){He.equals(_)===!1&&(i.scissor(_.x,_.y,_.z,_.w),He.copy(_))}function ie(_){it.equals(_)===!1&&(i.viewport(_.x,_.y,_.z,_.w),it.copy(_))}function K(_,T){let D=u.get(T);D===void 0&&(D=new WeakMap,u.set(T,D));let V=D.get(_);V===void 0&&(V=i.getUniformBlockIndex(T,_.name),D.set(_,V))}function ae(_,T){const V=u.get(T).get(_);h.get(T)!==V&&(i.uniformBlockBinding(T,V,_.__bindingPointIndex),h.set(T,V))}function m(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},we=null,Le={},c={},d=new WeakMap,f=[],p=null,v=!1,x=null,g=null,S=null,b=null,y=null,z=null,I=null,q=new St(0,0,0),F=0,A=!1,R=null,Y=null,ee=null,re=null,fe=null,He.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:De,bindFramebuffer:Me,drawBuffers:Ae,useProgram:st,setBlending:Ue,setMaterial:Ee,setFlipSided:be,setCullFace:Re,setLineWidth:ze,setPolygonOffset:Ve,setScissorTest:Ye,activeTexture:mt,bindTexture:vt,unbindTexture:k,compressedTexImage2D:C,compressedTexImage3D:de,texImage2D:W,texImage3D:P,updateUBOMapping:K,uniformBlockBinding:ae,texStorage2D:E,texStorage3D:N,texSubImage2D:G,texSubImage3D:me,compressedTexSubImage2D:ne,compressedTexSubImage3D:Be,scissor:O,viewport:ie,reset:m}}function ax(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Xe,l=new WeakMap;let c;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(k,C){return f?new OffscreenCanvas(k,C):Ia("canvas")}function v(k,C,de){let G=1;const me=vt(k);if((me.width>de||me.height>de)&&(G=de/Math.max(me.width,me.height)),G<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const ne=Math.floor(G*me.width),Be=Math.floor(G*me.height);c===void 0&&(c=p(ne,Be));const E=C?p(ne,Be):c;return E.width=ne,E.height=Be,E.getContext("2d").drawImage(k,0,0,ne,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+ne+"x"+Be+")."),E}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),k;return k}function x(k){return k.generateMipmaps}function g(k){i.generateMipmap(k)}function S(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(k,C,de,G,me=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let ne=C;if(C===i.RED&&(de===i.FLOAT&&(ne=i.R32F),de===i.HALF_FLOAT&&(ne=i.R16F),de===i.UNSIGNED_BYTE&&(ne=i.R8)),C===i.RED_INTEGER&&(de===i.UNSIGNED_BYTE&&(ne=i.R8UI),de===i.UNSIGNED_SHORT&&(ne=i.R16UI),de===i.UNSIGNED_INT&&(ne=i.R32UI),de===i.BYTE&&(ne=i.R8I),de===i.SHORT&&(ne=i.R16I),de===i.INT&&(ne=i.R32I)),C===i.RG&&(de===i.FLOAT&&(ne=i.RG32F),de===i.HALF_FLOAT&&(ne=i.RG16F),de===i.UNSIGNED_BYTE&&(ne=i.RG8)),C===i.RG_INTEGER&&(de===i.UNSIGNED_BYTE&&(ne=i.RG8UI),de===i.UNSIGNED_SHORT&&(ne=i.RG16UI),de===i.UNSIGNED_INT&&(ne=i.RG32UI),de===i.BYTE&&(ne=i.RG8I),de===i.SHORT&&(ne=i.RG16I),de===i.INT&&(ne=i.RG32I)),C===i.RGB_INTEGER&&(de===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),de===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),de===i.UNSIGNED_INT&&(ne=i.RGB32UI),de===i.BYTE&&(ne=i.RGB8I),de===i.SHORT&&(ne=i.RGB16I),de===i.INT&&(ne=i.RGB32I)),C===i.RGBA_INTEGER&&(de===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),de===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),de===i.UNSIGNED_INT&&(ne=i.RGBA32UI),de===i.BYTE&&(ne=i.RGBA8I),de===i.SHORT&&(ne=i.RGBA16I),de===i.INT&&(ne=i.RGBA32I)),C===i.RGB&&(de===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),de===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),C===i.RGBA){const Be=me?Rr:Bt.getTransfer(G);de===i.FLOAT&&(ne=i.RGBA32F),de===i.HALF_FLOAT&&(ne=i.RGBA16F),de===i.UNSIGNED_BYTE&&(ne=Be===Wt?i.SRGB8_ALPHA8:i.RGBA8),de===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),de===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function y(k,C){let de;return k?C===null||C===Vi||C===ls?de=i.DEPTH24_STENCIL8:C===Wn?de=i.DEPTH32F_STENCIL8:C===Ws&&(de=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Vi||C===ls?de=i.DEPTH_COMPONENT24:C===Wn?de=i.DEPTH_COMPONENT32F:C===Ws&&(de=i.DEPTH_COMPONENT16),de}function z(k,C){return x(k)===!0||k.isFramebufferTexture&&k.minFilter!==Sn&&k.minFilter!==Bn?Math.log2(Math.max(C.width,C.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?C.mipmaps.length:1}function I(k){const C=k.target;C.removeEventListener("dispose",I),F(C),C.isVideoTexture&&l.delete(C)}function q(k){const C=k.target;C.removeEventListener("dispose",q),R(C)}function F(k){const C=n.get(k);if(C.__webglInit===void 0)return;const de=k.source,G=d.get(de);if(G){const me=G[C.__cacheKey];me.usedTimes--,me.usedTimes===0&&A(k),Object.keys(G).length===0&&d.delete(de)}n.remove(k)}function A(k){const C=n.get(k);i.deleteTexture(C.__webglTexture);const de=k.source,G=d.get(de);delete G[C.__cacheKey],o.memory.textures--}function R(k){const C=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(C.__webglFramebuffer[G]))for(let me=0;me<C.__webglFramebuffer[G].length;me++)i.deleteFramebuffer(C.__webglFramebuffer[G][me]);else i.deleteFramebuffer(C.__webglFramebuffer[G]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[G])}else{if(Array.isArray(C.__webglFramebuffer))for(let G=0;G<C.__webglFramebuffer.length;G++)i.deleteFramebuffer(C.__webglFramebuffer[G]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let G=0;G<C.__webglColorRenderbuffer.length;G++)C.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[G]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const de=k.textures;for(let G=0,me=de.length;G<me;G++){const ne=n.get(de[G]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(de[G])}n.remove(k)}let Y=0;function ee(){Y=0}function re(){const k=Y;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),Y+=1,k}function fe(k){const C=[];return C.push(k.wrapS),C.push(k.wrapT),C.push(k.wrapR||0),C.push(k.magFilter),C.push(k.minFilter),C.push(k.anisotropy),C.push(k.internalFormat),C.push(k.format),C.push(k.type),C.push(k.generateMipmaps),C.push(k.premultiplyAlpha),C.push(k.flipY),C.push(k.unpackAlignment),C.push(k.colorSpace),C.join()}function oe(k,C){const de=n.get(k);if(k.isVideoTexture&&Ye(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&de.__version!==k.version){const G=k.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(de,k,C);return}}else k.isExternalTexture&&(de.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,de.__webglTexture,i.TEXTURE0+C)}function ve(k,C){const de=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&de.__version!==k.version){le(de,k,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,de.__webglTexture,i.TEXTURE0+C)}function Fe(k,C){const de=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&de.__version!==k.version){le(de,k,C);return}t.bindTexture(i.TEXTURE_3D,de.__webglTexture,i.TEXTURE0+C)}function pe(k,C){const de=n.get(k);if(k.version>0&&de.__version!==k.version){ce(de,k,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture,i.TEXTURE0+C)}const we={[Tn]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[na]:i.MIRRORED_REPEAT},Le={[Sn]:i.NEAREST,[Zh]:i.NEAREST_MIPMAP_NEAREST,[xr]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[Bo]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},je={[Qh]:i.NEVER,[of]:i.ALWAYS,[ef]:i.LESS,[zc]:i.LEQUAL,[tf]:i.EQUAL,[rf]:i.GEQUAL,[nf]:i.GREATER,[sf]:i.NOTEQUAL};function Pe(k,C){if(C.type===Wn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Bn||C.magFilter===Bo||C.magFilter===xr||C.magFilter===Ti||C.minFilter===Bn||C.minFilter===Bo||C.minFilter===xr||C.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,we[C.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,we[C.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,we[C.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,Le[C.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,Le[C.minFilter]),C.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,je[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Sn||C.minFilter!==xr&&C.minFilter!==Ti||C.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const de=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function He(k,C){let de=!1;k.__webglInit===void 0&&(k.__webglInit=!0,C.addEventListener("dispose",I));const G=C.source;let me=d.get(G);me===void 0&&(me={},d.set(G,me));const ne=fe(C);if(ne!==k.__cacheKey){me[ne]===void 0&&(me[ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,de=!0),me[ne].usedTimes++;const Be=me[k.__cacheKey];Be!==void 0&&(me[k.__cacheKey].usedTimes--,Be.usedTimes===0&&A(C)),k.__cacheKey=ne,k.__webglTexture=me[ne].texture}return de}function it(k,C,de){return Math.floor(Math.floor(k/de)/C)}function Ce(k,C,de,G){const ne=k.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,de,G,C.data);else{ne.sort((P,O)=>P.start-O.start);let Be=0;for(let P=1;P<ne.length;P++){const O=ne[Be],ie=ne[P],K=O.start+O.count,ae=it(ie.start,C.width,4),m=it(O.start,C.width,4);ie.start<=K+1&&ae===m&&it(ie.start+ie.count-1,C.width,4)===ae?O.count=Math.max(O.count,ie.start+ie.count-O.start):(++Be,ne[Be]=ie)}ne.length=Be+1;const E=i.getParameter(i.UNPACK_ROW_LENGTH),N=i.getParameter(i.UNPACK_SKIP_PIXELS),W=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let P=0,O=ne.length;P<O;P++){const ie=ne[P],K=Math.floor(ie.start/4),ae=Math.ceil(ie.count/4),m=K%C.width,_=Math.floor(K/C.width),T=ae,D=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,m),i.pixelStorei(i.UNPACK_SKIP_ROWS,_),t.texSubImage2D(i.TEXTURE_2D,0,m,_,T,D,de,G,C.data)}k.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,E),i.pixelStorei(i.UNPACK_SKIP_PIXELS,N),i.pixelStorei(i.UNPACK_SKIP_ROWS,W)}}function le(k,C,de){let G=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(G=i.TEXTURE_3D);const me=He(k,C),ne=C.source;t.bindTexture(G,k.__webglTexture,i.TEXTURE0+de);const Be=n.get(ne);if(ne.version!==Be.__version||me===!0){t.activeTexture(i.TEXTURE0+de);const E=Bt.getPrimaries(Bt.workingColorSpace),N=C.colorSpace===bi?null:Bt.getPrimaries(C.colorSpace),W=C.colorSpace===bi||E===N?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let P=v(C.image,!1,s.maxTextureSize);P=mt(C,P);const O=r.convert(C.format,C.colorSpace),ie=r.convert(C.type);let K=b(C.internalFormat,O,ie,C.colorSpace,C.isVideoTexture);Pe(G,C);let ae;const m=C.mipmaps,_=C.isVideoTexture!==!0,T=Be.__version===void 0||me===!0,D=ne.dataReady,V=z(C,P);if(C.isDepthTexture)K=y(C.format===cs,C.type),T&&(_?t.texStorage2D(i.TEXTURE_2D,1,K,P.width,P.height):t.texImage2D(i.TEXTURE_2D,0,K,P.width,P.height,0,O,ie,null));else if(C.isDataTexture)if(m.length>0){_&&T&&t.texStorage2D(i.TEXTURE_2D,V,K,m[0].width,m[0].height);for(let U=0,X=m.length;U<X;U++)ae=m[U],_?D&&t.texSubImage2D(i.TEXTURE_2D,U,0,0,ae.width,ae.height,O,ie,ae.data):t.texImage2D(i.TEXTURE_2D,U,K,ae.width,ae.height,0,O,ie,ae.data);C.generateMipmaps=!1}else _?(T&&t.texStorage2D(i.TEXTURE_2D,V,K,P.width,P.height),D&&Ce(C,P,O,ie)):t.texImage2D(i.TEXTURE_2D,0,K,P.width,P.height,0,O,ie,P.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){_&&T&&t.texStorage3D(i.TEXTURE_2D_ARRAY,V,K,m[0].width,m[0].height,P.depth);for(let U=0,X=m.length;U<X;U++)if(ae=m[U],C.format!==Pn)if(O!==null)if(_){if(D)if(C.layerUpdates.size>0){const H=$u(ae.width,ae.height,C.format,C.type);for(const te of C.layerUpdates){const ge=ae.data.subarray(te*H/ae.data.BYTES_PER_ELEMENT,(te+1)*H/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,te,ae.width,ae.height,1,O,ge)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,0,ae.width,ae.height,P.depth,O,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,U,K,ae.width,ae.height,P.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,0,ae.width,ae.height,P.depth,O,ie,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,U,K,ae.width,ae.height,P.depth,0,O,ie,ae.data)}else{_&&T&&t.texStorage2D(i.TEXTURE_2D,V,K,m[0].width,m[0].height);for(let U=0,X=m.length;U<X;U++)ae=m[U],C.format!==Pn?O!==null?_?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,U,0,0,ae.width,ae.height,O,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,U,K,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_?D&&t.texSubImage2D(i.TEXTURE_2D,U,0,0,ae.width,ae.height,O,ie,ae.data):t.texImage2D(i.TEXTURE_2D,U,K,ae.width,ae.height,0,O,ie,ae.data)}else if(C.isDataArrayTexture)if(_){if(T&&t.texStorage3D(i.TEXTURE_2D_ARRAY,V,K,P.width,P.height,P.depth),D)if(C.layerUpdates.size>0){const U=$u(P.width,P.height,C.format,C.type);for(const X of C.layerUpdates){const H=P.data.subarray(X*U/P.data.BYTES_PER_ELEMENT,(X+1)*U/P.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,X,P.width,P.height,1,O,ie,H)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,P.width,P.height,P.depth,O,ie,P.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,K,P.width,P.height,P.depth,0,O,ie,P.data);else if(C.isData3DTexture)_?(T&&t.texStorage3D(i.TEXTURE_3D,V,K,P.width,P.height,P.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,P.width,P.height,P.depth,O,ie,P.data)):t.texImage3D(i.TEXTURE_3D,0,K,P.width,P.height,P.depth,0,O,ie,P.data);else if(C.isFramebufferTexture){if(T)if(_)t.texStorage2D(i.TEXTURE_2D,V,K,P.width,P.height);else{let U=P.width,X=P.height;for(let H=0;H<V;H++)t.texImage2D(i.TEXTURE_2D,H,K,U,X,0,O,ie,null),U>>=1,X>>=1}}else if(m.length>0){if(_&&T){const U=vt(m[0]);t.texStorage2D(i.TEXTURE_2D,V,K,U.width,U.height)}for(let U=0,X=m.length;U<X;U++)ae=m[U],_?D&&t.texSubImage2D(i.TEXTURE_2D,U,0,0,O,ie,ae):t.texImage2D(i.TEXTURE_2D,U,K,O,ie,ae);C.generateMipmaps=!1}else if(_){if(T){const U=vt(P);t.texStorage2D(i.TEXTURE_2D,V,K,U.width,U.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,O,ie,P)}else t.texImage2D(i.TEXTURE_2D,0,K,O,ie,P);x(C)&&g(G),Be.__version=ne.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function ce(k,C,de){if(C.image.length!==6)return;const G=He(k,C),me=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+de);const ne=n.get(me);if(me.version!==ne.__version||G===!0){t.activeTexture(i.TEXTURE0+de);const Be=Bt.getPrimaries(Bt.workingColorSpace),E=C.colorSpace===bi?null:Bt.getPrimaries(C.colorSpace),N=C.colorSpace===bi||Be===E?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);const W=C.isCompressedTexture||C.image[0].isCompressedTexture,P=C.image[0]&&C.image[0].isDataTexture,O=[];for(let X=0;X<6;X++)!W&&!P?O[X]=v(C.image[X],!0,s.maxCubemapSize):O[X]=P?C.image[X].image:C.image[X],O[X]=mt(C,O[X]);const ie=O[0],K=r.convert(C.format,C.colorSpace),ae=r.convert(C.type),m=b(C.internalFormat,K,ae,C.colorSpace),_=C.isVideoTexture!==!0,T=ne.__version===void 0||G===!0,D=me.dataReady;let V=z(C,ie);Pe(i.TEXTURE_CUBE_MAP,C);let U;if(W){_&&T&&t.texStorage2D(i.TEXTURE_CUBE_MAP,V,m,ie.width,ie.height);for(let X=0;X<6;X++){U=O[X].mipmaps;for(let H=0;H<U.length;H++){const te=U[H];C.format!==Pn?K!==null?_?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,H,0,0,te.width,te.height,K,te.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,H,m,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,H,0,0,te.width,te.height,K,ae,te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,H,m,te.width,te.height,0,K,ae,te.data)}}}else{if(U=C.mipmaps,_&&T){U.length>0&&V++;const X=vt(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,V,m,X.width,X.height)}for(let X=0;X<6;X++)if(P){_?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,O[X].width,O[X].height,K,ae,O[X].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,m,O[X].width,O[X].height,0,K,ae,O[X].data);for(let H=0;H<U.length;H++){const ge=U[H].image[X].image;_?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,H+1,0,0,ge.width,ge.height,K,ae,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,H+1,m,ge.width,ge.height,0,K,ae,ge.data)}}else{_?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,K,ae,O[X]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,m,K,ae,O[X]);for(let H=0;H<U.length;H++){const te=U[H];_?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,H+1,0,0,K,ae,te.image[X]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,H+1,m,K,ae,te.image[X])}}}x(C)&&g(i.TEXTURE_CUBE_MAP),ne.__version=me.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function De(k,C,de,G,me,ne){const Be=r.convert(de.format,de.colorSpace),E=r.convert(de.type),N=b(de.internalFormat,Be,E,de.colorSpace),W=n.get(C),P=n.get(de);if(P.__renderTarget=C,!W.__hasExternalTextures){const O=Math.max(1,C.width>>ne),ie=Math.max(1,C.height>>ne);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,ne,N,O,ie,C.depth,0,Be,E,null):t.texImage2D(me,ne,N,O,ie,0,Be,E,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),Ve(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,me,P.__webglTexture,0,ze(C)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,me,P.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(k,C,de){if(i.bindRenderbuffer(i.RENDERBUFFER,k),C.depthBuffer){const G=C.depthTexture,me=G&&G.isDepthTexture?G.type:null,ne=y(C.stencilBuffer,me),Be=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,E=ze(C);Ve(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,E,ne,C.width,C.height):de?i.renderbufferStorageMultisample(i.RENDERBUFFER,E,ne,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ne,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,k)}else{const G=C.textures;for(let me=0;me<G.length;me++){const ne=G[me],Be=r.convert(ne.format,ne.colorSpace),E=r.convert(ne.type),N=b(ne.internalFormat,Be,E,ne.colorSpace),W=ze(C);de&&Ve(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,W,N,C.width,C.height):Ve(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,W,N,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,N,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(k,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const G=n.get(C.depthTexture);G.__renderTarget=C,(!G.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),oe(C.depthTexture,0);const me=G.__webglTexture,ne=ze(C);if(C.depthTexture.format===Xs)Ve(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(C.depthTexture.format===cs)Ve(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function st(k){const C=n.get(k),de=k.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==k.depthTexture){const G=k.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),G){const me=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,G.removeEventListener("dispose",me)};G.addEventListener("dispose",me),C.__depthDisposeCallback=me}C.__boundDepthTexture=G}if(k.depthTexture&&!C.__autoAllocateDepthBuffer){if(de)throw new Error("target.depthTexture not supported in Cube render targets");const G=k.texture.mipmaps;G&&G.length>0?Ae(C.__webglFramebuffer[0],k):Ae(C.__webglFramebuffer,k)}else if(de){C.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[G]),C.__webglDepthbuffer[G]===void 0)C.__webglDepthbuffer[G]=i.createRenderbuffer(),Me(C.__webglDepthbuffer[G],k,!1);else{const me=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=C.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,ne)}}else{const G=k.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Me(C.__webglDepthbuffer,k,!1);else{const me=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(k,C,de){const G=n.get(k);C!==void 0&&De(G.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),de!==void 0&&st(k)}function J(k){const C=k.texture,de=n.get(k),G=n.get(C);k.addEventListener("dispose",q);const me=k.textures,ne=k.isWebGLCubeRenderTarget===!0,Be=me.length>1;if(Be||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=C.version,o.memory.textures++),ne){de.__webglFramebuffer=[];for(let E=0;E<6;E++)if(C.mipmaps&&C.mipmaps.length>0){de.__webglFramebuffer[E]=[];for(let N=0;N<C.mipmaps.length;N++)de.__webglFramebuffer[E][N]=i.createFramebuffer()}else de.__webglFramebuffer[E]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){de.__webglFramebuffer=[];for(let E=0;E<C.mipmaps.length;E++)de.__webglFramebuffer[E]=i.createFramebuffer()}else de.__webglFramebuffer=i.createFramebuffer();if(Be)for(let E=0,N=me.length;E<N;E++){const W=n.get(me[E]);W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&Ve(k)===!1){de.__webglMultisampledFramebuffer=i.createFramebuffer(),de.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer);for(let E=0;E<me.length;E++){const N=me[E];de.__webglColorRenderbuffer[E]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,de.__webglColorRenderbuffer[E]);const W=r.convert(N.format,N.colorSpace),P=r.convert(N.type),O=b(N.internalFormat,W,P,N.colorSpace,k.isXRRenderTarget===!0),ie=ze(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,O,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.RENDERBUFFER,de.__webglColorRenderbuffer[E])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(de.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(de.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,C);for(let E=0;E<6;E++)if(C.mipmaps&&C.mipmaps.length>0)for(let N=0;N<C.mipmaps.length;N++)De(de.__webglFramebuffer[E][N],k,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+E,N);else De(de.__webglFramebuffer[E],k,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+E,0);x(C)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let E=0,N=me.length;E<N;E++){const W=me[E],P=n.get(W);let O=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(O=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,P.__webglTexture),Pe(O,W),De(de.__webglFramebuffer,k,W,i.COLOR_ATTACHMENT0+E,O,0),x(W)&&g(O)}t.unbindTexture()}else{let E=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(E=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(E,G.__webglTexture),Pe(E,C),C.mipmaps&&C.mipmaps.length>0)for(let N=0;N<C.mipmaps.length;N++)De(de.__webglFramebuffer[N],k,C,i.COLOR_ATTACHMENT0,E,N);else De(de.__webglFramebuffer,k,C,i.COLOR_ATTACHMENT0,E,0);x(C)&&g(E),t.unbindTexture()}k.depthBuffer&&st(k)}function Ue(k){const C=k.textures;for(let de=0,G=C.length;de<G;de++){const me=C[de];if(x(me)){const ne=S(k),Be=n.get(me).__webglTexture;t.bindTexture(ne,Be),g(ne),t.unbindTexture()}}}const Ee=[],be=[];function Re(k){if(k.samples>0){if(Ve(k)===!1){const C=k.textures,de=k.width,G=k.height;let me=i.COLOR_BUFFER_BIT;const ne=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=n.get(k),E=C.length>1;if(E)for(let W=0;W<C.length;W++)t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer);const N=k.texture.mipmaps;N&&N.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let W=0;W<C.length;W++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),E){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Be.__webglColorRenderbuffer[W]);const P=n.get(C[W]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,de,G,0,0,de,G,me,i.NEAREST),h===!0&&(Ee.length=0,be.length=0,Ee.push(i.COLOR_ATTACHMENT0+W),k.depthBuffer&&k.resolveDepthBuffer===!1&&(Ee.push(ne),be.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,be)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),E)for(let W=0;W<C.length;W++){t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,Be.__webglColorRenderbuffer[W]);const P=n.get(C[W]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&h){const C=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function ze(k){return Math.min(s.maxSamples,k.samples)}function Ve(k){const C=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ye(k){const C=o.render.frame;l.get(k)!==C&&(l.set(k,C),k.update())}function mt(k,C){const de=k.colorSpace,G=k.format,me=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||de!==Gi&&de!==bi&&(Bt.getTransfer(de)===Wt?(G!==Pn||me!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",de)),C}function vt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(u.width=k.naturalWidth||k.width,u.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(u.width=k.displayWidth,u.height=k.displayHeight):(u.width=k.width,u.height=k.height),u}this.allocateTextureUnit=re,this.resetTextureUnits=ee,this.setTexture2D=oe,this.setTexture2DArray=ve,this.setTexture3D=Fe,this.setTextureCube=pe,this.rebindTextures=Et,this.setupRenderTarget=J,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=De,this.useMultisampledRTT=Ve}function Wf(i,e){function t(n,s=bi){let r;const o=Bt.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===Xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rc)return i.BYTE;if(n===Cc)return i.SHORT;if(n===Ws)return i.UNSIGNED_SHORT;if(n===Wa)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===Ic)return i.ALPHA;if(n===Lc)return i.RGB;if(n===Pn)return i.RGBA;if(n===Xs)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===ja)return i.RED;if(n===Ya)return i.RED_INTEGER;if(n===Uc)return i.RG;if(n===Za)return i.RG_INTEGER;if(n===Ja)return i.RGBA_INTEGER;if(n===Mr||n===Sr||n===yr||n===Er)if(o===Wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ia||n===sa||n===ra||n===oa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===aa||n===la||n===ca)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===aa||n===la)return o===Wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ca)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ua||n===ha||n===fa||n===da||n===pa||n===ma||n===ga||n===xa||n===va||n===_a||n===Ma||n===Sa||n===ya||n===Ea)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ua)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ha)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fa)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===da)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pa)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ma)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ga)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xa)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===va)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_a)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ma)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sa)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ya)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ea)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ba||n===Ta||n===wa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ba)return o===Wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Aa||n===Ra||n===Ca||n===Pa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const lx=`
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

}`;class ux{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Wc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new nn({vertexShader:lx,fragmentShader:cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hx extends Hi{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",h=1,u=null,l=null,c=null,d=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",x=new ux,g={},S=t.getContextAttributes();let b=null,y=null;const z=[],I=[],q=new Xe;let F=null;const A=new On;A.viewport=new Yt;const R=new On;R.viewport=new Yt;const Y=[A,R],ee=new Ff;let re=null,fe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let ce=z[le];return ce===void 0&&(ce=new ko,z[le]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(le){let ce=z[le];return ce===void 0&&(ce=new ko,z[le]=ce),ce.getGripSpace()},this.getHand=function(le){let ce=z[le];return ce===void 0&&(ce=new ko,z[le]=ce),ce.getHandSpace()};function oe(le){const ce=I.indexOf(le.inputSource);if(ce===-1)return;const De=z[ce];De!==void 0&&(De.update(le.inputSource,le.frame,u||o),De.dispatchEvent({type:le.type,data:le.inputSource}))}function ve(){s.removeEventListener("select",oe),s.removeEventListener("selectstart",oe),s.removeEventListener("selectend",oe),s.removeEventListener("squeeze",oe),s.removeEventListener("squeezestart",oe),s.removeEventListener("squeezeend",oe),s.removeEventListener("end",ve),s.removeEventListener("inputsourceschange",Fe);for(let le=0;le<z.length;le++){const ce=I[le];ce!==null&&(I[le]=null,z[le].disconnect(ce))}re=null,fe=null,x.reset();for(const le in g)delete g[le];e.setRenderTarget(b),f=null,d=null,c=null,s=null,y=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(F),e.setSize(q.width,q.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){a=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(le){u=le},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return c===null&&v&&(c=new XRWebGLBinding(s,t)),c},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(le){if(s=le,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",oe),s.addEventListener("selectstart",oe),s.addEventListener("selectend",oe),s.addEventListener("squeeze",oe),s.addEventListener("squeezestart",oe),s.addEventListener("squeezeend",oe),s.addEventListener("end",ve),s.addEventListener("inputsourceschange",Fe),S.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(q),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,Me=null,Ae=null;S.depth&&(Ae=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=S.stencil?cs:Xs,Me=S.stencil?ls:Vi);const st={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};c=this.getBinding(),d=c.createProjectionLayer(st),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new bn(d.textureWidth,d.textureHeight,{format:Pn,type:qn,depthTexture:new tl(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const De={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new bn(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),u=null,o=await s.requestReferenceSpace(a),Ce.setContext(s),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Fe(le){for(let ce=0;ce<le.removed.length;ce++){const De=le.removed[ce],Me=I.indexOf(De);Me>=0&&(I[Me]=null,z[Me].disconnect(De))}for(let ce=0;ce<le.added.length;ce++){const De=le.added[ce];let Me=I.indexOf(De);if(Me===-1){for(let st=0;st<z.length;st++)if(st>=I.length){I.push(De),Me=st;break}else if(I[st]===null){I[st]=De,Me=st;break}if(Me===-1)break}const Ae=z[Me];Ae&&Ae.connect(De)}}const pe=new $,we=new $;function Le(le,ce,De){pe.setFromMatrixPosition(ce.matrixWorld),we.setFromMatrixPosition(De.matrixWorld);const Me=pe.distanceTo(we),Ae=ce.projectionMatrix.elements,st=De.projectionMatrix.elements,Et=Ae[14]/(Ae[10]-1),J=Ae[14]/(Ae[10]+1),Ue=(Ae[9]+1)/Ae[5],Ee=(Ae[9]-1)/Ae[5],be=(Ae[8]-1)/Ae[0],Re=(st[8]+1)/st[0],ze=Et*be,Ve=Et*Re,Ye=Me/(-be+Re),mt=Ye*-be;if(ce.matrixWorld.decompose(le.position,le.quaternion,le.scale),le.translateX(mt),le.translateZ(Ye),le.matrixWorld.compose(le.position,le.quaternion,le.scale),le.matrixWorldInverse.copy(le.matrixWorld).invert(),Ae[10]===-1)le.projectionMatrix.copy(ce.projectionMatrix),le.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const vt=Et+Ye,k=J+Ye,C=ze-mt,de=Ve+(Me-mt),G=Ue*J/k*vt,me=Ee*J/k*vt;le.projectionMatrix.makePerspective(C,de,G,me,vt,k),le.projectionMatrixInverse.copy(le.projectionMatrix).invert()}}function je(le,ce){ce===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(ce.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(s===null)return;let ce=le.near,De=le.far;x.texture!==null&&(x.depthNear>0&&(ce=x.depthNear),x.depthFar>0&&(De=x.depthFar)),ee.near=R.near=A.near=ce,ee.far=R.far=A.far=De,(re!==ee.near||fe!==ee.far)&&(s.updateRenderState({depthNear:ee.near,depthFar:ee.far}),re=ee.near,fe=ee.far),ee.layers.mask=le.layers.mask|6,A.layers.mask=ee.layers.mask&3,R.layers.mask=ee.layers.mask&5;const Me=le.parent,Ae=ee.cameras;je(ee,Me);for(let st=0;st<Ae.length;st++)je(Ae[st],Me);Ae.length===2?Le(ee,A,R):ee.projectionMatrix.copy(A.projectionMatrix),Pe(le,ee,Me)};function Pe(le,ce,De){De===null?le.matrix.copy(ce.matrixWorld):(le.matrix.copy(De.matrixWorld),le.matrix.invert(),le.matrix.multiply(ce.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(ce.projectionMatrix),le.projectionMatrixInverse.copy(ce.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=Pr*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return ee},this.getFoveation=function(){if(!(d===null&&f===null))return h},this.setFoveation=function(le){h=le,d!==null&&(d.fixedFoveation=le),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=le)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(ee)},this.getCameraTexture=function(le){return g[le]};let He=null;function it(le,ce){if(l=ce.getViewerPose(u||o),p=ce,l!==null){const De=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Me=!1;De.length!==ee.cameras.length&&(ee.cameras.length=0,Me=!0);for(let J=0;J<De.length;J++){const Ue=De[J];let Ee=null;if(f!==null)Ee=f.getViewport(Ue);else{const Re=c.getViewSubImage(d,Ue);Ee=Re.viewport,J===0&&(e.setRenderTargetTextures(y,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(y))}let be=Y[J];be===void 0&&(be=new On,be.layers.enable(J),be.viewport=new Yt,Y[J]=be),be.matrix.fromArray(Ue.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Ue.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),J===0&&(ee.matrix.copy(be.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale)),Me===!0&&ee.cameras.push(be)}const Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){c=n.getBinding();const J=c.getDepthInformation(De[0]);J&&J.isValid&&J.texture&&x.init(J,s.renderState)}if(Ae&&Ae.includes("camera-access")&&v){e.state.unbindTexture(),c=n.getBinding();for(let J=0;J<De.length;J++){const Ue=De[J].camera;if(Ue){let Ee=g[Ue];Ee||(Ee=new Wc,g[Ue]=Ee);const be=c.getCameraImage(Ue);Ee.sourceTexture=be}}}}for(let De=0;De<z.length;De++){const Me=I[De],Ae=z[De];Me!==null&&Ae!==void 0&&Ae.update(Me,ce,u||o)}He&&He(le,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),p=null}const Ce=new Bf;Ce.setAnimationLoop(it),this.setAnimationLoop=function(le){He=le},this.dispose=function(){}}}const $i=new jn,fx=new Ft;function dx(i,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,pf(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,S,b,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(x,g):g.isMeshToonMaterial?(r(x,g),c(x,g)):g.isMeshPhongMaterial?(r(x,g),l(x,g)):g.isMeshStandardMaterial?(r(x,g),d(x,g),g.isMeshPhysicalMaterial&&f(x,g,y)):g.isMeshMatcapMaterial?(r(x,g),p(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),v(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(o(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?h(x,g,S,b):g.isSpriteMaterial?u(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===gn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===gn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);const S=e.get(g),b=S.envMap,y=S.envMapRotation;b&&(x.envMap.value=b,$i.copy(y),$i.x*=-1,$i.y*=-1,$i.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),x.envMapRotation.value.setFromMatrix4(fx.makeRotationFromEuler($i)),x.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function o(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function h(x,g,S,b){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*S,x.scale.value=b*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function u(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function l(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function c(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function d(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function f(x,g,S){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,g){g.matcap&&(x.matcap.value=g.matcap)}function v(x,g){const S=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function px(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(S,b){const y=b.program;n.uniformBlockBinding(S,y)}function u(S,b){let y=s[S.id];y===void 0&&(p(S),y=l(S),s[S.id]=y,S.addEventListener("dispose",x));const z=b.program;n.updateUBOMapping(S,z);const I=e.render.frame;r[S.id]!==I&&(d(S),r[S.id]=I)}function l(S){const b=c();S.__bindingPointIndex=b;const y=i.createBuffer(),z=S.__size,I=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,z,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function c(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const b=s[S.id],y=S.uniforms,z=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let I=0,q=y.length;I<q;I++){const F=Array.isArray(y[I])?y[I]:[y[I]];for(let A=0,R=F.length;A<R;A++){const Y=F[A];if(f(Y,I,A,z)===!0){const ee=Y.__offset,re=Array.isArray(Y.value)?Y.value:[Y.value];let fe=0;for(let oe=0;oe<re.length;oe++){const ve=re[oe],Fe=v(ve);typeof ve=="number"||typeof ve=="boolean"?(Y.__data[0]=ve,i.bufferSubData(i.UNIFORM_BUFFER,ee+fe,Y.__data)):ve.isMatrix3?(Y.__data[0]=ve.elements[0],Y.__data[1]=ve.elements[1],Y.__data[2]=ve.elements[2],Y.__data[3]=0,Y.__data[4]=ve.elements[3],Y.__data[5]=ve.elements[4],Y.__data[6]=ve.elements[5],Y.__data[7]=0,Y.__data[8]=ve.elements[6],Y.__data[9]=ve.elements[7],Y.__data[10]=ve.elements[8],Y.__data[11]=0):(ve.toArray(Y.__data,fe),fe+=Fe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,ee,Y.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,b,y,z){const I=S.value,q=b+"_"+y;if(z[q]===void 0)return typeof I=="number"||typeof I=="boolean"?z[q]=I:z[q]=I.clone(),!0;{const F=z[q];if(typeof I=="number"||typeof I=="boolean"){if(F!==I)return z[q]=I,!0}else if(F.equals(I)===!1)return F.copy(I),!0}return!1}function p(S){const b=S.uniforms;let y=0;const z=16;for(let q=0,F=b.length;q<F;q++){const A=Array.isArray(b[q])?b[q]:[b[q]];for(let R=0,Y=A.length;R<Y;R++){const ee=A[R],re=Array.isArray(ee.value)?ee.value:[ee.value];for(let fe=0,oe=re.length;fe<oe;fe++){const ve=re[fe],Fe=v(ve),pe=y%z,we=pe%Fe.boundary,Le=pe+we;y+=we,Le!==0&&z-Le<Fe.storage&&(y+=z-Le),ee.__data=new Float32Array(Fe.storage/Float32Array.BYTES_PER_ELEMENT),ee.__offset=y,y+=Fe.storage}}}const I=y%z;return I>0&&(y+=z-I),S.__size=y,S.__cache={},this}function v(S){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function x(S){const b=S.target;b.removeEventListener("dispose",x);const y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(const S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:h,update:u,dispose:g}}class mx{constructor(e={}){const{canvas:t=cf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const p=new Uint32Array(4),v=new Int32Array(4);let x=null,g=null;const S=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let z=!1;this._outputColorSpace=Xt;let I=0,q=0,F=null,A=-1,R=null;const Y=new Yt,ee=new Yt;let re=null;const fe=new St(0);let oe=0,ve=t.width,Fe=t.height,pe=1,we=null,Le=null;const je=new Yt(0,0,ve,Fe),Pe=new Yt(0,0,ve,Fe);let He=!1;const it=new el;let Ce=!1,le=!1;const ce=new Ft,De=new $,Me=new Yt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function Et(){return F===null?pe:1}let J=n;function Ue(M,L){return t.getContext(M,L)}try{const M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",D,!1),t.addEventListener("webglcontextrestored",V,!1),t.addEventListener("webglcontextcreationerror",U,!1),J===null){const L="webgl2";if(J=Ue(L,M),J===null)throw Ue(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Ee,be,Re,ze,Ve,Ye,mt,vt,k,C,de,G,me,ne,Be,E,N,W,P,O,ie,K,ae,m;function _(){Ee=new w1(J),Ee.init(),K=new Wf(J,Ee),be=new _1(J,Ee,e,K),Re=new ox(J,Ee),be.reversedDepthBuffer&&d&&Re.buffers.depth.setReversed(!0),ze=new C1(J),Ve=new jg,Ye=new ax(J,Ee,Re,Ve,be,K,ze),mt=new S1(y),vt=new T1(y),k=new zp(J),ae=new x1(J,k),C=new A1(J,k,ze,ae),de=new D1(J,C,k,ze),P=new P1(J,be,Ye),E=new M1(Ve),G=new qg(y,mt,vt,Ee,be,ae,E),me=new dx(y,Ve),ne=new Zg,Be=new tx(Ee),W=new g1(y,mt,vt,Re,de,f,h),N=new sx(y,de,be),m=new px(J,ze,be,Re),O=new v1(J,Ee,ze),ie=new R1(J,Ee,ze),ze.programs=G.programs,y.capabilities=be,y.extensions=Ee,y.properties=Ve,y.renderLists=ne,y.shadowMap=N,y.state=Re,y.info=ze}_();const T=new hx(y,J);this.xr=T,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){const M=Ee.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Ee.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(M){M!==void 0&&(pe=M,this.setSize(ve,Fe,!1))},this.getSize=function(M){return M.set(ve,Fe)},this.setSize=function(M,L,Z=!0){if(T.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ve=M,Fe=L,t.width=Math.floor(M*pe),t.height=Math.floor(L*pe),Z===!0&&(t.style.width=M+"px",t.style.height=L+"px"),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(ve*pe,Fe*pe).floor()},this.setDrawingBufferSize=function(M,L,Z){ve=M,Fe=L,pe=Z,t.width=Math.floor(M*Z),t.height=Math.floor(L*Z),this.setViewport(0,0,M,L)},this.getCurrentViewport=function(M){return M.copy(Y)},this.getViewport=function(M){return M.copy(je)},this.setViewport=function(M,L,Z,B){M.isVector4?je.set(M.x,M.y,M.z,M.w):je.set(M,L,Z,B),Re.viewport(Y.copy(je).multiplyScalar(pe).round())},this.getScissor=function(M){return M.copy(Pe)},this.setScissor=function(M,L,Z,B){M.isVector4?Pe.set(M.x,M.y,M.z,M.w):Pe.set(M,L,Z,B),Re.scissor(ee.copy(Pe).multiplyScalar(pe).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(M){Re.setScissorTest(He=M)},this.setOpaqueSort=function(M){we=M},this.setTransparentSort=function(M){Le=M},this.getClearColor=function(M){return M.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,Z=!0){let B=0;if(M){let w=!1;if(F!==null){const j=F.texture.format;w=j===Ja||j===Za||j===Ya}if(w){const j=F.texture.type,Q=j===qn||j===Vi||j===Ws||j===ls||j===Xa||j===qa,he=W.getClearColor(),Se=W.getClearAlpha(),Ie=he.r,Ge=he.g,We=he.b;Q?(p[0]=Ie,p[1]=Ge,p[2]=We,p[3]=Se,J.clearBufferuiv(J.COLOR,0,p)):(v[0]=Ie,v[1]=Ge,v[2]=We,v[3]=Se,J.clearBufferiv(J.COLOR,0,v))}else B|=J.COLOR_BUFFER_BIT}L&&(B|=J.DEPTH_BUFFER_BIT),Z&&(B|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",D,!1),t.removeEventListener("webglcontextrestored",V,!1),t.removeEventListener("webglcontextcreationerror",U,!1),W.dispose(),ne.dispose(),Be.dispose(),Ve.dispose(),mt.dispose(),vt.dispose(),de.dispose(),ae.dispose(),m.dispose(),G.dispose(),T.dispose(),T.removeEventListener("sessionstart",nt),T.removeEventListener("sessionend",Ct),ct.stop()};function D(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function V(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const M=ze.autoReset,L=N.enabled,Z=N.autoUpdate,B=N.needsUpdate,w=N.type;_(),ze.autoReset=M,N.enabled=L,N.autoUpdate=Z,N.needsUpdate=B,N.type=w}function U(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function X(M){const L=M.target;L.removeEventListener("dispose",X),H(L)}function H(M){te(M),Ve.remove(M)}function te(M){const L=Ve.get(M).programs;L!==void 0&&(L.forEach(function(Z){G.releaseProgram(Z)}),M.isShaderMaterial&&G.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,Z,B,w,j){L===null&&(L=Ae);const Q=w.isMesh&&w.matrixWorld.determinant()<0,he=gt(M,L,Z,B,w);Re.setMaterial(B,Q);let Se=Z.index,Ie=1;if(B.wireframe===!0){if(Se=C.getWireframeAttribute(Z),Se===void 0)return;Ie=2}const Ge=Z.drawRange,We=Z.attributes.position;let et=Ge.start*Ie,ut=(Ge.start+Ge.count)*Ie;j!==null&&(et=Math.max(et,j.start*Ie),ut=Math.min(ut,(j.start+j.count)*Ie)),Se!==null?(et=Math.max(et,0),ut=Math.min(ut,Se.count)):We!=null&&(et=Math.max(et,0),ut=Math.min(ut,We.count));const _t=ut-et;if(_t<0||_t===1/0)return;ae.setup(w,B,he,Z,Se);let wt,bt=O;if(Se!==null&&(wt=k.get(Se),bt=ie,bt.setIndex(wt)),w.isMesh)B.wireframe===!0?(Re.setLineWidth(B.wireframeLinewidth*Et()),bt.setMode(J.LINES)):bt.setMode(J.TRIANGLES);else if(w.isLine){let ht=B.linewidth;ht===void 0&&(ht=1),Re.setLineWidth(ht*Et()),w.isLineSegments?bt.setMode(J.LINES):w.isLineLoop?bt.setMode(J.LINE_LOOP):bt.setMode(J.LINE_STRIP)}else w.isPoints?bt.setMode(J.POINTS):w.isSprite&&bt.setMode(J.TRIANGLES);if(w.isBatchedMesh)if(w._multiDrawInstances!==null)Dr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount,w._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))bt.renderMultiDraw(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount);else{const ht=w._multiDrawStarts,yt=w._multiDrawCounts,xe=w._multiDrawCount,Qe=Se?k.get(Se).bytesPerElement:1,ft=Ve.get(B).currentProgram.getUniforms();for(let Mt=0;Mt<xe;Mt++)ft.setValue(J,"_gl_DrawID",Mt),bt.render(ht[Mt]/Qe,yt[Mt])}else if(w.isInstancedMesh)bt.renderInstances(et,_t,w.count);else if(Z.isInstancedBufferGeometry){const ht=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,yt=Math.min(Z.instanceCount,ht);bt.renderInstances(et,_t,yt)}else bt.render(et,_t)};function ge(M,L,Z){M.transparent===!0&&M.side===kt&&M.forceSinglePass===!1?(M.side=gn,M.needsUpdate=!0,$e(M,L,Z),M.side=pi,M.needsUpdate=!0,$e(M,L,Z),M.side=kt):$e(M,L,Z)}this.compile=function(M,L,Z=null){Z===null&&(Z=M),g=Be.get(Z),g.init(L),b.push(g),Z.traverseVisible(function(w){w.isLight&&w.layers.test(L.layers)&&(g.pushLight(w),w.castShadow&&g.pushShadow(w))}),M!==Z&&M.traverseVisible(function(w){w.isLight&&w.layers.test(L.layers)&&(g.pushLight(w),w.castShadow&&g.pushShadow(w))}),g.setupLights();const B=new Set;return M.traverse(function(w){if(!(w.isMesh||w.isPoints||w.isLine||w.isSprite))return;const j=w.material;if(j)if(Array.isArray(j))for(let Q=0;Q<j.length;Q++){const he=j[Q];ge(he,Z,w),B.add(he)}else ge(j,Z,w),B.add(j)}),g=b.pop(),B},this.compileAsync=function(M,L,Z=null){const B=this.compile(M,L,Z);return new Promise(w=>{function j(){if(B.forEach(function(Q){Ve.get(Q).currentProgram.isReady()&&B.delete(Q)}),B.size===0){w(M);return}setTimeout(j,10)}Ee.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let Te=null;function ke(M){Te&&Te(M)}function nt(){ct.stop()}function Ct(){ct.start()}const ct=new Bf;ct.setAnimationLoop(ke),typeof self<"u"&&ct.setContext(self),this.setAnimationLoop=function(M){Te=M,T.setAnimationLoop(M),M===null?ct.stop():ct.start()},T.addEventListener("sessionstart",nt),T.addEventListener("sessionend",Ct),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),T.enabled===!0&&T.isPresenting===!0&&(T.cameraAutoUpdate===!0&&T.updateCamera(L),L=T.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,L,F),g=Be.get(M,b.length),g.init(L),b.push(g),ce.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),it.setFromProjectionMatrix(ce,ii,L.reversedDepth),le=this.localClippingEnabled,Ce=E.init(this.clippingPlanes,le),x=ne.get(M,S.length),x.init(),S.push(x),T.enabled===!0&&T.isPresenting===!0){const j=y.xr.getDepthSensingMesh();j!==null&&tt(j,L,-1/0,y.sortObjects)}tt(M,L,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(we,Le),st=T.enabled===!1||T.isPresenting===!1||T.hasDepthSensing()===!1,st&&W.addToRenderList(x,M),this.info.render.frame++,Ce===!0&&E.beginShadows();const Z=g.state.shadowsArray;N.render(Z,M,L),Ce===!0&&E.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=x.opaque,w=x.transmissive;if(g.setupLights(),L.isArrayCamera){const j=L.cameras;if(w.length>0)for(let Q=0,he=j.length;Q<he;Q++){const Se=j[Q];ue(B,w,M,Se)}st&&W.render(M);for(let Q=0,he=j.length;Q<he;Q++){const Se=j[Q];Dt(x,M,Se,Se.viewport)}}else w.length>0&&ue(B,w,M,L),st&&W.render(M),Dt(x,M,L);F!==null&&q===0&&(Ye.updateMultisampleRenderTarget(F),Ye.updateRenderTargetMipmap(F)),M.isScene===!0&&M.onAfterRender(y,M,L),ae.resetDefaultState(),A=-1,R=null,b.pop(),b.length>0?(g=b[b.length-1],Ce===!0&&E.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function tt(M,L,Z,B){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)Z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)g.pushLight(M),M.castShadow&&g.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||it.intersectsSprite(M)){B&&Me.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ce);const Q=de.update(M),he=M.material;he.visible&&x.push(M,Q,he,Z,Me.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||it.intersectsObject(M))){const Q=de.update(M),he=M.material;if(B&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Me.copy(M.boundingSphere.center)):(Q.boundingSphere===null&&Q.computeBoundingSphere(),Me.copy(Q.boundingSphere.center)),Me.applyMatrix4(M.matrixWorld).applyMatrix4(ce)),Array.isArray(he)){const Se=Q.groups;for(let Ie=0,Ge=Se.length;Ie<Ge;Ie++){const We=Se[Ie],et=he[We.materialIndex];et&&et.visible&&x.push(M,Q,et,Z,Me.z,We)}}else he.visible&&x.push(M,Q,he,Z,Me.z,null)}}const j=M.children;for(let Q=0,he=j.length;Q<he;Q++)tt(j[Q],L,Z,B)}function Dt(M,L,Z,B){const w=M.opaque,j=M.transmissive,Q=M.transparent;g.setupLightsView(Z),Ce===!0&&E.setGlobalState(y.clippingPlanes,Z),B&&Re.viewport(Y.copy(B)),w.length>0&&Ke(w,L,Z),j.length>0&&Ke(j,L,Z),Q.length>0&&Ke(Q,L,Z),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function ue(M,L,Z,B){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[B.id]===void 0&&(g.state.transmissionRenderTarget[B.id]=new bn(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?kn:qn,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Bt.workingColorSpace}));const j=g.state.transmissionRenderTarget[B.id],Q=B.viewport||Y;j.setSize(Q.z*y.transmissionResolutionScale,Q.w*y.transmissionResolutionScale);const he=y.getRenderTarget(),Se=y.getActiveCubeFace(),Ie=y.getActiveMipmapLevel();y.setRenderTarget(j),y.getClearColor(fe),oe=y.getClearAlpha(),oe<1&&y.setClearColor(16777215,.5),y.clear(),st&&W.render(Z);const Ge=y.toneMapping;y.toneMapping=Ai;const We=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),g.setupLightsView(B),Ce===!0&&E.setGlobalState(y.clippingPlanes,B),Ke(M,Z,B),Ye.updateMultisampleRenderTarget(j),Ye.updateRenderTargetMipmap(j),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let ut=0,_t=L.length;ut<_t;ut++){const wt=L[ut],bt=wt.object,ht=wt.geometry,yt=wt.material,xe=wt.group;if(yt.side===kt&&bt.layers.test(B.layers)){const Qe=yt.side;yt.side=gn,yt.needsUpdate=!0,rt(bt,Z,B,ht,yt,xe),yt.side=Qe,yt.needsUpdate=!0,et=!0}}et===!0&&(Ye.updateMultisampleRenderTarget(j),Ye.updateRenderTargetMipmap(j))}y.setRenderTarget(he,Se,Ie),y.setClearColor(fe,oe),We!==void 0&&(B.viewport=We),y.toneMapping=Ge}function Ke(M,L,Z){const B=L.isScene===!0?L.overrideMaterial:null;for(let w=0,j=M.length;w<j;w++){const Q=M[w],he=Q.object,Se=Q.geometry,Ie=Q.group;let Ge=Q.material;Ge.allowOverride===!0&&B!==null&&(Ge=B),he.layers.test(Z.layers)&&rt(he,L,Z,Se,Ge,Ie)}}function rt(M,L,Z,B,w,j){M.onBeforeRender(y,L,Z,B,w,j),M.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),w.onBeforeRender(y,L,Z,B,M,j),w.transparent===!0&&w.side===kt&&w.forceSinglePass===!1?(w.side=gn,w.needsUpdate=!0,y.renderBufferDirect(Z,L,B,w,M,j),w.side=pi,w.needsUpdate=!0,y.renderBufferDirect(Z,L,B,w,M,j),w.side=kt):y.renderBufferDirect(Z,L,B,w,M,j),M.onAfterRender(y,L,Z,B,w,j)}function $e(M,L,Z){L.isScene!==!0&&(L=Ae);const B=Ve.get(M),w=g.state.lights,j=g.state.shadowsArray,Q=w.state.version,he=G.getParameters(M,w.state,j,L,Z),Se=G.getProgramCacheKey(he);let Ie=B.programs;B.environment=M.isMeshStandardMaterial?L.environment:null,B.fog=L.fog,B.envMap=(M.isMeshStandardMaterial?vt:mt).get(M.envMap||B.environment),B.envMapRotation=B.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,Ie===void 0&&(M.addEventListener("dispose",X),Ie=new Map,B.programs=Ie);let Ge=Ie.get(Se);if(Ge!==void 0){if(B.currentProgram===Ge&&B.lightsStateVersion===Q)return qe(M,he),Ge}else he.uniforms=G.getUniforms(M),M.onBeforeCompile(he,y),Ge=G.acquireProgram(he,Se),Ie.set(Se,Ge),B.uniforms=he.uniforms;const We=B.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(We.clippingPlanes=E.uniform),qe(M,he),B.needsLights=ye(M),B.lightsStateVersion=Q,B.needsLights&&(We.ambientLightColor.value=w.state.ambient,We.lightProbe.value=w.state.probe,We.directionalLights.value=w.state.directional,We.directionalLightShadows.value=w.state.directionalShadow,We.spotLights.value=w.state.spot,We.spotLightShadows.value=w.state.spotShadow,We.rectAreaLights.value=w.state.rectArea,We.ltc_1.value=w.state.rectAreaLTC1,We.ltc_2.value=w.state.rectAreaLTC2,We.pointLights.value=w.state.point,We.pointLightShadows.value=w.state.pointShadow,We.hemisphereLights.value=w.state.hemi,We.directionalShadowMap.value=w.state.directionalShadowMap,We.directionalShadowMatrix.value=w.state.directionalShadowMatrix,We.spotShadowMap.value=w.state.spotShadowMap,We.spotLightMatrix.value=w.state.spotLightMatrix,We.spotLightMap.value=w.state.spotLightMap,We.pointShadowMap.value=w.state.pointShadowMap,We.pointShadowMatrix.value=w.state.pointShadowMatrix),B.currentProgram=Ge,B.uniformsList=null,Ge}function ot(M){if(M.uniformsList===null){const L=M.currentProgram.getUniforms();M.uniformsList=Vo.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function qe(M,L){const Z=Ve.get(M);Z.outputColorSpace=L.outputColorSpace,Z.batching=L.batching,Z.batchingColor=L.batchingColor,Z.instancing=L.instancing,Z.instancingColor=L.instancingColor,Z.instancingMorph=L.instancingMorph,Z.skinning=L.skinning,Z.morphTargets=L.morphTargets,Z.morphNormals=L.morphNormals,Z.morphColors=L.morphColors,Z.morphTargetsCount=L.morphTargetsCount,Z.numClippingPlanes=L.numClippingPlanes,Z.numIntersection=L.numClipIntersection,Z.vertexAlphas=L.vertexAlphas,Z.vertexTangents=L.vertexTangents,Z.toneMapping=L.toneMapping}function gt(M,L,Z,B,w){L.isScene!==!0&&(L=Ae),Ye.resetTextureUnits();const j=L.fog,Q=B.isMeshStandardMaterial?L.environment:null,he=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Gi,Se=(B.isMeshStandardMaterial?vt:mt).get(B.envMap||Q),Ie=B.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ge=!!Z.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),We=!!Z.morphAttributes.position,et=!!Z.morphAttributes.normal,ut=!!Z.morphAttributes.color;let _t=Ai;B.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(_t=y.toneMapping);const wt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,bt=wt!==void 0?wt.length:0,ht=Ve.get(B),yt=g.state.lights;if(Ce===!0&&(le===!0||M!==R)){const Ot=M===R&&B.id===A;E.setState(B,M,Ot)}let xe=!1;B.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==yt.state.version||ht.outputColorSpace!==he||w.isBatchedMesh&&ht.batching===!1||!w.isBatchedMesh&&ht.batching===!0||w.isBatchedMesh&&ht.batchingColor===!0&&w.colorTexture===null||w.isBatchedMesh&&ht.batchingColor===!1&&w.colorTexture!==null||w.isInstancedMesh&&ht.instancing===!1||!w.isInstancedMesh&&ht.instancing===!0||w.isSkinnedMesh&&ht.skinning===!1||!w.isSkinnedMesh&&ht.skinning===!0||w.isInstancedMesh&&ht.instancingColor===!0&&w.instanceColor===null||w.isInstancedMesh&&ht.instancingColor===!1&&w.instanceColor!==null||w.isInstancedMesh&&ht.instancingMorph===!0&&w.morphTexture===null||w.isInstancedMesh&&ht.instancingMorph===!1&&w.morphTexture!==null||ht.envMap!==Se||B.fog===!0&&ht.fog!==j||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==E.numPlanes||ht.numIntersection!==E.numIntersection)||ht.vertexAlphas!==Ie||ht.vertexTangents!==Ge||ht.morphTargets!==We||ht.morphNormals!==et||ht.morphColors!==ut||ht.toneMapping!==_t||ht.morphTargetsCount!==bt)&&(xe=!0):(xe=!0,ht.__version=B.version);let Qe=ht.currentProgram;xe===!0&&(Qe=$e(B,L,w));let ft=!1,Mt=!1,dt=!1;const Pt=Qe.getUniforms(),At=ht.uniforms;if(Re.useProgram(Qe.program)&&(ft=!0,Mt=!0,dt=!0),B.id!==A&&(A=B.id,Mt=!0),ft||R!==M){Re.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Pt.setValue(J,"projectionMatrix",M.projectionMatrix),Pt.setValue(J,"viewMatrix",M.matrixWorldInverse);const Vt=Pt.map.cameraPosition;Vt!==void 0&&Vt.setValue(J,De.setFromMatrixPosition(M.matrixWorld)),be.logarithmicDepthBuffer&&Pt.setValue(J,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Pt.setValue(J,"isOrthographic",M.isOrthographicCamera===!0),R!==M&&(R=M,Mt=!0,dt=!0)}if(w.isSkinnedMesh){Pt.setOptional(J,w,"bindMatrix"),Pt.setOptional(J,w,"bindMatrixInverse");const Ot=w.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),Pt.setValue(J,"boneTexture",Ot.boneTexture,Ye))}w.isBatchedMesh&&(Pt.setOptional(J,w,"batchingTexture"),Pt.setValue(J,"batchingTexture",w._matricesTexture,Ye),Pt.setOptional(J,w,"batchingIdTexture"),Pt.setValue(J,"batchingIdTexture",w._indirectTexture,Ye),Pt.setOptional(J,w,"batchingColorTexture"),w._colorsTexture!==null&&Pt.setValue(J,"batchingColorTexture",w._colorsTexture,Ye));const Gt=Z.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&P.update(w,Z,Qe),(Mt||ht.receiveShadow!==w.receiveShadow)&&(ht.receiveShadow=w.receiveShadow,Pt.setValue(J,"receiveShadow",w.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(At.envMap.value=Se,At.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&L.environment!==null&&(At.envMapIntensity.value=L.environmentIntensity),Mt&&(Pt.setValue(J,"toneMappingExposure",y.toneMappingExposure),ht.needsLights&&Ze(At,dt),j&&B.fog===!0&&me.refreshFogUniforms(At,j),me.refreshMaterialUniforms(At,B,pe,Fe,g.state.transmissionRenderTarget[M.id]),Vo.upload(J,ot(ht),At,Ye)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Vo.upload(J,ot(ht),At,Ye),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Pt.setValue(J,"center",w.center),Pt.setValue(J,"modelViewMatrix",w.modelViewMatrix),Pt.setValue(J,"normalMatrix",w.normalMatrix),Pt.setValue(J,"modelMatrix",w.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const Ot=B.uniformsGroups;for(let Vt=0,$t=Ot.length;Vt<$t;Vt++){const Kt=Ot[Vt];m.update(Kt,Qe),m.bind(Kt,Qe)}}return Qe}function Ze(M,L){M.ambientLightColor.needsUpdate=L,M.lightProbe.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function ye(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(M,L,Z){const B=Ve.get(M);B.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ve.get(M.texture).__webglTexture=L,Ve.get(M.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:Z,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){const Z=Ve.get(M);Z.__webglFramebuffer=L,Z.__useDefaultFramebuffer=L===void 0};const _e=J.createFramebuffer();this.setRenderTarget=function(M,L=0,Z=0){F=M,I=L,q=Z;let B=!0,w=null,j=!1,Q=!1;if(M){const Se=Ve.get(M);if(Se.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(J.FRAMEBUFFER,null),B=!1;else if(Se.__webglFramebuffer===void 0)Ye.setupRenderTarget(M);else if(Se.__hasExternalTextures)Ye.rebindTextures(M,Ve.get(M.texture).__webglTexture,Ve.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const We=M.depthTexture;if(Se.__boundDepthTexture!==We){if(We!==null&&Ve.has(We)&&(M.width!==We.image.width||M.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(M)}}const Ie=M.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Q=!0);const Ge=Ve.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ge[L])?w=Ge[L][Z]:w=Ge[L],j=!0):M.samples>0&&Ye.useMultisampledRTT(M)===!1?w=Ve.get(M).__webglMultisampledFramebuffer:Array.isArray(Ge)?w=Ge[Z]:w=Ge,Y.copy(M.viewport),ee.copy(M.scissor),re=M.scissorTest}else Y.copy(je).multiplyScalar(pe).floor(),ee.copy(Pe).multiplyScalar(pe).floor(),re=He;if(Z!==0&&(w=_e),Re.bindFramebuffer(J.FRAMEBUFFER,w)&&B&&Re.drawBuffers(M,w),Re.viewport(Y),Re.scissor(ee),Re.setScissorTest(re),j){const Se=Ve.get(M.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+L,Se.__webglTexture,Z)}else if(Q){const Se=L;for(let Ie=0;Ie<M.textures.length;Ie++){const Ge=Ve.get(M.textures[Ie]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Ie,Ge.__webglTexture,Z,Se)}}else if(M!==null&&Z!==0){const Se=Ve.get(M.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Se.__webglTexture,Z)}A=-1},this.readRenderTargetPixels=function(M,L,Z,B,w,j,Q,he=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ve.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Q!==void 0&&(Se=Se[Q]),Se){Re.bindFramebuffer(J.FRAMEBUFFER,Se);try{const Ie=M.textures[he],Ge=Ie.format,We=Ie.type;if(!be.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-B&&Z>=0&&Z<=M.height-w&&(M.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+he),J.readPixels(L,Z,B,w,K.convert(Ge),K.convert(We),j))}finally{const Ie=F!==null?Ve.get(F).__webglFramebuffer:null;Re.bindFramebuffer(J.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(M,L,Z,B,w,j,Q,he=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ve.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Q!==void 0&&(Se=Se[Q]),Se)if(L>=0&&L<=M.width-B&&Z>=0&&Z<=M.height-w){Re.bindFramebuffer(J.FRAMEBUFFER,Se);const Ie=M.textures[he],Ge=Ie.format,We=Ie.type;if(!be.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,et),J.bufferData(J.PIXEL_PACK_BUFFER,j.byteLength,J.STREAM_READ),M.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+he),J.readPixels(L,Z,B,w,K.convert(Ge),K.convert(We),0);const ut=F!==null?Ve.get(F).__webglFramebuffer:null;Re.bindFramebuffer(J.FRAMEBUFFER,ut);const _t=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await wd(J,_t,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,et),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,j),J.deleteBuffer(et),J.deleteSync(_t),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,L=null,Z=0){const B=Math.pow(2,-Z),w=Math.floor(M.image.width*B),j=Math.floor(M.image.height*B),Q=L!==null?L.x:0,he=L!==null?L.y:0;Ye.setTexture2D(M,0),J.copyTexSubImage2D(J.TEXTURE_2D,Z,0,0,Q,he,w,j),Re.unbindTexture()};const Ne=J.createFramebuffer(),se=J.createFramebuffer();this.copyTextureToTexture=function(M,L,Z=null,B=null,w=0,j=null){j===null&&(w!==0?(Dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),j=w,w=0):j=0);let Q,he,Se,Ie,Ge,We,et,ut,_t;const wt=M.isCompressedTexture?M.mipmaps[j]:M.image;if(Z!==null)Q=Z.max.x-Z.min.x,he=Z.max.y-Z.min.y,Se=Z.isBox3?Z.max.z-Z.min.z:1,Ie=Z.min.x,Ge=Z.min.y,We=Z.isBox3?Z.min.z:0;else{const Gt=Math.pow(2,-w);Q=Math.floor(wt.width*Gt),he=Math.floor(wt.height*Gt),M.isDataArrayTexture?Se=wt.depth:M.isData3DTexture?Se=Math.floor(wt.depth*Gt):Se=1,Ie=0,Ge=0,We=0}B!==null?(et=B.x,ut=B.y,_t=B.z):(et=0,ut=0,_t=0);const bt=K.convert(L.format),ht=K.convert(L.type);let yt;L.isData3DTexture?(Ye.setTexture3D(L,0),yt=J.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ye.setTexture2DArray(L,0),yt=J.TEXTURE_2D_ARRAY):(Ye.setTexture2D(L,0),yt=J.TEXTURE_2D),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,L.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,L.unpackAlignment);const xe=J.getParameter(J.UNPACK_ROW_LENGTH),Qe=J.getParameter(J.UNPACK_IMAGE_HEIGHT),ft=J.getParameter(J.UNPACK_SKIP_PIXELS),Mt=J.getParameter(J.UNPACK_SKIP_ROWS),dt=J.getParameter(J.UNPACK_SKIP_IMAGES);J.pixelStorei(J.UNPACK_ROW_LENGTH,wt.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,wt.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,Ie),J.pixelStorei(J.UNPACK_SKIP_ROWS,Ge),J.pixelStorei(J.UNPACK_SKIP_IMAGES,We);const Pt=M.isDataArrayTexture||M.isData3DTexture,At=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){const Gt=Ve.get(M),Ot=Ve.get(L),Vt=Ve.get(Gt.__renderTarget),$t=Ve.get(Ot.__renderTarget);Re.bindFramebuffer(J.READ_FRAMEBUFFER,Vt.__webglFramebuffer),Re.bindFramebuffer(J.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let Kt=0;Kt<Se;Kt++)Pt&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ve.get(M).__webglTexture,w,We+Kt),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ve.get(L).__webglTexture,j,_t+Kt)),J.blitFramebuffer(Ie,Ge,Q,he,et,ut,Q,he,J.DEPTH_BUFFER_BIT,J.NEAREST);Re.bindFramebuffer(J.READ_FRAMEBUFFER,null),Re.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(w!==0||M.isRenderTargetTexture||Ve.has(M)){const Gt=Ve.get(M),Ot=Ve.get(L);Re.bindFramebuffer(J.READ_FRAMEBUFFER,Ne),Re.bindFramebuffer(J.DRAW_FRAMEBUFFER,se);for(let Vt=0;Vt<Se;Vt++)Pt?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Gt.__webglTexture,w,We+Vt):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Gt.__webglTexture,w),At?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ot.__webglTexture,j,_t+Vt):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ot.__webglTexture,j),w!==0?J.blitFramebuffer(Ie,Ge,Q,he,et,ut,Q,he,J.COLOR_BUFFER_BIT,J.NEAREST):At?J.copyTexSubImage3D(yt,j,et,ut,_t+Vt,Ie,Ge,Q,he):J.copyTexSubImage2D(yt,j,et,ut,Ie,Ge,Q,he);Re.bindFramebuffer(J.READ_FRAMEBUFFER,null),Re.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else At?M.isDataTexture||M.isData3DTexture?J.texSubImage3D(yt,j,et,ut,_t,Q,he,Se,bt,ht,wt.data):L.isCompressedArrayTexture?J.compressedTexSubImage3D(yt,j,et,ut,_t,Q,he,Se,bt,wt.data):J.texSubImage3D(yt,j,et,ut,_t,Q,he,Se,bt,ht,wt):M.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,j,et,ut,Q,he,bt,ht,wt.data):M.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,j,et,ut,wt.width,wt.height,bt,wt.data):J.texSubImage2D(J.TEXTURE_2D,j,et,ut,Q,he,bt,ht,wt);J.pixelStorei(J.UNPACK_ROW_LENGTH,xe),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Qe),J.pixelStorei(J.UNPACK_SKIP_PIXELS,ft),J.pixelStorei(J.UNPACK_SKIP_ROWS,Mt),J.pixelStorei(J.UNPACK_SKIP_IMAGES,dt),j===0&&L.generateMipmaps&&J.generateMipmap(yt),Re.unbindTexture()},this.initRenderTarget=function(M){Ve.get(M).__webglFramebuffer===void 0&&Ye.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ye.setTextureCube(M,0):M.isData3DTexture?Ye.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ye.setTexture2DArray(M,0):Ye.setTexture2D(M,0),Re.unbindTexture()},this.resetState=function(){I=0,q=0,F=null,Re.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Bt._getUnpackColorSpace()}}const gx=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Ha,AddEquation:Hn,AddOperation:Yh,AdditiveBlending:Ho,AgXToneMapping:Tc,AlphaFormat:Ic,AlwaysCompare:of,AlwaysDepth:Zo,AlwaysStencilFunc:oc,ArcCurve:Ef,ArrayCamera:Ff,BackSide:gn,BasicDepthPacking:Jh,Box3:ri,BoxGeometry:Yn,BoxHelper:Ip,BufferAttribute:vn,BufferGeometry:Nt,ByteType:Rc,Camera:kc,CanvasTexture:mn,CapsuleGeometry:Xc,CatmullRomCurve3:il,CineonToneMapping:Ec,CircleGeometry:Vs,ClampToEdgeWrapping:ki,Clock:Of,Color:St,ColorManagement:Bt,ConeGeometry:Bi,ConstantAlphaFactor:Xh,ConstantColorFactor:Hh,Controls:Lp,CubeCamera:mf,CubeReflectionMapping:os,CubeRefractionMapping:as,CubeTexture:Vc,CubeUVReflectionMapping:Fr,CubicBezierCurve:jc,CubicBezierCurve3:bf,CullFaceBack:ic,CullFaceFront:Ih,CullFaceNone:Dh,Curve:ai,CurvePath:wf,CustomBlending:Mc,CustomToneMapping:bc,CylinderGeometry:Qt,Data3DTexture:ff,DataArrayTexture:Fc,DataTexture:Qs,DepthFormat:Xs,DepthStencilFormat:cs,DepthTexture:tl,DirectionalLight:Rp,DoubleSide:kt,DstAlphaFactor:qo,DstColorFactor:jo,DynamicDrawUsage:af,EdgesGeometry:Jd,EllipseCurve:nl,EqualCompare:tf,EqualDepth:$o,EquirectangularReflectionMapping:Ar,EquirectangularRefractionMapping:ta,Euler:jn,EventDispatcher:Hi,ExternalTexture:Wc,ExtrudeGeometry:wi,Float32BufferAttribute:Rt,FloatType:Wn,Fog:Gc,FogExp2:Qa,FrontSide:pi,Frustum:el,GLSL3:ac,GreaterCompare:nf,GreaterDepth:Qo,GreaterEqualCompare:rf,GreaterEqualDepth:Ko,GridHelper:Dp,Group:Tt,HalfFloatType:kn,HemisphereLight:Tp,IcosahedronGeometry:Gs,ImageUtils:uf,InstancedBufferAttribute:lc,InstancedMesh:fn,IntType:Wa,InterleavedBuffer:vf,InterleavedBufferAttribute:Ir,KeepStencilOp:Qi,Layers:Ka,LessCompare:ef,LessDepth:Jo,LessEqualCompare:zc,LessEqualDepth:rs,Light:rl,Line:Sf,LineBasicMaterial:us,LineCurve:Yc,LineCurve3:Tf,LineSegments:Ys,LinearFilter:Bn,LinearMipmapLinearFilter:Ti,LinearMipmapNearestFilter:Bo,LinearSRGBColorSpace:Gi,LinearToneMapping:Sc,LinearTransfer:Rr,MOUSE:ld,Material:oi,MathUtils:qs,Matrix3:It,Matrix4:Ft,MaxEquation:Nh,Mesh:Je,MeshBasicMaterial:pn,MeshDepthMaterial:Uf,MeshDistanceMaterial:zf,MeshLambertMaterial:Lf,MeshNormalMaterial:If,MeshPhysicalMaterial:Xn,MeshStandardMaterial:jt,MinEquation:zh,MirroredRepeatWrapping:na,MixOperation:jh,MultiplyBlending:rc,MultiplyOperation:Ga,NearestFilter:Sn,NearestMipmapLinearFilter:xr,NearestMipmapNearestFilter:Zh,NeutralToneMapping:wc,NeverCompare:Qh,NeverDepth:Yo,NoBlending:dn,NoColorSpace:bi,NoToneMapping:Ai,NormalBlending:is,NotEqualCompare:sf,NotEqualDepth:ea,Object3D:Zt,ObjectSpaceNormalMap:Kh,OctahedronGeometry:Kc,OneFactor:Fh,OneMinusConstantAlphaFactor:qh,OneMinusConstantColorFactor:Wh,OneMinusDstAlphaFactor:kh,OneMinusDstColorFactor:Vh,OneMinusSrcAlphaFactor:Xo,OneMinusSrcColorFactor:Bh,OrthographicCamera:al,PCFShadowMap:vc,PCFSoftShadowMap:_c,PMREMGenerator:Fa,Path:Na,PerspectiveCamera:On,Plane:Oi,PlaneGeometry:rn,PointLight:ol,Points:yf,PointsMaterial:Hc,PolyhedronGeometry:kr,QuadraticBezierCurve:Zc,QuadraticBezierCurve3:Jc,Quaternion:Ks,RED_GREEN_RGTC2_Format:Ca,RED_RGTC1_Format:Aa,REVISION:"180",RGBADepthPacking:$h,RGBAFormat:Pn,RGBAIntegerFormat:Ja,RGBA_ASTC_10x10_Format:Sa,RGBA_ASTC_10x5_Format:va,RGBA_ASTC_10x6_Format:_a,RGBA_ASTC_10x8_Format:Ma,RGBA_ASTC_12x10_Format:ya,RGBA_ASTC_12x12_Format:Ea,RGBA_ASTC_4x4_Format:ua,RGBA_ASTC_5x4_Format:ha,RGBA_ASTC_5x5_Format:fa,RGBA_ASTC_6x5_Format:da,RGBA_ASTC_6x6_Format:pa,RGBA_ASTC_8x5_Format:ma,RGBA_ASTC_8x6_Format:ga,RGBA_ASTC_8x8_Format:xa,RGBA_BPTC_Format:ba,RGBA_ETC2_EAC_Format:ca,RGBA_PVRTC_2BPPV1_Format:oa,RGBA_PVRTC_4BPPV1_Format:ra,RGBA_S3TC_DXT1_Format:Sr,RGBA_S3TC_DXT3_Format:yr,RGBA_S3TC_DXT5_Format:Er,RGBFormat:Lc,RGB_BPTC_SIGNED_Format:Ta,RGB_BPTC_UNSIGNED_Format:wa,RGB_ETC1_Format:aa,RGB_ETC2_Format:la,RGB_PVRTC_2BPPV1_Format:sa,RGB_PVRTC_4BPPV1_Format:ia,RGB_S3TC_DXT1_Format:Mr,RGFormat:Uc,RGIntegerFormat:Za,RawShaderMaterial:Df,Ray:Br,Raycaster:Cp,RedFormat:ja,RedIntegerFormat:Ya,ReinhardToneMapping:yc,RenderTarget:hf,RepeatWrapping:Tn,ReverseSubtractEquation:Uh,RingGeometry:Js,SIGNED_RED_GREEN_RGTC2_Format:Pa,SIGNED_RED_RGTC1_Format:Ra,SRGBColorSpace:Xt,SRGBTransfer:Wt,Scene:xf,ShaderChunk:Lt,ShaderLib:ei,ShaderMaterial:nn,Shape:hi,ShapeGeometry:sl,ShapeUtils:fi,ShortType:Cc,Source:$a,Sphere:Wi,SphereGeometry:Gn,Spherical:Pp,SplineCurve:$c,Sprite:Xd,SpriteMaterial:_f,SrcAlphaFactor:Wo,SrcAlphaSaturateFactor:Gh,SrcColorFactor:Oh,StaticDrawUsage:Da,SubtractEquation:Lh,SubtractiveBlending:sc,TOUCH:cd,TangentSpaceNormalMap:Or,Texture:xn,TorusGeometry:Nr,Triangle:Cn,TubeGeometry:Vr,UVMapping:Ac,Uint16BufferAttribute:Oc,Uint32BufferAttribute:Bc,UniformsLib:pt,UniformsUtils:ni,UnsignedByteType:qn,UnsignedInt101111Type:Dc,UnsignedInt248Type:ls,UnsignedInt5999Type:Pc,UnsignedIntType:Vi,UnsignedShort4444Type:Xa,UnsignedShort5551Type:qa,UnsignedShortType:Ws,VSMShadowMap:ci,Vector2:Xe,Vector3:$,Vector4:Yt,WebGLCoordinateSystem:ii,WebGLCubeRenderTarget:gf,WebGLRenderTarget:bn,WebGLRenderer:mx,WebGLUtils:Wf,WebGPUCoordinateSystem:Cr,WebXRController:ko,ZeroFactor:Ns,createCanvasElement:cf},Symbol.toStringTag,{value:"Module"})),pc=56,mc=38,xx=3.8,vx=(i=pc,e=mc)=>({x:i/pc,z:e/mc});function _x(){const i=[],e=[],t=[],n=[],s=new Set,r=(u,l,c,d,f,p,v,x,g)=>Object.freeze({id:u,label:l,x0:c,x1:d,z0:f,z1:p,pcs:v,side:x,kind:g});for(let u=0;u<5;u++){let l=-13.7+5.8*u,c=-13.7+5.8*(u+1);i.push(r("N"+(u+1),"Aula "+(u+1),l,c,-14.5,-6.5,4,"upper","classroom"),r("S"+(u+1),"Aula "+(u+6),l,c,6.5,14.5,4,"lower","classroom"))}e.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function o(u,l,c,d,f){const p=[u,l,c,d,f].map(v=>typeof v=="number"?v.toFixed(6):v).join(":");s.has(p)||(s.add(p),t.push(Object.freeze({axis:u,x0:l,z0:c,x1:d,z1:f})))}for(const u of[...i,...e]){const{x0:l,x1:c,z0:d,z1:f,side:p}=u,v=(l+c)/2,x=p==="upper"?f:d,g=p==="upper"?d:f;o("z",l,g,c,g),o("x",l,d,l,f),o("x",c,d,c,f),o("z",l,x,v-.72,x),o("z",v+.72,x,c,x),n.push(Object.freeze({id:(u.kind==="bathroom"?"bano-":"aula-")+u.id,label:u.label,x:v,z:x,side:"z",roomSide:p,kind:u.kind}))}const a=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],h=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(e),walls:Object.freeze(t),doors:Object.freeze(n),stairs:Object.freeze(a.map(Object.freeze)),elevators:Object.freeze(h.map(Object.freeze))}}const tr=_x(),Xf=tr.rooms,Mx=tr.bathrooms,Sx=tr.walls,yx=tr.doors,Ex=tr.stairs,eu=tr.elevators;eu[0];function bx(){const i=[],e=[],t=[],n=[],s=new Set;function r(f,p,v,x,g){const S=[f,p,v,x,g].join(":");s.has(S)||(s.add(S),n.push({axis:f,x0:p,z0:v,x1:x,z1:g}))}const o=Object.freeze({w:1.9,A:{x0:-10.2,x1:-8.3,zStart:-2.45},B:{z0:-6.4,z1:-4.5,xEnd:-13.3},C:{x0:-13.3,x1:-11.4},D:{z0:-10.2,z1:-8.3,xEnd:-19.8},back:-15.3,divider:-15.4,left:-21.2,right:-8}),a=o.D.z0,h=[{id:"S110",label:"Laboratorio 110",sign:"LAB. 110",x0:o.divider,x1:o.right,doorX:(o.C.x0+o.C.x1)/2,aforo:25},{id:"S210",label:"Salón 210",sign:"SALÓN 210",x0:o.left,x1:o.divider,doorX:-18,aforo:20}];for(const f of h)i.push({id:f.id,label:f.label,x0:f.x0,x1:f.x1,z0:o.back,z1:a,pcs:4,side:"upper",kind:"classroom",aforo:f.aforo}),r("z",f.x0,o.back,f.x1,o.back),r("x",f.x0,o.back,f.x0,a),r("x",f.x1,o.back,f.x1,a),r("z",f.x0,a,f.doorX-.72,a),r("z",f.doorX+.72,a,f.x1,a),t.push({id:"p1-"+f.id,label:f.label,sign:f.sign,aforo:f.aforo,x:f.doorX,z:a,side:"z",roomSide:"upper",kind:"classroom"});e.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),e.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const u=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],l=eu.map(f=>({...f}));return{rooms:i,bathrooms:e,doors:t,walls:n,stairs:u,elevators:l,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4},zigzag:o}}const Ei=bx(),Tx=(i=1)=>i===0?Ei.rooms:Xf;function I2(i=1,e=1,t=1){const n=[];for(const s of Tx(t).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,o=(s.z0+s.z1)/2;for(const a of[-1.35,1.05])for(const h of t===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+h)*i,z:(o+a)*e,room:s.id})}return n}const at=Ei.atrium,Nn=10.2;function si(i,e,t,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const o=new mn(r);return o.colorSpace=Xt,o.anisotropy=8,s&&(o.wrapS=o.wrapT=Tn,o.repeat.set(...s)),n?new pn({map:o,toneMapped:!1,side:kt}):new jt({map:o,roughness:.8,side:kt})}function tu(i,e,t,n,s,r){let o=7;const a=()=>(o=o*16807%2147483647)/2147483647;for(let h=0;h<n;h++)i.fillStyle=s[h%s.length],i.fillRect(a()*e,a()*t,r*(.5+a()),r*(.5+a()))}function Si(i,e){return si(256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),tu(t,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:e})}function Zl(i,e,t){return si(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),tu(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let o=0;o<70;o++)n.fillStyle="#8b857b1a",n.fillRect(o*67%s,o*37%r,2,22+o%5*7);n.strokeStyle=e,n.lineWidth=2;for(let o=0;o<=2;o++)n.beginPath(),n.moveTo(o*128,0),n.lineTo(o*128,r),n.moveTo(0,o*128),n.lineTo(s,o*128),n.stroke()},{lit:!1,repeat:t})}function qf(i,e,t,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r,a=e+n*Math.cos(o),h=t+n*Math.sin(o);r?i.lineTo(a,h):i.moveTo(a,h)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(e+n*.45,t-n*.34),i.lineTo(e-n*.3,t-n*.34),i.lineTo(e-n*.42,t-n*.05),i.lineTo(e+n*.42,t+n*.05),i.lineTo(e+n*.3,t+n*.34),i.lineTo(e-n*.45,t+n*.34),i.stroke()}function ns(i,e,t,n,s,r){e.forEach((o,a)=>i.fillText(o,t,n+a*s,r))}function Sh(i,e,t){const s=Math.round(512*t/e);return si(512,s,r=>{const o=i==="idiomas",a=s*.58;r.fillStyle=o?"#5aa9d6":"#17306f",r.fillRect(0,0,512,a),r.fillStyle="#f4f5f6",r.fillRect(0,a,512,s-a),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const h=s*.19;if(o){r.strokeRect(150,h-135,105,75),r.strokeRect(255,h-155,105,75);for(const u of[170,342])r.beginPath(),r.arc(u,h,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(u-55,h+135),r.lineTo(u-45,h+70),r.lineTo(u+45,h+70),r.lineTo(u+55,h+135),r.stroke()}else r.strokeRect(165,h-70,182,128),r.beginPath(),r.moveTo(165,h+20),r.lineTo(347,h+20),r.moveTo(256,h+58),r.lineTo(256,h+105),r.moveTo(205,h+108),r.lineTo(307,h+108),r.stroke();r.textAlign="center",r.textBaseline="middle",o?(r.font="900 76px Arial",r.fillStyle="#fff",ns(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",ns(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",ns(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",ns(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${o?60:52}px Arial`,ns(r,o?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,o?s*.675:s*.637,s*(o?.03:.027),420),qf(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(o?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(o?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function tn(i,e,t,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:o=800}={}){const h=Math.max(64,Math.round(768*e/i));return si(768,h,u=>{u.fillStyle=n,u.fillRect(0,0,768,h),u.fillStyle=s,u.textAlign="center",u.textBaseline="middle";const l=h/t.length;u.font=`${o} ${Math.round(l*r)}px Arial`,t.forEach((c,d)=>u.fillText(c,768/2,l*(d+.53),744))})}function Fi(){return si(512,320,(i,e,t)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,e,t),i.fillStyle="#1b4a8c",i.fillRect(0,0,e,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let o=0;o<6;o++)i.fillRect(s+7,r+52+o*9,50+o*13%18,3)}})}function Jl(i,e,t){return si(256,Math.round(256*e/i),(n,s,r)=>{n.fillStyle=t?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),qf(n,52,r*.55,30,t?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=t?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function yh(i,e){return si(256,Math.round(256*e/i),(t,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,o)=>{t.fillStyle=r,t.fillRect(0,o*s/6,n,s/6+1)}),t.fillStyle="#fff",t.fillRect(55,12,146,40),t.fillStyle="#10295c",t.textAlign="center",t.textBaseline="middle",t.font="800 24px Arial",t.fillText("SENATI",n/2,33),t.fillStyle="#fff",t.font="900 43px Arial",ns(t,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),t.fillStyle="#ffd23f",t.font="900 31px Arial",ns(t,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),t.fillStyle="#fff",t.fillRect(n/2-34,s*.79,68,68),t.fillStyle="#111";for(let r=0;r<30;r++)t.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function wx({parent:i,levelHeight:e,levels:t,X:n,Z:s,floorWallBoxes:r,put:o,mat:a}){const h=new Tt;h.name="Hall central SENATI · primer piso según fotos",i.add(h);const u=e*t;r[0];const l=(m,_,T,D,V,U,X)=>o(h,n(_-m),D-T,s(U-V),n((m+_)/2),(T+D)/2,s((V+U)/2),X,!1),c=(m,_,T,D,V)=>r[m].push({x0:n(_),x1:n(T),z0:s(D),z1:s(V)}),d=(m,_,T,D,V,U,X)=>{l(m,_,T,D,V,U,X),c(0,m,_,V,U)},f={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function p(m,_,T,D,V,U,X,H){const te=m[1]==="x"?s(1):n(1),ge=new Je(new rn(V*te,U),X);return ge.position.set(n(_),T,s(D)),ge.rotation.y=f[m],H&&(ge.name=H),h.add(ge),ge}const v=new pn({color:16645360,toneMapped:!1}),x=a("#e9eae6",.88),g=a("#ece9df",.9),S=a("#1750a4",.62),b=a("#132e63",.7),y=a("#a5262a",.55,.2),z=a("#8f989e",.42,.5),I=a("#202429",.55,.25),q=a("#dfe3e4",.4,.3),F=a("#8c3a28",.65),A=a("#4a4f55",.8),R=new jt({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),Y=new jt({color:13622493,roughness:.7,emissive:3161150}),ee=new jt({color:15986650,roughness:.9,emissive:6972752}),re=Si("#7d6c5c",[3,7]),fe=Si("#8b7a69",[8,1]),oe=Si("#7f8b8d",[1,8]),ve=Si("#aa9a83",[5,2]),Fe=Si("#8e8a82",[1,2]),pe=Zl("#bcb9b1","#8f8c84",[28,18]);function we(m,_,T,D,V,U){const X=new Je(new rn(n(_-m),s(D-T)),V);X.rotation.x=-Math.PI/2,X.position.set(n((m+_)/2),U,s((T+D)/2)),h.add(X)}we(-21.43,23.8,-15,13.5,pe,.081),we(-7.4,at.x1,5.35,Nn,Zl("#ae9a80","#877560",[18,5]),.084);const Le=e-.09,je=(m,_,T,D,V=g)=>d(m,_,0,Le,T,D,V),Pe=Ei.zigzag;je(-21.43,Pe.A.x0,-2.57,-2.45,ve),je(Pe.A.x1,-7.65,-2.57,-2.45,ve),je(-21.43,-16.06,.95,1.07,S),je(-12.74,-7.65,.95,1.07,g),l(-12.74,-7.65,0,1.05,.935,.95,S);const He=.12,it=(m,_,T,D,V=g)=>je(m,_,T,D,V);it(Pe.A.x0-He,Pe.A.x0,Pe.B.z1,-2.45),it(Pe.A.x1,Pe.A.x1+He,Pe.B.z0-He,-2.45),it(Pe.C.x0-He,Pe.A.x0,Pe.B.z1,Pe.B.z1+He),it(Pe.C.x1,Pe.A.x1,Pe.B.z0-He,Pe.B.z0),it(Pe.C.x0-He,Pe.C.x0,Pe.D.z1,Pe.B.z1),it(Pe.C.x1,Pe.C.x1+He,Pe.D.z0,Pe.B.z0),it(Pe.D.xEnd-He,Pe.C.x0,Pe.D.z1,Pe.D.z1+He),it(Pe.D.xEnd-He,Pe.D.xEnd,Pe.D.z0,Pe.D.z1+He);for(const m of Ei.doors){const _=m.id==="p1-S110";p("+z",m.x,2.76,m.z+.075,1.15,.42,tn(1.15,.42,[m.sign||m.label.toUpperCase()]),"Rótulo "+m.label),p("+z",m.x-.95,1.9,m.z+.07,.34,.3,tn(.34,.3,["AFORO",String(m.aforo)],{bg:"#142a78",size:.32}),"Aforo "+m.label),_&&p("+z",m.x-.95,1.55,m.z+.07,.34,.18,tn(.34,.18,["ETI Lab. 110"],{bg:"#4a6fa8",size:.4}),"Placa ETI Laboratorio 110")}{const m=Ei.doors[0].x,_=Ei.doors[0].z;l(m-.76,m+.76,2.38,2.5,_-.07,_+.07,q);for(const T of[m-.76,m,m+.76])l(T-.035,T+.035,0,2.5,_-.07,_+.07,q)}{const _=Pe.D.z1;l(-16.2-.5,-16.2+.5,0,2.2,_-.035,_,a("#8d9195",.55,.2)),p("-z",-16.2+.2,1.55,_-.04,.3,.42,tn(.3,.42,["PROHIBIDO","EL INGRESO"],{bg:"#fff",fg:"#b01820",size:.3}),"Cartel prohibido"),p("-z",-16.2-.2,1.2,_-.04,.34,.28,tn(.34,.28,["AFORO","4"],{bg:"#142a78",size:.32}),"Aforo cuarto técnico")}{const m=Pe.D.xEnd,_=(Pe.D.z0+Pe.D.z1)/2;l(m+.005,m+.05,0,2.15,_-.45,_+.45,q),l(m+.045,m+.06,.1,2.08,_-.38,_+.38,Y)}p("-x",Pe.A.x1-.01,1.9,-3.6,.5,.7,tn(.5,.7,["+","CAMILLA"],{bg:"#17824a",size:.3}),"Señal de camilla"),p("+z",-15,2.76,Pe.D.z0+.075,.95,.28,tn(.95,.28,["► SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA"),p("+z",Pe.A.x1-.9,1.72,Pe.B.z0+.01,1.1,.8,Fi(),"Panel de avisos (zigzag)"),l(Pe.A.x0+.1,Pe.A.x0+.19,3,3.09,Pe.B.z1,-2.45,y),l(Pe.C.x0,Pe.A.x0,3,3.09,Pe.B.z1-.19,Pe.B.z1-.1,y),l(Pe.C.x0+.1,Pe.C.x0+.19,3,3.09,Pe.D.z1,Pe.B.z1,y),l(Pe.D.xEnd,Pe.C.x0,3,3.09,Pe.D.z1-.19,Pe.D.z1-.1,y);for(const[m,_]of[[.95,4.4],[5.6,9.8],[11,13.5]])je(-16.06,-15.94,m,_);for(const[m,_]of[[1.07,6.4],[7.8,13.5]])je(-12.86,-12.74,m,_);je(-16.06,-12.74,13.5,13.62),p("-z",-14.4,1.75,13.485,1.5,1,Fi());for(const m of[4.4,9.8,6.4]){const _=m===6.4?-12.8:-16,T=m===6.4?1.4:1.2;l(_-.09,_+.09,2.5,Le,m,m+T,g);for(const D of[m,m+T])l(_-.1,_+.1,0,2.5,D-.045,D+.045,S)}p("-x",-12.875,2.85,7.1,1.35,.5,tn(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),l(-12.97,-12.89,.02,2.42,7.84,9.1,a("#b9c4c9",.5,.3)),je(-12.86,-7.65,7.8,7.92),je(-7.65,-7.4,4.6,7.92,re);for(const m of Ei.stairs)for(const _ of[m.xMin-.08,m.xMax+.08])d(_-.05,_+.05,0,1.1,m.zTop,m.zBottom,a("#d5d9da",.8));const Ce=a("#f6f7f4",.3),le=Zl("#bcd3d6","#8fadb3",[4,4]);for(const m of Ei.bathrooms){const _=m.id==="WC1",T=(m.z0+m.z1)/2;we(m.x0,m.x1,m.z0,m.z1,le,.086),je(m.x0-.12,m.x0,m.z0,m.z1),je(m.x0,-16.06,m.z0-.06,m.z0+.06),je(m.x0,-16.06,m.z1-.06,m.z1+.06);for(const V of[m.z0+.65,m.z1-.65])d(m.x0+.2,m.x0+.85,.1,.52,V-.24,V+.24,Ce),l(m.x0+.05,m.x0+.24,.4,.95,V-.26,V+.26,Ce);d(m.x0,m.x0+1.6,0,2,T-.05,T+.05,a("#cdd7da",.7));for(const V of[-18.2,-17.1])d(V-.3,V+.3,.78,.92,m.z0+.06,m.z0+.5,Ce),p("+z",V,1.65,m.z0+.075,.62,.7,a("#9fc0cc",.12,.7));const D=_?5:10.4;p("+x",-15.925,2.76,D,1.3,.42,tn(1.3,.42,[_?"♂  HOMBRES":"♀  MUJERES"],{bg:_?"#1251a8":"#9b2c63"}),"SS. HH. "+(_?"Hombres":"Mujeres")),p("+x",-15.925,1.6,D-.92,.34,.5,tn(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[m,_,T]of[[-9.25,-1.7,"◄ LAB. 110 · SALÓN 210"],[-14.4,.2,"ESCALERAS · SS. HH. ►"]])p("-x",m,2.98,_,1.75,.34,tn(1.75,.34,[T]),T);l(-20.55,-20.3,2.78,Le,-2.45,.95,S),p("-x",-20.57,3.22,-.75,2.6,.72,tn(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),d(-19.4,-18.55,0,1.02,-2.45,-2.08,S),l(-19.42,-18.53,.5,.56,-2.1,-2.05,b);for(const m of[-17.5,-11.4])l(m-.52,m+.52,.02,2.42,-2.45,-2.4,q),l(m-.45,m+.45,.1,2.34,-2.4,-2.385,a("#b7c3c5",.6)),l(m+.26,m+.34,1.1,1.16,-2.385,-2.34,z);l(-16.72,-16.52,.55,1.18,-2.45,-2.28,y),d(-17.05,-16.55,0,Le,.62,.95,ve),p("-z",-18.15,1.72,.935,1.35,1.15,Fi()),p("-z",-20,1.65,.935,.72,1,tn(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),p("-z",-10.1,1.72,.92,1.7,1.1,Fi());for(const m of[-2.2,.65]){l(-21.2,-7.6,3.36,3.45,m,m+.09,y);for(let _=-20;_<-8;_+=2.4)l(_,_+.07,3.36,Le,m-.02,m+.11,y)}l(-21,-7.7,3.5,3.56,.2,.32,z);for(const m of[-19,-16.9,-14.4,-11.8,-9.4])l(m-.12,m+.12,3.59,3.63,-1.35,-.15,v);for(const m of[3,10])l(-15,-13.8,3.59,3.63,m-.1,m+.1,v);for(const[m,_]of[[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])l(m-.3,m+.3,3.59,3.63,_-.1,_+.1,v);const ce=at.x0-.25;l(ce,at.x0,0,u-.05,at.z0,-2.45,re),l(ce,at.x0,0,u-.05,.95,at.z1,re),l(ce,at.x0,3.12,u-.05,-2.45,.95,re),c(0,ce,at.x0,at.z0,-2.45),c(0,ce,at.x0,.95,at.z1),d(ce,at.x0,0,Le,at.z1,4.6,re),d(ce,at.x0,0,Le,7.92,Nn,re),d(ce,at.x0,0,Le,-Nn,at.z0,re),d(at.x0,-6.55,0,u-.7,1.35,3.85,oe);for(const m of[6.4,19.4])p("+x",-6.53,m,2.6,.62,.46,tn(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");p("+x",at.x0+.02,3.36,-.75,1.25,.36,tn(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const De=(m,_,T,D,V,U)=>{d(m-.06,m,.12,D+.12,_-T/2,_+T/2,I),p("+x",m+.006,D/2+.12,_,T,D,V,U),c(0,m-.25,m+.06,_-T/2,_+T/2),l(m-.28,m+.14,.08,.13,_-T/2,_+T/2,z)};De(-6.15,4.35,.86,2.15,Jl(.86,2.15,!1),"Roll-up ETI SENATI"),De(-6.15,3.18,.9,2.2,yh(.9,2.2),"Roll-up Dale play 1"),De(-6.15,2.16,.9,2.2,yh(.9,2.2),"Roll-up Dale play 2"),p("+x",at.x0+.02,1.72,5.75,1.3,1.05,Fi()),l(at.x0,at.x0+.015,1.1,2.35,1.02,1.34,v),p("+x",at.x0+.02,2.65,1.16,.3,.34,tn(.3,.34,["S"],{bg:"#17824a",size:.75}));const Me=at.x1,Ae=at.x1+.28,st=-.45,Et=.85;l(Me,Ae,0,u-.05,at.z0,st,re),l(Me,Ae,0,u-.05,Et,at.z1,re),l(Me,Ae,2.55,u-.05,st,Et,re),c(0,Me,Ae,at.z0,st),c(0,Me,Ae,Et,at.z1);for(const m of[st,Et])l(Me-.035,Me+.1,0,2.55,m-.05,m+.05,q);for(const m of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])l(Me-.07,Me,m-.62,m+.62,-.31,.71,q),l(Me-.085,Me-.07,m-.52,m+.52,-.21,.61,ee),l(Me-.095,Me-.085,m-.52,m-.46,-.21,.61,z),l(Me-.1,Me-.09,m+.2,m+.46,.2,.52,v),l(Me-.05,Me,m+.9,m+1.04,-.36,.76,q);p("-x",Me-.09,11.25,-2.4,2.65,13.6,Sh("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),p("-x",Me-.09,10.85,2.8,2.65,13.4,Sh("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),l(Me-.26,Me-.12,3.25,3.38,-Nn+.2,Nn-.2,y);for(let m=-9;m<10;m+=1.65)l(Me-.2,Me,3.2,3.43,m,m+.08,y);const J=tn(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});d(Me-.68,Me-.02,0,2.05,-3.55,-2.55,a("#b8161d",.5)),p("-x",Me-.69,1.08,-3.05,.88,1.82,J,"Máquina Coca-Cola"),d(Me-.68,Me-.02,0,2.05,-2.45,-1.4,I),p("-x",Me-.69,1.12,-1.93,.92,1.7,tn(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),p("-x",Me-.015,1.7,-4.05,.85,1.05,Fi()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((m,_)=>{const T=1.14+_*.37;d(Me-.52,Me-.14,.08,.88,T,T+.31,a(m,.65)),l(Me-.54,Me-.13,.88,.95,T-.01,T+.32,A),p("-x",Me-.528,.52,T+.155,.19,.2,tn(.19,.2,["♻"],{bg:m,fg:_?"#fff":"#26603c",size:.9}))}),p("-x",Me-.02,1.2,1.87,1.55,.24,tn(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),d(Me-.55,Me-.1,0,1.45,2.68,3.14,a("#16806d",.6)),p("-x",Me-.56,1.16,2.91,.4,.45,tn(.4,.45,["♻"],{bg:"#5aa646",size:.8})),d(Me-.35,Me-.24,.08,2.05,3.22,3.86,I),p("-x",Me-.36,1.06,3.54,.64,1.96,Jl(.64,1.96,!0),"Roll-up negro ETI"),p("-x",Me-.02,1.68,4.22,.68,1.55,Fi());function Ue(m){const _=m*Nn,T=m>0?"-z":"+z";d(at.x0,at.x1,0,Le,Math.min(_,_+m*.14),Math.max(_,_+m*.14),g);const D=_-m*.025,V=(U,X,H,te,ge,Te=.05)=>l(U,X,H,te,Math.min(D,D-m*Te),Math.max(D,D-m*Te),ge);for(let U=at.x0+.15,X=0;U<at.x1-1.5;U+=1.55,X++)X%5===3?V(U+.12,U+1.43,0,2.38,ee,.02):(V(U+.06,U+1.49,.08,.98,a("#dfe3dd",.85),.02),V(U+.06,U+1.49,1.05,2.34,R,.025),V(U+.75,U+.79,1.02,2.36,q,.05)),V(U-.045,U+.045,0,2.45,S,.07),V(U,U+1.55,1,1.06,q,.055);V(at.x0,at.x1,2.42,2.72,S,.11),V(at.x0,at.x1,2.72,Le,x,.03);for(const U of[-5.2,1.1,7.4])p(T,U,1.72,_-m*.12,1.05,.72,Fi());for(const U of[-2.6,4.9]){const X=m*(Nn-.58);for(let H=0;H<4;H++){const te=U+H*.55;l(te,te+.49,.43,.5,X-.24,X+.24,I),l(te,te+.49,.54,.98,X+m*.22-.035,X+m*.22+.035,I)}for(const H of[U+.1,U+2.06])l(H,H+.07,.08,.43,X-.2,X+.2,z);l(U,U+2.14,.34,.4,X-.04,X+.04,z),c(0,U,U+2.14,X-.28,X+.28)}for(const U of[-3.5,8.1]){const X=m*(Nn-.4);d(U-.17,U+.17,0,.9,X-.17,X+.17,a("#5d3f2c",.7)),l(U-.15,U+.15,.92,1.34,X-.15,X+.15,new jt({color:7127272,transparent:!0,opacity:.7}))}for(const U of[-6.9,2.9])l(U,U+.2,.85,1.45,Math.min(D,D-m*.2),Math.max(D,D-m*.2),y);p(T,0,2.92,_-m*.16,.95,.28,tn(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}Ue(1),Ue(-1);for(const[m,_]of[[at.z1,Nn],[-Nn,at.z0]])d(Me,Ae,0,Le,m,_,re);d(-5.6,8.2,0,.43,4.82,5.34,b),l(-5.62,8.22,.43,.5,4.76,5.4,a("#1c2d52",.65)),l(-5.6,8.2,.1,.19,4.74,4.82,S);for(const[m,_]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])d(m-.06,m+.06,0,1.02,_-.06,_+.06,I);l(-5.9,-4.6,.91,.96,6.485,6.515,I),l(-4.615,-4.585,.91,.96,6.5,7.7,I),d(-6.75,-6.45,.1,1.7,6.3,6.9,z);for(let m=0;m<4;m++)l(-6.45,-6.43,.35+m*.34,.62+m*.34,6.35,6.85,S);const Ee=at.x0,be=at.x1,Re=(Ee+be)/2,ze=(m,_,T,D,V=0,U=.12,X=Ee,H=be)=>{const te=m*at.z1,ge=te-m*V,Te=te+m*U;l(X,H,_,T,Math.min(ge,Te),Math.max(ge,Te),D)},Ve=[Ee+.2,Re,be-.2];function Ye(m,_,T,D,V,U){ze(m,_,T,U,.02,.03);const X=(be-Ee)/D;for(let H=0;H<=D;H++){const te=Math.min(be-.08,Ee+H*X);ze(m,_,T,V,.09,0,te,te+.08)}for(const H of[_,T-.07])ze(m,H,H+.07,V,.1,0)}function mt(m,_){ze(m,_+.98,_+1.05,z,.07,0),ze(m,_+.55,_+.59,z,.06,-.01);for(let T=Ee+.1;T<be;T+=1.15)ze(m,_,_+1,z,.06,-.01,T,T+.045)}ze(1,3.12,3.92,x,.1),ze(1,2.94,3.05,y,.3,-.18);for(let m=Ee+.9;m<be;m+=2.5){ze(1,2.98,3.2,y,.3,0,m,m+.07);const _=new Je(new Gn(.15,12,8),v);_.position.set(n(m+.7),3.5,s(at.z1-.2)),h.add(_)}Ye(1,3.95,4.28,14,q,Y),ze(1,4.3,5.12,S,.34),mt(1,5.12),ze(1,6.5,6.57,y,.05,0);for(let m=Ee+1.2;m<be;m+=2.8){const _=new Je(new Gn(.14,10,8),a("#f3f4f2",.4));_.position.set(n(m),6.75,s(at.z1-.1)),h.add(_)}ze(1,6.9,7.62,S,.16),ze(1,7.62,8.02,x,.12),Ye(1,8.05,9.25,12,q,Y),ze(1,9.3,10.05,fe,.2),ze(1,10.7,11.55,fe,.28),Ye(1,12.15,13.55,16,F,R);for(let m=Ee+.8;m<be;m+=2.35)ze(1,12.55,13.15,x,.04,-.01,m,m+.48);ze(1,13.6,14.4,fe,.22),ze(1,14.9,15.75,fe,.34),mt(1,15.75),ze(1,18.55,19.5,fe,.26),mt(1,19.5),ze(1,22,22.65,fe,.2);for(let m=Ee+2;m<be;m+=3.6)ze(1,18.3,18.38,v,0,.2,m,m+1.3);ze(-1,3.15,3.98,x,.14);for(const m of[Re-2.5,Re+2.5])ze(-1,3.4,3.68,v,.2,-.13,m,m+.34);ze(-1,3.98,4.62,S,.3),ze(-1,4.62,6.82,x,.2),ze(-1,6.82,6.96,A,.34);for(let m=0;m<6;m++){const _=(be-Ee)/6,T=Ee+m*_+.26,D=T+_-.52;ze(-1,5.1,6.28,Y,.225,-.2,T,D);for(const V of[T,(T+D)/2,D])ze(-1,5.06,6.32,q,.25,-.2,V-.035,V+.035)}for(const m of[8.2,12,15.8,19.55])ze(-1,m-.85,m+.12,fe,.22),ze(-1,m+.75,m+.98,fe,.12),m===12||m===19.55?mt(-1,m+.12):Ye(-1,m+1.55,m+2.55,12,q,Y);ze(-1,22.1,22.7,fe,.2);for(const m of[-1,1])for(const _ of Ve)ze(m,7.95,u-.1,fe,.42,-.02,_-.19,_+.19);for(const m of Ve)ze(1,5.12,7.95,S,.14,0,m-.17,m+.17);l(Ee,-3.1,2.62,3.14,at.z0-1.7,at.z0+.75,S),l(Ee,-3.12,3.14,4.92,at.z0+.68,at.z0+.72,R),l(-3.14,-3.12,3.14,4.92,at.z0-.2,at.z0+.72,R);for(let m=Ee+.1;m<=-3.1;m+=.7)l(m,m+.05,3.14,4.92,at.z0+.7,at.z0+.76,q);for(const m of[3.14,4.1,4.9])l(Ee,-3.09,m,m+.06,at.z0+.7,at.z0+.76,q);l(Ee,-3.05,4.96,5.08,at.z0-.2,at.z0+.82,x);for(const m of[-.9,6.1])d(m-.16,m+.16,0,Le,at.z0-.2,at.z0+.14,S),m>0&&d(m-.58,m-.16,0,Le,at.z0-.2,at.z0+.14,Fe);for(const m of[-1,1]){for(let _=Ee+1.4;_<be;_+=2.3)l(_,_+.16,3.42,Le,Math.min(m*4.75,m*Nn),Math.max(m*4.75,m*Nn),Fe);for(const _ of[6.4,8.3])l(Ee,be,3.5,Le,m*_-.08,m*_+.08,Fe);for(let _=Ee+2.2;_<be-1;_+=4.6)for(const T of[5.7,9.1])l(_,_+1.35,3.37,3.42,m*T-.07,m*T+.07,v)}const vt=new pn({color:15332340,side:kt,toneMapped:!1});l(Ee,be,u-.12,u-.09,-2.15,2.15,vt);for(let m=Ee;m<=be;m+=2.325)l(m-.045,m+.045,u-.2,u-.12,-2.15,2.15,S);for(const m of[-2.15,0,2.15])l(Ee,be,u-.2,u-.12,m-.05,m+.05,z);for(const m of[-1,1]){l(Ee,be,u-.35,u-.08,Math.min(m*2.2,m*4.6),Math.max(m*2.2,m*4.6),fe);for(let _=Ee+1;_<be;_+=2.1)l(_,_+.18,u-.58,u-.35,Math.min(m*2.2,m*4.6),Math.max(m*2.2,m*4.6),fe)}for(let m=1;m<t;m++){for(const _ of[at.z0,at.z1])c(m,ce,Ae,_-.14,_+.14);c(m,ce,at.x0,at.z0,at.z1),c(m,at.x1,Ae,at.z0,at.z1)}h.userData.visualRevision="ATRIO-R3";const k=Si("#796253",[4,8]),C=Si("#6b5d50",[8,2]),de=Si("#8d999a",[2,9]);k.roughness=.91,C.roughness=.88,de.roughness=.86;for(const m of[k,C,de])m.bumpMap=m.map,m.bumpScale=.025,m.userData.senatiAuthored=!0;const G=a("#0B3B8C",.46),me=a("#d5d1c9",.75),ne=Si("#79746c",[6,2]);ne.bumpMap=ne.map,ne.bumpScale=.018;const Be=new Xn({color:"#b8c7c8",roughness:.16,metalness:.04,transparent:!0,opacity:.55,depthWrite:!1,side:kt,clearcoat:.45,ior:1.5,envMapIntensity:1.15}),E=si(512,512,(m,_,T)=>{m.fillStyle="#b9b2a6",m.fillRect(0,0,_,T);let D=923;const V=()=>(D=Math.imul(D,1664525)+1013904223>>>0)/4294967296;for(let U=0;U<220;U++){const X=V()*_,H=V()*T;m.strokeStyle=U%3?"#827b7045":"#f5efe366",m.lineWidth=.7+V()*2,m.beginPath(),m.moveTo(X,H),m.lineTo(X+V()*10-5,H+40+V()*120),m.stroke()}tu(m,_,T,3500,["#b1a99d35","#eae5da32","#71695b18"],2),m.strokeStyle="#827a70",m.lineWidth=2.2,m.strokeRect(0,0,_,T),m.beginPath(),m.moveTo(_/2,0),m.lineTo(_/2,T),m.stroke(),m.strokeStyle="#e0d9cb",m.lineWidth=1,m.strokeRect(2,2,_-4,T-4)},{lit:!1,repeat:[(at.x1-at.x0)/1.2,(at.z1-at.z0)/1.2]});E.roughness=.42,E.metalness=.02,E.envMapIntensity=.95,E.bumpMap=E.map,E.bumpScale=.012,E.userData.senatiAuthored=!0;const N=new Je(new rn(n(at.x1-at.x0),s(at.z1-at.z0)),E);N.name="Atrio · porcelanato pulido de referencia",N.rotation.x=-Math.PI/2,N.position.set(n((at.x0+at.x1)/2),.093,0),N.receiveShadow=!0,h.add(N);for(const m of h.children){if(!m.isMesh||m===N)continue;const _=m.position;m.geometry.parameters;const T=_.x/n(1),D=_.z/s(1);T<at.x0-.4||T>at.x1+.4||Math.abs(D)>Nn+.25||(m.material===re&&_.y>3.15?m.material=k:m.material===fe&&_.y>7.5?m.material=C:m.material===oe&&_.y>3?m.material=de:m.material===S&&_.y>3.8?m.material=G:m.material===x&&_.y>3.8?m.material=me:m.material===R&&_.y>3.1?m.material=Be:m.material===Fe&&_.y>3.35&&_.y<e&&(m.material=ne),[k,C,de,ne,G,me].includes(m.material)&&(m.receiveShadow=!0,m.castShadow=m.material!==me))}for(const[m,_,T,D,V]of[[at.x0+3,u-4,0,220,22],[at.x1-3,u-4,0,190,22],[at.x0+2.7,3.15,0,55,9],[at.x1-2.7,3.15,0,55,9]]){const U=new ol(16771795,D,V,2);U.position.set(n(m),_,s(T)),U.castShadow=!1,h.add(U)}const W=si(64,64,(m,_,T)=>{const D=m.createLinearGradient(0,0,0,T);D&&(D.addColorStop(0,"#30251f40"),D.addColorStop(1,"#30251f00"),m.fillStyle=D,m.fillRect(0,0,_,T))});W.transparent=!0,W.depthWrite=!1,W.side=kt;for(const m of[-1,1]){const _=new Je(new rn(n(at.x1-at.x0),s(.8)),W);_.rotation.x=-Math.PI/2,_.rotation.z=m===1?0:Math.PI,_.position.set(n((at.x0+at.x1)/2),.096,s(m*(at.z1-.4))),h.add(_)}for(const m of h.children)m.isMesh&&m.material===vt&&(m.material=new pn({color:16050648,side:kt,toneMapped:!1}));const P=[];function O(m,_,T,D,V={}){return m.userData.hallAction={kind:_,title:T,body:D,...V},P.push(m),m}function ie(m){return si(512,1024,(_,T,D)=>{_.fillStyle=m?"#ae2026":"#15191d",_.fillRect(0,0,T,D),_.fillStyle="#edf2f5",_.fillRect(24,24,464,118),_.fillStyle=m?"#b21f26":"#1a2838",_.textAlign="center",_.font="900 52px Arial",_.fillText(m?"BEBIDAS":"SNACKS",256,100),_.fillStyle="#111c25",_.fillRect(32,158,350,620);const V=["#da3838","#3e92cf","#f2bb45","#6aae55","#e4e2d1","#a65aaa"];for(let U=0;U<4;U++){for(let X=0;X<3;X++){const H=46+X*110,te=180+U*148;_.fillStyle=V[(U*3+X)%6],_.fillRect(H,te,76,98),_.fillStyle="#ffffffbd",_.fillRect(H+10,te+32,56,24),_.fillStyle="#111a22",_.font="bold 18px Arial",_.fillText(String(U*3+X+1),H+38,te+88)}_.fillStyle="#89949a",_.fillRect(37,292+U*148,337,6)}_.fillStyle="#8496a22b",_.fillRect(32,158,350,620),_.fillStyle="#242c32",_.fillRect(395,198,91,230),_.fillStyle="#63d7a6",_.fillRect(407,215,67,48),_.fillStyle="#f0f3f4";for(let U=0;U<9;U++)_.fillRect(408+U%3*23,290+Math.floor(U/3)*24,16,16);_.fillStyle="#090e12",_.fillRect(88,831,335,115),_.fillStyle="#8a9499",_.fillRect(96,831,318,13),_.fillStyle="#eef2f3",_.font="bold 26px Arial",_.fillText("RECOGE AQUÍ",256,991)})}for(const m of h.children.slice())if(m.isMesh)if(m.name==="Máquina Coca-Cola"||m.name==="Máquina de snacks"){const _=m.name==="Máquina Coca-Cola",T=ie(_);m.material=new jt({map:T.map,emissiveMap:T.map,emissive:16777215,emissiveIntensity:.65,roughness:.34,metalness:.1,side:kt}),m.name=_?"Máquina Coca-Cola":"Máquina de snacks";const D=new Je(_?new Qt(.055,.055,.18,10):new Yn(.12,.16,.045),a(_?"#247bbc":"#e3ad34",.53));D.visible=!1,D.position.copy(m.position),D.position.x-=.12,D.position.y=.4,h.add(D);let V=0;O(m,"vending",_?"Comprar bebida":"Comprar snack","Elige un producto con créditos virtuales.",{machine:_?"drink":"snack",use:()=>{const U=++V;D.visible=!0;const X=performance.now();function H(te){if(U!==V)return;const ge=Math.min(1,(te-X)/420);D.position.y=.68-.35*ge,D.rotation.z=ge*.85,ge<1?requestAnimationFrame(H):setTimeout(()=>{U===V&&(D.visible=!1)},1200)}requestAnimationFrame(H)}})}else m.name==="Roll-up ETI SENATI"?O(m,"brochure","Tomar folleto ETI","Recoge o devuelve un folleto de orientación académica."):(m.name==="Roll-up Dale play 1"||m.name==="Roll-up Dale play 2")&&O(m,"activity","Reto tecnológico","Completa una pregunta sobre redes o programación.",{activity:m.name.endsWith("1")?"network":"code"});const K=si(256,512,(m,_,T)=>{m.clearRect(0,0,_,T),m.fillStyle="#285c39",m.fillRect(83,40,90,78),m.fillStyle="#548e49",m.fillRect(44,115,168,168),m.fillRect(18,131,42,167),m.fillRect(196,131,42,167),m.fillStyle="#273b3c",m.fillRect(73,280,46,165),m.fillRect(137,280,46,165),m.fillStyle="#b12329",m.fillRect(26,460,204,38)});K.transparent=!0,K.alphaTest=.4,K.depthWrite=!0;for(const m of[.85,1.46]){const _=p("+x",-6.1,1.03,m,.58,2.06,K,"Figura promocional del atrio");O(_,"activity","Reto de orientación","Pon a prueba lo que sabes del campus.",{activity:"orientation"})}const ae=p("+x",-6.41,1.35,6.6,.31,.4,Jl(.31,.4,!1),"Folleto ETI manipulable");return O(ae,"brochure","Recoger folleto del exhibidor","Puedes recogerlo y devolverlo.",{use:m=>{ae.visible=!m}}),h.userData.hallActions=P,h}function Ax(i,e){const{sx:t,sz:n,root:s,M:r,surface:o,box:a,rail:h,stairs:u,ramp:l,tree:c,planter:d,bench:f,collisions:p}=e,v=pe=>pe/t,x=pe=>pe/n,g=i.frontX+3.6*t,S=i.baseX,b=i.z0-1*n,y=i.z1+1*n,z=(pe,we,Le,je,Pe,He=0,it="brick")=>o(pe,v((we+Le)/2),x((je+Pe)/2),v(Le-we),x(Pe-je),He,it);z("Atrio posterior elevado V20",S,g,b,y);const I=3.4*n,q=3.6*n,F=3.6;u("Escalera posterior hacia estacionamiento",v(g+F/2),x(I),q,F,-1.15,0,Math.PI/2);const A=1.85,R=.38,Y=g+A/2+.18,ee=Y+A+R,re=Math.min(y-2.1,20*n),fe=re-8,oe=(re+fe)/2;l("Rampa posterior superior",v(Y),x(oe),A,re-fe,-.575,0,Math.PI),l("Rampa posterior inferior",v(ee),x(oe),A,re-fe,-1.15,-.575,0),z("Descanso intermedio de rampas",Y-A/2-.06,ee+A/2+.06,fe-1.85,fe,-.575),z("Descanso superior de rampa",g,Y+A/2+.06,re,re+1.85),z("Descanso inferior hacia estacionamiento",ee-A/2-.08,ee+A/2+.08,re,re+1.85,-1.15);const ve=[[b,I-q/2-.12],[I+q/2+.12,re-.08],[re+1.93,y]];for(const[pe,we]of ve)we-pe<.25||(a(s,.24,.62,we-pe,g-.12,.31,(pe+we)/2,r.blue,!0),a(s,.28,.06,we-pe,g-.12,.65,(pe+we)/2,r.white),h(s,[g-.12,.68,pe],[g-.12,.68,we]),a(s,.04,.045,we-pe,g-.12,1.18,(pe+we)/2,r.steel));function Fe(pe,we,Le){const je=i.frontX+.2,Pe=g-1.2*t,He=we*i.leftBlockZ/9.5,it=Le*i.leftBlockZ/9.5,Ce=.12;z(pe,je+Ce,Pe-Ce,He+Ce,it-Ce,.025,"grass");for(const[le,ce,De,Me]of[[je,je+Ce,He,it],[Pe-Ce,Pe,He,it],[je+Ce,Pe-Ce,He,He+Ce],[je+Ce,Pe-Ce,it-Ce,it]]){const Ae=a(s,ce-le,.1,Me-De,(le+ce)/2,.05,(De+Me)/2,r.white,!0);Ae.name="Bordillo blanco · "+pe;const st=a(s,ce-le,.025,Me-De,(le+ce)/2,.0125,(De+Me)/2,r.blue,!0);st.name="Zócalo azul · "+pe}}Fe("Césped superior frente al bloque blanco",7.1,11.9),Fe("Césped superior al costado del portal",-1.65,.75);for(const pe of[b+2.05,y-2.05]){const we=g-1.25*t;d(v(we),x(pe),1.45,2.4,0),pe>0&&c(v(we),x(pe),.02,!0,!1,3);const Le=pe>0?pe-3.1:pe+3.1;Math.abs(Le-I)>q/2+1.8&&f(v(g-1.45),x(Le),Math.PI/2)}return{edge:g,center:I,rHigh:re,rLow:fe,uX:Y,lX:ee}}const Os=(i,e,t)=>Math.max(e,Math.min(t,i));function Rx({halfX:i=15,halfZ:e=7,goalHalf:t=1.65,duration:n=180}={}){const s={active:!1,team:0,score:[0,0],remaining:n,ball:{x:0,y:.13,z:0,vx:0,vy:0,vz:0},shots:0,passes:0,goals:0,finished:!1,cooldown:0,request:0};function r(){Object.assign(s.ball,{x:0,y:.13,z:0,vx:0,vy:0,vz:0}),s.cooldown=.75}function o(u=0){Object.assign(s,{active:!0,team:u===1?1:0,score:[0,0],remaining:n,shots:0,passes:0,goals:0,finished:!1,request:0}),r()}function a(u,l,c,d=.5,f=!1){const p=s.ball,v=Math.hypot(l,c);if(!s.active||s.finished||s.cooldown>0||!v||Math.hypot(u.x-p.x,u.z-p.z)>1.55||p.y>.65)return!1;const x=f?7:7+Os(d,0,1)*12;return p.vx=l/v*x,p.vz=c/v*x,p.vy=f?.35:1.5+d*1.1,s.cooldown=.28,u.human&&(f?s.passes++:s.shots++),!0}function h(u,l){if(!s.active||s.finished)return null;if(u=Os(u,0,.035),s.remaining=Math.max(0,s.remaining-u),s.cooldown=Math.max(0,s.cooldown-u),s.request=Math.max(0,s.request-u),!s.remaining)return s.finished=!0,"finish";const c=s.ball;if(l&&s.cooldown===0&&c.y<.35&&Math.hypot(c.vx,c.vz)<3.8&&Math.hypot(l.x-c.x,l.z-c.z)<.9){const f=Os(l.x+l.dx*.65,-i+.15,i-.15),p=Os(l.z+l.dz*.65,-e+.15,e-.15);c.vx+=(f-c.x)*u*35,c.vz+=(p-c.z)*u*35}c.vy-=9.81*u,c.y+=c.vy*u,c.y<.13&&(c.y=.13,c.vy=Math.abs(c.vy)>.7?-c.vy*.36:0),c.x+=c.vx*u,c.z+=c.vz*u;const d=Math.exp(-(c.y<.15?1.75:.22)*u);if(c.vx*=d,c.vz*=d,Math.abs(c.x)>=i&&Math.abs(c.z)<t&&c.y<1.65){const f=c.x>0?0:1;return s.score[f]++,f===s.team&&s.goals++,r(),"goal"}return Math.abs(c.x)>i&&(c.x=Math.sign(c.x)*i,c.vx*=-.62),Math.abs(c.z)>e&&(c.z=Math.sign(c.z)*e,c.vz*=-.62),null}return{state:s,start:o,kick:a,step:h,reset:r}}function Cx(i,e,t,{halfX:n,halfZ:s,goalHalf:r,ground:o}){const a=Rx({halfX:n,halfZ:s,goalHalf:r}),h=a.state,u=Ce=>new i.MeshStandardMaterial({color:Ce,roughness:.88}),l=u("#eeede5"),c=u("#242d34"),d=u("#b88f70"),f=[u("#2355a1"),u("#dddcd2")],p=new i.Mesh(new i.SphereGeometry(.13,16,12),l);p.name="Balón físico R22",p.castShadow=!0,e.add(p);const v=new i.InstancedMesh(new i.IcosahedronGeometry(.033,0),c,12),x=new i.Object3D;for(let Ce=0;Ce<12;Ce++){const le=1-2*(Ce+.5)/12,ce=Ce*2.399963,De=Math.sqrt(1-le*le);x.position.set(Math.cos(ce)*De*.12,le*.12,Math.sin(ce)*De*.12),x.updateMatrix(),v.setMatrixAt(Ce,x.matrix)}v.instanceMatrix.needsUpdate=!0,p.add(v);const g=[],S=new i.BoxGeometry(1,1,1),b=new i.SphereGeometry(.15,10,8);function y(Ce,le,ce,De,Me,Ae,st,Et,J){const Ue=new i.Mesh(le,ce);Ue.position.set(De,Me,Ae),Ue.scale.set(st,Et,J),Ue.castShadow=!0,Ce.add(Ue)}for(let Ce=0;Ce<4;Ce++){const le=Ce<2?0:1,ce=new i.Group;ce.name="Futbolista NPC "+(Ce+1),ce.userData.photoReference="CAFETERIA-R13",e.add(ce),y(ce,S,f[le],0,1.05,0,.35,.53,.23),y(ce,b,d,0,1.48,0,1,1,1);const De=[];for(const Me of[-1,1]){const Ae=new i.Group;Ae.position.set(Me*.1,.79,0),Ae.userData.photoReference="CAFETERIA-R13",ce.add(Ae),y(Ae,S,c,0,-.35,0,.16,.7,.16),De.push(Ae),y(ce,S,d,Me*.24,1.02,0,.12,.42,.13)}g.push({g:ce,legs:De,team:le,x:(le===0?-1:1)*n*.48,z:(Ce%2?1:-1)*s*.55})}let z,I=null,q=0,F=!1,A=0,R=null,Y="",ee=!1,re,fe,oe=!0;function ve(Ce){try{fe??(fe=new(window.AudioContext||window.webkitAudioContext)),fe.resume().catch(()=>{});const le=fe.createOscillator(),ce=fe.createGain(),De=fe.currentTime;le.type=Ce==="kick"?"triangle":"sine",le.frequency.setValueAtTime(Ce==="kick"?120:Ce==="goal"?620:880,De),le.frequency.exponentialRampToValueAtTime(Ce==="kick"?55:430,De+.18),ce.gain.setValueAtTime(.04,De),ce.gain.exponentialRampToValueAtTime(.001,De+.2),le.connect(ce),ce.connect(fe.destination),le.start(De),le.stop(De+.21)}catch{}}const Fe=Ce=>({x:Ce.x-t.x,z:Ce.z-t.z,dx:-Math.sin(Ce.yaw||0),dz:-Math.cos(Ce.yaw||0),human:!0}),pe=Ce=>!!Ce&&Math.abs(Ce.x-t.x)<n+.65&&Math.abs(Ce.z-t.z)<s+.65&&Ce.floor===0;function we(){if(!z)return;z.hidden=!h.active;const Ce=Math.ceil(h.remaining);z.textContent="FÚTBOL LOCAL · "+(h.team===0?"AZUL":"BLANCO")+"   "+h.score[0]+" – "+h.score[1]+"   "+Math.floor(Ce/60)+":"+String(Ce%60).padStart(2,"0")+(oe?`
`+(h.finished?"Partido terminado · E para salir":"Clic izq. disparar · clic der. cargar · Q pase · R pedir pase · Tab datos · E salir")+`
Tiros `+h.shots+" · Pases "+h.passes+" · Goles de equipo "+h.goals+(F?" · Potencia "+Math.round(Math.min(1,(performance.now()-A)/1e3)*100)+"%":"")+(Y?`
`+Y:""):"")}function Le(Ce,le){a.start(Ce),I=null,q=0,Y="Partido contra NPC",re=le,ee=!1,F=!1,z||(z=document.createElement("div"),z.setAttribute("role","status"),z.style.cssText="position:fixed;top:100px;left:50%;transform:translateX(-50%);max-width:80vw;white-space:pre-line;text-align:center;background:#10243bed;color:#fff;border:1px solid #426795;border-radius:10px;padding:9px 15px;font:600 12px/1.55 system-ui;pointer-events:none;z-index:9997",document.body.append(z)),ve("whistle"),we()}function je(){h.active=!1,F=!1,R=null,I=null,we()}function Pe(Ce,le=!0){if(!h.active||!R)return!1;const ce=Ce.toLowerCase();if(!["q","r","tab","e"].includes(ce))return!1;if(!le)return!0;if(ce==="e")return je(),!0;if(ce==="tab")return oe=!oe,we(),!0;if(h.finished)return!0;const De=Fe(R);if(ce==="q"){const Me=g.filter(Ae=>Ae.team===h.team).sort((Ae,st)=>Math.hypot(Ae.x-De.x,Ae.z-De.z)-Math.hypot(st.x-De.x,st.z-De.z))[0];a.kick(De,Me.x-De.x,Me.z-De.z,.35,!0)&&ve("kick")}return ce==="r"&&(h.request=2,Y="Pase solicitado"),!0}function He(Ce,le){if(!h.active||!R)return!1;if(Ce===2)return le?(F=!0,A=performance.now()):F=!1,!0;if(Ce===0&&le){const ce=Fe(R),De=F?Math.min(1,(performance.now()-A)/1e3):.48;return a.kick(ce,ce.dx,ce.dz,De)&&(ve("kick"),Y="Disparo"),F=!1,!0}return!1}function it(Ce,le){if(h.active&&!pe(le)&&je(),!h.active){p.position.set(t.x,o+.13,t.z);for(const Me of g)Me.g.position.set(t.x+Me.x,o,t.z+Me.z);return}R=le;const ce=I===null?0:Math.min(.1,Math.max(0,(Ce-I)/1e3));I=Ce,q+=ce;const De=Fe(le);for(;q>=1/60;){q-=1/60;const Me=a.step(1/60,De);Me==="goal"&&(Y="¡Gol!",ve("goal")),Me==="finish"&&(Y="Partido finalizado",ve("whistle"),ee||(ee=!0,re==null||re(h.score[h.team]>h.score[1-h.team]?3:1)));for(const Ae of g){if(h.finished)continue;const st=h.ball,Et=Math.hypot(Ae.x-st.x,Ae.z-st.z);let J=st.x+(Ae.team===0?-.4:.4),Ue=st.z+(Ae.z>0?.4:-.4);Et>n*.7&&(J=st.x*.4+(Ae.team===0?-n*.3:n*.3),Ue=Ae.z>0?s*.45:-s*.45);const Ee=J-Ae.x,be=Ue-Ae.z,Re=Math.hypot(Ee,be)||1,ze=Ae.team===h.team?1.85:2,Ve=Math.hypot(Ae.x-De.x,Ae.z-De.z);Ve>.6&&(Ae.x=Os(Ae.x+Ee/Re*ze/60,-n+.4,n-.4),Ae.z=Os(Ae.z+be/Re*ze/60,-s+.4,s-.4)),Ae.g.rotation.y=Math.atan2(Ee,be),Et<.85&&Math.hypot(st.vx,st.vz)<2.2&&Ve>1&&(Ae.team===h.team&&h.request>0?(a.kick(Ae,De.x-Ae.x,De.z-Ae.z,.3,!0),h.request=0):(Ae.team!==h.team||Ve>2)&&a.kick(Ae,(Ae.team===0?n:-n)-Ae.x,-Ae.z,.65))}}p.position.set(t.x+h.ball.x,o+h.ball.y,t.z+h.ball.z),p.rotation.x+=h.ball.vz*ce/.13,p.rotation.z-=h.ball.vx*ce/.13;for(const Me of g)Me.g.position.set(t.x+Me.x,o,t.z+Me.z),Me.legs[0].rotation.x=h.finished?0:.35*Math.sin(Ce*.009),Me.legs[1].rotation.x=-Me.legs[0].rotation.x;we()}return{sim:a,inside:pe,start:Le,leave:je,input:Pe,pointer:He,update:it,get active(){return h.active}}}function L2(i,e,t){const n=o=>{o.preventDefault(),o.stopImmediatePropagation()},s=o=>{var h;const a=i();!(a!=null&&a.active)||!e()||/INPUT|TEXTAREA|SELECT/.test(((h=o.target)==null?void 0:h.tagName)||"")||a.input(o.key,!o.repeat)&&n(o)},r=o=>{const a=i();a!=null&&a.active&&e()&&o.target===t&&document.pointerLockElement===t&&a.pointer(o.button,o.type==="pointerdown")&&n(o)};window.addEventListener("keydown",s,!0),window.addEventListener("pointerdown",r,!0),window.addEventListener("pointerup",r,!0),window.addEventListener("contextmenu",o=>{var a;(a=i())!=null&&a.active&&e()&&o.target===t&&o.preventDefault()},!0)}const Px=Object.freeze({start:63,end:116,anchorX:14,anchorZ:2.5,roadZ:-25.2,roadWidth:7.4,fieldX:86,fieldZ:-39,fieldLength:30,fieldWidth:14,ground:-1.15,gateX:74.5,gateWidth:2.4});function Dx({root:i,X:e,Z:t,group:n,box:s,beam:r,surface:o,mat:a,board:h,collisions:u,leafGeo:l,boxGeo:c,M:d}){var K,ae;const f=Px,p=f.ground,v=n("Vía principal y campo deportivo R22");v.userData.photoReference="CAFETERIA-R13",v.userData.visualRevision="SPORTS-R22";const x=m=>e(f.anchorX-m),g=m=>t(f.anchorZ-m),S=(m,_,T,D,V,U,X)=>o(m,f.anchorX-_,f.anchorZ-T,D,V,U,X);v.userData.layoutRevision="SPORTS-STAIRS-R22.4";const b=a("#174a98",.94),y=a("#938a7d",.96),z=a("#d9dad3",.94),I=a("#303b3d",.88,.22),q=a("#dba440",.9),F=a("#a5a7a0",.96);a("#568448",.96);const A=a("#4b773e",.96),R=a("#796348",.97),Y=a("#375f38",.96),ee=a("#bd4b30",.92),re=a("#858e91",.5,.5);for(const m of[y,b,F,z])m.userData.senatiSurface="concrete";I.userData.senatiSurface="metal",R.userData.senatiSurface="bark";const fe=new Zt;function oe(m,_,T,D,V,U,X,H,te=!1,ge=v){const Te=s(ge,e(_),T,t(D),x(V),U,g(X),H,te);return Te.name=m,Te}function ve(m,_,T=.025,D=I,V=v){return r(V,[x(m[0]),m[1],g(m[2])],[x(_[0]),_[1],g(_[2])],T,D)}function Fe(m,_,T,D=c,V=v){const U=new fn(D,T,_.length);U.name=m;for(let X=0;X<_.length;X++){const[H,te,ge,Te,ke,nt,Ct=0]=_[X],ct=V===i.getObjectByName("Relieve distante vía lateral R21");fe.position.set(ct?e(H):x(H),te,ct?t(ge):g(ge)),fe.scale.set(Te,ke,nt),fe.rotation.set(0,Ct,0),fe.updateMatrix(),U.setMatrixAt(X,fe.matrix)}return U.instanceMatrix.needsUpdate=!0,U.computeBoundingSphere(),U.castShadow=U.receiveShadow=!0,V.add(U),U}function pe(m,_,T,D,V={}){const U=new Tt;U.name=m,U.position.set(x(_),p,g(T)),U.userData.campusAction={kind:"info",title:m,body:D,range:1.6,priority:-2,...V},v.add(U)}S("Terreno de conexión R22",89.5,-31.75,53,50.5,p-.015,"road"),S("Prolongación vía principal R22",89.5,f.roadZ,53,7.4,p,"road"),S("Enlace desde escaleras azules R22.4",61.65,f.roadZ,2.7,1.65,p,"road"),S("Vereda campo R22",89.5,-30,53,2.2,p+.12,"concrete"),S("Vereda académica R22",93.5,-20.1,45,2,p+.12,"concrete"),S("Jardín izquierdo R22",66.8,-34.3,6.7,6.3,p+.12,"grass"),S("Jardines académicos R22",93.5,-17.9,45,2.4,p+.12,"grass");const we=[];for(let m=63;m<116;m+=2.5)for(const _ of[-28.9,-21.5])(_===-28.9||m>=71)&&we.push([m+Math.min(2.5,116-m)/2,p+.06,_,e(Math.min(2.5,116-m)),.12,t(.14)]);Fe("Bordillos amarillos R22",we,q);for(let m=0;m<8;m++)oe("Paso peatonal pintado R22",2.2,.008,.45,79,p+.025,-28.1+m*.83,z);for(let m=0;m<5;m++)oe("Reparación discreta pavimento",.85,.009,.61,68+m*9,p+.024,-25.9+m%2*.65,F),oe("Registro de drenaje R22",.53,.012,.38,69+m*9,p+.145,-29.75,I);const Le=n("Campo de fútbol SENATI R22");Le.userData.photoReference="CAFETERIA-R13",Le.userData.visualRevision="FOOTBALL-R22",S("Campo de fútbol · césped deportivo R22",86,-39,32,16,p+.035,"grass");const je=[];for(let m=0;m<5;m++)je.push([73.2+m*6.4,p+.05,-39,e(3.18),.009,t(15.8)]);Fe("Franjas césped deportivo",je,A,c,Le);function Pe(m,_,T,D){oe("Línea blanca campo",T,.009,D,m,p+.066,_,z,!1,Le)}for(const m of[71,101])Pe(m,-39,.075,14);for(const m of[-46,-32])Pe(86,m,30,.075);Pe(86,-39,.075,14);const He=new Je(new Js(1.85,1.92,48),z);He.rotation.x=-Math.PI/2,He.position.set(x(86),p+.072,g(-39)),He.scale.set(e(1),t(1),1),Le.add(He);for(const m of[-1,1]){const _=86+m*15,T=_+m*.85;Pe(_-m*3.2,-39,.075,6.1);for(const H of[-42.05,-35.95])Pe(_-m*1.6,H,3.2,.075);Pe(_-m*2.2,-39,.13,.13);const D=new Tt;D.name="Portería con red 3D",D.userData.photoReference="CAFETERIA-R13",Le.add(D);for(const H of[-40.65,-37.35])ve([_,p+.06,H],[_,p+1.71,H],.035,z,D),ve([_,p+1.71,H],[T,p+1.45,H],.025,z,D),ve([T,p+.06,H],[T,p+1.45,H],.025,z,D);ve([_,p+1.71,-40.65],[_,p+1.71,-37.35],.035,z,D);const V=[],U=(H,te)=>V.push(x(H[0]),H[1],g(H[2]),x(te[0]),te[1],g(te[2]));for(let H=0;H<=16;H++){const te=-40.65+H*3.3/16;U([_,p+1.71,te],[T,p+1.45,te]),U([T,p+1.45,te],[T,p+.06,te])}for(let H=0;H<8;H++){const te=p+.08+H*.195;U([T,te,-40.65],[T,te,-37.35]);for(const ge of[-40.65,-37.35])U([_,te,ge],[T,te,ge])}const X=new Nt;X.setAttribute("position",new Rt(V,3)),D.add(new Ys(X,new us({color:"#e4e3d9",transparent:!0,opacity:.85})))}function it(m,_){const T=Math.hypot(_[0]-m[0],_[1]-m[1]),D=(_[0]-m[0])/T,V=(_[1]-m[1])/T,U=Math.abs(D)>.5;oe("Muro amarillo perimetral campo",U?T:.17,.58,U?.17:T,(m[0]+_[0])/2,p+.29,(m[1]+_[1])/2,q,!0,Le);const X=[],H=(ke,nt,Ct,ct,tt,Dt)=>X.push(x(ke),nt,g(Ct),x(ct),tt,g(Dt));for(let ke=0;ke<=Math.ceil(T/.19);ke++){const nt=Math.min(T,ke*.19),Ct=m[0]+D*nt,ct=m[1]+V*nt;H(Ct,p+.58,ct,Ct,p+3.55,ct)}for(let ke=p+.58;ke<=p+3.56;ke+=.19)H(m[0],ke,m[1],_[0],ke,_[1]);const te=new Nt;te.setAttribute("position",new Rt(X,3));const ge=new Ys(te,new us({color:"#293436"}));ge.name="Malla metálica campo",Le.add(ge);const Te=[];for(let ke=0;ke<=Math.ceil(T/2.4);ke++){const nt=Math.min(T,ke*2.4);Te.push([m[0]+D*nt,p+1.8,m[1]+V*nt,.065,3.6,.065])}Fe("Postes del cerramiento",Te,I,c,Le);for(const ke of[p+.62,p+3.55])ve([m[0],ke,m[1]],[_[0],ke,_[1]],.026,I,Le)}const Ce=f.gateX-f.gateWidth/2,le=f.gateX+f.gateWidth/2;it([70,-47],[102,-47]),it([70,-47],[70,-31]),it([102,-47],[102,-31]),it([70,-31],[Ce,-31]),it([le,-31],[102,-31]);const ce=n("Portón deportivo abierto R22",x(Ce),p,g(-31));ce.userData.photoReference="CAFETERIA-R13";const De=new Tt;De.userData.photoReference="CAFETERIA-R13",ce.add(De),De.rotation.y=3*Math.PI/2;const Me=e(f.gateWidth);for(let m=0;m<=12;m++)s(De,.035,2.65,.035,Me*m/12,1.325,0,I);for(const m of[.08,1.25,2.65])s(De,Me,.06,.055,Me/2,m,0,I);const Ae={x0:x(Ce)-.06,x1:x(Ce)+.06,z0:g(-31),z1:g(-31)+Me},st={x0:x(le),x1:x(Ce),z0:g(-31)-.06,z1:g(-31)+.06};u.push(Ae);let Et=Math.PI/2,J=null,Ue=!1;function Ee(m,_){var V;const T=!_||_.floor!==0||Math.hypot(_.x-x(f.gateX),_.z-g(-31))<3.5||((V=_.peers)==null?void 0:V.some(U=>U.floor===0&&Math.hypot(U.x-x(f.gateX),U.z-g(-31))<3.5)),D=J===null?.03:Math.min(.08,Math.max(0,(m-J)/1e3));if(J=m,Et=qs.clamp(Et+(T?1:-1)*D*4,0,Math.PI/2),De.rotation.y=Math.PI+Et,T&&Ue){const U=u.indexOf(st);U>=0&&u.splice(U,1),Ue=!1}else!T&&Et<.03&&!Ue&&(u.push(st),Ue=!0)}ce.userData.updateGate=Ee,S("Acceso al campo deportivo R22",f.gateX,-30.8,2.3,1.6,p+.035,"concrete");const be=[];for(let m=0;m<13;m++){const _=70.4+m*2.45;Math.abs(_-f.gateX)<1.65||(be.push([_,p+.48,-29.4,1,1,1]),u.push({x0:x(_)-.09,x1:x(_)+.09,z0:g(-29.4)-.09,z1:g(-29.4)+.09}))}Fe("Bolardos cilíndricos amarillos R22",be,q,new Qt(.078,.095,.96,12)),pe("Jugar fútbol · E",f.gateX,-32.15,"Partido de tres minutos contra NPC. Elige equipo. El portón se abre automáticamente al acercarte.",{football:!0,range:2});const Re=n("Punto de llegada campo R22.2",x(62.3),p,g(-25.2));Re.userData.visualOnly=!0,Re.userData.photoReference="CAFETERIA-R13";const ze=n("Señal de acceso al campo R22.2",x(74.5),p,g(-28.2));ze.userData.photoReference="CAFETERIA-R13",s(ze,.08,1.65,.08,0,.825,0,I),h(ze,`CAMPO DE FÚTBOL
↑ ACCESO`,2.15,.66,0,1.78,0,"#174a98");const Ve=n("Señal junto a escaleras azules R22.4",x(64.2),p,g(-28));Ve.userData.photoReference="CAFETERIA-R13",s(Ve,.075,1.55,.075,0,.775,0,I),h(Ve,"CAMPO DE FÚTBOL →",2.15,.46,0,1.67,0,"#174a98",Math.PI/2);const Ye=Cx(gx,Le,{x:x(86),z:g(-39)},{halfX:e(15),halfZ:t(7),goalHalf:t(1.65),ground:p+.06});i.userData.football=Ye,S("Patio posterior talleres deportivos R22",86,-51.8,38,8.2,p,"road");for(let m=0;m<3;m++){const _=74+m*12,T=10.8,D=7,V=-53,U=3.9+m*.2,X=V+D/2,H=V-D/2,te=n("Taller industrial R22 "+(m+1));te.userData.photoReference="CAFETERIA-R13",oe("Muro posterior taller",T,U,.22,_,p+U/2,H,y,!0,te);for(const nt of[-1,1])oe("Muro lateral taller",.22,U,D,_+nt*T/2,p+U/2,V,y,!0,te),oe("Paño frontal taller",T/2-1,U,.22,_+nt*(T/4+.5),p+U/2,X,z,!0,te),oe("Columna azul taller",.23,U,.3,_+nt*(T/2-.15),p+U/2,X+.03,b,!0,te),oe("Ventanal horizontal taller",T/2-1.5,1.02,.045,_+nt*(T/4+.5),p+2.63,X+.13,d.glass,!1,te);const ge=.27,Te=Math.tan(ge)*e(T/2);for(const nt of[-1,1]){const Ct=oe("Cubierta metálica a dos aguas",T/2/Math.cos(ge)+.18,.12,D+.4,_+nt*T/4,p+U+Te/2,V,y,!1,te);Ct.rotation.z=nt*ge;for(let ct=0;ct<15;ct++){const tt=oe("Nervadura cubierta",T/2/Math.cos(ge),.025,.035,_+nt*T/4,p+U+Te/2+.075,V-D/2+ct*D/14,re,!1,te);tt.rotation.z=nt*ge}}const ke=new hi;ke.moveTo(-e(T/2),0),ke.lineTo(e(T/2),0),ke.lineTo(0,Te),ke.closePath();for(const nt of[X,H]){const Ct=new Je(new sl(ke),new jt({color:"#b9b1a2",roughness:.96,side:kt}));Ct.position.set(x(_),p+U,g(nt)),Ct.name="Tímpano taller industrial",te.add(Ct)}oe("Dintel superior taller",2.1,U-2.6,.26,_,p+(U+2.6)/2,X,b,!1,te),S("Recepción taller "+(m+1),_,V,T-.35,D-.35,p,"concrete");for(const nt of[-1,1]){oe("Mesa de trabajo provisional",1.45,.12,.72,_+nt*2,p+.9,V+.5,F,!0,te);for(const Ct of[-.6,.6])for(const ct of[-.25,.25])oe("Pata mesa taller",.055,.84,.055,_+nt*2+Ct,p+.42,V+.5+ct,I,!1,te);oe("Armario técnico provisional",.8,1.8,.48,_+nt*3,p+.9,V-2.5,b,!0,te)}pe("Taller industrial "+(m+1),_,X-.8,"Área de formación técnica provisional. La distribución interior no está confirmada por las fotografías.")}const mt=n("Edificación académica azul y blanca R22");mt.userData.photoReference="CAFETERIA-R13",S("Acceso académico vía principal R22",100,-16.8,25,3.4,p+.12,"concrete");const vt=-15,k=-6.5;oe("Muro beige longitudinal R22",27,5.6,.26,91.5,p+2.8,vt,y,!0,mt);for(const m of[107.2,113.8])oe("Columna alta azul SENATI R22",.48,6.2,.7,m,p+3.1,vt-.25,b,!0,mt);for(const m of[107.95,113.05])oe("Paño blanco académico R22",1.5,3.2,.22,m,p+1.6,vt,z,!0,mt),oe("Vidrio académico R22",1.35,2.3,.055,m,p+1.5,vt-.14,d.glass,!1,mt);oe("Volumen superior acceso",7.3,2.25,8.5,110.5,p+4.35,(vt+k)/2,z,!1,mt),oe("Cubierta entrada académica",7.6,.22,8.7,110.5,p+5.6,(vt+k)/2,b,!1,mt),oe("Muro posterior recepción",7.3,3.25,.24,110.5,p+1.625,k,y,!0,mt);for(const m of[106.9,114.1])oe("Muro lateral recepción",.23,3.25,8.4,m,p+1.625,(vt+k)/2,y,!0,mt);S("Recepción académica R22",110.5,-10.75,7,8.1,p+.12,"tile"),h(mt,"SENATI",e(5.8),.72,x(110.5),p+3.7,g(vt-.36),"#174a98",0).name="Letrero SENATI R22",h(mt,`SENATI
TECNOLOGÍA Y
FORMACIÓN`,e(1.75),3.2,x(88),p+2.5,g(vt-.15),"#174a98",0).name="Banner institucional vía principal R22",pe("Información académica R22",110.5,-14,"Recepción académica recreada. Las aulas no visibles no se han modelado.");const C=i.getObjectByName("Relieve distante vía lateral R21");if(C){let V=function(H,te){const ge=(H-135)/92,Te=Math.sin(Math.PI*Math.min(1,Math.max(0,ge)));return Math.max(0,Te*(22+10*Math.sin(te*.035)+7*Math.cos(te*.061)+3*Math.sin(te*.115)))};for(const H of[...C.children])C.remove(H),(K=H.geometry)==null||K.dispose(),(ae=H.material)==null||ae.dispose();C.position.set(0,-1.3,0);const m=[],_=[],T=18,D=60;for(let H=0;H<=T;H++)for(let te=0;te<=D;te++){const ge=135+H*92/T,Te=-130+te*260/D;if(m.push(e(ge),V(ge,Te),t(Te)),H<T&&te<D){const ke=H*(D+1)+te;_.push(ke,ke+D+1,ke+1,ke+1,ke+D+1,ke+D+2)}}const U=new Nt;U.setAttribute("position",new Rt(m,3)),U.setIndex(_),U.computeVertexNormals(),C.add(new Je(U,new jt({color:"#78828e",roughness:1,side:kt})));const X=[];for(let H=0;H<480;H++){const te=145+H*47%540/10,ge=-73+H*73%1460/10,Te=.65+H%4*.24;X.push([te,V(te,ge)+Te/2-.18,ge,e(.8+H%3*.35),Te,t(.7+H%5*.16)])}for(let H=0;H<4;H++)Fe("Viviendas lejanas instanciadas "+H,X.filter((te,ge)=>ge%4===H),[z,y,F,a("#b09b86",.96)][H],c,C)}const de=[];function G(m,_,T,D,V){const U=n(V?"Árbol florido vía R22":"Árbol ornamental vía R22",x(m),p+.12,g(_));U.userData.photoReference="CAFETERIA-R13",r(U,[0,0,0],[.24,T*.54,.1],.18,R),r(U,[.24,T*.54,.1],[.55,T*.86,0],.11,R);const X=new Tt;X.userData.photoReference="CAFETERIA-R13",U.add(X),de.push(X);const H=new fn(l,Y,94);for(let te=0;te<94;te++){const ge=te*2.399963,Te=D*Math.sqrt((te+.5)/94);fe.position.set(Math.cos(ge)*Te,T*.83+Math.sin(te*2.1)*.35,Math.sin(ge)*Te*.75),fe.scale.set(.25+te%5*.055,.14+te%3*.04,.31),fe.rotation.set(te*.23,ge,0),fe.updateMatrix(),H.setMatrixAt(te,fe.matrix)}H.instanceMatrix.needsUpdate=!0,H.computeBoundingSphere(),H.castShadow=!0,X.add(H);for(let te=0;te<9;te++){const ge=te*2.399963,Te=Math.cos(ge)*D,ke=Math.sin(ge)*D*.75;r(U,[.2,T*.43,0],[Te*.77,T*.77,ke*.77],.06,R);for(let nt=0;nt<3;nt++)r(U,[Te*.65,T*.71,ke*.65],[Te*(.9+nt*.08)+.17,T*.83+nt*.1,ke*(.9+nt*.08)],.018,R)}if(V){const te=new fn(l,ee,55);for(let ge=0;ge<55;ge++){const Te=ge*2.399963,ke=D*.92*Math.sqrt((ge+.5)/55);fe.position.set(Math.cos(Te)*ke,T*.86+Math.sin(ge)*.21,Math.sin(Te)*ke*.72),fe.scale.set(.13,.09,.15),fe.updateMatrix(),te.setMatrixAt(ge,fe.matrix)}te.instanceMatrix.needsUpdate=!0,te.computeBoundingSphere(),X.add(te);for(let ge=0;ge<11;ge++){const Te=ge*2.4;r(U,[Math.cos(Te)*D*.7,T*.78,Math.sin(Te)*D*.53],[Math.cos(Te)*D*.73,T*.78-.46,Math.sin(Te)*D*.55],.027,R)}}u.push({x0:x(m)-.22,x1:x(m)+.22,z0:g(_)-.22,z1:g(_)+.22})}G(66.3,-33.9,5.5,3.2,!0);for(const[m,_]of[73,82,91,100,105].entries())G(_,-17.9,3.7+m%3*.45,1.2+m%2*.3,m%2===0);for(const m of[-31.35,-37.25]){for(let _=64;_<=69.1;_+=1.3)oe("Poste blanco jardín",.045,.55,.045,_,p+.395,m,z);ve([64,p+.43,m],[69.1,p+.43,m],.012,z)}const me=[];new Yn(1,1,1);const ne=new Gn(.15,10,8),Be=a("#b58c6d",.91),E=a("#245394",.91);for(let m=0;m<5;m++){const _=n("Estudiante en circulación R22 "+(m+1),x(72+m*7),p+.12,g(m%2?-20.1:-30));_.userData.photoReference="CAFETERIA-R13",s(_,.34,.51,.22,0,1.08,0,m%3===0?z:E),s(_,.28,.37,.13,0,1.07,-.16,I);const T=new Je(ne,Be);T.position.y=1.48,_.add(T);const D=[];for(const V of[-1,1]){const U=new Tt;U.userData.photoReference="CAFETERIA-R13",U.position.set(V*.1,.8,0),_.add(U),s(U,.16,.7,.17,0,-.35,0,I),s(U,.17,.1,.23,0,-.75,.04,I),D.push(U),s(_,.12,.42,.13,V*.24,1.02,0,Be)}me.push({g:_,legs:D,x:72+m*7,z:m%2?-20.1:-30,phase:m*1.7})}const N=new jt({color:"#e6e3d9",roughness:.6,emissive:"#ffe4b5",emissiveIntensity:0}),W=[];for(const[m,_]of[67,77,88,99,110].entries()){const T=n("Alumbrado vía R22",x(_),p,g(-21.65));T.userData.photoReference="CAFETERIA-R13";const D=a(m===0?"#858e91":"#874438",.86,.2);r(T,[0,0,0],[0,5.1,0],.055,D);for(const U of m===0?[-1,1]:[-1]){const X=new il([new $(0,4.75,0),new $(0,5.12,U*.18),new $(0,5.52,U*.85),new $(0,5.58,U*1.25)]);T.add(new Je(new Vr(X,12,.035,6,!1),D)),s(T,.24,.09,.36,0,5.55,U*1.3,I),s(T,.18,.024,.3,0,5.49,U*1.3,N)}const V=new ol("#ffe1b4",0,11,2);V.position.set(0,5.35,-1.1),T.add(V),W.push(V)}let P=null,O=-1/0;const ie=i.userData.tickCafeR16;return i.userData.tickCafeR16=(m,_)=>{var D,V,U;if(ie==null||ie(m,_),!P&&m-O>1e3){let X=i;for(;X.parent;)X=X.parent;P=X.getObjectByName("Cielo atmosférico · solo visual"),O=m}const T=((U=(V=(D=P==null?void 0:P.material)==null?void 0:D.uniforms)==null?void 0:V.night)==null?void 0:U.value)||0;N.emissiveIntensity=T*1.7;for(const X of W)X.intensity=T&&_&&Math.hypot(_.x-X.parent.position.x,_.z-X.parent.position.z)<13?T*35:0;for(let X=0;X<de.length;X++)de[X].rotation.z=.008*Math.sin(m*.0012+X);Ee(m,_);for(const X of me){const H=m*55e-5+X.phase,te=x(X.x+1.35*Math.sin(H));if(!_||Math.hypot(_.x-te,_.z-X.g.position.z)>.75)X.g.position.x=te,X.g.rotation.y=Math.cos(H)>0?Math.PI/2:-Math.PI/2,X.legs[0].rotation.x=.28*Math.sin(m*.006+X.phase),X.legs[1].rotation.x=-X.legs[0].rotation.x;else for(const ge of X.legs)ge.rotation.x=0}Ye.update(m,_)},{zone:v,field:Le,game:Ye}}const U2=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],Oe=(i,e=.83,t=0)=>new jt({color:i,roughness:e,metalness:t}),Ix=qs.clamp;function z2(i,e){const t={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return t?Math.abs(Number(i.pos_x)-t.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2+t.frontOffset))<.03:!1}function N2(i,e){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2-1.5))<.03}function Us(i,e,t,n,s,r){const o=i/2,a=e/2,h=new Nt;h.setAttribute("position",new Rt([-o,r,-a,o,r,-a,o,s,a,-o,s,a,-o,n,-a,o,n,-a,o,t,a,-o,t,a],3)),h.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const u=h.toNonIndexed();return u.computeVertexNormals(),u}function Lx(i,{width:e=56,depth:t=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:o}={}){var ne,Be;const a=new Tt;a.name="Exterior · recorrido del video 1–7",i.add(a);const h=e/56,u=t/38,l=E=>E*h,c=E=>E*u,d=[...r],f=[],p=[],v={blue:Oe(n),white:Oe("#ecece6"),concrete:Oe("#aaa79e"),stone:Oe("#6c706e"),yellow:Oe("#d6ad59"),steel:Oe("#adb7b9",.29,.75),black:Oe("#232e34"),red:Oe("#a53b34"),green:Oe("#78a349"),grass:Oe("#648c40"),foliage:Oe("#34633d"),leaf:Oe("#487a44"),trunk:Oe("#75634d"),glass:Oe("#253d42",.26,.3),orange:Oe("#ed783a"),bag:Oe("#40ac69"),violet:Oe("#a29dc4"),lilac:Oe("#c0badb")},x=new Yn(1,1,1),g=new Gs(1,1);function S(E,N,W,P,O,ie,K,ae,m=!1){const _=new Je(x,ae);if(_.scale.set(N,W,P),_.position.set(O,ie,K),_.castShadow=W>.15,_.receiveShadow=!0,E.add(_),m){_.updateWorldMatrix(!0,!1);const T=new ri().setFromObject(_);d.push({x0:T.min.x,x1:T.max.x,z0:T.min.z,z1:T.max.z})}return _}function b(E,N=0,W=0,P=0){const O=new Tt;return O.name=E,O.position.set(N,W,P),a.add(O),p.push(E),O}function y(E,N,W,P=.035,O=v.steel){const ie=new $(...N),K=new $(...W),ae=K.clone().sub(ie),m=new Je(new Qt(P,P,ae.length(),6),O);return m.position.copy(ie.add(K).multiplyScalar(.5)),m.quaternion.setFromUnitVectors(new $(0,1,0),ae.normalize()),E.add(m),m}function z(E){const N=document.createElement("canvas");N.width=N.height=256;const W=N.getContext("2d");W.fillStyle=E==="asphalt"?"#26292c":E==="road"?"#a8a9a6":E==="brick"?"#8d9290":E==="grass"?"#6f9245":E==="tile"?"#bcbeb9":"#b5b4ad",W.fillRect(0,0,256,256);let P=78;const O=()=>(P=P*1664525+1013904223>>>0,P/4294967296);for(let K=0;K<2400;K++){const ae=O();W.fillStyle=`rgba(${ae>.5?"255,255,230":"40,48,30"},.09)`,W.fillRect(O()*256,O()*256,1+O()*3,1+O()*3)}if(W.strokeStyle=E==="brick"?"#616a68":"#92948e",W.lineWidth=1,E==="brick")for(let K=-32;K<288;K+=32)for(let ae=-64;ae<288;ae+=64)W.strokeRect(ae+(K%64?32:0),K,64,32);else if(E==="tile")for(let K=0;K<4;K++)W.strokeRect(K*64,0,64,256);else if(E==="road"){W.strokeStyle="#7f817e",W.lineWidth=2,W.strokeRect(0,0,256,256),W.lineWidth=1,W.strokeStyle="#8d8f8b";for(let K=0;K<3;K++){W.beginPath();let ae=O()*256,m=O()*256;W.moveTo(ae,m);for(let _=0;_<7;_++)ae+=(O()-.5)*60,m+=(O()-.2)*40,W.lineTo(ae,m);W.stroke()}}else E!=="grass"&&E!=="asphalt"&&W.strokeRect(0,0,256,256);const ie=new mn(N);return ie.colorSpace=Xt,ie.wrapS=ie.wrapT=Tn,E==="brick"&&(ie.center.set(.5,.5),ie.rotation=Math.PI/4),ie}const I={road:z("road"),asphalt:z("asphalt"),brick:z("brick"),concrete:z("concrete"),grass:z("grass"),tile:z("tile")},q=new Map;function F(E,N,W,P,O,ie=0,K="concrete"){N=l(N),W=c(W),P=l(P),O=c(O);const ae=`${K}:${P}:${O}`;if(!q.has(ae)){const _=I[K].clone(),T=K==="tile"?4:K==="brick"?2:K==="road"?6:4,D=K==="tile"?1.18:T;_.repeat.set(P/T,O/D),q.set(ae,new jt({map:_,roughness:.97}))}const m=S(a,P,.12,O,N,ie-.06+(f.length+1)*15e-5,W,q.get(ae));if(m.name=E,ie>-1.1){const _=ie-.1,T=S(a,P-.02,_+1.31,O-.02,N,(_-1.31)/2,W,v.concrete);T.name="Relleno · "+E}return f.push({x0:N-P/2,x1:N+P/2,z0:W-O/2,z1:W+O/2,y:ie}),m}function A(E,N,W,P,O,ie,K,ae="#1251cb",m=0){const _=document.createElement("canvas");_.width=1024,_.height=512;const T=_.getContext("2d");T.fillStyle=ae,T.fillRect(0,0,1024,512),T.fillStyle="#fff",T.textAlign="center",T.textBaseline="middle";const D=N.split(`
`);T.font=`bold ${D.length>3?49:68}px Arial`,D.forEach((X,H)=>T.fillText(X,512,256+(H-(D.length-1)/2)*86,970));const V=new mn(_);V.colorSpace=Xt;const U=new Je(new rn(W,P),new pn({map:V,side:kt}));return U.position.set(O,ie,K),U.rotation.y=m,E.add(U),U}function R(E,N,W){y(E,[N[0],N[1]+1,N[2]],[W[0],W[1]+1,W[2]]);const P=Math.ceil(Math.hypot(W[0]-N[0],W[2]-N[2])/1.8);for(let O=0;O<=P;O++){let ie=O/P;const K=N.map((ae,m)=>ae+(W[m]-ae)*ie);y(E,K,[K[0],K[1]+1,K[2]],.027)}}function Y(E,N,W,P,O,ie,K,ae=0,m=!1){const _=b(E,l(N),0,c(W));_.rotation.y=ae;const T=8;for(let D=0;D<T;D++){const V=(K-ie)*(D+1)/T;S(_,P,V,O/T,0,ie+V/2,O/2-(D+.5)*O/T,m?v.yellow:v.stone),S(_,P,.022,.055,0,ie+V+.012,O/2-D*O/T-.04,v.steel)}for(const D of[-P/2+.16,0,P/2-.16])R(_,[D,ie,O/2],[D,K,-O/2]);f.push({x0:l(N)-P/2,x1:l(N)+P/2,z0:c(W)-O/2,z1:c(W)+O/2,stairs:!0,x:l(N),z:c(W),rot:ae,w:P,run:O,low:ie,high:K})}function ee(E,N,W,P,O,ie,K,ae=0,m){const _=b(E,l(N),0,c(W));_.rotation.y=ae;const T=new Je(Us(P,O,ie,K,m??ie-.13,m??K-.13),v.concrete);T.name="Superficie de la rampa",T.receiveShadow=!0,_.add(T);for(const D of[-1,1]){const V=D*P/2,U=new Je(Us(.16,O,ie+.69,K+.69,ie-.05,K-.05),D<0?v.blue:v.white);U.position.x=V,U.castShadow=U.receiveShadow=!0,_.add(U),R(_,[V,ie,O/2],[V,K,-O/2]),U.updateWorldMatrix(!0,!1);const X=new ri().setFromObject(U);d.push({x0:X.min.x,x1:X.max.x,z0:X.min.z,z1:X.max.z})}if(m===void 0)for(let D=.18;D<O;D+=.18){const V=ie+(K-ie)*D/O;S(_,P,.012,.018,0,V+.012,O/2-D,v.stone)}f.push({ramp:!0,x:l(N),z:c(W),rot:ae,w:P,run:O,low:ie,high:K})}function re(E,N,W=0,P=!1,O=!1,ie=P?6.3:4.1){E=l(E),N=c(N);const K=b(P?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",E,W,N),ae=ie,m=P?ae/6.3:1;if(y(K,[0,0,0],[.13*m,ae,0],P?.21*m:.15,v.trunk),y(K,[0,0,0],[.025*m,1.1*m,0],P?.22*m:.16,v.white),P)for(let _=0;_<9;_++){let T=_*Math.PI*2/9;const D=new Je(g,v.leaf);D.scale.set(.46*m,.18*m,2.1*m),D.position.set(Math.sin(T)*1.2*m,ae-.25*m,Math.cos(T)*1.2*m),D.rotation.set(-.25,T,0),K.add(D)}else for(let _=0;_<5;_++){let T=_*2.4;y(K,[.06,2.1,0],[Math.cos(T),ae-.5,Math.sin(T)],.055,v.trunk);const D=new Je(g,_%2?v.foliage:v.leaf);if(D.scale.set(1.45,.9,1.35),D.position.set(Math.cos(T)*.65,ae-.2+_%2*.35,Math.sin(T)*.65),D.castShadow=!0,K.add(D),O){const V=new Je(g,Oe("#bc684c"));V.scale.set(.9,.18,.7),V.position.copy(D.position).add(new $(0,.8,0)),K.add(V)}}return d.push({x0:E-.25,x1:E+.25,z0:N-.25,z1:N+.25}),K}function fe(E,N,W,P,O=0,ie=!1){const K=l(E),ae=c(N),m=l(W),_=c(P),T=b("Jardinera elevada · piedra y césped");if(S(T,m,.45,_,K,O-.22,ae,v.stone,!0),F("Césped",E,N,W-.16,P-.16,O+.02,"grass"),ie)for(let D=0;D<Math.ceil(W/.9);D++){const V=l(E-W/2+(D+.5)*W/Math.ceil(W/.9)),U=new Je(g,v.foliage);U.scale.set(.75,.9,.72),U.position.set(V,O+.8,ae),T.add(U);for(let X=0;X<3;X++){const H=new Je(g,X%2?v.violet:v.lilac);H.scale.set(.1,.08,.1),H.position.set(V+.35*Math.cos(D+X*2),O+1+X*.15,ae+.6),T.add(H)}}return T}function oe(E,N,W=0){const P=b("Agave",l(E),W,c(N));for(let O=0;O<9;O++){const ie=O*2.4,K=new Je(new Bi(.11,.85,4),v.leaf);K.position.set(Math.cos(ie)*.22,.32,Math.sin(ie)*.22),K.rotation.set(Math.cos(ie)*.5,0,Math.sin(ie)*.5),P.add(K)}}function ve(E,N,W=0,P=0){const O=b("Banca de granito oscuro",l(E),P,c(N));O.rotation.y=W,S(O,3.3,.16,.72,0,.47,0,v.black,!0);for(const ie of[-1.2,1.2])S(O,.24,.4,.62,ie,.2,0,v.stone)}function Fe(E,N,W=!1){const P=b(W?"Farola doble":"Poste rojo con luminaria",l(E),-1.15,c(N));S(P,.3,.3,.3,0,.15,0,v.red),y(P,[0,0,0],[0,6,0],.065,W?v.steel:v.red);for(const O of W?[-1,1]:[1])y(P,[0,5.5,0],[O*.95,6.2,0],.045),S(P,.43,.09,.22,O*1,6.2,0,v.white)}function pe(E,N,W=-1.15){const P=b("Cono naranja",l(E),W,c(N));S(P,.45,.045,.45,0,.025,0,v.orange);const O=new Je(new Bi(.19,.67,10),v.orange);O.position.y=.36,P.add(O);const ie=new Je(new Qt(.1,.13,.11,10),v.white);ie.position.y=.4,P.add(ie)}function we(E,N,W,P,O=0,ie=!1){const K=b(E,l(N),0,c(W));K.rotation.y=O;for(let ae=-P/2;ae<=P/2;ae+=ie?.2:.35)S(K,.035,2.45,.035,ae,1.23,0,v.black);for(const ae of[.2,1.2,2.4])S(K,P,.055,.065,0,ae,0,v.black);for(const ae of[-P/2,P/2])S(K,.12,2.65,.12,ae,1.32,0,v.black);ie&&R(K,[-P/2,0,0],[P/2,0,0])}function Le(E,N,W="#d9dfe0",P=0,O=!1,ie=!1){const K=b(O?"Camión de prácticas":ie?"Furgón estacionado":"Auto estacionado",l(E),-1.15,c(N));K.rotation.y=P;const ae=Oe(W,.4,.25);S(K,1.85,.57,O?5.8:4.1,0,.68,0,ae,!0),S(K,1.67,ie?1.55:.82,O?1.7:ie?3.4:2.25,0,ie?1.7:1.28,O?1.85:-.1,ae),S(K,1.52,.52,.035,0,ie?1.95:1.48,O?2.72:ie?1.72:1.04,v.glass);for(const m of[-1,1]){S(K,.03,.49,O?1.38:1.9,m*.85,1.45,O?1.85:-.1,v.glass);for(const _ of[-1.36,1.36]){const T=new Je(new Qt(.35,.35,.18,12),v.black);T.rotation.z=Math.PI/2,T.position.set(m*.91,.36,_),K.add(T)}S(K,.39,.15,.04,m*.55,.75,O?2.93:2.07,v.white)}if(O){S(K,1.88,.16,4,0,1.02,-.9,v.stone);for(const m of[-2.7,-.9,.8])S(K,1.85,.43,.07,0,1.3,m,v.white)}}F("Suelo general",4,0,144,112,-1.3),F("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),F("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),F("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const je=s?s.westX/h:-29;F("Plaza de las zonas de seguridad 3 y 4",(je-49)/2,0,je+49,46,0),F("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),o||F("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),F("Vereda junto a talleres",0,-30.1,88,2.2,-.96),F("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),F("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const Pe=-34.4,He=b("Acceso 2 · muro azul y escalinata"),it=b("Vía lateral y jardines R21");it.userData.photoReference="CAFETERIA-R13",it.userData.visualRevision="SIDE-ROAD-R21";const Ce={wallStart:-17.45,wallEnd:23.5,wallZ:21.2,walkZ:22.2,walkWidth:1.45,walkY:-.96};{const E=Oe("#16417d",.89),N=Oe("#a39f94",.96),W=Oe("#c8a34c",.93),P=Oe("#525858",.97),O=Oe("#a3abad",.42,.6);E.userData.senatiSurface="concrete",N.userData.senatiSurface="concrete",O.userData.senatiSurface="metal";const{wallStart:ie,wallEnd:K,wallZ:ae,walkY:m}=Ce,_=S(He,l(K-ie),1.9,c(.29),l((ie+K)/2),-.2,c(ae),E,!0);_.name="Muro azul longitudinal junto a pirámide";const T=S(He,l(K-ie),.065,c(.35),l((ie+K)/2),.785,c(ae),E);T.name="Coronación del muro azul";const D=document.createElement("canvas");D.width=D.height=256;const V=D.getContext("2d");V.fillStyle="#5d6563",V.fillRect(0,0,256,256);for(let te=-2;te<18;te++)for(let ge=-2;ge<18;ge++){const Te=((te-ge)%4+4)%4;if(Te!==0&&Te!==3)continue;const ke=129+(te*17+ge*31+1e3)%22;V.fillStyle="rgb("+ke+","+(ke+3)+","+(ke+1)+")",V.fillRect(te*16+1,ge*16+1,(Te===0?32:16)-2,(Te===0?16:32)-2)}const U=new mn(D);U.colorSpace=Xt,U.wrapS=U.wrapT=Tn,U.repeat.set(l(K-ie)/1.7,c(Ce.walkWidth)/1.7),U.rotation=Math.PI/4;const X=F("Vereda adoquinada de la pista",(ie+K)/2,Ce.walkZ,K-ie,Ce.walkWidth,m,"brick");X.material=new jt({map:U,roughness:.96}),X.material.userData.senatiSurface="concrete";for(let te=ie;te<K;te+=2.4){const ge=Math.min(2.4,K-te),Te=S(it,l(ge),.18,c(.13),l(te+ge/2),-1.055,c(Ce.walkZ+Ce.walkWidth/2),Math.round((te-ie)/2.4)%4===0?W:N);Te.name="Bordillo lateral de concreto"}for(const te of[-13.4,-3.5,6.1,15.7]){const ge=S(it,.48,.012,.43,l(te),m+.012,c(22.13),P);ge.name="Registro técnico vereda R21";for(let Te=0;Te<6;Te++)S(it,.018,.01,.37,l(te)+(Te-2.5)*.066,m+.022,c(22.13),O)}const H=b("Seto recortado junto al muro azul");H.userData.photoReference="CAFETERIA-R13";for(const[te,ge]of[[-26.4,3],[-14.2,4.2],[-2.2,3.1],[8.9,2.2],[19.2,3],[29,3]]){const Te=S(H,l(ge),.42,c(.55),l(te),-.78,c(33.05),v.foliage,!0);Te.name="Seto bajo jardín académico"}for(const te of[-14,-2,10,22,33])re(te/h,33.2/u,-.96,!1,!1,5.4);for(const te of[-8,4,16,28]){const ge=b("Palma cica",te,-.96,34.4);for(let Te=0;Te<10;Te++){const ke=Te*Math.PI*2/10,nt=new Je(new Bi(.09,1.5,4),v.leaf);nt.position.set(Math.cos(ke)*.5,.8,Math.sin(ke)*.5),nt.rotation.set(Math.sin(ke)*1,0,Math.cos(ke)*1),ge.add(nt)}S(ge,.14,.8,.14,0,.4,0,v.trunk)}}o||F("Terraza trasera",32.3/h,0,3.9/h,59/u,0,"concrete"),S(a,l(87),.18,.16,0,-1.08,c(31.6),v.yellow);for(const E of[-28.2,-22.55])S(a,l(89),.16,.14,0,-1.08,c(E),v.yellow);const le=b("Patio de circulación y corredores R20");le.userData.photoReference="CAFETERIA-R13",le.userData.visualRevision="CIRCULATION-R20";{let T=function(Ze,ye,_e,Ne,se,M,L,Z,B=!1){const w=S(le,l(ye),_e,c(Ne),l(se),M,c(L),Z,B);return w.name=Ze,w},D=function(Ze,ye,_e=.035,Ne=K){return y(le,[l(Ze[0]),Ze[1],c(Ze[2])],[l(ye[0]),ye[1],c(ye[2])],_e,Ne)},V=function(Ze,ye,_e,Ne){const se=new Tt;se.name=Ze,se.position.set(l(ye),-1.15,c(_e)),se.userData.campusAction={kind:"info",title:Ze,body:Ne,range:1.5,priority:-2},le.add(se)},ge=function(Ze,ye,_e,Ne){const se=b(Ze,l(ye),0,c(24.8));se.userData.photoReference="CAFETERIA-R13",se.userData.circulationR20=!0;const M=l(_e),L=c(te),Z=(H-X)/U;for(let B=0;B<U;B++){const w=(B+1)*Z,j=S(se,M,w,L/U,0,X+w/2,L/2-(B+.5)*L/U,P);j.name="Peldaño R20 "+(B+1);const Q=S(se,M,.012,.025,0,X+w+.006,L/2-B*L/U-.021,K);Q.name="Nariz de peldaño"}f.push({stairs:!0,stepCount:U,x:l(ye),z:c(24.8),rot:0,w:M,run:L,low:X,high:H});for(const B of[-1,1]){const w=B*(M/2+.07),j=l(ye)+w,Q=Ne?.82:.12,he=new Je(Us(Ne?.24:.14,L,X+Q,H+Q,-1.3,-1.3),Ne?Oe("#153a74",.94):P);he.name="Protección lateral inclinada R20",he.position.x=w,he.castShadow=he.receiveShadow=!0,se.add(he),R(se,[w,X,L/2],[w,H,-L/2]),Ne&&(y(se,[w,X+Q,L/2],[w,H+Q,-L/2],.045,K),y(se,[w-B*.145,X+.65,L/2],[w-B*.145,H+.65,-L/2],.035,K)),d.push({x0:j-(Ne?.12:.075),x1:j+(Ne?.12:.075),z0:c(23),z1:c(26.6)})}return se},rt=function(Ze,ye,_e,Ne,se,M){const L=b(Ze,l(ye),Te,c(_e));L.userData.photoReference="CAFETERIA-R13",y(L,[0,0,0],[.22,Ne*.58,.1],.16,m),y(L,[.22,Ne*.58,.1],[.65,Ne*.88,.12],.105,m);const Z=new Tt;Z.position.set(.3,Ne*.7,0),Z.userData.photoReference="CAFETERIA-R13",L.add(Z),Dt.push(Z);for(let w=0;w<7;w++){const j=w*2.399963,Q=Math.cos(j),he=Math.sin(j);y(L,[.18,Ne*.43,0],[Q*se*.72,Ne*.84,he*se*.58],.045,m)}const B=new fn(g,_,78);B.name="Follaje irregular R20";for(let w=0;w<78;w++){const j=w*2.399963,Q=se*Math.sqrt((w+.5)/78);ue.position.set(Math.cos(j)*Q,Ne*.16+Math.sin(w*1.9)*.38,Math.sin(j)*Q*.77);const he=.27+w%5*.065;ue.scale.set(he*1.6,he*.72,he*1.25),ue.rotation.set(w*.22,j,0),ue.updateMatrix(),B.setMatrixAt(w,ue.matrix)}if(B.instanceMatrix.needsUpdate=!0,B.computeBoundingSphere(),B.castShadow=!0,Z.add(B),M){const w=new fn(g,Ke,33);for(let j=0;j<33;j++){const Q=j*2.399963,he=se*.9*Math.sqrt((j+.5)/33);ue.position.set(Math.cos(Q)*he,Ne*.16+.42+Math.sin(j)*.19,Math.sin(Q)*he*.7),ue.scale.set(.18,.13,.2),ue.updateMatrix(),w.setMatrixAt(j,ue.matrix)}w.instanceMatrix.needsUpdate=!0,w.computeBoundingSphere(),Z.add(w)}return d.push({x0:l(ye)-.24,x1:l(ye)+.24,z0:c(_e)-.24,z1:c(_e)+.24}),L};const E=Oe("#12468e",.94),N=Oe("#16365d",.91),W=Oe("#cbc7ba",.96),P=Oe("#a29e94",.95);Oe("#87393e",.92);const O=Oe("#263238",.89),ie=Oe("#d1a249",.88),K=Oe("#b3b9b9",.37,.65),ae=Oe("#79674e",.97),m=Oe("#736047",.96),_=Oe("#3e6237",.96);for(const Ze of[E,W,P])Ze.userData.senatiSurface="concrete";K.userData.senatiSurface="metal",F("Corredor inferior R20 · pavimento",-39.3,32.65,19.4,12.1,-1.15,"road"),F("Descanso inferior derecho R20",-47.05,27.35,3.8,1.5,-1.15,"road");const U=8,X=-1.15,H=0,te=3.6;ge("Escalinata amarilla del inicio",Pe,5.8,!0),ge("Escalera central del patio R20",-40.9,3.6,!1),ge("Escalera junto a Administración R20",-46.3,2.5,!1);for(const[Ze,ye]of[[-49,-47.72],[-44.88,-42.84],[-38.96,-37.44],[-31.34,-30.3]]){T("Borde macizo del patio superior",ye-Ze,.18,.18,(Ze+ye)/2,.09,23,E,!0),D([Ze,.94,23],[ye,.94,23],.035);for(const _e of[Ze,ye])D([_e,.08,23],[_e,.94,23],.028)}const Te=-1.15,ke=2.12,nt=32.1,Ct=37.75;T("Losa superior terraza R20",19.4,.24,5.9,-39.3,ke-.12,34.95,P),T("Viga azul longitudinal continua",19.5,.48,.33,-39.3,ke-.34,nt,E);for(const Ze of[-48.85,-44.5,-40.2,-35.9,-31.65,-29.7])T("Columna azul corredor inferior",.24,ke-Te-.3,.26,Ze,(ke+Te-.3)/2,nt,E,!0);for(const[Ze,ye]of[[-43.25,-40.85],[-39.55,-37.35],[-36.05,-33.85],[-32.55,-29.65]]){const _e=(Ze+ye)/2,Ne=ye-Ze;T("Muro modular de bloques claros",Ne,2.26,.24,_e,Te+1.13,35.7,W,!0),T("Franja inferior azul oscuro",Ne,.62,.07,_e,Te+.31,35.55,N);for(let M=Te+.72;M<Te+2.2;M+=.2)T("Junta horizontal de bloques",Ne,.012,.012,_e,M,35.5,P);T("Ventana horizontal bajo cubierta",Ne,.36,.065,_e,1.43,35.52,O);const se=A(le,`INFORMACIÓN
AVISOS`,l(Math.min(1.3,Ne-.2)),.6,l(_e),Te+1.48,c(35.48),"#813e43");se.name="Panel informativo corredor R20"}for(const Ze of[-40.2,-36.7,-33.2])T("Dintel de acceso modular",1.24,.38,.24,Ze,1.3,35.7,N),T("Marco lateral de acceso",.09,2.18,.12,Ze-.57,Te+1.09,35.56,O),T("Marco lateral de acceso",.09,2.18,.12,Ze+.57,Te+1.09,35.56,O);T("Límite posterior del pabellón",13.9,2.95,.24,-36.55,Te+1.475,Ct,W,!0);for(const Ze of[-48.9,-44.6])for(const ye of[34.9,37.55])T("Columna del pasadizo abierto derecho",.15,2.92,.16,Ze,Te+1.46,ye,O,!0);for(const Ze of[-46.65,-42,-37.7,-33.4])T("Luminaria bajo corredor",.72,.045,.18,Ze,1.84,33.25,v.white);for(const Ze of[32.03,37.87]){for(let ye=-48.9;ye<=-29.65;ye+=1.6)D([ye,ke,Ze],[ye,ke+1.03,Ze],.027);for(const ye of[.26,.57,1.02])D([-48.9,ke+ye,Ze],[-29.65,ke+ye,Ze],.028)}for(const Ze of[-48.9,-29.65]){for(const ye of[32.03,34,36,37.87])D([Ze,ke,ye],[Ze,ke+1.03,ye],.027);for(const ye of[.26,.57,1.02])D([Ze,ke+ye,32.03],[Ze,ke+ye,37.87],.028)}T("Caseta técnica blanca de terraza",3.25,1.35,1.95,-39.5,ke+.675,36.25,W),T("Cubierta de caseta técnica",3.45,.12,2.12,-39.5,ke+1.41,36.25,O);for(const Ze of[-40.2,-38.8])T("Conducto de ventilación",.24,.68,.24,Ze,ke+1.67,36.25,K);const ct=new Qt(.065,.079,.73,12),tt=[-47.85,-44.2,-42.85,-38.8,-37.6,-35.7,-33.9,-31.8,-30.2];for(const Ze of tt){const ye=new Je(ct,ie);ye.name="Bolardo amarillo R20",ye.position.set(l(Ze),Te+.365,c(30.45)),ye.castShadow=!0,le.add(ye),d.push({x0:l(Ze)-.08,x1:l(Ze)+.08,z0:c(30.45)-.08,z1:c(30.45)+.08})}const Dt=[],ue=new Zt,Ke=Oe("#bd542d",.93);for(const[Ze,ye,_e,Ne]of[[-37.8,30.95,1.05,.85],[-48.15,29.15,1.15,1.5]])T("Jardinera inferior de concreto",_e,.22,Ne,Ze,Te+.11,ye,W,!0),T("Tierra jardinera inferior",_e-.14,.025,Ne-.14,Ze,Te+.23,ye,ae);rt("Árbol florido de circulación R20",-37.8,30.95,4.1,2.2,!0),rt("Árbol denso junto a Administración R20",-48.15,29.15,5.9,1.65,!1);for(const[Ze,ye,_e,Ne]of[[-43.3,21.9,1.35,.8],[-44.7,22.4,.85,.85],[-42,20.7,1.1,.65]])T("Reparación de pavimento patio superior",_e,.012,Ne,Ze,.017,ye,P);T("Marco de registro técnico R20",.74,.012,.56,-43.3,.024,21.9,O),T("Tapa de registro técnico R20",.66,.012,.48,-43.3,.032,21.9,W),V("Panel de circulación académica",-41,34.6,"Corredor inferior del campus. Las conexiones de la terraza superior se mantienen pendientes de referencia fotográfica."),V("Información de seguridad del desnivel",-45,31.35,"Utiliza las escaleras y pasamanos. Los bolardos separan las áreas de circulación.");const $e=b("NPC corredor inferior R20",l(-39),Te,c(33.55));$e.userData.photoReference="CAFETERIA-R13";const ot=Oe("#ba9073",.9);S($e,.38,.51,.23,0,1.09,0,E);const qe=new Je(new Gn(.16,12,8),ot);qe.position.y=1.5,$e.add(qe);const gt=[];for(const Ze of[-1,1]){const ye=new Tt;ye.position.set(Ze*.105,.85,0),ye.userData.photoReference="CAFETERIA-R13",$e.add(ye),S(ye,.16,.72,.18,0,-.36,0,O),S(ye,.18,.1,.24,0,-.76,.04,O),gt.push(ye),S($e,.12,.43,.13,Ze*.25,1.07,0,ot)}le.userData.animate=Ze=>{const ye=Ze*.001;$e.position.x=l(-39+2.2*Math.sin(ye*.36)),$e.rotation.y=Math.cos(ye*.36)>0?Math.PI/2:-Math.PI/2,gt[0].rotation.x=.32*Math.sin(ye*6),gt[1].rotation.x=-gt[0].rotation.x;for(let _e=0;_e<Dt.length;_e++)Dt[_e].rotation.z=.015*Math.sin(ye*1.2+_e)}}for(let E=0;E<8;E++)S(a,l(.45),.012,c(4.8),l(Pe+E*.75-2.625),-1.135,c(29),v.white);for(const E of[-8,14])for(let N=0;N<8;N++){const W=S(it,l(2.6),.008,c(.43),l(E),-1.138,c(24.25+N*.83),v.white);W.name="Paso peatonal lateral R21"}const ce=-29,De=-18.8,Me=24.35;ee("Rampa junto al acceso 2",(ce+De)/2,Me,c(2.2),l(De-ce),-1.15,0,Math.PI/2,-1.27),F("Descanso inferior de la rampa frontal",De+.9,Me,1.8,2.2,-1.15),S(He,l(2.3),1.03,c(3.25),l(ce-1.15),-.635,c(23.825),v.concrete),F("Descanso superior de la rampa frontal",ce-1.15,23.825,2.3,3.25,0,"brick"),S(He,l(2.3),.69,.16,l(ce-1.15),.345,c(25.45),v.blue,!0);for(const E of[8,-8]){const N=b("Zona de seguridad circular",l(-39),.022,c(E)),W=new Je(new Vs(4.3,64),Oe("#83b3a2"));W.rotation.x=-Math.PI/2,N.add(W);const P=new Je(new Js(4.25,4.36,64),v.yellow);P.rotation.x=-Math.PI/2,P.position.y=.005,N.add(P);const O=A(N,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");O.rotation.x=-Math.PI/2}for(const E of[12,-13]){const N=fe(-30.1,E,3.4,5.8,0);oe(-30.5,E-1),oe(-29.4,E+1),re(-30,E,0),ve(-32.9,E,Math.PI/2),A(N,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,l(-28.25),2,c(E),"#147faa",-Math.PI/2)}if(s){const{westX:E,blueX:N,recessStart:W,recessEnd:P,blueStart:O,doorX:ie,doorZ:K,halfWidth:ae}=s,m=l(-31.8),_=ie-m;F("Atrio de concreto de la entrada",(m+ie)/(2*h),(W+P)/(2*u),_/h,(P-W)/u,0,"concrete");const T=l(3.6);F("Losetas grises bajo el pórtico",(ie-T/2)/h,K/u,T/h,(2*ae+.36)/u,0,"tile");const D=b("Borde amarillo y rejilla frente al acceso");S(D,.065,.016,c(2.55),ie-l(2.5),.016,K,v.yellow);const V=E-l(1.6);S(D,.58,.018,2*ae+.17,V,.014,K,v.stone);for(let nt=0;nt<9;nt++)S(D,.021,.008,2*ae+.11,V-.25+nt*.062,.026,K,v.black);const U=.18,X=E-l(2.6),H=K-ae-.55,te=O-.05,ge=(nt,Ct,ct,tt,Dt)=>F(nt,(Ct+ct)/(2*h),(tt+Dt)/(2*u),(ct-Ct)/h,(Dt-tt)/u,U,"concrete");ge("Vereda elevada izquierda",X,E,-c(19),H),ge("Vereda elevada derecha",X,E,te,c(19)),ge("Vereda elevada bajo el pórtico",E,N,te,P);for(const[nt,Ct]of[[-c(19),H],[te,c(19)]])S(a,.18,U+.012,Ct-nt,X+.07,(U+.012)/2,(nt+Ct)/2,v.yellow);for(const nt of[H,te])S(a,E-X,.02,.12,(E+X)/2,U+.008,nt,v.yellow);const Te=(N-l(.75))/h,ke=(O+(P-O)*.57)/u;fe(Te,ke,1.1,2.3,U),re(Te,ke,U,!0,!1,2.68),oe(Te-.2,ke+.72,U);for(const nt of[.34,.82])ve((E-l(.75))/h,(O+(P-O)*nt)/u,Math.PI/2,U)}{let H=function(w,j,Q,he,Se,Ie,Ge,We,et=!1){const ut=S(E,l(j),Q,c(he),l(Se),Ie,c(Ge),We,et);return ut.name=w,ut},te=function(w,j,Q,he,Se,Ie){const Ge=he-Q,We=Ie-Se,et=(Q+he)/2,ut=(Se+Ie)/2;H(w,.028,We,Ge,j,ut,et,D,!0);for(const _t of[Q,he])H("Montante de mampara",.075,We+.06,.065,j+.018,ut,_t,ie);for(const _t of[Se,Ie])H("Marco horizontal",.075,.065,Ge,j+.018,_t,et,ie);H("Travesaño negro superior",.06,.048,Ge,j+.026,Ie-.56,et,ie);for(const _t of[1.1,1.29])H("Franja ámbar del vidrio",.014,.064,Ge-.1,j+.029,_t,et,ae)},_e=function(w,j,Q,he,Se){const Ie=new Tt;return Ie.name=w,Ie.position.set(l(j),Q,c(he)),Ie.userData.campusAction=Se,E.add(Ie),Ie},Ne=function(w,j,Q,he,Se,Ie){const Ge=new Je(j,Q);return Ge.name=w,Ge.position.set(l(he),Se,c(Ie)),Ge.castShadow=Ge.receiveShadow=!0,E.add(Ge),Ge},se=function(w,j,Q=!1){H("Mesa rectangular de cafetería",.72,.065,1.12,w,.76,j,Q?T:P);for(const Ie of[-.27,.27])for(const Ge of[-.46,.46])H("Pata metálica de mesa",.045,.72,.045,w+Ie,.36,j+Ge,ie);const he=l(-52+w),Se=c(3+j);d.push({x0:he-.46,x1:he+.46,z0:Se-.46,z1:Se+.46});for(const Ie of[-1,1]){H("Asiento de silla",.38,.09,.38,w+.74*Ie,.45,j,T),_e("Asiento cafetería",w+.74*Ie,0,j,{kind:"bench",title:"Sentarse · silla de cafetería",seatTop:.495,yaw:Ie>0?Math.PI/2:-Math.PI/2,range:1.2,priority:-1}),H("Respaldo de silla",.065,.37,.39,w+.93*Ie,.68,j,T);for(const Ge of[-.14,.14])for(const We of[-.14,.14])H("Pata de silla",.032,.43,.032,w+.74*Ie+Ge,.22,j+We,ie)}},L=function(w,j,Q,he,Se){H(w,he,.36,Se,j,.23,Q,_,!0),H("Base rojiza de banca",he+.025,.08,Se+.025,j,.04,Q,m),H("Coronación rojiza de banca",he+.09,.075,Se+.09,j,.4125,Q,m)};const E=b("Cafetería y caseta técnica",l(-52),0,c(3));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="CAFE-R18";const N=Oe("#123b79",.96),W=Oe("#103366",.92),P=Oe("#898276",.96),O=Oe("#b7b7ac",.87),ie=Oe("#242b30",.43,.52),K=Oe("#bfc4c5",.3,.72),ae=Oe("#ce8d36",.57),m=Oe("#843f36",.8),_=Oe("#a39c90",.96),T=Oe("#bda078",.82);T.name="Madera cafetería",T.userData.senatiSurface="wood";const D=new Xn({color:"#a9c1bf",metalness:0,roughness:.21,transparent:!0,opacity:.24,depthWrite:!1,side:kt,envMapIntensity:.8,clearcoat:.25});D.userData.senatiAuthored=!0;const V=Oe("#eeebe0",.9),U=Oe("#535753",.88),X=new jt({color:"#f0e5c7",emissive:"#fff0c8",emissiveIntensity:.65,roughness:.7});P.userData.senatiSurface="concrete",N.userData.senatiSurface="concrete",ie.userData.senatiSurface="metal",_.userData.senatiSurface="concrete",F("Cafetería · piso y paso lateral",-52,3,7.6,12.2,0,"road"),F("Cafetería · terraza de concreto",-50.5,-5.65,10.1,6.5,0,"tile"),F("Salida posterior pasadizo R17",-55.05,7.55,1.75,2.3,0,"road"),F("Conexión posterior al patio R17",-54.8,9.18,1.95,1.05,0,"road"),H("Muro superior rugoso del edificio lateral",5.9,2.75,.34,-.55,6.5,5.68,P),H("Canto superior del edificio lateral",5.9,.25,.62,-.55,7.94,5.62,P);for(const w of[-2.95,-.85,1.25,2.35])H("Pilar estructural izquierdo",.24,2.65,.48,w,6.47,5.42,P),H("Viga estructural izquierda",1.72,.2,.36,w+.62,5.44,5.4,P);for(const w of[-1.9,.2,1.85])H("Vano oscuro retranqueado nivel superior",1.32,1.54,.055,w,6.55,5.48,U);H("Techo bajo continuo del pasadizo",5.75,.16,2.25,-.38,2.8,4.39,O);for(const w of[-2.25,-.65,.95])H("Luz del pasadizo",.28,.035,.46,w,2.7,4.36,X);const ge=Oe("#a7282b",.78,.15);for(const w of[1.75,2.15]){y(E,[l(w),.1,c(5.31)],[l(w),2.68,c(5.31)],.055,ge);for(const j of[.55,1.75,2.45])H("Abrazadera contra incendios",.15,.085,.12,w,j,5.31,ge)}H("Gabinete rojo pasadizo",.48,.83,.19,1.25,1.15,5.3,ge),H("Visor gabinete pasadizo",.31,.55,.025,1.25,1.15,5.19,D);const Te=A(E,`INFORMACIÓN
SEGURIDAD`,l(1),.68,l(.05),1.85,c(5.36),"#245184",Math.PI);Te.name="Panel de avisos del pasadizo",H("Muro posterior de cafetería",.18,3.15,8.1,-2.4,1.575,-.95,U,!0),H("Muro lateral derecho azul",4.75,3.15,.18,0,1.575,-5.03,N,!0),H("Muro lateral del salón hacia pasillo",4.75,3.15,.18,0,1.575,3.12,W,!0),H("Muro alto del corredor izquierdo",5,5.15,.3,-.05,2.575,5.65,P,!0),H("Zócalo azul del corredor",5.05,1.05,.34,-.05,.525,5.46,N);for(const w of[-1.65,-.1,1.45]){H("Ventana lateral del corredor",1.25,1.34,.06,w,1.83,5.44,D);for(const j of[w-.625,w+.625])H("Marco lateral del corredor",.065,1.44,.085,j,1.83,5.39,ie);for(const j of[1.16,2.5])H("Marco horizontal lateral",1.28,.065,.085,w,j,5.39,ie)}for(const[w,[j,Q]]of[[-4.88,-3.72],[-3.67,-2.46],[-1.8,-.36],[-.31,1.13]].entries())te("Mampara cafetería "+(w+1),2.42,j,Q,.09,2.77);H("Jamba azul central",.34,2.91,.66,2.44,1.455,-2.13,N,!0),H("Inserto beige vertical de columna",.035,1.58,.29,2.635,1.25,-2.13,P),H("Jamba azul derecha",.27,2.91,.32,2.44,1.455,-5.02,N,!0),H("Jamba azul izquierda del acceso",.28,2.91,.24,2.44,1.455,3.11,N,!0);const ke=[];for(const w of[-1,1]){const j=new Tt;j.name="Puerta corredera de acceso "+w,j.userData.photoReference="CAFETERIA-R13",E.add(j);const Q=2.04+w*.43;S(j,l(.045),2.5,c(.83),0,1.28,0,D);for(const he of[-.415,.415])S(j,l(.085),2.59,c(.048),0,1.29,c(he),ie);for(const he of[.035,2.54])S(j,l(.085),.065,c(.86),0,he,0,ie);for(const he of[1.1,1.29])S(j,l(.052),.058,c(.77),0,he,0,ae);S(j,l(.12),.38,.045,l(.04),1.22,c(-w*.31),K),j.position.set(l(2.32),0,c(Q+w*.83)),ke.push({g:j,z:Q,side:w})}const nt={x0:l(-49.73),x1:l(-49.63),z0:c(4.18),z1:c(5.96)};let Ct=1,ct=null,tt=!1;E.userData.updateDoors=(w,j)=>{const Q=!j||Math.hypot((j.x-l(-49.68))/h,(j.z-c(5.04))/u)<2.05,he=ct===null?.03:Math.max(0,Math.min(.08,(w-ct)/1e3));ct=w,Ct=qs.clamp(Ct+(Q?1:-1)*he*2.7,0,1);for(const{g:Se,z:Ie,side:Ge}of ke)Se.position.z=c(Ie+Ge*.83*Ct);if(Q&&tt){const Se=d.indexOf(nt);Se>=0&&d.splice(Se,1),tt=!1}else!Q&&Ct<.03&&!tt&&(d.push(nt),tt=!0)},H("Carril superior puertas",.14,.075,3.24,2.31,2.67,2.04,ie),H("Dintel de acceso",.16,.12,1.68,2.46,2.8,2.06,ie),H("Umbral sin desnivel",.48,.024,1.55,2.43,.012,2.01,K),H("Marquesina azul frontal",.68,.78,10.55,2.69,3.1,.19,N),H("Techo y volado de cafetería",5.83,.2,10.66,.04,3.43,.19,W),H("Sofito claro del volado",.94,.12,10.46,2.5,2.71,.19,O),H("Remate superior azul",.73,.075,10.59,2.69,3.53,.19,W);for(const w of[-4.77,4.72])H("Luminaria exterior de marquesina",.19,.29,.38,3.09,3.23,w,P),H("Difusor luminaria exterior",.05,.2,.29,3.2,3.22,w,X);for(const w of[-4.15,-2.1,.15,2.12,4.35])H("Luminaria bajo marquesina",.32,.035,.48,2.53,2.63,w,X);const Dt=document.createElement("canvas");Dt.width=2048,Dt.height=192;const ue=Dt.getContext("2d");ue.clearRect(0,0,2048,192),ue.textAlign="center",ue.textBaseline="middle",ue.font="700 126px Arial",ue.lineJoin="round",ue.lineWidth=8,ue.strokeStyle="#102346",ue.fillStyle="#e6e2d5",ue.strokeText("CAFETERÍA",760,100,900),ue.fillText("CAFETERÍA",760,96,900);const Ke=1300,rt=96,$e=69;ue.beginPath();for(let w=0;w<6;w++){const j=w*Math.PI/3,Q=Ke+$e*Math.cos(j),he=rt+$e*Math.sin(j);w?ue.lineTo(Q,he):ue.moveTo(Q,he)}ue.closePath(),ue.fill(),ue.strokeStyle="#17396d",ue.lineWidth=14,ue.lineCap="square",ue.beginPath(),ue.moveTo(Ke+$e*.45,rt-$e*.34),ue.lineTo(Ke-$e*.3,rt-$e*.34),ue.lineTo(Ke-$e*.42,rt-$e*.05),ue.lineTo(Ke+$e*.42,rt+$e*.05),ue.lineTo(Ke+$e*.3,rt+$e*.34),ue.lineTo(Ke-$e*.45,rt+$e*.34),ue.stroke(),ue.font="700 108px Arial",ue.fillStyle="#e6e2d5",ue.strokeStyle="#102346",ue.lineWidth=7,ue.strokeText("SENATI",1660,100,620),ue.fillText("SENATI",1660,96,620);const ot=new mn(Dt);ot.colorSpace=Xt;const qe=new Je(new rn(c(10.2),.64),new jt({map:ot,transparent:!0,depthWrite:!1,alphaTest:.08,roughness:.56,metalness:.35}));qe.name="Letrero CAFETERÍA · isotipo · SENATI",qe.position.set(l(3.043),3.1,c(.19)),qe.rotation.y=Math.PI/2,E.add(qe);const gt=document.createElement("canvas");gt.width=512,gt.height=48;const Ze=gt.getContext("2d");Ze.drawImage(Dt,0,0,512,48);const ye=(ne=Ze.getImageData(0,0,512,48))==null?void 0:ne.data;if(ye){let Ie=function(Ge,We,et,ut){const _t=[Ge,We,0],wt=[et,ut,0],bt=[et,ut,-he],ht=[Ge,We,-he];w.push(..._t,...wt,...bt,..._t,...bt,...ht)};const w=[],j=c(10.2)/512,Q=.64/48,he=l(.055),Se=(Ge,We)=>Ge>=0&&Ge<512&&We>=0&&We<48&&ye[(We*512+Ge)*4+3]>110;for(let Ge=0;Ge<48;Ge++)for(let We=0;We<512;We++)if(Se(We,Ge)){const et=We*j-c(10.2)/2,ut=et+j,_t=.32-Ge*Q,wt=_t-Q;Se(We-1,Ge)||Ie(et,wt,et,_t),Se(We+1,Ge)||Ie(ut,_t,ut,wt),Se(We,Ge-1)||Ie(et,_t,ut,_t),Se(We,Ge+1)||Ie(ut,wt,et,wt)}if(w.length){const Ge=new Nt;Ge.setAttribute("position",new Rt(w,3)),Ge.computeVertexNormals();const We=new Je(Ge,new jt({color:"#c7c5bb",roughness:.65,side:kt}));We.name="Relieve tridimensional de letras cafetería",We.position.copy(qe.position),We.position.x+=he,We.rotation.y=Math.PI/2,We.castShadow=!0,E.add(We),qe.position.x+=he+.002}}for(const w of[-3.15,-.05]){const j=H("Cubierta inclinada posterior",4.25,.12,3.2,-.62,4.02,w,W);j.rotation.x=.27;const Q=new hi;Q.moveTo(-c(1.55),0),Q.lineTo(c(1.55),0),Q.lineTo(c(1.55),.84),Q.closePath();const he=new Je(new wi(Q,{depth:l(.1),bevelEnabled:!1}),P);he.rotation.y=Math.PI/2,he.position.set(l(1.48),3.48,c(w)),E.add(he),he.name="Tímpano metálico de cubierta";for(let Ie=0;Ie<15;Ie++){const Ge=-1.45+Ie*.2,We=(1.55-Ge)*.27;H("Nervadura de tímpano",.035,We,.038,1.59,3.48+We/2,w+Ge,ie)}const Se=H("Remate azul de cubierta",.14,.13,3.25,1.57,4.02,w,N);Se.rotation.x=.27}H("Mostrador de atención",.72,1,3.8,-1.38,.5,-2.35,T,!0),H("Encimera del mostrador",.86,.12,3.95,-1.38,1.06,-2.35,U),H("Mueble del fondo",.27,1.92,2.8,-2.2,1.09,-2.5,U);for(const w of[-3.65,-2.55,-1.45])H("Panel del menú interior",.055,.56,.95,-1.98,2.22,w,P);_e("Avisos del pasadizo",.25,0,4.85,{kind:"info",title:"Información del pasadizo",body:"Avisos de cafetería y seguridad. Consulta los canales oficiales.",range:1.05,priority:-2}),_e("Atención cafetería",-.5,0,-1.35,{kind:"vending",machine:"cafe",title:"Menú de cafetería",range:1.3,priority:-3});for(const w of[-3.65,-2.55,-1.45]){const j=A(E,`CAFETERÍA
MENÚ VIRTUAL`,c(.84),.42,l(-1.95),2.22,c(w),"#26384a",Math.PI/2);j.name="Menú sobre mostrador"}for(const[w,j,Q]of[[1.55,"drink","#245b9f"],[.78,"snack","#56626a"]]){H("Expendedora "+j,.56,1.75,.66,-1.95,.875,w,Oe(Q,.82),!0),H("Vidrio expendedora "+j,.035,.94,.52,-1.64,1.15,w,D);for(let he=0;he<3;he++)for(let Se=0;Se<3;Se++)H("Producto en vitrina",.075,.15,.1,-1.68,.82+he*.28,w-.17+Se*.17,[ae,V,N][(he+Se)%3]);H("Bandeja de entrega",.045,.2,.43,-1.63,.31,w,ie),_e("Comprar en expendedora "+j,-1.3,0,w,{kind:"vending",machine:j,title:j==="drink"?"Expendedora de bebidas":"Expendedora de snacks",range:1.1,priority:-2})}new Qt(.51,.51,.1,16),new Qt(.045,.045,.75,10),se(.25,-3.65),se(.25,-.38);const M=Oe("#804e43",.94);M.userData.senatiSurface="concrete",H("Pavimento rojizo de descanso",1.3,.035,3.3,4.05,.018,-6.45,M),H("Pavimento rojizo de descanso · segundo tramo",2.1,.035,3.4,4.45,.018,-9.52,M),L("Murete frontal de terraza · piedra",4.95,-6.45,.55,3.3),L("Giro angular de banca",5.35,-8.1,1.35,.55),L("Banca continua derecha",5.75,-9.52,.55,2.84),L("Retorno lateral del murete",3.48,-10.95,4.54,.55);for(const w of[-5.25,-6.3,-7.35])_e("Banca arquitectónica R17",4.95,0,w,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});for(const w of[-8.85,-9.85])_e("Banca arquitectónica R17",5.75,0,w,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});_e("Banca arquitectónica R17",3.15,0,-10.95,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:Math.PI,range:1.2}),H("Base azul bajo baranda del ventanal",.37,.26,3.5,3.48,.13,-2.25,N,!0);for(const w of[-.58,-1.7,-2.8,-3.9])H("Poste acero inoxidable",.045,.69,.045,3.48,.605,w,K);H("Pasamanos de acero inoxidable",.07,.06,3.5,3.48,.97,-2.25,K);for(const w of[.18,2.68])for(const j of[-6.6,-9.2])se(w,j,!0);for(const[w,j,Q]of[[1.43,-7.9,3.2],[-.55,-8,2.2]]){H("Mástil de sombrilla",.055,2.35,.055,w,1.175,j,ie);const he=[-Q/2,0,-Q/2,Q/2,0,-Q/2,Q/2,0,Q/2,-Q/2,0,Q/2,0,.4,0],Se=new Nt;Se.setAttribute("position",new Rt(he,3)),Se.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]),Se.computeVertexNormals();const Ie=new Je(Se,new jt({color:"#e7e2d1",roughness:.96,side:kt}));Ie.name="Sombrilla cuadrangular crema",Ie.position.set(l(w),2.35,c(j)),Ie.castShadow=!0,E.add(Ie);for(const Ge of[-1,1])for(const We of[-1,1])y(E,[l(w),2.48,c(j)],[l(w+Ge*Q/2),2.35,c(j+We*Q/2)],.018,ie);Ne("Remate superior de sombrilla",new Gn(.05,8,6),V,w,2.8,j)}H("Jardinera rectangular integrada",.8,.025,1.1,6.1,.016,-5.05,Oe("#77664d",.96));const Z=new fn(g,v.leaf,22),B=new Zt;for(let w=0;w<22;w++)B.position.set(l(6.1+(w%4-1.5)*.16),.11+w%3*.04,c(-5.5+Math.floor(w/4)*.18)),B.scale.set(.12,.13,.12),B.updateMatrix(),Z.setMatrixAt(w,B.matrix);Z.instanceMatrix.needsUpdate=!0,E.add(Z);for(const[w,j,Q]of[[3.1,4.15,.66],[5.1,3.8,.62]])H("Marco de registro técnico",Q,.016,.58,w,.009,j,ie),H("Tapa de registro técnico",Q-.06,.018,.52,w,.017,j,P);H("Jardinera pequeña de la terraza",.65,.32,.93,3.62,.16,-5.25,m,!0);for(let w=0;w<6;w++){const j=new Je(g,v.leaf);j.name="Vegetación de jardinera cafetería",j.position.set(l(3.62+(w%2-.5)*.24),.45+w%3*.035,c(-5.58+w*.13)),j.scale.set(.16,.22,.13),E.add(j)}for(const w of[-4.82,-4.29])H("Papelera azul frente a cafetería",.37,.66,.38,3.03,.33,w,N,!0)}{let m=function(ct,tt,Dt,ue,Ke,rt,$e,ot,qe=!1){const gt=S(E,l(tt),Dt,c(ue),l(Ke),rt,c($e),ot,qe);return gt.name=ct,gt},ke=function(ct,tt,Dt,ue,Ke,rt,$e,ot="center"){const qe=document.createElement("canvas");qe.width=2048,qe.height=Math.round(2048*ue/Dt);const gt=qe.getContext("2d");gt.clearRect(0,0,qe.width,qe.height),gt.font="900 "+Math.round(qe.height*$e)+"px Arial",gt.textAlign=ot,gt.textBaseline="middle";const Ze=ot==="left"?42:qe.width/2,ye=qe.height/tt.length;for(const[se,M]of tt.entries()){const L=ye*(se+.5);gt.fillStyle="#142741",gt.fillText(M,Ze+13,L+17,qe.width-85),gt.fillStyle="#a7a393",gt.fillText(M,Ze+6,L+8,qe.width-85),gt.fillStyle="#eee8d6",gt.fillText(M,Ze,L,qe.width-85)}const _e=new mn(qe);_e.colorSpace=Xt;const Ne=new Je(new rn(c(Dt),ue),new pn({map:_e,transparent:!0,alphaTest:.08,depthWrite:!1}));Ne.name=ct,Ne.rotation.y=Math.PI/2,Ne.position.set(l(.43),rt,c(Ke)),E.add(Ne)};const E=b("Escuela de Administración Industrial",l(-47.2),0,c(15.8));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="ADMIN-R14";const N=Oe("#00469b",.88),W=Oe("#103478",.84);Oe("#8d8273",.94);const P=Oe("#9fa7a9",.38,.65),O=Oe("#e7e2cf",.54,.12),ie=Oe("#b31d29",.52,.15),K=Oe("#20242a",.67),ae=Oe("#557d9b",.61,.15);F("Administración · vereda local",-50,15.8,8.8,12.2,0,"road");const _=[[-5.5,0],[5.5,0],[4.28,5.4],[4.15,6.18],[-4.62,6.18],[-4.72,5.78],[-5.36,5.42]],T=new hi;_.forEach(([ct,tt],Dt)=>Dt?T.lineTo(c(ct),tt):T.moveTo(c(ct),tt)),T.closePath();const D=new wi(T,{depth:l(.42),bevelEnabled:!1}),V=new Je(D,N);V.name="Muro azul principal trapezoidal",V.rotation.y=Math.PI/2,V.castShadow=V.receiveShadow=!0,E.add(V),d.push({x0:l(-47.2),x1:l(-46.78),z0:c(10.3),z1:c(21.3)}),m("Zócalo azul inferior",.44,.12,10.85,.2,.06,0,W);const U=new hi;for(let ct=0;ct<6;ct++){const tt=ct*Math.PI/3,Dt=c(.57*Math.cos(tt)),ue=.57*Math.sin(tt);ct?U.lineTo(Dt,ue):U.moveTo(Dt,ue)}U.closePath();const X=new Je(new wi(U,{depth:.075,bevelEnabled:!1}),O);X.name="Isotipo SENATI en relieve",X.rotation.y=Math.PI/2,X.position.set(l(.425),4.96,c(3.04)),X.castShadow=!0,E.add(X);const H=document.createElement("canvas");H.width=H.height=256;const te=H.getContext("2d");te.clearRect(0,0,256,256),te.strokeStyle="#123478",te.lineWidth=22,te.lineCap="square",te.lineJoin="miter",te.beginPath();for(const[ct,[tt,Dt]]of[[190,76],[87,76],[65,117],[181,137],[159,180],[66,180]].entries())ct?te.lineTo(tt,Dt):te.moveTo(tt,Dt);te.stroke();const ge=new mn(H);ge.colorSpace=Xt;const Te=new Je(new rn(c(1.1),1.1),new pn({map:ge,transparent:!0,alphaTest:.08,depthWrite:!1}));Te.name="Marca azul del isotipo",Te.rotation.y=Math.PI/2,Te.position.set(l(.425)+.079,4.96,c(3.04)),E.add(Te),ke("Texto SENATI",["SENATI"],3.1,.67,3.04,3.92,.81),ke("Texto Escuela de Administración Industrial",["Escuela de","Administración","Industrial"],5.55,2,-1.3,4.68,.29,"left"),m("Hueco oscuro bajo toldo",.045,.56,2.52,.435,2.15,1.9,K);for(const ct of[.95,1.9,2.85])m("Marco de ventana bajo toldo",.065,.59,.055,.46,2.15,ct,W);const nt=m("Toldo azul inclinado",.75,.14,2.73,.82,2.48,1.9,ae);nt.rotation.z=-.17;for(const ct of[.65,1.9,3.15])y(E,[l(.45),1.77,c(ct)],[l(1.16),2.42,c(ct)],.055,W);m("Gabinete rojo de extintor",.25,.87,.5,.55,1.15,-3.72,ie),m("Hueco negro del gabinete",.025,.67,.35,.687,1.15,-3.72,K);const Ct=new Je(new Qt(.09,.09,.47,12),ie);Ct.name="Extintor de la escuela",Ct.position.set(l(.7),1.12,c(-3.72)),E.add(Ct),m("Etiqueta del extintor",.03,.16,.14,.79,1.19,-3.72,O),m("Visor transparente del gabinete",.018,.68,.36,.81,1.15,-3.72,new Xn({color:"#c9d7df",roughness:.27,transparent:!0,opacity:.18,depthWrite:!1}));for(const ct of[-3.72,-4.15])m("Placa de seguridad",.03,.3,.22,.45,2.13,ct,O);m("Placa eléctrica lateral",.035,.37,.34,.45,2.34,4.32,P),m("Murete azul hacia cafetería",.43,.79,1.62,.2,.395,-6.28,N,!0),m("Remate del murete",.47,.06,1.66,.2,.82,-6.28,W);for(const ct of[.95,2.25,3.5])y(E,[l(ct),0,c(5.82)],[l(ct),.94,c(5.82)],.036,P);y(E,[l(.95),.94,c(5.82)],[l(3.5),.94,c(5.82)],.044,P);for(const ct of[2.3,-1.9])y(E,[l(-.12),6.16,c(ct)],[l(-.12),6.96,c(ct)],.035,P),m("Foco sobre fachada",.27,.18,.36,.02,6.98,ct,K),m("Difusor de foco",.025,.12,.27,.17,6.97,ct,O)}{let V=function(ye,_e,Ne,se,M,L,Z,B,w=!1){const[j,Q]=D(M,Z),he=S(E,l(_e),Ne,c(se),j,L,Q,B,w);return he.name=ye,he},U=function(ye,_e,Ne=.035,se=ae){const[M,L]=D(ye[0],ye[2]),[Z,B]=D(_e[0],_e[2]);return y(E,[M,ye[1],L],[Z,_e[1],B],Ne,se)},X=function(ye,_e,Ne,se,M,L,Z,B="#245583",w=Math.PI){const[j,Q]=D(M,Z),he=A(E,_e,c(Ne),se,j,L,Q,B,w);return he.name=ye,he},H=function(ye,_e,Ne,se,M,L){V(ye+" marco",M,L+.09,.065,_e,se,Ne,P),V(ye+" vidrio",M-.08,L,.025,_e,se,Ne-.048,T);for(let Z=-M/2+.2;Z<M/2;Z+=.43)V("Montante ventana alta",.034,L,.035,_e+Z,se,Ne-.068,P)},Ke=function(ye,_e,Ne){for(let se=0;se<9;se++){const M=Ne+(se+1)*nt;V(ye+" · peldaño "+(se+1),Te,M,ke,ge,M/2,_e+(se+.5)*ke,ie),V("Nariz de peldaño",Te,.026,.045,ge,M+.009,_e+se*ke+.025,K)}f.push({stairs:!0,x:l(ge),z:c(_e+9*ke/2),rot:Math.PI,w:l(Te),run:c(9*ke),low:Ne,high:Ne+9*nt})},rt=function(ye,_e,Ne,se){V(ye,Te,se,Ne-_e,ge,se/2,(_e+Ne)/2,W),f.push({x0:l(ge-Te/2),x1:l(ge+Te/2),z0:c(_e),z1:c(Ne),y:se})};const E=b("Patio interior junto a cafetería",l(-51.35),0,c(15.4));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="PATIO-R15";const N=Oe("#888078",.96),W=Oe("#b8b4aa",.93),P=Oe("#343a3c",.84),O=Oe("#00469b",.88),ie=Oe("#e6ac25",.81),K=Oe("#783d33",.81),ae=Oe("#aab2b6",.36,.65),m=Oe("#e5e1d5",.84);Oe("#776752",.98);const _=Oe("#4b773e",.94);N.userData.senatiSurface="concrete",W.userData.senatiSurface="concrete";const T=new Xn({color:"#607b83",roughness:.26,metalness:0,transparent:!0,opacity:.65,depthWrite:!1}),D=(ye,_e)=>[l(ye+51.35),c(_e-15.4)];F("Patio R15 · pavimento de concreto",-51.6,15.35,8,11.6,0,"road"),F("Acceso al patio R15",-51.35,9.65,5.9,2.2,0,"road"),V("Muro alto derecho de concreto",.25,5.8,10.9,-55.43,2.9,15.6,N,!0),V("Revestimiento interior del muro azul",.08,5.55,10.3,-47.29,2.775,15.75,N),V("Muro posterior izquierdo",3.48,5.68,.25,-49.08,2.84,21.08,N,!0),V("Muro posterior derecho",2.84,5.68,.25,-54,2.84,21.08,N,!0),V("Dintel posterior",1.76,3.16,.25,-51.72,4.1,21.08,N),F("Umbral posterior del patio",-51.72,21.61,1.7,1.24,0,"tile"),V("Fondo del acceso inferior",1.76,2.62,.16,-51.72,1.31,22.18,P,!0);for(const ye of[-52.56,-50.88])V("Lateral del vano posterior",.13,2.55,1.12,ye,1.275,21.65,O,!0);V("Marco superior acceso azul",1.82,.11,.18,-51.72,2.5,20.9,O),V("Losa superior y voladizo posterior",8.14,.24,2.55,-51.38,5.66,19.97,W),V("Canto superior de concreto",8.17,.47,.22,-51.38,5.82,18.7,N),V("Columna central blanca",.29,5.54,.29,-50.15,2.77,18.8,m,!0),V("Columna lateral del pórtico",.28,5.54,.28,-54.8,2.77,18.8,N,!0);for(const ye of[-53.9,-51.5,-49.15])V("Luminaria bajo losa",.35,.025,.2,ye,5.525,19.45,m);H("Ventanal horizontal superior",-51.35,20.91,5.03,7.55,.47),H("Ventanal inferior izquierdo",-49.1,20.91,2.2,3.15,.33),H("Ventanal inferior derecho",-54.05,20.91,2.2,2.65,.33),V("Vierteaguas rojizo superior",7.7,.075,.12,-51.36,4.73,20.79,K);const te=re(-48.62,10.65,.6,!1,!0,6.15);te.name="Árbol central del patio R15";for(let ye=0;ye<7;ye++){const _e=new Je(g,_);_e.name="Follaje bajo del árbol",_e.scale.set(.52,.38,.52),_e.position.set(l(-48.62)+Math.cos(ye*2.4)*.62,3.95+ye%3*.28,c(10.65)+Math.sin(ye*2.4)*.52),_e.castShadow=!0,a.add(_e)}const ge=-54.22,Te=1.55,ke=.29,nt=.17,Ct=11.15,ct=Ct+9*ke,tt=ct+1.12,Dt=tt+9*ke,ue=18*nt;Ke("Tramo inferior",Ct,0),rt("Descanso intermedio",ct,tt,9*nt),Ke("Tramo superior",tt,9*nt),rt("Descanso superior",Dt,19.35,ue);const $e=ge+Te/2+.11,ot=.82,qe=[[Ct,0],[ct,9*nt],[tt,9*nt],[Dt,ue],[19.35,ue]];for(let ye=0;ye<qe.length-1;ye++){const[_e,Ne]=qe[ye],[se,M]=qe[ye+1],L=new Je(Us(l(.2),c(se-_e),M+ot,Ne+ot,0,0),O);L.name="Parapeto azul escalonado";const[Z,B]=D($e,(_e+se)/2);L.position.set(Z,0,B),L.castShadow=L.receiveShadow=!0,E.add(L),U([$e,Ne+ot,_e],[$e,M+ot,se],.063,K),d.push({x0:l($e-.1),x1:l($e+.1),z0:c(_e),z1:c(se)})}const gt=-55.14;for(let ye=0;ye<qe.length-1;ye++){const[_e,Ne]=qe[ye],[se,M]=qe[ye+1];U([gt,Ne+1,_e],[gt,M+1,se],.035),U([gt,Ne+.78,_e],[gt,Ne+1,_e],.027)}V("Protección final del descanso superior",Te,.96,.12,ge,ue+.48,19.38,O,!0),V("Remate de la protección superior",Te,.075,.17,ge,ue+1,19.38,K),V("Puerta superior cerrada",1.03,2.15,.12,-54.2,4.15,20.85,P),V("Marco superior azul",1.15,.1,.14,-54.2,5.25,20.82,O),V("Banco murete izquierdo",.57,.46,5.15,-47.87,.23,17,N,!0),V("Coronación rojiza del banco",.63,.085,5.18,-47.87,.505,17,K),V("Banco de fondo",2.75,.46,.6,-49.16,.23,20.44,N,!0),V("Asiento de fondo",2.79,.085,.64,-49.16,.505,20.44,K),V("Marco de comunicados",1.64,1.02,.08,-49.4,1.52,20.75,m),X("Cartelera COMUNICADOS",`COMUNICADOS
HORARIOS · AVISOS`,1.48,.88,-49.4,1.52,20.69,"#31577d");for(let ye=0;ye<6;ye++)V("Hoja de comunicado",.17,.18,.012,-49.98+ye*.21,1.31,20.676,m);V("Tablero azul bajo escalera",.075,1.18,1.63,-53.22,1.5,15.12,O);for(let ye=0;ye<8;ye++)V("Aviso en tablero azul",.02,.31,.24,-53.17,1.28+Math.floor(ye/4)*.44,14.53+ye%4*.37,m);const Ze=["#2459af","#deded7","#9fa4a5","#785343","#353a3d"];for(let ye=0;ye<5;ye++){const _e=12.9+ye*.46,Ne=Oe(Ze[ye],.72);V("Contenedor reciclaje "+(ye+1),.43,.73,.4,-52.77,.365,_e,Ne,!0),V("Tapa contenedor",.46,.12,.43,-52.77,.79,_e,Ne),V("Etiqueta reciclaje",.016,.21,.23,-52.54,.45,_e,m)}X("Señal de salida del patio","SALIDA",.65,.34,-54.85,3.7,20.69,"#2c8054");for(const ye of[12.1,18.1])V("Canaleta de pavimento",4.1,.008,.038,-50.6,.012,ye,P)}{let D=function(se,M,L,Z,B,w,j,Q,he=!1){const Se=S(E,l(M),L,c(Z),l(B),w,c(j),Q,he);return Se.name=se,Se},V=function(se,M,L,Z){const B=new Tt;return B.name=se,B.position.set(l(M),0,c(L)),B.userData.campusAction=Z,E.add(B),B},nt=function(se,M,L,Z,B,w=!1){const j=new fn(Te,B,M);j.name=w?"Flores anaranjadas":"Follaje irregular instanciado";for(let Q=0;Q<M;Q++){const he=Q*2.399963,Se=Z*Math.sqrt((Q+.5)/M);ge.position.set(L[0]+Math.cos(he)*Se,L[1]+Math.sin(Q*3.1)*Z*.42,L[2]+Math.sin(he)*Se);const Ie=(w?.09:.31)*(1+Q%5*.12);ge.scale.set(Ie*1.4,Ie,Ie*1.15),ge.rotation.set(Q*.13,he,Q*.07),ge.updateMatrix(),j.setMatrixAt(Q,ge.matrix)}return j.instanceMatrix.needsUpdate=!0,j.castShadow=!w,j.receiveShadow=!0,j.computeBoundingSphere(),se.add(j),j},Ct=function(se,M,L){const Z=new Tt;Z.name="Palmera de hojas tridimensionales",Z.position.set(l(se),.53,c(M)),E.add(Z);const B=new Je(new Qt(.16,.25,L,10,10),T);B.position.y=L/2,B.castShadow=!0,Z.add(B);const w=new fn(new Nr(.19,.025,4,10),T,Math.floor(L/.32));for(let Q=0;Q<w.count;Q++)ge.position.set(0,.25+Q*.32,0),ge.rotation.set(Math.PI/2,0,0),ge.scale.setScalar(1.12-Q/w.count*.27),ge.updateMatrix(),w.setMatrixAt(Q,ge.matrix);w.instanceMatrix.needsUpdate=!0,Z.add(w);const j=new Tt;j.position.y=L,Z.add(j),te.push(j);for(let Q=0;Q<12;Q++){const he=Q*Math.PI/6,Se=1.55+Q%3*.24,Ie=[],Ge=[];for(let ut=0;ut<=8;ut++){const _t=ut/8,wt=Se*_t,bt=.65*Math.sin(Math.PI*_t)-.75*_t*_t,ht=.27*Math.sin(Math.PI*_t)+.018;for(const yt of[-1,0,1])Ie.push(Math.cos(he)*wt+Math.sin(he)*yt*ht,bt+(yt===0?.065:0),Math.sin(he)*wt-Math.cos(he)*yt*ht);if(ut<8){const yt=ut*3;Ge.push(yt,yt+3,yt+1,yt+1,yt+3,yt+4,yt+1,yt+4,yt+2,yt+2,yt+4,yt+5)}}const We=new Nt;We.setAttribute("position",new Rt(Ie,3)),We.setIndex(Ge),We.computeVertexNormals();const et=new Je(We,new jt({color:Q%3===0?"#657942":"#3f6b35",roughness:.94,side:kt}));et.castShadow=!0,j.add(et)}},ye=function(se,M,L,Z){const B=new Tt;B.name=se,B.position.set(l(M),0,c(L)),B.rotation.y=Z,E.add(B),S(B,.39,.52,.24,0,1.12,0,qe);const w=new Je(new Gn(.17,12,8),ot);w.position.y=1.52,B.add(w);const j=new Je(new Gn(.172,12,8,0,Math.PI*2,0,Math.PI*.52),Ze);j.position.y=1.55,B.add(j);const Q=[];for(const he of[-1,1]){const Se=new Tt;Se.position.set(he*.25,1.34,0),B.add(Se),S(Se,.12,.43,.13,0,-.21,0,ot);const Ie=new Tt;Ie.position.set(he*.105,.86,0),B.add(Ie),S(Ie,.17,.72,.19,0,-.36,0,gt),S(Ie,.18,.11,.25,0,-.75,.03,ie),Q.push(Se,Ie)}return B.traverse(he=>{he.isGroup&&(he.userData.photoReference="CAFETERIA-R13")}),{g:B,limbs:Q}};const E=b("Plaza cafetería · reconstrucción R16");E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="PLAZA-R16";const N=Oe("#00469b",.89),W=Oe("#898276",.97),P=Oe("#783e35",.83),O=Oe("#777f83",.83,.35),ie=Oe("#252a2e",.68,.35),K=Oe("#b52630",.64,.25),ae=Oe("#d2aa4d",.88),m=Oe("#71654d",.96),_=Oe("#496b37",.94),T=Oe("#71604d",.98);W.userData.senatiSurface="concrete",N.userData.senatiSurface="concrete",O.userData.senatiSurface="metal",T.userData.senatiSurface="bark",D("Remate de cubierta del pasaje",1.05,.18,2.24,-55.1,2.81,7.55,O);const U=new hi;U.moveTo(c(0),0),U.lineTo(c(2.1),0),U.lineTo(c(2.1),.7),U.lineTo(0,2.42),U.closePath();const X=new Je(new wi(U,{depth:l(.12),bevelEnabled:!1}),N);X.name="Zócalo azul diagonal junto a cafetería",X.rotation.y=Math.PI/2,X.position.set(l(-54.36),0,c(11.12)),E.add(X),D("Jardinera azul frontal",.88,.58,1.52,-48.62,.29,10.65,N,!0),D("Tierra jardinera azul",.68,.035,1.32,-48.62,.6,10.65,m);const H=a.getObjectByName("Árbol central del patio R15"),te=[],ge=new Zt,Te=new Gs(1,1),ke=Oe("#bc683f",.88);if(H){const se=new Tt;se.name="Copa natural R16",H.add(se),nt(se,62,[0,5.55,0],1.65,_),nt(se,26,[0,6.15,.12],1.55,ke,!0),te.push(se),H.traverse(M=>{M.isMesh&&M.material===v.trunk&&(M.material=T)})}D("Jardinera de palmeras",3.3,.48,4,-49.15,.24,-10.72,W,!0),D("Tierra de jardinera de palmeras",3.07,.055,3.75,-49.15,.505,-10.72,m),D("Borde de jardinera de palmeras",.14,.09,4,-47.45,.52,-10.72,P),Ct(-49.9,-11.6,7.8),Ct(-48.7,-9.55,6.65),nt(E,42,[l(-48.55),2.1,c(-10.8)],.89,_),D("Edificio azul posterior terraza",1.35,4.55,6,-55.965,2.275,-6.55,N,!0),D("Zócalo beige edificio posterior",.36,1.15,6,-55.42,.575,-6.55,W),D("Remate superior edificio posterior",.65,.2,6.15,-55.36,4.59,-6.55,N);for(const se of[-8.45,-6.85,-5.25])D("Marco negro ventana posterior",.09,.9,.88,-55.24,3.25,se,ie),D("Cristal ventana posterior",.035,.76,.72,-55.18,3.25,se,v.glass),D("Montante ventana posterior",.06,.78,.04,-55.15,3.25,se,ie);for(let se=0;se<14;se++){const M=-9.4+se*.43;y(E,[l(-55.37),4.69,c(M)],[l(-55.37),5.05,c(M+.21)],.014,O),y(E,[l(-55.37),5.05,c(M+.21)],[l(-55.37),4.69,c(M+.43)],.014,O)}const ct=new Tt;ct.name="Árbol denso extremo derecho R17",ct.position.set(l(-49.55),.53,c(-12.1)),ct.userData.photoReference="CAFETERIA-R13",E.add(ct),y(ct,[0,0,0],[.14,4.5,.08],.17,T);for(let se=0;se<7;se++){const M=se*2.4,L=Math.cos(M),Z=Math.sin(M);y(ct,[.1,2+se*.27,0],[L*1.1,4.4+se*.2,Z*.85],.065,T),nt(ct,23,[L*.85,4.5+se*.2,Z*.7],.75,_)}const tt=new Tt;tt.name="Árbol posterior de ramas finas",tt.position.set(l(-54.4),0,c(-8.7)),tt.userData.photoReference="CAFETERIA-R13",E.add(tt),y(tt,[0,0,0],[.18,3.75,0],.1,T);for(let se=0;se<11;se++){const M=se*2.399963,L=Math.cos(M),Z=Math.sin(M),B=2.15+se*.12;y(tt,[.1,B,0],[L*.95,B+1.2,Z*.82],.035,T);for(let w=0;w<3;w++)y(tt,[L*.67,B+.82,Z*.57],[L*(1.1+w*.12)+Z*.24,B+1.25+w*.15,Z*(1+w*.08)-L*.24],.015,T)}F("Plataforma industrial junto a cafetería",-53.48,-14.65,4.8,11,0,"road"),D("Cerramiento posterior industrial",.2,3.4,10.6,-55.15,1.7,-14.75,W,!0);const Dt=D("Cubierta industrial inclinada",3.25,.15,10.7,-53.57,4.04,-14.75,O);Dt.rotation.z=.09;for(const se of[-19.8,-16.45,-13.1,-9.75])D("Columna metálica industrial",.17,3.8,.17,-52.05,1.9,se,ie,!0),D("Viga transversal industrial",3.14,.16,.17,-53.5,3.76,se,ie);D("Viga longitudinal industrial",.18,.27,10.55,-52.05,3.74,-14.75,ie);const ue=new fn(x,O,18);ue.name="Nervaduras de cerramiento metálico";for(let se=0;se<18;se++)ge.position.set(l(-49)+2.78,1.4,c(-15)-1.25+se*.147),ge.scale.set(.065,2.57,.035),ge.rotation.set(0,0,0),ge.updateMatrix(),ue.setMatrixAt(se,ge.matrix);ue.instanceMatrix.needsUpdate=!0,ue.receiveShadow=!0,E.add(ue);const Ke=A(E,`SEGURIDAD INDUSTRIAL
USAR EPP
ACCESO AUTORIZADO`,.94,.72,l(-49)+2.83,2.32,c(-15),"#345c80",Math.PI/2);Ke.name="Cartel de seguridad industrial",V("Información de seguridad industrial",-45.65,-15,{kind:"info",title:"Seguridad industrial",body:"En los talleres, utiliza el equipo de protección indicado y sigue las instrucciones del responsable. Simulación educativa.",range:1.4,priority:-2}),D("Banca de descanso industrial",.55,.45,2.5,-45.7,.225,-17.2,W,!0),D("Asiento banca industrial",.58,.08,2.53,-45.7,.49,-17.2,P);for(const se of[-17.95,-17.2,-16.45])V("Asiento descanso industrial",-45.7,se,{kind:"bench",title:"Sentarse · banca exterior",seatTop:.53,yaw:-Math.PI/2,range:1.35});F("Vereda elevada cafetería R16",-44.9,-.5,1,8.7,.13,"road");for(const[se,M]of[[-3.65,2.2],[2.7,2.25]])D("Bordillo amarillo de vereda",.12,.13,M,-44.38,.065,se,ae);const rt=new Tt;rt.name="Hidrante rojo cafetería",rt.position.set(l(-44.75),0,c(4.1)),E.add(rt);for(const[se,M,L,Z]of[[.23,.25,.12,.06],[.12,.14,.95,.59],[.18,.15,.16,1.12]]){const B=new Je(new Qt(se,M,L,16),K);B.position.y=Z,B.castShadow=!0,rt.add(B)}for(const se of[-1,1]){const M=new Je(new Qt(.1,.1,.18,12),K);M.rotation.z=Math.PI/2,M.position.set(se*.19,.82,0),rt.add(M)}d.push({x0:l(-44.75)-.24,x1:l(-44.75)+.24,z0:c(4.1)-.24,z1:c(4.1)+.24}),V("Hidrante · información",-44.2,4.1,{kind:"info",title:"Hidrante contra incendios",body:"Equipo de emergencia. No manipular sin autorización y capacitación.",range:1.25});for(const se of a.children.filter(M=>M.name==="Zona de seguridad circular")){const M=se.children.find(B=>{var w;return((w=B.geometry)==null?void 0:w.type)==="CircleGeometry"}),L=se.children.find(B=>{var w;return((w=B.geometry)==null?void 0:w.type)==="RingGeometry"});M&&(M.material=Oe("#679b89",.94)),L&&(L.material=ae);const Z=se.children.find(B=>{var w;return((w=B.geometry)==null?void 0:w.type)==="PlaneGeometry"});if(Z){se.remove(Z),Z.geometry.dispose(),(Be=Z.material.map)==null||Be.dispose(),Z.material.dispose();const B=document.createElement("canvas");B.width=1024,B.height=512;const w=B.getContext("2d");w.clearRect(0,0,1024,512),w.fillStyle="#f0f0e8",w.textAlign="center",w.textBaseline="middle",w.font="bold 156px Arial",w.fillText("ZONA",512,156,940),w.fillText("SEGURA",512,345,940);const j=new mn(B);j.colorSpace=Xt;const Q=new Je(new rn(5.45,2.72),new pn({map:j,transparent:!0,alphaTest:.1,depthWrite:!1}));Q.name="Pintura ZONA SEGURA",Q.position.y=.012,Q.rotation.x=-Math.PI/2,Q.rotateZ(Math.PI/2),se.add(Q)}}for(let se=0;se<5;se++)V("Reciclaje "+se,-52.25,12.9+se*.46,{kind:"recycle",title:"Separar residuos",range:1,priority:-2});V("Panel de comunicados",-49.4,19.45,{kind:"info",title:"Comunicados de Administración Industrial",body:"Consulta los avisos y horarios en los canales oficiales de tu escuela. Panel de simulación.",range:1.35,priority:-2});for(const se of[15.5,17,18.5])V("Banco patio",-47.87,se,{kind:"bench",title:"Sentarse · banco del patio",seatTop:.55,yaw:Math.PI/2,range:1.4});const $e=b("Relieve lejano de Lima R16",l(-187),-1.3,0);$e.userData.visualOnly=!0;for(let se=0;se<2;se++){const M=[],L=[];for(let j=0;j<=90;j++){const Q=-160+j*320/90,he=12+5*Math.sin(j*.17+se)+2.5*Math.cos(j*.34)+1.4*Math.sin(j*.69);if(M.push(-se*26,0,c(Q),-se*26-l(6+5*Math.sin(j*.45)),Math.max(4,he+se*6),c(Q)),j<90){const Se=j*2;L.push(Se,Se+1,Se+2,Se+1,Se+3,Se+2)}}const B=new Nt;B.setAttribute("position",new Rt(M,3)),B.setIndex(L),B.computeVertexNormals();const w=new Je(B,new jt({color:se?"#a6a8ae":"#92969e",roughness:1,side:kt}));$e.add(w)}const ot=Oe("#ba8e6b",.85),qe=Oe("#145395",.87),gt=Oe("#26323d",.89),Ze=Oe("#3a3029",.94),_e=ye("NPC atención de cafetería",-54.02,.3,Math.PI/2),Ne=ye("NPC estudiante del patio",-45.3,.1,0);a.userData.tickCafeR16=(se,M)=>{var w,j,Q;(Q=(w=a.getObjectByName("Cafetería y caseta técnica"))==null?void 0:(j=w.userData).updateDoors)==null||Q.call(j,se,M);const L=se*.001;for(let he=0;he<te.length;he++)te[he].rotation.z=.022*Math.sin(L*1.15+he),te[he].rotation.x=.013*Math.cos(L*.92+he);_e.limbs[0].rotation.x=-.2-.18*Math.sin(L*2);const Z=L*.42;Ne.g.position.z=c(.4+1.65*Math.sin(Z)),Ne.g.rotation.y=Math.cos(Z)>0?0:Math.PI;const B=.45*Math.sin(L*7);Ne.limbs[0].rotation.x=B,Ne.limbs[1].rotation.x=-B,Ne.limbs[2].rotation.x=-B,Ne.limbs[3].rotation.x=B}}const Ae=b("Caseta con puertas grises y avisos",l(-28.7),0,c(16.2));S(Ae,4.3,2.8,3.1,0,1.4,0,v.white),S(Ae,4.5,.16,3.3,0,2.9,0,v.white);for(const E of[-.8,.8])S(Ae,.04,2.25,1.3,-2.17,1.16,E,v.stone),A(Ae,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,E,"#9b7625",-Math.PI/2);const st=b("ETI y patio de circulación R19");st.userData.photoReference="CAFETERIA-R13",st.userData.visualRevision="ETI-R19",st.userData.accessRevision="ETI-ACCESS-R19.3";{let D=function(xe,Qe,ft,Mt,dt,Pt,At,Gt,Ot=!1){const Vt=S(st,l(Qe),ft,c(Mt),l(dt),Pt,c(At),Gt,Ot);return Vt.name=xe,Vt},V=function(xe,Qe,ft,Mt){const dt=new Tt;return dt.name=xe,dt.position.set(l(Qe),0,c(ft)),dt.userData.campusAction={kind:"info",title:xe,body:Mt,range:1.45,priority:-2},st.add(dt),dt},U=function(xe,Qe,ft,Mt=st){const dt=new fn(x,ft,Qe.length);dt.name=xe;for(let Pt=0;Pt<Qe.length;Pt++){const[At,Gt,Ot,Vt,$t,Kt]=Qe[Pt];T.position.set(l(At),Gt,c(Ot)),T.scale.set(l(Vt),$t,c(Kt)),T.rotation.set(0,0,0),T.updateMatrix(),dt.setMatrixAt(Pt,T.matrix)}return dt.instanceMatrix.needsUpdate=!0,dt.computeBoundingSphere(),dt.castShadow=dt.receiveShadow=!0,Mt.add(dt),dt},H=function(xe,Qe){const ft=new Tt;ft.name=Qe,ft.userData.photoReference="CAFETERIA-R13",X.add(ft),S(ft,l(5.5),2.65,c(2.7),0,xe+1.325,0,E,xe===0);for(const Mt of[-1.37,1.37]){const dt=[];for(let Pt=0;Pt<28;Pt++)dt.push([-2.61+Pt*.193,xe+1.33,Mt,.055,2.39,.085]);U("Corrugado longitudinal de acero",dt,E,ft)}for(const Mt of[-2.77,2.77])for(const dt of[-1.31,1.31])S(ft,l(.12),2.69,c(.13),l(Mt),xe+1.325,c(dt),N);for(const Mt of[-1.37,1.37])for(const dt of[.09,2.55])S(ft,l(5.6),.15,c(.12),0,xe+dt,c(Mt),N);for(const Mt of[-.67,.67]){S(ft,l(.06),2.35,c(1.23),l(2.78),xe+1.33,c(Mt),E);for(const dt of[.28,2.35])S(ft,l(.1),.16,c(.21),l(2.83),xe+dt,c(Mt),N);for(const dt of[-.36,.36])S(ft,l(.09),2.09,c(.045),l(2.85),xe+1.32,c(Mt+dt),v.steel);S(ft,l(.12),.07,c(.28),l(2.91),xe+1.14,c(Mt),N)}for(const Mt of[-2.55,2.55])for(const dt of[-1.15,1.15])S(ft,l(.35),.15,c(.35),l(Mt),xe+.075,c(dt),N);return ft},ge=function(xe,Qe,ft,Mt,dt,Pt,At,Gt,Ot=!1){const Vt=S(te,l(Qe),ft,c(Mt),l(dt),Pt,c(At),Gt,Ot);return Vt.name=xe,Vt},gt=function(xe,Qe){const ft=[];for(let Mt=0;Mt<=Qe+.001;Mt+=.25)ft.push([Mt,1.2,0,.035,2.38,.035]);for(let Mt=.15;Mt<2.4;Mt+=.27)ft.push([Qe/2,Mt,0,Qe,.028,.035]);U("Malla negra cuadriculada",ft,N,xe),S(xe,l(Qe),.075,.065,l(Qe/2),2.43,0,N),S(xe,l(Qe),.075,.065,l(Qe/2),.08,0,N)},Q=function(xe,Qe,ft,Mt,dt,Pt=0){const At=b(xe,l(Qe),Pt,c(ft));At.userData.photoReference="CAFETERIA-R13";const Gt=Oe(Mt,.65,.18),Ot=new Qt(.36,.36,.19,16);S(At,1.9,.28,dt,0,.62,0,N,!0),S(At,1.83,1.5,1.55,0,1.49,-dt/2+.79,Gt),S(At,1.56,.62,.035,0,1.79,-dt/2-.002,v.glass);for(const $t of[-1,1]){S(At,.035,.57,1.05,$t*.926,1.8,-dt/2+.78,v.glass);for(const Kt of[-dt/2+.82,dt/2-.92]){const In=new Je(Ot,K);In.rotation.z=Math.PI/2,In.position.set($t*.94,.36,Kt),At.add(In);const nr=new Je(new Qt(.17,.17,.205,12),E);nr.rotation.z=Math.PI/2,nr.position.copy(In.position),At.add(nr)}S(At,.31,.18,.05,$t*.66,.69,dt/2+.02,ie)}const Vt=dt-1.64;S(At,1.9,.15,Vt,0,.91,.76,Gt);for(const $t of[-1,1])for(let Kt=0;Kt<5;Kt++)S(At,.045,.055,Vt,$t*.92,1.2+Kt*.32,.76,Gt);for(const $t of[-1,1])for(const Kt of[-.7,.75,dt/2-.1])S(At,.065,1.72,.065,$t*.93,1.75,Kt,E);for(let $t=0;$t<6;$t++)S(At,1.88,.06,.065,0,1.12+$t*.29,dt/2-.055,Gt);for(const $t of[-.93,0,.93])S(At,.065,1.74,.07,$t,1.74,dt/2-.07,E);return S(At,1.98,.12,.14,0,.48,dt/2+.09,N),At};const E=Oe("#737d80",.84,.34),N=Oe("#292f34",.82,.25),W=Oe("#d9d9d3",.94),P=Oe("#16447b",.9),O=Oe("#898276",.96),ie=Oe("#a32d38",.83),K=Oe("#292b2c",.96),ae=Oe("#a98054",.96),m=Oe("#3f6136",.95),_=Oe("#d2aa4d",.92);for(const xe of[W,O,P])xe.userData.senatiSurface="concrete";E.userData.senatiSurface="metal";const T=new Zt,X=b("Contenedor gris de apoyo",l(-49),0,c(-15));X.userData.photoReference="CAFETERIA-R13",H(0,"Contenedor inferior R19"),H(2.65,"Contenedor superior R19");const te=b("Escuela de Tecnologías de la Información",l(-46.3),0,c(-23.5));te.userData.photoReference="CAFETERIA-R13",te.userData.visualRevision="ETI-R19",F("Planta baja ETI y acceso",-46.3,-23.5,5.7,9.5,0,"road"),F("Galería peatonal y estacionamiento ETI",-43.25,-23.85,2.5,8.6,0,"road"),ge("Muro frontal ETI soporte del banner",5.65,6.18,.25,0,3.09,4.62,P,!0),ge("Muro posterior ETI",5.65,6.18,.24,0,3.09,-4.62,W,!0),ge("Muro izquierdo ETI",.25,6.18,9.05,-2.72,3.09,0,W,!0),ge("Losa entre niveles ETI",5.67,.23,9.32,0,3.1,0,W),ge("Fachada superior blanca ETI",.2,2.84,9.25,2.73,4.63,0,W);for(const[xe,Qe]of[[-3.25,2.65],[1.95,5.05]])ge("Muro retranqueado planta inferior",.2,2.88,Qe,1.95,1.44,xe,O,!0);for(const xe of[-4.42,0,4.39])ge("Pilar inferior ETI",.25,3,.25,2.65,1.5,xe,W,!0);ge("Dintel acceso ETI",.3,.4,1.48,1.95,2.68,-1.25,P);const Te=new Xn({color:"#526c76",roughness:.27,transparent:!0,opacity:.75,depthWrite:!1});for(let xe=0;xe<7;xe++){const Qe=-3.75+xe*1.25;ge("Marco ventana superior ETI "+(xe+1),.065,1.55,1.12,2.86,4.73,Qe,N),ge("Vidrio ventana superior ETI",.035,1.4,.96,2.905,4.73,Qe,Te),ge("Montante ventana ETI",.06,1.42,.05,2.94,4.73,Qe,N)}ge("Jardinera longitudinal ETI",.57,.4,8.85,2.96,3.61,0,W),ge("Tierra de jardinera ETI",.43,.045,8.7,2.99,3.83,0,ae);const ke=new fn(g,m,60);ke.name="Vegetación jardinera segundo nivel";for(let xe=0;xe<60;xe++)T.position.set(l(2.98)+(xe%2-.5)*.13,3.95+xe%3*.05,c(-4.22+xe*.143)),T.scale.set(.17,.22,.15),T.rotation.set(xe*.27,xe*.41,0),T.updateMatrix(),ke.setMatrixAt(xe,T.matrix);ke.instanceMatrix.needsUpdate=!0,ke.computeBoundingSphere(),te.add(ke);const nt=ge("Cubierta metálica inclinada ETI",6.12,.17,9.78,0,6.29,0,P);nt.rotation.z=-.065;const Ct=ge("Alero sobresaliente ETI",6.16,.16,.35,0,6.29,4.84,N);Ct.rotation.z=-.065;const ct=document.createElement("canvas");ct.width=1024,ct.height=1280;const tt=ct.getContext("2d");tt.fillStyle="#071c3b",tt.fillRect(0,0,1024,1280),tt.fillStyle="#092a56",tt.fillRect(0,0,1024,800);for(let xe=0;xe<9;xe++){const Qe=32+xe*113;tt.fillStyle=xe%2?"#123d6c":"#0a2449",tt.fillRect(Qe,45,86,650);for(let ft=0;ft<19;ft++)tt.fillStyle=(ft+xe)%4===0?"#45b8ed":"#1a5589",tt.fillRect(Qe+8,70+ft*30,65,4),tt.fillStyle="#7ed0f4",tt.fillRect(Qe+13,75+ft*30,5,5)}tt.fillStyle="#e5edf5",tt.textAlign="left",tt.font="bold 58px Arial",tt.fillText("ETI",735,90,230),tt.font="bold 44px Arial",tt.fillText("SENATI",735,145,255),tt.beginPath();for(let xe=0;xe<6;xe++){const Qe=xe*Math.PI/3,ft=678+38*Math.cos(Qe),Mt=91+38*Math.sin(Qe);xe?tt.lineTo(ft,Mt):tt.moveTo(ft,Mt)}tt.closePath(),tt.fill(),tt.strokeStyle="#12355c",tt.lineWidth=8,tt.beginPath(),tt.moveTo(695,76),tt.lineTo(667,76),tt.lineTo(660,90),tt.lineTo(695,96),tt.lineTo(688,108),tt.lineTo(662,108),tt.stroke(),tt.fillStyle="#06152b",tt.fillRect(0,520,1024,285),tt.fillStyle="#f2f4f4",tt.font="bold 62px Arial";for(const[xe,Qe]of["ESCUELA DE","TECNOLOGÍAS DE","LA INFORMACIÓN"].entries())tt.fillText(Qe,50,598+xe*72,930);tt.fillStyle="#07529a",tt.fillRect(0,805,1024,305),tt.fillStyle="#93b9d8";for(let xe=0;xe<10;xe++)for(let Qe=0;Qe<2;Qe++)tt.fillRect(54+Qe*492,844+xe*22,250+xe*71%150,3);tt.fillStyle="#e7e9e6",tt.fillRect(0,1110,1024,170),tt.fillStyle="#8d9ca9";for(let xe=0;xe<5;xe++)tt.fillRect(70+xe*192,1180,85,8);const Dt=new mn(ct);Dt.colorSpace=Xt;const ue=new Je(new rn(l(5.4),5.94),new pn({map:Dt}));ue.name="Banner institucional ETI R19",ue.position.set(0,3.1,c(4.76)),te.add(ue),V("Información Escuela de Tecnologías de la Información",-43,-19.1,"Escuela de Tecnologías de la Información (ETI) · SENATI. Consulta la oferta académica vigente en los canales oficiales. El banner reproduce únicamente el texto identificable en la referencia."),V("Acceso planta baja ETI",-43,-24.75,"Acceso al espacio de recepción recreado. Las aulas superiores no se modelan sin fotografías adicionales.");const Ke={x:-39,z:-25,w:5.5,run:4,low:-1.15,high:0},rt=b("Rampa continua de acceso industrial R19.3",l(Ke.x),0,c(Ke.z));rt.userData.photoReference="CAFETERIA-R13",rt.userData.accessRevision="ETI-ACCESS-R19.3",rt.rotation.y=Math.PI;const $e=l(Ke.w),ot=c(Ke.run),qe=new Je(Us($e,ot,Ke.low,Ke.high,-1.3,-1.3),O);qe.name="Pavimento transitable de acceso ETI",qe.receiveShadow=!0,rt.add(qe),f.push({ramp:!0,x:l(Ke.x),z:c(Ke.z),rot:Math.PI,w:$e,run:ot,low:Ke.low,high:Ke.high});for(const xe of[-1,1]){const Qe=xe*($e/2+.07),ft=new Je(Us(.14,ot,Ke.low+.16,Ke.high+.16,-1.3,-1.3),O);ft.name="Bordillo lateral rampa ETI",ft.position.x=Qe,ft.receiveShadow=!0,rt.add(ft),R(rt,[Qe,Ke.low,ot/2],[Qe,Ke.high,-ot/2]);const Mt=l(Ke.x)-Qe;d.push({x0:Mt-.075,x1:Mt+.075,z0:c(-27),z1:c(-23)})}const Ze=b("Reja junto a los contenedores",l(-43.55),0,c(-20.5));Ze.userData.photoReference="CAFETERIA-R13",gt(Ze,1.35),S(Ze,l(1.35),.1,c(.1),l(.675),.08,0,N,!0);for(const xe of[-42.05,-35.95])D("Columna de portón central",.16,2.65,.16,xe,1.325,-20.5,N,!0);const ye=b("Portón abierto de paso al taller",l(-42.05),0,c(-20.5)),_e=b("Portón abierto de paso al taller",l(-35.95),0,c(-20.5));for(const xe of[ye,_e])xe.userData.photoReference="CAFETERIA-R13",gt(xe,2.85);ye.rotation.y=Math.PI/2,_e.rotation.y=Math.PI/2;for(const xe of[-42.05,-35.95])d.push({x0:l(xe)-.05,x1:l(xe)+.05,z0:c(-23.35),z1:c(-20.5)});V("Portón de acceso industrial",-41,-19.4,"Portón mantenido abierto para el recorrido. Circula por la zona central y respeta la señalización. En el campus real, el acceso a talleres depende del personal autorizado.");const Ne=b("Zona de seguridad ETI R19",l(-43),.023,c(-17));Ne.userData.photoReference="CAFETERIA-R13";const se=new Je(new Vs(Math.min(l(1.13),c(1.13)),48),Oe("#679b89",.94));se.rotation.x=-Math.PI/2,Ne.add(se);const M=Math.min(l(1.13),c(1.13)),L=new Je(new Js(M-.08,M+.025,48),_);L.rotation.x=-Math.PI/2,L.position.y=.003,Ne.add(L);const Z=document.createElement("canvas");Z.width=512,Z.height=256;const B=Z.getContext("2d");B.clearRect(0,0,512,256),B.font="bold 80px Arial",B.textAlign="center",B.textBaseline="middle",B.fillStyle="#f4f2e8",B.fillText("ZONA",256,79,480),B.fillText("SEGURA",256,176,480);const w=new mn(Z);w.colorSpace=Xt;const j=new Je(new rn(M*1.65,M*.85),new pn({map:w,transparent:!0,alphaTest:.1,depthWrite:!1}));j.rotation.x=-Math.PI/2,j.rotation.z=Math.PI,j.position.y=.007,Ne.add(j),Q("Camión blanco de carga con rejillas",-34.1,-18.1,"#d4d3cb",5.5),Q("Vehículo azul detrás del portón",-43,-26.65,"#315674",2.65);const he=b("Carretilla de carga R19",l(-32.4),0,c(-18.2));he.userData.photoReference="CAFETERIA-R13",S(he,.82,.095,1.15,0,.19,0,N,!0);for(const xe of[-1,1])for(const Qe of[-.43,.43]){const ft=new Je(new Qt(.11,.11,.08,10),K);ft.rotation.z=Math.PI/2,ft.position.set(xe*.35,.11,Qe),he.add(ft)}y(he,[.34,.24,.5],[.34,1.05,.5],.032,E),y(he,[-.34,.24,.5],[-.34,1.05,.5],.032,E),y(he,[-.34,1.05,.5],[.34,1.05,.5],.032,E);for(let xe=0;xe<3;xe++)for(let Qe=0;Qe<2;Qe++)S(he,.35,.32,.52,(Qe-.5)*.37,.4+xe*.32,-.04,ae),S(he,.045,.012,.52,(Qe-.5)*.37,.565+xe*.32,-.04,O);V("Zona de carga y descarga",-35.65,-16.3,"Zona de carga recreada. Mantén libre el carril central y evita el área de maniobra. Vehículos estacionados de ambientación, no conducibles."),F("Vereda de carga ETI R19",-31.8,-18.65,1.65,7.15,.12,"brick");for(const xe of[-15.45,-21.6])D("Bordillo amarillo vereda ETI",.12,.12,1.2,-32.67,.06,xe,_);const Se=[];for(let xe=0;xe<18;xe++)Se.push([-32.65,.017,-14.4+xe*.08,.38,.02,.035]);U("Rejilla de drenaje ETI",Se,N);const Ie=a.children.find(xe=>xe.name==="Árbol de tronco blanqueado"&&Math.abs(xe.position.x-l(-30))<.2&&Math.abs(xe.position.z-c(-13))<.2);if(Ie){const xe=new Tt;xe.name="Copa irregular ETI",xe.userData.photoReference="CAFETERIA-R13",Ie.add(xe);const Qe=new fn(g,m,85);for(let ft=0;ft<85;ft++){const Mt=ft*2.399963,dt=1.6*Math.sqrt((ft+.5)/85);T.position.set(Math.cos(Mt)*dt,4+Math.sin(ft*2.1)*.72,Math.sin(Mt)*dt),T.scale.set(.31+ft%4*.055,.29,.36),T.rotation.set(ft*.18,Mt,0),T.updateMatrix(),Qe.setMatrixAt(ft,T.matrix)}Qe.instanceMatrix.needsUpdate=!0,Qe.computeBoundingSphere(),Qe.castShadow=!0,xe.add(Qe),Ie.userData.etiCrown=xe}const Ge=re(-30,-14.8,.02,!0,!1,7.2);Ge.name="Palmera alta junto a ETI R19",Ge.userData.photoReference="CAFETERIA-R13";const We=b("Farola doble patio ETI",l(-36),0,c(-22));We.userData.photoReference="CAFETERIA-R13",y(We,[0,0,0],[0,5.7,0],.055,E);for(const xe of[-1,1])y(We,[0,5.3,0],[xe*.95,5.85,0],.038,E),S(We,.3,.085,.16,xe*.95,5.85,0,W);for(let xe=0;xe<3;xe++)y(st,[l(-50),5.8+xe*.45,c(-24.5)],[l(-28),5.6+xe*.45,c(-24.5)],.009,N);const et=b("NPC mantenimiento ETI R19",l(-35.35),0,c(-15.65));et.userData.photoReference="CAFETERIA-R13";const ut=Oe("#e56d22",.89),_t=Oe("#aa795b",.9),wt=Oe("#e9d99a",.85);S(et,.39,.52,.24,0,1.08,0,ut),S(et,.41,.075,.25,0,1.04,0,wt);for(const xe of[-.11,.11])S(et,.065,.49,.252,xe,1.08,0,wt);const bt=new Je(new Gn(.16,12,8),_t);bt.position.y=1.49,et.add(bt);const ht=[];for(const xe of[-1,1]){const Qe=new Tt;Qe.userData.photoReference="CAFETERIA-R13",Qe.position.set(xe*.105,.83,0),et.add(Qe),S(Qe,.17,.7,.18,0,-.35,0,N),S(Qe,.18,.11,.25,0,-.75,.04,K),ht.push(Qe),S(et,.13,.44,.14,xe*.27,1.08,0,_t)}const yt=a.userData.tickCafeR16;a.userData.tickCafeR16=(xe,Qe)=>{yt==null||yt(xe,Qe);const ft=xe*.001;et.position.z=c(-15.1+.65*Math.sin(ft*.7)),et.rotation.y=Math.cos(ft*.7)>0?0:Math.PI,ht[0].rotation.x=.28*Math.sin(ft*6),ht[1].rotation.x=-ht[0].rotation.x,Ie!=null&&Ie.userData.etiCrown&&(Ie.userData.etiCrown.rotation.z=.012*Math.sin(ft*1.1))}}const Et=b("Taller longitudinal de vidrio y portones azules",0,-1.15,c(-37));S(Et,l(83),.9,c(11),0,.45,0,v.white,!0),S(Et,l(83),4.9,c(10.5),0,3.35,0,v.glass),S(Et,l(85),.45,c(12),0,6,0,v.stone);for(let E=-40;E<=40;E+=4)S(Et,.1,5.2,.13,l(E),3.1,c(5.3),v.black);for(const E of[-31,-20,12,27]){S(Et,6,4.7,.14,l(E),3,c(5.35),v.blue);for(let N=.9;N<5.3;N+=.14)S(Et,5.94,.019,.04,l(E),N,c(5.44),v.black);A(Et,"TALLER",2.6,.45,l(E),5.6,c(5.45))}for(const E of[-32,-5,31])Le(E,-26.2,"#e5e7df",Math.PI/2,!0),pe(E-3,-23.4),pe(E+3,-23.4);we("Vallado móvil naranja",-35.5,-26,1.8,Math.PI/2);{const E=a.getObjectByName("Vallado móvil naranja");E.position.y=-1.15,d.push({x0:l(-35.5)-.07,x1:l(-35.5)+.07,z0:c(-26)-.9,z1:c(-26)+.9})}for(const E of[-35.25,-34.85,-34.45,-34.05])pe(E,-27.85);for(const[E,N]of[[-29,-23.5],[-21,-0],[0,4],[6.6,11]])fe((E+N)/2,34.2,N-E,3.4,-1);for(const E of[-26,-19,-12,-5,2,9])re(E,34.2,-1,E===-26||E===-12||E===2,E===-5),oe(E+3.2,34.2,-.95);const J=b("Gabinete rojo e hidrante",l(17),-1.15,c(-28.1));S(J,.7,1.45,.28,0,1,0,v.red,!0),A(J,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const E of[-.26,.26])S(J,.05,.35,.06,E,.18,0,v.red);y(a,[l(24),0,c(-18.8)],[l(24),3,c(-18.8)],.075,v.red),y(a,[l(24),.4,c(-18.8)],[l(25),.4,c(-18.8)],.075,v.red);for(const E of[-28.1]){S(a,l(82),.02,.2,0,-1.132,c(E),v.black);for(let N=-40;N<=40;N+=1)S(a,.05,.025,.23,l(N),-1.12,c(E),v.steel)}for(const E of[-25,-8,10,26,40])for(const N of[-25.3,26.4])S(a,.75,.012,.75,l(E),-1.132,c(N),v.stone);for(let E=0;E<10;E++){const N=-27+E*5.8;S(a,7,.012,.08,l(49),-1.135,c(N),v.white),Le(49,N+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][E%4],-Math.PI/2,!1,E===4)}for(let E=0;E<7;E++)S(a,5,.012,.45,l(39),-1.13,c(-17+E*.8),v.white);for(let E=0;E<12;E++){const N=S(a,4,.012,.08,l(38),-1.13,c(3+E*1.2),v.yellow);N.rotation.y=-.6}for(const E of[-8,10]){const N=b("Zona de seguridad del estacionamiento",l(42),-1.13,c(E)),W=new Je(new Vs(3.3,48),Oe("#83b3a2"));W.rotation.x=-Math.PI/2,N.add(W);const P=A(N,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");P.rotation.x=-Math.PI/2}const Ue=o?Ax(o,{sx:h,sz:u,root:a,M:v,surface:F,box:S,rail:R,stairs:Y,ramp:ee,tree:re,planter:fe,bench:ve,collisions:d}):null;if(!o){Y("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),Y("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),ee("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),ee("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),F("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),F("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),F("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),fe(36,-15.5,4,6,0),re(36,-17,0,!0),re(36,-14,0,!1,!0);for(const N of[-8,-3])ve(35.4,N,Math.PI/2);const E=b("Monolito rojizo con pedestal azul",l(36),0,c(-1));S(E,.9,.45,.9,0,.22,0,v.blue,!0),S(E,.65,2.05,.65,0,1.47,0,Oe("#bc7259"));for(let N=0;N<4;N++){const W=new Je(new Nr(.17,.025,5,12),v.trunk);W.position.set(0,.82+N*.43,.333),E.add(W)}}const Ee=b("Toldo azul del jardín exterior",l(37),-1.15,c(39));S(Ee,15,.12,6,0,3,0,Oe("#478e9f"));for(const E of[-7,0,7])for(const N of[-2.8,2.8])y(Ee,[E,0,N],[E,3,N],.055,v.black),S(Ee,.4,.25,.4,E,.12,N,v.yellow);for(const E of[16,24,33])re(E,34,-1,!1);for(const E of[17,23,30])oe(E,34,-.95);const be=b("Mantenimiento de jardines · bolsas y carretilla");for(let E=0;E<13;E++){const N=new Je(g,v.bag);N.scale.set(.35+E%3*.05,.32,.3),N.position.set(l(15+E*1.38),-.65,c(32.4+E%2*2.7)),be.add(N);const W=new Je(new Bi(.1,.15,5),v.bag);W.position.copy(N.position).add(new $(0,.35,0)),be.add(W)}const Re=b("Carretilla de jardinería",l(17),-1.05,c(29));S(Re,1.3,.15,.85,0,.35,0,v.trunk);for(const E of[-.5,.5]){y(Re,[E,.1,0],[E,1,-.7],.028,v.black);const N=new Je(new Qt(.16,.16,.08,10),v.black);N.rotation.z=Math.PI/2,N.position.set(E,.16,.3),Re.add(N)}for(let E=0;E<3;E++)S(Re,.25,.4,.25,-.4+E*.38,.64,0,[v.red,v.yellow,v.green][E]);for(const E of[-25,-7,15,31])Fe(E,-28);Fe(42,-20,!0),Fe(-44,22,!0);for(const E of[-14,12]){const N=b("Papelera exterior",l(-32),0,c(E));S(N,.48,.82,.48,0,.41,0,v.black)}const ze=b("Señal de salida y punto de reunión",l(37),-1.15,c(-25));y(ze,[0,0,0],[0,3,0],.045),A(ze,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const Ve=b("Pabellón colindante blanco y rojo",0,-1.15,c(-53));Ve.userData.photoReference="CAFETERIA-R13";{const E=Oe("#d2d3d1",.87,.16),N=Oe("#51595c",.9),W=Oe("#a63039",.87),P=Oe("#303b42",.9);E.userData.senatiSurface="metal",S(Ve,l(100),8.6,c(5),0,4.3,0,E),S(Ve,l(100.2),.55,c(5.2),0,8.52,0,N);const O=new fn(x,N,29),ie=new Zt;for(let K=0;K<29;K++)ie.position.set(0,.4+K*.28,c(2.525)),ie.scale.set(l(100),.025,.04),ie.updateMatrix(),O.setMatrixAt(K,ie.matrix);O.instanceMatrix.needsUpdate=!0,Ve.add(O);for(let K=0;K<24;K++){const ae=-46+K*4,m=3.8+K*7%5*.82;S(Ve,l(2.8),.92,.045,l(ae),m,c(2.57),K%4===3?N:W)}for(let K=-46;K<49;K+=8)S(Ve,l(4.4),2.75,.055,l(K),1.5,c(2.58),P),S(Ve,l(4.65),.15,.12,l(K),2.94,c(2.64),N)}const Ye=b("Pabellón colindante del inicio");Ye.userData.photoReference="CAFETERIA-R13",Ye.userData.visualRevision="ACADEMIC-R21";{let D=function(_e,Ne,se,M,L,Z,B,w,j,Q=!1){const he=S(_e,l(se),M,c(L),l(Z),B,c(w),j,Q);return he.name=Ne,he},U=function(_e,Ne,se,M,L,Z,B){const w=new Tt;w.name=_e,w.userData.photoReference="CAFETERIA-R13",Ye.add(w);const j=(Ne+se)/2,Q=se-Ne,he=L-M;F(_e+" · suelo de recepción",j,M+.8,Q,1.6,V,"tile"),D(w,"Muro posterior académico",Q,6.15,.25,j,2.35,L,Z,!0),D(w,"Muro lateral académico",.23,6.15,he,Ne,2.35,(M+L)/2,Z,!0),D(w,"Muro lateral académico",.23,6.15,he,se,2.35,(M+L)/2,Z,!0),D(w,"Límite posterior de recepción",Q,2.7,.22,j,V+1.35,M+1.6,P,!0);for(const[et,ut]of[[Ne,B-.74],[B+.74,se]]){const _t=ut-et;D(w,"Paño inferior académico",_t,2.68,.24,(et+ut)/2,V+1.34,M,Z,!0),D(w,"Zócalo oscuro",_t,.34,.055,(et+ut)/2,V+.17,M-.15,ie)}D(w,"Dintel entrada académica",1.48,.36,.25,B,V+2.51,M,W);for(const et of[B-.72,B+.72])D(w,"Marco entrada académica",.09,2.3,.1,et,V+1.15,M-.12,O);D(w,"Franja azul entre niveles",Q+.06,.29,.31,j,2.08,M-.045,W),D(w,"Volumen superior académico",Q,2.86,he,j,3.77,(M+L)/2,Z);const Se=D(w,"Cubierta metálica inclinada académica",Q+.38,.16,he+.55,j,5.35,(M+L)/2,ie);Se.rotation.x=.028,D(w,"Alero oscuro frontal",Q+.4,.16,.43,j,5.47,M-.14,P);function Ie(et,ut,_t,wt){D(w,"Marco ventana académica",_t+.1,wt+.1,.08,et,ut,M-.15,O),D(w,"Vidrio oscuro académico",_t,wt,.035,et,ut,M-.207,v.glass);for(const bt of[-_t/4,_t/4])D(w,"Montante de ventana",.05,wt,.055,et+bt,ut,M-.24,O)}if(Z===E)for(let et=Ne+1.8;et<se-1;et+=3)Ie(et,3.75,2.55,1.26),Math.abs(et-B)>2.2&&Ie(et,.84,2.55,1.28);else{Ie(Ne+2.15,3.14,1.65,3.28),D(w,"Sección vertical azul de edificio beige",.94,4.8,.3,Ne+.7,1.68,M-.04,W);for(let ut=Ne+4.25;ut<se-1.2;ut+=2.9)Math.abs(ut-B)>2.1&&Ie(ut,.85,2.48,1.25);const et=D(w,"Marquesina metálica corrugada",Q-3,.11,1,j+.85,1.77,M-.54,O);et.rotation.x=-.12;for(let ut=Ne+2;ut<se-.2;ut+=.25){const _t=D(w,"Nervadura marquesina",.04,.045,1.02,ut,1.83,M-.54,P);_t.rotation.x=-.12}}F(_e+" · descanso de acceso",B,M-.13,1.8,.56,V,"tile");const Ge=M-.41-36.8;Ge>0&&ee("Rampa de acceso · "+_e,B,36.8+Ge/2,l(1.65),c(Ge),-.96,V,Math.PI,-1.28);const We=new Tt;return We.name="Información · "+_e,We.position.set(l(B),V,c(M+.4)),We.userData.campusAction={kind:"info",title:_e,body:"Acceso de recepción recreado a partir de fotografías. Las aulas no visibles no se han reconstruido.",range:1.25,priority:-2},w.add(We),w},Ct=function(_e,Ne,se){const M=new Tt;M.name="Cactus columnar",M.position.set(l(_e),.15,c(Ne)),M.userData.photoReference="CAFETERIA-R13",X.add(M);const L=new Qt(.067,.088,se,9),Z=new Je(L,m);Z.position.y=se/2,Z.castShadow=!0,M.add(Z);for(const B of[-1,1]){const w=se*(B<0?.38:.58),j=B*.16;y(M,[0,w,0],[j,w+.04,0],.048,m),y(M,[j,w+.04,0],[j,w+.33,0],.048,m)}};const E=Oe("#e1e2dc",.94),N=Oe("#91877a",.96),W=Oe("#16447e",.9),P=Oe("#303b3f",.87),O=Oe("#788589",.65,.35),ie=Oe("#383e41",.92),K=Oe("#8a7c63",.96),ae=Oe("#496b3f",.94),m=Oe("#4b785b",.93),_=Oe("#cba64f",.92),T=Oe("#b3ada0",.97);for(const _e of[E,N,W,T])_e.userData.senatiSurface="concrete";O.userData.senatiSurface="metal";const V=-.72;U("Edificio académico blanco R21",-28.6,-8,39.25,49.8,E,-22.25),U("Edificio académico beige R21",-6.8,18,39.7,49.8,N,5.3),F("Vereda longitudinal académica R21",-5.2,36.15,46.8,1.3,-.96,"brick");for(const _e of[-22.25,5.3])F("Senda de acceso a edificio R21",_e,33.65,1.72,3.7,-.96,"concrete");const X=b("Jardín árido junto a la pirámide R21");X.userData.photoReference="CAFETERIA-R13";const H=-27.55,te=21,ge=2.65,Te=1.25;D(X,"Jardinera árida de piedra",ge,.12,Te,H,.06,te,T,!0),D(X,"Tierra jardín árido",ge-.12,.025,Te-.12,H,.127,te,K);for(const _e of[te-Te/2,te+Te/2])D(X,"Borde amarillo jardín árido",ge,.15,.1,H,.075,_e,_);for(const _e of[H-ge/2,H+ge/2])D(X,"Borde amarillo jardín árido",.1,.15,Te,_e,.075,te,_);const ke=new Zt,nt=new fn(new Gs(1,0),T,170);nt.name="Piedras ornamentales instanciadas";for(let _e=0;_e<170;_e++){const Ne=H-ge*.45+ge*.9*(_e*71%173)/173,se=te-Te*.4+Te*.8*(_e*43%179)/179;ke.position.set(l(Ne),.16,c(se)),ke.scale.set(.035+_e%4*.013,.025+_e%3*.008,.04+_e%5*.009),ke.rotation.set(_e*.42,_e*.87,0),ke.updateMatrix(),nt.setMatrixAt(_e,ke.matrix)}nt.instanceMatrix.needsUpdate=!0,nt.computeBoundingSphere(),X.add(nt),Ct(H-.8,te+.12,1.22),Ct(H+.18,te-.3,1.55),Ct(H+.94,te+.16,1.03);for(const[_e,Ne]of[[H-.3,te+.28],[H+.55,te+.27]]){const se=new Tt;se.name="Agave jardín árido",se.position.set(l(_e),.15,c(Ne)),se.userData.photoReference="CAFETERIA-R13",X.add(se);for(let M=0;M<9;M++){const L=M*2.399963,Z=[-.06,0,0,.06,0,0,.065,.22,.23,0,.6,.43,-.065,.22,.23],B=new Nt;B.setAttribute("position",new Rt(Z,3)),B.setIndex([0,1,2,0,2,4,4,2,3]),B.computeVertexNormals();const w=new Je(B,new jt({color:"#3f6654",roughness:.93,side:kt}));w.rotation.y=L,se.add(w)}}const ct=new Je(new Qt(.18,.13,.27,12),E);ct.position.set(l(H-.18),.28,c(te-.32)),X.add(ct);const tt=new jt({color:"#dfddd0",roughness:.58,emissive:"#ffdeaa",emissiveIntensity:0});for(const _e of[-15,-3,9,21,31]){const Ne=_e===31?31.85:23.03,se=_e===31?-1.15:-.96,M=b("Poste rojo con luminaria",l(_e),se,c(Ne));M.userData.photoReference="CAFETERIA-R13";const L=Oe("#874438",.89,.12),Z=new il([new $(0,0,0),new $(0,4,0),new $(0,4.85,.16),new $(0,5.35,.85),new $(0,5.48,1.3)]),B=new Je(new Vr(Z,22,.047,7,!1),L);B.castShadow=!0,M.add(B),S(M,.24,.14,.24,0,.07,0,O),S(M,.2,.105,.38,0,5.45,1.34,ie),S(M,.16,.025,.29,0,5.39,1.34,tt)}const Dt=[];for(const _e of[-26,-12,2]){const se=a.children.filter(Z=>/Árbol de tronco blanqueado|Palmera de tronco blanqueado/.test(Z.name)).find(Z=>Math.abs(Z.position.x-l(_e))<.1&&Math.abs(Z.position.z-c(34.2))<.1);if(!se||se.name.includes("Palmera"))continue;const M=new Tt;M.userData.photoReference="CAFETERIA-R13",M.position.y=4,se.add(M),Dt.push(M);const L=new fn(g,ae,42);for(let Z=0;Z<42;Z++){const B=Z*2.399963,w=1.45*Math.sqrt((Z+.5)/42);ke.position.set(Math.cos(B)*w,.15+Math.sin(Z*2.1)*.33,Math.sin(B)*w),ke.scale.set(.44,.22,.38),ke.rotation.set(Z*.1,B,0),ke.updateMatrix(),L.setMatrixAt(Z,ke.matrix)}L.instanceMatrix.needsUpdate=!0,L.computeBoundingSphere(),L.castShadow=!0,M.add(L)}for(const[_e,Ne]of[[-20,34.2],[7.4,34.2]]){const se=b("Árbol cónico académico R21",l(_e),-1,c(Ne));se.userData.photoReference="CAFETERIA-R13",y(se,[0,0,0],[0,3.9,0],.1,v.trunk);for(let M=0;M<6;M++){const L=new Je(new Bi(.67-M*.078,1.1,9),ae);L.position.y=1.1+M*.54,L.castShadow=!0,se.add(L)}}const ue=b("Relieve distante vía lateral R21",l(195),-1.3,0);ue.userData.visualOnly=!0;const Ke=[],rt=[];for(let _e=0;_e<=72;_e++){const Ne=-100+_e*200/72,se=11+4.8*Math.sin(_e*.16)+2.4*Math.cos(_e*.35)+1.1*Math.sin(_e*.81);if(Ke.push(0,0,c(Ne),l(6+2*Math.sin(_e*.3)),Math.max(4,se),c(Ne)),_e<72){const M=_e*2;rt.push(M,M+1,M+2,M+1,M+3,M+2)}}const $e=new Nt;$e.setAttribute("position",new Rt(Ke,3)),$e.setIndex(rt),$e.computeVertexNormals(),ue.add(new Je($e,new jt({color:"#96979a",roughness:1,side:kt})));const ot=b("NPC vía académica R21",l(-11),-.96,c(36.15));ot.userData.photoReference="CAFETERIA-R13",S(ot,.38,.52,.24,0,1.1,0,W);const qe=new Je(new Gn(.16,12,8),Oe("#b98b6e",.9));qe.position.y=1.51,ot.add(qe);const gt=[];for(const _e of[-1,1]){const Ne=new Tt;Ne.userData.photoReference="CAFETERIA-R13",Ne.position.set(_e*.105,.85,0),ot.add(Ne),S(Ne,.17,.7,.19,0,-.35,0,P),S(Ne,.18,.11,.25,0,-.75,.03,ie),gt.push(Ne)}let Ze=null,ye=-1/0;it.userData.animate=_e=>{var se,M,L;const Ne=_e*.001;if(!Ze&&_e-ye>1e3){let Z=a;for(;Z.parent;)Z=Z.parent;Ze=Z.getObjectByName("Cielo atmosférico · solo visual"),ye=_e}tt.emissiveIntensity=(((L=(M=(se=Ze==null?void 0:Ze.material)==null?void 0:se.uniforms)==null?void 0:M.night)==null?void 0:L.value)||0)*1.8,ot.position.x=l(-11+2.3*Math.sin(Ne*.38)),ot.rotation.y=Math.cos(Ne*.38)>0?Math.PI/2:-Math.PI/2,gt[0].rotation.x=.29*Math.sin(Ne*6),gt[1].rotation.x=-gt[0].rotation.x;for(let Z=0;Z<Dt.length;Z++)Dt[Z].rotation.z=.013*Math.sin(Ne*1.1+Z)}}{const E=a.userData.tickCafeR16;a.userData.tickCafeR16=(N,W)=>{var P,O;E==null||E(N,W),(O=(P=le.userData).animate)==null||O.call(P,N)}}{const E=a.userData.tickCafeR16;a.userData.tickCafeR16=(N,W)=>{var P,O;E==null||E(N,W),(O=(P=it.userData).animate)==null||O.call(P,N)}}Dx({root:a,X:l,Z:c,group:b,box:S,beam:y,surface:F,mat:Oe,board:A,collisions:d,leafGeo:g,boxGeo:x,M:v});const mt={left:l(-102),right:l(65),back:c(-44),front:c(59.5)},vt=[{n:1,x:l(Pe),z:c(29),time:"00:00"},{n:2,x:l(Pe),z:c(21),time:"00:24"},{n:3,x:l(-39),z:c(8),time:"00:51"},{n:4,x:l(-39),z:c(-8),time:"01:12"},{n:5,x:l(0),z:c(-25),time:"02:03"},{n:6,x:l(42),z:c(-21),time:"03:18"},{n:7,x:l(33),z:c(29),time:"04:54"}];function k(E,N,W){const P=N-E.x,O=W-E.z;return{x:Math.cos(E.rot)*P-Math.sin(E.rot)*O,z:Math.sin(E.rot)*P+Math.cos(E.rot)*O}}function C(E,N){for(const P of f.filter(O=>O.ramp||O.stairs)){const O=k(P,E,N);if(Math.abs(O.x)<=P.w/2+.025&&Math.abs(O.z)<=P.run/2+.025){const ie=Ix((P.run/2-O.z)/P.run,0,1);return P.low+(P.high-P.low)*(P.stepCount?Math.max(0,Math.min(P.stepCount,Math.ceil(ie*P.stepCount-1e-8)))/P.stepCount:ie)}}let W=-1.15;for(const P of f)P.ramp||P.stairs||E>=P.x0&&E<=P.x1&&N>=P.z0&&N<=P.z1&&(W=Math.max(W,P.y));return W}function de(E,N,W=.18){const{x:P,z:O}=N;if(P<mt.left+W||P>mt.right-W||O<mt.back+W||O>mt.front-W)return!1;const ie=P>=l(-56)+W&&P<=l(65)-W&&O>=c(-44)+W&&O<=c(43)-W,K=P<=l(-49)+W&&P>=l(-102)+W&&O>=c(9)+W&&O<=c(59.5)-W;return!ie&&!K||d.some(ae=>P>ae.x0-W&&P<ae.x1+W&&O>ae.z0-W&&O<ae.z1+W)?!1:Math.abs(C(P,O)-C(E.x,E.z))<=.3}const G=new Map;a.updateWorldMatrix(!0,!0);const me=a.matrixWorld.clone().invert();a.traverse(E=>{var W;if(!E.isMesh||!E.geometry.parameters||E.material.map||Array.isArray(E.material)||((W=E.parent)==null?void 0:W.userData.photoReference)==="CAFETERIA-R13")return;const N=JSON.stringify(E.geometry.parameters)+"/"+E.geometry.type+"/"+E.material.uuid;G.has(N)||G.set(N,[]),G.get(N).push(E)});for(const E of G.values()){if(E.length<3)continue;const N=E[0],W=new fn(N.geometry,N.material,E.length);W.name="Mobiliario exterior repetido",W.castShadow=E.some(P=>P.castShadow),W.receiveShadow=!0,E.forEach((P,O)=>{W.setMatrixAt(O,me.clone().multiply(P.matrixWorld)),P.removeFromParent()}),W.instanceMatrix.needsUpdate=!0,a.add(W)}return{root:a,bounds:mt,route:vt,collisions:d,heightAt:C,canWalk:de,inventory:p,rearAtrium:Ue}}const Ci=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1,reflections:!1,particles:0,post:!1,ao:!1,bloom:!1,msaa:0}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:2048,enabled:!0,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:23e5,bump:!0,reflections:!0,particles:100,post:!1,ao:!1,bloom:!1,msaa:2}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:3072,enabled:!0,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:36e5,bump:!0,reflections:!0,particles:180,post:!0,ao:!0,bloom:!1,msaa:2}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0,reflections:!0,particles:320,post:!0,ao:!0,bloom:!0,msaa:4})});function nu(i,e="alto"){return Object.hasOwn(Ci,i)?i:Object.hasOwn(Ci,e)?e:"alto"}function Ux(i,e,t,n,s=1){return Math.max(.55,Math.min(e,i.dpr,Math.sqrt(i.pixels/Math.max(1,t*n)))*Math.max(.65,Math.min(1,s)))}function zx(i,e){return e<48?Math.max(.65,i-.1):e<54?Math.max(.65,i-.05):e>=59?Math.min(1,i+.025):i}const Oa=Object.freeze({day:{sky:13889023,ground:11314074,hemi:1.48,sun:2.28,fill:.36,sunColor:16774630,environment:1.18},sunset:{sky:15841680,ground:9269353,hemi:1.15,sun:1.68,fill:.4,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1582915,ground:5464445,hemi:.75,sun:.24,fill:.42,sunColor:10863862,environment:.32}}),Nx=Object.freeze(["shadows","reflections","particles","post","ao","bloom"]);function iu(i={}){const e={};for(const t of Nx)typeof(i==null?void 0:i[t])=="boolean"&&(e[t]=i[t]);return typeof(i==null?void 0:i.resolution)=="number"&&Number.isFinite(i.resolution)&&(e.resolution=Math.max(.65,Math.min(1,i.resolution))),typeof(i==null?void 0:i.cycle)=="number"&&Number.isFinite(i.cycle)&&(e.cycle=Math.max(60,Math.min(1800,i.cycle))),e}function Gr(i,e={}){const t=Ci[nu(i)],n=iu(e);return{shadows:n.shadows??t.enabled,reflections:n.reflections??t.reflections,particles:n.particles===!1?0:n.particles===!0?Math.max(100,t.particles):t.particles,post:n.post??t.post,ao:n.ao??t.ao,bloom:n.bloom??t.bloom,resolution:n.resolution??1,cycle:n.cycle??360}}function Fx(i={}){return{exposure:Math.max(.65,Math.min(1.65,Number.isFinite(i.exposure)?i.exposure:1)),fov:Math.max(32,Math.min(85,Number.isFinite(i.fov)?i.fov:55)),hideParticles:i.hideParticles===!0}}const Eh=360;function Ox(i,e=Eh){e=Math.max(60,Number(e)||Eh);const t=(i%e+e)%e/e*4,n=Math.floor(t),s=t-n,r=["day","sunset","night","sunset"];return{from:r[n],to:r[(n+1)%4],mix:s*s*(3-2*s)}}const bh={rain:["#60788d","#adbfce","#c0cbd3"],day:["#4b9cec","#d3edff","#f4f9ff"],sunset:["#7967ab","#f3bb83","#ffe0b3"],night:["#111c43","#263f66","#667c9b"]};function gc(i){return{...Oa[i]||Oa.day,hemiColor:i==="night"?11192056:11917055,palette:bh[i]||bh.day,night:i==="night"?1:0,cloudAmount:i==="rain"?.96:i==="night"?.27:.69}}function jf(i,e,t){const n=(o,a)=>o+(a-o)*t,s=(o,a)=>new St(o).lerp(new St(a),t),r={};for(const o of["hemi","sun","fill","environment","night","cloudAmount"])r[o]=n(i[o],e[o]);for(const o of["sky","ground","hemiColor","sunColor"])r[o]=s(i[o],e[o]);return r.palette=i.palette.map((o,a)=>s(o,e.palette[a])),r}function Ba(i,e,t){var h,u;const{scene:n,hemi:s,sun:r,fill:o}=i;e.currentClimate=t,(h=n.background)!=null&&h.isColor?n.background.set(t.sky):n.background=new St(t.sky),(u=n.fog)==null||u.color.copy(n.background);const a=e.preview?0:e.interiorBlend||0;if(s&&(s.intensity=t.hemi+(Math.max(.95,t.hemi)-t.hemi)*a,s.groundColor.set(t.ground),s.color.set(t.hemiColor)),r&&(r.color.set(t.sunColor),r.intensity=t.sun),o&&(o.intensity=t.fill+.16*a),n.environmentIntensity=e.environmentBase*t.environment,e.sky){e.sky.visible=!e.preview;const l=e.sky.material.uniforms;for(const[c,d]of["zenith","horizon","cloud"].entries())l[d].value.set(t.palette[c]);l.night.value=t.night,l.cloudAmount.value=t.cloudAmount}}function Bx(i,e,t){var o;const{from:n,to:s,mix:r}=Ox(t,(o=e.features)==null?void 0:o.cycle);Ba(i,e,jf(gc(n),gc(s),r))}function kx(i=320){const e=new Nt,t=new Float32Array(i*6),n=[];let s=71;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296);for(let h=0;h<i;h++)n.push([(r()-.5)*24,r()*12,(r()-.5)*24,7+r()*4]);e.setAttribute("position",new vn(t,3).setUsage(af)),e.setDrawRange(0,i*2);const o=new us({color:12049407,transparent:!0,opacity:.28,depthWrite:!1}),a=new Ys(e,o);return a.name="Lluvia visual de sesión",a.frustumCulled=!1,a.visible=!1,a.userData.visualOnly=!0,{mesh:a,update(h,u,l=i){a.position.set(u.x,u.y-3,u.z);const c=Math.min(i,l);e.setDrawRange(0,c*2);for(let d=0;d<c;d++){const f=n[d];f[1]-=f[3]*Math.min(.05,Math.max(0,h)),f[1]<0&&(f[1]+=12);const p=d*6;t.set([f[0],f[1],f[2],f[0]+.055,f[1]+.36,f[2]+.035],p)}e.attributes.position.needsUpdate=!0},dispose(){a.removeFromParent(),e.dispose(),o.dispose()}}}function Vx(i=64){const e=new Nt,t=new Float32Array(i*3);for(let r=0;r<i;r++){const o=r*2.399963,a=4+r%17*.78;t.set([Math.cos(o)*a,r%11*.6,Math.sin(o)*a],r*3)}e.setAttribute("position",new vn(t,3));const n=new Hc({color:16769968,size:.045,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0}),s=new yf(e,n);return s.name="Partículas ambientales · solo visual",s.userData.visualOnly=!0,s.frustumCulled=!1,s.visible=!1,{mesh:s,update(r,o,a){s.position.set(o.x,o.y-3+Math.sin(r*4e-4)*.4,o.z),s.rotation.y=r*35e-6,e.setDrawRange(0,Math.min(i,a))}}}function Gx(){const i=new nn({uniforms:{zenith:{value:new St("#4b9cec")},horizon:{value:new St("#d3edff")},cloud:{value:new St("#f4f9ff")},time:{value:0},night:{value:0},cloudAmount:{value:.7}},vertexShader:`varying vec3 vDirection;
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
   }`,side:gn,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),e=new Je(new Yn(1,1,1),i);return e.name="Cielo atmosférico · solo visual",e.scale.setScalar(450),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.visualRevision="R6.1-CAMPUS",e}function Hx(i,e){const t=Math.max(6,Math.min(180,Number(e)||56));return i?{left:-t,right:t,top:t,bottom:-t,near:.2,far:35}:{left:-t,right:t,top:t*.83,bottom:-t*.83,near:1,far:t*3.6}}class Wx extends xf{constructor(){super();const e=new Yn;e.deleteAttribute("uv");const t=new jt({side:gn}),n=new jt,s=new ol(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Je(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new fn(e,n,6),a=new Zt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const h=new Je(e,zs(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const u=new Je(e,zs(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const l=new Je(e,zs(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);const c=new Je(e,zs(43));c.position.set(-.462,8.89,14.52),c.scale.set(4.38,5.441,.088),this.add(c);const d=new Je(e,zs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const f=new Je(e,zs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function zs(i){return new Lf({color:0,emissive:16777215,emissiveIntensity:i})}const Go=new $(Math.cos(48*Math.PI/180)*Math.sin(46*Math.PI/180),Math.sin(48*Math.PI/180),Math.cos(48*Math.PI/180)*Math.cos(46*Math.PI/180)).normalize();let yi=null;function Xx(){if(yi)return yi;const i=512,e=256,t=new Float32Array(i*e*4);for(let n=0;n<e;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,o=(n+.5)/e,a=Math.PI*o,h=(r-.5)*2*Math.PI,u=Math.cos(a),l=Math.sin(a)*Math.cos(h),c=Math.sin(a)*Math.sin(h),d=Math.exp(-Math.abs(u)*5),f=Math.max(0,l*Go.x+u*Go.y+c*Go.z),p=24*Math.pow(f,1800)+1.7*Math.pow(f,48),v=(n*i+s)*4,x=u>0;t.set([(x?.32+.42*d:.19)+p,(x?.57+.26*d:.17)+p*.89,(x?.98+.04*d:.14)+p*.73,1],v)}return yi=new Qs(t,i,e,Pn,Wn),yi.mapping=Ar,yi.colorSpace=Gi,yi.minFilter=yi.magFilter=Bn,yi.needsUpdate=!0,yi}function qx(i,e=!1){const t=new Fa(i);let n;try{return e?(n=new Wx,t.fromScene(n,.05)):t.fromEquirectangular(Xx())}finally{n==null||n.dispose(),t.dispose()}}function Yf(i,e,t,n=!1){var s;if(!e.sky){const r=Gx();i.add(r),e.sky=r}e.sky.visible=!n,n||(i.fog||(i.fog=new Qa(13623541,.0028)),i.fog.isFogExp2&&(i.fog.density=t==="rain"?.005:t==="night"?.0032:.0016),i.fog.color.copy((s=i.background)!=null&&s.isColor?i.background:new St(13889023)))}function jx(i,e,t){if(!i)return;e?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(Go).multiplyScalar(Math.max(65,t*1.65)),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,Hx(e,t)),n.updateProjectionMatrix(),i.shadow.bias=-3e-4,i.shadow.normalBias=.028,i.shadow.radius=2.5,i.shadow.needsUpdate=!0}const ss={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class fs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Yx=new al(-1,1,1,-1,0,1);class Zx extends Nt{constructor(){super(),this.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Rt([0,2,0,0,2,0],2))}}const Jx=new Zx;class cl{constructor(e){this._mesh=new Je(Jx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Yx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class $x extends fs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof nn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ni.clone(e.uniforms),this.material=new nn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new cl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Th extends fs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Kx extends fs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Qx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Xe);this._width=n.width,this._height=n.height,t=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $x(ss),this.copyPass.material.blending=dn,this.clock=new Of}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Th!==void 0&&(o instanceof Th?n=!0:o instanceof Kx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class e2 extends fs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new St}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const Io={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Xe},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ft},cameraProjectionMatrixInverse:{value:new Ft},cameraWorldMatrix:{value:new Ft},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new $(-1,-1,-1)},sceneBoxMax:{value:new $(1,1,1)}},vertexShader:`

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
		}`};function t2(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=n2(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=t[o],h=2*Math.PI*a/n,u=new $(Math.cos(h),Math.sin(h),0).normalize();s[o*4]=(u.x*.5+.5)*255,s[o*4+1]=(u.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new Qs(s,e,e);return r.wrapS=Tn,r.wrapT=Tn,r.needsUpdate=!0,r}function n2(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}const Uo={defines:{SAMPLES:16,SAMPLE_VECTORS:Zf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Xe},cameraProjectionMatrixInverse:{value:new Ft},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Zf(i,e,t){const n=i2(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function i2(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new $(Math.cos(r),Math.sin(r),o))}return n}class s2{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,h=Math.floor(e+a),u=Math.floor(t+a),l=(3-Math.sqrt(3))/6,c=(h+u)*l,d=h-c,f=u-c,p=e-d,v=t-f;let x,g;p>v?(x=1,g=0):(x=0,g=1);const S=p-x+l,b=v-g+l,y=p-1+2*l,z=v-1+2*l,I=h&255,q=u&255,F=this.perm[I+this.perm[q]]%12,A=this.perm[I+x+this.perm[q+g]]%12,R=this.perm[I+1+this.perm[q+1]]%12;let Y=.5-p*p-v*v;Y<0?n=0:(Y*=Y,n=Y*Y*this._dot(this.grad3[F],p,v));let ee=.5-S*S-b*b;ee<0?s=0:(ee*=ee,s=ee*ee*this._dot(this.grad3[A],S,b));let re=.5-y*y-z*z;return re<0?r=0:(re*=re,r=re*re*this._dot(this.grad3[R],y,z)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a;const u=(e+t+n)*.3333333333333333,l=Math.floor(e+u),c=Math.floor(t+u),d=Math.floor(n+u),f=1/6,p=(l+c+d)*f,v=l-p,x=c-p,g=d-p,S=e-v,b=t-x,y=n-g;let z,I,q,F,A,R;S>=b?b>=y?(z=1,I=0,q=0,F=1,A=1,R=0):S>=y?(z=1,I=0,q=0,F=1,A=0,R=1):(z=0,I=0,q=1,F=1,A=0,R=1):b<y?(z=0,I=0,q=1,F=0,A=1,R=1):S<y?(z=0,I=1,q=0,F=0,A=1,R=1):(z=0,I=1,q=0,F=1,A=1,R=0);const Y=S-z+f,ee=b-I+f,re=y-q+f,fe=S-F+2*f,oe=b-A+2*f,ve=y-R+2*f,Fe=S-1+3*f,pe=b-1+3*f,we=y-1+3*f,Le=l&255,je=c&255,Pe=d&255,He=this.perm[Le+this.perm[je+this.perm[Pe]]]%12,it=this.perm[Le+z+this.perm[je+I+this.perm[Pe+q]]]%12,Ce=this.perm[Le+F+this.perm[je+A+this.perm[Pe+R]]]%12,le=this.perm[Le+1+this.perm[je+1+this.perm[Pe+1]]]%12;let ce=.6-S*S-b*b-y*y;ce<0?s=0:(ce*=ce,s=ce*ce*this._dot3(this.grad3[He],S,b,y));let De=.6-Y*Y-ee*ee-re*re;De<0?r=0:(De*=De,r=De*De*this._dot3(this.grad3[it],Y,ee,re));let Me=.6-fe*fe-oe*oe-ve*ve;Me<0?o=0:(Me*=Me,o=Me*Me*this._dot3(this.grad3[Ce],fe,oe,ve));let Ae=.6-Fe*Fe-pe*pe-we*we;return Ae<0?a=0:(Ae*=Ae,a=Ae*Ae*this._dot3(this.grad3[le],Fe,pe,we)),32*(s+r+o+a)}noise4d(e,t,n,s){const r=this.grad4,o=this.simplex,a=this.perm,h=(Math.sqrt(5)-1)/4,u=(5-Math.sqrt(5))/20;let l,c,d,f,p;const v=(e+t+n+s)*h,x=Math.floor(e+v),g=Math.floor(t+v),S=Math.floor(n+v),b=Math.floor(s+v),y=(x+g+S+b)*u,z=x-y,I=g-y,q=S-y,F=b-y,A=e-z,R=t-I,Y=n-q,ee=s-F,re=A>R?32:0,fe=A>Y?16:0,oe=R>Y?8:0,ve=A>ee?4:0,Fe=R>ee?2:0,pe=Y>ee?1:0,we=re+fe+oe+ve+Fe+pe,Le=o[we][0]>=3?1:0,je=o[we][1]>=3?1:0,Pe=o[we][2]>=3?1:0,He=o[we][3]>=3?1:0,it=o[we][0]>=2?1:0,Ce=o[we][1]>=2?1:0,le=o[we][2]>=2?1:0,ce=o[we][3]>=2?1:0,De=o[we][0]>=1?1:0,Me=o[we][1]>=1?1:0,Ae=o[we][2]>=1?1:0,st=o[we][3]>=1?1:0,Et=A-Le+u,J=R-je+u,Ue=Y-Pe+u,Ee=ee-He+u,be=A-it+2*u,Re=R-Ce+2*u,ze=Y-le+2*u,Ve=ee-ce+2*u,Ye=A-De+3*u,mt=R-Me+3*u,vt=Y-Ae+3*u,k=ee-st+3*u,C=A-1+4*u,de=R-1+4*u,G=Y-1+4*u,me=ee-1+4*u,ne=x&255,Be=g&255,E=S&255,N=b&255,W=a[ne+a[Be+a[E+a[N]]]]%32,P=a[ne+Le+a[Be+je+a[E+Pe+a[N+He]]]]%32,O=a[ne+it+a[Be+Ce+a[E+le+a[N+ce]]]]%32,ie=a[ne+De+a[Be+Me+a[E+Ae+a[N+st]]]]%32,K=a[ne+1+a[Be+1+a[E+1+a[N+1]]]]%32;let ae=.6-A*A-R*R-Y*Y-ee*ee;ae<0?l=0:(ae*=ae,l=ae*ae*this._dot4(r[W],A,R,Y,ee));let m=.6-Et*Et-J*J-Ue*Ue-Ee*Ee;m<0?c=0:(m*=m,c=m*m*this._dot4(r[P],Et,J,Ue,Ee));let _=.6-be*be-Re*Re-ze*ze-Ve*Ve;_<0?d=0:(_*=_,d=_*_*this._dot4(r[O],be,Re,ze,Ve));let T=.6-Ye*Ye-mt*mt-vt*vt-k*k;T<0?f=0:(T*=T,f=T*T*this._dot4(r[ie],Ye,mt,vt,k));let D=.6-C*C-de*de-G*G-me*me;return D<0?p=0:(D*=D,p=D*D*this._dot4(r[K],C,de,G,me)),27*(l+c+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class Qn extends fs{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=t2(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new bn(this.width,this.height,{type:kn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new nn({defines:Object.assign({},Io.defines),uniforms:ni.clone(Io.uniforms),vertexShader:Io.vertexShader,fragmentShader:Io.fragmentShader,blending:dn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new If,this.normalMaterial.blending=dn,this.pdMaterial=new nn({defines:Object.assign({},Uo.defines),uniforms:ni.clone(Uo.uniforms),vertexShader:Uo.vertexShader,fragmentShader:Uo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new nn({defines:Object.assign({},Lo.defines),uniforms:ni.clone(Lo.uniforms),vertexShader:Lo.vertexShader,fragmentShader:Lo.fragmentShader,blending:dn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new nn({uniforms:ni.clone(ss.uniforms),vertexShader:ss.vertexShader,fragmentShader:ss.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:jo,blendDst:Ns,blendEquation:Hn,blendSrcAlpha:qo,blendDstAlpha:Ns,blendEquationAlpha:Hn}),this.blendMaterial=new nn({uniforms:ni.clone($l.uniforms),vertexShader:$l.vertexShader,fragmentShader:$l.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Mc,blendSrc:jo,blendDst:Ns,blendEquation:Hn,blendSrcAlpha:qo,blendDstAlpha:Ns,blendEquationAlpha:Hn}),this._fsQuad=new cl(null),this._originalClearColor=new St,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new tl,this.depthTexture.format=cs,this.depthTexture.type=ls,this.normalRenderTarget=new bn(this.width,this.height,{minFilter:Sn,magFilter:Sn,type:kn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Zf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Qn.OUTPUT.Off:break;case Qn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Qn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Qn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Qn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Qn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Qn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new s2,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){const h=o,u=a;s[(o*e+a)*4]=(t.noise(h,u)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(h+e,u)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(h,u+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(h+e,u+e)*.5+.5)*255}const r=new Qs(s,e,e,Pn,qn);return r.wrapS=Tn,r.wrapT=Tn,r.needsUpdate=!0,r}}Qn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const r2={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new St(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class $s extends fs{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Xe(e.x,e.y):new Xe(256,256),this.clearColor=new St(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new bn(r,o,{type:kn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const c=new bn(r,o,{type:kn});c.texture.name="UnrealBloomPass.h"+l,c.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(c);const d=new bn(r,o,{type:kn});d.texture.name="UnrealBloomPass.v"+l,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=r2;this.highPassUniforms=ni.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new nn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const h=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(h[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new Xe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ni.clone(ss.uniforms),this.blendMaterial=new nn({uniforms:this.copyUniforms,vertexShader:ss.vertexShader,fragmentShader:ss.fragmentShader,blending:Ho,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new St,this._oldClearAlpha=1,this._basic=new pn,this._fsQuad=new cl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Xe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this._fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[h].uniforms.direction.value=$s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=$s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[h];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new nn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Xe(.5,.5)},direction:{value:new Xe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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

		}`};class o2 extends fs{constructor(){super(),this.uniforms=ni.clone(zo.uniforms),this.material=new Df({name:zo.name,uniforms:this.uniforms,vertexShader:zo.vertexShader,fragmentShader:zo.fragmentShader}),this._fsQuad=new cl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Bt.getTransfer(this._outputColorSpace)===Wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Sc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===yc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ec?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ha?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Tc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===wc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===bc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class a2{constructor(e,t,n){const s=e.getSize(new Xe),r=new bn(Math.max(1,s.x),Math.max(1,s.y),{type:kn,depthBuffer:!0,samples:Math.min(4,e.capabilities.maxSamples||0)});this.composer=new Qx(e,r),this.renderPass=new e2(t,n),this.ao=new Qn(t,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=Qn.OUTPUT.Default,this.ao.blendIntensity=.4,this.ao.updateGtaoMaterial({radius:.46,distanceExponent:1.35,thickness:.23,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new $s(s,.1,.28,1.15),this.output=new o2;for(const o of[this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(o);this.size=new Xe,this.ratio=0}render(e,t,n,{ao:s=!0,bloom:r=!0,msaa:o=2,aoScale:a=.5}={}){const h=e.getSize(new Xe),u=e.getPixelRatio(),l=Math.min(o,e.capabilities.maxSamples||0);this.composer.renderTarget1.samples!==l&&(this.composer.renderTarget1.samples=l,this.composer.renderTarget2.samples=l,this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.ratio=0),(!h.equals(this.size)||this.ratio!==u||this.aoScale!==a)&&(this.aoScale=a,this.size.copy(h),this.ratio=u,this.composer.setPixelRatio(u),this.composer.setSize(h.x,h.y),this.ao.setSize(Math.max(1,Math.floor(h.x*u*a)),Math.max(1,Math.floor(h.y*u*a)))),this.renderPass.scene=t,this.renderPass.camera=n,this.ao.scene=t,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const c=[],d=this.ao.render;this.ao.render=function(...f){t.traverseVisible(p=>{var v,x;p.isMesh&&(p.name==="Cielo atmosférico · solo visual"||(Array.isArray(p.material)?p.material.some(g=>g.transparent||g.alphaTest>0):(v=p.material)!=null&&v.transparent||((x=p.material)==null?void 0:x.alphaTest)>0)||p.userData.visualOnly)&&(c.push(p),p.visible=!1)});try{return d.apply(this,f)}finally{for(const p of c)p.visible=!0;c.length=0}};try{this.composer.render()}finally{this.ao.render=d}}dispose(){var e;for(const t of[this.renderPass,this.ao,this.bloom,this.output])(e=t.dispose)==null||e.call(t);this.composer.dispose()}}const Kl=new Map;function No(i,e){let t=Math.imul(i+61,374761393)+Math.imul(e+97,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function Fn(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=i-n,o=e-s;r=r*r*(3-2*r),o=o*o*(3-2*o);const a=d=>(d%t+t)%t,h=No(a(n),a(s)),u=No(a(n+1),a(s)),l=No(a(n),a(s+1)),c=No(a(n+1),a(s+1));return(h+(u-h)*r)*(1-o)+(l+(c-l)*r)*o}function l2(i,e,t){if(i==="tile"){const n=Math.min(e%.25,.25-e%.25,t%.25,.25-t%.25);return Math.min(1,n/.009)*.8+Fn(e*16,t*16,16)*.025}return i==="asphalt"?.5+.16*(Fn(e*128,t*128,128)-.5)+.12*(Fn(e*64,t*64,64)-.5):i==="bark"?.5+.15*Math.sin(e*2*Math.PI*18+Fn(e*8,t*8,8)*2)+.12*Fn(e*64,t*8,8):i==="wood"?.5+.12*Math.sin(t*2*Math.PI*18+Fn(e*8,t*8,8)*1.7)+.04*Fn(e*32,t*32,32):i==="metal"?.5+.045*Fn(e*64,t*64,64)+.026*Math.sin(t*2*Math.PI*64):i==="plastic"?.5+.025*Fn(e*32,t*32,32):i==="fabric"?.5+.08*Math.sin(e*2*Math.PI*48)*Math.sin(t*2*Math.PI*48)+.05*Fn(e*16,t*16,16):.5+.2*(Fn(e*8,t*8,8)-.5)+.13*(Fn(e*32,t*32,32)-.5)+.06*(Fn(e*128,t*128,128)-.5)}function Ql(i,e,t){const n=new Qs(i,e,e);return n.wrapS=n.wrapT=Tn,n.repeat.set(t,t),n.magFilter=Bn,n.minFilter=Ti,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Jf(i){if(Kl.has(i))return Kl.get(i);const e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(e*e*4),r=new Uint8Array(e*e*4);for(let u=0;u<e;u++)for(let l=0;l<e;l++)t[u*e+l]=l2(i,l/e,u/e);const o=(u,l)=>t[(l+e)%e*e+(u+e)%e];for(let u=0;u<e;u++)for(let l=0;l<e;l++){const c=(u*e+l)*4,d=(o(l+1,u)-o(l-1,u))*2,f=(o(l,u+1)-o(l,u-1))*2,p=Math.hypot(d,f,1);n.set([Math.round(127.5*(1-d/p)),Math.round(127.5*(1-f/p)),Math.round(127.5*(1+1/p)),255],c);const v=Math.round(qs.clamp((i==="tile"?.62:i==="wood"?.66:i==="metal"?.4:i==="plastic"?.52:i==="fabric"?.9:i==="asphalt"?.78:.85)+(o(l,u)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([v,v,v,255],c);const x=Math.round(255*(.76+.24*qs.clamp(o(l,u),0,1)));r.set([x,x,x,255],c)}const a=i==="tile"?5:i==="fabric"?1:3,h={normal:Ql(n,e,a),rough:Ql(s,e,a),ao:Ql(r,e,a)};return Kl.set(i,h),h}function c2(i){var t,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(t=i.userData)!=null&&t.senatiAuthored)return null;if(["fabric","wood","metal","plastic","concrete","tile","asphalt","bark"].includes((n=i.userData)==null?void 0:n.senatiSurface))return i.userData.senatiSurface;if(i.metalness>=.45&&!i.map)return"metal";if(!i.map&&/madera|wood/i.test(i.name))return"wood";if(!i.map&&/pl[aá]stico|plastic/i.test(i.name))return"plastic";const e=i.map;return e?((s=e.image)==null?void 0:s.width)===128&&e.image.height===128&&e.repeat.x===3&&e.repeat.y===3&&i.roughness>=.85?"concrete":((r=e.image)==null?void 0:r.width)===256&&e.image.height===256&&e.repeat.x===5&&e.repeat.y===5?"tile":null:null}function u2(i,e,t,n){const s=t?Jf(e):null,r=s&&!n.normalMap?s.normal:n.normalMap,o=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===o||(i.normalMap=r,i.roughnessMap=o,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(e==="concrete"?.28:e==="tile"?.18:e==="metal"?.08:e==="plastic"?.07:e==="wood"?.16:.2),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const Hs=new Map,ec=new Map;function h2(i,e=3,t=3){const n=i+":"+e+":"+t;if(ec.has(n))return ec.get(n);const s=Jf(i),r=a=>{const h=a.clone();return h.repeat.set(e,t),h.needsUpdate=!0,h},o={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return ec.set(n,o),o}function f2(i,e,t=3,n=3){const s=h2(e,t,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.75,i.normalScale.setScalar(e==="asphalt"?.45:e==="concrete"?.23:e==="bark"?.3:.18),i.roughness=1,i.metalness=0,i.userData.senatiSurface=e,i.userData.senatiAuthored=!0,i}function d2(i="#0047BA"){return new Xn({color:i,metalness:.35,roughness:.32,clearcoat:.4,clearcoatRoughness:.22})}function p2(){if(Hs.has("office"))return Hs.get("office");const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#111820",e.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)e.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",e.fillRect(s*32+4,n*42+4,24,13),e.fillStyle="#202831",e.fillRect(s*32+6,n*42+21,20,17);const t=new mn(i);return t.colorSpace=Xt,t.wrapS=t.wrapT=Tn,Hs.set("office",t),t}function m2({color:i="#1e2d38",opacity:e=1,office:t=!0}={}){return new Xn({color:i,roughness:.2,metalness:.05,ior:1.46,reflectivity:.55,clearcoat:.48,clearcoatRoughness:.16,envMapIntensity:1.05,transparent:e<1,opacity:e,depthWrite:e===1,side:e<1?kt:pi,emissive:t?13030627:0,emissiveMap:t?p2():null,emissiveIntensity:t?.12:0})}function g2(i){const e="paint:"+i;return Hs.has(e)||Hs.set(e,new Xn({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),Hs.get(e)}const wh=new WeakMap,tc=new WeakMap;function x2(i){var n;if(tc.has(i))return tc.get(i);let e=i,t=!1;for(;e;){if((n=e.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){t=!0;break}e=e.parent}return tc.set(i,t),t}function v2(i,e){var u,l,c,d,f;if(!(e!=null&&e.isMeshStandardMaterial)&&!(e!=null&&e.isMeshBasicMaterial)||(u=e.userData)!=null&&u.senatiV20RenderMaterial||(l=e.userData)!=null&&l.senatiAuthored||e.transparent&&e.opacity<=.21)return null;const t=i.name||"",n=(c=e.color)==null?void 0:c.getHexString(),s=e.map;let r=i,o=!1,a=!1,h=!1;for(;r;){const p=r.name||"";o||(o=p.startsWith("Fachada larga")),a||(a=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(p)),h||(h=/^(Árbol de tronco|Palmera de tronco)/.test(p)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(t)?"letters":/^Luz de vestíbulo$/.test(t)?"lamp":/^Texto posterior completo$/.test(t)?"sign":/Mampara posterior| · ventana \d+$/.test(t)||o&&["2d434d","455860","5b727b","27333a"].includes(n)||e.isMeshPhysicalMaterial&&e.transparent&&e.opacity>.21&&!s?"glass":e.isMeshStandardMaterial&&((d=s==null?void 0:s.image)==null?void 0:d.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&e.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(t)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(t)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(t)?"tile":"concrete":((f=s==null?void 0:s.image)==null?void 0:f.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&e.roughness>=.8?"tile":h&&n==="75634d"?"bark":h&&["34633d","487a44","78a349","648c40"].includes(n)?"foliage":!s&&["253d42","2d434d","455860","5b727b","27333a"].includes(n)?"glass":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(t)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":a&&!s&&e.metalness===.25&&e.roughness===.4?"paint":null}function _2(i,e){var s;let t=wh.get(i);if(t||(t=new Map,wh.set(i,t)),t.has(e))return t.get(e);let n;if(["concrete","tile","asphalt","bark"].includes(e)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(f2(n,e,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),e==="concrete"&&(n.normalScale.setScalar(.16),n.aoMapIntensity=.38),e==="tile"&&(n.normalScale.setScalar(.18),n.aoMapIntensity=.42),i.map&&i.map.rotation)for(const o of["normalMap","roughnessMap","aoMap"]){const a=n[o].clone();a.rotation=i.map.rotation,a.center.copy(i.map.center),a.offset.copy(i.map.offset),a.needsUpdate=!0,n[o]=a}}else e==="glass"?(n=m2({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity,n.roughness=.23,n.envMapIntensity=1.12,n.clearcoat=.4,n.clearcoatRoughness=.18):e==="panel"?n=d2(i.color.clone()):e==="paint"?n=g2(i.color.getHexString().replace(/^/,"#")).clone():e==="foliage"?(n=i.clone(),n.roughness=.82,n.metalness=0,n.emissive.copy(i.color),n.emissiveIntensity=.075):e==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(e==="letters"||e==="lamp"||e==="sign")&&(n=new jt({color:i.color.clone(),map:i.map||null,roughness:e==="letters"?.25:.55,metalness:0,emissive:e==="lamp"?16768936:14412542,emissiveIntensity:e==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},t.set(e,n),n):i}function M2(i){if(!i.isMesh||Array.isArray(i.material)||!x2(i))return;const e=i.material,t=v2(i,e);t&&(i.material=_2(e,t))}const $f="senati3d.calidad-grafica",Kf="senati3d.resolucion-adaptativa",nc=new WeakMap,ul="senati3d.visual-fase1";function xc(){try{return iu(JSON.parse(su(ul,"{}")))}catch{return{}}}function Ah(i){return{...Dn(i).features}}function Rh(i,e,t){const n=Dn(i);return n.overrides=iu({...n.overrides,[e]:t}),n.features=Gr(n.key,n.overrides),Hr(ul,JSON.stringify(n.overrides)),n.context&&ru(n.context,n.key,{persist:!1}),{...n.features}}function S2(i){const e=Dn(i);return e.overrides={},Hr(ul,"{}"),e.context&&ru(e.context,e.key,{persist:!1}),{...e.features}}function F2(i,e=null){Dn(i).photo=e?Fx(e):null}function O2(i,e){Dn(i).interior=e}function y2({mobile:i=!1}={}){return i?"equilibrado":"alto"}function su(i,e){try{return localStorage.getItem(i)??e}catch{return e}}function Hr(i,e){try{localStorage.setItem(i,e)}catch{}}function Qf(){var i;return nu(su($f,y2({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function ed(){return su(Kf,"true")==="true"}function td(){return xc().ao??Gr(Qf()).ao}function E2(i,e){const t=Dn(i);t.overrides={...t.overrides,ao:!!e,...e?{post:!0}:{}},t.features=Gr(t.key,t.overrides),t.postFailed=!1,Hr(ul,JSON.stringify(t.overrides))}function Dn(i){return nc.has(i)||nc.set(i,{key:"alto",adaptive:1,auto:ed(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,overrides:xc(),features:Gr("alto",xc()),contact:td(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),nc.get(i)}function ka(i,e){const t=i.getSize(new Xe),n=Ux(Ci[e.key],window.devicePixelRatio||1,t.x,t.y,e.auto?e.adaptive:1)*e.features.resolution,s=Math.max(.55,n);Math.abs(s-i.getPixelRatio())>.015&&i.setPixelRatio(s),e.lastDpr=s}function b2(i,e,t){const n=e.preview?"preview":"campus";if(e.environments??(e.environments={}),!e.environments[n])try{e.environments[n]=qx(i,e.preview)}catch(s){console.warn("IBL no disponible",s)}e.environment=e.environments[n]??null}function T2(i,e,t){const n=Ci[e.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,o=new Set;t.traverseVisible(a=>{var h;if(!(!a.isMesh||!a.material)){M2(a);for(const u of Array.isArray(a.material)?a.material:[a.material]){if(!u||r.has(u))continue;r.add(u);const l=c2(u);let c=e.materialState.get(u);if((h=u.userData)!=null&&h.senatiAuthored){c||(c={authored:!0,normalMap:u.normalMap,roughnessMap:u.roughnessMap,aoMap:u.aoMap,roughness:u.roughness},e.materialState.set(u,c));const d=n.bump?c.normalMap:null,f=n.bump?c.roughnessMap:null,p=n.bump?c.aoMap:null;(u.normalMap!==d||u.roughnessMap!==f||u.aoMap!==p)&&(u.normalMap=d,u.roughnessMap=f,u.aoMap=p,u.roughness=n.bump?c.roughness:.85,u.needsUpdate=!0)}l&&!c&&(c={kind:l,normalMap:u.normalMap,roughnessMap:u.roughnessMap,normalScale:u.normalScale.clone(),roughness:u.roughness},e.materialState.set(u,c)),c&&!c.authored&&u2(u,c.kind,n.bump,c);for(const d of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const f=u[d];if(!f||f.isRenderTargetTexture||o.has(f))continue;o.add(f);const p=Math.min(s,n.anisotropy);f.anisotropy!==p&&(f.anisotropy=p,f.needsUpdate=!0)}}}})}function B2(i,e="day"){const{renderer:t,scene:n}=i,s=Dn(t),r=Object.hasOwn(Oa,e)?e:"day";s.climate=r,s.autoClimate=e==="auto",s.climateContext=i,s.cycleStart=performance.now(),s.lastClimate=-1/0,Yf(n,s,r,s.preview),s.environmentBase=Ci[s.key].environment;const o=gc(r);s.currentClimate&&!s.preview&&!s.autoClimate?s.climateTransition={from:s.currentClimate,to:o,start:performance.now()}:(s.climateTransition=null,Ba(i,s,o)),t.shadowMap.needsUpdate=!0}function ru(i,e,{persist:t=!0}={}){var l,c,d;const{renderer:n,sun:s,scene:r,shadowRadius:o=54}=i,a=nu(e),h=Ci[a],u=Dn(n);if(u.context=i,u.key=a,u.adaptive=1,u.lastScan=-1/0,u.preview=o<10,u.features=Gr(a,u.overrides),u.postFailed=!1,n.outputColorSpace=Xt,n.toneMapping=Ha,n.toneMappingExposure=h.exposure,n.shadowMap.enabled=u.features.shadows,n.shadowMap.type=_c,n.shadowMap.autoUpdate=!1,s){s.castShadow=u.features.shadows;const f=n.capabilities.maxTextureSize||4096,p=Math.max(512,Math.min(h.shadow,f));(s.shadow.mapSize.x!==p||s.shadow.mapSize.y!==p)&&((l=s.shadow.map)==null||l.dispose(),s.shadow.map=null,s.shadow.mapSize.set(p,p)),jx(s,u.preview,o),s.shadow.needsUpdate=!0}u.features.reflections&&b2(n,u),r.environment=u.features.reflections?((c=u.environment)==null?void 0:c.texture)??null:null,Yf(r,u,u.climate,u.preview),u.environmentBase=h.environment,r.environmentIntensity=h.environment*(((d=u.currentClimate)==null?void 0:d.environment)??Oa[u.climate].environment),ka(n,u),n.shadowMap.needsUpdate=!0,t&&Hr($f,a);for(const f of u.controlSync||[])f();return a}function w2(i,e){const t=Dn(i);t.auto=!!e,t.adaptive=1,Hr(Kf,String(t.auto)),ka(i,t)}function k2(i,e,t){const n=Dn(i);n.weatherOutside=t,n.weatherScene=e}function V2(i,e,t){var p,v,x,g,S,b,y;const n=Dn(i),s=performance.now(),r=Ci[n.key],o=Math.min(.05,Math.max(0,(s-(n.lastWeatherFrame??s))/1e3));if(n.lastWeatherFrame=s,(p=n.sky)!=null&&p.visible&&n.sky.material.uniforms.time&&(n.sky.material.uniforms.time.value=s/1e3),n.climateContext){const z=!n.preview&&((v=n.interior)==null?void 0:v.call(n))===!0?1:0;if(n.interiorBlend=(n.interiorBlend||0)+(z-(n.interiorBlend||0))*Math.min(1,o*3),s-n.lastClimate>=80){if(n.autoClimate&&!n.preview)Bx(n.climateContext,n,(s-n.cycleStart)/1e3);else if(n.climateTransition){const I=Math.min(1,(s-n.climateTransition.start)/1400);Ba(n.climateContext,n,jf(n.climateTransition.from,n.climateTransition.to,I*I*(3-2*I))),I===1&&(n.climateTransition=null)}else n.interior&&n.currentClimate&&Math.abs((n.lastInteriorBlend??-1)-n.interiorBlend)>.005&&(Ba(n.climateContext,n,n.currentClimate),n.lastInteriorBlend=n.interiorBlend);n.lastClimate=s}}const a=n.climate==="rain"&&!n.autoClimate&&!n.preview&&n.weatherScene===e&&((x=n.weatherOutside)==null?void 0:x.call(n))&&n.features.particles>0&&!((g=n.photo)!=null&&g.hideParticles);a&&!n.rain&&(n.rain=kx(),e.add(n.rain.mesh)),n.rain&&(n.rain.mesh.visible=!!a,a&&n.rain.update(o,t.position,n.features.particles));const h=!a&&!n.preview&&n.weatherScene===e&&((S=n.weatherOutside)==null?void 0:S.call(n))&&n.features.particles>0&&!((b=n.photo)!=null&&b.hideParticles);if(h&&!n.motes&&(n.motes=Vx(),e.add(n.motes.mesh)),n.motes&&(n.motes.mesh.visible=!!h,h&&n.motes.update(s,t.position,Math.ceil(n.features.particles/5))),n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=zx(n.adaptive,n.fps),ka(i,n)),n.stats)){const z=i.getDrawingBufferSize(new Xe);n.stats.textContent=n.fps+" FPS · "+z.x+" × "+z.y+" px · escala "+Math.round(n.adaptive*100)+"%"}s-n.lastScan>=3500&&(T2(i,n,e),ka(i,n),n.lastScan=s);const u=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%u===0&&(i.shadowMap.needsUpdate=!0);const l=n.features.post&&(n.features.ao||n.features.bloom)&&!n.postFailed&&!n.preview&&n.adaptive>=.79&&t.isPerspectiveCamera,c=i.toneMappingExposure,d=t.fov;n.photo&&(i.toneMappingExposure=n.photo.exposure,t.isPerspectiveCamera&&(t.fov=n.photo.fov,t.updateProjectionMatrix()));let f=!1;try{if(l)try{n.post||(n.post=new a2(i,e,t)),n.post.render(i,e,t,{ao:n.features.ao,bloom:n.features.bloom,msaa:r.msaa,aoScale:n.key==="ultra"?.7:.5}),f=n.features.ao}catch(z){n.postFailed=!0,(y=n.post)==null||y.dispose(),n.post=null,console.warn("Oclusión desactivada:",z),i.setRenderTarget(null),i.render(e,t)}else i.render(e,t)}finally{n.photo&&(i.toneMappingExposure=c,t.isPerspectiveCamera&&(t.fov=d,t.updateProjectionMatrix()))}return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:f,quality:n.key,features:{...n.features},calls:i.info.render.calls,triangles:i.info.render.triangles}}function G2({container:i,renderer:e,sun:t,scene:n,shadowRadius:s=54,onChange:r}){const o={renderer:e,sun:t,scene:n,shadowRadius:s};let a=Qf();const h=document.createElement("label");h.className="graphics-quality-control",h.htmlFor="senati-graphics-quality";const u=document.createElement("span");u.className="graphics-quality-title",u.textContent="Calidad visual · FASE 1";const l=document.createElement("select");l.id="senati-graphics-quality",l.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[S,b]of Object.entries(Ci)){const y=document.createElement("option");y.value=S,y.textContent=b.label,l.append(y)}const c=document.createElement("small");c.className="graphics-quality-caption",c.textContent="Iluminación estilizada, PBR, reflejos y calidad configurable en vivo.";const d=document.createElement("label");d.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const f=document.createElement("input");f.type="checkbox",f.checked=ed(),d.append(f,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const p=document.createElement("label");p.style.cssText=d.style.cssText;const v=document.createElement("input");v.type="checkbox",v.checked=td(),v.id="senati-contact-visual",p.append(v,document.createTextNode("Oclusión ambiental · GTAO"));const x=document.createElement("small");x.className="graphics-quality-caption",x.textContent="Midiendo FPS · objetivo 60",Dn(e).stats=x,h.append(u,l,c,x),i&&(i.append(h,d,p),R2(i,e,{excludeAO:!0})),v.addEventListener("change",()=>E2(e,v.checked));const g=S=>(a=ru(o,S),l.value=a,v.checked=Dn(e).features.ao,r&&r(a),a);return l.addEventListener("change",()=>g(l.value)),f.addEventListener("change",()=>w2(e,f.checked)),g(a),{select:l,apply:g,get value(){return a}}}let Fo=null;function A2(){if(typeof document>"u")return null;if(Fo)return Fo;const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");if(!e)return null;e.fillStyle="#e8edf3",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)e.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",e.fillRect(s+2,n+2,60,60),e.fillStyle="rgba(255,255,255,0.17)",e.fillRect(s+3,n+3,58,2);e.strokeStyle="rgba(74,97,123,.19)",e.lineWidth=2;for(let n=0;n<=256;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();const t=new mn(i);return t.colorSpace=Xt,t.wrapS=t.wrapT=Tn,t.repeat.set(5,5),t.anisotropy=8,Fo=t,Fo}function R2(i,e,{excludeAO:t=!1}={}){var h;const n=document.createElement("details");n.className="graphics-quality-control";const s=document.createElement("summary");s.textContent="Ajustes gráficos avanzados",n.append(s);const r=[];for(const[u,l]of[["shadows","Sombras dinámicas"],["reflections","Reflejos ambientales"],["particles","Partículas y lluvia"],["post","Posprocesamiento"],["ao","Oclusión ambiental"],["bloom","Brillo suave"]]){if(u==="ao"&&t)continue;const c=document.createElement("label"),d=document.createElement("input");c.style.cssText="display:flex;gap:7px;align-items:center;font-size:11px",d.type="checkbox",d.onchange=()=>Rh(e,u,d.checked),c.append(d,document.createTextNode(l)),n.append(c),r.push(()=>{d.checked=!!Ah(e)[u]})}for(const[u,l,c,d,f]of[["resolution","Escala manual",.65,1,.05],["cycle","Duración ciclo (s)",60,1800,60]]){const p=document.createElement("label"),v=document.createElement("input"),x=document.createElement("small");p.textContent=l,v.type="range",v.min=c,v.max=d,v.step=f,v.oninput=()=>{x.textContent=v.value},v.onchange=()=>Rh(e,u,Number(v.value)),p.append(v,x),n.append(p),r.push(()=>{v.value=Ah(e)[u],x.textContent=v.value})}const o=document.createElement("button");o.type="button",o.textContent="Restaurar valores del perfil",o.onclick=()=>{S2(e),a()},n.append(o);const a=()=>r.forEach(u=>u());return((h=Dn(e)).controlSync??(h.controlSync=[])).push(a),n.addEventListener("toggle",a),n.addEventListener("focusin",a),i.append(n),a(),n}const zt=(i,e=.77,t=0)=>new jt({color:i,roughness:e,metalness:t});function xt(i,e,t,n,s,r,o,a,h=!0){const u=new Je(new Yn(Math.max(.005,e),Math.max(.005,t),Math.max(.005,n)),a);return u.position.set(s,r,o),u.castShadow=h,u.receiveShadow=!0,i.add(u),u}function ui(i,e,t,n,s){const r=new $(...e),o=new $(...t),a=o.clone().sub(r),h=new Je(new Qt(n*.87,n,a.length(),10),s);return h.position.copy(r).add(o).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new $(0,1,0),a.normalize()),h.castShadow=!0,i.add(h),h}function Ki(i,e,t,n,s,r){const o=new hi;s.forEach(([u,l],c)=>c?o.lineTo(-u,l):o.moveTo(-u,l)),o.closePath();const a=new wi(o,{depth:n-t,bevelEnabled:!1});a.rotateY(Math.PI/2),a.translate(t,0,0);const h=new Je(a,r);return h.name=e,h.castShadow=h.receiveShadow=!0,i.add(h),h}function Va(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,o],a)=>a?i.lineTo(r,o):i.moveTo(r,o)),i.closePath(),i.fill(),i.restore()}function Ch(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#f0efec",e.fillRect(0,0,128,128);let t=812;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let r=0;r<2100;r++)e.fillStyle=r%3===0?"#ffffff60":"#60564c23",e.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new mn(i);return s.colorSpace=Xt,s.wrapS=s.wrapT=Tn,s.repeat.set(3,3),s}function Oo(i,{width:e,height:t,x:n,y:s,z:r,rotation:o=0,color:a,lines:h=[]}){const u=document.createElement("canvas");u.width=1600,u.height=Math.min(1600,Math.max(140,Math.round(1600*t/e)));const l=u.getContext("2d"),c=u.width,d=u.height;if(a&&(l.fillStyle=a,l.fillRect(0,0,c,d)),l.textBaseline="middle",h.length){const x=d*.135;Va(l,c*.14,d*.16,x),l.fillStyle="white",l.font=`800 ${x}px Arial`,l.textAlign="left",l.fillText("SENATI",c*.23,d*.16,c*.68),l.font=`600 ${d*.087}px Arial`,h.forEach((g,S)=>l.fillText(g,c*.095,d*(.35+.109*S),c*.83))}else Va(l,c*.25,d*.5,d*.7),l.fillStyle="white",l.font=`900 ${d*.92}px Arial`,l.textAlign="center",l.fillText("SENATI",c*.56,d*.51,c*.61);const f=new mn(u);f.colorSpace=Xt;const p=new pn({map:f,transparent:!a,depthWrite:!!a}),v=new Je(new rn(e,t),p);return v.position.set(n,s,r),v.rotation.y=o,i.add(v),v}function C2({shell:i,envelope:e,structure:t,roof:n,width:s,depth:r,levelHeight:o,levels:a,front:h,back:u,walkBounds:l,facadeColor:c,signColor:d}){const f=ue=>ue*s/56,p=ue=>ue*r/38,v=o*a,x=s*(27.8/34),g=f(1.15),S=g-x/2,b=g+x/2,y=zt(c,.91),z=zt(new St(c).lerp(new St("#d5d0c7"),.3),.87);y.map=z.map=Ch();const I=zt("#242c2e",.94),q=zt("#a8aba9",.56,.25),F=zt("#d4d9da",.4,.38),A=zt("#e5e7e7",.74),R=zt(d,.65),Y=zt(new St(d).multiplyScalar(.64),.7),ee=["#2d434d","#455860","#5b727b","#27333a"].map(ue=>zt(ue,.29,.13)),re=new Xn({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:kt}),fe=new jt({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),oe=[],ve=p(6.2),Fe=ve/a,pe=.6,we=(ue,Ke)=>(ue>0?h:u)+ue*(p(.14)+ve*(1-Ke/v)),Le=(ue,Ke)=>we(ue,Ke*o)-ue*Fe*.4,je=(ue,Ke)=>Le(ue,Ke)+ue*.45,Pe=ue=>b-ue*pe;xt(e,x,.48,r-2.4,g,-.18,0,z);for(const ue of[1,-1]){const Ke=new Tt;Ke.name=ue>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add(Ke);const rt=15;for(let se=0;se<a;se++){const M=se*o,L=Le(ue,se),Z=Pe(se),B=Z-S,w=(S+Z)/2,j=B/rt,Q=M+o*.52,he=o*.42;xt(Ke,B,o,.5,w,M+o/2,L-ue*.25,I),xt(Ke,B,o*.3,.34,w,M+o*.15,L+ue*.13,z),xt(Ke,B,o*.26,.62,w,M+o*.87,L+ue*.14,y);for(let Se=0;Se<rt;Se++){const Ie=S+j*(Se+.5),Ge=ee[(se*3+Se*7+(ue>0?0:2))%ee.length];xt(Ke,j-.085,he,.05,Ie,Q,L+ue*.03,Ge,!1),xt(Ke,.045,he,.11,Ie+j/2-.025,Q,L+ue*.07,q,!1),xt(Ke,j-.04,.055,.11,Ie,Q+he*.26,L+ue*.07,q,!1),(Se+se)%3===0&&xt(Ke,.038,he*.74,.085,Ie,Q-he*.11,L+ue*.065,q,!1);for(const We of[.33,.66])xt(Ke,.03,he,.05,Ie-j/2+j*We,Q,L+ue*.06,I,!1)}for(const Se of[Q-he/2,Q+he/2])xt(Ke,B,.075,.2,w,Se,L+ue*.06,q,!1);for(let Se=0;Se<=5;Se++){const Ie=S+B*Se/5,Ge=L+ue*.27,We=L+ue*.3;Ki(t,"Contrafuerte escalonado",Ie-f(.38),Ie+f(.38),[[Ge-.48,M],[Ge+.48,M],[We+.25,M+o*.74],[We-.25,M+o*.74]],y)}for(const[Se,Ie]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(Ie!==se)continue;const Ge=S+j*(Se+.5),We=M+o*.3+.25;xt(Ke,.88,.49,.36,Ge,We,L+ue*.11,A);const et=new Je(new Qt(.17,.17,.024,14),I);et.rotation.x=Math.PI/2,et.position.set(Ge-.13,We,L+ue*.3),Ke.add(et);for(let ut=0;ut<4;ut++)xt(Ke,.19,.018,.026,Ge+.22,We-.12+.08*ut,L+ue*.3,q,!1)}}const $e=Le(ue,a-1)+ue*.1,ot=Pe(a-1),qe=(ot-S)*.97,gt=(S+ot)/2,Ze=Math.min(5.6,o*1.45),ye=v+Ze/2+.17;xt(i,qe,Ze,.28,gt,ye,$e,R),Oo(i,{width:qe-.16,height:Ze-.14,x:gt,y:ye,z:$e+ue*.151,rotation:ue>0?0:Math.PI,color:d});for(let se=0;se<10;se++){const M=gt+(se/9-.5)*qe*.94;xt(i,.09,.27,.13,M,v+.14,$e,I),ui(i,[M,v+.08,$e-ue*1.2],[M,ye+.18,$e-ue*.15],.028,I)}const _e=zt("#7d848a",.62,.3);for(const se of[gt-qe/2+.08,gt+qe/2-.08]){const M=$e-ue*p(3.6),L=$e-ue*.16;Ki(i,"Armazón lateral del letrero",se-.05,se+.05,[[M,v+.2],[L,v+.2],[L,ye+Ze/2]],_e);for(const Z of[.33,.66])ui(i,[se,v+.2,M+(L-M)*Z],[se,v+.2+(Ze+.1)*Z,M+(L-M)*Z],.055,I)}const Ne=je(ue,0)+ue*.3;oe.push({x0:S,x1:b,z0:Math.min(ue>0?h:u,Ne),z1:Math.max(ue>0?h:u,Ne)})}const He=l.left,it=Math.min(He-f(4),S-f(.12)),Ce=p(-3.25),le=p(10.6),ce=le-Ce,De=(Ce+le)/2,Me=p(-.75),Ae=Math.min(1.32,ce*.113),st=Math.min(3.2,o*.67),Et=o*1.29,J=Et-.29,Ue=Ae*2+Math.min(.85,ce*.067),Ee=Me-Ue/2,be=Me+Ue/2,Re=we(-1,0),ze=we(1,0),Ve=zt(new St(c).multiplyScalar(.79),.94);Ve.map=y.map,Ve.color.set(c).multiplyScalar(.92);const Ye=zt(new St(d).multiplyScalar(.58),.72),mt=[[Re,0],[Ce,0],[Ce,v+.21],[Math.min(Ce-p(2),we(-1,v)-p(.16)),v+.21]],vt=[[le,0],[ze,0],[Math.max(le+p(1.8),we(1,v-o*.82)+p(.16)),v-o*.82],[le,v-o*.82]];Ki(e,"Muro lateral de concreto junto a la entrada",it,He+.1,mt,Ve),Ki(e,"Volumen inclinado a la derecha de la entrada",it,He+.1,vt,Ve),oe.push({x0:it,x1:He,z0:Re,z1:Ce},{x0:it,x1:He,z0:le,z1:ze});const k=new Tt;k.name="Entrada principal · plaza lateral",k.position.set(He,0,Me),k.rotation.y=-Math.PI/2,i.add(k);const C=new Tt;C.name="Puerta principal de vidrio de dos hojas",k.add(C);const de=[];for(const ue of[-1,1]){const Ke=new Tt;Ke.name=ue<0?"Hoja izquierda":"Hoja derecha",Ke.position.x=ue*Ae,C.add(Ke),de.push(Ke);const rt=-ue*(Ae-.027)/2,$e=Ae-.035;xt(Ke,$e-.075,st-.11,.043,rt,st/2,0,re,!1);for(const qe of[-1,1])xt(Ke,.047,st,.071,rt+qe*$e/2,st/2,0,F,!1);for(const qe of[.035,st-.025])xt(Ke,$e,.054,.071,rt,qe,0,F,!1);xt(Ke,$e-.087,.29,.015,rt,1.08,.027,fe,!1);const ot=-ue*(Ae-.16);ui(Ke,[ot,.93,.075],[ot,1.3,.075],.018,F);for(const qe of[.96,1.27])xt(Ke,.028,.025,.063,ot,qe,.05,F,!1)}function G(){de[0].rotation.y=-Math.PI*.49,de[1].rotation.y=Math.PI*.49}G();const me=Ue/2-Ae;for(const ue of[-1,1])xt(C,me-.035,st,.049,ue*(Ae+me/2),st/2,0,re,!1),xt(C,.063,J,.094,ue*Ue/2,J/2,0,F,!1),xt(C,.061,st,.097,ue*(Ae+.04),st/2,0,F,!1);const ne=J-st;xt(C,Ue,ne,.06,0,st+ne/2,0,re,!1);for(let ue=1;ue<4;ue++)xt(C,.052,ne,.1,-Ue/2+Ue*ue/4,st+ne/2,.01,F,!1);for(let ue=0;ue<=3;ue++)xt(C,Ue,.055,.1,0,st+ne*ue/3,.01,F,!1);const Be=Math.min(.53,ne*.29);xt(C,2*Ae,Be,.075,0,st+Be/2+.09,.058,Y);{const ue=2*Ae-.045,Ke=Be-.03,rt=Oo(C,{width:ue,height:Ke,x:0,y:st+Be/2+.09,z:.099,color:d}),$e=rt.material.map.image,ot=$e.getContext("2d"),qe=$e.width,gt=qe*Ke/ue;ot.save(),ot.scale(1,$e.height/gt),ot.fillStyle=d,ot.fillRect(0,0,qe,gt),Va(ot,qe*.17,gt*.5,gt*.68),ot.fillStyle="#fff",ot.textAlign="left",ot.textBaseline="middle",ot.font=`800 ${gt*.62}px Arial`,ot.fillText("SENATI",qe*.34,gt*.53,qe*.58),ot.restore(),rt.material.map.needsUpdate=!0}const E=be+.045,N=le-E,W=E+N*.5,P=Math.min(1.05,N*.085),O=Et-.22,ie=O*.6,K=new Tt;K.name="Muro azul y directorio de escuelas",i.add(K);const ae=He-Math.min(f(2.3),He-it-1),m=He+.1-ae,_=ae+m/2;xt(K,m,O,W-P/2-E,_,O/2,(E+W-P/2)/2,Ye),xt(K,m,O,le-W-P/2,_,O/2,(le+W+P/2)/2,Ye),xt(K,m,ie,P,_,ie/2,W,Ye),xt(K,.09,O-ie,P,ae+.55,(ie+O)/2,W,I),oe.push({x0:ae,x1:He,z0:E,z1:le}),xt(K,.28,O,Ee-Ce,He-.04,O/2,(Ee+Ce)/2,y);const T=(W-P/2-E)*.91;Oo(K,{width:T,height:O*.69,x:ae-.014,y:O*.6,z:E+T*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const D=He-it,V=new Tt;V.name="Vuelos, barandas y paños azules del lateral",e.add(V);const U=[Et,o*1.72,o*3.52];for(const ue of U){if(ue>=v-.55||ue===Et)continue;if(ue>o*2.5){const qe=D-.9;xt(V,qe,.3,ce,He+.1-qe/2,ue,De,Ve),xt(V,qe,.055,ce,He+.1-qe/2,ue-.18,De,Ye);continue}const Ke=Et-.22,rt=ue-.2,$e=it+.3;xt(V,He+.1-$e,rt-Ke,ce,(He+.1+$e)/2,(rt+Ke)/2,De,y),xt(V,He+.1-$e,.07,ce,(He+.1+$e)/2,Ke-.03,De,A);const ot=$e+.08;for(const qe of[rt+.32,rt+.55])ui(V,[ot,qe,Ce+.12],[ot,qe,le-.12],.024,F);for(let qe=0;qe<=16;qe++){const gt=Ce+.12+(ce-.24)*qe/16;ui(V,[ot,rt,gt],[ot,rt+.58,gt],.027,F)}}const X=o*1.72-.2,H=Math.min(v-.55,o*3.52-.33);if(H>X){const ue=H-X,Ke=(H+X)/2,rt=W-P/2-E,$e=le-(W+P/2);xt(V,.3,ue,rt,He-.22,Ke,E+rt/2,Ye),xt(V,.3,ue,$e,He-.22,Ke,le-$e/2,Ye),xt(V,.09,ue,P,He+.03,Ke,W,I);const ot=E-Ce,qe=zt(new St(c).multiplyScalar(.4),.95);xt(V,.12,ue,ot,He+.05,Ke,Ce+ot/2,qe);const gt=Math.min(1.3,D-.4),Ze=4,ye=M=>Ce+ot*M/Ze,_e=M=>X+ue*M/Ze,Ne=[[Ce,X],[E,X]];for(let M=Ze-1;M>=0;M--)Ne.push([ye(M+1),_e(M+1)],[ye(M),_e(M+1)]);Ki(V,"Escalera de concreto pegada a la pared sobre la puerta",He+.1-gt,He+.1,Ne,zt(new St(c).multiplyScalar(.5),.95));const se=zt(new St(c).lerp(new St("#e4e0d8"),.35),.97);se.map=y.map;for(let M=1;M<=Ze;M++){const L=(ye(M)+ye(M-1))/2,Z=ot/Ze;xt(V,gt+.22,.1,Z+.08,He+.1-(gt+.22)/2,_e(M)+.05,L,se,!1),xt(V,.1,.26,Z,He+.1-gt-.12,_e(M)-.1,L,zt(new St(c).multiplyScalar(.62),.95),!1),xt(V,.05,ue/Ze-.3,Z-.04,He+.1-gt-.1,_e(M)-.28-(ue/Ze-.3)/2,L,A,!1)}}xt(V,.24,v-H,ce,He+.06,(v+H)/2,De,y);for(const ue of[o*3.98,o*4.62]){if(ue>=v-.65)continue;const Ke=12,rt=ce/Ke,$e=o*.3;for(let ot=0;ot<Ke;ot++){const qe=Ce+(ot+.5)*rt;xt(V,.085,$e,rt-.05,He-.25,ue,qe,ee[ot%ee.length],!1),xt(V,.12,$e,.055,He-.29,ue,qe+rt/2,A,!1)}for(const ot of[-1,1])xt(V,.14,.08,ce,He-.3,ue+ot*$e/2,De,A,!1)}te();function te(){const ue=new Tt;ue.name="Fachada SENATI · volúmenes de la referencia",i.add(ue);const Ke=zt("#d9dcda",.78),rt=zt("#b4b8b6",.85),$e=He-it,ot=o*1.02,qe=v-ot/2+.4,gt=$e+1.35,Ze=He-gt/2+.1;xt(ue,gt,ot,ce*.97,Ze,qe,De,Ke);for(let Q=1;Q<12;Q++)xt(ue,.025,ot-.12,.05,Ze-gt/2-.012,qe,De+ce*.97*(Q/12-.5),rt,!1);const ye=v-o*.82;Ki(ue,"Cierre superior del paño derecho",He+.9,He+1.25,[[le,ye-.1],[we(1,ye),ye-.1],[we(1,v),v+.2],[le,v+.2]],y);const _e=Math.min(p(3.5),ce*.27),Ne=v+o*.86,se=He+.8,M=it-1.45,L=Ve.clone();L.color.multiplyScalar(1.08),xt(ue,se-M,Ne+1.35,_e,(se+M)/2,(Ne-1.35)/2,le+_e/2-.12,L),oe.push({x0:M,x1:it,z0:le-.12,z1:le+_e-.12});for(let Q=0;Q<6;Q++){const he=Ce-p(2.6)+Q*(ce+p(1.6))/6;ui(ue,[it+.35,v,he],[it+.35,v+1.55,he],.03,F),xt(ue,.22,.24,.3,it+.28,v+1.6,he,A)}const Z=Math.min(p(2.7),ce*.2),B=o*1.18,w=.55,j=(Q,he,Se,Ie,Ge,We,et,ut)=>{const _t=Oo(ue,{width:he,height:Se,x:Ie,y:Ge,z:We,rotation:et,color:ut}),wt=_t.material.map.image,bt=wt.getContext("2d"),ht=wt.width,yt=ht*Se/he;bt.save(),bt.scale(1,wt.height/yt),bt.fillStyle=ut,bt.fillRect(0,0,ht,yt),Va(bt,ht*.22,yt*.075,ht*.17),bt.fillStyle="#fff",bt.textAlign="left",bt.textBaseline="middle",bt.font=`800 ${ht*.14}px Arial`,bt.fillText("SENATI",ht*.35,yt*.075,ht*.55),bt.textAlign="center",bt.font=`800 ${ht*.13}px Arial`,Q.forEach((Mt,dt)=>bt.fillText(Mt,ht*.5,yt*(.18+.095*dt),ht*.9)),bt.fillStyle="#35b8e8",bt.fillRect(ht*.08,yt*.43,ht*.84,yt*.012);for(let Mt=0;Mt<7;Mt++)bt.fillRect(ht*.12,yt*(.5+.06*Mt),ht*(.76-.07*(Mt%3)),yt*.009);bt.restore(),_t.material.map.needsUpdate=!0,_t.name="Banderola · "+Q.join(" ");const xe={x:Math.sin(et),z:Math.cos(et)},Qe={x:Math.cos(et),z:-Math.sin(et)},ft=xt(ue,he+.1,Se+.1,.12,Ie-xe.x*.07,Ge,We-xe.z*.07,F);ft.rotation.y=et;for(const Mt of[-.32,.32])for(const dt of[-.3,.3]){const Pt=Ie+Qe.x*he*dt,At=We+Qe.z*he*dt;ui(ue,[Pt-xe.x*.12,Ge+Se*Mt,At-xe.z*.12],[Pt-xe.x*w,Ge+Se*Mt,At-xe.z*w],.035,F)}};j(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],Z,B,it-w,B/2+.62,Ce-Z/2-p(.35),-Math.PI/2,"#0b3f9c"),j(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,$e*.8),B*.9,it+(He-it)*.42,B*.45+.62,Ce+w,0,"#0a6f9e")}const ge=1.35,Te=-.012,ke=we(-1,0)-.86,nt=we(1,0)+.86,Ct=(ue,Ke,rt,$e,ot,qe,gt=Te)=>{const Ze=xt(i,rt-Ke,ge+gt,ot-$e,(Ke+rt)/2,(gt-ge)/2,($e+ot)/2,qe);Ze.name=ue};Ct("Relleno de la base",He,b+.3,ke+.2,nt-.2,y,-.4),Ct("Base del paño izquierdo",it+.02,He,ke+.2,Ce,y),Ct("Base del paño derecho",it+.02,He,le,nt-.2,y);for(const[ue,Ke]of[[ke-.08,ke+.22],[nt-.22,nt+.08]])Ct("Muro azul de la base",it,b+.55,ue,Ke,R,.1);Ct("Muro azul del extremo",b+.25,b+.55,ke+.22,nt-.22,R,.1);for(let ue=0;ue<a;ue++){const Ke=Le(-1,ue)-.2,rt=Le(1,ue)+.2,$e=Pe(ue);xt(e,.43,o,rt-Ke,$e+.115,ue*o+o/2,(Ke+rt)/2,y),xt(e,.9,o*.26,rt-Ke+.5,$e+.1,ue*o+o*.87,(Ke+rt)/2,y)}const ct=(()=>{const ue=new Tt;ue.name="Posterior V17 · volúmenes y portal abierto",e.add(ue);const Ke=b,rt=lt=>Ke+f(lt),$e=p,ot=v,qe=o,gt=zt("#eaeae4",.78),Ze=zt("#f3f4f0",.66),ye=zt("#BFA78F",.91),_e=zt("#8A7B6E",.96),Ne=Ch();ye.map=_e.map=Ne,ye.bumpMap=_e.bumpMap=Ne,ye.bumpScale=.045,_e.bumpScale=.035;const se=zt("#0047AB",.62),M=zt("#162631",.26,.23),L=zt("#17467A",.21,.2),Z=new Xn({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:kt}),B=(lt,Ht,Jt,ln,cn,un,An,Rn,Zn=!0)=>{const li=xt(ue,Jt-Ht,cn-ln,An-un,(Ht+Jt)/2,(ln+cn)/2,(un+An)/2,Rn,Zn);return li.name=lt,li},w=(lt,Ht,Jt,ln,cn,un,An,Rn)=>{const Zn=B(lt,Ht,Jt,ln,cn,un,An,Rn);return cn>1&&oe.push({x0:Ht,x1:Jt,z0:un,z1:An}),Zn},j=rt(10),Q=j-4,he=Q-.24,Se=j-.7,Ie=Se-1.35,Ge=j+3.2,We=$e(-14.6);for(const lt of[1,-1]){const Ht=lt>0?$e(14.65):We,Jt=we(lt,0),ln=we(lt,ot),cn=lt>0?Ie-.18:Q;Ki(ue,lt>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",rt(-4.1),cn,[[Ht,0],[Jt,0],[ln,ot+.12],[Ht,ot+.12]],ye),oe.push({x0:rt(-4.1),x1:cn,z0:Math.min(Ht,Jt),z1:Math.max(Ht,Jt)})}w("Aleta azul SENATI",rt(-.2),Ie,0,ot+2.85,$e(12.7),$e(15.05),se);function et({name:lt,x0:Ht,x1:Jt,y0:ln,y1:cn,z0:un,z1:An,winY0:Rn,winY1:Zn,count:li,gap:Xi,material:Ln,glass:ms=M}){const mi=Jt-.24,uu=(An-un)/li;B(lt+" · fondo",Ht,mi,ln,cn,un,An,Ln),B(lt+" · antepecho",mi,Jt,ln,Rn,un,An,Ln),B(lt+" · dintel",mi,Jt,Zn,cn,un,An,Ln);for(let Zr=0;Zr<li;Zr++){const dl=un+Zr*uu,hu=dl+uu,fu=dl+Xi/2,du=hu-Xi/2;B(lt+" · machón",mi,Jt,Rn,Zn,dl,fu,Ln),B(lt+" · ventana "+(Zr+1),mi+.025,mi+.065,Rn+.035,Zn-.035,fu+.035,du-.035,ms,!1),B(lt+" · machón",mi,Jt,Rn,Zn,du,hu,Ln)}}const ut=$e(6.9),_t=$e(12.2);for(let lt=0;lt<2;lt++)et({name:"Bloque blanco inferior N"+(lt+1),x0:rt(.05),x1:Se,y0:lt*qe,y1:(lt+1)*qe,z0:ut,z1:_t,winY0:lt*qe+qe*.3,winY1:lt*qe+qe*.72,count:1,gap:(_t-ut)*.58,material:gt});oe.push({x0:rt(.05),x1:Se,z0:ut,z1:_t});const wt=$e(.65),bt=$e(12.55),ht=ot-.13,yt=ot-qe*1.85;et({name:"Voladizo superior blanco",x0:rt(-.85),x1:Ge,y0:yt,y1:ht,z0:wt,z1:bt,winY0:yt+qe*.47,winY1:yt+qe*.88,count:7,gap:(bt-wt)/7*.48,material:gt}),B("Sofito del gran voladizo blanco",j,Ge-.015,yt-.1,yt-.008,wt,bt,Ze),B("Paño oscuro bajo voladizo blanco",rt(.1),Ie-.28,2*qe,yt-.11,ut,_t,M);for(const lt of[2*qe+.11,2*qe+.61])B("Baranda de bloque blanco",Se-.1,Se-.055,lt,lt+.045,ut,_t,F,!1);for(let lt=ut+.12;lt<_t;lt+=.9)B("Poste de baranda de bloque blanco",Se-.12,Se-.045,2*qe,2*qe+.66,lt,lt+.045,F,!1);for(let lt=1;lt<7;lt++)B("Junta de revestimiento blanco",Ge+.002,Ge+.008,yt+qe*.91,ht-.08,wt+(bt-wt)*lt/7-.009,wt+(bt-wt)*lt/7+.009,Ze,!1);const xe=$e(-9.65),Qe=$e(-1.1),ft=(xe+Qe)/2,Mt=Qe-xe,dt=Math.min(qe*2-.18,ot*.45),Pt=j+.55,At=Pt-3.5,Gt=rt(.65),Ot=p(.56),Vt=$e(-10.65),$t=$e(.6);w("Jamba estructural posterior derecha",rt(-.25),j,0,dt,Vt,xe-Ot,ye),w("Jamba estructural posterior izquierda",rt(-.25),j,0,dt,Qe+Ot,$t,ye);for(const[lt,Ht,Jt]of[["derecha",xe-Ot,xe],["izquierda",Qe,Qe+Ot]])w("Marco blanco lateral "+lt,Gt,Pt,0,dt+.38,Ht,Jt,Ze);B("Gran marquesina de concreto",At-.65,Pt+.22,dt,dt+.55,xe-Ot,Qe+Ot,ye),B("Sofito blanco del portal",At-.65,Pt+.2,dt-.065,dt-.008,xe-Ot,Qe+Ot,Ze,!1),B("Cielo raso del portal",Gt,At-.65,dt-.09,dt,xe,Qe,gt),B("Pavimento del vestíbulo",Gt,Pt+.22,-.09,.035,xe-Ot,Qe+Ot,gt,!1);const Kt=[.035,Math.min(2.5,dt*.32),dt*.53,dt*.765,dt-.025],In=Mt/4;for(let lt=0;lt<4;lt++)for(let Ht=0;Ht<4;Ht++){const Jt=xe+Ht*In,ln=Jt+In,cn=Kt[lt]+.055,un=Kt[lt+1]-.055,An=B("Mampara posterior "+(lt+1)+"×"+(Ht+1),At-.035,At+.015,cn,un,Jt+.055,ln-.055,lt===0?Z:lt===1&&Ht%2===0?L:Ht===1?M:L,!1);lt===0&&[1,2].includes(Ht)&&(An.name+=" · hoja corrediza")}for(let lt=0;lt<=4;lt++)B("Montante aluminio",At+.025,At+.13,Kt[0],dt,xe+In*lt-.045,xe+In*lt+.045,F,!1);for(const lt of Kt)B("Travesaño aluminio",At+.025,At+.13,lt-.035,lt+.035,xe,Qe,F,!1);for(const lt of[ft-.22,ft+.22])B("Tirador de puerta",At+.15,At+.22,.92,1.52,lt-.027,lt+.027,F,!1);B("Carril de puertas corredizas",At-.12,At+.2,Kt[1]-.045,Kt[1]+.045,xe+In,Qe-In,F,!1),B("Fondo del vestíbulo posterior",Gt,Gt+.2,0,dt-.09,xe,Qe,zt("#364954",.85),!1);const nr=new pn({color:"#fff4d9"});for(const lt of[ft-In,ft,ft+In])B("Luz de vestíbulo",Gt+.55,At-.8,dt-.15,dt-.11,lt-.12,lt+.12,nr,!1);const ds=dt+.55,hl=Math.max(ds+.9,ot-qe*1.72);B("Cuerpo beige del logotipo SENATI",rt(-.3),j,ds,hl,Vt,$t,ye),B("Remate vertical del cuerpo central",rt(-.3),j,hl,ot,Vt,$t,ye);const Wr=$e(-14.6),Xr=Vt;w("Zócalo del ala posterior derecha",rt(-.3),Q,0,qe,Wr,Xr,ye);for(let lt=1;lt<a;lt++){const Ht=lt*qe,Jt=(lt+1)*qe,ln=he-lt*.1;et({name:"Concreto escalonado alto "+lt,x0:rt(-.3),x1:ln,y0:Ht,y1:Jt,z0:Wr,z1:Xr,winY0:Ht+qe*.27,winY1:Ht+qe*.66,count:2,gap:(Xr-Wr)*.07,material:ye,glass:lt===a-2?L:M}),B("Fascia de concreto "+lt,ln,Q,Jt-.21,Jt,Wr,Xr,_e)}for(let lt=ds+qe;lt<ot-.2;lt+=qe)B("Junta horizontal de concreto",j+.003,j+.009,lt,lt+.023,Vt+.05,$t-.05,_e,!1);function ou(lt,Ht,Jt,ln,cn,un,An=[]){const Rn=new hi;Ht.forEach(([Xi,Ln],ms)=>ms?Rn.lineTo(Xi*cn,Ln*un):Rn.moveTo(Xi*cn,Ln*un)),Rn.closePath();for(const Xi of An){const Ln=new Na;Xi.forEach(([ms,fl],mi)=>mi?Ln.lineTo(ms*cn,fl*un):Ln.moveTo(ms*cn,fl*un)),Ln.closePath(),Rn.holes.push(Ln)}const Zn=new wi(Rn,{depth:.1,bevelEnabled:!1});Zn.rotateY(Math.PI/2);const li=new Je(Zn,Ze);li.position.set(j+.035,ln,Jt),li.name=lt,li.castShadow=!0,ue.add(li)}const ir=hl-ds,nd=ds+ir*.7,id=Math.min(p(2.7),ir*.56),sd=ir*.44;ou("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],ft,nd,id,sd);const rd={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},od=Math.min(p(6.8),Mt*.83),au=od/7.1,ad=Math.min(qe*.45,ir*.27);[..."SENATI"].forEach((lt,Ht)=>ou("Letra "+lt,rd[lt].map(([Jt,ln])=>[Jt-.5,ln-.5]),ft+(2.5-Ht)*au*1.18,ds+ir*.245,au,ad,lt==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const sr=$e(-15.1),rr=$e(12.25),ps=Math.min(2.65,qe*.73),qr=ot+.4+ps/2,jr=j+.35,lu=rr-sr;B("Cartel azul posterior completo",jr-.22,jr,qr-ps/2,qr+ps/2,sr,rr,se);const wn=document.createElement("canvas");wn.width=3072,wn.height=Math.round(wn.width*ps/lu);const Pi=wn.getContext("2d");Pi.fillStyle="#0047AB",Pi.fillRect(0,0,wn.width,wn.height),Pi.fillStyle="#fff",Pi.font=`700 ${Math.floor(wn.height*.38)}px Arial`,Pi.textBaseline="middle",Pi.textAlign="center",Pi.fillText("Excelencia en",wn.width/2,wn.height*.28,wn.width*.93),Pi.fillText("Formación Tecnológica",wn.width/2,wn.height*.72,wn.width*.93);const cu=new mn(wn);cu.colorSpace=Xt;const Yr=new Je(new rn(lu-.06,ps-.06),new pn({map:cu}));Yr.name="Texto posterior completo",Yr.rotation.y=Math.PI/2,Yr.position.set(jr+.018,qr,(sr+rr)/2),ue.add(Yr);for(const lt of[sr+.3,rr-.3,(sr+rr)/2])ui(ue,[rt(.7),ot+.18,lt],[jr-.23,qr-ps*.34,lt],.09,q);return oe.push({x0:rt(-.25),x1:At+.03,z0:xe,z1:Qe}),{baseX:rt(-.35),frontX:Math.max(Pt+.22,Se,j),lowFace:Se,logoFace:j,cantFace:Ge,wingFace:Q,blueFace:Ie,doorX:At,doorZ:ft,doorZ0:xe,doorZ1:Qe,z0:we(-1,0),z1:we(1,0),leftBlockZ:$e(9.5)}})(),tt=He-.06,Dt=b+1.35;return xt(n,Dt-tt,.45,Le(1,a-1)-Le(-1,a-1)+1,(tt+Dt)/2,v+.15,(Le(1,a-1)+Le(-1,a-1))/2,z),{entry:{side:"left",x:He,z:Me,halfWidth:Ae,frontZ:h,approach:{x:it-f(6.6),z:Me,yaw:-Math.PI/2}},entranceLayout:{westX:it,blueX:ae,recessStart:Ce,recessEnd:le,blueStart:E,doorX:He,doorZ:Me,halfWidth:Ae},rightBoundary:b+.7,obstacles:oe,rear:ct,setDoorOpen:G}}function Ph({shell:i,envelope:e,roof:t,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const o of[i,e])o.traverse(a=>{a.isMesh&&a.userData.originalMaterial&&(a.material=s==="transparente"?a.userData.ghostMaterial:a.userData.originalMaterial)});i.visible=s!=="estructura",e.visible=s!=="estructura",n.visible=s!=="exterior",t.visible=!!r&&s!=="estructura"}function P2(i,e,t){const n=r=>({...r,x0:e(r.x0),x1:e(r.x1),z0:t(r.z0),z1:t(r.z1)}),s=r=>({...r,x:e(r.x),xMin:e(r.xMin),xMax:e(r.xMax),zTop:t(r.zTop),zBottom:t(r.zBottom),...r.accessZ===void 0?{}:{z:t(r.z),accessZ:t(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:e(r.x),z:t(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function H2(i,{width:e=pc,depth:t=mc,levelHeight:n=xx,levels:s=6,mode:r="exterior",roofVisible:o=!1,facadeColor:a="#988e83",signColor:h="#1251cb"}={}){const u=new Tt;u.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(u);const{x:l,z:c}=vx(e,t);u.scale.set(1,1,1);const d=G=>G*l,f=G=>G*c,p=P2(Ei,d,f),v=Xf.map(G=>({...G,x0:d(G.x0),x1:d(G.x1),z0:f(G.z0),z1:f(G.z1)})),x=yx.map(G=>({...G,x:d(G.x),z:f(G.z)})),g=Sx.map(G=>({axis:G.axis,x0:d(G.x0),x1:d(G.x1),z0:f(G.z0),z1:f(G.z1)})),S=Ex.map(G=>({...G,x:d(G.x),xMin:d(G.xMin),xMax:d(G.xMax),zTop:f(G.zTop),zBottom:f(G.zBottom)})),b=eu.map(G=>({...G,x:d(G.x),xMin:d(G.xMin),xMax:d(G.xMax),z:f(G.z),zTop:f(G.zTop),zBottom:f(G.zBottom),accessZ:f(G.accessZ)})),y=b[0],z=Mx.map(G=>({...G,x0:d(G.x0),x1:d(G.x1),z0:f(G.z0),z1:f(G.z1)})),I=new Tt;I.name="Fachada",u.add(I);const q=new Tt;q.name="Soportes inclinados visibles",u.add(q);const F=new Tt;F.name="Muros envolventes",u.add(F);const A=new Tt;A.name="Losas esquemáticas (no verificadas)",u.add(A);const R=new Tt;R.name="Azotea",u.add(R);const Y=new Tt;Y.name="Acceso y entorno referencial",u.add(Y);const ee=zt(h,.48),re=new Xn({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:kt}),fe=n*s,oe={left:d(-13.02*56/34),right:d(14.48*56/34),back:f(-8.7*38/20),front:f(8.7*38/20)},ve=Math.max(t/2-2.2,oe.front+.2),Fe=Math.min(-t/2+1.16,oe.back-.2),pe=C2({shell:I,envelope:F,structure:q,roof:R,width:e,depth:t,levelHeight:n,levels:s,front:ve,back:Fe,walkBounds:oe,facadeColor:a,signColor:h}),we=new jt({color:16777215,roughness:.82,map:A2()}),Le=zt(5268851,.58,.26),je=zt(15001835,.63),Pe=zt(15921386,.88),He=zt(16317179,.43),it=zt(9727050,.77);zt(4685223,.73);const Ce=zt(5465979,.34,.62),le=new Tt;le.name="Dos escaleras · comunicación vertical",A.add(le);const ce=new Tt;ce.name="Ascensor didáctico · cabina y puertas",A.add(ce);const De=[],Me=Array.from({length:s},()=>[]),Ae=.12,st=n-.17,Et=[...S.map(G=>({x0:G.xMin,x1:G.xMax,z0:G.zTop,z1:G.zBottom})),...b.map(G=>({x0:G.xMin,x1:G.xMax,z0:G.zTop,z1:G.zBottom}))];function J(G,me){const ne=p.atrium,Be={x0:ne.x0,x1:ne.x1,z0:ne.z0,z1:ne.z1},E=me?[...Et,Be,...Math.abs(G-n)<.001?p.stairs.map(P=>({x0:P.xMin,x1:P.xMax,z0:P.zTop,z1:P.zBottom})):[]]:[],N=[oe.left,oe.right,...me?E.flatMap(P=>[P.x0,P.x1]):[]].sort((P,O)=>P-O),W=[oe.back,oe.front,...me?E.flatMap(P=>[P.z0,P.z1]):[]].sort((P,O)=>P-O);for(let P=0;P<N.length-1;P++)for(let O=0;O<W.length-1;O++){const ie=N[P],K=N[P+1],ae=W[O],m=W[O+1],_=(ie+K)/2,T=(ae+m)/2;me&&E.some(D=>_>D.x0&&_<D.x1&&T>D.z0&&T<D.z1)||K-ie<.01||m-ae<.01||xt(A,K-ie,.15,m-ae,_,G,(ae+m)/2,we,!1)}}const Ue=(G,me,ne,Be,E,N=st)=>{Be-ne>.04&&xt(G,Ae,N,Be-ne,me,E+N/2,(ne+Be)/2,Pe,!1)},Ee=(G,me,ne,Be,E,N=st)=>{Be-ne>.04&&xt(G,Be-ne,N,Ae,(ne+Be)/2,E+N/2,me,Pe,!1)};function be(G,me="#24527a"){const ne=document.createElement("canvas");ne.width=1024,ne.height=192;const Be=ne.getContext("2d");Be.fillStyle=me,Be.fillRect(0,0,ne.width,ne.height),Be.fillStyle="#fff",Be.textAlign="center",Be.textBaseline="middle",Be.font="bold 79px Arial",Be.fillText(G,512,96,996);const E=new mn(ne);return E.colorSpace=Xt,new pn({map:E,side:kt})}function Re(G,me,ne,Be,E=2.7,N="#24527a",W=.06){const P=new Je(new rn(E,.36),be(me,N));P.rotation.x=-Math.PI/2,P.position.set(ne,W,Be),G.add(P)}function ze(G,me,ne,Be){const E=.72*l,N=2*E-.04,W=new Tt;W.position.set(me.x-E+.02,Be,me.z),G.add(W),xt(W,N,2.4,.052,N/2,1.22,0,me.kind==="bathroom"?Pe:re,!1),xt(W,.04,2.4,.07,N-.02,1.22,0,Ce,!1),De.push({floor:ne,id:me.id,label:me.label,x:me.x,z:me.z,side:"z",pivot:W,rotation:(me.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:E}),Ee(G,me.z,me.x-E,me.x+E,Be+2.44,Math.max(.05,st-2.44))}function Ve(G,me,ne,Be,E,N){const W=N("#506573",.58,.26);function P(O,ie,K,ae){E(G,O,1.05,ie,K,Be+.6,ae,W,!1),ne.push({x0:K-O/2,x1:K+O/2,z0:ae-ie/2,z1:ae+ie/2})}for(const O of me){for(const ie of[O.xMin-.07,O.xMax+.07])P(.1,O.zBottom-O.zTop,ie,(O.zTop+O.zBottom)/2);P(O.xMax-O.xMin+.2,.1,O.x,O.zBottom+.07)}}function Ye(G,me,ne,Be,E,N,W,P,O){const ie=P("#f7f8f4",.34),K=P("#b8d7db",.67),ae=P("#e0e7e8",.81),m=P("#7a8994",.45,.35);function _(T,D,V,U,X,H,te){W(G,T,D,V,U,E+X,H,te,!1),Be.push({x0:U-T/2,x1:U+T/2,z0:H-V/2,z1:H+V/2})}for(const T of me){const D=(T.x0+T.x1)/2,V=(T.z0+T.z1)/2,U=T.x1-T.x0,X=T.z1-T.z0,H=T.side==="upper"?-1:1,te=H<0?T.z0:T.z1;W(G,U-.16,.018,X-.16,D,E+.09,V,K,!1),O(G,T.label,D,V,Math.min(U-.3,3.2),"#17677b",E+.113);const ge=te-H*.83;for(const Te of[-U*.24,U*.24]){const ke=D+Te;_(.48,.39,.66,ke,.25,ge,ie),_(.48,.44,.22,ke,.65,ge+H*.25,ie),W(G,.44,.045,.46,ke,E+.48,ge-H*.05,ie,!1)}_(.1,2.02,Math.min(2,X*.27),D,1.02,te-H*Math.min(1,X*.135),ae);for(const Te of[V-.55,V+.55]){const ke=T.x0+.43;_(.64,.1,.78,ke,.82,Te,ie),_(.28,.65,.26,ke,.41,Te,ie),W(G,.045,.19,.045,ke-.16,E+.96,Te,m,!1)}W(G,.035,.8,1.65,T.x0+.07,E+1.49,V,m,!1)}for(const T of ne){for(const D of[T.xMin-.075,T.xMax+.075])_(.12,N-.17,T.zBottom-T.zTop,D,(N-.17)/2,(T.zTop+T.zBottom)/2,ae);O(G,T.name,T.x,T.zBottom+.85,3.25,"#20684b",E+.101),O(G,"ESCALERA / SALIDA",T.x,T.zTop-.85,3.1,"#20684b",E+.101)}}for(let G=0;G<s;G++){const me=G*n;J(me,G!==0);const ne=new Tt;ne.name=`Planta ${G+1} · salas, pasillos, dos escaleras y ascensor`,A.add(ne);const Be=G===0?p.rooms:v,E=G===0?p.bathrooms:z,N=G===0?p.stairs:S,W=G===0?p.elevators:b;for(const P of G===0?p.walls:g)P.axis==="z"?Ee(ne,P.z0,P.x0,P.x1,me):Ue(ne,P.x0,P.z0,P.z1,me),Me[G].push({x0:Math.min(P.x0,P.x1)-.11,x1:Math.max(P.x0,P.x1)+.11,z0:Math.min(P.z0,P.z1)-.11,z1:Math.max(P.z0,P.z1)+.11});for(const P of W)Me[G].push({x0:P.xMin-.12,x1:P.xMin+.12,z0:P.zTop-.12,z1:P.zBottom+.12},{x0:P.xMax-.12,x1:P.xMax+.12,z0:P.zTop-.12,z1:P.zBottom+.12},{x0:P.xMin-.12,x1:P.xMax+.12,z0:P.zTop-.12,z1:P.zTop+.12},{x0:P.xMin-.12,x1:P.xMax+.12,z0:P.zBottom-.12,z1:P.zBottom+.12});for(const P of G===0?p.doors:x)ze(ne,P,G,me);G!==0&&Ye(ne,E,N,Me[G],me,n,xt,zt,Re);for(const P of Be){const O=(P.x0+P.x1)/2,ie=(P.z0+P.z1)/2;if(G!==0&&Re(ne,`${G+1} · ${P.label}`,O,ie,Math.min(2.8,P.x1-P.x0-.2),"#2e5680",me+.09),P.pcs){const K=O+(P.side==="lower"?-1.7*l:0),ae=P.z0+.75;xt(ne,Math.min(1.6,P.x1-P.x0-.22),.8,.07,K,me+1.69,P.z0+.18,He,!1),xt(ne,1.05,.08,.56,K,me+.78,ae,it);for(const m of[-.44,.44])xt(ne,.07,.74,.45,K+m,me+.39,ae,it,!1);Me[G].push({x0:K-.525,x1:K+.525,z0:ae-.28,z1:ae+.28})}}G!==0&&Re(ne,"GALERÍA · PISO "+(G+1),0,f(5.55),4.1,"#246a61",me+.092),G===1&&Ve(ne,p.stairs,Me[G],me,xt,zt);for(const P of W){Re(ne,P.id.toUpperCase(),P.x,P.accessZ+.2,1.85,"#126f7a",me+.075);const O=new Je(new rn(1.65,.4),be(P.id.toUpperCase()+" · "+(G+1),"#125b71"));O.position.set(P.x,me+2.9,P.zBottom+.08),ne.add(O)}}wx({parent:A,levelHeight:n,levels:s,X:d,Z:f,floorWallBoxes:Me,put:xt,mat:zt});for(const[G,me,ne]of[...p.stairs.map(Be=>[Be,0,Math.min(1,s-1)]),...S.map(Be=>[Be,1,s-1])]){const E=(G.zBottom-G.zTop)/21;for(let N=me;N<ne;N++)for(let W=0;W<21;W++){const P=(W+1)*n/21,O=G.zBottom-(W+.5)*E;if(xt(le,G.xMax-G.xMin-.16,.13,E+.02,G.x,N*n+P-.06,O,je,!1),W%4===0)for(const ie of[G.xMin+.1,G.xMax-.1])ui(le,[ie,N*n+P+.06,O],[ie,N*n+P+1.03,O],.019,Le)}for(let N=me;N<ne;N++)for(const W of[G.xMin+.1,G.xMax-.1])ui(le,[W,N*n+1.11,G.zBottom],[W,(N+1)*n+1.11,G.zTop],.03,Le)}for(const[G,me,ne]of[...p.elevators.map(Be=>[Be,0,1]),...b.map(Be=>[Be,1,s])]){if(ne<=me)continue;const Be=(ne-me)*n,E=(me+ne)*n/2;for(const N of[G.xMin,G.xMax])xt(ce,.11,Be,G.zBottom-G.zTop,N,E,(G.zBottom+G.zTop)/2,Ce,!1);xt(ce,G.xMax-G.xMin,Be,.11,G.x,E,G.zTop,Ce,!1);for(let N=me;N<ne;N++){const W=N*n;for(const P of[G.x-.5,G.x+.5])xt(ce,.96,2.48,.07,P,W+1.28,G.zBottom,re,!1);xt(ce,G.xMax-G.xMin,.12,.08,G.x,W+2.57,G.zBottom,Ce,!1),xt(ce,.14,.38,.1,G.xMax+.12,W+1.35,G.zBottom+.22,ee,!1)}}function mt(G,me,ne){const Be=De.find(E=>E.floor===G&&E.id===me);return Be?(Be.open=!!ne,Be.pivot.rotation.y=Be.open?Be.rotation:0,!0):!1}const vt=S,k=y,C={left:d(-8.7*56/34),right:d(8.45*56/34),back:f(-3.15*38/20),front:f(2.3*38/20)},de=Lx(Y,{width:e,depth:t*1.14,signColor:h,entrance:pe.entranceLayout,buildingObstacles:pe.obstacles,rear:pe.rear});for(const G of[I,F])G.traverse(me=>{if(me.isMesh&&me.material){if(me.position.y>fe+.45)return;me.userData.originalMaterial=me.material;const ne=me.material.clone();ne.transparent=!0,ne.opacity=.2,ne.depthWrite=!1,me.userData.ghostMaterial=ne}});return Ph({shell:I,envelope:F,roof:R,interior:A,mode:r,roofVisible:o}),{root:u,roof:R,shell:I,envelope:F,interior:A,structure:q,environment:Y,campus:de,footprint:{left:oe.left,right:pe.rightBoundary,back:Fe,front:ve},classroomDoors:De,setClassroomDoorOpen:mt,classroomBounds:C,scaleX:l,scaleZ:c,width:e,depth:t,setDoorOpen:pe.setDoorOpen,entry:pe.entry,stairs:vt[1],staircases:vt,elevator:k,elevators:b,rooms:v,bathrooms:z,ground:p,roomsByFloor:G=>G===0?p.rooms:v,stairsByFloor:G=>G===0?p.stairs:G===1?[...p.stairs,...S]:S,elevatorsByFloor:G=>G===0?p.elevators:b,firstFloorWalls:Me[0],floorWallBoxes:Me,firstFloorIsEV52:!0,walkBounds:{left:oe.left,right:oe.right,back:oe.back,front:oe.front},setMode(G,me){Ph({shell:I,envelope:F,roof:R,interior:A,mode:G,roofVisible:me})}}}export{vx as $,Ha as A,ri as B,St as C,Rp as D,Jd as E,Gc as F,Tt as G,Tp as H,Yn as I,us as J,Gn as K,Sc as L,Xn as M,hi as N,wi as O,On as P,ol as Q,Cp as R,xf as S,Nr as T,mn as U,$ as V,mx as W,pn as X,fn as Y,Zt as Z,Tn as _,_c as a,I2 as a0,Tx as a1,Qt as a2,Vr as a3,il as a4,Bi as a5,Xc as a6,gx as a7,k2 as a8,U2 as a9,Sf as aa,Xd as ab,_f as ac,Ei as ad,Xf as ae,ru as af,O2 as ag,ed as ah,td as ai,Qf as aj,Ah as ak,L2 as al,R2 as am,w2 as an,E2 as ao,F2 as ap,Kc as aq,Lp as ar,ld as as,cd as at,Ks as au,Pp as av,Br as aw,jn as ax,Xt as b,Oi as c,kt as d,qs as e,xx as f,mc as g,pc as h,Xe as i,z2 as j,N2 as k,Of as l,G2 as m,jt as n,Je as o,Ip as p,B2 as q,V2 as r,Nt as s,vn as t,yf as u,Hc as v,rn as w,Dp as x,H2 as y,Ys as z};
