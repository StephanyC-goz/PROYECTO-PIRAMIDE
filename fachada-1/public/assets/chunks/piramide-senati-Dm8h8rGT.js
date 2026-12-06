/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pd={ROTATE:0,DOLLY:1,PAN:2},md={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Hh=0,bl=1,Wh=2,Ol=1,Bl=2,ji=3,$i=0,qn=1,un=2,Gn=0,Os=1,ma=2,El=3,Tl=4,kl=5,wi=100,Xh=101,qh=102,jh=103,Yh=104,pr=200,Zh=201,Jh=202,$h=203,ga=204,xa=205,va=206,Kh=207,_a=208,Qh=209,ef=210,tf=211,nf=212,sf=213,rf=214,Ma=0,Sa=1,ya=2,ks=3,ba=4,Ea=5,Ta=6,wa=7,dc=0,of=1,af=2,ls=0,Vl=1,Gl=2,Hl=3,pc=4,Wl=5,Xl=6,ql=7,jl=300,Vs=301,Gs=302,no=303,Aa=304,po=306,Qn=1e3,ys=1001,Ra=1002,ei=1003,cf=1004,qr=1005,Mi=1006,ha=1007,cs=1008,Ri=1009,Yl=1010,Zl=1011,yr=1012,mc=1013,bs=1014,Ai=1015,Si=1016,gc=1017,xc=1018,Hs=1020,Jl=35902,$l=35899,Kl=1021,Ql=1022,li=1023,br=1026,Ws=1027,vc=1028,_c=1029,eu=1030,Mc=1031,Sc=1033,Zr=33776,Jr=33777,$r=33778,Kr=33779,Ca=35840,Pa=35841,Da=35842,Ia=35843,La=36196,za=37492,Ua=37496,Na=37808,Fa=37809,Oa=37810,Ba=37811,ka=37812,Va=37813,Ga=37814,Ha=37815,Wa=37816,Xa=37817,qa=37818,ja=37819,Ya=37820,Za=37821,Ja=36492,$a=36494,Ka=36495,Qa=36283,ec=36284,tc=36285,nc=36286,lf=3200,uf=3201,mo=0,hf=1,as="",xn="srgb",Es="srgb-linear",io="linear",_n="srgb",zs=7680,wl=519,ff=512,df=513,pf=514,tu=515,mf=516,gf=517,xf=518,vf=519,ic=35044,_f=35048,Al="300 es",ki=2e3,so=2001;class Ts{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let wu=1234567;const xr=Math.PI/180,ro=180/Math.PI;function Ji(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]+"-"+Jn[e&255]+Jn[e>>8&255]+"-"+Jn[e>>16&15|64]+Jn[e>>24&255]+"-"+Jn[t&63|128]+Jn[t>>8&255]+"-"+Jn[t>>16&255]+Jn[t>>24&255]+Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]).toLowerCase()}function Kt(i,e,t){return Math.max(e,Math.min(t,i))}function nu(i,e){return(i%e+e)%e}function gd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function xd(i,e,t){return i!==e?(t-i)/(e-i):0}function Qr(i,e,t){return(1-t)*i+t*e}function vd(i,e,t,n){return Qr(i,e,1-Math.exp(-t*n))}function _d(i,e=1){return e-Math.abs(nu(i,e*2)-e)}function Md(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Sd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function yd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function bd(i,e){return i+Math.random()*(e-i)}function Ed(i){return i*(.5-Math.random())}function Td(i){i!==void 0&&(wu=i);let e=wu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wd(i){return i*xr}function Ad(i){return i*ro}function Rd(i){return(i&i-1)===0&&i!==0}function Cd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Pd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Dd(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),h=o(t/2),u=r((e+n)/2),c=o((e+n)/2),l=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*c,h*l,h*f,a*u);break;case"YZY":i.set(h*f,a*c,h*l,a*u);break;case"ZXZ":i.set(h*l,h*f,a*c,a*u);break;case"XZX":i.set(a*c,h*p,h*d,a*u);break;case"YXY":i.set(h*d,a*c,h*p,a*u);break;case"ZYZ":i.set(h*p,h*d,a*c,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Oi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Er={DEG2RAD:xr,RAD2DEG:ro,generateUUID:Ji,clamp:Kt,euclideanModulo:nu,mapLinear:gd,inverseLerp:xd,lerp:Qr,damp:vd,pingpong:_d,smoothstep:Md,smootherstep:Sd,randInt:yd,randFloat:bd,randFloatSpread:Ed,seededRandom:Td,degToRad:wd,radToDeg:Ad,isPowerOfTwo:Rd,ceilPowerOfTwo:Cd,floorPowerOfTwo:Pd,setQuaternionFromProperEuler:Dd,normalize:Sn,denormalize:Oi};class Ze{constructor(e=0,t=0){Ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Kt(this.x,e.x,t.x),this.y=Kt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Kt(this.x,e,t),this.y=Kt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Dr{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let h=n[s+0],u=n[s+1],c=n[s+2],l=n[s+3];const f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(a===0){e[t+0]=h,e[t+1]=u,e[t+2]=c,e[t+3]=l;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=_;return}if(l!==_||h!==f||u!==d||c!==p){let v=1-a;const m=h*f+u*d+c*p+l*_,S=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){const N=Math.sqrt(b),L=Math.atan2(N,m*S);v=Math.sin(v*L)/N,a=Math.sin(a*L)/N}const y=a*S;if(h=h*v+f*y,u=u*v+d*y,c=c*v+p*y,l=l*v+_*y,v===1-a){const N=1/Math.sqrt(h*h+u*u+c*c+l*l);h*=N,u*=N,c*=N,l*=N}}e[t]=h,e[t+1]=u,e[t+2]=c,e[t+3]=l}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],h=n[s+1],u=n[s+2],c=n[s+3],l=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+c*l+h*d-u*f,e[t+1]=h*p+c*f+u*l-a*d,e[t+2]=u*p+c*d+a*f-h*l,e[t+3]=c*p-a*l-h*f-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,h=Math.sin,u=a(n/2),c=a(s/2),l=a(r/2),f=h(n/2),d=h(s/2),p=h(r/2);switch(o){case"XYZ":this._x=f*c*l+u*d*p,this._y=u*d*l-f*c*p,this._z=u*c*p+f*d*l,this._w=u*c*l-f*d*p;break;case"YXZ":this._x=f*c*l+u*d*p,this._y=u*d*l-f*c*p,this._z=u*c*p-f*d*l,this._w=u*c*l+f*d*p;break;case"ZXY":this._x=f*c*l-u*d*p,this._y=u*d*l+f*c*p,this._z=u*c*p+f*d*l,this._w=u*c*l-f*d*p;break;case"ZYX":this._x=f*c*l-u*d*p,this._y=u*d*l+f*c*p,this._z=u*c*p-f*d*l,this._w=u*c*l+f*d*p;break;case"YZX":this._x=f*c*l+u*d*p,this._y=u*d*l+f*c*p,this._z=u*c*p-f*d*l,this._w=u*c*l-f*d*p;break;case"XZY":this._x=f*c*l-u*d*p,this._y=u*d*l-f*c*p,this._z=u*c*p+f*d*l,this._w=u*c*l+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],h=t[9],u=t[2],c=t[6],l=t[10],f=n+a+l;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-h)*d,this._y=(r-u)*d,this._z=(o-s)*d}else if(n>a&&n>l){const d=2*Math.sqrt(1+n-a-l);this._w=(c-h)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+u)/d}else if(a>l){const d=2*Math.sqrt(1+a-n-l);this._w=(r-u)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(h+c)/d}else{const d=2*Math.sqrt(1+l-n-a);this._w=(o-s)/d,this._x=(r+u)/d,this._y=(h+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,h=t._y,u=t._z,c=t._w;return this._x=n*c+o*a+s*u-r*h,this._y=s*c+o*h+r*a-n*u,this._z=r*c+o*u+n*h-s*a,this._w=o*c-n*a-s*h-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const h=1-a*a;if(h<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const u=Math.sqrt(h),c=Math.atan2(u,a),l=Math.sin((1-t)*c)/u,f=Math.sin(t*c)/u;return this._w=o*l+this._w*f,this._x=n*l+this._x*f,this._y=s*l+this._y*f,this._z=r*l+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${constructor(e=0,t=0,n=0){$.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Au.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Au.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,h=e.w,u=2*(o*s-a*n),c=2*(a*t-r*s),l=2*(r*n-o*t);return this.x=t+h*u+o*l-a*c,this.y=n+h*c+a*u-r*l,this.z=s+h*l+r*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Kt(this.x,e.x,t.x),this.y=Kt(this.y,e.y,t.y),this.z=Kt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Kt(this.x,e,t),this.y=Kt(this.y,e,t),this.z=Kt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,h=t.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zc.copy(this).projectOnVector(e),this.sub(zc)}reflect(e){return this.sub(zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const zc=new $,Au=new Dr;class Jt{constructor(e,t,n,s,r,o,a,h,u){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,u)}set(e,t,n,s,r,o,a,h,u){const c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=r,c[5]=h,c[6]=n,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],h=n[6],u=n[1],c=n[4],l=n[7],f=n[2],d=n[5],p=n[8],_=s[0],v=s[3],m=s[6],S=s[1],b=s[4],y=s[7],N=s[2],L=s[5],q=s[8];return r[0]=o*_+a*S+h*N,r[3]=o*v+a*b+h*L,r[6]=o*m+a*y+h*q,r[1]=u*_+c*S+l*N,r[4]=u*v+c*b+l*L,r[7]=u*m+c*y+l*q,r[2]=f*_+d*S+p*N,r[5]=f*v+d*b+p*L,r[8]=f*m+d*y+p*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-n*r*c+n*a*h+s*r*u-s*o*h}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],c=e[8],l=c*o-a*u,f=a*h-c*r,d=u*r-o*h,p=t*l+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=l*_,e[1]=(s*u-c*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(c*t-s*h)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*h-u*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*o+u*a)+o+e,-s*u,s*h,-s*(-u*o+h*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Uc.makeScale(e,t)),this}rotate(e){return this.premultiply(Uc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Uc=new Jt;function Mf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function sc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){const i=sc("canvas");return i.style.display="block",i}const Ru={};function oo(i){i in Ru||(Ru[i]=!0,console.warn(i))}function Id(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Cu=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ld(){const i={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_n&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_n&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===as?io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return oo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return oo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Es]:{primaries:e,whitePoint:n,transfer:io,toXYZ:Cu,fromXYZ:Pu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:e,whitePoint:n,transfer:_n,toXYZ:Cu,fromXYZ:Pu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}const ln=Ld();function us(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Zs;class yf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zs===void 0&&(Zs=sc("canvas")),Zs.width=e.width,Zs.height=e.height;const s=Zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=sc("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=us(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(us(t[n]/255)*255):t[n]=us(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zd=0;class yc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nc(s[o].image)):r.push(Nc(s[o]))}else r=Nc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ud=0;const Fc=new $;class jn extends Ts{constructor(e=jn.DEFAULT_IMAGE,t=jn.DEFAULT_MAPPING,n=ys,s=ys,r=Mi,o=cs,a=li,h=Ri,u=jn.DEFAULT_ANISOTROPY,c=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Ji(),this.name="",this.source=new yc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qn:e.x=e.x-Math.floor(e.x);break;case ys:e.x=e.x<0?0:1;break;case Ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qn:e.y=e.y-Math.floor(e.y);break;case ys:e.y=e.y<0?0:1;break;case Ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=jl;jn.DEFAULT_ANISOTROPY=1;class yn{constructor(e=0,t=0,n=0,s=1){yn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const h=e.elements,u=h[0],c=h[4],l=h[8],f=h[1],d=h[5],p=h[9],_=h[2],v=h[6],m=h[10];if(Math.abs(c-f)<.01&&Math.abs(l-_)<.01&&Math.abs(p-v)<.01){if(Math.abs(c+f)<.1&&Math.abs(l+_)<.1&&Math.abs(p+v)<.1&&Math.abs(u+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(u+1)/2,y=(d+1)/2,N=(m+1)/2,L=(c+f)/4,q=(l+_)/4,z=(p+v)/4;return b>y&&b>N?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=L/n,r=q/n):y>N?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=L/s,r=z/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=q/r,s=z/r),this.set(n,s,r,t),this}let S=Math.sqrt((v-p)*(v-p)+(l-_)*(l-_)+(f-c)*(f-c));return Math.abs(S)<.001&&(S=1),this.x=(v-p)/S,this.y=(l-_)/S,this.z=(f-c)/S,this.w=Math.acos((u+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Kt(this.x,e.x,t.x),this.y=Kt(this.y,e.y,t.y),this.z=Kt(this.z,e.z,t.z),this.w=Kt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Kt(this.x,e,t),this.y=Kt(this.y,e,t),this.z=Kt(this.z,e,t),this.w=Kt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bf extends Ts{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yn(0,0,e,t),this.scissorTest=!1,this.viewport=new yn(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new jn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Mi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new yc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class oi extends bf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class iu extends jn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ef extends jn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gi{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ii):Ii.fromBufferAttribute(r,o),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(e.matrixWorld),this.union(bo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ur),Eo.subVectors(this.max,Ur),Js.subVectors(e.a,Ur),$s.subVectors(e.b,Ur),Ks.subVectors(e.c,Ur),fs.subVectors($s,Js),ds.subVectors(Ks,$s),As.subVectors(Js,Ks);let t=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-As.z,As.y,fs.z,0,-fs.x,ds.z,0,-ds.x,As.z,0,-As.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-As.y,As.x,0];return!Oc(t,Js,$s,Ks,Eo)||(t=[1,0,0,0,1,0,0,0,1],!Oc(t,Js,$s,Ks,Eo))?!1:(To.crossVectors(fs,ds),t=[To.x,To.y,To.z],Oc(t,Js,$s,Ks,Eo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Qi=[new $,new $,new $,new $,new $,new $,new $,new $],Ii=new $,bo=new Gi,Js=new $,$s=new $,Ks=new $,fs=new $,ds=new $,As=new $,Ur=new $,Eo=new $,To=new $,Rs=new $;function Oc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Rs.fromArray(i,r);const a=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),h=e.dot(Rs),u=t.dot(Rs),c=n.dot(Rs);if(Math.max(-Math.max(h,u,c),Math.min(h,u,c))>a)return!1}return!0}const Nd=new Gi,Nr=new $,Bc=new $;class ws{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Nd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);const t=Nr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Nr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(Bc)),this.expandByPoint(Nr.copy(e.center).sub(Bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const es=new $,kc=new $,wo=new $,ps=new $,Vc=new $,Ao=new $,Gc=new $;class go{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){kc.copy(e).add(t).multiplyScalar(.5),wo.copy(t).sub(e).normalize(),ps.copy(this.origin).sub(kc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(wo),a=ps.dot(this.direction),h=-ps.dot(wo),u=ps.lengthSq(),c=Math.abs(1-o*o);let l,f,d,p;if(c>0)if(l=o*h-a,f=o*a-h,p=r*c,l>=0)if(f>=-p)if(f<=p){const _=1/c;l*=_,f*=_,d=l*(l+o*f+2*a)+f*(o*l+f+2*h)+u}else f=r,l=Math.max(0,-(o*f+a)),d=-l*l+f*(f+2*h)+u;else f=-r,l=Math.max(0,-(o*f+a)),d=-l*l+f*(f+2*h)+u;else f<=-p?(l=Math.max(0,-(-o*r+a)),f=l>0?-r:Math.min(Math.max(-r,-h),r),d=-l*l+f*(f+2*h)+u):f<=p?(l=0,f=Math.min(Math.max(-r,-h),r),d=f*(f+2*h)+u):(l=Math.max(0,-(o*r+a)),f=l>0?r:Math.min(Math.max(-r,-h),r),d=-l*l+f*(f+2*h)+u);else f=o>0?-r:r,l=Math.max(0,-(o*f+a)),d=-l*l+f*(f+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,l),s&&s.copy(kc).addScaledVector(wo,f),d}intersectSphere(e,t){es.subVectors(e.center,this.origin);const n=es.dot(this.direction),s=es.dot(es)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,h;const u=1/this.direction.x,c=1/this.direction.y,l=1/this.direction.z,f=this.origin;return u>=0?(n=(e.min.x-f.x)*u,s=(e.max.x-f.x)*u):(n=(e.max.x-f.x)*u,s=(e.min.x-f.x)*u),c>=0?(r=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(r=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),l>=0?(a=(e.min.z-f.z)*l,h=(e.max.z-f.z)*l):(a=(e.max.z-f.z)*l,h=(e.min.z-f.z)*l),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,s,r){Vc.subVectors(t,e),Ao.subVectors(n,e),Gc.crossVectors(Vc,Ao);let o=this.direction.dot(Gc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ps.subVectors(this.origin,e);const h=a*this.direction.dot(Ao.crossVectors(ps,Ao));if(h<0)return null;const u=a*this.direction.dot(Vc.cross(ps));if(u<0||h+u>o)return null;const c=-a*ps.dot(Gc);return c<0?null:this.at(c/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class cn{constructor(e,t,n,s,r,o,a,h,u,c,l,f,d,p,_,v){cn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,u,c,l,f,d,p,_,v)}set(e,t,n,s,r,o,a,h,u,c,l,f,d,p,_,v){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=h,m[2]=u,m[6]=c,m[10]=l,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cn().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Qs.setFromMatrixColumn(e,0).length(),r=1/Qs.setFromMatrixColumn(e,1).length(),o=1/Qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),u=Math.sin(s),c=Math.cos(r),l=Math.sin(r);if(e.order==="XYZ"){const f=o*c,d=o*l,p=a*c,_=a*l;t[0]=h*c,t[4]=-h*l,t[8]=u,t[1]=d+p*u,t[5]=f-_*u,t[9]=-a*h,t[2]=_-f*u,t[6]=p+d*u,t[10]=o*h}else if(e.order==="YXZ"){const f=h*c,d=h*l,p=u*c,_=u*l;t[0]=f+_*a,t[4]=p*a-d,t[8]=o*u,t[1]=o*l,t[5]=o*c,t[9]=-a,t[2]=d*a-p,t[6]=_+f*a,t[10]=o*h}else if(e.order==="ZXY"){const f=h*c,d=h*l,p=u*c,_=u*l;t[0]=f-_*a,t[4]=-o*l,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*c,t[9]=_-f*a,t[2]=-o*u,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){const f=o*c,d=o*l,p=a*c,_=a*l;t[0]=h*c,t[4]=p*u-d,t[8]=f*u+_,t[1]=h*l,t[5]=_*u+f,t[9]=d*u-p,t[2]=-u,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){const f=o*h,d=o*u,p=a*h,_=a*u;t[0]=h*c,t[4]=_-f*l,t[8]=p*l+d,t[1]=l,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=d*l+p,t[10]=f-_*l}else if(e.order==="XZY"){const f=o*h,d=o*u,p=a*h,_=a*u;t[0]=h*c,t[4]=-l,t[8]=u*c,t[1]=f*l+_,t[5]=o*c,t[9]=d*l-p,t[2]=p*l-d,t[6]=a*c,t[10]=_*l+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fd,e,Od)}lookAt(e,t,n){const s=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),ms.crossVectors(n,di),ms.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),ms.crossVectors(n,di)),ms.normalize(),Ro.crossVectors(di,ms),s[0]=ms.x,s[4]=Ro.x,s[8]=di.x,s[1]=ms.y,s[5]=Ro.y,s[9]=di.y,s[2]=ms.z,s[6]=Ro.z,s[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],h=n[8],u=n[12],c=n[1],l=n[5],f=n[9],d=n[13],p=n[2],_=n[6],v=n[10],m=n[14],S=n[3],b=n[7],y=n[11],N=n[15],L=s[0],q=s[4],z=s[8],T=s[12],w=s[1],j=s[5],ie=s[9],re=s[13],he=s[2],ce=s[6],xe=s[10],Be=s[14],de=s[3],Ce=s[7],Ue=s[11],$e=s[15];return r[0]=o*L+a*w+h*he+u*de,r[4]=o*q+a*j+h*ce+u*Ce,r[8]=o*z+a*ie+h*xe+u*Ue,r[12]=o*T+a*re+h*Be+u*$e,r[1]=c*L+l*w+f*he+d*de,r[5]=c*q+l*j+f*ce+d*Ce,r[9]=c*z+l*ie+f*xe+d*Ue,r[13]=c*T+l*re+f*Be+d*$e,r[2]=p*L+_*w+v*he+m*de,r[6]=p*q+_*j+v*ce+m*Ce,r[10]=p*z+_*ie+v*xe+m*Ue,r[14]=p*T+_*re+v*Be+m*$e,r[3]=S*L+b*w+y*he+N*de,r[7]=S*q+b*j+y*ce+N*Ce,r[11]=S*z+b*ie+y*xe+N*Ue,r[15]=S*T+b*re+y*Be+N*$e,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],h=e[9],u=e[13],c=e[2],l=e[6],f=e[10],d=e[14],p=e[3],_=e[7],v=e[11],m=e[15];return p*(+r*h*l-s*u*l-r*a*f+n*u*f+s*a*d-n*h*d)+_*(+t*h*d-t*u*f+r*o*f-s*o*d+s*u*c-r*h*c)+v*(+t*u*l-t*a*d-r*o*l+n*o*d+r*a*c-n*u*c)+m*(-s*a*c-t*h*l+t*a*f+s*o*l-n*o*f+n*h*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],c=e[8],l=e[9],f=e[10],d=e[11],p=e[12],_=e[13],v=e[14],m=e[15],S=l*v*u-_*f*u+_*h*d-a*v*d-l*h*m+a*f*m,b=p*f*u-c*v*u-p*h*d+o*v*d+c*h*m-o*f*m,y=c*_*u-p*l*u+p*a*d-o*_*d-c*a*m+o*l*m,N=p*l*h-c*_*h-p*a*f+o*_*f+c*a*v-o*l*v,L=t*S+n*b+s*y+r*N;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/L;return e[0]=S*q,e[1]=(_*f*r-l*v*r-_*s*d+n*v*d+l*s*m-n*f*m)*q,e[2]=(a*v*r-_*h*r+_*s*u-n*v*u-a*s*m+n*h*m)*q,e[3]=(l*h*r-a*f*r-l*s*u+n*f*u+a*s*d-n*h*d)*q,e[4]=b*q,e[5]=(c*v*r-p*f*r+p*s*d-t*v*d-c*s*m+t*f*m)*q,e[6]=(p*h*r-o*v*r-p*s*u+t*v*u+o*s*m-t*h*m)*q,e[7]=(o*f*r-c*h*r+c*s*u-t*f*u-o*s*d+t*h*d)*q,e[8]=y*q,e[9]=(p*l*r-c*_*r-p*n*d+t*_*d+c*n*m-t*l*m)*q,e[10]=(o*_*r-p*a*r+p*n*u-t*_*u-o*n*m+t*a*m)*q,e[11]=(c*a*r-o*l*r-c*n*u+t*l*u+o*n*d-t*a*d)*q,e[12]=N*q,e[13]=(c*_*s-p*l*s+p*n*f-t*_*f-c*n*v+t*l*v)*q,e[14]=(p*a*s-o*_*s-p*n*h+t*_*h+o*n*v-t*a*v)*q,e[15]=(o*l*s-c*a*s+c*n*h-t*l*h-o*n*f+t*a*f)*q,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,h=e.z,u=r*o,c=r*a;return this.set(u*o+n,u*a-s*h,u*h+s*a,0,u*a+s*h,c*a+n,c*h-s*o,0,u*h-s*a,c*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,h=t._w,u=r+r,c=o+o,l=a+a,f=r*u,d=r*c,p=r*l,_=o*c,v=o*l,m=a*l,S=h*u,b=h*c,y=h*l,N=n.x,L=n.y,q=n.z;return s[0]=(1-(_+m))*N,s[1]=(d+y)*N,s[2]=(p-b)*N,s[3]=0,s[4]=(d-y)*L,s[5]=(1-(f+m))*L,s[6]=(v+S)*L,s[7]=0,s[8]=(p+b)*q,s[9]=(v-S)*q,s[10]=(1-(f+_))*q,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Qs.set(s[0],s[1],s[2]).length();const o=Qs.set(s[4],s[5],s[6]).length(),a=Qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Li.copy(this);const u=1/r,c=1/o,l=1/a;return Li.elements[0]*=u,Li.elements[1]*=u,Li.elements[2]*=u,Li.elements[4]*=c,Li.elements[5]*=c,Li.elements[6]*=c,Li.elements[8]*=l,Li.elements[9]*=l,Li.elements[10]*=l,t.setFromRotationMatrix(Li),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ki,h=!1){const u=this.elements,c=2*r/(t-e),l=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let p,_;if(h)p=r/(o-r),_=o*r/(o-r);else if(a===ki)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===so)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=l,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ki,h=!1){const u=this.elements,c=2/(t-e),l=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let p,_;if(h)p=1/(o-r),_=o/(o-r);else if(a===ki)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===so)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=l,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=p,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Qs=new $,Li=new cn,Fd=new $(0,0,0),Od=new $(1,1,1),ms=new $,Ro=new $,di=new $,Du=new cn,Iu=new Dr;class Ci{constructor(e=0,t=0,n=0,s=Ci.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],h=s[1],u=s[5],c=s[9],l=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-l,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Du,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Iu.setFromEuler(this),this.setFromQuaternion(Iu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ci.DEFAULT_ORDER="XYZ";class bc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Bd=0;const Lu=new $,er=new Dr,ts=new cn,Co=new $,Fr=new $,kd=new $,Vd=new Dr,zu=new $(1,0,0),Uu=new $(0,1,0),Nu=new $(0,0,1),Fu={type:"added"},Gd={type:"removed"},tr={type:"childadded",child:null},Hc={type:"childremoved",child:null};class fn extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fn.DEFAULT_UP.clone();const e=new $,t=new Ci,n=new Dr,s=new $(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new cn},normalMatrix:{value:new Jt}}),this.matrix=new cn,this.matrixWorld=new cn,this.matrixAutoUpdate=fn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.multiply(er),this}rotateOnWorldAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.premultiply(er),this}rotateX(e){return this.rotateOnAxis(zu,e)}rotateY(e){return this.rotateOnAxis(Uu,e)}rotateZ(e){return this.rotateOnAxis(Nu,e)}translateOnAxis(e,t){return Lu.copy(e).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zu,e)}translateY(e){return this.translateOnAxis(Uu,e)}translateZ(e){return this.translateOnAxis(Nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Co.copy(e):Co.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(Fr,Co,this.up):ts.lookAt(Co,Fr,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),er.setFromRotationMatrix(ts),this.quaternion.premultiply(er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fu),tr.child=e,this.dispatchEvent(tr),tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gd),Hc.child=e,this.dispatchEvent(Hc),Hc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ts.multiply(e.parent.matrixWorld)),e.applyMatrix4(ts),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fu),tr.child=e,this.dispatchEvent(tr),tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,e,kd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,Vd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const h=a.shapes;if(Array.isArray(h))for(let u=0,c=h.length;u<c;u++){const l=h[u];r(e.shapes,l)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let h=0,u=this.material.length;h<u;h++)a.push(r(e.materials,this.material[h]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const h=this.animations[a];s.animations.push(r(e.animations,h))}}if(t){const a=o(e.geometries),h=o(e.materials),u=o(e.textures),c=o(e.images),l=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),c.length>0&&(n.images=c),l.length>0&&(n.shapes=l),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const h=[];for(const u in a){const c=a[u];delete c.metadata,h.push(c)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}fn.DEFAULT_UP=new $(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zi=new $,ns=new $,Wc=new $,is=new $,nr=new $,ir=new $,Ou=new $,Xc=new $,qc=new $,jc=new $,Yc=new yn,Zc=new yn,Jc=new yn;class ci{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),zi.subVectors(e,t),s.cross(zi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){zi.subVectors(s,t),ns.subVectors(n,t),Wc.subVectors(e,t);const o=zi.dot(zi),a=zi.dot(ns),h=zi.dot(Wc),u=ns.dot(ns),c=ns.dot(Wc),l=o*u-a*a;if(l===0)return r.set(0,0,0),null;const f=1/l,d=(u*h-a*c)*f,p=(o*c-a*h)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(e,t,n,s,r,o,a,h){return this.getBarycoord(e,t,n,s,is)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,is.x),h.addScaledVector(o,is.y),h.addScaledVector(a,is.z),h)}static getInterpolatedAttribute(e,t,n,s,r,o){return Yc.setScalar(0),Zc.setScalar(0),Jc.setScalar(0),Yc.fromBufferAttribute(e,t),Zc.fromBufferAttribute(e,n),Jc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Yc,r.x),o.addScaledVector(Zc,r.y),o.addScaledVector(Jc,r.z),o}static isFrontFacing(e,t,n,s){return zi.subVectors(n,t),ns.subVectors(e,t),zi.cross(ns).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zi.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),zi.cross(ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ci.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return ci.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;nr.subVectors(s,n),ir.subVectors(r,n),Xc.subVectors(e,n);const h=nr.dot(Xc),u=ir.dot(Xc);if(h<=0&&u<=0)return t.copy(n);qc.subVectors(e,s);const c=nr.dot(qc),l=ir.dot(qc);if(c>=0&&l<=c)return t.copy(s);const f=h*l-c*u;if(f<=0&&h>=0&&c<=0)return o=h/(h-c),t.copy(n).addScaledVector(nr,o);jc.subVectors(e,r);const d=nr.dot(jc),p=ir.dot(jc);if(p>=0&&d<=p)return t.copy(r);const _=d*u-h*p;if(_<=0&&u>=0&&p<=0)return a=u/(u-p),t.copy(n).addScaledVector(ir,a);const v=c*p-d*l;if(v<=0&&l-c>=0&&d-p>=0)return Ou.subVectors(r,s),a=(l-c)/(l-c+(d-p)),t.copy(s).addScaledVector(Ou,a);const m=1/(v+_+f);return o=_*m,a=f*m,t.copy(n).addScaledVector(nr,o).addScaledVector(ir,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},Po={h:0,s:0,l:0};function $c(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Lt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ln.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ln.workingColorSpace){return this.r=e,this.g=t,this.b=n,ln.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ln.workingColorSpace){if(e=nu(e,1),t=Kt(t,0,1),n=Kt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=$c(o,r,e+1/3),this.g=$c(o,r,e),this.b=$c(o,r,e-1/3)}return ln.colorSpaceToWorking(this,s),this}setStyle(e,t=xn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){const n=Tf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return ln.workingToColorSpace($n.copy(this),e),Math.round(Kt($n.r*255,0,255))*65536+Math.round(Kt($n.g*255,0,255))*256+Math.round(Kt($n.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ln.workingColorSpace){ln.workingToColorSpace($n.copy(this),t);const n=$n.r,s=$n.g,r=$n.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let h,u;const c=(a+o)/2;if(a===o)h=0,u=0;else{const l=o-a;switch(u=c<=.5?l/(o+a):l/(2-o-a),o){case n:h=(s-r)/l+(s<r?6:0);break;case s:h=(r-n)/l+2;break;case r:h=(n-s)/l+4;break}h/=6}return e.h=h,e.s=u,e.l=c,e}getRGB(e,t=ln.workingColorSpace){return ln.workingToColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=xn){ln.workingToColorSpace($n.copy(this),e);const t=$n.r,n=$n.g,s=$n.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+t,gs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gs),e.getHSL(Po);const n=Qr(gs.h,Po.h,t),s=Qr(gs.s,Po.s,t),r=Qr(gs.l,Po.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $n=new Lt;Lt.NAMES=Tf;let Hd=0;class Hi extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Os,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ga,this.blendDst=xa,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(n.blending=this.blending),this.side!==$i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ga&&(n.blendSrc=this.blendSrc),this.blendDst!==xa&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const h=r[a];delete h.metadata,o.push(h)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Hn extends Hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Un=new $,Do=new Ze;let Wd=0;class Yn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ic,this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Do.fromBufferAttribute(this,t),Do.applyMatrix3(e),this.setXY(t,Do.x,Do.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix3(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Sn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),s=Sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),s=Sn(s,this.array),r=Sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ic&&(e.usage=this.usage),e}}class su extends Yn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ru extends Yn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Vt extends Yn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Xd=0;const Ti=new cn,Kc=new fn,sr=new $,pi=new Gi,Or=new Gi,kn=new $;class Qt extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mf(e)?ru:su)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Jt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,n){return Ti.makeTranslation(e,t,n),this.applyMatrix4(Ti),this}scale(e,t,n){return Ti.makeScale(e,t,n),this.applyMatrix4(Ti),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(kn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(kn),kn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(kn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const n=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Or.setFromBufferAttribute(a),this.morphTargetsRelative?(kn.addVectors(pi.min,Or.min),pi.expandByPoint(kn),kn.addVectors(pi.max,Or.max),pi.expandByPoint(kn)):(pi.expandByPoint(Or.min),pi.expandByPoint(Or.max))}pi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)kn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(kn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],h=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)kn.fromBufferAttribute(a,u),h&&(sr.fromBufferAttribute(e,u),kn.add(sr)),s=Math.max(s,n.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],h=[];for(let z=0;z<n.count;z++)a[z]=new $,h[z]=new $;const u=new $,c=new $,l=new $,f=new Ze,d=new Ze,p=new Ze,_=new $,v=new $;function m(z,T,w){u.fromBufferAttribute(n,z),c.fromBufferAttribute(n,T),l.fromBufferAttribute(n,w),f.fromBufferAttribute(r,z),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,w),c.sub(u),l.sub(u),d.sub(f),p.sub(f);const j=1/(d.x*p.y-p.x*d.y);isFinite(j)&&(_.copy(c).multiplyScalar(p.y).addScaledVector(l,-d.y).multiplyScalar(j),v.copy(l).multiplyScalar(d.x).addScaledVector(c,-p.x).multiplyScalar(j),a[z].add(_),a[T].add(_),a[w].add(_),h[z].add(v),h[T].add(v),h[w].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let z=0,T=S.length;z<T;++z){const w=S[z],j=w.start,ie=w.count;for(let re=j,he=j+ie;re<he;re+=3)m(e.getX(re+0),e.getX(re+1),e.getX(re+2))}const b=new $,y=new $,N=new $,L=new $;function q(z){N.fromBufferAttribute(s,z),L.copy(N);const T=a[z];b.copy(T),b.sub(N.multiplyScalar(N.dot(T))).normalize(),y.crossVectors(L,T);const j=y.dot(h[z])<0?-1:1;o.setXYZW(z,b.x,b.y,b.z,j)}for(let z=0,T=S.length;z<T;++z){const w=S[z],j=w.start,ie=w.count;for(let re=j,he=j+ie;re<he;re+=3)q(e.getX(re+0)),q(e.getX(re+1)),q(e.getX(re+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new $,r=new $,o=new $,a=new $,h=new $,u=new $,c=new $,l=new $;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),_=e.getX(f+1),v=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,v),c.subVectors(o,r),l.subVectors(s,r),c.cross(l),a.fromBufferAttribute(n,p),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,v),a.add(c),h.add(c),u.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,h.x,h.y,h.z),n.setXYZ(v,u.x,u.y,u.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),c.subVectors(o,r),l.subVectors(s,r),c.cross(l),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kn.fromBufferAttribute(e,t),kn.normalize(),e.setXYZ(t,kn.x,kn.y,kn.z)}toNonIndexed(){function e(a,h){const u=a.array,c=a.itemSize,l=a.normalized,f=new u.constructor(h.length*c);let d=0,p=0;for(let _=0,v=h.length;_<v;_++){a.isInterleavedBufferAttribute?d=h[_]*a.data.stride+a.offset:d=h[_]*c;for(let m=0;m<c;m++)f[p++]=u[d++]}return new Yn(f,c,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Qt,n=this.index.array,s=this.attributes;for(const a in s){const h=s[a],u=e(h,n);t.setAttribute(a,u)}const r=this.morphAttributes;for(const a in r){const h=[],u=r[a];for(let c=0,l=u.length;c<l;c++){const f=u[c],d=e(f,n);h.push(d)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,h=o.length;a<h;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const u in h)h[u]!==void 0&&(e[u]=h[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const u=n[h];e.data.attributes[h]=u.toJSON(e.data)}const s={};let r=!1;for(const h in this.morphAttributes){const u=this.morphAttributes[h],c=[];for(let l=0,f=u.length;l<f;l++){const d=u[l];c.push(d.toJSON(e.data))}c.length>0&&(s[h]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const u in s){const c=s[u];this.setAttribute(u,c.clone(t))}const r=e.morphAttributes;for(const u in r){const c=[],l=r[u];for(let f=0,d=l.length;f<d;f++)c.push(l[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const l=o[u];this.addGroup(l.start,l.count,l.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bu=new cn,Cs=new go,Io=new ws,ku=new $,Lo=new $,zo=new $,Uo=new $,Qc=new $,No=new $,Vu=new $,Fo=new $;class We extends fn{constructor(e=new Qt,t=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){No.set(0,0,0);for(let h=0,u=r.length;h<u;h++){const c=a[h],l=r[h];c!==0&&(Qc.fromBufferAttribute(l,e),o?No.addScaledVector(Qc,c):No.addScaledVector(Qc.sub(t),c))}t.add(No)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(r),Cs.copy(e.ray).recast(e.near),!(Io.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(Io,ku)===null||Cs.origin.distanceToSquared(ku)>(e.far-e.near)**2))&&(Bu.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(Bu),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,l=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const v=f[p],m=o[v.materialIndex],S=Math.max(v.start,d.start),b=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let y=S,N=b;y<N;y+=3){const L=a.getX(y),q=a.getX(y+1),z=a.getX(y+2);s=Oo(this,m,e,n,u,c,l,L,q,z),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let v=p,m=_;v<m;v+=3){const S=a.getX(v),b=a.getX(v+1),y=a.getX(v+2);s=Oo(this,o,e,n,u,c,l,S,b,y),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const v=f[p],m=o[v.materialIndex],S=Math.max(v.start,d.start),b=Math.min(h.count,Math.min(v.start+v.count,d.start+d.count));for(let y=S,N=b;y<N;y+=3){const L=y,q=y+1,z=y+2;s=Oo(this,m,e,n,u,c,l,L,q,z),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(h.count,d.start+d.count);for(let v=p,m=_;v<m;v+=3){const S=v,b=v+1,y=v+2;s=Oo(this,o,e,n,u,c,l,S,b,y),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}}function qd(i,e,t,n,s,r,o,a){let h;if(e.side===qn?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,e.side===$i,a),h===null)return null;Fo.copy(a),Fo.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(Fo);return u<t.near||u>t.far?null:{distance:u,point:Fo.clone(),object:i}}function Oo(i,e,t,n,s,r,o,a,h,u){i.getVertexPosition(a,Lo),i.getVertexPosition(h,zo),i.getVertexPosition(u,Uo);const c=qd(i,e,t,n,Lo,zo,Uo,Vu);if(c){const l=new $;ci.getBarycoord(Vu,Lo,zo,Uo,l),s&&(c.uv=ci.getInterpolatedAttribute(s,a,h,u,l,new Ze)),r&&(c.uv1=ci.getInterpolatedAttribute(r,a,h,u,l,new Ze)),o&&(c.normal=ci.getInterpolatedAttribute(o,a,h,u,l,new $),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:h,c:u,normal:new $,materialIndex:0};ci.getNormal(Lo,zo,Uo,f.normal),c.face=f,c.barycoord=l}return c}class Pi extends Qt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const h=[],u=[],c=[],l=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(l,2));function p(_,v,m,S,b,y,N,L,q,z,T){const w=y/q,j=N/z,ie=y/2,re=N/2,he=L/2,ce=q+1,xe=z+1;let Be=0,de=0;const Ce=new $;for(let Ue=0;Ue<xe;Ue++){const $e=Ue*j-re;for(let Le=0;Le<ce;Le++){const He=Le*w-ie;Ce[_]=He*S,Ce[v]=$e*b,Ce[m]=he,u.push(Ce.x,Ce.y,Ce.z),Ce[_]=0,Ce[v]=0,Ce[m]=L>0?1:-1,c.push(Ce.x,Ce.y,Ce.z),l.push(Le/q),l.push(1-Ue/z),Be+=1}}for(let Ue=0;Ue<z;Ue++)for(let $e=0;$e<q;$e++){const Le=f+$e+ce*Ue,He=f+$e+ce*(Ue+1),ct=f+($e+1)+ce*(Ue+1),Ie=f+($e+1)+ce*Ue;h.push(Le,He,Ie),h.push(He,ct,Ie),de+=6}a.addGroup(d,de,T),d+=de,f+=Be}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Tr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ri(i){const e={};for(let t=0;t<i.length;t++){const n=Tr(i[t]);for(const s in n)e[s]=n[s]}return e}function jd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function wf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ln.workingColorSpace}const Bi={clone:Tr,merge:ri};var Yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends Hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tr(e.uniforms),this.uniformsGroups=jd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ou extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new cn,this.projectionMatrix=new cn,this.projectionMatrixInverse=new cn,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xs=new $,Gu=new Ze,Hu=new Ze;class _i extends ou{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ro*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,Gu,Hu),t.subVectors(Hu,Gu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(xr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const h=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*n/u,s*=o.width/h,n*=o.height/u}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const rr=-90,or=1;class Af extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new _i(rr,or,e,t);s.layers=this.layers,this.add(s);const r=new _i(rr,or,e,t);r.layers=this.layers,this.add(r);const o=new _i(rr,or,e,t);o.layers=this.layers,this.add(o);const a=new _i(rr,or,e,t);a.layers=this.layers,this.add(a);const h=new _i(rr,or,e,t);h.layers=this.layers,this.add(h);const u=new _i(rr,or,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,h]=t;for(const u of t)this.remove(u);if(e===ki)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===so)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,h,u,c]=this.children,l=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,c),e.setRenderTarget(l,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class au extends jn{constructor(e=[],t=Vs,n,s,r,o,a,h,u,c){super(e,t,n,s,r,o,a,h,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Rf extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new au(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pi(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:Tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:Gn});r.uniforms.tEquirect.value=t;const o=new We(s,r),a=t.minFilter;return t.minFilter===cs&&(t.minFilter=Mi),new Af(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Ot extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jd={type:"move"};class fa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,h=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const _ of e.hand.values()){const v=t.getJointPose(_,n),m=this._getHandJoint(u,_);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}const c=u.joints["index-finger-tip"],l=u.joints["thumb-tip"],f=c.position.distanceTo(l.position),d=.02,p=.005;u.inputState.pinching&&f>d+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=d-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jd)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ec{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(e),this.density=t}clone(){return new Ec(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class cu{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(e),this.near=t,this.far=n}clone(){return new cu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Cf extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Pf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ic,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const si=new $;class ao{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)si.fromBufferAttribute(this,t),si.applyMatrix4(e),this.setXYZ(t,si.x,si.y,si.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)si.fromBufferAttribute(this,t),si.applyNormalMatrix(e),this.setXYZ(t,si.x,si.y,si.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)si.fromBufferAttribute(this,t),si.transformDirection(e),this.setXYZ(t,si.x,si.y,si.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Sn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Sn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Oi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Oi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Oi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Oi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),s=Sn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),s=Sn(s,this.array),r=Sn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Yn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ao(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Df extends Hi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ar;const Br=new $,cr=new $,lr=new $,ur=new Ze,kr=new Ze,If=new cn,Bo=new $,Vr=new $,ko=new $,Wu=new Ze,el=new Ze,Xu=new Ze;class $d extends fn{constructor(e=new Df){if(super(),this.isSprite=!0,this.type="Sprite",ar===void 0){ar=new Qt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Pf(t,5);ar.setIndex([0,1,2,0,2,3]),ar.setAttribute("position",new ao(n,3,0,!1)),ar.setAttribute("uv",new ao(n,2,3,!1))}this.geometry=ar,this.material=e,this.center=new Ze(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cr.setFromMatrixScale(this.matrixWorld),If.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),lr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cr.multiplyScalar(-lr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Vo(Bo.set(-.5,-.5,0),lr,o,cr,s,r),Vo(Vr.set(.5,-.5,0),lr,o,cr,s,r),Vo(ko.set(.5,.5,0),lr,o,cr,s,r),Wu.set(0,0),el.set(1,0),Xu.set(1,1);let a=e.ray.intersectTriangle(Bo,Vr,ko,!1,Br);if(a===null&&(Vo(Vr.set(-.5,.5,0),lr,o,cr,s,r),el.set(0,1),a=e.ray.intersectTriangle(Bo,ko,Vr,!1,Br),a===null))return;const h=e.ray.origin.distanceTo(Br);h<e.near||h>e.far||t.push({distance:h,point:Br.clone(),uv:ci.getInterpolation(Br,Bo,Vr,ko,Wu,el,Xu,new Ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Vo(i,e,t,n,s,r){ur.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(kr.x=r*ur.x-s*ur.y,kr.y=s*ur.x+r*ur.y):kr.copy(ur),i.copy(e),i.x+=kr.x,i.y+=kr.y,i.applyMatrix4(If)}class Ir extends jn{constructor(e=null,t=1,n=1,s,r,o,a,h,u=ei,c=ei,l,f){super(null,o,a,h,u,c,s,r,l,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rl extends Yn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const hr=new cn,qu=new cn,Go=[],ju=new Gi,Kd=new cn,Gr=new We,Hr=new ws;class Dn extends We{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),ju.copy(e.boundingBox).applyMatrix4(hr),this.boundingBox.union(ju)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ws),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),Hr.copy(e.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(Hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),e.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hr),qu.multiplyMatrices(n,hr),Gr.matrixWorld=qu,Gr.raycast(e,Go);for(let o=0,a=Go.length;o<a;o++){const h=Go[o];h.instanceId=r,h.object=this,t.push(h)}Go.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ir(new Float32Array(s*this.count),s,this.count,vc,Ai));const r=this.morphTexture.source.data.data;let o=0;for(let u=0;u<n.length;u++)o+=n[u];const a=this.geometry.morphTargetsRelative?1:1-o,h=s*e;r[h]=a,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const tl=new $,Qd=new $,ep=new Jt;class Ms{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=tl.subVectors(n,t).cross(Qd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(tl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ep.getNormalMatrix(e),s=this.coplanarPoint(tl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ps=new ws,tp=new Ze(.5,.5),Ho=new $;class Tc{constructor(e=new Ms,t=new Ms,n=new Ms,s=new Ms,r=new Ms,o=new Ms){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ki,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],h=r[2],u=r[3],c=r[4],l=r[5],f=r[6],d=r[7],p=r[8],_=r[9],v=r[10],m=r[11],S=r[12],b=r[13],y=r[14],N=r[15];if(s[0].setComponents(u-o,d-c,m-p,N-S).normalize(),s[1].setComponents(u+o,d+c,m+p,N+S).normalize(),s[2].setComponents(u+a,d+l,m+_,N+b).normalize(),s[3].setComponents(u-a,d-l,m-_,N-b).normalize(),n)s[4].setComponents(h,f,v,y).normalize(),s[5].setComponents(u-h,d-f,m-v,N-y).normalize();else if(s[4].setComponents(u-h,d-f,m-v,N-y).normalize(),t===ki)s[5].setComponents(u+h,d+f,m+v,N+y).normalize();else if(t===so)s[5].setComponents(h,f,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){Ps.center.set(0,0,0);const t=tp.distanceTo(e.center);return Ps.radius=.7071067811865476+t,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ho.x=s.normal.x>0?e.max.x:e.min.x,Ho.y=s.normal.y>0?e.max.y:e.min.y,Ho.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xs extends Hi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const rc=new $,oc=new $,Yu=new cn,Wr=new go,Wo=new ws,nl=new $,Zu=new $;class Lf extends fn{constructor(e=new Qt,t=new Xs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)rc.fromBufferAttribute(t,s-1),oc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=rc.distanceTo(oc);e.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),Wo.radius+=r,e.ray.intersectsSphere(Wo)===!1)return;Yu.copy(s).invert(),Wr.copy(e.ray).applyMatrix4(Yu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,u=this.isLineSegments?2:1,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let _=d,v=p-1;_<v;_+=u){const m=c.getX(_),S=c.getX(_+1),b=Xo(this,e,Wr,h,m,S,_);b&&t.push(b)}if(this.isLineLoop){const _=c.getX(p-1),v=c.getX(d),m=Xo(this,e,Wr,h,_,v,p-1);m&&t.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,v=p-1;_<v;_+=u){const m=Xo(this,e,Wr,h,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=Xo(this,e,Wr,h,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Xo(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(rc.fromBufferAttribute(a,s),oc.fromBufferAttribute(a,r),t.distanceSqToSegment(rc,oc,nl,Zu)>n)return;nl.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(nl);if(!(u<e.near||u>e.far))return{distance:u,point:Zu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Ju=new $,$u=new $;class wr extends Lf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ju.fromBufferAttribute(t,s),$u.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ju.distanceTo($u);e.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class lu extends Hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ku=new cn,Cl=new go,qo=new ws,jo=new $;class zf extends fn{constructor(e=new Qt,t=new lu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),qo.radius+=r,e.ray.intersectsSphere(qo)===!1)return;Ku.copy(s).invert(),Cl.copy(e.ray).applyMatrix4(Ku);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,u=n.index,l=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,_=d;p<_;p++){const v=u.getX(p);jo.fromBufferAttribute(l,v),Qu(jo,v,h,s,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,_=d;p<_;p++)jo.fromBufferAttribute(l,p),Qu(jo,p,h,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Qu(i,e,t,n,s,r,o){const a=Cl.distanceSqToPoint(i);if(a<t){const h=new $;Cl.closestPointToPoint(i,h),h.applyMatrix4(n);const u=s.ray.origin.distanceTo(h);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Vn extends jn{constructor(e,t,n,s,r,o,a,h,u){super(e,t,n,s,r,o,a,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wc extends jn{constructor(e,t,n=bs,s,r,o,a=ei,h=ei,u,c=br,l=1){if(c!==br&&c!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:l};super(f,s,r,o,a,h,c,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class uu extends jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class hu extends Qt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],h=[],u=[],c=t/2,l=Math.PI/2*e,f=t,d=2*l+f,p=n*2+r,_=s+1,v=new $,m=new $;for(let S=0;S<=p;S++){let b=0,y=0,N=0,L=0;if(S<=n){const T=S/n,w=T*Math.PI/2;y=-c-e*Math.cos(w),N=e*Math.sin(w),L=-e*Math.cos(w),b=T*l}else if(S<=n+r){const T=(S-n)/r;y=-c+T*t,N=e,L=0,b=l+T*f}else{const T=(S-n-r)/n,w=T*Math.PI/2;y=c+e*Math.sin(w),N=e*Math.cos(w),L=e*Math.sin(w),b=l+f+T*l}const q=Math.max(0,Math.min(1,b/d));let z=0;S===0?z=.5/s:S===p&&(z=-.5/s);for(let T=0;T<=s;T++){const w=T/s,j=w*Math.PI*2,ie=Math.sin(j),re=Math.cos(j);m.x=-N*re,m.y=y,m.z=N*ie,a.push(m.x,m.y,m.z),v.set(-N*re,L,N*ie),v.normalize(),h.push(v.x,v.y,v.z),u.push(w+z,q)}if(S>0){const T=(S-1)*_;for(let w=0;w<s;w++){const j=T+w,ie=T+w+1,re=S*_+w,he=S*_+w+1;o.push(j,ie,re),o.push(ie,he,re)}}}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class _r extends Qt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],h=[],u=new $,c=new Ze;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let l=0,f=3;l<=t;l++,f+=3){const d=n+l/t*s;u.x=e*Math.cos(d),u.y=e*Math.sin(d),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[f]/e+1)/2,c.y=(o[f+1]/e+1)/2,h.push(c.x,c.y)}for(let l=1;l<=t;l++)r.push(l,l+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _r(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class vn extends Qt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};const u=this;s=Math.floor(s),r=Math.floor(r);const c=[],l=[],f=[],d=[];let p=0;const _=[],v=n/2;let m=0;S(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function S(){const y=new $,N=new $;let L=0;const q=(t-e)/n;for(let z=0;z<=r;z++){const T=[],w=z/r,j=w*(t-e)+e;for(let ie=0;ie<=s;ie++){const re=ie/s,he=re*h+a,ce=Math.sin(he),xe=Math.cos(he);N.x=j*ce,N.y=-w*n+v,N.z=j*xe,l.push(N.x,N.y,N.z),y.set(ce,q,xe).normalize(),f.push(y.x,y.y,y.z),d.push(re,1-w),T.push(p++)}_.push(T)}for(let z=0;z<s;z++)for(let T=0;T<r;T++){const w=_[T][z],j=_[T+1][z],ie=_[T+1][z+1],re=_[T][z+1];(e>0||T!==0)&&(c.push(w,j,re),L+=3),(t>0||T!==r-1)&&(c.push(j,ie,re),L+=3)}u.addGroup(m,L,0),m+=L}function b(y){const N=p,L=new Ze,q=new $;let z=0;const T=y===!0?e:t,w=y===!0?1:-1;for(let ie=1;ie<=s;ie++)l.push(0,v*w,0),f.push(0,w,0),d.push(.5,.5),p++;const j=p;for(let ie=0;ie<=s;ie++){const he=ie/s*h+a,ce=Math.cos(he),xe=Math.sin(he);q.x=T*xe,q.y=v*w,q.z=T*ce,l.push(q.x,q.y,q.z),f.push(0,w,0),L.x=ce*.5+.5,L.y=xe*.5*w+.5,d.push(L.x,L.y),p++}for(let ie=0;ie<s;ie++){const re=N+ie,he=j+ie;y===!0?c.push(he,he+1,re):c.push(he+1,he,re),z+=3}u.addGroup(m,z,y===!0?1:2),m+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ss extends vn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ss(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xo extends Qt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),u(n),c(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const b=new $,y=new $,N=new $;for(let L=0;L<t.length;L+=3)d(t[L+0],b),d(t[L+1],y),d(t[L+2],N),h(b,y,N,S)}function h(S,b,y,N){const L=N+1,q=[];for(let z=0;z<=L;z++){q[z]=[];const T=S.clone().lerp(y,z/L),w=b.clone().lerp(y,z/L),j=L-z;for(let ie=0;ie<=j;ie++)ie===0&&z===L?q[z][ie]=T:q[z][ie]=T.clone().lerp(w,ie/j)}for(let z=0;z<L;z++)for(let T=0;T<2*(L-z)-1;T++){const w=Math.floor(T/2);T%2===0?(f(q[z][w+1]),f(q[z+1][w]),f(q[z][w])):(f(q[z][w+1]),f(q[z+1][w+1]),f(q[z+1][w]))}}function u(S){const b=new $;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(S),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function c(){const S=new $;for(let b=0;b<r.length;b+=3){S.x=r[b+0],S.y=r[b+1],S.z=r[b+2];const y=v(S)/2/Math.PI+.5,N=m(S)/Math.PI+.5;o.push(y,1-N)}p(),l()}function l(){for(let S=0;S<o.length;S+=6){const b=o[S+0],y=o[S+2],N=o[S+4],L=Math.max(b,y,N),q=Math.min(b,y,N);L>.9&&q<.1&&(b<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),N<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,b){const y=S*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function p(){const S=new $,b=new $,y=new $,N=new $,L=new Ze,q=new Ze,z=new Ze;for(let T=0,w=0;T<r.length;T+=9,w+=6){S.set(r[T+0],r[T+1],r[T+2]),b.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),L.set(o[w+0],o[w+1]),q.set(o[w+2],o[w+3]),z.set(o[w+4],o[w+5]),N.copy(S).add(b).add(y).divideScalar(3);const j=v(N);_(L,w+0,S,j),_(q,w+2,b,j),_(z,w+4,y,j)}}function _(S,b,y,N){N<0&&S.x===1&&(o[b]=S.x-1),y.x===0&&y.z===0&&(o[b]=N/2/Math.PI+.5)}function v(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xo(e.vertices,e.indices,e.radius,e.details)}}const Yo=new $,Zo=new $,il=new $,Jo=new ci;class np extends Qt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(xr*t),o=e.getIndex(),a=e.getAttribute("position"),h=o?o.count:a.count,u=[0,0,0],c=["a","b","c"],l=new Array(3),f={},d=[];for(let p=0;p<h;p+=3){o?(u[0]=o.getX(p),u[1]=o.getX(p+1),u[2]=o.getX(p+2)):(u[0]=p,u[1]=p+1,u[2]=p+2);const{a:_,b:v,c:m}=Jo;if(_.fromBufferAttribute(a,u[0]),v.fromBufferAttribute(a,u[1]),m.fromBufferAttribute(a,u[2]),Jo.getNormal(il),l[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,l[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,l[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(l[0]===l[1]||l[1]===l[2]||l[2]===l[0]))for(let S=0;S<3;S++){const b=(S+1)%3,y=l[S],N=l[b],L=Jo[c[S]],q=Jo[c[b]],z=`${y}_${N}`,T=`${N}_${y}`;T in f&&f[T]?(il.dot(f[T].normal)<=r&&(d.push(L.x,L.y,L.z),d.push(q.x,q.y,q.z)),f[T]=null):z in f||(f[z]={index0:u[S],index1:u[b],normal:il.clone()})}}for(const p in f)if(f[p]){const{index0:_,index1:v}=f[p];Yo.fromBufferAttribute(a,_),Zo.fromBufferAttribute(a,v),d.push(Yo.x,Yo.y,Yo.z),d.push(Zo.x,Zo.y,Zo.z)}this.setAttribute("position",new Vt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Wi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,h=r-1,u;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),u=n[s]-o,u<0)a=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);const c=n[s],f=n[s+1]-c,d=(o-c)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),h=t||(o.isVector2?new Ze:new $);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new $,s=[],r=[],o=[],a=new $,h=new cn;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new $)}r[0]=new $,o[0]=new $;let u=Number.MAX_VALUE;const c=Math.abs(s[0].x),l=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=u&&(u=c,n.set(1,0,0)),l<=u&&(u=l,n.set(0,1,0)),f<=u&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Kt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Kt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(h.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ac extends Wi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(e,t=new Ze){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let h=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),l=Math.sin(this.aRotation),f=h-this.aX,d=u-this.aY;h=f*c-d*l+this.aX,u=f*l+d*c+this.aY}return n.set(h,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Uf extends Ac{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function fu(){let i=0,e=0,t=0,n=0;function s(r,o,a,h){i=r,e=a,t=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,u){s(o,a,u*(a-r),u*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,u,c,l){let f=(o-r)/u-(a-r)/(u+c)+(a-o)/c,d=(a-o)/c-(h-o)/(c+l)+(h-a)/l;f*=c,d*=c,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const $o=new $,sl=new fu,rl=new fu,ol=new fu;class Rc extends Wi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new $){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let u,c;this.closed||a>0?u=s[(a-1)%r]:($o.subVectors(s[0],s[1]).add(s[0]),u=$o);const l=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:($o.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=$o),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(u.distanceToSquared(l),d),_=Math.pow(l.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(c),d);_<1e-4&&(_=1),p<1e-4&&(p=_),v<1e-4&&(v=_),sl.initNonuniformCatmullRom(u.x,l.x,f.x,c.x,p,_,v),rl.initNonuniformCatmullRom(u.y,l.y,f.y,c.y,p,_,v),ol.initNonuniformCatmullRom(u.z,l.z,f.z,c.z,p,_,v)}else this.curveType==="catmullrom"&&(sl.initCatmullRom(u.x,l.x,f.x,c.x,this.tension),rl.initCatmullRom(u.y,l.y,f.y,c.y,this.tension),ol.initCatmullRom(u.z,l.z,f.z,c.z,this.tension));return n.set(sl.calc(h),rl.calc(h),ol.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new $().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function eh(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,h=i*a;return(2*t-2*n+r+o)*h+(-3*t+3*n-2*r-o)*a+r*i+t}function ip(i,e){const t=1-i;return t*t*e}function sp(i,e){return 2*(1-i)*i*e}function rp(i,e){return i*i*e}function eo(i,e,t,n){return ip(i,e)+sp(i,t)+rp(i,n)}function op(i,e){const t=1-i;return t*t*t*e}function ap(i,e){const t=1-i;return 3*t*t*i*e}function cp(i,e){return 3*(1-i)*i*i*e}function lp(i,e){return i*i*i*e}function to(i,e,t,n,s){return op(i,e)+ap(i,t)+cp(i,n)+lp(i,s)}class du extends Wi{constructor(e=new Ze,t=new Ze,n=new Ze,s=new Ze){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ze){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(to(e,s.x,r.x,o.x,a.x),to(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Nf extends Wi{constructor(e=new $,t=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new $){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(to(e,s.x,r.x,o.x,a.x),to(e,s.y,r.y,o.y,a.y),to(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class pu extends Wi{constructor(e=new Ze,t=new Ze){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ze){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ze){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ff extends Wi{constructor(e=new $,t=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new $){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mu extends Wi{constructor(e=new Ze,t=new Ze,n=new Ze){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ze){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(eo(e,s.x,r.x,o.x),eo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gu extends Wi{constructor(e=new $,t=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(eo(e,s.x,r.x,o.x),eo(e,s.y,r.y,o.y),eo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xu extends Wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ze){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,h=s[o===0?o:o-1],u=s[o],c=s[o>s.length-2?s.length-1:o+1],l=s[o>s.length-3?s.length-1:o+2];return n.set(eh(a,h.x,u.x,c.x,l.x),eh(a,h.y,u.y,c.y,l.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ze().fromArray(s))}return this}}var ac=Object.freeze({__proto__:null,ArcCurve:Uf,CatmullRomCurve3:Rc,CubicBezierCurve:du,CubicBezierCurve3:Nf,EllipseCurve:Ac,LineCurve:pu,LineCurve3:Ff,QuadraticBezierCurve:mu,QuadraticBezierCurve3:gu,SplineCurve:xu});class Of extends Wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ac[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],h=a.getLength(),u=h===0?0:1-o/h;return a.getPointAt(u,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,h=o.getPoints(a);for(let u=0;u<h.length;u++){const c=h[u];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new ac[s.type]().fromJSON(s))}return this}}class co extends Of{constructor(e){super(),this.type="Path",this.currentPoint=new Ze,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new pu(this.currentPoint.clone(),new Ze(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new mu(this.currentPoint.clone(),new Ze(e,t),new Ze(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new du(this.currentPoint.clone(),new Ze(e,t),new Ze(n,s),new Ze(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new xu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+a,t+h,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,h){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,n,s,r,o,a,h),this}absellipse(e,t,n,s,r,o,a,h){const u=new Ac(e,t,n,s,r,o,a,h);if(this.curves.length>0){const l=u.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class xi extends co{constructor(e){super(e),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new co().fromJSON(s))}return this}}function up(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Bf(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,h,u;if(n&&(r=mp(i,e,r,t)),i.length>80*t){a=1/0,h=1/0;let c=-1/0,l=-1/0;for(let f=t;f<s;f+=t){const d=i[f],p=i[f+1];d<a&&(a=d),p<h&&(h=p),d>c&&(c=d),p>l&&(l=p)}u=Math.max(c-a,l-h),u=u!==0?32767/u:0}return lo(r,o,t,a,h,u,0),o}function Bf(i,e,t,n,s){let r;if(s===wp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=th(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=th(o/n|0,i[o],i[o+1],r);return r&&Ar(r,r.next)&&(ho(r),r=r.next),r}function qs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ar(t,t.next)||wn(t.prev,t,t.next)===0)){if(ho(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function lo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Mp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const h=i.prev,u=i.next;if(r?fp(i,n,s,r):hp(i)){e.push(h.i,i.i,u.i),ho(i),i=u.next,a=u.next;continue}if(i=u,i===a){o?o===1?(i=dp(qs(i),e),lo(i,e,t,n,s,r,2)):o===2&&pp(i,e,t,n,s,r):lo(qs(i),e,t,n,s,r,1);break}}}function hp(i){const e=i.prev,t=i,n=i.next;if(wn(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,h=t.y,u=n.y,c=Math.min(s,r,o),l=Math.min(a,h,u),f=Math.max(s,r,o),d=Math.max(a,h,u);let p=n.next;for(;p!==e;){if(p.x>=c&&p.x<=f&&p.y>=l&&p.y<=d&&jr(s,a,r,h,o,u,p.x,p.y)&&wn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function fp(i,e,t,n){const s=i.prev,r=i,o=i.next;if(wn(s,r,o)>=0)return!1;const a=s.x,h=r.x,u=o.x,c=s.y,l=r.y,f=o.y,d=Math.min(a,h,u),p=Math.min(c,l,f),_=Math.max(a,h,u),v=Math.max(c,l,f),m=Pl(d,p,e,t,n),S=Pl(_,v,e,t,n);let b=i.prevZ,y=i.nextZ;for(;b&&b.z>=m&&y&&y.z<=S;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=v&&b!==s&&b!==o&&jr(a,c,h,l,u,f,b.x,b.y)&&wn(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=_&&y.y>=p&&y.y<=v&&y!==s&&y!==o&&jr(a,c,h,l,u,f,y.x,y.y)&&wn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=m;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=v&&b!==s&&b!==o&&jr(a,c,h,l,u,f,b.x,b.y)&&wn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=v&&y!==s&&y!==o&&jr(a,c,h,l,u,f,y.x,y.y)&&wn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function dp(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Ar(n,s)&&Vf(n,t,t.next,s)&&uo(n,s)&&uo(s,n)&&(e.push(n.i,t.i,s.i),ho(t),ho(t.next),t=i=s),t=t.next}while(t!==i);return qs(t)}function pp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&bp(o,a)){let h=Gf(o,a);o=qs(o,o.next),h=qs(h,h.next),lo(o,e,t,n,s,r,0),lo(h,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function mp(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,h=r<o-1?e[r+1]*n:i.length,u=Bf(i,a,h,n,!1);u===u.next&&(u.steiner=!0),s.push(yp(u))}s.sort(gp);for(let r=0;r<s.length;r++)t=xp(s[r],t);return t}function gp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function xp(i,e){const t=vp(i,e);if(!t)return e;const n=Gf(t,i);return qs(n,n.next),qs(t,t.next)}function vp(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(Ar(i,t))return t;do{if(Ar(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const l=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(l<=n&&l>r&&(r=l,o=t.x<t.next.x?t:t.next,l===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,h=o.x,u=o.y;let c=1/0;t=o;do{if(n>=t.x&&t.x>=h&&n!==t.x&&kf(s<u?n:r,s,h,u,s<u?r:n,s,t.x,t.y)){const l=Math.abs(s-t.y)/(n-t.x);uo(t,i)&&(l<c||l===c&&(t.x>o.x||t.x===o.x&&_p(o,t)))&&(o=t,c=l)}t=t.next}while(t!==a);return o}function _p(i,e){return wn(i.prev,i,e.prev)<0&&wn(e.next,i,i.next)<0}function Mp(i,e,t,n){let s=i;do s.z===0&&(s.z=Pl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Sp(s)}function Sp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let h=t;for(;a>0||h>0&&o;)a!==0&&(h===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Pl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function yp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function kf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function jr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&kf(i,e,t,n,s,r,o,a)}function bp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ep(i,e)&&(uo(i,e)&&uo(e,i)&&Tp(i,e)&&(wn(i.prev,i,e.prev)||wn(i,e.prev,e))||Ar(i,e)&&wn(i.prev,i,i.next)>0&&wn(e.prev,e,e.next)>0)}function wn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ar(i,e){return i.x===e.x&&i.y===e.y}function Vf(i,e,t,n){const s=Qo(wn(i,e,t)),r=Qo(wn(i,e,n)),o=Qo(wn(t,n,i)),a=Qo(wn(t,n,e));return!!(s!==r&&o!==a||s===0&&Ko(i,t,e)||r===0&&Ko(i,n,e)||o===0&&Ko(t,i,n)||a===0&&Ko(t,e,n))}function Ko(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Qo(i){return i>0?1:i<0?-1:0}function Ep(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Vf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function uo(i,e){return wn(i.prev,i,i.next)<0?wn(i,e,i.next)>=0&&wn(i,i.prev,e)>=0:wn(i,e,i.prev)<0||wn(i,i.next,e)<0}function Tp(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Gf(i,e){const t=Dl(i.i,i.x,i.y),n=Dl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function th(i,e,t,n){const s=Dl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ho(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Ap{static triangulate(e,t,n=2){return up(e,t,n)}}class Zi{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Zi.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];nh(e),ih(n,e);let o=e.length;t.forEach(nh);for(let h=0;h<t.length;h++)s.push(o),o+=t[h].length,ih(n,t[h]);const a=Ap.triangulate(n,s);for(let h=0;h<a.length;h+=3)r.push(a.slice(h,h+3));return r}}function nh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ih(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ni extends Qt{constructor(e=new xi([new Ze(.5,.5),new Ze(-.5,.5),new Ze(-.5,-.5),new Ze(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,h=e.length;a<h;a++){const u=e[a];o(u)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function o(a){const h=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,l=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Rp;let b,y=!1,N,L,q,z;m&&(b=m.getSpacedPoints(c),y=!0,f=!1,N=m.computeFrenetFrames(c,!1),L=new $,q=new $,z=new $),f||(v=0,d=0,p=0,_=0);const T=a.extractPoints(u);let w=T.shape;const j=T.holes;if(!Zi.isClockWise(w)){w=w.reverse();for(let Ne=0,Ee=j.length;Ne<Ee;Ne++){const we=j[Ne];Zi.isClockWise(we)&&(j[Ne]=we.reverse())}}function re(Ne){const we=10000000000000001e-36;let De=Ne[0];for(let Fe=1;Fe<=Ne.length;Fe++){const Ve=Fe%Ne.length,Ke=Ne[Ve],Ct=Ke.x-De.x,Dt=Ke.y-De.y,V=Ct*Ct+Dt*Dt,A=Math.max(Math.abs(Ke.x),Math.abs(Ke.y),Math.abs(De.x),Math.abs(De.y)),fe=we*A*A;if(V<=fe){Ne.splice(Ve,1),Fe--;continue}De=Ke}}re(w),j.forEach(re);const he=j.length,ce=w;for(let Ne=0;Ne<he;Ne++){const Ee=j[Ne];w=w.concat(Ee)}function xe(Ne,Ee,we){return Ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ne.clone().addScaledVector(Ee,we)}const Be=w.length;function de(Ne,Ee,we){let De,Fe,Ve;const Ke=Ne.x-Ee.x,Ct=Ne.y-Ee.y,Dt=we.x-Ne.x,V=we.y-Ne.y,A=Ke*Ke+Ct*Ct,fe=Ke*V-Ct*Dt;if(Math.abs(fe)>Number.EPSILON){const G=Math.sqrt(A),me=Math.sqrt(Dt*Dt+V*V),se=Ee.x-Ct/G,ke=Ee.y+Ke/G,ye=we.x-V/me,E=we.y+Dt/me,F=((ye-se)*V-(E-ke)*Dt)/(Ke*V-Ct*Dt);De=se+Ke*F-Ne.x,Fe=ke+Ct*F-Ne.y;const R=De*De+Fe*Fe;if(R<=2)return new Ze(De,Fe);Ve=Math.sqrt(R/2)}else{let G=!1;Ke>Number.EPSILON?Dt>Number.EPSILON&&(G=!0):Ke<-Number.EPSILON?Dt<-Number.EPSILON&&(G=!0):Math.sign(Ct)===Math.sign(V)&&(G=!0),G?(De=-Ct,Fe=Ke,Ve=Math.sqrt(A)):(De=Ke,Fe=Ct,Ve=Math.sqrt(A/2))}return new Ze(De/Ve,Fe/Ve)}const Ce=[];for(let Ne=0,Ee=ce.length,we=Ee-1,De=Ne+1;Ne<Ee;Ne++,we++,De++)we===Ee&&(we=0),De===Ee&&(De=0),Ce[Ne]=de(ce[Ne],ce[we],ce[De]);const Ue=[];let $e,Le=Ce.concat();for(let Ne=0,Ee=he;Ne<Ee;Ne++){const we=j[Ne];$e=[];for(let De=0,Fe=we.length,Ve=Fe-1,Ke=De+1;De<Fe;De++,Ve++,Ke++)Ve===Fe&&(Ve=0),Ke===Fe&&(Ke=0),$e[De]=de(we[De],we[Ve],we[Ke]);Ue.push($e),Le=Le.concat($e)}let He;if(v===0)He=Zi.triangulateShape(ce,j);else{const Ne=[],Ee=[];for(let we=0;we<v;we++){const De=we/v,Fe=d*Math.cos(De*Math.PI/2),Ve=p*Math.sin(De*Math.PI/2)+_;for(let Ke=0,Ct=ce.length;Ke<Ct;Ke++){const Dt=xe(ce[Ke],Ce[Ke],Ve);_e(Dt.x,Dt.y,-Fe),De===0&&Ne.push(Dt)}for(let Ke=0,Ct=he;Ke<Ct;Ke++){const Dt=j[Ke];$e=Ue[Ke];const V=[];for(let A=0,fe=Dt.length;A<fe;A++){const G=xe(Dt[A],$e[A],Ve);_e(G.x,G.y,-Fe),De===0&&V.push(G)}De===0&&Ee.push(V)}}He=Zi.triangulateShape(Ne,Ee)}const ct=He.length,Ie=p+_;for(let Ne=0;Ne<Be;Ne++){const Ee=f?xe(w[Ne],Le[Ne],Ie):w[Ne];y?(q.copy(N.normals[0]).multiplyScalar(Ee.x),L.copy(N.binormals[0]).multiplyScalar(Ee.y),z.copy(b[0]).add(q).add(L),_e(z.x,z.y,z.z)):_e(Ee.x,Ee.y,0)}for(let Ne=1;Ne<=c;Ne++)for(let Ee=0;Ee<Be;Ee++){const we=f?xe(w[Ee],Le[Ee],Ie):w[Ee];y?(q.copy(N.normals[Ne]).multiplyScalar(we.x),L.copy(N.binormals[Ne]).multiplyScalar(we.y),z.copy(b[Ne]).add(q).add(L),_e(z.x,z.y,z.z)):_e(we.x,we.y,l/c*Ne)}for(let Ne=v-1;Ne>=0;Ne--){const Ee=Ne/v,we=d*Math.cos(Ee*Math.PI/2),De=p*Math.sin(Ee*Math.PI/2)+_;for(let Fe=0,Ve=ce.length;Fe<Ve;Fe++){const Ke=xe(ce[Fe],Ce[Fe],De);_e(Ke.x,Ke.y,l+we)}for(let Fe=0,Ve=j.length;Fe<Ve;Fe++){const Ke=j[Fe];$e=Ue[Fe];for(let Ct=0,Dt=Ke.length;Ct<Dt;Ct++){const V=xe(Ke[Ct],$e[Ct],De);y?_e(V.x,V.y+b[c-1].y,b[c-1].x+we):_e(V.x,V.y,l+we)}}}le(),ue();function le(){const Ne=s.length/3;if(f){let Ee=0,we=Be*Ee;for(let De=0;De<ct;De++){const Fe=He[De];Pe(Fe[2]+we,Fe[1]+we,Fe[0]+we)}Ee=c+v*2,we=Be*Ee;for(let De=0;De<ct;De++){const Fe=He[De];Pe(Fe[0]+we,Fe[1]+we,Fe[2]+we)}}else{for(let Ee=0;Ee<ct;Ee++){const we=He[Ee];Pe(we[2],we[1],we[0])}for(let Ee=0;Ee<ct;Ee++){const we=He[Ee];Pe(we[0]+Be*c,we[1]+Be*c,we[2]+Be*c)}}n.addGroup(Ne,s.length/3-Ne,0)}function ue(){const Ne=s.length/3;let Ee=0;ze(ce,Ee),Ee+=ce.length;for(let we=0,De=j.length;we<De;we++){const Fe=j[we];ze(Fe,Ee),Ee+=Fe.length}n.addGroup(Ne,s.length/3-Ne,1)}function ze(Ne,Ee){let we=Ne.length;for(;--we>=0;){const De=we;let Fe=we-1;Fe<0&&(Fe=Ne.length-1);for(let Ve=0,Ke=c+v*2;Ve<Ke;Ve++){const Ct=Be*Ve,Dt=Be*(Ve+1),V=Ee+De+Ct,A=Ee+Fe+Ct,fe=Ee+Fe+Dt,G=Ee+De+Dt;dt(V,A,fe,G)}}}function _e(Ne,Ee,we){h.push(Ne),h.push(Ee),h.push(we)}function Pe(Ne,Ee,we){Nt(Ne),Nt(Ee),Nt(we);const De=s.length/3,Fe=S.generateTopUV(n,s,De-3,De-2,De-1);Z(Fe[0]),Z(Fe[1]),Z(Fe[2])}function dt(Ne,Ee,we,De){Nt(Ne),Nt(Ee),Nt(De),Nt(Ee),Nt(we),Nt(De);const Fe=s.length/3,Ve=S.generateSideWallUV(n,s,Fe-6,Fe-3,Fe-2,Fe-1);Z(Ve[0]),Z(Ve[1]),Z(Ve[3]),Z(Ve[1]),Z(Ve[2]),Z(Ve[3])}function Nt(Ne){s.push(h[Ne*3+0]),s.push(h[Ne*3+1]),s.push(h[Ne*3+2])}function Z(Ne){r.push(Ne.x),r.push(Ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ac[s.type]().fromJSON(s)),new Ni(n,e.options)}}const Rp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],h=e[n*3+1],u=e[s*3],c=e[s*3+1];return[new Ze(r,o),new Ze(a,h),new Ze(u,c)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],h=e[t*3+2],u=e[n*3],c=e[n*3+1],l=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],v=e[r*3+1],m=e[r*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new Ze(o,1-h),new Ze(u,1-l),new Ze(f,1-p),new Ze(_,1-m)]:[new Ze(a,1-h),new Ze(c,1-l),new Ze(d,1-p),new Ze(v,1-m)]}};function Cp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Mr extends xo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Mr(e.radius,e.detail)}}class vu extends xo{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new vu(e.radius,e.detail)}}class In extends Qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),h=Math.floor(s),u=a+1,c=h+1,l=e/a,f=t/h,d=[],p=[],_=[],v=[];for(let m=0;m<c;m++){const S=m*f-o;for(let b=0;b<u;b++){const y=b*l-r;p.push(y,-S,0),_.push(0,0,1),v.push(b/a),v.push(1-m/h)}}for(let m=0;m<h;m++)for(let S=0;S<a;S++){const b=S+u*m,y=S+u*(m+1),N=S+1+u*(m+1),L=S+1+u*m;d.push(b,y,L),d.push(y,N,L)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new In(e.width,e.height,e.widthSegments,e.heightSegments)}}class Rr extends Qt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],h=[],u=[],c=[];let l=e;const f=(t-e)/s,d=new $,p=new Ze;for(let _=0;_<=s;_++){for(let v=0;v<=n;v++){const m=r+v/n*o;d.x=l*Math.cos(m),d.y=l*Math.sin(m),h.push(d.x,d.y,d.z),u.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,c.push(p.x,p.y)}l+=f}for(let _=0;_<s;_++){const v=_*(n+1);for(let m=0;m<n;m++){const S=m+v,b=S,y=S+n+1,N=S+n+2,L=S+1;a.push(b,y,L),a.push(y,N,L)}}this.setIndex(a),this.setAttribute("position",new Vt(h,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class vo extends Qt{constructor(e=new xi([new Ze(0,.5),new Ze(-.5,-.5),new Ze(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,h=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(a,h,c),a+=h,h=0;this.setIndex(n),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(o,2));function u(c){const l=s.length/3,f=c.extractPoints(t);let d=f.shape;const p=f.holes;Zi.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,m=p.length;v<m;v++){const S=p[v];Zi.isClockWise(S)===!0&&(p[v]=S.reverse())}const _=Zi.triangulateShape(d,p);for(let v=0,m=p.length;v<m;v++){const S=p[v];d=d.concat(S)}for(let v=0,m=d.length;v<m;v++){const S=d[v];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let v=0,m=_.length;v<m;v++){const S=_[v],b=S[0]+l,y=S[1]+l,N=S[2]+l;n.push(b,y,N),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Pp(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new vo(n,e.curveSegments)}}function Pp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class vi extends Qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const h=Math.min(o+a,Math.PI);let u=0;const c=[],l=new $,f=new $,d=[],p=[],_=[],v=[];for(let m=0;m<=n;m++){const S=[],b=m/n;let y=0;m===0&&o===0?y=.5/t:m===n&&h===Math.PI&&(y=-.5/t);for(let N=0;N<=t;N++){const L=N/t;l.x=-e*Math.cos(s+L*r)*Math.sin(o+b*a),l.y=e*Math.cos(o+b*a),l.z=e*Math.sin(s+L*r)*Math.sin(o+b*a),p.push(l.x,l.y,l.z),f.copy(l).normalize(),_.push(f.x,f.y,f.z),v.push(L+y,1-b),S.push(u++)}c.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){const b=c[m][S+1],y=c[m][S],N=c[m+1][S],L=c[m+1][S+1];(m!==0||o>0)&&d.push(b,y,L),(m!==n-1||h<Math.PI)&&d.push(y,N,L)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class fo extends Qt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],h=[],u=[],c=new $,l=new $,f=new $;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const _=p/s*r,v=d/n*Math.PI*2;l.x=(e+t*Math.cos(v))*Math.cos(_),l.y=(e+t*Math.cos(v))*Math.sin(_),l.z=t*Math.sin(v),a.push(l.x,l.y,l.z),c.x=e*Math.cos(_),c.y=e*Math.sin(_),f.subVectors(l,c).normalize(),h.push(f.x,f.y,f.z),u.push(p/s),u.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const _=(s+1)*d+p-1,v=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,S=(s+1)*d+p;o.push(_,v,S),o.push(v,m,S)}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class _o extends Qt{constructor(e=new gu(new $(-1,-1,0),new $(-1,1,0),new $(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new $,h=new $,u=new Ze;let c=new $;const l=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function _(){for(let b=0;b<t;b++)v(b);v(r===!1?t:0),S(),m()}function v(b){c=e.getPointAt(b/t,c);const y=o.normals[b],N=o.binormals[b];for(let L=0;L<=s;L++){const q=L/s*Math.PI*2,z=Math.sin(q),T=-Math.cos(q);h.x=T*y.x+z*N.x,h.y=T*y.y+z*N.y,h.z=T*y.z+z*N.z,h.normalize(),f.push(h.x,h.y,h.z),a.x=c.x+n*h.x,a.y=c.y+n*h.y,a.z=c.z+n*h.z,l.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=t;b++)for(let y=1;y<=s;y++){const N=(s+1)*(b-1)+(y-1),L=(s+1)*b+(y-1),q=(s+1)*b+y,z=(s+1)*(b-1)+y;p.push(N,L,z),p.push(L,q,z)}}function S(){for(let b=0;b<=t;b++)for(let y=0;y<=s;y++)u.x=b/t,u.y=y/s,d.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new _o(new ac[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Hf extends Rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Mn extends Hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Kn extends Mn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Wf extends Hi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Xf extends Hi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qf extends Hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jf extends Hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Cc extends fn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Dp extends Cc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const al=new cn,sh=new $,rh=new $;class Yf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=Ri,this.map=null,this.mapPass=null,this.matrix=new cn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tc,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new yn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;sh.setFromMatrixPosition(e.matrixWorld),t.position.copy(sh),rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rh),t.updateMatrixWorld(),al.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(al,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(al)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const oh=new cn,Xr=new $,cl=new $;class Ip extends Yf{constructor(){super(new _i(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new yn(2,1,1,1),new yn(0,1,1,1),new yn(3,1,1,1),new yn(1,1,1,1),new yn(3,0,1,1),new yn(1,0,1,1)],this._cubeDirections=[new $(1,0,0),new $(-1,0,0),new $(0,0,1),new $(0,0,-1),new $(0,1,0),new $(0,-1,0)],this._cubeUps=[new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,0,1),new $(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Xr),cl.copy(n.position),cl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(cl),n.updateMatrixWorld(),s.makeTranslation(-Xr.x,-Xr.y,-Xr.z),oh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oh,n.coordinateSystem,n.reversedDepth)}}class Cr extends Cc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ip}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Pc extends ou{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,h=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=c*this.view.offsetY,h=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Lp extends Yf{constructor(){super(new Pc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zp extends Cc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Lp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Zf extends _i{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Jf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const ah=new cn;class Up{constructor(e,t,n=0,s=1/0){this.ray=new go(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new bc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ah.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ah),this}intersectObject(e,t=!0,n=[]){return Il(e,this,n,t),n.sort(ch),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Il(e[s],this,n,t);return n.sort(ch),n}}function ch(i,e){return i.distance-e.distance}function Il(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Il(r[o],e,t,!0)}}class Np{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Kt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Kt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Fp extends wr{constructor(e=10,t=10,n=4473924,s=8947848){n=new Lt(n),s=new Lt(s);const r=t/2,o=e/t,a=e/2,h=[],u=[];for(let f=0,d=0,p=-a;f<=t;f++,p+=o){h.push(-a,0,p,a,0,p),h.push(p,0,-a,p,0,a);const _=f===r?n:s;_.toArray(u,d),d+=3,_.toArray(u,d),d+=3,_.toArray(u,d),d+=3,_.toArray(u,d),d+=3}const c=new Qt;c.setAttribute("position",new Vt(h,3)),c.setAttribute("color",new Vt(u,3));const l=new Xs({vertexColors:!0,toneMapped:!1});super(c,l),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const ea=new Gi;class Op extends wr{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Qt;r.setIndex(new Yn(n,1)),r.setAttribute("position",new Yn(s,3)),super(r,new Xs({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&ea.setFromObject(this.object),ea.isEmpty())return;const e=ea.min,t=ea.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Bp extends Ts{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function lh(i,e,t,n){const s=kp(n);switch(t){case Kl:return i*e;case vc:return i*e/s.components*s.byteLength;case _c:return i*e/s.components*s.byteLength;case eu:return i*e*2/s.components*s.byteLength;case Mc:return i*e*2/s.components*s.byteLength;case Ql:return i*e*3/s.components*s.byteLength;case li:return i*e*4/s.components*s.byteLength;case Sc:return i*e*4/s.components*s.byteLength;case Zr:case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $r:case Kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pa:case Ia:return Math.max(i,16)*Math.max(e,8)/4;case Ca:case Da:return Math.max(i,8)*Math.max(e,8)/2;case La:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ya:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ja:case $a:case Ka:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qa:case ec:return Math.ceil(i/4)*Math.ceil(e/4)*8;case tc:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kp(i){switch(i){case Ri:case Yl:return{byteLength:1,components:1};case yr:case Zl:case Si:return{byteLength:2,components:1};case gc:case xc:return{byteLength:2,components:4};case bs:case mc:case Ai:return{byteLength:4,components:1};case Jl:case $l:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $f(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Vp(i){const e=new WeakMap;function t(a,h){const u=a.array,c=a.usage,l=u.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,u,c),a.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:l}}function n(a,h,u){const c=h.array,l=h.updateRanges;if(i.bindBuffer(u,a),l.length===0)i.bufferSubData(u,0,c);else{l.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<l.length;d++){const p=l[f],_=l[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,l[f]=_)}l.length=f+1;for(let d=0,p=l.length;d<p;d++){const _=l[d];i.bufferSubData(u,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const h=e.get(a);h&&(i.deleteBuffer(h.buffer),e.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,h));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,h),u.version=a.version}}return{get:s,remove:r,update:o}}var Gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hp=`#ifdef USE_ALPHAHASH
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
#endif`,Wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yp=`#ifdef USE_AOMAP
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
#endif`,Zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jp=`#ifdef USE_BATCHING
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
#endif`,$p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,e0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,t0=`#ifdef USE_IRIDESCENCE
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
#endif`,n0=`#ifdef USE_BUMPMAP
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,h0=`#define PI 3.141592653589793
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
} // validated`,f0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,d0=`vec3 transformedNormal = objectNormal;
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
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v0="gl_FragColor = linearToOutputTexel( gl_FragColor );",_0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C0=`#ifdef USE_GRADIENTMAP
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
}`,P0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L0=`uniform bool receiveShadow;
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
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,U0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B0=`PhysicalMaterial material;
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
#endif`,k0=`struct PhysicalMaterial {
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
}`,V0=`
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,X0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$0=`#if defined( USE_POINTS_UV )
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
#endif`,K0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`#ifdef USE_MORPHTARGETS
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
#endif`,sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,um=`#ifdef USE_NORMALMAP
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
#endif`,hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wm=`float getShadowMask() {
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
}`,Am=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gm=`uniform sampler2D t2D;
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`#include <common>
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
}`,Ym=`#if DEPTH_PACKING == 3200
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
}`,Zm=`#define DISTANCE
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
}`,Jm=`#define DISTANCE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`uniform float scale;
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
}`,e1=`uniform vec3 diffuse;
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
}`,t1=`#include <common>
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
}`,n1=`uniform vec3 diffuse;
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
}`,i1=`#define LAMBERT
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
}`,s1=`#define LAMBERT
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
}`,r1=`#define MATCAP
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
}`,o1=`#define MATCAP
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
}`,a1=`#define NORMAL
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
}`,c1=`#define NORMAL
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
}`,l1=`#define PHONG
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
}`,u1=`#define PHONG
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
}`,h1=`#define STANDARD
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
}`,f1=`#define STANDARD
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
}`,d1=`#define TOON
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
}`,p1=`#define TOON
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
}`,m1=`uniform float size;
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
}`,g1=`uniform vec3 diffuse;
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
}`,x1=`#include <common>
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
}`,v1=`uniform vec3 color;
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
}`,_1=`uniform float rotation;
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
}`,M1=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Gp,alphahash_pars_fragment:Hp,alphamap_fragment:Wp,alphamap_pars_fragment:Xp,alphatest_fragment:qp,alphatest_pars_fragment:jp,aomap_fragment:Yp,aomap_pars_fragment:Zp,batching_pars_vertex:Jp,batching_vertex:$p,begin_vertex:Kp,beginnormal_vertex:Qp,bsdfs:e0,iridescence_fragment:t0,bumpmap_pars_fragment:n0,clipping_planes_fragment:i0,clipping_planes_pars_fragment:s0,clipping_planes_pars_vertex:r0,clipping_planes_vertex:o0,color_fragment:a0,color_pars_fragment:c0,color_pars_vertex:l0,color_vertex:u0,common:h0,cube_uv_reflection_fragment:f0,defaultnormal_vertex:d0,displacementmap_pars_vertex:p0,displacementmap_vertex:m0,emissivemap_fragment:g0,emissivemap_pars_fragment:x0,colorspace_fragment:v0,colorspace_pars_fragment:_0,envmap_fragment:M0,envmap_common_pars_fragment:S0,envmap_pars_fragment:y0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:z0,envmap_vertex:E0,fog_vertex:T0,fog_pars_vertex:w0,fog_fragment:A0,fog_pars_fragment:R0,gradientmap_pars_fragment:C0,lightmap_pars_fragment:P0,lights_lambert_fragment:D0,lights_lambert_pars_fragment:I0,lights_pars_begin:L0,lights_toon_fragment:U0,lights_toon_pars_fragment:N0,lights_phong_fragment:F0,lights_phong_pars_fragment:O0,lights_physical_fragment:B0,lights_physical_pars_fragment:k0,lights_fragment_begin:V0,lights_fragment_maps:G0,lights_fragment_end:H0,logdepthbuf_fragment:W0,logdepthbuf_pars_fragment:X0,logdepthbuf_pars_vertex:q0,logdepthbuf_vertex:j0,map_fragment:Y0,map_pars_fragment:Z0,map_particle_fragment:J0,map_particle_pars_fragment:$0,metalnessmap_fragment:K0,metalnessmap_pars_fragment:Q0,morphinstance_vertex:em,morphcolor_vertex:tm,morphnormal_vertex:nm,morphtarget_pars_vertex:im,morphtarget_vertex:sm,normal_fragment_begin:rm,normal_fragment_maps:om,normal_pars_fragment:am,normal_pars_vertex:cm,normal_vertex:lm,normalmap_pars_fragment:um,clearcoat_normal_fragment_begin:hm,clearcoat_normal_fragment_maps:fm,clearcoat_pars_fragment:dm,iridescence_pars_fragment:pm,opaque_fragment:mm,packing:gm,premultiplied_alpha_fragment:xm,project_vertex:vm,dithering_fragment:_m,dithering_pars_fragment:Mm,roughnessmap_fragment:Sm,roughnessmap_pars_fragment:ym,shadowmap_pars_fragment:bm,shadowmap_pars_vertex:Em,shadowmap_vertex:Tm,shadowmask_pars_fragment:wm,skinbase_vertex:Am,skinning_pars_vertex:Rm,skinning_vertex:Cm,skinnormal_vertex:Pm,specularmap_fragment:Dm,specularmap_pars_fragment:Im,tonemapping_fragment:Lm,tonemapping_pars_fragment:zm,transmission_fragment:Um,transmission_pars_fragment:Nm,uv_pars_fragment:Fm,uv_pars_vertex:Om,uv_vertex:Bm,worldpos_vertex:km,background_vert:Vm,background_frag:Gm,backgroundCube_vert:Hm,backgroundCube_frag:Wm,cube_vert:Xm,cube_frag:qm,depth_vert:jm,depth_frag:Ym,distanceRGBA_vert:Zm,distanceRGBA_frag:Jm,equirect_vert:$m,equirect_frag:Km,linedashed_vert:Qm,linedashed_frag:e1,meshbasic_vert:t1,meshbasic_frag:n1,meshlambert_vert:i1,meshlambert_frag:s1,meshmatcap_vert:r1,meshmatcap_frag:o1,meshnormal_vert:a1,meshnormal_frag:c1,meshphong_vert:l1,meshphong_frag:u1,meshphysical_vert:h1,meshphysical_frag:f1,meshtoon_vert:d1,meshtoon_frag:p1,points_vert:m1,points_frag:g1,shadow_vert:x1,shadow_frag:v1,sprite_vert:_1,sprite_frag:M1},At={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Fi={basic:{uniforms:ri([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:ri([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Lt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:ri([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:ri([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:ri([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Lt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:ri([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:ri([At.points,At.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:ri([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:ri([At.common,At.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:ri([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:ri([At.sprite,At.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:ri([At.common,At.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:ri([At.lights,At.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Fi.physical={uniforms:ri([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const ta={r:0,b:0,g:0},Ds=new Ci,S1=new cn;function y1(i,e,t,n,s,r,o){const a=new Lt(0);let h=r===!0?0:1,u,c,l=null,f=0,d=null;function p(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function _(b){let y=!1;const N=p(b);N===null?m(a,h):N&&N.isColor&&(m(N,1),y=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,y){const N=p(y);N&&(N.isCubeTexture||N.mapping===po)?(c===void 0&&(c=new We(new Pi(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:Tr(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,q,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Ds.copy(y.backgroundRotation),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),c.material.uniforms.envMap.value=N,c.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(S1.makeRotationFromEuler(Ds)),c.material.toneMapped=ln.getTransfer(N.colorSpace)!==_n,(l!==N||f!==N.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,l=N,f=N.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):N&&N.isTexture&&(u===void 0&&(u=new We(new In(2,2),new Rn({name:"BackgroundMaterial",uniforms:Tr(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=N,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=ln.getTransfer(N.colorSpace)!==_n,N.matrixAutoUpdate===!0&&N.updateMatrix(),u.material.uniforms.uvTransform.value.copy(N.matrix),(l!==N||f!==N.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,l=N,f=N.version,d=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null))}function m(b,y){b.getRGB(ta,wf(i)),n.buffers.color.setClear(ta.r,ta.g,ta.b,y,o)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),h=y,m(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(b){h=b,m(a,h)},render:_,addToRenderList:v,dispose:S}}function b1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(w,j,ie,re,he){let ce=!1;const xe=l(re,ie,j);r!==xe&&(r=xe,u(r.object)),ce=d(w,re,ie,he),ce&&p(w,re,ie,he),he!==null&&e.update(he,i.ELEMENT_ARRAY_BUFFER),(ce||o)&&(o=!1,y(w,j,ie,re),he!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(he).buffer))}function h(){return i.createVertexArray()}function u(w){return i.bindVertexArray(w)}function c(w){return i.deleteVertexArray(w)}function l(w,j,ie){const re=ie.wireframe===!0;let he=n[w.id];he===void 0&&(he={},n[w.id]=he);let ce=he[j.id];ce===void 0&&(ce={},he[j.id]=ce);let xe=ce[re];return xe===void 0&&(xe=f(h()),ce[re]=xe),xe}function f(w){const j=[],ie=[],re=[];for(let he=0;he<t;he++)j[he]=0,ie[he]=0,re[he]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:ie,attributeDivisors:re,object:w,attributes:{},index:null}}function d(w,j,ie,re){const he=r.attributes,ce=j.attributes;let xe=0;const Be=ie.getAttributes();for(const de in Be)if(Be[de].location>=0){const Ue=he[de];let $e=ce[de];if($e===void 0&&(de==="instanceMatrix"&&w.instanceMatrix&&($e=w.instanceMatrix),de==="instanceColor"&&w.instanceColor&&($e=w.instanceColor)),Ue===void 0||Ue.attribute!==$e||$e&&Ue.data!==$e.data)return!0;xe++}return r.attributesNum!==xe||r.index!==re}function p(w,j,ie,re){const he={},ce=j.attributes;let xe=0;const Be=ie.getAttributes();for(const de in Be)if(Be[de].location>=0){let Ue=ce[de];Ue===void 0&&(de==="instanceMatrix"&&w.instanceMatrix&&(Ue=w.instanceMatrix),de==="instanceColor"&&w.instanceColor&&(Ue=w.instanceColor));const $e={};$e.attribute=Ue,Ue&&Ue.data&&($e.data=Ue.data),he[de]=$e,xe++}r.attributes=he,r.attributesNum=xe,r.index=re}function _(){const w=r.newAttributes;for(let j=0,ie=w.length;j<ie;j++)w[j]=0}function v(w){m(w,0)}function m(w,j){const ie=r.newAttributes,re=r.enabledAttributes,he=r.attributeDivisors;ie[w]=1,re[w]===0&&(i.enableVertexAttribArray(w),re[w]=1),he[w]!==j&&(i.vertexAttribDivisor(w,j),he[w]=j)}function S(){const w=r.newAttributes,j=r.enabledAttributes;for(let ie=0,re=j.length;ie<re;ie++)j[ie]!==w[ie]&&(i.disableVertexAttribArray(ie),j[ie]=0)}function b(w,j,ie,re,he,ce,xe){xe===!0?i.vertexAttribIPointer(w,j,ie,he,ce):i.vertexAttribPointer(w,j,ie,re,he,ce)}function y(w,j,ie,re){_();const he=re.attributes,ce=ie.getAttributes(),xe=j.defaultAttributeValues;for(const Be in ce){const de=ce[Be];if(de.location>=0){let Ce=he[Be];if(Ce===void 0&&(Be==="instanceMatrix"&&w.instanceMatrix&&(Ce=w.instanceMatrix),Be==="instanceColor"&&w.instanceColor&&(Ce=w.instanceColor)),Ce!==void 0){const Ue=Ce.normalized,$e=Ce.itemSize,Le=e.get(Ce);if(Le===void 0)continue;const He=Le.buffer,ct=Le.type,Ie=Le.bytesPerElement,le=ct===i.INT||ct===i.UNSIGNED_INT||Ce.gpuType===mc;if(Ce.isInterleavedBufferAttribute){const ue=Ce.data,ze=ue.stride,_e=Ce.offset;if(ue.isInstancedInterleavedBuffer){for(let Pe=0;Pe<de.locationSize;Pe++)m(de.location+Pe,ue.meshPerAttribute);w.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Pe=0;Pe<de.locationSize;Pe++)v(de.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,He);for(let Pe=0;Pe<de.locationSize;Pe++)b(de.location+Pe,$e/de.locationSize,ct,Ue,ze*Ie,(_e+$e/de.locationSize*Pe)*Ie,le)}else{if(Ce.isInstancedBufferAttribute){for(let ue=0;ue<de.locationSize;ue++)m(de.location+ue,Ce.meshPerAttribute);w.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let ue=0;ue<de.locationSize;ue++)v(de.location+ue);i.bindBuffer(i.ARRAY_BUFFER,He);for(let ue=0;ue<de.locationSize;ue++)b(de.location+ue,$e/de.locationSize,ct,Ue,$e*Ie,$e/de.locationSize*ue*Ie,le)}}else if(xe!==void 0){const Ue=xe[Be];if(Ue!==void 0)switch(Ue.length){case 2:i.vertexAttrib2fv(de.location,Ue);break;case 3:i.vertexAttrib3fv(de.location,Ue);break;case 4:i.vertexAttrib4fv(de.location,Ue);break;default:i.vertexAttrib1fv(de.location,Ue)}}}}S()}function N(){z();for(const w in n){const j=n[w];for(const ie in j){const re=j[ie];for(const he in re)c(re[he].object),delete re[he];delete j[ie]}delete n[w]}}function L(w){if(n[w.id]===void 0)return;const j=n[w.id];for(const ie in j){const re=j[ie];for(const he in re)c(re[he].object),delete re[he];delete j[ie]}delete n[w.id]}function q(w){for(const j in n){const ie=n[j];if(ie[w.id]===void 0)continue;const re=ie[w.id];for(const he in re)c(re[he].object),delete re[he];delete ie[w.id]}}function z(){T(),o=!0,r!==s&&(r=s,u(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:T,dispose:N,releaseStatesOfGeometry:L,releaseStatesOfProgram:q,initAttributes:_,enableAttribute:v,disableUnusedAttributes:S}}function E1(i,e,t){let n;function s(u){n=u}function r(u,c){i.drawArrays(n,u,c),t.update(c,n,1)}function o(u,c,l){l!==0&&(i.drawArraysInstanced(n,u,c,l),t.update(c,n,l))}function a(u,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,c,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p];t.update(d,n,1)}function h(u,c,l,f){if(l===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<u.length;p++)o(u[p],c[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,u,0,c,0,f,0,l);let p=0;for(let _=0;_<l;_++)p+=c[_]*f[_];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function T1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const q=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(q){return!(q!==li&&n.convert(q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(q){const z=q===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(q!==Ri&&n.convert(q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&q!==Ai&&!z)}function h(q){if(q==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";q="mediump"}return q==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=h(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const l=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=p>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:l,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:N,maxSamples:L}}function w1(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Ms,a=new Jt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(l,f){const d=l.length!==0||f||n!==0||s;return s=f,n=l.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,f){t=c(l,f,0)},this.setState=function(l,f,d){const p=l.clippingPlanes,_=l.clipIntersection,v=l.clipShadows,m=i.get(l);if(!s||p===null||p.length===0||r&&!v)r?c(null):u();else{const S=r?0:n,b=S*4;let y=m.clippingState||null;h.value=y,y=c(p,f,b,d);for(let N=0;N!==b;++N)y[N]=t[N];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function u(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(l,f,d,p){const _=l!==null?l.length:0;let v=null;if(_!==0){if(v=h.value,p!==!0||v===null){const m=d+_*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(v===null||v.length<m)&&(v=new Float32Array(m));for(let b=0,y=d;b!==_;++b,y+=4)o.copy(l[b]).applyMatrix4(S,a),o.normal.toArray(v,y),v[y+3]=o.constant}h.value=v,h.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}function A1(i){let e=new WeakMap;function t(o,a){return a===no?o.mapping=Vs:a===Aa&&(o.mapping=Gs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===no||a===Aa)if(e.has(o)){const h=e.get(o).texture;return t(h,o.mapping)}else{const h=o.image;if(h&&h.height>0){const u=new Rf(h.height);return u.fromEquirectangularTexture(i,o),e.set(o,u),o.addEventListener("dispose",s),t(u.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const h=e.get(a);h!==void 0&&(e.delete(a),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const mr=4,uh=[.125,.215,.35,.446,.526,.582],Ns=20,ll=new Pc,hh=new Lt;let ul=null,hl=0,fl=0,dl=!1;const Us=(1+Math.sqrt(5))/2,fr=1/Us,fh=[new $(-Us,fr,0),new $(Us,fr,0),new $(-fr,0,Us),new $(fr,0,Us),new $(0,Us,-fr),new $(0,Us,fr),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],R1=new $;class cc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=R1}=r;ul=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,a),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ul,hl,fl),this._renderer.xr.enabled=dl,e.scissorTest=!1,na(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vs||e.mapping===Gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ul=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:Si,format:li,colorSpace:Es,depthBuffer:!1},s=dh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dh(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C1(r)),this._blurMaterial=P1(r,e,t)}return s}_compileMaterial(e){const t=new We(this._lodPlanes[0],e);this._renderer.compile(t,ll)}_sceneToCubeUV(e,t,n,s,r){const h=new _i(90,1,t,n),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,f=l.autoClear,d=l.toneMapping;l.getClearColor(hh),l.toneMapping=ls,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(s),l.clearDepth(),l.setRenderTarget(null));const _=new Hn({name:"PMREM.Background",side:qn,depthWrite:!1,depthTest:!1}),v=new We(new Pi,_);let m=!1;const S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,m=!0):(_.color.copy(hh),m=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(h.up.set(0,u[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+c[b],r.y,r.z)):y===1?(h.up.set(0,0,u[b]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+c[b],r.z)):(h.up.set(0,u[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+c[b]));const N=this._cubeSize;na(s,y*N,b>2?N:0,N,N),l.setRenderTarget(s),m&&l.render(v,h),l.render(e,h)}v.geometry.dispose(),v.material.dispose(),l.toneMapping=d,l.autoClear=f,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Vs||e.mapping===Gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ph());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new We(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const h=this._cubeSize;na(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(o,ll)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=fh[(s-r-1)%fh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const h=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,l=new We(this._lodPlanes[s],u),f=u.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ns-1),_=r/p,v=isFinite(r)?1+Math.floor(c*_):Ns;v>Ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Ns}`);const m=[];let S=0;for(let q=0;q<Ns;++q){const z=q/_,T=Math.exp(-z*z/2);m.push(T),q===0?S+=T:q<v&&(S+=2*T)}for(let q=0;q<m.length;q++)m[q]=m[q]/S;f.envMap.value=e.texture,f.samples.value=v,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=p,f.mipInt.value=b-n;const y=this._sizeLods[s],N=3*y*(s>b-mr?s-b+mr:0),L=4*(this._cubeSize-y);na(t,N,L,3*y,2*y),h.setRenderTarget(t),h.render(l,ll)}}function C1(i){const e=[],t=[],n=[];let s=i;const r=i-mr+1+uh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let h=1/a;o>i-mr?h=uh[o-i+mr-1]:o===0&&(h=0),n.push(h);const u=1/(a-2),c=-u,l=1+u,f=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,p=6,_=3,v=2,m=1,S=new Float32Array(_*p*d),b=new Float32Array(v*p*d),y=new Float32Array(m*p*d);for(let L=0;L<d;L++){const q=L%3*2/3-1,z=L>2?0:-1,T=[q,z,0,q+2/3,z,0,q+2/3,z+1,0,q,z,0,q+2/3,z+1,0,q,z+1,0];S.set(T,_*p*L),b.set(f,v*p*L);const w=[L,L,L,L,L,L];y.set(w,m*p*L)}const N=new Qt;N.setAttribute("position",new Yn(S,_)),N.setAttribute("uv",new Yn(b,v)),N.setAttribute("faceIndex",new Yn(y,m)),e.push(N),s>mr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function dh(i,e,t){const n=new oi(i,e,t);return n.texture.mapping=po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function na(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function P1(i,e,t){const n=new Float32Array(Ns),s=new $(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_u(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function ph(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_u(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function mh(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_u(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function _u(){return`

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
	`}function D1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const h=a.mapping,u=h===no||h===Aa,c=h===Vs||h===Gs;if(u||c){let l=e.get(a);const f=l!==void 0?l.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new cc(i)),l=u?t.fromEquirectangular(a,l):t.fromCubemap(a,l),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),l.texture;if(l!==void 0)return l.texture;{const d=a.image;return u&&d&&d.height>0||c&&d&&s(d)?(t===null&&(t=new cc(i)),l=u?t.fromEquirectangular(a):t.fromCubemap(a),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),a.addEventListener("dispose",r),l.texture):null}}}return a}function s(a){let h=0;const u=6;for(let c=0;c<u;c++)a[c]!==void 0&&h++;return h===u}function r(a){const h=a.target;h.removeEventListener("dispose",r);const u=e.get(h);u!==void 0&&(e.delete(h),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function I1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&oo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function L1(i,e,t,n){const s={},r=new WeakMap;function o(l){const f=l.target;f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(l,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function h(l){const f=l.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function u(l){const f=[],d=l.index,p=l.attributes.position;let _=0;if(d!==null){const S=d.array;_=d.version;for(let b=0,y=S.length;b<y;b+=3){const N=S[b+0],L=S[b+1],q=S[b+2];f.push(N,L,L,q,q,N)}}else if(p!==void 0){const S=p.array;_=p.version;for(let b=0,y=S.length/3-1;b<y;b+=3){const N=b+0,L=b+1,q=b+2;f.push(N,L,L,q,q,N)}}else return;const v=new(Mf(f)?ru:su)(f,1);v.version=_;const m=r.get(l);m&&e.remove(m),r.set(l,v)}function c(l){const f=r.get(l);if(f){const d=l.index;d!==null&&f.version<d.version&&u(l)}else u(l);return r.get(l)}return{get:a,update:h,getWireframeAttribute:c}}function z1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function h(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function u(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function c(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let v=0;for(let m=0;m<p;m++)v+=d[m];t.update(v,n,1)}function l(f,d,p,_){if(p===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<f.length;m++)u(f[m]/o,d[m],_[m]);else{v.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,p);let m=0;for(let S=0;S<p;S++)m+=d[S]*_[S];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=l}function U1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function N1(i,e,t){const n=new WeakMap,s=new yn;function r(o,a,h){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,l=c!==void 0?c.length:0;let f=n.get(a);if(f===void 0||f.count!==l){let T=function(){q.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let b=0;d===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,N=1;y>e.maxTextureSize&&(N=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const L=new Float32Array(y*N*4*l),q=new iu(L,y,N,l);q.type=Ai,q.needsUpdate=!0;const z=b*4;for(let w=0;w<l;w++){const j=v[w],ie=m[w],re=S[w],he=y*N*4*w;for(let ce=0;ce<j.count;ce++){const xe=ce*z;d===!0&&(s.fromBufferAttribute(j,ce),L[he+xe+0]=s.x,L[he+xe+1]=s.y,L[he+xe+2]=s.z,L[he+xe+3]=0),p===!0&&(s.fromBufferAttribute(ie,ce),L[he+xe+4]=s.x,L[he+xe+5]=s.y,L[he+xe+6]=s.z,L[he+xe+7]=0),_===!0&&(s.fromBufferAttribute(re,ce),L[he+xe+8]=s.x,L[he+xe+9]=s.y,L[he+xe+10]=s.z,L[he+xe+11]=re.itemSize===4?s.w:1)}}f={count:l,texture:q,size:new Ze(y,N)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<u.length;_++)d+=u[_];const p=a.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",p),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function F1(i,e,t,n){let s=new WeakMap;function r(h){const u=n.render.frame,c=h.geometry,l=e.get(h,c);if(s.get(l)!==u&&(e.update(l),s.set(l,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==u&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,u))),h.isSkinnedMesh){const f=h.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return l}function o(){s=new WeakMap}function a(h){const u=h.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}const Kf=new jn,gh=new wc(1,1),Qf=new iu,ed=new Ef,td=new au,xh=[],vh=[],_h=new Float32Array(16),Mh=new Float32Array(9),Sh=new Float32Array(4);function Lr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=xh[s];if(r===void 0&&(r=new Float32Array(s),xh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Dc(i,e){let t=vh[e];t===void 0&&(t=new Int32Array(e),vh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function O1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function B1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2fv(this.addr,e),Fn(t,e)}}function k1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nn(t,e))return;i.uniform3fv(this.addr,e),Fn(t,e)}}function V1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4fv(this.addr,e),Fn(t,e)}}function G1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Fn(t,e)}else{if(Nn(t,n))return;Sh.set(n),i.uniformMatrix2fv(this.addr,!1,Sh),Fn(t,n)}}function H1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Fn(t,e)}else{if(Nn(t,n))return;Mh.set(n),i.uniformMatrix3fv(this.addr,!1,Mh),Fn(t,n)}}function W1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Fn(t,e)}else{if(Nn(t,n))return;_h.set(n),i.uniformMatrix4fv(this.addr,!1,_h),Fn(t,n)}}function X1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function q1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2iv(this.addr,e),Fn(t,e)}}function j1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;i.uniform3iv(this.addr,e),Fn(t,e)}}function Y1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4iv(this.addr,e),Fn(t,e)}}function Z1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function J1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2uiv(this.addr,e),Fn(t,e)}}function $1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;i.uniform3uiv(this.addr,e),Fn(t,e)}}function K1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4uiv(this.addr,e),Fn(t,e)}}function Q1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(gh.compareFunction=tu,r=gh):r=Kf,t.setTexture2D(e||r,s)}function eg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ed,s)}function tg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||td,s)}function ng(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qf,s)}function ig(i){switch(i){case 5126:return O1;case 35664:return B1;case 35665:return k1;case 35666:return V1;case 35674:return G1;case 35675:return H1;case 35676:return W1;case 5124:case 35670:return X1;case 35667:case 35671:return q1;case 35668:case 35672:return j1;case 35669:case 35673:return Y1;case 5125:return Z1;case 36294:return J1;case 36295:return $1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ng}}function sg(i,e){i.uniform1fv(this.addr,e)}function rg(i,e){const t=Lr(e,this.size,2);i.uniform2fv(this.addr,t)}function og(i,e){const t=Lr(e,this.size,3);i.uniform3fv(this.addr,t)}function ag(i,e){const t=Lr(e,this.size,4);i.uniform4fv(this.addr,t)}function cg(i,e){const t=Lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function lg(i,e){const t=Lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ug(i,e){const t=Lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function hg(i,e){i.uniform1iv(this.addr,e)}function fg(i,e){i.uniform2iv(this.addr,e)}function dg(i,e){i.uniform3iv(this.addr,e)}function pg(i,e){i.uniform4iv(this.addr,e)}function mg(i,e){i.uniform1uiv(this.addr,e)}function gg(i,e){i.uniform2uiv(this.addr,e)}function xg(i,e){i.uniform3uiv(this.addr,e)}function vg(i,e){i.uniform4uiv(this.addr,e)}function _g(i,e,t){const n=this.cache,s=e.length,r=Dc(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Kf,r[o])}function Mg(i,e,t){const n=this.cache,s=e.length,r=Dc(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ed,r[o])}function Sg(i,e,t){const n=this.cache,s=e.length,r=Dc(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||td,r[o])}function yg(i,e,t){const n=this.cache,s=e.length,r=Dc(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Qf,r[o])}function bg(i){switch(i){case 5126:return sg;case 35664:return rg;case 35665:return og;case 35666:return ag;case 35674:return cg;case 35675:return lg;case 35676:return ug;case 5124:case 35670:return hg;case 35667:case 35671:return fg;case 35668:case 35672:return dg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return xg;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return yg}}class Eg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ig(t.type)}}class Tg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bg(t.type)}}class wg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const pl=/(\w+)(\])?(\[|\.)?/g;function yh(i,e){i.seq.push(e),i.map[e.id]=e}function Ag(i,e,t){const n=i.name,s=n.length;for(pl.lastIndex=0;;){const r=pl.exec(n),o=pl.lastIndex;let a=r[1];const h=r[2]==="]",u=r[3];if(h&&(a=a|0),u===void 0||u==="["&&o+2===s){yh(t,u===void 0?new Eg(a,i,e):new Tg(a,i,e));break}else{let l=t.map[a];l===void 0&&(l=new wg(a),yh(t,l)),t=l}}}class da{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ag(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function bh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Rg=37297;let Cg=0;function Pg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Eh=new Jt;function Dg(i){ln._getMatrix(Eh,ln.workingColorSpace,i);const e=`mat3( ${Eh.elements.map(t=>t.toFixed(4))} )`;switch(ln.getTransfer(i)){case io:return[e,"LinearTransferOETF"];case _n:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Th(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Pg(i.getShaderSource(e),a)}else return r}function Ig(i,e){const t=Dg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Lg(i,e){let t;switch(e){case Vl:t="Linear";break;case Gl:t="Reinhard";break;case Hl:t="Cineon";break;case pc:t="ACESFilmic";break;case Xl:t="AgX";break;case ql:t="Neutral";break;case Wl:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ia=new $;function zg(){ln.getLuminanceCoefficients(ia);const i=ia.x.toFixed(4),e=ia.y.toFixed(4),t=ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ug(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function Ng(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Yr(i){return i!==""}function wh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ah(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Og=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(i){return i.replace(Og,kg)}const Bg=new Map;function kg(i,e){let t=$t[e];if(t===void 0){const n=Bg.get(e);if(n!==void 0)t=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ll(t)}const Vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(i){return i.replace(Vg,Gg)}function Gg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ch(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Hg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ol?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ji&&(e="SHADOWMAP_TYPE_VSM"),e}function Wg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vs:case Gs:e="ENVMAP_TYPE_CUBE";break;case po:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Xg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Gs:e="ENVMAP_MODE_REFRACTION";break}return e}function qg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dc:e="ENVMAP_BLENDING_MULTIPLY";break;case of:e="ENVMAP_BLENDING_MIX";break;case af:e="ENVMAP_BLENDING_ADD";break}return e}function jg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Yg(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const h=Hg(t),u=Wg(t),c=Xg(t),l=qg(t),f=jg(t),d=Ug(t),p=Ng(r),_=s.createProgram();let v,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Yr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Yr).join(`
`),m.length>0&&(m+=`
`)):(v=[Ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),m=[Ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ls?"#define TONE_MAPPING":"",t.toneMapping!==ls?$t.tonemapping_pars_fragment:"",t.toneMapping!==ls?Lg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Ig("linearToOutputTexel",t.outputColorSpace),zg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yr).join(`
`)),o=Ll(o),o=wh(o,t),o=Ah(o,t),a=Ll(a),a=wh(a,t),a=Ah(a,t),o=Rh(o),a=Rh(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Al?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=S+v+o,y=S+m+a,N=bh(s,s.VERTEX_SHADER,b),L=bh(s,s.FRAGMENT_SHADER,y);s.attachShader(_,N),s.attachShader(_,L),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function q(j){if(i.debug.checkShaderErrors){const ie=s.getProgramInfoLog(_)||"",re=s.getShaderInfoLog(N)||"",he=s.getShaderInfoLog(L)||"",ce=ie.trim(),xe=re.trim(),Be=he.trim();let de=!0,Ce=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(de=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,N,L);else{const Ue=Th(s,N,"vertex"),$e=Th(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+ce+`
`+Ue+`
`+$e)}else ce!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ce):(xe===""||Be==="")&&(Ce=!1);Ce&&(j.diagnostics={runnable:de,programLog:ce,vertexShader:{log:xe,prefix:v},fragmentShader:{log:Be,prefix:m}})}s.deleteShader(N),s.deleteShader(L),z=new da(s,_),T=Fg(s,_)}let z;this.getUniforms=function(){return z===void 0&&q(this),z};let T;this.getAttributes=function(){return T===void 0&&q(this),T};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,Rg)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=N,this.fragmentShader=L,this}let Zg=0;class Jg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new $g(e),t.set(e,n)),n}}class $g{constructor(e){this.id=Zg++,this.code=e,this.usedTimes=0}}function Kg(i,e,t,n,s,r,o){const a=new bc,h=new Jg,u=new Set,c=[],l=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return u.add(T),T===0?"uv":`uv${T}`}function v(T,w,j,ie,re){const he=ie.fog,ce=re.geometry,xe=T.isMeshStandardMaterial?ie.environment:null,Be=(T.isMeshStandardMaterial?t:e).get(T.envMap||xe),de=Be&&Be.mapping===po?Be.image.height:null,Ce=p[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));const Ue=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,$e=Ue!==void 0?Ue.length:0;let Le=0;ce.morphAttributes.position!==void 0&&(Le=1),ce.morphAttributes.normal!==void 0&&(Le=2),ce.morphAttributes.color!==void 0&&(Le=3);let He,ct,Ie,le;if(Ce){const Me=Fi[Ce];He=Me.vertexShader,ct=Me.fragmentShader}else He=T.vertexShader,ct=T.fragmentShader,h.update(T),Ie=h.getVertexShaderID(T),le=h.getFragmentShaderID(T);const ue=i.getRenderTarget(),ze=i.state.buffers.depth.getReversed(),_e=re.isInstancedMesh===!0,Pe=re.isBatchedMesh===!0,dt=!!T.map,Nt=!!T.matcap,Z=!!Be,Ne=!!T.aoMap,Ee=!!T.lightMap,we=!!T.bumpMap,De=!!T.normalMap,Fe=!!T.displacementMap,Ve=!!T.emissiveMap,Ke=!!T.metalnessMap,Ct=!!T.roughnessMap,Dt=T.anisotropy>0,V=T.clearcoat>0,A=T.dispersion>0,fe=T.iridescence>0,G=T.sheen>0,me=T.transmission>0,se=Dt&&!!T.anisotropyMap,ke=V&&!!T.clearcoatMap,ye=V&&!!T.clearcoatNormalMap,E=V&&!!T.clearcoatRoughnessMap,F=fe&&!!T.iridescenceMap,R=fe&&!!T.iridescenceThicknessMap,B=G&&!!T.sheenColorMap,Y=G&&!!T.sheenRoughnessMap,ne=!!T.specularMap,J=!!T.specularColorMap,g=!!T.specularIntensityMap,x=me&&!!T.transmissionMap,C=me&&!!T.thicknessMap,D=!!T.gradientMap,U=!!T.alphaMap,I=T.alphaTest>0,W=!!T.alphaHash,ee=!!T.extensions;let k=ls;T.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(k=i.toneMapping);const ve={shaderID:Ce,shaderType:T.type,shaderName:T.name,vertexShader:He,fragmentShader:ct,defines:T.defines,customVertexShaderID:Ie,customFragmentShaderID:le,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:Pe,batchingColor:Pe&&re._colorsTexture!==null,instancing:_e,instancingColor:_e&&re.instanceColor!==null,instancingMorph:_e&&re.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Es,alphaToCoverage:!!T.alphaToCoverage,map:dt,matcap:Nt,envMap:Z,envMapMode:Z&&Be.mapping,envMapCubeUVHeight:de,aoMap:Ne,lightMap:Ee,bumpMap:we,normalMap:De,displacementMap:f&&Fe,emissiveMap:Ve,normalMapObjectSpace:De&&T.normalMapType===hf,normalMapTangentSpace:De&&T.normalMapType===mo,metalnessMap:Ke,roughnessMap:Ct,anisotropy:Dt,anisotropyMap:se,clearcoat:V,clearcoatMap:ke,clearcoatNormalMap:ye,clearcoatRoughnessMap:E,dispersion:A,iridescence:fe,iridescenceMap:F,iridescenceThicknessMap:R,sheen:G,sheenColorMap:B,sheenRoughnessMap:Y,specularMap:ne,specularColorMap:J,specularIntensityMap:g,transmission:me,transmissionMap:x,thicknessMap:C,gradientMap:D,opaque:T.transparent===!1&&T.blending===Os&&T.alphaToCoverage===!1,alphaMap:U,alphaTest:I,alphaHash:W,combine:T.combine,mapUv:dt&&_(T.map.channel),aoMapUv:Ne&&_(T.aoMap.channel),lightMapUv:Ee&&_(T.lightMap.channel),bumpMapUv:we&&_(T.bumpMap.channel),normalMapUv:De&&_(T.normalMap.channel),displacementMapUv:Fe&&_(T.displacementMap.channel),emissiveMapUv:Ve&&_(T.emissiveMap.channel),metalnessMapUv:Ke&&_(T.metalnessMap.channel),roughnessMapUv:Ct&&_(T.roughnessMap.channel),anisotropyMapUv:se&&_(T.anisotropyMap.channel),clearcoatMapUv:ke&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:ye&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:E&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:F&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:R&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:B&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Y&&_(T.sheenRoughnessMap.channel),specularMapUv:ne&&_(T.specularMap.channel),specularColorMapUv:J&&_(T.specularColorMap.channel),specularIntensityMapUv:g&&_(T.specularIntensityMap.channel),transmissionMapUv:x&&_(T.transmissionMap.channel),thicknessMapUv:C&&_(T.thicknessMap.channel),alphaMapUv:U&&_(T.alphaMap.channel),vertexTangents:!!ce.attributes.tangent&&(De||Dt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,pointsUvs:re.isPoints===!0&&!!ce.attributes.uv&&(dt||U),fog:!!he,useFog:T.fog===!0,fogExp2:!!he&&he.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:ze,skinning:re.isSkinnedMesh===!0,morphTargets:ce.morphAttributes.position!==void 0,morphNormals:ce.morphAttributes.normal!==void 0,morphColors:ce.morphAttributes.color!==void 0,morphTargetsCount:$e,morphTextureStride:Le,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&j.length>0,shadowMapType:i.shadowMap.type,toneMapping:k,decodeVideoTexture:dt&&T.map.isVideoTexture===!0&&ln.getTransfer(T.map.colorSpace)===_n,decodeVideoTextureEmissive:Ve&&T.emissiveMap.isVideoTexture===!0&&ln.getTransfer(T.emissiveMap.colorSpace)===_n,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===un,flipSided:T.side===qn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ee&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&T.extensions.multiDraw===!0||Pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return ve.vertexUv1s=u.has(1),ve.vertexUv2s=u.has(2),ve.vertexUv3s=u.has(3),u.clear(),ve}function m(T){const w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(const j in T.defines)w.push(j),w.push(T.defines[j]);return T.isRawShaderMaterial===!1&&(S(w,T),b(w,T),w.push(i.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function S(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function b(T,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){const w=p[T.type];let j;if(w){const ie=Fi[w];j=Bi.clone(ie.uniforms)}else j=T.uniforms;return j}function N(T,w){let j;for(let ie=0,re=c.length;ie<re;ie++){const he=c[ie];if(he.cacheKey===w){j=he,++j.usedTimes;break}}return j===void 0&&(j=new Yg(i,w,T,r),c.push(j)),j}function L(T){if(--T.usedTimes===0){const w=c.indexOf(T);c[w]=c[c.length-1],c.pop(),T.destroy()}}function q(T){h.remove(T)}function z(){h.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:y,acquireProgram:N,releaseProgram:L,releaseShaderCache:q,programs:c,dispose:z}}function Qg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function e2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ph(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Dh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(l,f,d,p,_,v){let m=i[e];return m===void 0?(m={id:l.id,object:l,geometry:f,material:d,groupOrder:p,renderOrder:l.renderOrder,z:_,group:v},i[e]=m):(m.id=l.id,m.object=l,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=l.renderOrder,m.z=_,m.group=v),e++,m}function a(l,f,d,p,_,v){const m=o(l,f,d,p,_,v);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function h(l,f,d,p,_,v){const m=o(l,f,d,p,_,v);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function u(l,f){t.length>1&&t.sort(l||e2),n.length>1&&n.sort(f||Ph),s.length>1&&s.sort(f||Ph)}function c(){for(let l=e,f=i.length;l<f;l++){const d=i[l];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:c,sort:u}}function t2(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Dh,i.set(n,[o])):s>=r.length?(o=new Dh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function n2(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new Lt};break;case"SpotLight":t={position:new $,direction:new $,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":t={color:new Lt,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function i2(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let s2=0;function r2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function o2(i){const e=new n2,t=i2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new $);const s=new $,r=new cn,o=new cn;function a(u){let c=0,l=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,p=0,_=0,v=0,m=0,S=0,b=0,y=0,N=0,L=0,q=0;u.sort(r2);for(let T=0,w=u.length;T<w;T++){const j=u[T],ie=j.color,re=j.intensity,he=j.distance,ce=j.shadow&&j.shadow.map?j.shadow.map.texture:null;if(j.isAmbientLight)c+=ie.r*re,l+=ie.g*re,f+=ie.b*re;else if(j.isLightProbe){for(let xe=0;xe<9;xe++)n.probe[xe].addScaledVector(j.sh.coefficients[xe],re);q++}else if(j.isDirectionalLight){const xe=e.get(j);if(xe.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){const Be=j.shadow,de=t.get(j);de.shadowIntensity=Be.intensity,de.shadowBias=Be.bias,de.shadowNormalBias=Be.normalBias,de.shadowRadius=Be.radius,de.shadowMapSize=Be.mapSize,n.directionalShadow[d]=de,n.directionalShadowMap[d]=ce,n.directionalShadowMatrix[d]=j.shadow.matrix,S++}n.directional[d]=xe,d++}else if(j.isSpotLight){const xe=e.get(j);xe.position.setFromMatrixPosition(j.matrixWorld),xe.color.copy(ie).multiplyScalar(re),xe.distance=he,xe.coneCos=Math.cos(j.angle),xe.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),xe.decay=j.decay,n.spot[_]=xe;const Be=j.shadow;if(j.map&&(n.spotLightMap[N]=j.map,N++,Be.updateMatrices(j),j.castShadow&&L++),n.spotLightMatrix[_]=Be.matrix,j.castShadow){const de=t.get(j);de.shadowIntensity=Be.intensity,de.shadowBias=Be.bias,de.shadowNormalBias=Be.normalBias,de.shadowRadius=Be.radius,de.shadowMapSize=Be.mapSize,n.spotShadow[_]=de,n.spotShadowMap[_]=ce,y++}_++}else if(j.isRectAreaLight){const xe=e.get(j);xe.color.copy(ie).multiplyScalar(re),xe.halfWidth.set(j.width*.5,0,0),xe.halfHeight.set(0,j.height*.5,0),n.rectArea[v]=xe,v++}else if(j.isPointLight){const xe=e.get(j);if(xe.color.copy(j.color).multiplyScalar(j.intensity),xe.distance=j.distance,xe.decay=j.decay,j.castShadow){const Be=j.shadow,de=t.get(j);de.shadowIntensity=Be.intensity,de.shadowBias=Be.bias,de.shadowNormalBias=Be.normalBias,de.shadowRadius=Be.radius,de.shadowMapSize=Be.mapSize,de.shadowCameraNear=Be.camera.near,de.shadowCameraFar=Be.camera.far,n.pointShadow[p]=de,n.pointShadowMap[p]=ce,n.pointShadowMatrix[p]=j.shadow.matrix,b++}n.point[p]=xe,p++}else if(j.isHemisphereLight){const xe=e.get(j);xe.skyColor.copy(j.color).multiplyScalar(re),xe.groundColor.copy(j.groundColor).multiplyScalar(re),n.hemi[m]=xe,m++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=l,n.ambient[2]=f;const z=n.hash;(z.directionalLength!==d||z.pointLength!==p||z.spotLength!==_||z.rectAreaLength!==v||z.hemiLength!==m||z.numDirectionalShadows!==S||z.numPointShadows!==b||z.numSpotShadows!==y||z.numSpotMaps!==N||z.numLightProbes!==q)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=v,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+N-L,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=q,z.directionalLength=d,z.pointLength=p,z.spotLength=_,z.rectAreaLength=v,z.hemiLength=m,z.numDirectionalShadows=S,z.numPointShadows=b,z.numSpotShadows=y,z.numSpotMaps=N,z.numLightProbes=q,n.version=s2++)}function h(u,c){let l=0,f=0,d=0,p=0,_=0;const v=c.matrixWorldInverse;for(let m=0,S=u.length;m<S;m++){const b=u[m];if(b.isDirectionalLight){const y=n.directional[l];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),l++}else if(b.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),d++}else if(b.isRectAreaLight){const y=n.rectArea[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(v),o.identity(),r.copy(b.matrixWorld),r.premultiply(v),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(v),f++}else if(b.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(v),_++}}}return{setup:a,setupView:h,state:n}}function Ih(i){const e=new o2(i),t=[],n=[];function s(c){u.camera=c,t.length=0,n.length=0}function r(c){t.push(c)}function o(c){n.push(c)}function a(){e.setup(t)}function h(c){e.setupView(t,c)}const u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function a2(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Ih(i),e.set(s,[a])):r>=o.length?(a=new Ih(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const c2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l2=`uniform sampler2D shadow_pass;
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
}`;function u2(i,e,t){let n=new Tc;const s=new Ze,r=new Ze,o=new yn,a=new qf({depthPacking:uf}),h=new jf,u={},c=t.maxTextureSize,l={[$i]:qn,[qn]:$i,[un]:un},f=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:c2,fragmentShader:l2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Qt;p.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new We(p,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ol;let m=this.type;this.render=function(L,q,z){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||L.length===0)return;const T=i.getRenderTarget(),w=i.getActiveCubeFace(),j=i.getActiveMipmapLevel(),ie=i.state;ie.setBlending(Gn),ie.buffers.depth.getReversed()===!0?ie.buffers.color.setClear(0,0,0,0):ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);const re=m!==ji&&this.type===ji,he=m===ji&&this.type!==ji;for(let ce=0,xe=L.length;ce<xe;ce++){const Be=L[ce],de=Be.shadow;if(de===void 0){console.warn("THREE.WebGLShadowMap:",Be,"has no shadow.");continue}if(de.autoUpdate===!1&&de.needsUpdate===!1)continue;s.copy(de.mapSize);const Ce=de.getFrameExtents();if(s.multiply(Ce),r.copy(de.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/Ce.x),s.x=r.x*Ce.x,de.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/Ce.y),s.y=r.y*Ce.y,de.mapSize.y=r.y)),de.map===null||re===!0||he===!0){const $e=this.type!==ji?{minFilter:ei,magFilter:ei}:{};de.map!==null&&de.map.dispose(),de.map=new oi(s.x,s.y,$e),de.map.texture.name=Be.name+".shadowMap",de.camera.updateProjectionMatrix()}i.setRenderTarget(de.map),i.clear();const Ue=de.getViewportCount();for(let $e=0;$e<Ue;$e++){const Le=de.getViewport($e);o.set(r.x*Le.x,r.y*Le.y,r.x*Le.z,r.y*Le.w),ie.viewport(o),de.updateMatrices(Be,$e),n=de.getFrustum(),y(q,z,de.camera,Be,this.type)}de.isPointLightShadow!==!0&&this.type===ji&&S(de,z),de.needsUpdate=!1}m=this.type,v.needsUpdate=!1,i.setRenderTarget(T,w,j)};function S(L,q){const z=e.update(_);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,d.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new oi(s.x,s.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(q,null,z,f,_,null),d.uniforms.shadow_pass.value=L.mapPass.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(q,null,z,d,_,null)}function b(L,q,z,T){let w=null;const j=z.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(j!==void 0)w=j;else if(w=z.isPointLight===!0?h:a,i.localClippingEnabled&&q.clipShadows===!0&&Array.isArray(q.clippingPlanes)&&q.clippingPlanes.length!==0||q.displacementMap&&q.displacementScale!==0||q.alphaMap&&q.alphaTest>0||q.map&&q.alphaTest>0||q.alphaToCoverage===!0){const ie=w.uuid,re=q.uuid;let he=u[ie];he===void 0&&(he={},u[ie]=he);let ce=he[re];ce===void 0&&(ce=w.clone(),he[re]=ce,q.addEventListener("dispose",N)),w=ce}if(w.visible=q.visible,w.wireframe=q.wireframe,T===ji?w.side=q.shadowSide!==null?q.shadowSide:q.side:w.side=q.shadowSide!==null?q.shadowSide:l[q.side],w.alphaMap=q.alphaMap,w.alphaTest=q.alphaToCoverage===!0?.5:q.alphaTest,w.map=q.map,w.clipShadows=q.clipShadows,w.clippingPlanes=q.clippingPlanes,w.clipIntersection=q.clipIntersection,w.displacementMap=q.displacementMap,w.displacementScale=q.displacementScale,w.displacementBias=q.displacementBias,w.wireframeLinewidth=q.wireframeLinewidth,w.linewidth=q.linewidth,z.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const ie=i.properties.get(w);ie.light=z}return w}function y(L,q,z,T,w){if(L.visible===!1)return;if(L.layers.test(q.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&w===ji)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,L.matrixWorld);const re=e.update(L),he=L.material;if(Array.isArray(he)){const ce=re.groups;for(let xe=0,Be=ce.length;xe<Be;xe++){const de=ce[xe],Ce=he[de.materialIndex];if(Ce&&Ce.visible){const Ue=b(L,Ce,T,w);L.onBeforeShadow(i,L,q,z,re,Ue,de),i.renderBufferDirect(z,null,re,Ue,L,de),L.onAfterShadow(i,L,q,z,re,Ue,de)}}}else if(he.visible){const ce=b(L,he,T,w);L.onBeforeShadow(i,L,q,z,re,ce,null),i.renderBufferDirect(z,null,re,ce,L,null),L.onAfterShadow(i,L,q,z,re,ce,null)}}const ie=L.children;for(let re=0,he=ie.length;re<he;re++)y(ie[re],q,z,T,w)}function N(L){L.target.removeEventListener("dispose",N);for(const z in u){const T=u[z],w=L.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}const h2={[Ma]:Sa,[ya]:Ta,[ba]:wa,[ks]:Ea,[Sa]:Ma,[Ta]:ya,[wa]:ba,[Ea]:ks};function f2(i,e){function t(){let x=!1;const C=new yn;let D=null;const U=new yn(0,0,0,0);return{setMask:function(I){D!==I&&!x&&(i.colorMask(I,I,I,I),D=I)},setLocked:function(I){x=I},setClear:function(I,W,ee,k,ve){ve===!0&&(I*=k,W*=k,ee*=k),C.set(I,W,ee,k),U.equals(C)===!1&&(i.clearColor(I,W,ee,k),U.copy(C))},reset:function(){x=!1,D=null,U.set(-1,0,0,0)}}}function n(){let x=!1,C=!1,D=null,U=null,I=null;return{setReversed:function(W){if(C!==W){const ee=e.get("EXT_clip_control");W?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),C=W;const k=I;I=null,this.setClear(k)}},getReversed:function(){return C},setTest:function(W){W?ue(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(W){D!==W&&!x&&(i.depthMask(W),D=W)},setFunc:function(W){if(C&&(W=h2[W]),U!==W){switch(W){case Ma:i.depthFunc(i.NEVER);break;case Sa:i.depthFunc(i.ALWAYS);break;case ya:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case ba:i.depthFunc(i.EQUAL);break;case Ea:i.depthFunc(i.GEQUAL);break;case Ta:i.depthFunc(i.GREATER);break;case wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}U=W}},setLocked:function(W){x=W},setClear:function(W){I!==W&&(C&&(W=1-W),i.clearDepth(W),I=W)},reset:function(){x=!1,D=null,U=null,I=null,C=!1}}}function s(){let x=!1,C=null,D=null,U=null,I=null,W=null,ee=null,k=null,ve=null;return{setTest:function(Me){x||(Me?ue(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(Me){C!==Me&&!x&&(i.stencilMask(Me),C=Me)},setFunc:function(Me,Oe,Ye){(D!==Me||U!==Oe||I!==Ye)&&(i.stencilFunc(Me,Oe,Ye),D=Me,U=Oe,I=Ye)},setOp:function(Me,Oe,Ye){(W!==Me||ee!==Oe||k!==Ye)&&(i.stencilOp(Me,Oe,Ye),W=Me,ee=Oe,k=Ye)},setLocked:function(Me){x=Me},setClear:function(Me){ve!==Me&&(i.clearStencil(Me),ve=Me)},reset:function(){x=!1,C=null,D=null,U=null,I=null,W=null,ee=null,k=null,ve=null}}}const r=new t,o=new n,a=new s,h=new WeakMap,u=new WeakMap;let c={},l={},f=new WeakMap,d=[],p=null,_=!1,v=null,m=null,S=null,b=null,y=null,N=null,L=null,q=new Lt(0,0,0),z=0,T=!1,w=null,j=null,ie=null,re=null,he=null;const ce=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let xe=!1,Be=0;const de=i.getParameter(i.VERSION);de.indexOf("WebGL")!==-1?(Be=parseFloat(/^WebGL (\d)/.exec(de)[1]),xe=Be>=1):de.indexOf("OpenGL ES")!==-1&&(Be=parseFloat(/^OpenGL ES (\d)/.exec(de)[1]),xe=Be>=2);let Ce=null,Ue={};const $e=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),He=new yn().fromArray($e),ct=new yn().fromArray(Le);function Ie(x,C,D,U){const I=new Uint8Array(4),W=i.createTexture();i.bindTexture(x,W),i.texParameteri(x,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(x,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<D;ee++)x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY?i.texImage3D(C,0,i.RGBA,1,1,U,0,i.RGBA,i.UNSIGNED_BYTE,I):i.texImage2D(C+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,I);return W}const le={};le[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(i.DEPTH_TEST),o.setFunc(ks),we(!1),De(bl),ue(i.CULL_FACE),Ne(Gn);function ue(x){c[x]!==!0&&(i.enable(x),c[x]=!0)}function ze(x){c[x]!==!1&&(i.disable(x),c[x]=!1)}function _e(x,C){return l[x]!==C?(i.bindFramebuffer(x,C),l[x]=C,x===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=C),x===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=C),!0):!1}function Pe(x,C){let D=d,U=!1;if(x){D=f.get(C),D===void 0&&(D=[],f.set(C,D));const I=x.textures;if(D.length!==I.length||D[0]!==i.COLOR_ATTACHMENT0){for(let W=0,ee=I.length;W<ee;W++)D[W]=i.COLOR_ATTACHMENT0+W;D.length=I.length,U=!0}}else D[0]!==i.BACK&&(D[0]=i.BACK,U=!0);U&&i.drawBuffers(D)}function dt(x){return p!==x?(i.useProgram(x),p=x,!0):!1}const Nt={[wi]:i.FUNC_ADD,[Xh]:i.FUNC_SUBTRACT,[qh]:i.FUNC_REVERSE_SUBTRACT};Nt[jh]=i.MIN,Nt[Yh]=i.MAX;const Z={[pr]:i.ZERO,[Zh]:i.ONE,[Jh]:i.SRC_COLOR,[ga]:i.SRC_ALPHA,[ef]:i.SRC_ALPHA_SATURATE,[_a]:i.DST_COLOR,[va]:i.DST_ALPHA,[$h]:i.ONE_MINUS_SRC_COLOR,[xa]:i.ONE_MINUS_SRC_ALPHA,[Qh]:i.ONE_MINUS_DST_COLOR,[Kh]:i.ONE_MINUS_DST_ALPHA,[tf]:i.CONSTANT_COLOR,[nf]:i.ONE_MINUS_CONSTANT_COLOR,[sf]:i.CONSTANT_ALPHA,[rf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ne(x,C,D,U,I,W,ee,k,ve,Me){if(x===Gn){_===!0&&(ze(i.BLEND),_=!1);return}if(_===!1&&(ue(i.BLEND),_=!0),x!==kl){if(x!==v||Me!==T){if((m!==wi||y!==wi)&&(i.blendEquation(i.FUNC_ADD),m=wi,y=wi),Me)switch(x){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ma:i.blendFunc(i.ONE,i.ONE);break;case El:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",x);break}else switch(x){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ma:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case El:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",x);break}S=null,b=null,N=null,L=null,q.set(0,0,0),z=0,v=x,T=Me}return}I=I||C,W=W||D,ee=ee||U,(C!==m||I!==y)&&(i.blendEquationSeparate(Nt[C],Nt[I]),m=C,y=I),(D!==S||U!==b||W!==N||ee!==L)&&(i.blendFuncSeparate(Z[D],Z[U],Z[W],Z[ee]),S=D,b=U,N=W,L=ee),(k.equals(q)===!1||ve!==z)&&(i.blendColor(k.r,k.g,k.b,ve),q.copy(k),z=ve),v=x,T=!1}function Ee(x,C){x.side===un?ze(i.CULL_FACE):ue(i.CULL_FACE);let D=x.side===qn;C&&(D=!D),we(D),x.blending===Os&&x.transparent===!1?Ne(Gn):Ne(x.blending,x.blendEquation,x.blendSrc,x.blendDst,x.blendEquationAlpha,x.blendSrcAlpha,x.blendDstAlpha,x.blendColor,x.blendAlpha,x.premultipliedAlpha),o.setFunc(x.depthFunc),o.setTest(x.depthTest),o.setMask(x.depthWrite),r.setMask(x.colorWrite);const U=x.stencilWrite;a.setTest(U),U&&(a.setMask(x.stencilWriteMask),a.setFunc(x.stencilFunc,x.stencilRef,x.stencilFuncMask),a.setOp(x.stencilFail,x.stencilZFail,x.stencilZPass)),Ve(x.polygonOffset,x.polygonOffsetFactor,x.polygonOffsetUnits),x.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(x){w!==x&&(x?i.frontFace(i.CW):i.frontFace(i.CCW),w=x)}function De(x){x!==Hh?(ue(i.CULL_FACE),x!==j&&(x===bl?i.cullFace(i.BACK):x===Wh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),j=x}function Fe(x){x!==ie&&(xe&&i.lineWidth(x),ie=x)}function Ve(x,C,D){x?(ue(i.POLYGON_OFFSET_FILL),(re!==C||he!==D)&&(i.polygonOffset(C,D),re=C,he=D)):ze(i.POLYGON_OFFSET_FILL)}function Ke(x){x?ue(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function Ct(x){x===void 0&&(x=i.TEXTURE0+ce-1),Ce!==x&&(i.activeTexture(x),Ce=x)}function Dt(x,C,D){D===void 0&&(Ce===null?D=i.TEXTURE0+ce-1:D=Ce);let U=Ue[D];U===void 0&&(U={type:void 0,texture:void 0},Ue[D]=U),(U.type!==x||U.texture!==C)&&(Ce!==D&&(i.activeTexture(D),Ce=D),i.bindTexture(x,C||le[x]),U.type=x,U.texture=C)}function V(){const x=Ue[Ce];x!==void 0&&x.type!==void 0&&(i.bindTexture(x.type,null),x.type=void 0,x.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function fe(){try{i.compressedTexImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function G(){try{i.texSubImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function me(){try{i.texSubImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function ye(){try{i.texStorage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function E(){try{i.texStorage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function F(){try{i.texImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function R(){try{i.texImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function B(x){He.equals(x)===!1&&(i.scissor(x.x,x.y,x.z,x.w),He.copy(x))}function Y(x){ct.equals(x)===!1&&(i.viewport(x.x,x.y,x.z,x.w),ct.copy(x))}function ne(x,C){let D=u.get(C);D===void 0&&(D=new WeakMap,u.set(C,D));let U=D.get(x);U===void 0&&(U=i.getUniformBlockIndex(C,x.name),D.set(x,U))}function J(x,C){const U=u.get(C).get(x);h.get(C)!==U&&(i.uniformBlockBinding(C,U,x.__bindingPointIndex),h.set(C,U))}function g(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},Ce=null,Ue={},l={},f=new WeakMap,d=[],p=null,_=!1,v=null,m=null,S=null,b=null,y=null,N=null,L=null,q=new Lt(0,0,0),z=0,T=!1,w=null,j=null,ie=null,re=null,he=null,He.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:ze,bindFramebuffer:_e,drawBuffers:Pe,useProgram:dt,setBlending:Ne,setMaterial:Ee,setFlipSided:we,setCullFace:De,setLineWidth:Fe,setPolygonOffset:Ve,setScissorTest:Ke,activeTexture:Ct,bindTexture:Dt,unbindTexture:V,compressedTexImage2D:A,compressedTexImage3D:fe,texImage2D:F,texImage3D:R,updateUBOMapping:ne,uniformBlockBinding:J,texStorage2D:ye,texStorage3D:E,texSubImage2D:G,texSubImage3D:me,compressedTexSubImage2D:se,compressedTexSubImage3D:ke,scissor:B,viewport:Y,reset:g}}function d2(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ze,c=new WeakMap;let l;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(V,A){return d?new OffscreenCanvas(V,A):sc("canvas")}function _(V,A,fe){let G=1;const me=Dt(V);if((me.width>fe||me.height>fe)&&(G=fe/Math.max(me.width,me.height)),G<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){const se=Math.floor(G*me.width),ke=Math.floor(G*me.height);l===void 0&&(l=p(se,ke));const ye=A?p(se,ke):l;return ye.width=se,ye.height=ke,ye.getContext("2d").drawImage(V,0,0,se,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+se+"x"+ke+")."),ye}else return"data"in V&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),V;return V}function v(V){return V.generateMipmaps}function m(V){i.generateMipmap(V)}function S(V){return V.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?i.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(V,A,fe,G,me=!1){if(V!==null){if(i[V]!==void 0)return i[V];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let se=A;if(A===i.RED&&(fe===i.FLOAT&&(se=i.R32F),fe===i.HALF_FLOAT&&(se=i.R16F),fe===i.UNSIGNED_BYTE&&(se=i.R8)),A===i.RED_INTEGER&&(fe===i.UNSIGNED_BYTE&&(se=i.R8UI),fe===i.UNSIGNED_SHORT&&(se=i.R16UI),fe===i.UNSIGNED_INT&&(se=i.R32UI),fe===i.BYTE&&(se=i.R8I),fe===i.SHORT&&(se=i.R16I),fe===i.INT&&(se=i.R32I)),A===i.RG&&(fe===i.FLOAT&&(se=i.RG32F),fe===i.HALF_FLOAT&&(se=i.RG16F),fe===i.UNSIGNED_BYTE&&(se=i.RG8)),A===i.RG_INTEGER&&(fe===i.UNSIGNED_BYTE&&(se=i.RG8UI),fe===i.UNSIGNED_SHORT&&(se=i.RG16UI),fe===i.UNSIGNED_INT&&(se=i.RG32UI),fe===i.BYTE&&(se=i.RG8I),fe===i.SHORT&&(se=i.RG16I),fe===i.INT&&(se=i.RG32I)),A===i.RGB_INTEGER&&(fe===i.UNSIGNED_BYTE&&(se=i.RGB8UI),fe===i.UNSIGNED_SHORT&&(se=i.RGB16UI),fe===i.UNSIGNED_INT&&(se=i.RGB32UI),fe===i.BYTE&&(se=i.RGB8I),fe===i.SHORT&&(se=i.RGB16I),fe===i.INT&&(se=i.RGB32I)),A===i.RGBA_INTEGER&&(fe===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),fe===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),fe===i.UNSIGNED_INT&&(se=i.RGBA32UI),fe===i.BYTE&&(se=i.RGBA8I),fe===i.SHORT&&(se=i.RGBA16I),fe===i.INT&&(se=i.RGBA32I)),A===i.RGB&&(fe===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),fe===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),A===i.RGBA){const ke=me?io:ln.getTransfer(G);fe===i.FLOAT&&(se=i.RGBA32F),fe===i.HALF_FLOAT&&(se=i.RGBA16F),fe===i.UNSIGNED_BYTE&&(se=ke===_n?i.SRGB8_ALPHA8:i.RGBA8),fe===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),fe===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function y(V,A){let fe;return V?A===null||A===bs||A===Hs?fe=i.DEPTH24_STENCIL8:A===Ai?fe=i.DEPTH32F_STENCIL8:A===yr&&(fe=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===bs||A===Hs?fe=i.DEPTH_COMPONENT24:A===Ai?fe=i.DEPTH_COMPONENT32F:A===yr&&(fe=i.DEPTH_COMPONENT16),fe}function N(V,A){return v(V)===!0||V.isFramebufferTexture&&V.minFilter!==ei&&V.minFilter!==Mi?Math.log2(Math.max(A.width,A.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?A.mipmaps.length:1}function L(V){const A=V.target;A.removeEventListener("dispose",L),z(A),A.isVideoTexture&&c.delete(A)}function q(V){const A=V.target;A.removeEventListener("dispose",q),w(A)}function z(V){const A=n.get(V);if(A.__webglInit===void 0)return;const fe=V.source,G=f.get(fe);if(G){const me=G[A.__cacheKey];me.usedTimes--,me.usedTimes===0&&T(V),Object.keys(G).length===0&&f.delete(fe)}n.remove(V)}function T(V){const A=n.get(V);i.deleteTexture(A.__webglTexture);const fe=V.source,G=f.get(fe);delete G[A.__cacheKey],o.memory.textures--}function w(V){const A=n.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),n.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(A.__webglFramebuffer[G]))for(let me=0;me<A.__webglFramebuffer[G].length;me++)i.deleteFramebuffer(A.__webglFramebuffer[G][me]);else i.deleteFramebuffer(A.__webglFramebuffer[G]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[G])}else{if(Array.isArray(A.__webglFramebuffer))for(let G=0;G<A.__webglFramebuffer.length;G++)i.deleteFramebuffer(A.__webglFramebuffer[G]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let G=0;G<A.__webglColorRenderbuffer.length;G++)A.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[G]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const fe=V.textures;for(let G=0,me=fe.length;G<me;G++){const se=n.get(fe[G]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(fe[G])}n.remove(V)}let j=0;function ie(){j=0}function re(){const V=j;return V>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+V+" texture units while this GPU supports only "+s.maxTextures),j+=1,V}function he(V){const A=[];return A.push(V.wrapS),A.push(V.wrapT),A.push(V.wrapR||0),A.push(V.magFilter),A.push(V.minFilter),A.push(V.anisotropy),A.push(V.internalFormat),A.push(V.format),A.push(V.type),A.push(V.generateMipmaps),A.push(V.premultiplyAlpha),A.push(V.flipY),A.push(V.unpackAlignment),A.push(V.colorSpace),A.join()}function ce(V,A){const fe=n.get(V);if(V.isVideoTexture&&Ke(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&fe.__version!==V.version){const G=V.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(fe,V,A);return}}else V.isExternalTexture&&(fe.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture,i.TEXTURE0+A)}function xe(V,A){const fe=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&fe.__version!==V.version){le(fe,V,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,fe.__webglTexture,i.TEXTURE0+A)}function Be(V,A){const fe=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&fe.__version!==V.version){le(fe,V,A);return}t.bindTexture(i.TEXTURE_3D,fe.__webglTexture,i.TEXTURE0+A)}function de(V,A){const fe=n.get(V);if(V.version>0&&fe.__version!==V.version){ue(fe,V,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture,i.TEXTURE0+A)}const Ce={[Qn]:i.REPEAT,[ys]:i.CLAMP_TO_EDGE,[Ra]:i.MIRRORED_REPEAT},Ue={[ei]:i.NEAREST,[cf]:i.NEAREST_MIPMAP_NEAREST,[qr]:i.NEAREST_MIPMAP_LINEAR,[Mi]:i.LINEAR,[ha]:i.LINEAR_MIPMAP_NEAREST,[cs]:i.LINEAR_MIPMAP_LINEAR},$e={[ff]:i.NEVER,[vf]:i.ALWAYS,[df]:i.LESS,[tu]:i.LEQUAL,[pf]:i.EQUAL,[xf]:i.GEQUAL,[mf]:i.GREATER,[gf]:i.NOTEQUAL};function Le(V,A){if(A.type===Ai&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Mi||A.magFilter===ha||A.magFilter===qr||A.magFilter===cs||A.minFilter===Mi||A.minFilter===ha||A.minFilter===qr||A.minFilter===cs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(V,i.TEXTURE_WRAP_S,Ce[A.wrapS]),i.texParameteri(V,i.TEXTURE_WRAP_T,Ce[A.wrapT]),(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)&&i.texParameteri(V,i.TEXTURE_WRAP_R,Ce[A.wrapR]),i.texParameteri(V,i.TEXTURE_MAG_FILTER,Ue[A.magFilter]),i.texParameteri(V,i.TEXTURE_MIN_FILTER,Ue[A.minFilter]),A.compareFunction&&(i.texParameteri(V,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(V,i.TEXTURE_COMPARE_FUNC,$e[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ei||A.minFilter!==qr&&A.minFilter!==cs||A.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const fe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(V,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function He(V,A){let fe=!1;V.__webglInit===void 0&&(V.__webglInit=!0,A.addEventListener("dispose",L));const G=A.source;let me=f.get(G);me===void 0&&(me={},f.set(G,me));const se=he(A);if(se!==V.__cacheKey){me[se]===void 0&&(me[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,fe=!0),me[se].usedTimes++;const ke=me[V.__cacheKey];ke!==void 0&&(me[V.__cacheKey].usedTimes--,ke.usedTimes===0&&T(A)),V.__cacheKey=se,V.__webglTexture=me[se].texture}return fe}function ct(V,A,fe){return Math.floor(Math.floor(V/fe)/A)}function Ie(V,A,fe,G){const se=V.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,fe,G,A.data);else{se.sort((R,B)=>R.start-B.start);let ke=0;for(let R=1;R<se.length;R++){const B=se[ke],Y=se[R],ne=B.start+B.count,J=ct(Y.start,A.width,4),g=ct(B.start,A.width,4);Y.start<=ne+1&&J===g&&ct(Y.start+Y.count-1,A.width,4)===J?B.count=Math.max(B.count,Y.start+Y.count-B.start):(++ke,se[ke]=Y)}se.length=ke+1;const ye=i.getParameter(i.UNPACK_ROW_LENGTH),E=i.getParameter(i.UNPACK_SKIP_PIXELS),F=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let R=0,B=se.length;R<B;R++){const Y=se[R],ne=Math.floor(Y.start/4),J=Math.ceil(Y.count/4),g=ne%A.width,x=Math.floor(ne/A.width),C=J,D=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,g),i.pixelStorei(i.UNPACK_SKIP_ROWS,x),t.texSubImage2D(i.TEXTURE_2D,0,g,x,C,D,fe,G,A.data)}V.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ye),i.pixelStorei(i.UNPACK_SKIP_PIXELS,E),i.pixelStorei(i.UNPACK_SKIP_ROWS,F)}}function le(V,A,fe){let G=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(G=i.TEXTURE_3D);const me=He(V,A),se=A.source;t.bindTexture(G,V.__webglTexture,i.TEXTURE0+fe);const ke=n.get(se);if(se.version!==ke.__version||me===!0){t.activeTexture(i.TEXTURE0+fe);const ye=ln.getPrimaries(ln.workingColorSpace),E=A.colorSpace===as?null:ln.getPrimaries(A.colorSpace),F=A.colorSpace===as||ye===E?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,F);let R=_(A.image,!1,s.maxTextureSize);R=Ct(A,R);const B=r.convert(A.format,A.colorSpace),Y=r.convert(A.type);let ne=b(A.internalFormat,B,Y,A.colorSpace,A.isVideoTexture);Le(G,A);let J;const g=A.mipmaps,x=A.isVideoTexture!==!0,C=ke.__version===void 0||me===!0,D=se.dataReady,U=N(A,R);if(A.isDepthTexture)ne=y(A.format===Ws,A.type),C&&(x?t.texStorage2D(i.TEXTURE_2D,1,ne,R.width,R.height):t.texImage2D(i.TEXTURE_2D,0,ne,R.width,R.height,0,B,Y,null));else if(A.isDataTexture)if(g.length>0){x&&C&&t.texStorage2D(i.TEXTURE_2D,U,ne,g[0].width,g[0].height);for(let I=0,W=g.length;I<W;I++)J=g[I],x?D&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,J.width,J.height,B,Y,J.data):t.texImage2D(i.TEXTURE_2D,I,ne,J.width,J.height,0,B,Y,J.data);A.generateMipmaps=!1}else x?(C&&t.texStorage2D(i.TEXTURE_2D,U,ne,R.width,R.height),D&&Ie(A,R,B,Y)):t.texImage2D(i.TEXTURE_2D,0,ne,R.width,R.height,0,B,Y,R.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){x&&C&&t.texStorage3D(i.TEXTURE_2D_ARRAY,U,ne,g[0].width,g[0].height,R.depth);for(let I=0,W=g.length;I<W;I++)if(J=g[I],A.format!==li)if(B!==null)if(x){if(D)if(A.layerUpdates.size>0){const ee=lh(J.width,J.height,A.format,A.type);for(const k of A.layerUpdates){const ve=J.data.subarray(k*ee/J.data.BYTES_PER_ELEMENT,(k+1)*ee/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,k,J.width,J.height,1,B,ve)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,0,J.width,J.height,R.depth,B,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,I,ne,J.width,J.height,R.depth,0,J.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else x?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,0,J.width,J.height,R.depth,B,Y,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,I,ne,J.width,J.height,R.depth,0,B,Y,J.data)}else{x&&C&&t.texStorage2D(i.TEXTURE_2D,U,ne,g[0].width,g[0].height);for(let I=0,W=g.length;I<W;I++)J=g[I],A.format!==li?B!==null?x?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,I,0,0,J.width,J.height,B,J.data):t.compressedTexImage2D(i.TEXTURE_2D,I,ne,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):x?D&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,J.width,J.height,B,Y,J.data):t.texImage2D(i.TEXTURE_2D,I,ne,J.width,J.height,0,B,Y,J.data)}else if(A.isDataArrayTexture)if(x){if(C&&t.texStorage3D(i.TEXTURE_2D_ARRAY,U,ne,R.width,R.height,R.depth),D)if(A.layerUpdates.size>0){const I=lh(R.width,R.height,A.format,A.type);for(const W of A.layerUpdates){const ee=R.data.subarray(W*I/R.data.BYTES_PER_ELEMENT,(W+1)*I/R.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,W,R.width,R.height,1,B,Y,ee)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,R.width,R.height,R.depth,B,Y,R.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,R.width,R.height,R.depth,0,B,Y,R.data);else if(A.isData3DTexture)x?(C&&t.texStorage3D(i.TEXTURE_3D,U,ne,R.width,R.height,R.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,R.width,R.height,R.depth,B,Y,R.data)):t.texImage3D(i.TEXTURE_3D,0,ne,R.width,R.height,R.depth,0,B,Y,R.data);else if(A.isFramebufferTexture){if(C)if(x)t.texStorage2D(i.TEXTURE_2D,U,ne,R.width,R.height);else{let I=R.width,W=R.height;for(let ee=0;ee<U;ee++)t.texImage2D(i.TEXTURE_2D,ee,ne,I,W,0,B,Y,null),I>>=1,W>>=1}}else if(g.length>0){if(x&&C){const I=Dt(g[0]);t.texStorage2D(i.TEXTURE_2D,U,ne,I.width,I.height)}for(let I=0,W=g.length;I<W;I++)J=g[I],x?D&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,B,Y,J):t.texImage2D(i.TEXTURE_2D,I,ne,B,Y,J);A.generateMipmaps=!1}else if(x){if(C){const I=Dt(R);t.texStorage2D(i.TEXTURE_2D,U,ne,I.width,I.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,B,Y,R)}else t.texImage2D(i.TEXTURE_2D,0,ne,B,Y,R);v(A)&&m(G),ke.__version=se.version,A.onUpdate&&A.onUpdate(A)}V.__version=A.version}function ue(V,A,fe){if(A.image.length!==6)return;const G=He(V,A),me=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+fe);const se=n.get(me);if(me.version!==se.__version||G===!0){t.activeTexture(i.TEXTURE0+fe);const ke=ln.getPrimaries(ln.workingColorSpace),ye=A.colorSpace===as?null:ln.getPrimaries(A.colorSpace),E=A.colorSpace===as||ke===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,E);const F=A.isCompressedTexture||A.image[0].isCompressedTexture,R=A.image[0]&&A.image[0].isDataTexture,B=[];for(let W=0;W<6;W++)!F&&!R?B[W]=_(A.image[W],!0,s.maxCubemapSize):B[W]=R?A.image[W].image:A.image[W],B[W]=Ct(A,B[W]);const Y=B[0],ne=r.convert(A.format,A.colorSpace),J=r.convert(A.type),g=b(A.internalFormat,ne,J,A.colorSpace),x=A.isVideoTexture!==!0,C=se.__version===void 0||G===!0,D=me.dataReady;let U=N(A,Y);Le(i.TEXTURE_CUBE_MAP,A);let I;if(F){x&&C&&t.texStorage2D(i.TEXTURE_CUBE_MAP,U,g,Y.width,Y.height);for(let W=0;W<6;W++){I=B[W].mipmaps;for(let ee=0;ee<I.length;ee++){const k=I[ee];A.format!==li?ne!==null?x?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ee,0,0,k.width,k.height,ne,k.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ee,g,k.width,k.height,0,k.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):x?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ee,0,0,k.width,k.height,ne,J,k.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ee,g,k.width,k.height,0,ne,J,k.data)}}}else{if(I=A.mipmaps,x&&C){I.length>0&&U++;const W=Dt(B[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,U,g,W.width,W.height)}for(let W=0;W<6;W++)if(R){x?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,B[W].width,B[W].height,ne,J,B[W].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,g,B[W].width,B[W].height,0,ne,J,B[W].data);for(let ee=0;ee<I.length;ee++){const ve=I[ee].image[W].image;x?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ee+1,0,0,ve.width,ve.height,ne,J,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ee+1,g,ve.width,ve.height,0,ne,J,ve.data)}}else{x?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,ne,J,B[W]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,g,ne,J,B[W]);for(let ee=0;ee<I.length;ee++){const k=I[ee];x?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ee+1,0,0,ne,J,k.image[W]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ee+1,g,ne,J,k.image[W])}}}v(A)&&m(i.TEXTURE_CUBE_MAP),se.__version=me.version,A.onUpdate&&A.onUpdate(A)}V.__version=A.version}function ze(V,A,fe,G,me,se){const ke=r.convert(fe.format,fe.colorSpace),ye=r.convert(fe.type),E=b(fe.internalFormat,ke,ye,fe.colorSpace),F=n.get(A),R=n.get(fe);if(R.__renderTarget=A,!F.__hasExternalTextures){const B=Math.max(1,A.width>>se),Y=Math.max(1,A.height>>se);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,se,E,B,Y,A.depth,0,ke,ye,null):t.texImage2D(me,se,E,B,Y,0,ke,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,V),Ve(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,me,R.__webglTexture,0,Fe(A)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,me,R.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(V,A,fe){if(i.bindRenderbuffer(i.RENDERBUFFER,V),A.depthBuffer){const G=A.depthTexture,me=G&&G.isDepthTexture?G.type:null,se=y(A.stencilBuffer,me),ke=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=Fe(A);Ve(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,se,A.width,A.height):fe?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,se,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,se,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ke,i.RENDERBUFFER,V)}else{const G=A.textures;for(let me=0;me<G.length;me++){const se=G[me],ke=r.convert(se.format,se.colorSpace),ye=r.convert(se.type),E=b(se.internalFormat,ke,ye,se.colorSpace),F=Fe(A);fe&&Ve(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,F,E,A.width,A.height):Ve(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,F,E,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,E,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(V,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,V),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const G=n.get(A.depthTexture);G.__renderTarget=A,(!G.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ce(A.depthTexture,0);const me=G.__webglTexture,se=Fe(A);if(A.depthTexture.format===br)Ve(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(A.depthTexture.format===Ws)Ve(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function dt(V){const A=n.get(V),fe=V.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==V.depthTexture){const G=V.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),G){const me=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,G.removeEventListener("dispose",me)};G.addEventListener("dispose",me),A.__depthDisposeCallback=me}A.__boundDepthTexture=G}if(V.depthTexture&&!A.__autoAllocateDepthBuffer){if(fe)throw new Error("target.depthTexture not supported in Cube render targets");const G=V.texture.mipmaps;G&&G.length>0?Pe(A.__webglFramebuffer[0],V):Pe(A.__webglFramebuffer,V)}else if(fe){A.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[G]),A.__webglDepthbuffer[G]===void 0)A.__webglDepthbuffer[G]=i.createRenderbuffer(),_e(A.__webglDepthbuffer[G],V,!1);else{const me=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=A.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,se)}}else{const G=V.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),_e(A.__webglDepthbuffer,V,!1);else{const me=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(V,A,fe){const G=n.get(V);A!==void 0&&ze(G.__webglFramebuffer,V,V.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),fe!==void 0&&dt(V)}function Z(V){const A=V.texture,fe=n.get(V),G=n.get(A);V.addEventListener("dispose",q);const me=V.textures,se=V.isWebGLCubeRenderTarget===!0,ke=me.length>1;if(ke||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=A.version,o.memory.textures++),se){fe.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(A.mipmaps&&A.mipmaps.length>0){fe.__webglFramebuffer[ye]=[];for(let E=0;E<A.mipmaps.length;E++)fe.__webglFramebuffer[ye][E]=i.createFramebuffer()}else fe.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){fe.__webglFramebuffer=[];for(let ye=0;ye<A.mipmaps.length;ye++)fe.__webglFramebuffer[ye]=i.createFramebuffer()}else fe.__webglFramebuffer=i.createFramebuffer();if(ke)for(let ye=0,E=me.length;ye<E;ye++){const F=n.get(me[ye]);F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture(),o.memory.textures++)}if(V.samples>0&&Ve(V)===!1){fe.__webglMultisampledFramebuffer=i.createFramebuffer(),fe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer);for(let ye=0;ye<me.length;ye++){const E=me[ye];fe.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,fe.__webglColorRenderbuffer[ye]);const F=r.convert(E.format,E.colorSpace),R=r.convert(E.type),B=b(E.internalFormat,F,R,E.colorSpace,V.isXRRenderTarget===!0),Y=Fe(V);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,B,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),V.depthBuffer&&(fe.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(fe.__webglDepthRenderbuffer,V,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),Le(i.TEXTURE_CUBE_MAP,A);for(let ye=0;ye<6;ye++)if(A.mipmaps&&A.mipmaps.length>0)for(let E=0;E<A.mipmaps.length;E++)ze(fe.__webglFramebuffer[ye][E],V,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,E);else ze(fe.__webglFramebuffer[ye],V,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);v(A)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let ye=0,E=me.length;ye<E;ye++){const F=me[ye],R=n.get(F);let B=i.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(B=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,R.__webglTexture),Le(B,F),ze(fe.__webglFramebuffer,V,F,i.COLOR_ATTACHMENT0+ye,B,0),v(F)&&m(B)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(ye=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,G.__webglTexture),Le(ye,A),A.mipmaps&&A.mipmaps.length>0)for(let E=0;E<A.mipmaps.length;E++)ze(fe.__webglFramebuffer[E],V,A,i.COLOR_ATTACHMENT0,ye,E);else ze(fe.__webglFramebuffer,V,A,i.COLOR_ATTACHMENT0,ye,0);v(A)&&m(ye),t.unbindTexture()}V.depthBuffer&&dt(V)}function Ne(V){const A=V.textures;for(let fe=0,G=A.length;fe<G;fe++){const me=A[fe];if(v(me)){const se=S(V),ke=n.get(me).__webglTexture;t.bindTexture(se,ke),m(se),t.unbindTexture()}}}const Ee=[],we=[];function De(V){if(V.samples>0){if(Ve(V)===!1){const A=V.textures,fe=V.width,G=V.height;let me=i.COLOR_BUFFER_BIT;const se=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=n.get(V),ye=A.length>1;if(ye)for(let F=0;F<A.length;F++)t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);const E=V.texture.mipmaps;E&&E.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let F=0;F<A.length;F++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ke.__webglColorRenderbuffer[F]);const R=n.get(A[F]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,fe,G,0,0,fe,G,me,i.NEAREST),h===!0&&(Ee.length=0,we.length=0,Ee.push(i.COLOR_ATTACHMENT0+F),V.depthBuffer&&V.resolveDepthBuffer===!1&&(Ee.push(se),we.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,we)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let F=0;F<A.length;F++){t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,ke.__webglColorRenderbuffer[F]);const R=n.get(A[F]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.TEXTURE_2D,R,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.resolveDepthBuffer===!1&&h){const A=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Fe(V){return Math.min(s.maxSamples,V.samples)}function Ve(V){const A=n.get(V);return V.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ke(V){const A=o.render.frame;c.get(V)!==A&&(c.set(V,A),V.update())}function Ct(V,A){const fe=V.colorSpace,G=V.format,me=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||fe!==Es&&fe!==as&&(ln.getTransfer(fe)===_n?(G!==li||me!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",fe)),A}function Dt(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(u.width=V.naturalWidth||V.width,u.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(u.width=V.displayWidth,u.height=V.displayHeight):(u.width=V.width,u.height=V.height),u}this.allocateTextureUnit=re,this.resetTextureUnits=ie,this.setTexture2D=ce,this.setTexture2DArray=xe,this.setTexture3D=Be,this.setTextureCube=de,this.rebindTextures=Nt,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=Ve}function nd(i,e){function t(n,s=as){let r;const o=ln.getTransfer(s);if(n===Ri)return i.UNSIGNED_BYTE;if(n===gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$l)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yl)return i.BYTE;if(n===Zl)return i.SHORT;if(n===yr)return i.UNSIGNED_SHORT;if(n===mc)return i.INT;if(n===bs)return i.UNSIGNED_INT;if(n===Ai)return i.FLOAT;if(n===Si)return i.HALF_FLOAT;if(n===Kl)return i.ALPHA;if(n===Ql)return i.RGB;if(n===li)return i.RGBA;if(n===br)return i.DEPTH_COMPONENT;if(n===Ws)return i.DEPTH_STENCIL;if(n===vc)return i.RED;if(n===_c)return i.RED_INTEGER;if(n===eu)return i.RG;if(n===Mc)return i.RG_INTEGER;if(n===Sc)return i.RGBA_INTEGER;if(n===Zr||n===Jr||n===$r||n===Kr)if(o===_n)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ca||n===Pa||n===Da||n===Ia)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===La||n===za||n===Ua)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===La||n===za)return o===_n?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ua)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Na||n===Fa||n===Oa||n===Ba||n===ka||n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===qa||n===ja||n===Ya||n===Za)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Na)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fa)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oa)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ba)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ka)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Va)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ga)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ha)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wa)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qa)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ja)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ya)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Za)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ja||n===$a||n===Ka)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ja)return o===_n?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$a)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qa||n===ec||n===tc||n===nc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const p2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m2=`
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

}`;class g2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new uu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Rn({vertexShader:p2,fragmentShader:m2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class x2 extends Ts{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",h=1,u=null,c=null,l=null,f=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",v=new g2,m={},S=t.getContextAttributes();let b=null,y=null;const N=[],L=[],q=new Ze;let z=null;const T=new _i;T.viewport=new yn;const w=new _i;w.viewport=new yn;const j=[T,w],ie=new Zf;let re=null,he=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let ue=N[le];return ue===void 0&&(ue=new fa,N[le]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(le){let ue=N[le];return ue===void 0&&(ue=new fa,N[le]=ue),ue.getGripSpace()},this.getHand=function(le){let ue=N[le];return ue===void 0&&(ue=new fa,N[le]=ue),ue.getHandSpace()};function ce(le){const ue=L.indexOf(le.inputSource);if(ue===-1)return;const ze=N[ue];ze!==void 0&&(ze.update(le.inputSource,le.frame,u||o),ze.dispatchEvent({type:le.type,data:le.inputSource}))}function xe(){s.removeEventListener("select",ce),s.removeEventListener("selectstart",ce),s.removeEventListener("selectend",ce),s.removeEventListener("squeeze",ce),s.removeEventListener("squeezestart",ce),s.removeEventListener("squeezeend",ce),s.removeEventListener("end",xe),s.removeEventListener("inputsourceschange",Be);for(let le=0;le<N.length;le++){const ue=L[le];ue!==null&&(L[le]=null,N[le].disconnect(ue))}re=null,he=null,v.reset();for(const le in m)delete m[le];e.setRenderTarget(b),d=null,f=null,l=null,s=null,y=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(z),e.setSize(q.width,q.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){a=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(le){u=le},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return l===null&&_&&(l=new XRWebGLBinding(s,t)),l},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(le){if(s=le,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",ce),s.addEventListener("selectstart",ce),s.addEventListener("selectend",ce),s.addEventListener("squeeze",ce),s.addEventListener("squeezestart",ce),s.addEventListener("squeezeend",ce),s.addEventListener("end",xe),s.addEventListener("inputsourceschange",Be),S.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(q),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ze=null,_e=null,Pe=null;S.depth&&(Pe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ze=S.stencil?Ws:br,_e=S.stencil?Hs:bs);const dt={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};l=this.getBinding(),f=l.createProjectionLayer(dt),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new oi(f.textureWidth,f.textureHeight,{format:li,type:Ri,depthTexture:new wc(f.textureWidth,f.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ze={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ze),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new oi(d.framebufferWidth,d.framebufferHeight,{format:li,type:Ri,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),u=null,o=await s.requestReferenceSpace(a),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Be(le){for(let ue=0;ue<le.removed.length;ue++){const ze=le.removed[ue],_e=L.indexOf(ze);_e>=0&&(L[_e]=null,N[_e].disconnect(ze))}for(let ue=0;ue<le.added.length;ue++){const ze=le.added[ue];let _e=L.indexOf(ze);if(_e===-1){for(let dt=0;dt<N.length;dt++)if(dt>=L.length){L.push(ze),_e=dt;break}else if(L[dt]===null){L[dt]=ze,_e=dt;break}if(_e===-1)break}const Pe=N[_e];Pe&&Pe.connect(ze)}}const de=new $,Ce=new $;function Ue(le,ue,ze){de.setFromMatrixPosition(ue.matrixWorld),Ce.setFromMatrixPosition(ze.matrixWorld);const _e=de.distanceTo(Ce),Pe=ue.projectionMatrix.elements,dt=ze.projectionMatrix.elements,Nt=Pe[14]/(Pe[10]-1),Z=Pe[14]/(Pe[10]+1),Ne=(Pe[9]+1)/Pe[5],Ee=(Pe[9]-1)/Pe[5],we=(Pe[8]-1)/Pe[0],De=(dt[8]+1)/dt[0],Fe=Nt*we,Ve=Nt*De,Ke=_e/(-we+De),Ct=Ke*-we;if(ue.matrixWorld.decompose(le.position,le.quaternion,le.scale),le.translateX(Ct),le.translateZ(Ke),le.matrixWorld.compose(le.position,le.quaternion,le.scale),le.matrixWorldInverse.copy(le.matrixWorld).invert(),Pe[10]===-1)le.projectionMatrix.copy(ue.projectionMatrix),le.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{const Dt=Nt+Ke,V=Z+Ke,A=Fe-Ct,fe=Ve+(_e-Ct),G=Ne*Z/V*Dt,me=Ee*Z/V*Dt;le.projectionMatrix.makePerspective(A,fe,G,me,Dt,V),le.projectionMatrixInverse.copy(le.projectionMatrix).invert()}}function $e(le,ue){ue===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(ue.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(s===null)return;let ue=le.near,ze=le.far;v.texture!==null&&(v.depthNear>0&&(ue=v.depthNear),v.depthFar>0&&(ze=v.depthFar)),ie.near=w.near=T.near=ue,ie.far=w.far=T.far=ze,(re!==ie.near||he!==ie.far)&&(s.updateRenderState({depthNear:ie.near,depthFar:ie.far}),re=ie.near,he=ie.far),ie.layers.mask=le.layers.mask|6,T.layers.mask=ie.layers.mask&3,w.layers.mask=ie.layers.mask&5;const _e=le.parent,Pe=ie.cameras;$e(ie,_e);for(let dt=0;dt<Pe.length;dt++)$e(Pe[dt],_e);Pe.length===2?Ue(ie,T,w):ie.projectionMatrix.copy(T.projectionMatrix),Le(le,ie,_e)};function Le(le,ue,ze){ze===null?le.matrix.copy(ue.matrixWorld):(le.matrix.copy(ze.matrixWorld),le.matrix.invert(),le.matrix.multiply(ue.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(ue.projectionMatrix),le.projectionMatrixInverse.copy(ue.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=ro*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return ie},this.getFoveation=function(){if(!(f===null&&d===null))return h},this.setFoveation=function(le){h=le,f!==null&&(f.fixedFoveation=le),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=le)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(ie)},this.getCameraTexture=function(le){return m[le]};let He=null;function ct(le,ue){if(c=ue.getViewerPose(u||o),p=ue,c!==null){const ze=c.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let _e=!1;ze.length!==ie.cameras.length&&(ie.cameras.length=0,_e=!0);for(let Z=0;Z<ze.length;Z++){const Ne=ze[Z];let Ee=null;if(d!==null)Ee=d.getViewport(Ne);else{const De=l.getViewSubImage(f,Ne);Ee=De.viewport,Z===0&&(e.setRenderTargetTextures(y,De.colorTexture,De.depthStencilTexture),e.setRenderTarget(y))}let we=j[Z];we===void 0&&(we=new _i,we.layers.enable(Z),we.viewport=new yn,j[Z]=we),we.matrix.fromArray(Ne.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Ne.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),Z===0&&(ie.matrix.copy(we.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale)),_e===!0&&ie.cameras.push(we)}const Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){l=n.getBinding();const Z=l.getDepthInformation(ze[0]);Z&&Z.isValid&&Z.texture&&v.init(Z,s.renderState)}if(Pe&&Pe.includes("camera-access")&&_){e.state.unbindTexture(),l=n.getBinding();for(let Z=0;Z<ze.length;Z++){const Ne=ze[Z].camera;if(Ne){let Ee=m[Ne];Ee||(Ee=new uu,m[Ne]=Ee);const we=l.getCameraImage(Ne);Ee.sourceTexture=we}}}}for(let ze=0;ze<N.length;ze++){const _e=L[ze],Pe=N[ze];_e!==null&&Pe!==void 0&&Pe.update(_e,ue,u||o)}He&&He(le,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),p=null}const Ie=new $f;Ie.setAnimationLoop(ct),this.setAnimationLoop=function(le){He=le},this.dispose=function(){}}}const Is=new Ci,v2=new cn;function _2(i,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function n(v,m){m.color.getRGB(v.fogColor.value,wf(i)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,S,b,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),l(v,m)):m.isMeshPhongMaterial?(r(v,m),c(v,m)):m.isMeshStandardMaterial?(r(v,m),f(v,m),m.isMeshPhysicalMaterial&&d(v,m,y)):m.isMeshMatcapMaterial?(r(v,m),p(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),_(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(o(v,m),m.isLineDashedMaterial&&a(v,m)):m.isPointsMaterial?h(v,m,S,b):m.isSpriteMaterial?u(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===qn&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===qn&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);const S=e.get(m),b=S.envMap,y=S.envMapRotation;b&&(v.envMap.value=b,Is.copy(y),Is.x*=-1,Is.y*=-1,Is.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),v.envMapRotation.value.setFromMatrix4(v2.makeRotationFromEuler(Is)),v.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function o(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function a(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function h(v,m,S,b){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*S,v.scale.value=b*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function u(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function l(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function f(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function d(v,m,S){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qn&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=S.texture,v.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function p(v,m){m.matcap&&(v.matcap.value=m.matcap)}function _(v,m){const S=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(S.matrixWorld),v.nearDistance.value=S.shadow.camera.near,v.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function M2(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(S,b){const y=b.program;n.uniformBlockBinding(S,y)}function u(S,b){let y=s[S.id];y===void 0&&(p(S),y=c(S),s[S.id]=y,S.addEventListener("dispose",v));const N=b.program;n.updateUBOMapping(S,N);const L=e.render.frame;r[S.id]!==L&&(f(S),r[S.id]=L)}function c(S){const b=l();S.__bindingPointIndex=b;const y=i.createBuffer(),N=S.__size,L=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,N,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function l(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const b=s[S.id],y=S.uniforms,N=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let L=0,q=y.length;L<q;L++){const z=Array.isArray(y[L])?y[L]:[y[L]];for(let T=0,w=z.length;T<w;T++){const j=z[T];if(d(j,L,T,N)===!0){const ie=j.__offset,re=Array.isArray(j.value)?j.value:[j.value];let he=0;for(let ce=0;ce<re.length;ce++){const xe=re[ce],Be=_(xe);typeof xe=="number"||typeof xe=="boolean"?(j.__data[0]=xe,i.bufferSubData(i.UNIFORM_BUFFER,ie+he,j.__data)):xe.isMatrix3?(j.__data[0]=xe.elements[0],j.__data[1]=xe.elements[1],j.__data[2]=xe.elements[2],j.__data[3]=0,j.__data[4]=xe.elements[3],j.__data[5]=xe.elements[4],j.__data[6]=xe.elements[5],j.__data[7]=0,j.__data[8]=xe.elements[6],j.__data[9]=xe.elements[7],j.__data[10]=xe.elements[8],j.__data[11]=0):(xe.toArray(j.__data,he),he+=Be.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,ie,j.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,b,y,N){const L=S.value,q=b+"_"+y;if(N[q]===void 0)return typeof L=="number"||typeof L=="boolean"?N[q]=L:N[q]=L.clone(),!0;{const z=N[q];if(typeof L=="number"||typeof L=="boolean"){if(z!==L)return N[q]=L,!0}else if(z.equals(L)===!1)return z.copy(L),!0}return!1}function p(S){const b=S.uniforms;let y=0;const N=16;for(let q=0,z=b.length;q<z;q++){const T=Array.isArray(b[q])?b[q]:[b[q]];for(let w=0,j=T.length;w<j;w++){const ie=T[w],re=Array.isArray(ie.value)?ie.value:[ie.value];for(let he=0,ce=re.length;he<ce;he++){const xe=re[he],Be=_(xe),de=y%N,Ce=de%Be.boundary,Ue=de+Ce;y+=Ce,Ue!==0&&N-Ue<Be.storage&&(y+=N-Ue),ie.__data=new Float32Array(Be.storage/Float32Array.BYTES_PER_ELEMENT),ie.__offset=y,y+=Be.storage}}}const L=y%N;return L>0&&(y+=N-L),S.__size=y,S.__cache={},this}function _(S){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function v(S){const b=S.target;b.removeEventListener("dispose",v);const y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(const S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:h,update:u,dispose:m}}class S2{constructor(e={}){const{canvas:t=Sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),_=new Int32Array(4);let v=null,m=null;const S=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let N=!1;this._outputColorSpace=xn;let L=0,q=0,z=null,T=-1,w=null;const j=new yn,ie=new yn;let re=null;const he=new Lt(0);let ce=0,xe=t.width,Be=t.height,de=1,Ce=null,Ue=null;const $e=new yn(0,0,xe,Be),Le=new yn(0,0,xe,Be);let He=!1;const ct=new Tc;let Ie=!1,le=!1;const ue=new cn,ze=new $,_e=new yn,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dt=!1;function Nt(){return z===null?de:1}let Z=n;function Ne(M,P){return t.getContext(M,P)}try{const M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",D,!1),t.addEventListener("webglcontextrestored",U,!1),t.addEventListener("webglcontextcreationerror",I,!1),Z===null){const P="webgl2";if(Z=Ne(P,M),Z===null)throw Ne(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Ee,we,De,Fe,Ve,Ke,Ct,Dt,V,A,fe,G,me,se,ke,ye,E,F,R,B,Y,ne,J,g;function x(){Ee=new I1(Z),Ee.init(),ne=new nd(Z,Ee),we=new T1(Z,Ee,e,ne),De=new f2(Z,Ee),we.reversedDepthBuffer&&f&&De.buffers.depth.setReversed(!0),Fe=new U1(Z),Ve=new Qg,Ke=new d2(Z,Ee,De,Ve,we,ne,Fe),Ct=new A1(y),Dt=new D1(y),V=new Vp(Z),J=new b1(Z,V),A=new L1(Z,V,Fe,J),fe=new F1(Z,A,V,Fe),R=new N1(Z,we,Ke),ye=new w1(Ve),G=new Kg(y,Ct,Dt,Ee,we,J,ye),me=new _2(y,Ve),se=new t2,ke=new a2(Ee),F=new y1(y,Ct,Dt,De,fe,d,h),E=new u2(y,fe,we),g=new M2(Z,Fe,we,De),B=new E1(Z,Ee,Fe),Y=new z1(Z,Ee,Fe),Fe.programs=G.programs,y.capabilities=we,y.extensions=Ee,y.properties=Ve,y.renderLists=se,y.shadowMap=E,y.state=De,y.info=Fe}x();const C=new x2(y,Z);this.xr=C,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const M=Ee.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Ee.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(M){M!==void 0&&(de=M,this.setSize(xe,Be,!1))},this.getSize=function(M){return M.set(xe,Be)},this.setSize=function(M,P,X=!0){if(C.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}xe=M,Be=P,t.width=Math.floor(M*de),t.height=Math.floor(P*de),X===!0&&(t.style.width=M+"px",t.style.height=P+"px"),this.setViewport(0,0,M,P)},this.getDrawingBufferSize=function(M){return M.set(xe*de,Be*de).floor()},this.setDrawingBufferSize=function(M,P,X){xe=M,Be=P,de=X,t.width=Math.floor(M*X),t.height=Math.floor(P*X),this.setViewport(0,0,M,P)},this.getCurrentViewport=function(M){return M.copy(j)},this.getViewport=function(M){return M.copy($e)},this.setViewport=function(M,P,X,H){M.isVector4?$e.set(M.x,M.y,M.z,M.w):$e.set(M,P,X,H),De.viewport(j.copy($e).multiplyScalar(de).round())},this.getScissor=function(M){return M.copy(Le)},this.setScissor=function(M,P,X,H){M.isVector4?Le.set(M.x,M.y,M.z,M.w):Le.set(M,P,X,H),De.scissor(ie.copy(Le).multiplyScalar(de).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(M){De.setScissorTest(He=M)},this.setOpaqueSort=function(M){Ce=M},this.setTransparentSort=function(M){Ue=M},this.getClearColor=function(M){return M.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(M=!0,P=!0,X=!0){let H=0;if(M){let O=!1;if(z!==null){const K=z.texture.format;O=K===Sc||K===Mc||K===_c}if(O){const K=z.texture.type,oe=K===Ri||K===bs||K===yr||K===Hs||K===gc||K===xc,te=F.getClearColor(),ae=F.getClearAlpha(),et=te.r,je=te.g,ut=te.b;oe?(p[0]=et,p[1]=je,p[2]=ut,p[3]=ae,Z.clearBufferuiv(Z.COLOR,0,p)):(_[0]=et,_[1]=je,_[2]=ut,_[3]=ae,Z.clearBufferiv(Z.COLOR,0,_))}else H|=Z.COLOR_BUFFER_BIT}P&&(H|=Z.DEPTH_BUFFER_BIT),X&&(H|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",D,!1),t.removeEventListener("webglcontextrestored",U,!1),t.removeEventListener("webglcontextcreationerror",I,!1),F.dispose(),se.dispose(),ke.dispose(),Ve.dispose(),Ct.dispose(),Dt.dispose(),fe.dispose(),J.dispose(),g.dispose(),G.dispose(),C.dispose(),C.removeEventListener("sessionstart",Ye),C.removeEventListener("sessionend",It),Wt.stop()};function D(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const M=Fe.autoReset,P=E.enabled,X=E.autoUpdate,H=E.needsUpdate,O=E.type;x(),Fe.autoReset=M,E.enabled=P,E.autoUpdate=X,E.needsUpdate=H,E.type=O}function I(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function W(M){const P=M.target;P.removeEventListener("dispose",W),ee(P)}function ee(M){k(M),Ve.remove(M)}function k(M){const P=Ve.get(M).programs;P!==void 0&&(P.forEach(function(X){G.releaseProgram(X)}),M.isShaderMaterial&&G.releaseShaderCache(M))}this.renderBufferDirect=function(M,P,X,H,O,K){P===null&&(P=Pe);const oe=O.isMesh&&O.matrixWorld.determinant()<0,te=Rt(M,P,X,H,O);De.setMaterial(H,oe);let ae=X.index,et=1;if(H.wireframe===!0){if(ae=A.getWireframeAttribute(X),ae===void 0)return;et=2}const je=X.drawRange,ut=X.attributes.position;let ot=je.start*et,_t=(je.start+je.count)*et;K!==null&&(ot=Math.max(ot,K.start*et),_t=Math.min(_t,(K.start+K.count)*et)),ae!==null?(ot=Math.max(ot,0),_t=Math.min(_t,ae.count)):ut!=null&&(ot=Math.max(ot,0),_t=Math.min(_t,ut.count));const wt=_t-ot;if(wt<0||wt===1/0)return;J.setup(O,H,te,X,ae);let nt,Et=B;if(ae!==null&&(nt=V.get(ae),Et=Y,Et.setIndex(nt)),O.isMesh)H.wireframe===!0?(De.setLineWidth(H.wireframeLinewidth*Nt()),Et.setMode(Z.LINES)):Et.setMode(Z.TRIANGLES);else if(O.isLine){let st=H.linewidth;st===void 0&&(st=1),De.setLineWidth(st*Nt()),O.isLineSegments?Et.setMode(Z.LINES):O.isLineLoop?Et.setMode(Z.LINE_LOOP):Et.setMode(Z.LINE_STRIP)}else O.isPoints?Et.setMode(Z.POINTS):O.isSprite&&Et.setMode(Z.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)oo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))Et.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const st=O._multiDrawStarts,kt=O._multiDrawCounts,Mt=O._multiDrawCount,Se=ae?V.get(ae).bytesPerElement:1,gt=Ve.get(H).currentProgram.getUniforms();for(let ft=0;ft<Mt;ft++)gt.setValue(Z,"_gl_DrawID",ft),Et.render(st[ft]/Se,kt[ft])}else if(O.isInstancedMesh)Et.renderInstances(ot,wt,O.count);else if(X.isInstancedBufferGeometry){const st=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,kt=Math.min(X.instanceCount,st);Et.renderInstances(ot,wt,kt)}else Et.render(ot,wt)};function ve(M,P,X){M.transparent===!0&&M.side===un&&M.forceSinglePass===!1?(M.side=qn,M.needsUpdate=!0,pt(M,P,X),M.side=$i,M.needsUpdate=!0,pt(M,P,X),M.side=un):pt(M,P,X)}this.compile=function(M,P,X=null){X===null&&(X=M),m=ke.get(X),m.init(P),b.push(m),X.traverseVisible(function(O){O.isLight&&O.layers.test(P.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),M!==X&&M.traverseVisible(function(O){O.isLight&&O.layers.test(P.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();const H=new Set;return M.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const K=O.material;if(K)if(Array.isArray(K))for(let oe=0;oe<K.length;oe++){const te=K[oe];ve(te,X,O),H.add(te)}else ve(K,X,O),H.add(K)}),m=b.pop(),H},this.compileAsync=function(M,P,X=null){const H=this.compile(M,P,X);return new Promise(O=>{function K(){if(H.forEach(function(oe){Ve.get(oe).currentProgram.isReady()&&H.delete(oe)}),H.size===0){O(M);return}setTimeout(K,10)}Ee.get("KHR_parallel_shader_compile")!==null?K():setTimeout(K,10)})};let Me=null;function Oe(M){Me&&Me(M)}function Ye(){Wt.stop()}function It(){Wt.start()}const Wt=new $f;Wt.setAnimationLoop(Oe),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(M){Me=M,C.setAnimationLoop(M),M===null?Wt.stop():Wt.start()},C.addEventListener("sessionstart",Ye),C.addEventListener("sessionend",It),this.render=function(M,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),C.enabled===!0&&C.isPresenting===!0&&(C.cameraAutoUpdate===!0&&C.updateCamera(P),P=C.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,P,z),m=ke.get(M,b.length),m.init(P),b.push(m),ue.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),ct.setFromProjectionMatrix(ue,ki,P.reversedDepth),le=this.localClippingEnabled,Ie=ye.init(this.clippingPlanes,le),v=se.get(M,S.length),v.init(),S.push(v),C.enabled===!0&&C.isPresenting===!0){const K=y.xr.getDepthSensingMesh();K!==null&&St(K,P,-1/0,y.sortObjects)}St(M,P,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(Ce,Ue),dt=C.enabled===!1||C.isPresenting===!1||C.hasDepthSensing()===!1,dt&&F.addToRenderList(v,M),this.info.render.frame++,Ie===!0&&ye.beginShadows();const X=m.state.shadowsArray;E.render(X,M,P),Ie===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=v.opaque,O=v.transmissive;if(m.setupLights(),P.isArrayCamera){const K=P.cameras;if(O.length>0)for(let oe=0,te=K.length;oe<te;oe++){const ae=K[oe];be(H,O,M,ae)}dt&&F.render(M);for(let oe=0,te=K.length;oe<te;oe++){const ae=K[oe];at(v,M,ae,ae.viewport)}}else O.length>0&&be(H,O,M,P),dt&&F.render(M),at(v,M,P);z!==null&&q===0&&(Ke.updateMultisampleRenderTarget(z),Ke.updateRenderTargetMipmap(z)),M.isScene===!0&&M.onAfterRender(y,M,P),J.resetDefaultState(),T=-1,w=null,b.pop(),b.length>0?(m=b[b.length-1],Ie===!0&&ye.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?v=S[S.length-1]:v=null};function St(M,P,X,H){if(M.visible===!1)return;if(M.layers.test(P.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(P);else if(M.isLight)m.pushLight(M),M.castShadow&&m.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||ct.intersectsSprite(M)){H&&_e.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ue);const oe=fe.update(M),te=M.material;te.visible&&v.push(M,oe,te,X,_e.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||ct.intersectsObject(M))){const oe=fe.update(M),te=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),_e.copy(M.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),_e.copy(oe.boundingSphere.center)),_e.applyMatrix4(M.matrixWorld).applyMatrix4(ue)),Array.isArray(te)){const ae=oe.groups;for(let et=0,je=ae.length;et<je;et++){const ut=ae[et],ot=te[ut.materialIndex];ot&&ot.visible&&v.push(M,oe,ot,X,_e.z,ut)}}else te.visible&&v.push(M,oe,te,X,_e.z,null)}}const K=M.children;for(let oe=0,te=K.length;oe<te;oe++)St(K[oe],P,X,H)}function at(M,P,X,H){const O=M.opaque,K=M.transmissive,oe=M.transparent;m.setupLightsView(X),Ie===!0&&ye.setGlobalState(y.clippingPlanes,X),H&&De.viewport(j.copy(H)),O.length>0&&Qe(O,P,X),K.length>0&&Qe(K,P,X),oe.length>0&&Qe(oe,P,X),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function be(M,P,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[H.id]===void 0&&(m.state.transmissionRenderTarget[H.id]=new oi(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?Si:Ri,minFilter:cs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ln.workingColorSpace}));const K=m.state.transmissionRenderTarget[H.id],oe=H.viewport||j;K.setSize(oe.z*y.transmissionResolutionScale,oe.w*y.transmissionResolutionScale);const te=y.getRenderTarget(),ae=y.getActiveCubeFace(),et=y.getActiveMipmapLevel();y.setRenderTarget(K),y.getClearColor(he),ce=y.getClearAlpha(),ce<1&&y.setClearColor(16777215,.5),y.clear(),dt&&F.render(X);const je=y.toneMapping;y.toneMapping=ls;const ut=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),m.setupLightsView(H),Ie===!0&&ye.setGlobalState(y.clippingPlanes,H),Qe(M,X,H),Ke.updateMultisampleRenderTarget(K),Ke.updateRenderTargetMipmap(K),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let _t=0,wt=P.length;_t<wt;_t++){const nt=P[_t],Et=nt.object,st=nt.geometry,kt=nt.material,Mt=nt.group;if(kt.side===un&&Et.layers.test(H.layers)){const Se=kt.side;kt.side=qn,kt.needsUpdate=!0,mt(Et,X,H,st,kt,Mt),kt.side=Se,kt.needsUpdate=!0,ot=!0}}ot===!0&&(Ke.updateMultisampleRenderTarget(K),Ke.updateRenderTargetMipmap(K))}y.setRenderTarget(te,ae,et),y.setClearColor(he,ce),ut!==void 0&&(H.viewport=ut),y.toneMapping=je}function Qe(M,P,X){const H=P.isScene===!0?P.overrideMaterial:null;for(let O=0,K=M.length;O<K;O++){const oe=M[O],te=oe.object,ae=oe.geometry,et=oe.group;let je=oe.material;je.allowOverride===!0&&H!==null&&(je=H),te.layers.test(X.layers)&&mt(te,P,X,ae,je,et)}}function mt(M,P,X,H,O,K){M.onBeforeRender(y,P,X,H,O,K),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),O.onBeforeRender(y,P,X,H,M,K),O.transparent===!0&&O.side===un&&O.forceSinglePass===!1?(O.side=qn,O.needsUpdate=!0,y.renderBufferDirect(X,P,H,O,M,K),O.side=$i,O.needsUpdate=!0,y.renderBufferDirect(X,P,H,O,M,K),O.side=un):y.renderBufferDirect(X,P,H,O,M,K),M.onAfterRender(y,P,X,H,O,K)}function pt(M,P,X){P.isScene!==!0&&(P=Pe);const H=Ve.get(M),O=m.state.lights,K=m.state.shadowsArray,oe=O.state.version,te=G.getParameters(M,O.state,K,P,X),ae=G.getProgramCacheKey(te);let et=H.programs;H.environment=M.isMeshStandardMaterial?P.environment:null,H.fog=P.fog,H.envMap=(M.isMeshStandardMaterial?Dt:Ct).get(M.envMap||H.environment),H.envMapRotation=H.environment!==null&&M.envMap===null?P.environmentRotation:M.envMapRotation,et===void 0&&(M.addEventListener("dispose",W),et=new Map,H.programs=et);let je=et.get(ae);if(je!==void 0){if(H.currentProgram===je&&H.lightsStateVersion===oe)return tt(M,te),je}else te.uniforms=G.getUniforms(M),M.onBeforeCompile(te,y),je=G.acquireProgram(te,ae),et.set(ae,je),H.uniforms=te.uniforms;const ut=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ut.clippingPlanes=ye.uniform),tt(M,te),H.needsLights=Xe(M),H.lightsStateVersion=oe,H.needsLights&&(ut.ambientLightColor.value=O.state.ambient,ut.lightProbe.value=O.state.probe,ut.directionalLights.value=O.state.directional,ut.directionalLightShadows.value=O.state.directionalShadow,ut.spotLights.value=O.state.spot,ut.spotLightShadows.value=O.state.spotShadow,ut.rectAreaLights.value=O.state.rectArea,ut.ltc_1.value=O.state.rectAreaLTC1,ut.ltc_2.value=O.state.rectAreaLTC2,ut.pointLights.value=O.state.point,ut.pointLightShadows.value=O.state.pointShadow,ut.hemisphereLights.value=O.state.hemi,ut.directionalShadowMap.value=O.state.directionalShadowMap,ut.directionalShadowMatrix.value=O.state.directionalShadowMatrix,ut.spotShadowMap.value=O.state.spotShadowMap,ut.spotLightMatrix.value=O.state.spotLightMatrix,ut.spotLightMap.value=O.state.spotLightMap,ut.pointShadowMap.value=O.state.pointShadowMap,ut.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=je,H.uniformsList=null,je}function ht(M){if(M.uniformsList===null){const P=M.currentProgram.getUniforms();M.uniformsList=da.seqWithValue(P.seq,M.uniforms)}return M.uniformsList}function tt(M,P){const X=Ve.get(M);X.outputColorSpace=P.outputColorSpace,X.batching=P.batching,X.batchingColor=P.batchingColor,X.instancing=P.instancing,X.instancingColor=P.instancingColor,X.instancingMorph=P.instancingMorph,X.skinning=P.skinning,X.morphTargets=P.morphTargets,X.morphNormals=P.morphNormals,X.morphColors=P.morphColors,X.morphTargetsCount=P.morphTargetsCount,X.numClippingPlanes=P.numClippingPlanes,X.numIntersection=P.numClipIntersection,X.vertexAlphas=P.vertexAlphas,X.vertexTangents=P.vertexTangents,X.toneMapping=P.toneMapping}function Rt(M,P,X,H,O){P.isScene!==!0&&(P=Pe),Ke.resetTextureUnits();const K=P.fog,oe=H.isMeshStandardMaterial?P.environment:null,te=z===null?y.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Es,ae=(H.isMeshStandardMaterial?Dt:Ct).get(H.envMap||oe),et=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,je=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),ut=!!X.morphAttributes.position,ot=!!X.morphAttributes.normal,_t=!!X.morphAttributes.color;let wt=ls;H.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(wt=y.toneMapping);const nt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Et=nt!==void 0?nt.length:0,st=Ve.get(H),kt=m.state.lights;if(Ie===!0&&(le===!0||M!==w)){const Yt=M===w&&H.id===T;ye.setState(H,M,Yt)}let Mt=!1;H.version===st.__version?(st.needsLights&&st.lightsStateVersion!==kt.state.version||st.outputColorSpace!==te||O.isBatchedMesh&&st.batching===!1||!O.isBatchedMesh&&st.batching===!0||O.isBatchedMesh&&st.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&st.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&st.instancing===!1||!O.isInstancedMesh&&st.instancing===!0||O.isSkinnedMesh&&st.skinning===!1||!O.isSkinnedMesh&&st.skinning===!0||O.isInstancedMesh&&st.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&st.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&st.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&st.instancingMorph===!1&&O.morphTexture!==null||st.envMap!==ae||H.fog===!0&&st.fog!==K||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==ye.numPlanes||st.numIntersection!==ye.numIntersection)||st.vertexAlphas!==et||st.vertexTangents!==je||st.morphTargets!==ut||st.morphNormals!==ot||st.morphColors!==_t||st.toneMapping!==wt||st.morphTargetsCount!==Et)&&(Mt=!0):(Mt=!0,st.__version=H.version);let Se=st.currentProgram;Mt===!0&&(Se=pt(H,P,O));let gt=!1,ft=!1,yt=!1;const vt=Se.getUniforms(),Ft=st.uniforms;if(De.useProgram(Se.program)&&(gt=!0,ft=!0,yt=!0),H.id!==T&&(T=H.id,ft=!0),gt||w!==M){De.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),vt.setValue(Z,"projectionMatrix",M.projectionMatrix),vt.setValue(Z,"viewMatrix",M.matrixWorldInverse);const tn=vt.map.cameraPosition;tn!==void 0&&tn.setValue(Z,ze.setFromMatrixPosition(M.matrixWorld)),we.logarithmicDepthBuffer&&vt.setValue(Z,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&vt.setValue(Z,"isOrthographic",M.isOrthographicCamera===!0),w!==M&&(w=M,ft=!0,yt=!0)}if(O.isSkinnedMesh){vt.setOptional(Z,O,"bindMatrix"),vt.setOptional(Z,O,"bindMatrixInverse");const Yt=O.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),vt.setValue(Z,"boneTexture",Yt.boneTexture,Ke))}O.isBatchedMesh&&(vt.setOptional(Z,O,"batchingTexture"),vt.setValue(Z,"batchingTexture",O._matricesTexture,Ke),vt.setOptional(Z,O,"batchingIdTexture"),vt.setValue(Z,"batchingIdTexture",O._indirectTexture,Ke),vt.setOptional(Z,O,"batchingColorTexture"),O._colorsTexture!==null&&vt.setValue(Z,"batchingColorTexture",O._colorsTexture,Ke));const Ht=X.morphAttributes;if((Ht.position!==void 0||Ht.normal!==void 0||Ht.color!==void 0)&&R.update(O,X,Se),(ft||st.receiveShadow!==O.receiveShadow)&&(st.receiveShadow=O.receiveShadow,vt.setValue(Z,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Ft.envMap.value=ae,Ft.flipEnvMap.value=ae.isCubeTexture&&ae.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&P.environment!==null&&(Ft.envMapIntensity.value=P.environmentIntensity),ft&&(vt.setValue(Z,"toneMappingExposure",y.toneMappingExposure),st.needsLights&&lt(Ft,yt),K&&H.fog===!0&&me.refreshFogUniforms(Ft,K),me.refreshMaterialUniforms(Ft,H,de,Be,m.state.transmissionRenderTarget[M.id]),da.upload(Z,ht(st),Ft,Ke)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(da.upload(Z,ht(st),Ft,Ke),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&vt.setValue(Z,"center",O.center),vt.setValue(Z,"modelViewMatrix",O.modelViewMatrix),vt.setValue(Z,"normalMatrix",O.normalMatrix),vt.setValue(Z,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Yt=H.uniformsGroups;for(let tn=0,dn=Yt.length;tn<dn;tn++){const qt=Yt[tn];g.update(qt,Se),g.bind(qt,Se)}}return Se}function lt(M,P){M.ambientLightColor.needsUpdate=P,M.lightProbe.needsUpdate=P,M.directionalLights.needsUpdate=P,M.directionalLightShadows.needsUpdate=P,M.pointLights.needsUpdate=P,M.pointLightShadows.needsUpdate=P,M.spotLights.needsUpdate=P,M.spotLightShadows.needsUpdate=P,M.rectAreaLights.needsUpdate=P,M.hemisphereLights.needsUpdate=P}function Xe(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(M,P,X){const H=Ve.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ve.get(M.texture).__webglTexture=P,Ve.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,P){const X=Ve.get(M);X.__webglFramebuffer=P,X.__useDefaultFramebuffer=P===void 0};const Te=Z.createFramebuffer();this.setRenderTarget=function(M,P=0,X=0){z=M,L=P,q=X;let H=!0,O=null,K=!1,oe=!1;if(M){const ae=Ve.get(M);if(ae.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(Z.FRAMEBUFFER,null),H=!1;else if(ae.__webglFramebuffer===void 0)Ke.setupRenderTarget(M);else if(ae.__hasExternalTextures)Ke.rebindTextures(M,Ve.get(M.texture).__webglTexture,Ve.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const ut=M.depthTexture;if(ae.__boundDepthTexture!==ut){if(ut!==null&&Ve.has(ut)&&(M.width!==ut.image.width||M.height!==ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(M)}}const et=M.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(oe=!0);const je=Ve.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(je[P])?O=je[P][X]:O=je[P],K=!0):M.samples>0&&Ke.useMultisampledRTT(M)===!1?O=Ve.get(M).__webglMultisampledFramebuffer:Array.isArray(je)?O=je[X]:O=je,j.copy(M.viewport),ie.copy(M.scissor),re=M.scissorTest}else j.copy($e).multiplyScalar(de).floor(),ie.copy(Le).multiplyScalar(de).floor(),re=He;if(X!==0&&(O=Te),De.bindFramebuffer(Z.FRAMEBUFFER,O)&&H&&De.drawBuffers(M,O),De.viewport(j),De.scissor(ie),De.setScissorTest(re),K){const ae=Ve.get(M.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+P,ae.__webglTexture,X)}else if(oe){const ae=P;for(let et=0;et<M.textures.length;et++){const je=Ve.get(M.textures[et]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+et,je.__webglTexture,X,ae)}}else if(M!==null&&X!==0){const ae=Ve.get(M.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ae.__webglTexture,X)}T=-1},this.readRenderTargetPixels=function(M,P,X,H,O,K,oe,te=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ae=Ve.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&oe!==void 0&&(ae=ae[oe]),ae){De.bindFramebuffer(Z.FRAMEBUFFER,ae);try{const et=M.textures[te],je=et.format,ut=et.type;if(!we.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=M.width-H&&X>=0&&X<=M.height-O&&(M.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+te),Z.readPixels(P,X,H,O,ne.convert(je),ne.convert(ut),K))}finally{const et=z!==null?Ve.get(z).__webglFramebuffer:null;De.bindFramebuffer(Z.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(M,P,X,H,O,K,oe,te=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ae=Ve.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&oe!==void 0&&(ae=ae[oe]),ae)if(P>=0&&P<=M.width-H&&X>=0&&X<=M.height-O){De.bindFramebuffer(Z.FRAMEBUFFER,ae);const et=M.textures[te],je=et.format,ut=et.type;if(!we.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,ot),Z.bufferData(Z.PIXEL_PACK_BUFFER,K.byteLength,Z.STREAM_READ),M.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+te),Z.readPixels(P,X,H,O,ne.convert(je),ne.convert(ut),0);const _t=z!==null?Ve.get(z).__webglFramebuffer:null;De.bindFramebuffer(Z.FRAMEBUFFER,_t);const wt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Id(Z,wt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,ot),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,K),Z.deleteBuffer(ot),Z.deleteSync(wt),K}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,P=null,X=0){const H=Math.pow(2,-X),O=Math.floor(M.image.width*H),K=Math.floor(M.image.height*H),oe=P!==null?P.x:0,te=P!==null?P.y:0;Ke.setTexture2D(M,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,X,0,0,oe,te,O,K),De.unbindTexture()};const pe=Z.createFramebuffer(),Re=Z.createFramebuffer();this.copyTextureToTexture=function(M,P,X=null,H=null,O=0,K=null){K===null&&(O!==0?(oo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),K=O,O=0):K=0);let oe,te,ae,et,je,ut,ot,_t,wt;const nt=M.isCompressedTexture?M.mipmaps[K]:M.image;if(X!==null)oe=X.max.x-X.min.x,te=X.max.y-X.min.y,ae=X.isBox3?X.max.z-X.min.z:1,et=X.min.x,je=X.min.y,ut=X.isBox3?X.min.z:0;else{const Ht=Math.pow(2,-O);oe=Math.floor(nt.width*Ht),te=Math.floor(nt.height*Ht),M.isDataArrayTexture?ae=nt.depth:M.isData3DTexture?ae=Math.floor(nt.depth*Ht):ae=1,et=0,je=0,ut=0}H!==null?(ot=H.x,_t=H.y,wt=H.z):(ot=0,_t=0,wt=0);const Et=ne.convert(P.format),st=ne.convert(P.type);let kt;P.isData3DTexture?(Ke.setTexture3D(P,0),kt=Z.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Ke.setTexture2DArray(P,0),kt=Z.TEXTURE_2D_ARRAY):(Ke.setTexture2D(P,0),kt=Z.TEXTURE_2D),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,P.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,P.unpackAlignment);const Mt=Z.getParameter(Z.UNPACK_ROW_LENGTH),Se=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),gt=Z.getParameter(Z.UNPACK_SKIP_PIXELS),ft=Z.getParameter(Z.UNPACK_SKIP_ROWS),yt=Z.getParameter(Z.UNPACK_SKIP_IMAGES);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,nt.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,nt.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,et),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,je),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,ut);const vt=M.isDataArrayTexture||M.isData3DTexture,Ft=P.isDataArrayTexture||P.isData3DTexture;if(M.isDepthTexture){const Ht=Ve.get(M),Yt=Ve.get(P),tn=Ve.get(Ht.__renderTarget),dn=Ve.get(Yt.__renderTarget);De.bindFramebuffer(Z.READ_FRAMEBUFFER,tn.__webglFramebuffer),De.bindFramebuffer(Z.DRAW_FRAMEBUFFER,dn.__webglFramebuffer);for(let qt=0;qt<ae;qt++)vt&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ve.get(M).__webglTexture,O,ut+qt),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ve.get(P).__webglTexture,K,wt+qt)),Z.blitFramebuffer(et,je,oe,te,ot,_t,oe,te,Z.DEPTH_BUFFER_BIT,Z.NEAREST);De.bindFramebuffer(Z.READ_FRAMEBUFFER,null),De.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(O!==0||M.isRenderTargetTexture||Ve.has(M)){const Ht=Ve.get(M),Yt=Ve.get(P);De.bindFramebuffer(Z.READ_FRAMEBUFFER,pe),De.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Re);for(let tn=0;tn<ae;tn++)vt?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ht.__webglTexture,O,ut+tn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ht.__webglTexture,O),Ft?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Yt.__webglTexture,K,wt+tn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Yt.__webglTexture,K),O!==0?Z.blitFramebuffer(et,je,oe,te,ot,_t,oe,te,Z.COLOR_BUFFER_BIT,Z.NEAREST):Ft?Z.copyTexSubImage3D(kt,K,ot,_t,wt+tn,et,je,oe,te):Z.copyTexSubImage2D(kt,K,ot,_t,et,je,oe,te);De.bindFramebuffer(Z.READ_FRAMEBUFFER,null),De.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Ft?M.isDataTexture||M.isData3DTexture?Z.texSubImage3D(kt,K,ot,_t,wt,oe,te,ae,Et,st,nt.data):P.isCompressedArrayTexture?Z.compressedTexSubImage3D(kt,K,ot,_t,wt,oe,te,ae,Et,nt.data):Z.texSubImage3D(kt,K,ot,_t,wt,oe,te,ae,Et,st,nt):M.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,K,ot,_t,oe,te,Et,st,nt.data):M.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,K,ot,_t,nt.width,nt.height,Et,nt.data):Z.texSubImage2D(Z.TEXTURE_2D,K,ot,_t,oe,te,Et,st,nt);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,Mt),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Se),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,gt),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,ft),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,yt),K===0&&P.generateMipmaps&&Z.generateMipmap(kt),De.unbindTexture()},this.initRenderTarget=function(M){Ve.get(M).__webglFramebuffer===void 0&&Ke.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ke.setTextureCube(M,0):M.isData3DTexture?Ke.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ke.setTexture2DArray(M,0):Ke.setTexture2D(M,0),De.unbindTexture()},this.resetState=function(){L=0,q=0,z=null,De.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ln._getDrawingBufferColorSpace(e),t.unpackColorSpace=ln._getUnpackColorSpace()}}const y2=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:pc,AddEquation:wi,AddOperation:af,AdditiveBlending:ma,AgXToneMapping:Xl,AlphaFormat:Kl,AlwaysCompare:vf,AlwaysDepth:Sa,AlwaysStencilFunc:wl,ArcCurve:Uf,ArrayCamera:Zf,BackSide:qn,BasicDepthPacking:lf,Box3:Gi,BoxGeometry:Pi,BoxHelper:Op,BufferAttribute:Yn,BufferGeometry:Qt,ByteType:Yl,Camera:ou,CanvasTexture:Vn,CapsuleGeometry:hu,CatmullRomCurve3:Rc,CineonToneMapping:Hl,CircleGeometry:_r,ClampToEdgeWrapping:ys,Clock:Jf,Color:Lt,ColorManagement:ln,ConeGeometry:Ss,ConstantAlphaFactor:sf,ConstantColorFactor:tf,Controls:Bp,CubeCamera:Af,CubeReflectionMapping:Vs,CubeRefractionMapping:Gs,CubeTexture:au,CubeUVReflectionMapping:po,CubicBezierCurve:du,CubicBezierCurve3:Nf,CullFaceBack:bl,CullFaceFront:Wh,CullFaceNone:Hh,Curve:Wi,CurvePath:Of,CustomBlending:kl,CustomToneMapping:Wl,CylinderGeometry:vn,Data3DTexture:Ef,DataArrayTexture:iu,DataTexture:Ir,DepthFormat:br,DepthStencilFormat:Ws,DepthTexture:wc,DirectionalLight:zp,DoubleSide:un,DstAlphaFactor:va,DstColorFactor:_a,DynamicDrawUsage:_f,EdgesGeometry:np,EllipseCurve:Ac,EqualCompare:pf,EqualDepth:ba,EquirectangularReflectionMapping:no,EquirectangularRefractionMapping:Aa,Euler:Ci,EventDispatcher:Ts,ExternalTexture:uu,ExtrudeGeometry:Ni,Float32BufferAttribute:Vt,FloatType:Ai,Fog:cu,FogExp2:Ec,FrontSide:$i,Frustum:Tc,GLSL3:Al,GreaterCompare:mf,GreaterDepth:Ta,GreaterEqualCompare:xf,GreaterEqualDepth:Ea,GridHelper:Fp,Group:Ot,HalfFloatType:Si,HemisphereLight:Dp,IcosahedronGeometry:Mr,ImageUtils:yf,InstancedBufferAttribute:Rl,InstancedMesh:Dn,IntType:mc,InterleavedBuffer:Pf,InterleavedBufferAttribute:ao,KeepStencilOp:zs,Layers:bc,LessCompare:df,LessDepth:ya,LessEqualCompare:tu,LessEqualDepth:ks,Light:Cc,Line:Lf,LineBasicMaterial:Xs,LineCurve:pu,LineCurve3:Ff,LineSegments:wr,LinearFilter:Mi,LinearMipmapLinearFilter:cs,LinearMipmapNearestFilter:ha,LinearSRGBColorSpace:Es,LinearToneMapping:Vl,LinearTransfer:io,MOUSE:pd,Material:Hi,MathUtils:Er,Matrix3:Jt,Matrix4:cn,MaxEquation:Yh,Mesh:We,MeshBasicMaterial:Hn,MeshDepthMaterial:qf,MeshDistanceMaterial:jf,MeshLambertMaterial:Xf,MeshNormalMaterial:Wf,MeshPhysicalMaterial:Kn,MeshStandardMaterial:Mn,MinEquation:jh,MirroredRepeatWrapping:Ra,MixOperation:of,MultiplyBlending:Tl,MultiplyOperation:dc,NearestFilter:ei,NearestMipmapLinearFilter:qr,NearestMipmapNearestFilter:cf,NeutralToneMapping:ql,NeverCompare:ff,NeverDepth:Ma,NoBlending:Gn,NoColorSpace:as,NoToneMapping:ls,NormalBlending:Os,NotEqualCompare:gf,NotEqualDepth:wa,Object3D:fn,ObjectSpaceNormalMap:hf,OctahedronGeometry:vu,OneFactor:Zh,OneMinusConstantAlphaFactor:rf,OneMinusConstantColorFactor:nf,OneMinusDstAlphaFactor:Kh,OneMinusDstColorFactor:Qh,OneMinusSrcAlphaFactor:xa,OneMinusSrcColorFactor:$h,OrthographicCamera:Pc,PCFShadowMap:Ol,PCFSoftShadowMap:Bl,PMREMGenerator:cc,Path:co,PerspectiveCamera:_i,Plane:Ms,PlaneGeometry:In,PointLight:Cr,Points:zf,PointsMaterial:lu,PolyhedronGeometry:xo,QuadraticBezierCurve:mu,QuadraticBezierCurve3:gu,Quaternion:Dr,RED_GREEN_RGTC2_Format:tc,RED_RGTC1_Format:Qa,REVISION:"180",RGBADepthPacking:uf,RGBAFormat:li,RGBAIntegerFormat:Sc,RGBA_ASTC_10x10_Format:ja,RGBA_ASTC_10x5_Format:Wa,RGBA_ASTC_10x6_Format:Xa,RGBA_ASTC_10x8_Format:qa,RGBA_ASTC_12x10_Format:Ya,RGBA_ASTC_12x12_Format:Za,RGBA_ASTC_4x4_Format:Na,RGBA_ASTC_5x4_Format:Fa,RGBA_ASTC_5x5_Format:Oa,RGBA_ASTC_6x5_Format:Ba,RGBA_ASTC_6x6_Format:ka,RGBA_ASTC_8x5_Format:Va,RGBA_ASTC_8x6_Format:Ga,RGBA_ASTC_8x8_Format:Ha,RGBA_BPTC_Format:Ja,RGBA_ETC2_EAC_Format:Ua,RGBA_PVRTC_2BPPV1_Format:Ia,RGBA_PVRTC_4BPPV1_Format:Da,RGBA_S3TC_DXT1_Format:Jr,RGBA_S3TC_DXT3_Format:$r,RGBA_S3TC_DXT5_Format:Kr,RGBFormat:Ql,RGB_BPTC_SIGNED_Format:$a,RGB_BPTC_UNSIGNED_Format:Ka,RGB_ETC1_Format:La,RGB_ETC2_Format:za,RGB_PVRTC_2BPPV1_Format:Pa,RGB_PVRTC_4BPPV1_Format:Ca,RGB_S3TC_DXT1_Format:Zr,RGFormat:eu,RGIntegerFormat:Mc,RawShaderMaterial:Hf,Ray:go,Raycaster:Up,RedFormat:vc,RedIntegerFormat:_c,ReinhardToneMapping:Gl,RenderTarget:bf,RepeatWrapping:Qn,ReverseSubtractEquation:qh,RingGeometry:Rr,SIGNED_RED_GREEN_RGTC2_Format:nc,SIGNED_RED_RGTC1_Format:ec,SRGBColorSpace:xn,SRGBTransfer:_n,Scene:Cf,ShaderChunk:$t,ShaderLib:Fi,ShaderMaterial:Rn,Shape:xi,ShapeGeometry:vo,ShapeUtils:Zi,ShortType:Zl,Source:yc,Sphere:ws,SphereGeometry:vi,Spherical:Np,SplineCurve:xu,Sprite:$d,SpriteMaterial:Df,SrcAlphaFactor:ga,SrcAlphaSaturateFactor:ef,SrcColorFactor:Jh,StaticDrawUsage:ic,SubtractEquation:Xh,SubtractiveBlending:El,TOUCH:md,TangentSpaceNormalMap:mo,Texture:jn,TorusGeometry:fo,Triangle:ci,TubeGeometry:_o,UVMapping:jl,Uint16BufferAttribute:su,Uint32BufferAttribute:ru,UniformsLib:At,UniformsUtils:Bi,UnsignedByteType:Ri,UnsignedInt101111Type:$l,UnsignedInt248Type:Hs,UnsignedInt5999Type:Jl,UnsignedIntType:bs,UnsignedShort4444Type:gc,UnsignedShort5551Type:xc,UnsignedShortType:yr,VSMShadowMap:ji,Vector2:Ze,Vector3:$,Vector4:yn,WebGLCoordinateSystem:ki,WebGLCubeRenderTarget:Rf,WebGLRenderTarget:oi,WebGLRenderer:S2,WebGLUtils:nd,WebGPUCoordinateSystem:so,WebXRController:fa,ZeroFactor:pr,createCanvasElement:Sf},Symbol.toStringTag,{value:"Module"})),zl=56,Ul=38,b2=3.8,E2=(i=zl,e=Ul)=>({x:i/zl,z:e/Ul});function T2(){const i=[],e=[],t=[],n=[],s=new Set,r=(u,c,l,f,d,p,_,v,m)=>Object.freeze({id:u,label:c,x0:l,x1:f,z0:d,z1:p,pcs:_,side:v,kind:m});for(let u=0;u<5;u++){let c=-13.7+5.8*u,l=-13.7+5.8*(u+1);i.push(r("N"+(u+1),"Aula "+(u+1),c,l,-14.5,-6.5,4,"upper","classroom"),r("S"+(u+1),"Aula "+(u+6),c,l,6.5,14.5,4,"lower","classroom"))}e.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function o(u,c,l,f,d){const p=[u,c,l,f,d].map(_=>typeof _=="number"?_.toFixed(6):_).join(":");s.has(p)||(s.add(p),t.push(Object.freeze({axis:u,x0:c,z0:l,x1:f,z1:d})))}for(const u of[...i,...e]){const{x0:c,x1:l,z0:f,z1:d,side:p}=u,_=(c+l)/2,v=p==="upper"?d:f,m=p==="upper"?f:d;o("z",c,m,l,m),o("x",c,f,c,d),o("x",l,f,l,d),o("z",c,v,_-.72,v),o("z",_+.72,v,l,v),n.push(Object.freeze({id:(u.kind==="bathroom"?"bano-":"aula-")+u.id,label:u.label,x:_,z:v,side:"z",roomSide:p,kind:u.kind}))}const a=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],h=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(e),walls:Object.freeze(t),doors:Object.freeze(n),stairs:Object.freeze(a.map(Object.freeze)),elevators:Object.freeze(h.map(Object.freeze))}}const zr=T2(),id=zr.rooms,w2=zr.bathrooms,A2=zr.walls,R2=zr.doors,C2=zr.stairs,Mu=zr.elevators;Mu[0];function P2(){const i=[],e=[],t=[],n=[],s=new Set;function r(d,p,_,v,m){const S=[d,p,_,v,m].join(":");s.has(S)||(s.add(S),n.push({axis:d,x0:p,z0:_,x1:v,z1:m}))}const o=Object.freeze({w:1.9,A:{x0:-10.2,x1:-8.3,zStart:-2.45},B:{z0:-6.4,z1:-4.5,xEnd:-13.3},C:{x0:-13.3,x1:-11.4},D:{z0:-10.2,z1:-8.3,xEnd:-19.8},back:-15.3,divider:-15.4,left:-21.2,right:-8}),a=o.D.z0,h=[{id:"S110",label:"Laboratorio 110",sign:"LAB. 110",x0:o.divider,x1:o.right,doorX:(o.C.x0+o.C.x1)/2,aforo:25},{id:"S210",label:"Salón 210",sign:"SALÓN 210",x0:o.left,x1:o.divider,doorX:-18,aforo:20}];for(const d of h)i.push({id:d.id,label:d.label,x0:d.x0,x1:d.x1,z0:o.back,z1:a,pcs:4,side:"upper",kind:"classroom",aforo:d.aforo}),r("z",d.x0,o.back,d.x1,o.back),r("x",d.x0,o.back,d.x0,a),r("x",d.x1,o.back,d.x1,a),r("z",d.x0,a,d.doorX-.72,a),r("z",d.doorX+.72,a,d.x1,a),t.push({id:"p1-"+d.id,label:d.label,sign:d.sign,aforo:d.aforo,x:d.doorX,z:a,side:"z",roomSide:"upper",kind:"classroom"});e.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),e.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const u=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],c=Mu.map(d=>({...d}));return{rooms:i,bathrooms:e,doors:t,walls:n,stairs:u,elevators:c,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4},zigzag:o}}const os=P2(),D2=(i=1)=>i===0?os.rooms:id;function Fx(i=1,e=1,t=1){const n=[];for(const s of D2(t).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,o=(s.z0+s.z1)/2;for(const a of[-1.35,1.05])for(const h of t===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+h)*i,z:(o+a)*e,room:s.id})}return n}const xt=os.atrium,mi=10.2;function Vi(i,e,t,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const o=new Vn(r);return o.colorSpace=xn,o.anisotropy=8,s&&(o.wrapS=o.wrapT=Qn,o.repeat.set(...s)),n?new Hn({map:o,toneMapped:!1,side:un}):new Mn({map:o,roughness:.8,side:un})}function Su(i,e,t,n,s,r){let o=7;const a=()=>(o=o*16807%2147483647)/2147483647;for(let h=0;h<n;h++)i.fillStyle=s[h%s.length],i.fillRect(a()*e,a()*t,r*(.5+a()),r*(.5+a()))}function ss(i,e){return Vi(256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),Su(t,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:e})}function ml(i,e,t){return Vi(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),Su(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let o=0;o<70;o++)n.fillStyle="#8b857b1a",n.fillRect(o*67%s,o*37%r,2,22+o%5*7);n.strokeStyle=e,n.lineWidth=2;for(let o=0;o<=2;o++)n.beginPath(),n.moveTo(o*128,0),n.lineTo(o*128,r),n.moveTo(0,o*128),n.lineTo(s,o*128),n.stroke()},{lit:!1,repeat:t})}function sd(i,e,t,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r,a=e+n*Math.cos(o),h=t+n*Math.sin(o);r?i.lineTo(a,h):i.moveTo(a,h)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(e+n*.45,t-n*.34),i.lineTo(e-n*.3,t-n*.34),i.lineTo(e-n*.42,t-n*.05),i.lineTo(e+n*.42,t+n*.05),i.lineTo(e+n*.3,t+n*.34),i.lineTo(e-n*.45,t+n*.34),i.stroke()}function Fs(i,e,t,n,s,r){e.forEach((o,a)=>i.fillText(o,t,n+a*s,r))}function Lh(i,e,t){const s=Math.round(512*t/e);return Vi(512,s,r=>{const o=i==="idiomas",a=s*.58;r.fillStyle=o?"#5aa9d6":"#17306f",r.fillRect(0,0,512,a),r.fillStyle="#f4f5f6",r.fillRect(0,a,512,s-a),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const h=s*.19;if(o){r.strokeRect(150,h-135,105,75),r.strokeRect(255,h-155,105,75);for(const u of[170,342])r.beginPath(),r.arc(u,h,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(u-55,h+135),r.lineTo(u-45,h+70),r.lineTo(u+45,h+70),r.lineTo(u+55,h+135),r.stroke()}else r.strokeRect(165,h-70,182,128),r.beginPath(),r.moveTo(165,h+20),r.lineTo(347,h+20),r.moveTo(256,h+58),r.lineTo(256,h+105),r.moveTo(205,h+108),r.lineTo(307,h+108),r.stroke();r.textAlign="center",r.textBaseline="middle",o?(r.font="900 76px Arial",r.fillStyle="#fff",Fs(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",Fs(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",Fs(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",Fs(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${o?60:52}px Arial`,Fs(r,o?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,o?s*.675:s*.637,s*(o?.03:.027),420),sd(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(o?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(o?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function An(i,e,t,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:o=800}={}){const h=Math.max(64,Math.round(768*e/i));return Vi(768,h,u=>{u.fillStyle=n,u.fillRect(0,0,768,h),u.fillStyle=s,u.textAlign="center",u.textBaseline="middle";const c=h/t.length;u.font=`${o} ${Math.round(c*r)}px Arial`,t.forEach((l,f)=>u.fillText(l,768/2,c*(f+.53),744))})}function vs(){return Vi(512,320,(i,e,t)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,e,t),i.fillStyle="#1b4a8c",i.fillRect(0,0,e,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let o=0;o<6;o++)i.fillRect(s+7,r+52+o*9,50+o*13%18,3)}})}function gl(i,e,t){return Vi(256,Math.round(256*e/i),(n,s,r)=>{n.fillStyle=t?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),sd(n,52,r*.55,30,t?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=t?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function zh(i,e){return Vi(256,Math.round(256*e/i),(t,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,o)=>{t.fillStyle=r,t.fillRect(0,o*s/6,n,s/6+1)}),t.fillStyle="#fff",t.fillRect(55,12,146,40),t.fillStyle="#10295c",t.textAlign="center",t.textBaseline="middle",t.font="800 24px Arial",t.fillText("SENATI",n/2,33),t.fillStyle="#fff",t.font="900 43px Arial",Fs(t,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),t.fillStyle="#ffd23f",t.font="900 31px Arial",Fs(t,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),t.fillStyle="#fff",t.fillRect(n/2-34,s*.79,68,68),t.fillStyle="#111";for(let r=0;r<30;r++)t.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function I2({parent:i,levelHeight:e,levels:t,X:n,Z:s,floorWallBoxes:r,put:o,mat:a}){const h=new Ot;h.name="Hall central SENATI · primer piso según fotos",i.add(h);const u=e*t;r[0];const c=(g,x,C,D,U,I,W)=>o(h,n(x-g),D-C,s(I-U),n((g+x)/2),(C+D)/2,s((U+I)/2),W,!1),l=(g,x,C,D,U)=>r[g].push({x0:n(x),x1:n(C),z0:s(D),z1:s(U)}),f=(g,x,C,D,U,I,W)=>{c(g,x,C,D,U,I,W),l(0,g,x,U,I)},d={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function p(g,x,C,D,U,I,W,ee){const k=g[1]==="x"?s(1):n(1),ve=new We(new In(U*k,I),W);return ve.position.set(n(x),C,s(D)),ve.rotation.y=d[g],ee&&(ve.name=ee),h.add(ve),ve}const _=new Hn({color:16645360,toneMapped:!1}),v=a("#e9eae6",.88),m=a("#ece9df",.9),S=a("#1750a4",.62),b=a("#132e63",.7),y=a("#a5262a",.55,.2),N=a("#8f989e",.42,.5),L=a("#202429",.55,.25),q=a("#dfe3e4",.4,.3),z=a("#8c3a28",.65),T=a("#4a4f55",.8),w=new Mn({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),j=new Mn({color:13622493,roughness:.7,emissive:3161150}),ie=new Mn({color:15986650,roughness:.9,emissive:6972752}),re=ss("#7d6c5c",[3,7]),he=ss("#8b7a69",[8,1]),ce=ss("#7f8b8d",[1,8]),xe=ss("#aa9a83",[5,2]),Be=ss("#8e8a82",[1,2]),de=ml("#bcb9b1","#8f8c84",[28,18]);function Ce(g,x,C,D,U,I){const W=new We(new In(n(x-g),s(D-C)),U);W.rotation.x=-Math.PI/2,W.position.set(n((g+x)/2),I,s((C+D)/2)),h.add(W)}Ce(-21.43,23.8,-15,13.5,de,.081),Ce(-7.4,xt.x1,5.35,mi,ml("#ae9a80","#877560",[18,5]),.084);const Ue=e-.09,$e=(g,x,C,D,U=m)=>f(g,x,0,Ue,C,D,U),Le=os.zigzag;$e(-21.43,Le.A.x0,-2.57,-2.45,xe),$e(Le.A.x1,-7.65,-2.57,-2.45,xe),$e(-21.43,-16.06,.95,1.07,S),$e(-12.74,-7.65,.95,1.07,m),c(-12.74,-7.65,0,1.05,.935,.95,S);const He=.12,ct=(g,x,C,D,U=m)=>$e(g,x,C,D,U);ct(Le.A.x0-He,Le.A.x0,Le.B.z1,-2.45),ct(Le.A.x1,Le.A.x1+He,Le.B.z0-He,-2.45),ct(Le.C.x0-He,Le.A.x0,Le.B.z1,Le.B.z1+He),ct(Le.C.x1,Le.A.x1,Le.B.z0-He,Le.B.z0),ct(Le.C.x0-He,Le.C.x0,Le.D.z1,Le.B.z1),ct(Le.C.x1,Le.C.x1+He,Le.D.z0,Le.B.z0),ct(Le.D.xEnd-He,Le.C.x0,Le.D.z1,Le.D.z1+He),ct(Le.D.xEnd-He,Le.D.xEnd,Le.D.z0,Le.D.z1+He);for(const g of os.doors){const x=g.id==="p1-S110";p("+z",g.x,2.76,g.z+.075,1.15,.42,An(1.15,.42,[g.sign||g.label.toUpperCase()]),"Rótulo "+g.label),p("+z",g.x-.95,1.9,g.z+.07,.34,.3,An(.34,.3,["AFORO",String(g.aforo)],{bg:"#142a78",size:.32}),"Aforo "+g.label),x&&p("+z",g.x-.95,1.55,g.z+.07,.34,.18,An(.34,.18,["ETI Lab. 110"],{bg:"#4a6fa8",size:.4}),"Placa ETI Laboratorio 110")}{const g=os.doors[0].x,x=os.doors[0].z;c(g-.76,g+.76,2.38,2.5,x-.07,x+.07,q);for(const C of[g-.76,g,g+.76])c(C-.035,C+.035,0,2.5,x-.07,x+.07,q)}{const x=Le.D.z1;c(-16.2-.5,-16.2+.5,0,2.2,x-.035,x,a("#8d9195",.55,.2)),p("-z",-16.2+.2,1.55,x-.04,.3,.42,An(.3,.42,["PROHIBIDO","EL INGRESO"],{bg:"#fff",fg:"#b01820",size:.3}),"Cartel prohibido"),p("-z",-16.2-.2,1.2,x-.04,.34,.28,An(.34,.28,["AFORO","4"],{bg:"#142a78",size:.32}),"Aforo cuarto técnico")}{const g=Le.D.xEnd,x=(Le.D.z0+Le.D.z1)/2;c(g+.005,g+.05,0,2.15,x-.45,x+.45,q),c(g+.045,g+.06,.1,2.08,x-.38,x+.38,j)}p("-x",Le.A.x1-.01,1.9,-3.6,.5,.7,An(.5,.7,["+","CAMILLA"],{bg:"#17824a",size:.3}),"Señal de camilla"),p("+z",-15,2.76,Le.D.z0+.075,.95,.28,An(.95,.28,["► SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA"),p("+z",Le.A.x1-.9,1.72,Le.B.z0+.01,1.1,.8,vs(),"Panel de avisos (zigzag)"),c(Le.A.x0+.1,Le.A.x0+.19,3,3.09,Le.B.z1,-2.45,y),c(Le.C.x0,Le.A.x0,3,3.09,Le.B.z1-.19,Le.B.z1-.1,y),c(Le.C.x0+.1,Le.C.x0+.19,3,3.09,Le.D.z1,Le.B.z1,y),c(Le.D.xEnd,Le.C.x0,3,3.09,Le.D.z1-.19,Le.D.z1-.1,y);for(const[g,x]of[[.95,4.4],[5.6,9.8],[11,13.5]])$e(-16.06,-15.94,g,x);for(const[g,x]of[[1.07,6.4],[7.8,13.5]])$e(-12.86,-12.74,g,x);$e(-16.06,-12.74,13.5,13.62),p("-z",-14.4,1.75,13.485,1.5,1,vs());for(const g of[4.4,9.8,6.4]){const x=g===6.4?-12.8:-16,C=g===6.4?1.4:1.2;c(x-.09,x+.09,2.5,Ue,g,g+C,m);for(const D of[g,g+C])c(x-.1,x+.1,0,2.5,D-.045,D+.045,S)}p("-x",-12.875,2.85,7.1,1.35,.5,An(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),c(-12.97,-12.89,.02,2.42,7.84,9.1,a("#b9c4c9",.5,.3)),$e(-12.86,-7.65,7.8,7.92),$e(-7.65,-7.4,4.6,7.92,re);for(const g of os.stairs)for(const x of[g.xMin-.08,g.xMax+.08])f(x-.05,x+.05,0,1.1,g.zTop,g.zBottom,a("#d5d9da",.8));const Ie=a("#f6f7f4",.3),le=ml("#bcd3d6","#8fadb3",[4,4]);for(const g of os.bathrooms){const x=g.id==="WC1",C=(g.z0+g.z1)/2;Ce(g.x0,g.x1,g.z0,g.z1,le,.086),$e(g.x0-.12,g.x0,g.z0,g.z1),$e(g.x0,-16.06,g.z0-.06,g.z0+.06),$e(g.x0,-16.06,g.z1-.06,g.z1+.06);for(const U of[g.z0+.65,g.z1-.65])f(g.x0+.2,g.x0+.85,.1,.52,U-.24,U+.24,Ie),c(g.x0+.05,g.x0+.24,.4,.95,U-.26,U+.26,Ie);f(g.x0,g.x0+1.6,0,2,C-.05,C+.05,a("#cdd7da",.7));for(const U of[-18.2,-17.1])f(U-.3,U+.3,.78,.92,g.z0+.06,g.z0+.5,Ie),p("+z",U,1.65,g.z0+.075,.62,.7,a("#9fc0cc",.12,.7));const D=x?5:10.4;p("+x",-15.925,2.76,D,1.3,.42,An(1.3,.42,[x?"♂  HOMBRES":"♀  MUJERES"],{bg:x?"#1251a8":"#9b2c63"}),"SS. HH. "+(x?"Hombres":"Mujeres")),p("+x",-15.925,1.6,D-.92,.34,.5,An(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[g,x,C]of[[-9.25,-1.7,"◄ LAB. 110 · SALÓN 210"],[-14.4,.2,"ESCALERAS · SS. HH. ►"]])p("-x",g,2.98,x,1.75,.34,An(1.75,.34,[C]),C);c(-20.55,-20.3,2.78,Ue,-2.45,.95,S),p("-x",-20.57,3.22,-.75,2.6,.72,An(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),f(-19.4,-18.55,0,1.02,-2.45,-2.08,S),c(-19.42,-18.53,.5,.56,-2.1,-2.05,b);for(const g of[-17.5,-11.4])c(g-.52,g+.52,.02,2.42,-2.45,-2.4,q),c(g-.45,g+.45,.1,2.34,-2.4,-2.385,a("#b7c3c5",.6)),c(g+.26,g+.34,1.1,1.16,-2.385,-2.34,N);c(-16.72,-16.52,.55,1.18,-2.45,-2.28,y),f(-17.05,-16.55,0,Ue,.62,.95,xe),p("-z",-18.15,1.72,.935,1.35,1.15,vs()),p("-z",-20,1.65,.935,.72,1,An(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),p("-z",-10.1,1.72,.92,1.7,1.1,vs());for(const g of[-2.2,.65]){c(-21.2,-7.6,3.36,3.45,g,g+.09,y);for(let x=-20;x<-8;x+=2.4)c(x,x+.07,3.36,Ue,g-.02,g+.11,y)}c(-21,-7.7,3.5,3.56,.2,.32,N);for(const g of[-19,-16.9,-14.4,-11.8,-9.4])c(g-.12,g+.12,3.59,3.63,-1.35,-.15,_);for(const g of[3,10])c(-15,-13.8,3.59,3.63,g-.1,g+.1,_);for(const[g,x]of[[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])c(g-.3,g+.3,3.59,3.63,x-.1,x+.1,_);const ue=xt.x0-.25;c(ue,xt.x0,0,u-.05,xt.z0,-2.45,re),c(ue,xt.x0,0,u-.05,.95,xt.z1,re),c(ue,xt.x0,3.12,u-.05,-2.45,.95,re),l(0,ue,xt.x0,xt.z0,-2.45),l(0,ue,xt.x0,.95,xt.z1),f(ue,xt.x0,0,Ue,xt.z1,4.6,re),f(ue,xt.x0,0,Ue,7.92,mi,re),f(ue,xt.x0,0,Ue,-mi,xt.z0,re),f(xt.x0,-6.55,0,u-.7,1.35,3.85,ce);for(const g of[6.4,19.4])p("+x",-6.53,g,2.6,.62,.46,An(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");p("+x",xt.x0+.02,3.36,-.75,1.25,.36,An(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const ze=(g,x,C,D,U,I)=>{f(g-.06,g,.12,D+.12,x-C/2,x+C/2,L),p("+x",g+.006,D/2+.12,x,C,D,U,I),l(0,g-.25,g+.06,x-C/2,x+C/2),c(g-.28,g+.14,.08,.13,x-C/2,x+C/2,N)};ze(-6.15,4.35,.86,2.15,gl(.86,2.15,!1),"Roll-up ETI SENATI"),ze(-6.15,3.18,.9,2.2,zh(.9,2.2),"Roll-up Dale play 1"),ze(-6.15,2.16,.9,2.2,zh(.9,2.2),"Roll-up Dale play 2"),p("+x",xt.x0+.02,1.72,5.75,1.3,1.05,vs()),c(xt.x0,xt.x0+.015,1.1,2.35,1.02,1.34,_),p("+x",xt.x0+.02,2.65,1.16,.3,.34,An(.3,.34,["S"],{bg:"#17824a",size:.75}));const _e=xt.x1,Pe=xt.x1+.28,dt=-.45,Nt=.85;c(_e,Pe,0,u-.05,xt.z0,dt,re),c(_e,Pe,0,u-.05,Nt,xt.z1,re),c(_e,Pe,2.55,u-.05,dt,Nt,re),l(0,_e,Pe,xt.z0,dt),l(0,_e,Pe,Nt,xt.z1);for(const g of[dt,Nt])c(_e-.035,_e+.1,0,2.55,g-.05,g+.05,q);for(const g of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])c(_e-.07,_e,g-.62,g+.62,-.31,.71,q),c(_e-.085,_e-.07,g-.52,g+.52,-.21,.61,ie),c(_e-.095,_e-.085,g-.52,g-.46,-.21,.61,N),c(_e-.1,_e-.09,g+.2,g+.46,.2,.52,_),c(_e-.05,_e,g+.9,g+1.04,-.36,.76,q);p("-x",_e-.09,11.25,-2.4,2.65,13.6,Lh("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),p("-x",_e-.09,10.85,2.8,2.65,13.4,Lh("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),c(_e-.26,_e-.12,3.25,3.38,-mi+.2,mi-.2,y);for(let g=-9;g<10;g+=1.65)c(_e-.2,_e,3.2,3.43,g,g+.08,y);const Z=An(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});f(_e-.68,_e-.02,0,2.05,-3.55,-2.55,a("#b8161d",.5)),p("-x",_e-.69,1.08,-3.05,.88,1.82,Z,"Máquina Coca-Cola"),f(_e-.68,_e-.02,0,2.05,-2.45,-1.4,L),p("-x",_e-.69,1.12,-1.93,.92,1.7,An(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),p("-x",_e-.015,1.7,-4.05,.85,1.05,vs()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((g,x)=>{const C=1.14+x*.37;f(_e-.52,_e-.14,.08,.88,C,C+.31,a(g,.65)),c(_e-.54,_e-.13,.88,.95,C-.01,C+.32,T),p("-x",_e-.528,.52,C+.155,.19,.2,An(.19,.2,["♻"],{bg:g,fg:x?"#fff":"#26603c",size:.9}))}),p("-x",_e-.02,1.2,1.87,1.55,.24,An(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),f(_e-.55,_e-.1,0,1.45,2.68,3.14,a("#16806d",.6)),p("-x",_e-.56,1.16,2.91,.4,.45,An(.4,.45,["♻"],{bg:"#5aa646",size:.8})),f(_e-.35,_e-.24,.08,2.05,3.22,3.86,L),p("-x",_e-.36,1.06,3.54,.64,1.96,gl(.64,1.96,!0),"Roll-up negro ETI"),p("-x",_e-.02,1.68,4.22,.68,1.55,vs());function Ne(g){const x=g*mi,C=g>0?"-z":"+z";f(xt.x0,xt.x1,0,Ue,Math.min(x,x+g*.14),Math.max(x,x+g*.14),m);const D=x-g*.025,U=(I,W,ee,k,ve,Me=.05)=>c(I,W,ee,k,Math.min(D,D-g*Me),Math.max(D,D-g*Me),ve);for(let I=xt.x0+.15,W=0;I<xt.x1-1.5;I+=1.55,W++)W%5===3?U(I+.12,I+1.43,0,2.38,ie,.02):(U(I+.06,I+1.49,.08,.98,a("#dfe3dd",.85),.02),U(I+.06,I+1.49,1.05,2.34,w,.025),U(I+.75,I+.79,1.02,2.36,q,.05)),U(I-.045,I+.045,0,2.45,S,.07),U(I,I+1.55,1,1.06,q,.055);U(xt.x0,xt.x1,2.42,2.72,S,.11),U(xt.x0,xt.x1,2.72,Ue,v,.03);for(const I of[-5.2,1.1,7.4])p(C,I,1.72,x-g*.12,1.05,.72,vs());for(const I of[-2.6,4.9]){const W=g*(mi-.58);for(let ee=0;ee<4;ee++){const k=I+ee*.55;c(k,k+.49,.43,.5,W-.24,W+.24,L),c(k,k+.49,.54,.98,W+g*.22-.035,W+g*.22+.035,L)}for(const ee of[I+.1,I+2.06])c(ee,ee+.07,.08,.43,W-.2,W+.2,N);c(I,I+2.14,.34,.4,W-.04,W+.04,N),l(0,I,I+2.14,W-.28,W+.28)}for(const I of[-3.5,8.1]){const W=g*(mi-.4);f(I-.17,I+.17,0,.9,W-.17,W+.17,a("#5d3f2c",.7)),c(I-.15,I+.15,.92,1.34,W-.15,W+.15,new Mn({color:7127272,transparent:!0,opacity:.7}))}for(const I of[-6.9,2.9])c(I,I+.2,.85,1.45,Math.min(D,D-g*.2),Math.max(D,D-g*.2),y);p(C,0,2.92,x-g*.16,.95,.28,An(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}Ne(1),Ne(-1);for(const[g,x]of[[xt.z1,mi],[-mi,xt.z0]])f(_e,Pe,0,Ue,g,x,re);f(-5.6,8.2,0,.43,4.82,5.34,b),c(-5.62,8.22,.43,.5,4.76,5.4,a("#1c2d52",.65)),c(-5.6,8.2,.1,.19,4.74,4.82,S);for(const[g,x]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])f(g-.06,g+.06,0,1.02,x-.06,x+.06,L);c(-5.9,-4.6,.91,.96,6.485,6.515,L),c(-4.615,-4.585,.91,.96,6.5,7.7,L),f(-6.75,-6.45,.1,1.7,6.3,6.9,N);for(let g=0;g<4;g++)c(-6.45,-6.43,.35+g*.34,.62+g*.34,6.35,6.85,S);const Ee=xt.x0,we=xt.x1,De=(Ee+we)/2,Fe=(g,x,C,D,U=0,I=.12,W=Ee,ee=we)=>{const k=g*xt.z1,ve=k-g*U,Me=k+g*I;c(W,ee,x,C,Math.min(ve,Me),Math.max(ve,Me),D)},Ve=[Ee+.2,De,we-.2];function Ke(g,x,C,D,U,I){Fe(g,x,C,I,.02,.03);const W=(we-Ee)/D;for(let ee=0;ee<=D;ee++){const k=Math.min(we-.08,Ee+ee*W);Fe(g,x,C,U,.09,0,k,k+.08)}for(const ee of[x,C-.07])Fe(g,ee,ee+.07,U,.1,0)}function Ct(g,x){Fe(g,x+.98,x+1.05,N,.07,0),Fe(g,x+.55,x+.59,N,.06,-.01);for(let C=Ee+.1;C<we;C+=1.15)Fe(g,x,x+1,N,.06,-.01,C,C+.045)}Fe(1,3.12,3.92,v,.1),Fe(1,2.94,3.05,y,.3,-.18);for(let g=Ee+.9;g<we;g+=2.5){Fe(1,2.98,3.2,y,.3,0,g,g+.07);const x=new We(new vi(.15,12,8),_);x.position.set(n(g+.7),3.5,s(xt.z1-.2)),h.add(x)}Ke(1,3.95,4.28,14,q,j),Fe(1,4.3,5.12,S,.34),Ct(1,5.12),Fe(1,6.5,6.57,y,.05,0);for(let g=Ee+1.2;g<we;g+=2.8){const x=new We(new vi(.14,10,8),a("#f3f4f2",.4));x.position.set(n(g),6.75,s(xt.z1-.1)),h.add(x)}Fe(1,6.9,7.62,S,.16),Fe(1,7.62,8.02,v,.12),Ke(1,8.05,9.25,12,q,j),Fe(1,9.3,10.05,he,.2),Fe(1,10.7,11.55,he,.28),Ke(1,12.15,13.55,16,z,w);for(let g=Ee+.8;g<we;g+=2.35)Fe(1,12.55,13.15,v,.04,-.01,g,g+.48);Fe(1,13.6,14.4,he,.22),Fe(1,14.9,15.75,he,.34),Ct(1,15.75),Fe(1,18.55,19.5,he,.26),Ct(1,19.5),Fe(1,22,22.65,he,.2);for(let g=Ee+2;g<we;g+=3.6)Fe(1,18.3,18.38,_,0,.2,g,g+1.3);Fe(-1,3.15,3.98,v,.14);for(const g of[De-2.5,De+2.5])Fe(-1,3.4,3.68,_,.2,-.13,g,g+.34);Fe(-1,3.98,4.62,S,.3),Fe(-1,4.62,6.82,v,.2),Fe(-1,6.82,6.96,T,.34);for(let g=0;g<6;g++){const x=(we-Ee)/6,C=Ee+g*x+.26,D=C+x-.52;Fe(-1,5.1,6.28,j,.225,-.2,C,D);for(const U of[C,(C+D)/2,D])Fe(-1,5.06,6.32,q,.25,-.2,U-.035,U+.035)}for(const g of[8.2,12,15.8,19.55])Fe(-1,g-.85,g+.12,he,.22),Fe(-1,g+.75,g+.98,he,.12),g===12||g===19.55?Ct(-1,g+.12):Ke(-1,g+1.55,g+2.55,12,q,j);Fe(-1,22.1,22.7,he,.2);for(const g of[-1,1])for(const x of Ve)Fe(g,7.95,u-.1,he,.42,-.02,x-.19,x+.19);for(const g of Ve)Fe(1,5.12,7.95,S,.14,0,g-.17,g+.17);c(Ee,-3.1,2.62,3.14,xt.z0-1.7,xt.z0+.75,S),c(Ee,-3.12,3.14,4.92,xt.z0+.68,xt.z0+.72,w),c(-3.14,-3.12,3.14,4.92,xt.z0-.2,xt.z0+.72,w);for(let g=Ee+.1;g<=-3.1;g+=.7)c(g,g+.05,3.14,4.92,xt.z0+.7,xt.z0+.76,q);for(const g of[3.14,4.1,4.9])c(Ee,-3.09,g,g+.06,xt.z0+.7,xt.z0+.76,q);c(Ee,-3.05,4.96,5.08,xt.z0-.2,xt.z0+.82,v);for(const g of[-.9,6.1])f(g-.16,g+.16,0,Ue,xt.z0-.2,xt.z0+.14,S),g>0&&f(g-.58,g-.16,0,Ue,xt.z0-.2,xt.z0+.14,Be);for(const g of[-1,1]){for(let x=Ee+1.4;x<we;x+=2.3)c(x,x+.16,3.42,Ue,Math.min(g*4.75,g*mi),Math.max(g*4.75,g*mi),Be);for(const x of[6.4,8.3])c(Ee,we,3.5,Ue,g*x-.08,g*x+.08,Be);for(let x=Ee+2.2;x<we-1;x+=4.6)for(const C of[5.7,9.1])c(x,x+1.35,3.37,3.42,g*C-.07,g*C+.07,_)}const Dt=new Hn({color:15332340,side:un,toneMapped:!1});c(Ee,we,u-.12,u-.09,-2.15,2.15,Dt);for(let g=Ee;g<=we;g+=2.325)c(g-.045,g+.045,u-.2,u-.12,-2.15,2.15,S);for(const g of[-2.15,0,2.15])c(Ee,we,u-.2,u-.12,g-.05,g+.05,N);for(const g of[-1,1]){c(Ee,we,u-.35,u-.08,Math.min(g*2.2,g*4.6),Math.max(g*2.2,g*4.6),he);for(let x=Ee+1;x<we;x+=2.1)c(x,x+.18,u-.58,u-.35,Math.min(g*2.2,g*4.6),Math.max(g*2.2,g*4.6),he)}for(let g=1;g<t;g++){for(const x of[xt.z0,xt.z1])l(g,ue,Pe,x-.14,x+.14);l(g,ue,xt.x0,xt.z0,xt.z1),l(g,xt.x1,Pe,xt.z0,xt.z1)}h.userData.visualRevision="ATRIO-R3";const V=ss("#796253",[4,8]),A=ss("#6b5d50",[8,2]),fe=ss("#8d999a",[2,9]);V.roughness=.91,A.roughness=.88,fe.roughness=.86;for(const g of[V,A,fe])g.bumpMap=g.map,g.bumpScale=.025,g.userData.senatiAuthored=!0;const G=a("#0B3B8C",.46),me=a("#d5d1c9",.75),se=ss("#79746c",[6,2]);se.bumpMap=se.map,se.bumpScale=.018;const ke=new Kn({color:"#b8c7c8",roughness:.16,metalness:.04,transparent:!0,opacity:.55,depthWrite:!1,side:un,clearcoat:.45,ior:1.5,envMapIntensity:1.15}),ye=Vi(512,512,(g,x,C)=>{g.fillStyle="#b9b2a6",g.fillRect(0,0,x,C);let D=923;const U=()=>(D=Math.imul(D,1664525)+1013904223>>>0)/4294967296;for(let I=0;I<220;I++){const W=U()*x,ee=U()*C;g.strokeStyle=I%3?"#827b7045":"#f5efe366",g.lineWidth=.7+U()*2,g.beginPath(),g.moveTo(W,ee),g.lineTo(W+U()*10-5,ee+40+U()*120),g.stroke()}Su(g,x,C,3500,["#b1a99d35","#eae5da32","#71695b18"],2),g.strokeStyle="#827a70",g.lineWidth=2.2,g.strokeRect(0,0,x,C),g.beginPath(),g.moveTo(x/2,0),g.lineTo(x/2,C),g.stroke(),g.strokeStyle="#e0d9cb",g.lineWidth=1,g.strokeRect(2,2,x-4,C-4)},{lit:!1,repeat:[(xt.x1-xt.x0)/1.2,(xt.z1-xt.z0)/1.2]});ye.roughness=.42,ye.metalness=.02,ye.envMapIntensity=.95,ye.bumpMap=ye.map,ye.bumpScale=.012,ye.userData.senatiAuthored=!0;const E=new We(new In(n(xt.x1-xt.x0),s(xt.z1-xt.z0)),ye);E.name="Atrio · porcelanato pulido de referencia",E.rotation.x=-Math.PI/2,E.position.set(n((xt.x0+xt.x1)/2),.093,0),E.receiveShadow=!0,h.add(E);for(const g of h.children){if(!g.isMesh||g===E)continue;const x=g.position;g.geometry.parameters;const C=x.x/n(1),D=x.z/s(1);C<xt.x0-.4||C>xt.x1+.4||Math.abs(D)>mi+.25||(g.material===re&&x.y>3.15?g.material=V:g.material===he&&x.y>7.5?g.material=A:g.material===ce&&x.y>3?g.material=fe:g.material===S&&x.y>3.8?g.material=G:g.material===v&&x.y>3.8?g.material=me:g.material===w&&x.y>3.1?g.material=ke:g.material===Be&&x.y>3.35&&x.y<e&&(g.material=se),[V,A,fe,se,G,me].includes(g.material)&&(g.receiveShadow=!0,g.castShadow=g.material!==me))}for(const[g,x,C,D,U]of[[xt.x0+3,u-4,0,220,22],[xt.x1-3,u-4,0,190,22],[xt.x0+2.7,3.15,0,55,9],[xt.x1-2.7,3.15,0,55,9]]){const I=new Cr(16771795,D,U,2);I.position.set(n(g),x,s(C)),I.castShadow=!1,h.add(I)}const F=Vi(64,64,(g,x,C)=>{const D=g.createLinearGradient(0,0,0,C);D&&(D.addColorStop(0,"#30251f40"),D.addColorStop(1,"#30251f00"),g.fillStyle=D,g.fillRect(0,0,x,C))});F.transparent=!0,F.depthWrite=!1,F.side=un;for(const g of[-1,1]){const x=new We(new In(n(xt.x1-xt.x0),s(.8)),F);x.rotation.x=-Math.PI/2,x.rotation.z=g===1?0:Math.PI,x.position.set(n((xt.x0+xt.x1)/2),.096,s(g*(xt.z1-.4))),h.add(x)}for(const g of h.children)g.isMesh&&g.material===Dt&&(g.material=new Hn({color:16050648,side:un,toneMapped:!1}));const R=[];function B(g,x,C,D,U={}){return g.userData.hallAction={kind:x,title:C,body:D,...U},R.push(g),g}function Y(g){return Vi(512,1024,(x,C,D)=>{x.fillStyle=g?"#ae2026":"#15191d",x.fillRect(0,0,C,D),x.fillStyle="#edf2f5",x.fillRect(24,24,464,118),x.fillStyle=g?"#b21f26":"#1a2838",x.textAlign="center",x.font="900 52px Arial",x.fillText(g?"BEBIDAS":"SNACKS",256,100),x.fillStyle="#111c25",x.fillRect(32,158,350,620);const U=["#da3838","#3e92cf","#f2bb45","#6aae55","#e4e2d1","#a65aaa"];for(let I=0;I<4;I++){for(let W=0;W<3;W++){const ee=46+W*110,k=180+I*148;x.fillStyle=U[(I*3+W)%6],x.fillRect(ee,k,76,98),x.fillStyle="#ffffffbd",x.fillRect(ee+10,k+32,56,24),x.fillStyle="#111a22",x.font="bold 18px Arial",x.fillText(String(I*3+W+1),ee+38,k+88)}x.fillStyle="#89949a",x.fillRect(37,292+I*148,337,6)}x.fillStyle="#8496a22b",x.fillRect(32,158,350,620),x.fillStyle="#242c32",x.fillRect(395,198,91,230),x.fillStyle="#63d7a6",x.fillRect(407,215,67,48),x.fillStyle="#f0f3f4";for(let I=0;I<9;I++)x.fillRect(408+I%3*23,290+Math.floor(I/3)*24,16,16);x.fillStyle="#090e12",x.fillRect(88,831,335,115),x.fillStyle="#8a9499",x.fillRect(96,831,318,13),x.fillStyle="#eef2f3",x.font="bold 26px Arial",x.fillText("RECOGE AQUÍ",256,991)})}for(const g of h.children.slice())if(g.isMesh)if(g.name==="Máquina Coca-Cola"||g.name==="Máquina de snacks"){const x=g.name==="Máquina Coca-Cola",C=Y(x);g.material=new Mn({map:C.map,emissiveMap:C.map,emissive:16777215,emissiveIntensity:.65,roughness:.34,metalness:.1,side:un}),g.name=x?"Máquina Coca-Cola":"Máquina de snacks";const D=new We(x?new vn(.055,.055,.18,10):new Pi(.12,.16,.045),a(x?"#247bbc":"#e3ad34",.53));D.visible=!1,D.position.copy(g.position),D.position.x-=.12,D.position.y=.4,h.add(D);let U=0;B(g,"vending",x?"Comprar bebida":"Comprar snack","Elige un producto con créditos virtuales.",{machine:x?"drink":"snack",use:()=>{const I=++U;D.visible=!0;const W=performance.now();function ee(k){if(I!==U)return;const ve=Math.min(1,(k-W)/420);D.position.y=.68-.35*ve,D.rotation.z=ve*.85,ve<1?requestAnimationFrame(ee):setTimeout(()=>{I===U&&(D.visible=!1)},1200)}requestAnimationFrame(ee)}})}else g.name==="Roll-up ETI SENATI"?B(g,"brochure","Tomar folleto ETI","Recoge o devuelve un folleto de orientación académica."):(g.name==="Roll-up Dale play 1"||g.name==="Roll-up Dale play 2")&&B(g,"activity","Reto tecnológico","Completa una pregunta sobre redes o programación.",{activity:g.name.endsWith("1")?"network":"code"});const ne=Vi(256,512,(g,x,C)=>{g.clearRect(0,0,x,C),g.fillStyle="#285c39",g.fillRect(83,40,90,78),g.fillStyle="#548e49",g.fillRect(44,115,168,168),g.fillRect(18,131,42,167),g.fillRect(196,131,42,167),g.fillStyle="#273b3c",g.fillRect(73,280,46,165),g.fillRect(137,280,46,165),g.fillStyle="#b12329",g.fillRect(26,460,204,38)});ne.transparent=!0,ne.alphaTest=.4,ne.depthWrite=!0;for(const g of[.85,1.46]){const x=p("+x",-6.1,1.03,g,.58,2.06,ne,"Figura promocional del atrio");B(x,"activity","Reto de orientación","Pon a prueba lo que sabes del campus.",{activity:"orientation"})}const J=p("+x",-6.41,1.35,6.6,.31,.4,gl(.31,.4,!1),"Folleto ETI manipulable");return B(J,"brochure","Recoger folleto del exhibidor","Puedes recogerlo y devolverlo.",{use:g=>{J.visible=!g}}),h.userData.hallActions=R,h}function L2(i,e){const{sx:t,sz:n,root:s,M:r,surface:o,box:a,rail:h,stairs:u,ramp:c,tree:l,planter:f,bench:d,collisions:p}=e,_=de=>de/t,v=de=>de/n,m=i.frontX+3.6*t,S=i.baseX,b=i.z0-1*n,y=i.z1+1*n,N=(de,Ce,Ue,$e,Le,He=0,ct="brick")=>o(de,_((Ce+Ue)/2),v(($e+Le)/2),_(Ue-Ce),v(Le-$e),He,ct);N("Atrio posterior elevado V20",S,m,b,y);const L=3.4*n,q=3.6*n,z=3.6;u("Escalera posterior hacia estacionamiento",_(m+z/2),v(L),q,z,-1.15,0,Math.PI/2);const T=1.85,w=.38,j=m+T/2+.18,ie=j+T+w,re=Math.min(y-2.1,20*n),he=re-8,ce=(re+he)/2;c("Rampa posterior superior",_(j),v(ce),T,re-he,-.575,0,Math.PI),c("Rampa posterior inferior",_(ie),v(ce),T,re-he,-1.15,-.575,0),N("Descanso intermedio de rampas",j-T/2-.06,ie+T/2+.06,he-1.85,he,-.575),N("Descanso superior de rampa",m,j+T/2+.06,re,re+1.85),N("Descanso inferior hacia estacionamiento",ie-T/2-.08,ie+T/2+.08,re,re+1.85,-1.15);const xe=[[b,L-q/2-.12],[L+q/2+.12,re-.08],[re+1.93,y]];for(const[de,Ce]of xe)Ce-de<.25||(a(s,.24,.62,Ce-de,m-.12,.31,(de+Ce)/2,r.blue,!0),a(s,.28,.06,Ce-de,m-.12,.65,(de+Ce)/2,r.white),h(s,[m-.12,.68,de],[m-.12,.68,Ce]),a(s,.04,.045,Ce-de,m-.12,1.18,(de+Ce)/2,r.steel));function Be(de,Ce,Ue){const $e=i.frontX+.2,Le=m-1.2*t,He=Ce*i.leftBlockZ/9.5,ct=Ue*i.leftBlockZ/9.5,Ie=.12;N(de,$e+Ie,Le-Ie,He+Ie,ct-Ie,.025,"grass");for(const[le,ue,ze,_e]of[[$e,$e+Ie,He,ct],[Le-Ie,Le,He,ct],[$e+Ie,Le-Ie,He,He+Ie],[$e+Ie,Le-Ie,ct-Ie,ct]]){const Pe=a(s,ue-le,.1,_e-ze,(le+ue)/2,.05,(ze+_e)/2,r.white,!0);Pe.name="Bordillo blanco · "+de;const dt=a(s,ue-le,.025,_e-ze,(le+ue)/2,.0125,(ze+_e)/2,r.blue,!0);dt.name="Zócalo azul · "+de}}Be("Césped superior frente al bloque blanco",7.1,11.9),Be("Césped superior al costado del portal",-1.65,.75);for(const de of[b+2.05,y-2.05]){const Ce=m-1.25*t;f(_(Ce),v(de),1.45,2.4,0),de>0&&l(_(Ce),v(de),.02,!0,!1,3);const Ue=de>0?de-3.1:de+3.1;Math.abs(Ue-L)>q/2+1.8&&d(_(m-1.45),v(Ue),Math.PI/2)}return{edge:m,center:L,rHigh:re,rLow:he,uX:j,lX:ie}}const gr=(i,e,t)=>Math.max(e,Math.min(t,i));function z2({halfX:i=15,halfZ:e=7,goalHalf:t=1.65,duration:n=180}={}){const s={active:!1,team:0,score:[0,0],remaining:n,ball:{x:0,y:.13,z:0,vx:0,vy:0,vz:0},shots:0,passes:0,goals:0,finished:!1,cooldown:0,request:0};function r(){Object.assign(s.ball,{x:0,y:.13,z:0,vx:0,vy:0,vz:0}),s.cooldown=.75}function o(u=0){Object.assign(s,{active:!0,team:u===1?1:0,score:[0,0],remaining:n,shots:0,passes:0,goals:0,finished:!1,request:0}),r()}function a(u,c,l,f=.5,d=!1){const p=s.ball,_=Math.hypot(c,l);if(!s.active||s.finished||s.cooldown>0||!_||Math.hypot(u.x-p.x,u.z-p.z)>1.55||p.y>.65)return!1;const v=d?7:7+gr(f,0,1)*12;return p.vx=c/_*v,p.vz=l/_*v,p.vy=d?.35:1.5+f*1.1,s.cooldown=.28,u.human&&(d?s.passes++:s.shots++),!0}function h(u,c){if(!s.active||s.finished)return null;if(u=gr(u,0,.035),s.remaining=Math.max(0,s.remaining-u),s.cooldown=Math.max(0,s.cooldown-u),s.request=Math.max(0,s.request-u),!s.remaining)return s.finished=!0,"finish";const l=s.ball;if(c&&s.cooldown===0&&l.y<.35&&Math.hypot(l.vx,l.vz)<3.8&&Math.hypot(c.x-l.x,c.z-l.z)<.9){const d=gr(c.x+c.dx*.65,-i+.15,i-.15),p=gr(c.z+c.dz*.65,-e+.15,e-.15);l.vx+=(d-l.x)*u*35,l.vz+=(p-l.z)*u*35}l.vy-=9.81*u,l.y+=l.vy*u,l.y<.13&&(l.y=.13,l.vy=Math.abs(l.vy)>.7?-l.vy*.36:0),l.x+=l.vx*u,l.z+=l.vz*u;const f=Math.exp(-(l.y<.15?1.75:.22)*u);if(l.vx*=f,l.vz*=f,Math.abs(l.x)>=i&&Math.abs(l.z)<t&&l.y<1.65){const d=l.x>0?0:1;return s.score[d]++,d===s.team&&s.goals++,r(),"goal"}return Math.abs(l.x)>i&&(l.x=Math.sign(l.x)*i,l.vx*=-.62),Math.abs(l.z)>e&&(l.z=Math.sign(l.z)*e,l.vz*=-.62),null}return{state:s,start:o,kick:a,step:h,reset:r}}function U2(i,e,t,{halfX:n,halfZ:s,goalHalf:r,ground:o}){const a=z2({halfX:n,halfZ:s,goalHalf:r}),h=a.state,u=Ie=>new i.MeshStandardMaterial({color:Ie,roughness:.88}),c=u("#eeede5"),l=u("#242d34"),f=u("#b88f70"),d=[u("#2355a1"),u("#dddcd2")],p=new i.Mesh(new i.SphereGeometry(.13,16,12),c);p.name="Balón físico R22",p.castShadow=!0,e.add(p);const _=new i.InstancedMesh(new i.IcosahedronGeometry(.033,0),l,12),v=new i.Object3D;for(let Ie=0;Ie<12;Ie++){const le=1-2*(Ie+.5)/12,ue=Ie*2.399963,ze=Math.sqrt(1-le*le);v.position.set(Math.cos(ue)*ze*.12,le*.12,Math.sin(ue)*ze*.12),v.updateMatrix(),_.setMatrixAt(Ie,v.matrix)}_.instanceMatrix.needsUpdate=!0,p.add(_);const m=[],S=new i.BoxGeometry(1,1,1),b=new i.SphereGeometry(.15,10,8);function y(Ie,le,ue,ze,_e,Pe,dt,Nt,Z){const Ne=new i.Mesh(le,ue);Ne.position.set(ze,_e,Pe),Ne.scale.set(dt,Nt,Z),Ne.castShadow=!0,Ie.add(Ne)}for(let Ie=0;Ie<4;Ie++){const le=Ie<2?0:1,ue=new i.Group;ue.name="Futbolista NPC "+(Ie+1),ue.userData.photoReference="CAFETERIA-R13",e.add(ue),y(ue,S,d[le],0,1.05,0,.35,.53,.23),y(ue,b,f,0,1.48,0,1,1,1);const ze=[];for(const _e of[-1,1]){const Pe=new i.Group;Pe.position.set(_e*.1,.79,0),Pe.userData.photoReference="CAFETERIA-R13",ue.add(Pe),y(Pe,S,l,0,-.35,0,.16,.7,.16),ze.push(Pe),y(ue,S,f,_e*.24,1.02,0,.12,.42,.13)}m.push({g:ue,legs:ze,team:le,x:(le===0?-1:1)*n*.48,z:(Ie%2?1:-1)*s*.55})}let N,L=null,q=0,z=!1,T=0,w=null,j="",ie=!1,re,he,ce=!0;function xe(Ie){try{he??(he=new(window.AudioContext||window.webkitAudioContext)),he.resume().catch(()=>{});const le=he.createOscillator(),ue=he.createGain(),ze=he.currentTime;le.type=Ie==="kick"?"triangle":"sine",le.frequency.setValueAtTime(Ie==="kick"?120:Ie==="goal"?620:880,ze),le.frequency.exponentialRampToValueAtTime(Ie==="kick"?55:430,ze+.18),ue.gain.setValueAtTime(.04,ze),ue.gain.exponentialRampToValueAtTime(.001,ze+.2),le.connect(ue),ue.connect(he.destination),le.start(ze),le.stop(ze+.21)}catch{}}const Be=Ie=>({x:Ie.x-t.x,z:Ie.z-t.z,dx:-Math.sin(Ie.yaw||0),dz:-Math.cos(Ie.yaw||0),human:!0}),de=Ie=>!!Ie&&Math.abs(Ie.x-t.x)<n+.65&&Math.abs(Ie.z-t.z)<s+.65&&Ie.floor===0;function Ce(){if(!N)return;N.hidden=!h.active;const Ie=Math.ceil(h.remaining);N.textContent="FÚTBOL LOCAL · "+(h.team===0?"AZUL":"BLANCO")+"   "+h.score[0]+" – "+h.score[1]+"   "+Math.floor(Ie/60)+":"+String(Ie%60).padStart(2,"0")+(ce?`
`+(h.finished?"Partido terminado · E para salir":"Clic izq. disparar · clic der. cargar · Q pase · R pedir pase · Tab datos · E salir")+`
Tiros `+h.shots+" · Pases "+h.passes+" · Goles de equipo "+h.goals+(z?" · Potencia "+Math.round(Math.min(1,(performance.now()-T)/1e3)*100)+"%":"")+(j?`
`+j:""):"")}function Ue(Ie,le){a.start(Ie),L=null,q=0,j="Partido contra NPC",re=le,ie=!1,z=!1,N||(N=document.createElement("div"),N.setAttribute("role","status"),N.style.cssText="position:fixed;top:100px;left:50%;transform:translateX(-50%);max-width:80vw;white-space:pre-line;text-align:center;background:#10243bed;color:#fff;border:1px solid #426795;border-radius:10px;padding:9px 15px;font:600 12px/1.55 system-ui;pointer-events:none;z-index:9997",document.body.append(N)),xe("whistle"),Ce()}function $e(){h.active=!1,z=!1,w=null,L=null,Ce()}function Le(Ie,le=!0){if(!h.active||!w)return!1;const ue=Ie.toLowerCase();if(!["q","r","tab","e"].includes(ue))return!1;if(!le)return!0;if(ue==="e")return $e(),!0;if(ue==="tab")return ce=!ce,Ce(),!0;if(h.finished)return!0;const ze=Be(w);if(ue==="q"){const _e=m.filter(Pe=>Pe.team===h.team).sort((Pe,dt)=>Math.hypot(Pe.x-ze.x,Pe.z-ze.z)-Math.hypot(dt.x-ze.x,dt.z-ze.z))[0];a.kick(ze,_e.x-ze.x,_e.z-ze.z,.35,!0)&&xe("kick")}return ue==="r"&&(h.request=2,j="Pase solicitado"),!0}function He(Ie,le){if(!h.active||!w)return!1;if(Ie===2)return le?(z=!0,T=performance.now()):z=!1,!0;if(Ie===0&&le){const ue=Be(w),ze=z?Math.min(1,(performance.now()-T)/1e3):.48;return a.kick(ue,ue.dx,ue.dz,ze)&&(xe("kick"),j="Disparo"),z=!1,!0}return!1}function ct(Ie,le){if(h.active&&!de(le)&&$e(),!h.active){p.position.set(t.x,o+.13,t.z);for(const _e of m)_e.g.position.set(t.x+_e.x,o,t.z+_e.z);return}w=le;const ue=L===null?0:Math.min(.1,Math.max(0,(Ie-L)/1e3));L=Ie,q+=ue;const ze=Be(le);for(;q>=1/60;){q-=1/60;const _e=a.step(1/60,ze);_e==="goal"&&(j="¡Gol!",xe("goal")),_e==="finish"&&(j="Partido finalizado",xe("whistle"),ie||(ie=!0,re==null||re(h.score[h.team]>h.score[1-h.team]?3:1)));for(const Pe of m){if(h.finished)continue;const dt=h.ball,Nt=Math.hypot(Pe.x-dt.x,Pe.z-dt.z);let Z=dt.x+(Pe.team===0?-.4:.4),Ne=dt.z+(Pe.z>0?.4:-.4);Nt>n*.7&&(Z=dt.x*.4+(Pe.team===0?-n*.3:n*.3),Ne=Pe.z>0?s*.45:-s*.45);const Ee=Z-Pe.x,we=Ne-Pe.z,De=Math.hypot(Ee,we)||1,Fe=Pe.team===h.team?1.85:2,Ve=Math.hypot(Pe.x-ze.x,Pe.z-ze.z);Ve>.6&&(Pe.x=gr(Pe.x+Ee/De*Fe/60,-n+.4,n-.4),Pe.z=gr(Pe.z+we/De*Fe/60,-s+.4,s-.4)),Pe.g.rotation.y=Math.atan2(Ee,we),Nt<.85&&Math.hypot(dt.vx,dt.vz)<2.2&&Ve>1&&(Pe.team===h.team&&h.request>0?(a.kick(Pe,ze.x-Pe.x,ze.z-Pe.z,.3,!0),h.request=0):(Pe.team!==h.team||Ve>2)&&a.kick(Pe,(Pe.team===0?n:-n)-Pe.x,-Pe.z,.65))}}p.position.set(t.x+h.ball.x,o+h.ball.y,t.z+h.ball.z),p.rotation.x+=h.ball.vz*ue/.13,p.rotation.z-=h.ball.vx*ue/.13;for(const _e of m)_e.g.position.set(t.x+_e.x,o,t.z+_e.z),_e.legs[0].rotation.x=h.finished?0:.35*Math.sin(Ie*.009),_e.legs[1].rotation.x=-_e.legs[0].rotation.x;Ce()}return{sim:a,inside:de,start:Ue,leave:$e,input:Le,pointer:He,update:ct,get active(){return h.active}}}function Ox(i,e,t){const n=o=>{o.preventDefault(),o.stopImmediatePropagation()},s=o=>{var h;const a=i();!(a!=null&&a.active)||!e()||/INPUT|TEXTAREA|SELECT/.test(((h=o.target)==null?void 0:h.tagName)||"")||a.input(o.key,!o.repeat)&&n(o)},r=o=>{const a=i();a!=null&&a.active&&e()&&o.target===t&&document.pointerLockElement===t&&a.pointer(o.button,o.type==="pointerdown")&&n(o)};window.addEventListener("keydown",s,!0),window.addEventListener("pointerdown",r,!0),window.addEventListener("pointerup",r,!0),window.addEventListener("contextmenu",o=>{var a;(a=i())!=null&&a.active&&e()&&o.target===t&&o.preventDefault()},!0)}const N2=Object.freeze({start:63,end:116,anchorX:14,anchorZ:2.5,roadZ:-25.2,roadWidth:7.4,fieldX:86,fieldZ:-39,fieldLength:30,fieldWidth:14,ground:-1.15,gateX:74.5,gateWidth:2.4});function F2({root:i,X:e,Z:t,group:n,box:s,beam:r,surface:o,mat:a,board:h,collisions:u,leafGeo:c,boxGeo:l,M:f}){var ne,J;const d=N2,p=d.ground,_=n("Vía principal y campo deportivo R22");_.userData.photoReference="CAFETERIA-R13",_.userData.visualRevision="SPORTS-R22";const v=g=>e(d.anchorX-g),m=g=>t(d.anchorZ-g),S=(g,x,C,D,U,I,W)=>o(g,d.anchorX-x,d.anchorZ-C,D,U,I,W);_.userData.layoutRevision="SPORTS-STAIRS-R22.5";const b=a("#174a98",.94),y=a("#938a7d",.96),N=a("#d9dad3",.94),L=a("#303b3d",.88,.22),q=a("#dba440",.9),z=a("#a5a7a0",.96);a("#568448",.96);const T=a("#4b773e",.96),w=a("#796348",.97),j=a("#375f38",.96),ie=a("#bd4b30",.92),re=a("#858e91",.5,.5);for(const g of[y,b,z,N])g.userData.senatiSurface="concrete";L.userData.senatiSurface="metal",w.userData.senatiSurface="bark";const he=new fn;function ce(g,x,C,D,U,I,W,ee,k=!1,ve=_){const Me=s(ve,e(x),C,t(D),v(U),I,m(W),ee,k);return Me.name=g,Me}function xe(g,x,C=.025,D=L,U=_){return r(U,[v(g[0]),g[1],m(g[2])],[v(x[0]),x[1],m(x[2])],C,D)}function Be(g,x,C,D=l,U=_){const I=new Dn(D,C,x.length);I.name=g;for(let W=0;W<x.length;W++){const[ee,k,ve,Me,Oe,Ye,It=0]=x[W],Wt=U===i.getObjectByName("Relieve distante vía lateral R21");he.position.set(Wt?e(ee):v(ee),k,Wt?t(ve):m(ve)),he.scale.set(Me,Oe,Ye),he.rotation.set(0,It,0),he.updateMatrix(),I.setMatrixAt(W,he.matrix)}return I.instanceMatrix.needsUpdate=!0,I.computeBoundingSphere(),I.castShadow=I.receiveShadow=!0,U.add(I),I}function de(g,x,C,D,U={}){const I=new Ot;I.name=g,I.position.set(v(x),p,m(C)),I.userData.campusAction={kind:"info",title:g,body:D,range:1.6,priority:-2,...U},_.add(I)}S("Terreno de conexión R22",89.5,-31.75,53,50.5,p-.015,"road"),S("Prolongación vía principal R22",89.5,d.roadZ,53,7.4,p,"road"),S("Enlace desde escaleras azules R22.4",61.65,d.roadZ,2.7,1.65,p,"road"),S("Vereda campo R22",89.5,-30,53,2.2,p+.12,"concrete"),S("Vereda académica R22",93.5,-20.1,45,2,p+.12,"concrete"),S("Explanada de concreto junto al campo R22.5",66.8,-34.3,6.7,6.3,p+.12,"concrete"),S("Jardines académicos R22",93.5,-17.9,45,2.4,p+.12,"grass");const Ce=[];for(let g=63;g<116;g+=2.5)for(const x of[-28.9,-21.5])(x===-28.9||g>=71)&&Ce.push([g+Math.min(2.5,116-g)/2,p+.06,x,e(Math.min(2.5,116-g)),.12,t(.14)]);Be("Bordillos amarillos R22",Ce,q);for(let g=0;g<8;g++)ce("Paso peatonal pintado R22",2.2,.008,.45,79,p+.025,-28.1+g*.83,N);for(let g=0;g<5;g++)ce("Reparación discreta pavimento",.85,.009,.61,68+g*9,p+.024,-25.9+g%2*.65,z),ce("Registro de drenaje R22",.53,.012,.38,69+g*9,p+.145,-29.75,L);const Ue=n("Campo de fútbol SENATI R22");Ue.userData.photoReference="CAFETERIA-R13",Ue.userData.visualRevision="FOOTBALL-R22",S("Campo de fútbol · césped deportivo R22",86,-39,32,16,p+.035,"grass");const $e=[];for(let g=0;g<5;g++)$e.push([73.2+g*6.4,p+.05,-39,e(3.18),.009,t(15.8)]);Be("Franjas césped deportivo",$e,T,l,Ue);function Le(g,x,C,D){ce("Línea blanca campo",C,.009,D,g,p+.066,x,N,!1,Ue)}for(const g of[71,101])Le(g,-39,.075,14);for(const g of[-46,-32])Le(86,g,30,.075);Le(86,-39,.075,14);const He=new We(new Rr(1.85,1.92,48),N);He.rotation.x=-Math.PI/2,He.position.set(v(86),p+.072,m(-39)),He.scale.set(e(1),t(1),1),Ue.add(He);for(const g of[-1,1]){const x=86+g*15,C=x+g*.85;Le(x-g*3.2,-39,.075,6.1);for(const ee of[-42.05,-35.95])Le(x-g*1.6,ee,3.2,.075);Le(x-g*2.2,-39,.13,.13);const D=new Ot;D.name="Portería con red 3D",D.userData.photoReference="CAFETERIA-R13",Ue.add(D);for(const ee of[-40.65,-37.35])xe([x,p+.06,ee],[x,p+1.71,ee],.035,N,D),xe([x,p+1.71,ee],[C,p+1.45,ee],.025,N,D),xe([C,p+.06,ee],[C,p+1.45,ee],.025,N,D);xe([x,p+1.71,-40.65],[x,p+1.71,-37.35],.035,N,D);const U=[],I=(ee,k)=>U.push(v(ee[0]),ee[1],m(ee[2]),v(k[0]),k[1],m(k[2]));for(let ee=0;ee<=16;ee++){const k=-40.65+ee*3.3/16;I([x,p+1.71,k],[C,p+1.45,k]),I([C,p+1.45,k],[C,p+.06,k])}for(let ee=0;ee<8;ee++){const k=p+.08+ee*.195;I([C,k,-40.65],[C,k,-37.35]);for(const ve of[-40.65,-37.35])I([x,k,ve],[C,k,ve])}const W=new Qt;W.setAttribute("position",new Vt(U,3)),D.add(new wr(W,new Xs({color:"#e4e3d9",transparent:!0,opacity:.85})))}function ct(g,x){const C=Math.hypot(x[0]-g[0],x[1]-g[1]),D=(x[0]-g[0])/C,U=(x[1]-g[1])/C,I=Math.abs(D)>.5;ce("Muro amarillo perimetral campo",I?C:.17,.58,I?.17:C,(g[0]+x[0])/2,p+.29,(g[1]+x[1])/2,q,!0,Ue);const W=[],ee=(Oe,Ye,It,Wt,St,at)=>W.push(v(Oe),Ye,m(It),v(Wt),St,m(at));for(let Oe=0;Oe<=Math.ceil(C/.19);Oe++){const Ye=Math.min(C,Oe*.19),It=g[0]+D*Ye,Wt=g[1]+U*Ye;ee(It,p+.58,Wt,It,p+3.55,Wt)}for(let Oe=p+.58;Oe<=p+3.56;Oe+=.19)ee(g[0],Oe,g[1],x[0],Oe,x[1]);const k=new Qt;k.setAttribute("position",new Vt(W,3));const ve=new wr(k,new Xs({color:"#293436"}));ve.name="Malla metálica campo",Ue.add(ve);const Me=[];for(let Oe=0;Oe<=Math.ceil(C/2.4);Oe++){const Ye=Math.min(C,Oe*2.4);Me.push([g[0]+D*Ye,p+1.8,g[1]+U*Ye,.065,3.6,.065])}Be("Postes del cerramiento",Me,L,l,Ue);for(const Oe of[p+.62,p+3.55])xe([g[0],Oe,g[1]],[x[0],Oe,x[1]],.026,L,Ue)}const Ie=d.gateX-d.gateWidth/2,le=d.gateX+d.gateWidth/2;ct([70,-47],[102,-47]),ct([70,-47],[70,-31]),ct([102,-47],[102,-31]),ct([70,-31],[Ie,-31]),ct([le,-31],[102,-31]);const ue=n("Portón deportivo abierto R22",v(Ie),p,m(-31));ue.userData.photoReference="CAFETERIA-R13";const ze=new Ot;ze.userData.photoReference="CAFETERIA-R13",ue.add(ze),ze.rotation.y=3*Math.PI/2;const _e=e(d.gateWidth);for(let g=0;g<=12;g++)s(ze,.035,2.65,.035,_e*g/12,1.325,0,L);for(const g of[.08,1.25,2.65])s(ze,_e,.06,.055,_e/2,g,0,L);const Pe={x0:v(Ie)-.06,x1:v(Ie)+.06,z0:m(-31),z1:m(-31)+_e},dt={x0:v(le),x1:v(Ie),z0:m(-31)-.06,z1:m(-31)+.06};u.push(Pe);let Nt=Math.PI/2,Z=null,Ne=!1;function Ee(g,x){var U;const C=!x||x.floor!==0||Math.hypot(x.x-v(d.gateX),x.z-m(-31))<3.5||((U=x.peers)==null?void 0:U.some(I=>I.floor===0&&Math.hypot(I.x-v(d.gateX),I.z-m(-31))<3.5)),D=Z===null?.03:Math.min(.08,Math.max(0,(g-Z)/1e3));if(Z=g,Nt=Er.clamp(Nt+(C?1:-1)*D*4,0,Math.PI/2),ze.rotation.y=Math.PI+Nt,C&&Ne){const I=u.indexOf(dt);I>=0&&u.splice(I,1),Ne=!1}else!C&&Nt<.03&&!Ne&&(u.push(dt),Ne=!0)}ue.userData.updateGate=Ee,S("Acceso al campo deportivo R22",d.gateX,-30.8,2.3,1.6,p+.035,"concrete");const we=[];for(let g=0;g<13;g++){const x=70.4+g*2.45;Math.abs(x-d.gateX)<1.65||(we.push([x,p+.48,-29.4,1,1,1]),u.push({x0:v(x)-.09,x1:v(x)+.09,z0:m(-29.4)-.09,z1:m(-29.4)+.09}))}Be("Bolardos cilíndricos amarillos R22",we,q,new vn(.078,.095,.96,12)),de("Jugar fútbol · E",d.gateX,-32.15,"Partido de tres minutos contra NPC. Elige equipo. El portón se abre automáticamente al acercarte.",{football:!0,range:2});const De=n("Punto de llegada campo R22.2",v(62.3),p,m(-25.2));De.userData.visualOnly=!0,De.userData.photoReference="CAFETERIA-R13";const Fe=n("Señal de acceso al campo R22.2",v(74.5),p,m(-28.2));Fe.userData.photoReference="CAFETERIA-R13",s(Fe,.08,1.65,.08,0,.825,0,L),h(Fe,`CAMPO DE FÚTBOL
↑ ACCESO`,2.15,.66,0,1.78,0,"#174a98");const Ve=n("Señal junto a escaleras azules R22.4",v(64.2),p,m(-28));Ve.userData.photoReference="CAFETERIA-R13",s(Ve,.075,1.55,.075,0,.775,0,L),h(Ve,"CAMPO DE FÚTBOL →",2.15,.46,0,1.67,0,"#174a98",Math.PI/2);const Ke=U2(y2,Ue,{x:v(86),z:m(-39)},{halfX:e(15),halfZ:t(7),goalHalf:t(1.65),ground:p+.06});i.userData.football=Ke,S("Patio posterior talleres deportivos R22",86,-51.8,38,8.2,p,"road");for(let g=0;g<3;g++){const x=74+g*12,C=10.8,D=7,U=-53,I=3.9+g*.2,W=U+D/2,ee=U-D/2,k=n("Taller industrial R22 "+(g+1));k.userData.photoReference="CAFETERIA-R13",ce("Muro posterior taller",C,I,.22,x,p+I/2,ee,y,!0,k);for(const Ye of[-1,1])ce("Muro lateral taller",.22,I,D,x+Ye*C/2,p+I/2,U,y,!0,k),ce("Paño frontal taller",C/2-1,I,.22,x+Ye*(C/4+.5),p+I/2,W,N,!0,k),ce("Columna azul taller",.23,I,.3,x+Ye*(C/2-.15),p+I/2,W+.03,b,!0,k),ce("Ventanal horizontal taller",C/2-1.5,1.02,.045,x+Ye*(C/4+.5),p+2.63,W+.13,f.glass,!1,k);const ve=.27,Me=Math.tan(ve)*e(C/2);for(const Ye of[-1,1]){const It=ce("Cubierta metálica a dos aguas",C/2/Math.cos(ve)+.18,.12,D+.4,x+Ye*C/4,p+I+Me/2,U,y,!1,k);It.rotation.z=Ye*ve;for(let Wt=0;Wt<15;Wt++){const St=ce("Nervadura cubierta",C/2/Math.cos(ve),.025,.035,x+Ye*C/4,p+I+Me/2+.075,U-D/2+Wt*D/14,re,!1,k);St.rotation.z=Ye*ve}}const Oe=new xi;Oe.moveTo(-e(C/2),0),Oe.lineTo(e(C/2),0),Oe.lineTo(0,Me),Oe.closePath();for(const Ye of[W,ee]){const It=new We(new vo(Oe),new Mn({color:"#b9b1a2",roughness:.96,side:un}));It.position.set(v(x),p+I,m(Ye)),It.name="Tímpano taller industrial",k.add(It)}ce("Dintel superior taller",2.1,I-2.6,.26,x,p+(I+2.6)/2,W,b,!1,k),S("Recepción taller "+(g+1),x,U,C-.35,D-.35,p,"concrete");for(const Ye of[-1,1]){ce("Mesa de trabajo provisional",1.45,.12,.72,x+Ye*2,p+.9,U+.5,z,!0,k);for(const It of[-.6,.6])for(const Wt of[-.25,.25])ce("Pata mesa taller",.055,.84,.055,x+Ye*2+It,p+.42,U+.5+Wt,L,!1,k);ce("Armario técnico provisional",.8,1.8,.48,x+Ye*3,p+.9,U-2.5,b,!0,k)}de("Taller industrial "+(g+1),x,W-.8,"Área de formación técnica provisional. La distribución interior no está confirmada por las fotografías.")}const Ct=n("Edificación académica azul y blanca R22");Ct.userData.photoReference="CAFETERIA-R13",S("Acceso académico vía principal R22",100,-16.8,25,3.4,p+.12,"concrete");const Dt=-15,V=-6.5;ce("Muro beige longitudinal R22",27,5.6,.26,91.5,p+2.8,Dt,y,!0,Ct);for(const g of[107.2,113.8])ce("Columna alta azul SENATI R22",.48,6.2,.7,g,p+3.1,Dt-.25,b,!0,Ct);for(const g of[107.95,113.05])ce("Paño blanco académico R22",1.5,3.2,.22,g,p+1.6,Dt,N,!0,Ct),ce("Vidrio académico R22",1.35,2.3,.055,g,p+1.5,Dt-.14,f.glass,!1,Ct);ce("Volumen superior acceso",7.3,2.25,8.5,110.5,p+4.35,(Dt+V)/2,N,!1,Ct),ce("Cubierta entrada académica",7.6,.22,8.7,110.5,p+5.6,(Dt+V)/2,b,!1,Ct),ce("Muro posterior recepción",7.3,3.25,.24,110.5,p+1.625,V,y,!0,Ct);for(const g of[106.9,114.1])ce("Muro lateral recepción",.23,3.25,8.4,g,p+1.625,(Dt+V)/2,y,!0,Ct);S("Recepción académica R22",110.5,-10.75,7,8.1,p+.12,"tile"),h(Ct,"SENATI",e(5.8),.72,v(110.5),p+3.7,m(Dt-.36),"#174a98",0).name="Letrero SENATI R22",h(Ct,`SENATI
TECNOLOGÍA Y
FORMACIÓN`,e(1.75),3.2,v(88),p+2.5,m(Dt-.15),"#174a98",0).name="Banner institucional vía principal R22",de("Información académica R22",110.5,-14,"Recepción académica recreada. Las aulas no visibles no se han modelado.");const A=i.getObjectByName("Relieve distante vía lateral R21");if(A){let U=function(ee,k){const ve=(ee-135)/92,Me=Math.sin(Math.PI*Math.min(1,Math.max(0,ve)));return Math.max(0,Me*(22+10*Math.sin(k*.035)+7*Math.cos(k*.061)+3*Math.sin(k*.115)))};for(const ee of[...A.children])A.remove(ee),(ne=ee.geometry)==null||ne.dispose(),(J=ee.material)==null||J.dispose();A.position.set(0,-1.3,0);const g=[],x=[],C=18,D=60;for(let ee=0;ee<=C;ee++)for(let k=0;k<=D;k++){const ve=135+ee*92/C,Me=-130+k*260/D;if(g.push(e(ve),U(ve,Me),t(Me)),ee<C&&k<D){const Oe=ee*(D+1)+k;x.push(Oe,Oe+D+1,Oe+1,Oe+1,Oe+D+1,Oe+D+2)}}const I=new Qt;I.setAttribute("position",new Vt(g,3)),I.setIndex(x),I.computeVertexNormals(),A.add(new We(I,new Mn({color:"#78828e",roughness:1,side:un})));const W=[];for(let ee=0;ee<480;ee++){const k=145+ee*47%540/10,ve=-73+ee*73%1460/10,Me=.65+ee%4*.24;W.push([k,U(k,ve)+Me/2-.18,ve,e(.8+ee%3*.35),Me,t(.7+ee%5*.16)])}for(let ee=0;ee<4;ee++)Be("Viviendas lejanas instanciadas "+ee,W.filter((k,ve)=>ve%4===ee),[N,y,z,a("#b09b86",.96)][ee],l,A)}const fe=[];function G(g,x,C,D,U){const I=n(U?"Árbol florido vía R22":"Árbol ornamental vía R22",v(g),p+.12,m(x));I.userData.photoReference="CAFETERIA-R13",r(I,[0,0,0],[.24,C*.54,.1],.18,w),r(I,[.24,C*.54,.1],[.55,C*.86,0],.11,w);const W=new Ot;W.userData.photoReference="CAFETERIA-R13",I.add(W),fe.push(W);const ee=new Dn(c,j,94);for(let k=0;k<94;k++){const ve=k*2.399963,Me=D*Math.sqrt((k+.5)/94);he.position.set(Math.cos(ve)*Me,C*.83+Math.sin(k*2.1)*.35,Math.sin(ve)*Me*.75),he.scale.set(.25+k%5*.055,.14+k%3*.04,.31),he.rotation.set(k*.23,ve,0),he.updateMatrix(),ee.setMatrixAt(k,he.matrix)}ee.instanceMatrix.needsUpdate=!0,ee.computeBoundingSphere(),ee.castShadow=!0,W.add(ee);for(let k=0;k<9;k++){const ve=k*2.399963,Me=Math.cos(ve)*D,Oe=Math.sin(ve)*D*.75;r(I,[.2,C*.43,0],[Me*.77,C*.77,Oe*.77],.06,w);for(let Ye=0;Ye<3;Ye++)r(I,[Me*.65,C*.71,Oe*.65],[Me*(.9+Ye*.08)+.17,C*.83+Ye*.1,Oe*(.9+Ye*.08)],.018,w)}if(U){const k=new Dn(c,ie,55);for(let ve=0;ve<55;ve++){const Me=ve*2.399963,Oe=D*.92*Math.sqrt((ve+.5)/55);he.position.set(Math.cos(Me)*Oe,C*.86+Math.sin(ve)*.21,Math.sin(Me)*Oe*.72),he.scale.set(.13,.09,.15),he.updateMatrix(),k.setMatrixAt(ve,he.matrix)}k.instanceMatrix.needsUpdate=!0,k.computeBoundingSphere(),W.add(k);for(let ve=0;ve<11;ve++){const Me=ve*2.4;r(I,[Math.cos(Me)*D*.7,C*.78,Math.sin(Me)*D*.53],[Math.cos(Me)*D*.73,C*.78-.46,Math.sin(Me)*D*.55],.027,w)}}u.push({x0:v(g)-.22,x1:v(g)+.22,z0:m(x)-.22,z1:m(x)+.22})}for(const[g,x]of[73,82,91,100,105].entries())G(x,-17.9,3.7+g%3*.45,1.2+g%2*.3,g%2===0);const me=[];new Pi(1,1,1);const se=new vi(.15,10,8),ke=a("#b58c6d",.91),ye=a("#245394",.91);for(let g=0;g<5;g++){const x=n("Estudiante en circulación R22 "+(g+1),v(72+g*7),p+.12,m(g%2?-20.1:-30));x.userData.photoReference="CAFETERIA-R13",s(x,.34,.51,.22,0,1.08,0,g%3===0?N:ye),s(x,.28,.37,.13,0,1.07,-.16,L);const C=new We(se,ke);C.position.y=1.48,x.add(C);const D=[];for(const U of[-1,1]){const I=new Ot;I.userData.photoReference="CAFETERIA-R13",I.position.set(U*.1,.8,0),x.add(I),s(I,.16,.7,.17,0,-.35,0,L),s(I,.17,.1,.23,0,-.75,.04,L),D.push(I),s(x,.12,.42,.13,U*.24,1.02,0,ke)}me.push({g:x,legs:D,x:72+g*7,z:g%2?-20.1:-30,phase:g*1.7})}const E=new Mn({color:"#e6e3d9",roughness:.6,emissive:"#ffe4b5",emissiveIntensity:0}),F=[];for(const[g,x]of[67,77,88,99,110].entries()){const C=n("Alumbrado vía R22",v(x),p,m(-21.65));C.userData.photoReference="CAFETERIA-R13";const D=a(g===0?"#858e91":"#874438",.86,.2);r(C,[0,0,0],[0,5.1,0],.055,D);for(const I of g===0?[-1,1]:[-1]){const W=new Rc([new $(0,4.75,0),new $(0,5.12,I*.18),new $(0,5.52,I*.85),new $(0,5.58,I*1.25)]);C.add(new We(new _o(W,12,.035,6,!1),D)),s(C,.24,.09,.36,0,5.55,I*1.3,L),s(C,.18,.024,.3,0,5.49,I*1.3,E)}const U=new Cr("#ffe1b4",0,11,2);U.position.set(0,5.35,-1.1),C.add(U),F.push(U)}let R=null,B=-1/0;const Y=i.userData.tickCafeR16;return i.userData.tickCafeR16=(g,x)=>{var D,U,I;if(Y==null||Y(g,x),!R&&g-B>1e3){let W=i;for(;W.parent;)W=W.parent;R=W.getObjectByName("Cielo atmosférico · solo visual"),B=g}const C=((I=(U=(D=R==null?void 0:R.material)==null?void 0:D.uniforms)==null?void 0:U.night)==null?void 0:I.value)||0;E.emissiveIntensity=C*1.7;for(const W of F)W.intensity=C&&x&&Math.hypot(x.x-W.parent.position.x,x.z-W.parent.position.z)<13?C*35:0;for(let W=0;W<fe.length;W++)fe[W].rotation.z=.008*Math.sin(g*.0012+W);Ee(g,x);for(const W of me){const ee=g*55e-5+W.phase,k=v(W.x+1.35*Math.sin(ee));if(!x||Math.hypot(x.x-k,x.z-W.g.position.z)>.75)W.g.position.x=k,W.g.rotation.y=Math.cos(ee)>0?Math.PI/2:-Math.PI/2,W.legs[0].rotation.x=.28*Math.sin(g*.006+W.phase),W.legs[1].rotation.x=-W.legs[0].rotation.x;else for(const ve of W.legs)ve.rotation.x=0}Ke.update(g,x)},{zone:_,field:Ue,game:Ke}}const Bx=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],Ae=(i,e=.83,t=0)=>new Mn({color:i,roughness:e,metalness:t}),O2=Er.clamp;function kx(i,e){const t={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return t?Math.abs(Number(i.pos_x)-t.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2+t.frontOffset))<.03:!1}function Vx(i,e){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2-1.5))<.03}function _s(i,e,t,n,s,r){const o=i/2,a=e/2,h=new Qt;h.setAttribute("position",new Vt([-o,r,-a,o,r,-a,o,s,a,-o,s,a,-o,n,-a,o,n,-a,o,t,a,-o,t,a],3)),h.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const u=h.toNonIndexed();return u.computeVertexNormals(),u}function B2(i,{width:e=56,depth:t=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:o}={}){var se,ke,ye;const a=new Ot;a.name="Exterior · recorrido del video 1–7",i.add(a);const h=e/56,u=t/38,c=E=>E*h,l=E=>E*u,f=[...r],d=[],p=[],_={blue:Ae(n),white:Ae("#ecece6"),concrete:Ae("#aaa79e"),stone:Ae("#6c706e"),yellow:Ae("#d6ad59"),steel:Ae("#adb7b9",.29,.75),black:Ae("#232e34"),red:Ae("#a53b34"),green:Ae("#78a349"),grass:Ae("#648c40"),foliage:Ae("#34633d"),leaf:Ae("#487a44"),trunk:Ae("#75634d"),glass:Ae("#253d42",.26,.3),orange:Ae("#ed783a"),bag:Ae("#40ac69"),violet:Ae("#a29dc4"),lilac:Ae("#c0badb")},v=new Pi(1,1,1),m=new Mr(1,1);function S(E,F,R,B,Y,ne,J,g,x=!1){const C=new We(v,g);if(C.scale.set(F,R,B),C.position.set(Y,ne,J),C.castShadow=R>.15,C.receiveShadow=!0,E.add(C),x){C.updateWorldMatrix(!0,!1);const D=new Gi().setFromObject(C);f.push({x0:D.min.x,x1:D.max.x,z0:D.min.z,z1:D.max.z})}return C}function b(E,F=0,R=0,B=0){const Y=new Ot;return Y.name=E,Y.position.set(F,R,B),a.add(Y),p.push(E),Y}function y(E,F,R,B=.035,Y=_.steel){const ne=new $(...F),J=new $(...R),g=J.clone().sub(ne),x=new We(new vn(B,B,g.length(),6),Y);return x.position.copy(ne.add(J).multiplyScalar(.5)),x.quaternion.setFromUnitVectors(new $(0,1,0),g.normalize()),E.add(x),x}function N(E){const F=document.createElement("canvas");F.width=F.height=256;const R=F.getContext("2d");R.fillStyle=E==="asphalt"?"#26292c":E==="road"?"#a8a9a6":E==="brick"?"#8d9290":E==="grass"?"#6f9245":E==="tile"?"#bcbeb9":"#b5b4ad",R.fillRect(0,0,256,256);let B=78;const Y=()=>(B=B*1664525+1013904223>>>0,B/4294967296);for(let J=0;J<2400;J++){const g=Y();R.fillStyle=`rgba(${g>.5?"255,255,230":"40,48,30"},.09)`,R.fillRect(Y()*256,Y()*256,1+Y()*3,1+Y()*3)}if(R.strokeStyle=E==="brick"?"#616a68":"#92948e",R.lineWidth=1,E==="brick")for(let J=-32;J<288;J+=32)for(let g=-64;g<288;g+=64)R.strokeRect(g+(J%64?32:0),J,64,32);else if(E==="tile")for(let J=0;J<4;J++)R.strokeRect(J*64,0,64,256);else if(E==="road"){R.strokeStyle="#7f817e",R.lineWidth=2,R.strokeRect(0,0,256,256),R.lineWidth=1,R.strokeStyle="#8d8f8b";for(let J=0;J<3;J++){R.beginPath();let g=Y()*256,x=Y()*256;R.moveTo(g,x);for(let C=0;C<7;C++)g+=(Y()-.5)*60,x+=(Y()-.2)*40,R.lineTo(g,x);R.stroke()}}else E!=="grass"&&E!=="asphalt"&&R.strokeRect(0,0,256,256);const ne=new Vn(F);return ne.colorSpace=xn,ne.wrapS=ne.wrapT=Qn,E==="brick"&&(ne.center.set(.5,.5),ne.rotation=Math.PI/4),ne}const L={road:N("road"),asphalt:N("asphalt"),brick:N("brick"),concrete:N("concrete"),grass:N("grass"),tile:N("tile")},q=new Map;function z(E,F,R,B,Y,ne=0,J="concrete"){F=c(F),R=l(R),B=c(B),Y=l(Y);const g=`${J}:${B}:${Y}`;if(!q.has(g)){const C=L[J].clone(),D=J==="tile"?4:J==="brick"?2:J==="road"?6:4,U=J==="tile"?1.18:D;C.repeat.set(B/D,Y/U),q.set(g,new Mn({map:C,roughness:.97}))}const x=S(a,B,.12,Y,F,ne-.06+(d.length+1)*15e-5,R,q.get(g));if(x.name=E,ne>-1.1){const C=ne-.1,D=S(a,B-.02,C+1.31,Y-.02,F,(C-1.31)/2,R,_.concrete);D.name="Relleno · "+E}return d.push({x0:F-B/2,x1:F+B/2,z0:R-Y/2,z1:R+Y/2,y:ne}),x}function T(E,F,R,B,Y,ne,J,g="#1251cb",x=0){const C=document.createElement("canvas");C.width=1024,C.height=512;const D=C.getContext("2d");D.fillStyle=g,D.fillRect(0,0,1024,512),D.fillStyle="#fff",D.textAlign="center",D.textBaseline="middle";const U=F.split(`
`);D.font=`bold ${U.length>3?49:68}px Arial`,U.forEach((ee,k)=>D.fillText(ee,512,256+(k-(U.length-1)/2)*86,970));const I=new Vn(C);I.colorSpace=xn;const W=new We(new In(R,B),new Hn({map:I,side:un}));return W.position.set(Y,ne,J),W.rotation.y=x,E.add(W),W}function w(E,F,R){y(E,[F[0],F[1]+1,F[2]],[R[0],R[1]+1,R[2]]);const B=Math.ceil(Math.hypot(R[0]-F[0],R[2]-F[2])/1.8);for(let Y=0;Y<=B;Y++){let ne=Y/B;const J=F.map((g,x)=>g+(R[x]-g)*ne);y(E,J,[J[0],J[1]+1,J[2]],.027)}}function j(E,F,R,B,Y,ne,J,g=0,x=!1){const C=b(E,c(F),0,l(R));C.rotation.y=g;const D=8;for(let U=0;U<D;U++){const I=(J-ne)*(U+1)/D;S(C,B,I,Y/D,0,ne+I/2,Y/2-(U+.5)*Y/D,x?_.yellow:_.stone),S(C,B,.022,.055,0,ne+I+.012,Y/2-U*Y/D-.04,_.steel)}for(const U of[-B/2+.16,0,B/2-.16])w(C,[U,ne,Y/2],[U,J,-Y/2]);d.push({x0:c(F)-B/2,x1:c(F)+B/2,z0:l(R)-Y/2,z1:l(R)+Y/2,stairs:!0,x:c(F),z:l(R),rot:g,w:B,run:Y,low:ne,high:J})}function ie(E,F,R,B,Y,ne,J,g=0,x){const C=b(E,c(F),0,l(R));C.rotation.y=g;const D=new We(_s(B,Y,ne,J,x??ne-.13,x??J-.13),_.concrete);D.name="Superficie de la rampa",D.receiveShadow=!0,C.add(D);for(const U of[-1,1]){const I=U*B/2,W=new We(_s(.16,Y,ne+.69,J+.69,ne-.05,J-.05),U<0?_.blue:_.white);W.position.x=I,W.castShadow=W.receiveShadow=!0,C.add(W),w(C,[I,ne,Y/2],[I,J,-Y/2]),W.updateWorldMatrix(!0,!1);const ee=new Gi().setFromObject(W);f.push({x0:ee.min.x,x1:ee.max.x,z0:ee.min.z,z1:ee.max.z})}if(x===void 0)for(let U=.18;U<Y;U+=.18){const I=ne+(J-ne)*U/Y;S(C,B,.012,.018,0,I+.012,Y/2-U,_.stone)}d.push({ramp:!0,x:c(F),z:l(R),rot:g,w:B,run:Y,low:ne,high:J})}function re(E,F,R=0,B=!1,Y=!1,ne=B?6.3:4.1){E=c(E),F=l(F);const J=b(B?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",E,R,F),g=ne,x=B?g/6.3:1;if(y(J,[0,0,0],[.13*x,g,0],B?.21*x:.15,_.trunk),y(J,[0,0,0],[.025*x,1.1*x,0],B?.22*x:.16,_.white),B)for(let C=0;C<9;C++){let D=C*Math.PI*2/9;const U=new We(m,_.leaf);U.scale.set(.46*x,.18*x,2.1*x),U.position.set(Math.sin(D)*1.2*x,g-.25*x,Math.cos(D)*1.2*x),U.rotation.set(-.25,D,0),J.add(U)}else for(let C=0;C<5;C++){let D=C*2.4;y(J,[.06,2.1,0],[Math.cos(D),g-.5,Math.sin(D)],.055,_.trunk);const U=new We(m,C%2?_.foliage:_.leaf);if(U.scale.set(1.45,.9,1.35),U.position.set(Math.cos(D)*.65,g-.2+C%2*.35,Math.sin(D)*.65),U.castShadow=!0,J.add(U),Y){const I=new We(m,Ae("#bc684c"));I.scale.set(.9,.18,.7),I.position.copy(U.position).add(new $(0,.8,0)),J.add(I)}}return f.push({x0:E-.25,x1:E+.25,z0:F-.25,z1:F+.25}),J}function he(E,F,R,B,Y=0,ne=!1){const J=c(E),g=l(F),x=c(R),C=l(B),D=b("Jardinera elevada · piedra y césped");if(S(D,x,.45,C,J,Y-.22,g,_.stone,!0),z("Césped",E,F,R-.16,B-.16,Y+.02,"grass"),ne)for(let U=0;U<Math.ceil(R/.9);U++){const I=c(E-R/2+(U+.5)*R/Math.ceil(R/.9)),W=new We(m,_.foliage);W.scale.set(.75,.9,.72),W.position.set(I,Y+.8,g),D.add(W);for(let ee=0;ee<3;ee++){const k=new We(m,ee%2?_.violet:_.lilac);k.scale.set(.1,.08,.1),k.position.set(I+.35*Math.cos(U+ee*2),Y+1+ee*.15,g+.6),D.add(k)}}return D}function ce(E,F,R=0){const B=b("Agave",c(E),R,l(F));for(let Y=0;Y<9;Y++){const ne=Y*2.4,J=new We(new Ss(.11,.85,4),_.leaf);J.position.set(Math.cos(ne)*.22,.32,Math.sin(ne)*.22),J.rotation.set(Math.cos(ne)*.5,0,Math.sin(ne)*.5),B.add(J)}}function xe(E,F,R=0,B=0){const Y=b("Banca de granito oscuro",c(E),B,l(F));Y.rotation.y=R,S(Y,3.3,.16,.72,0,.47,0,_.black,!0);for(const ne of[-1.2,1.2])S(Y,.24,.4,.62,ne,.2,0,_.stone)}function Be(E,F,R=!1){const B=b(R?"Farola doble":"Poste rojo con luminaria",c(E),-1.15,l(F));S(B,.3,.3,.3,0,.15,0,_.red),y(B,[0,0,0],[0,6,0],.065,R?_.steel:_.red);for(const Y of R?[-1,1]:[1])y(B,[0,5.5,0],[Y*.95,6.2,0],.045),S(B,.43,.09,.22,Y*1,6.2,0,_.white)}function de(E,F,R=-1.15){const B=b("Cono naranja",c(E),R,l(F));S(B,.45,.045,.45,0,.025,0,_.orange);const Y=new We(new Ss(.19,.67,10),_.orange);Y.position.y=.36,B.add(Y);const ne=new We(new vn(.1,.13,.11,10),_.white);ne.position.y=.4,B.add(ne)}function Ce(E,F,R,B,Y=0,ne=!1){const J=b(E,c(F),0,l(R));J.rotation.y=Y;for(let g=-B/2;g<=B/2;g+=ne?.2:.35)S(J,.035,2.45,.035,g,1.23,0,_.black);for(const g of[.2,1.2,2.4])S(J,B,.055,.065,0,g,0,_.black);for(const g of[-B/2,B/2])S(J,.12,2.65,.12,g,1.32,0,_.black);ne&&w(J,[-B/2,0,0],[B/2,0,0])}function Ue(E,F,R="#d9dfe0",B=0,Y=!1,ne=!1){const J=b(Y?"Camión de prácticas":ne?"Furgón estacionado":"Auto estacionado",c(E),-1.15,l(F));J.rotation.y=B;const g=Ae(R,.4,.25);S(J,1.85,.57,Y?5.8:4.1,0,.68,0,g,!0),S(J,1.67,ne?1.55:.82,Y?1.7:ne?3.4:2.25,0,ne?1.7:1.28,Y?1.85:-.1,g),S(J,1.52,.52,.035,0,ne?1.95:1.48,Y?2.72:ne?1.72:1.04,_.glass);for(const x of[-1,1]){S(J,.03,.49,Y?1.38:1.9,x*.85,1.45,Y?1.85:-.1,_.glass);for(const C of[-1.36,1.36]){const D=new We(new vn(.35,.35,.18,12),_.black);D.rotation.z=Math.PI/2,D.position.set(x*.91,.36,C),J.add(D)}S(J,.39,.15,.04,x*.55,.75,Y?2.93:2.07,_.white)}if(Y){S(J,1.88,.16,4,0,1.02,-.9,_.stone);for(const x of[-2.7,-.9,.8])S(J,1.85,.43,.07,0,1.3,x,_.white)}}z("Suelo general",4,0,144,112,-1.3),z("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),z("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),z("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const $e=s?s.westX/h:-29;z("Plaza de las zonas de seguridad 3 y 4",($e-49)/2,0,$e+49,46,0),z("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),o||z("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),z("Vereda junto a talleres",0,-30.1,88,2.2,-.96),z("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),z("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const Le=-34.4,He=b("Acceso 2 · muro azul y escalinata"),ct=b("Vía lateral y jardines R21");ct.userData.photoReference="CAFETERIA-R13",ct.userData.visualRevision="SIDE-ROAD-R21";const Ie={wallStart:-17.45,wallEnd:23.5,wallZ:21.2,walkZ:22.2,walkWidth:1.45,walkY:-.96};{const E=Ae("#16417d",.89),F=Ae("#a39f94",.96),R=Ae("#c8a34c",.93),B=Ae("#525858",.97),Y=Ae("#a3abad",.42,.6);E.userData.senatiSurface="concrete",F.userData.senatiSurface="concrete",Y.userData.senatiSurface="metal";const{wallStart:ne,wallEnd:J,wallZ:g,walkY:x}=Ie,C=S(He,c(J-ne),1.9,l(.29),c((ne+J)/2),-.2,l(g),E,!0);C.name="Muro azul longitudinal junto a pirámide";const D=S(He,c(J-ne),.065,l(.35),c((ne+J)/2),.785,l(g),E);D.name="Coronación del muro azul";const U=document.createElement("canvas");U.width=U.height=256;const I=U.getContext("2d");I.fillStyle="#5d6563",I.fillRect(0,0,256,256);for(let ve=-2;ve<18;ve++)for(let Me=-2;Me<18;Me++){const Oe=((ve-Me)%4+4)%4;if(Oe!==0&&Oe!==3)continue;const Ye=129+(ve*17+Me*31+1e3)%22;I.fillStyle="rgb("+Ye+","+(Ye+3)+","+(Ye+1)+")",I.fillRect(ve*16+1,Me*16+1,(Oe===0?32:16)-2,(Oe===0?16:32)-2)}const W=new Vn(U);W.colorSpace=xn,W.wrapS=W.wrapT=Qn,W.repeat.set(c(J-ne)/1.7,l(Ie.walkWidth)/1.7),W.rotation=Math.PI/4;const ee=z("Vereda adoquinada de la pista",(ne+J)/2,Ie.walkZ,J-ne,Ie.walkWidth,x,"brick");ee.material=new Mn({map:W,roughness:.96}),ee.material.userData.senatiSurface="concrete";for(let ve=ne;ve<J;ve+=2.4){const Me=Math.min(2.4,J-ve),Oe=S(ct,c(Me),.18,l(.13),c(ve+Me/2),-1.055,l(Ie.walkZ+Ie.walkWidth/2),Math.round((ve-ne)/2.4)%4===0?R:F);Oe.name="Bordillo lateral de concreto"}for(const ve of[-13.4,-3.5,6.1,15.7]){const Me=S(ct,.48,.012,.43,c(ve),x+.012,l(22.13),B);Me.name="Registro técnico vereda R21";for(let Oe=0;Oe<6;Oe++)S(ct,.018,.01,.37,c(ve)+(Oe-2.5)*.066,x+.022,l(22.13),Y)}const k=b("Seto recortado junto al muro azul");k.userData.photoReference="CAFETERIA-R13";for(const[ve,Me]of[[-2.2,3.1],[8.9,2.2],[19.2,3],[29,3]]){const Oe=S(k,c(Me),.42,l(.55),c(ve),-.78,l(33.05),_.foliage,!0);Oe.name="Seto bajo jardín académico"}for(const ve of[-2,10,22,33])re(ve/h,33.2/u,-.96,!1,!1,5.4);for(const ve of[4,16,28]){const Me=b("Palma cica",ve,-.96,34.4);for(let Oe=0;Oe<10;Oe++){const Ye=Oe*Math.PI*2/10,It=new We(new Ss(.09,1.5,4),_.leaf);It.position.set(Math.cos(Ye)*.5,.8,Math.sin(Ye)*.5),It.rotation.set(Math.sin(Ye)*1,0,Math.cos(Ye)*1),Me.add(It)}S(Me,.14,.8,.14,0,.4,0,_.trunk)}}o||z("Terraza trasera",32.3/h,0,3.9/h,59/u,0,"concrete"),S(a,c(87),.18,.16,0,-1.08,l(31.6),_.yellow);for(const E of[-28.2,-22.55])S(a,c(89),.16,.14,0,-1.08,l(E),_.yellow);const le=b("Patio de circulación y corredores R20");le.userData.photoReference="CAFETERIA-R13",le.userData.visualRevision="CIRCULATION-R20";{let D=function(Xe,Te,pe,Re,M,P,X,H,O=!1){const K=S(le,c(Te),pe,l(Re),c(M),P,l(X),H,O);return K.name=Xe,K},U=function(Xe,Te,pe=.035,Re=J){return y(le,[c(Xe[0]),Xe[1],l(Xe[2])],[c(Te[0]),Te[1],l(Te[2])],pe,Re)},I=function(Xe,Te,pe,Re){const M=new Ot;M.name=Xe,M.position.set(c(Te),-1.15,l(pe)),M.userData.campusAction={kind:"info",title:Xe,body:Re,range:1.5,priority:-2},le.add(M)},Me=function(Xe,Te,pe,Re){const M=b(Xe,c(Te),0,l(24.8));M.userData.photoReference="CAFETERIA-R13",M.userData.circulationR20=!0;const P=c(pe),X=l(ve),H=(k-ee)/W;for(let O=0;O<W;O++){const K=(O+1)*H,oe=S(M,P,K,X/W,0,ee+K/2,X/2-(O+.5)*X/W,B);oe.name="Peldaño R20 "+(O+1);const te=S(M,P,.012,.025,0,ee+K+.006,X/2-O*X/W-.021,J);te.name="Nariz de peldaño"}d.push({stairs:!0,stepCount:W,x:c(Te),z:l(24.8),rot:0,w:P,run:X,low:ee,high:k});for(const O of[-1,1]){const K=O*(P/2+.07),oe=c(Te)+K,te=Re?.82:.12,ae=new We(_s(Re?.24:.14,X,ee+te,k+te,-1.3,-1.3),Re?Ae("#153a74",.94):B);ae.name="Protección lateral inclinada R20",ae.position.x=K,ae.castShadow=ae.receiveShadow=!0,M.add(ae),w(M,[K,ee,X/2],[K,k,-X/2]),Re&&(y(M,[K,ee+te,X/2],[K,k+te,-X/2],.045,J),y(M,[K-O*.145,ee+.65,X/2],[K-O*.145,k+.65,-X/2],.035,J)),f.push({x0:oe-(Re?.12:.075),x1:oe+(Re?.12:.075),z0:l(23),z1:l(26.6)})}return M},pt=function(Xe,Te,pe,Re,M,P){const X=b(Xe,c(Te),Oe,l(pe));X.userData.photoReference="CAFETERIA-R13",y(X,[0,0,0],[.22,Re*.58,.1],.16,x),y(X,[.22,Re*.58,.1],[.65,Re*.88,.12],.105,x);const H=new Ot;H.position.set(.3,Re*.7,0),H.userData.photoReference="CAFETERIA-R13",X.add(H),be.push(H);for(let K=0;K<7;K++){const oe=K*2.399963,te=Math.cos(oe),ae=Math.sin(oe);y(X,[.18,Re*.43,0],[te*M*.72,Re*.84,ae*M*.58],.045,x)}const O=new Dn(m,C,78);O.name="Follaje irregular R20";for(let K=0;K<78;K++){const oe=K*2.399963,te=M*Math.sqrt((K+.5)/78);Qe.position.set(Math.cos(oe)*te,Re*.16+Math.sin(K*1.9)*.38,Math.sin(oe)*te*.77);const ae=.27+K%5*.065;Qe.scale.set(ae*1.6,ae*.72,ae*1.25),Qe.rotation.set(K*.22,oe,0),Qe.updateMatrix(),O.setMatrixAt(K,Qe.matrix)}O.instanceMatrix.needsUpdate=!0,O.computeBoundingSphere(),O.castShadow=!0,H.add(O);{const K=new Dn(m,mt,33);for(let oe=0;oe<33;oe++){const te=oe*2.399963,ae=M*.9*Math.sqrt((oe+.5)/33);Qe.position.set(Math.cos(te)*ae,Re*.16+.42+Math.sin(oe)*.19,Math.sin(te)*ae*.7),Qe.scale.set(.18,.13,.2),Qe.updateMatrix(),K.setMatrixAt(oe,Qe.matrix)}K.instanceMatrix.needsUpdate=!0,K.computeBoundingSphere(),H.add(K)}return f.push({x0:c(Te)-.24,x1:c(Te)+.24,z0:l(pe)-.24,z1:l(pe)+.24}),X};const E=Ae("#12468e",.94),F=Ae("#16365d",.91),R=Ae("#cbc7ba",.96),B=Ae("#a29e94",.95);Ae("#87393e",.92);const Y=Ae("#263238",.89),ne=Ae("#d1a249",.88),J=Ae("#b3b9b9",.37,.65),g=Ae("#79674e",.97),x=Ae("#736047",.96),C=Ae("#3e6237",.96);for(const Xe of[E,R,B])Xe.userData.senatiSurface="concrete";J.userData.senatiSurface="metal",z("Corredor inferior R20 · pavimento",-39.3,32.65,19.4,12.1,-1.15,"road"),z("Descanso inferior derecho R20",-47.05,27.35,3.8,1.5,-1.15,"road");const W=8,ee=-1.15,k=0,ve=3.6;Me("Escalinata amarilla del inicio",Le,5.8,!0),Me("Escalera central del patio R20",-40.9,3.6,!1),Me("Escalera junto a Administración R20",-46.3,2.5,!1);for(const[Xe,Te]of[[-49,-47.72],[-44.88,-42.84],[-38.96,-37.44],[-31.34,-30.3]]){D("Borde macizo del patio superior",Te-Xe,.18,.18,(Xe+Te)/2,.09,23,E,!0),U([Xe,.94,23],[Te,.94,23],.035);for(const pe of[Xe,Te])U([pe,.08,23],[pe,.94,23],.028)}const Oe=-1.15,Ye=2.12,It=32.1,Wt=37.75;D("Losa superior terraza R20",19.4,.24,5.9,-39.3,Ye-.12,34.95,B),D("Viga azul longitudinal continua",19.5,.48,.33,-39.3,Ye-.34,It,E);for(const Xe of[-48.85,-44.5,-40.2,-35.9,-31.65,-29.7])D("Columna azul corredor inferior",.24,Ye-Oe-.3,.26,Xe,(Ye+Oe-.3)/2,It,E,!0);for(const[Xe,Te]of[[-43.25,-40.85],[-39.55,-37.35],[-36.05,-33.85],[-32.55,-29.65]]){const pe=(Xe+Te)/2,Re=Te-Xe;D("Muro modular de bloques claros",Re,2.26,.24,pe,Oe+1.13,35.7,_.white,!0),D("Franja inferior azul oscuro",Re,.62,.07,pe,Oe+.31,35.55,F);for(let P=Oe+.72,X=0;P<Oe+2.2;P+=.2,X++){D("Junta horizontal de bloques",Re,.012,.012,pe,P,35.5,B);for(let H=Xe+.18+X%2*.2;H<Te-.08;H+=.4)D("Junta vertical de ladrillo",.012,.19,.012,H,P+.095,35.5,B)}D("Ventana horizontal bajo cubierta",Re,.36,.065,pe,1.43,35.52,Y);const M=T(le,`INFORMACIÓN
AVISOS`,c(Math.min(1.3,Re-.2)),.6,c(pe),Oe+1.48,l(35.48),"#813e43");M.name="Panel informativo corredor R20"}for(const Xe of[-40.2,-36.7,-33.2])D("Dintel de acceso modular",1.24,.38,.24,Xe,1.3,35.7,F),D("Marco lateral de acceso",.09,2.18,.12,Xe-.57,Oe+1.09,35.56,Y),D("Marco lateral de acceso",.09,2.18,.12,Xe+.57,Oe+1.09,35.56,Y),D("Hoja azul de puerta académica abierta",.075,2.08,.98,Xe+.53,Oe+1.04,36.23,F,!0);D("Límite posterior del pabellón",13.9,2.95,.24,-36.55,Oe+1.475,Wt,R,!0);for(const Xe of[-48.9,-44.6])for(const Te of[34.9,37.55])D("Columna del pasadizo abierto derecho",.15,2.92,.16,Xe,Oe+1.46,Te,Y,!0);for(const Xe of[-46.65,-42,-37.7,-33.4])D("Luminaria bajo corredor",.72,.045,.18,Xe,1.84,33.25,_.white);for(const Xe of[32.03,37.87]){for(let Te=-48.9;Te<=-29.65;Te+=1.6)U([Te,Ye,Xe],[Te,Ye+1.03,Xe],.027);for(const Te of[.26,.57,1.02])U([-48.9,Ye+Te,Xe],[-29.65,Ye+Te,Xe],.028)}for(const Xe of[-48.9]){for(const Te of[32.03,34,36,37.87])U([Xe,Ye,Te],[Xe,Ye+1.03,Te],.027);for(const Te of[.26,.57,1.02])U([Xe,Ye+Te,32.03],[Xe,Ye+Te,37.87],.028)}D("Caseta técnica blanca de terraza",3.25,1.35,1.95,-39.5,Ye+.675,36.25,R),D("Cubierta de caseta técnica",3.45,.12,2.12,-39.5,Ye+1.41,36.25,Y);for(const Xe of[-40.2,-38.8])D("Conducto de ventilación",.24,.68,.24,Xe,Ye+1.67,36.25,J);const St=new vn(.065,.079,.73,12),at=[-47.85,-44.2,-42.85,-38.8,-37.6,-35.7,-33.9,-31.8,-30.2];for(const Xe of at){const Te=new We(St,ne);Te.name="Bolardo amarillo R20",Te.position.set(c(Xe),Oe+.365,l(30.45)),Te.castShadow=!0,le.add(Te),f.push({x0:c(Xe)-.08,x1:c(Xe)+.08,z0:l(30.45)-.08,z1:l(30.45)+.08})}const be=[],Qe=new fn,mt=Ae("#bd542d",.93);for(const[Xe,Te,pe,Re]of[[-37.8,30.95,1.05,.85]])D("Jardinera inferior de concreto",pe,.22,Re,Xe,Oe+.11,Te,R,!0),D("Tierra jardinera inferior",pe-.14,.025,Re-.14,Xe,Oe+.23,Te,g);pt("Árbol florido de circulación R20",-37.8,30.95,4.1,2.2);for(const[Xe,Te,pe,Re]of[[-43.3,21.9,1.35,.8],[-44.7,22.4,.85,.85],[-42,20.7,1.1,.65]])D("Reparación de pavimento patio superior",pe,.012,Re,Xe,.017,Te,B);D("Marco de registro técnico R20",.74,.012,.56,-43.3,.024,21.9,Y),D("Tapa de registro técnico R20",.66,.012,.48,-43.3,.032,21.9,R),I("Panel de circulación académica",-41,34.6,"Corredor inferior del campus. Las conexiones de la terraza superior se mantienen pendientes de referencia fotográfica."),I("Información de seguridad del desnivel",-45,31.35,"Utiliza las escaleras y pasamanos. Los bolardos separan las áreas de circulación.");const ht=b("NPC corredor inferior R20",c(-39),Oe,l(33.55));ht.userData.photoReference="CAFETERIA-R13";const tt=Ae("#ba9073",.9);S(ht,.38,.51,.23,0,1.09,0,E);const Rt=new We(new vi(.16,12,8),tt);Rt.position.y=1.5,ht.add(Rt);const lt=[];for(const Xe of[-1,1]){const Te=new Ot;Te.position.set(Xe*.105,.85,0),Te.userData.photoReference="CAFETERIA-R13",ht.add(Te),S(Te,.16,.72,.18,0,-.36,0,Y),S(Te,.18,.1,.24,0,-.76,.04,Y),lt.push(Te),S(ht,.12,.43,.13,Xe*.25,1.07,0,tt)}le.userData.animate=Xe=>{const Te=Xe*.001;ht.position.x=c(-39+2.2*Math.sin(Te*.36)),ht.rotation.y=Math.cos(Te*.36)>0?Math.PI/2:-Math.PI/2,lt[0].rotation.x=.32*Math.sin(Te*6),lt[1].rotation.x=-lt[0].rotation.x;for(let pe=0;pe<be.length;pe++)be[pe].rotation.z=.015*Math.sin(Te*1.2+pe)}}for(let E=0;E<8;E++)S(a,c(.45),.012,l(4.8),c(Le+E*.75-2.625),-1.135,l(29),_.white);for(const E of[-8,14])for(let F=0;F<8;F++){const R=S(ct,c(2.6),.008,l(.43),c(E),-1.138,l(24.25+F*.83),_.white);R.name="Paso peatonal lateral R21"}const ue=-29,ze=-18.8,_e=24.35;ie("Rampa junto al acceso 2",(ue+ze)/2,_e,l(2.2),c(ze-ue),-1.15,0,Math.PI/2,-1.27),z("Descanso inferior de la rampa frontal",ze+.9,_e,1.8,2.2,-1.15),S(He,c(2.3),1.03,l(3.25),c(ue-1.15),-.635,l(23.825),_.concrete),z("Descanso superior de la rampa frontal",ue-1.15,23.825,2.3,3.25,0,"brick"),S(He,c(2.3),.69,.16,c(ue-1.15),.345,l(25.45),_.blue,!0);for(const E of[8,-8]){const F=b("Zona de seguridad circular",c(-39),.022,l(E)),R=new We(new _r(4.3,64),Ae("#83b3a2"));R.rotation.x=-Math.PI/2,F.add(R);const B=new We(new Rr(4.25,4.36,64),_.yellow);B.rotation.x=-Math.PI/2,B.position.y=.005,F.add(B);const Y=T(F,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");Y.rotation.x=-Math.PI/2}for(const E of[12,-13]){const F=he(-30.1,E,3.4,5.8,0);ce(-30.5,E-1),ce(-29.4,E+1),re(-30,E,0),xe(-32.9,E,Math.PI/2),T(F,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,c(-28.25),2,l(E),"#147faa",-Math.PI/2)}if(s){const{westX:E,blueX:F,recessStart:R,recessEnd:B,blueStart:Y,doorX:ne,doorZ:J,halfWidth:g}=s,x=c(-31.8),C=ne-x;z("Atrio de concreto de la entrada",(x+ne)/(2*h),(R+B)/(2*u),C/h,(B-R)/u,0,"concrete");const D=c(3.6);z("Losetas grises bajo el pórtico",(ne-D/2)/h,J/u,D/h,(2*g+.36)/u,0,"tile");const U=b("Borde amarillo y rejilla frente al acceso");S(U,.065,.016,l(2.55),ne-c(2.5),.016,J,_.yellow);const I=E-c(1.6);S(U,.58,.018,2*g+.17,I,.014,J,_.stone);for(let It=0;It<9;It++)S(U,.021,.008,2*g+.11,I-.25+It*.062,.026,J,_.black);const W=.18,ee=E-c(2.6),k=J-g-.55,ve=Y-.05,Me=(It,Wt,St,at,be)=>z(It,(Wt+St)/(2*h),(at+be)/(2*u),(St-Wt)/h,(be-at)/u,W,"concrete");Me("Vereda elevada izquierda",ee,E,-l(19),k),Me("Vereda elevada derecha",ee,E,ve,l(19)),Me("Vereda elevada bajo el pórtico",E,F,ve,B);for(const[It,Wt]of[[-l(19),k],[ve,l(19)]])S(a,.18,W+.012,Wt-It,ee+.07,(W+.012)/2,(It+Wt)/2,_.yellow);for(const It of[k,ve])S(a,E-ee,.02,.12,(E+ee)/2,W+.008,It,_.yellow);const Oe=(F-c(.75))/h,Ye=(Y+(B-Y)*.57)/u;he(Oe,Ye,1.1,2.3,W),re(Oe,Ye,W,!0,!1,2.68),ce(Oe-.2,Ye+.72,W);for(const It of[.34,.82])xe((E-c(.75))/h,(Y+(B-Y)*It)/u,Math.PI/2,W)}{let k=function(Q,ge,Ge,rt,qe,it,Tt,zt,gn=!1){const on=S(E,c(ge),Ge,l(rt),c(qe),it,l(Tt),zt,gn);return on.name=Q,on},ve=function(Q,ge,Ge,rt,qe,it){const Tt=rt-Ge,zt=it-qe,gn=(Ge+rt)/2,on=(qe+it)/2;k(Q,.028,zt,Tt,ge,on,gn,U,!0);for(const an of[Ge,rt])k("Montante de mampara",.075,zt+.06,.065,ge+.018,on,an,ne);for(const an of[qe,it])k("Marco horizontal",.075,.065,Tt,ge+.018,an,gn,ne);k("Travesaño negro superior",.06,.048,Tt,ge+.026,it-.56,gn,ne);for(const an of[1.1,1.29])k("Franja ámbar del vidrio",.014,.064,Tt-.1,ge+.029,an,gn,g)},It=function(Q,ge){const Ge=(Q+ge)/2,rt=ge-Q;k("Mampara terraza R28",rt,2.74,.032,Ge,1.42,-5.03,Ye,!0);for(const qe of[Q,ge])k("Montante terraza R28",.055,2.86,.075,qe,1.43,-5.03,ne);for(const qe of[.06,2.22,2.79])k("Travesaño terraza R28",rt,.055,.075,Ge,qe,-5.03,ne);k("Franja naranja terraza R28",rt-.055,.075,.018,Ge,1.17,-4.995,g)},Ft=function(Q,ge,Ge,rt,qe,it,Tt,zt,gn=!1){return k(Q,et(rt-ge),it,je(qe-Ge),te((ge+rt)/2),Tt,ae((Ge+qe)/2),zt,gn)},Ht=function(Q,ge,Ge,rt,qe){const it=new Ot;return it.name=Q,it.position.set(c(ge),Ge,l(rt)),it.userData.campusAction=qe,E.add(it),it},Yt=function(Q,ge,Ge,rt){return Ht(Q,te(ge),0,ae(Ge),rt)},Cn=function(Q,ge,Ge,rt,qe){const it=new xi;ge.forEach(([gn,on],an)=>an?it.lineTo(c(te(gn)),-l(ae(on))):it.moveTo(c(te(gn)),-l(ae(on)))),it.closePath();const Tt=new Ni(it,{depth:Ge,bevelEnabled:!1}),zt=new We(Tt,qe);return zt.name=Q,zt.rotation.x=-Math.PI/2,zt.position.y=rt,zt.castShadow=zt.receiveShadow=!0,E.add(zt),zt},hi=function(Q,ge,Ge,rt){const qe=new Dn(ge,Ge,rt.length);qe.name=Q;for(let it=0;it<rt.length;it++){const[Tt,zt,gn,on,an,ii,qi=0]=rt[it];Zn.position.set(c(Tt),zt,l(gn)),Zn.scale.set(c(on),an,l(ii)),Zn.rotation.set(0,qi,0),Zn.updateMatrix(),qe.setMatrixAt(it,Zn.matrix)}return qe.instanceMatrix.needsUpdate=!0,qe.computeBoundingSphere(),qe.castShadow=qe.receiveShadow=!0,E.add(qe),qe},mn=function(Q,ge,Ge,rt,qe,it){const Tt=new We(ge,Ge);return Tt.name=Q,Tt.position.set(c(rt),qe,l(it)),Tt.castShadow=Tt.receiveShadow=!0,E.add(Tt),Tt},En=function(Q,ge,Ge=!1){k("Mesa rectangular de cafetería",.72,.065,1.12,Q,.76,ge,Ge?D:B);for(const it of[-.27,.27])for(const Tt of[-.46,.46])k("Pata metálica de mesa",.045,.72,.045,Q+it,.36,ge+Tt,ne);const rt=c(-52+Q),qe=l(3+ge);f.push({x0:rt-.46,x1:rt+.46,z0:qe-.46,z1:qe+.46});for(const it of[-1,1]){k("Asiento de silla",.38,.09,.38,Q+.74*it,.45,ge,D),Ht("Asiento cafetería",Q+.74*it,0,ge,{kind:"bench",title:"Sentarse · silla de cafetería",seatTop:.495,yaw:it>0?Math.PI/2:-Math.PI/2,range:1.2,priority:-1}),k("Respaldo de silla",.065,.37,.39,Q+.93*it,.68,ge,D);for(const Tt of[-.14,.14])for(const zt of[-.14,.14])k("Pata de silla",.032,.43,.032,Q+.74*it+Tt,.22,ge+zt,ne)}},Xn=function(Q,ge,Ge,rt,qe){k(Q,rt,.36,qe,ge,.23,Ge,C,!0),k("Base rojiza de banca",rt+.025,.08,qe+.025,ge,.04,Ge,x),k("Coronación rojiza de banca",rt+.09,.075,qe+.09,ge,.4125,Ge,x)};const E=b("Cafetería y caseta técnica",c(-52),0,l(3));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="CAFE-R18",E.userData.interiorRevision="CAFE-INTERIOR-R30";const F=Ae("#123b79",.96),R=Ae("#103366",.92),B=Ae("#898276",.96),Y=Ae("#b7b7ac",.87),ne=Ae("#242b30",.43,.52),J=Ae("#bfc4c5",.3,.72),g=Ae("#ce8d36",.57),x=Ae("#843f36",.8),C=Ae("#a39c90",.96),D=Ae("#bda078",.82);D.name="Madera cafetería",D.userData.senatiSurface="wood";const U=new Kn({color:"#a9c1bf",metalness:0,roughness:.21,transparent:!0,opacity:.24,depthWrite:!1,side:un,envMapIntensity:.8,clearcoat:.25});U.userData.senatiAuthored=!0;const I=Ae("#eeebe0",.9),W=Ae("#535753",.88),ee=new Mn({color:"#f0e5c7",emissive:"#fff0c8",emissiveIntensity:.65,roughness:.7});B.userData.senatiSurface="concrete",F.userData.senatiSurface="concrete",ne.userData.senatiSurface="metal",C.userData.senatiSurface="concrete",z("Cafetería · piso y paso lateral",-52,3,7.6,12.2,0,"road"),z("Cafetería · ampliación de planta R25",-54.575,2.05,9.95,7.96,0,"road"),z("Cafetería · terraza de concreto",-50.5,-5.65,10.1,6.5,0,"tile"),z("Salida posterior pasadizo R17",-55.05,7.55,1.75,2.3,0,"road"),z("Conexión posterior al patio R17",-54.8,9.18,1.95,1.05,0,"road"),k("Muro superior rugoso del edificio lateral",5.9,2.75,.34,-.55,6.5,5.68,B),k("Canto superior del edificio lateral",5.9,.25,.62,-.55,7.94,5.62,B);for(const Q of[-2.95,-.85,1.25,2.35])k("Pilar estructural izquierdo",.24,2.65,.48,Q,6.47,5.42,B),k("Viga estructural izquierda",1.72,.2,.36,Q+.62,5.44,5.4,B);for(const Q of[-1.9,.2,1.85])k("Vano oscuro retranqueado nivel superior",1.32,1.54,.055,Q,6.55,5.48,W);k("Techo bajo continuo del pasadizo",5.75,.16,2.25,-.38,2.8,4.39,Y);for(const Q of[-2.25,-.65,.95])k("Luz del pasadizo",.28,.035,.46,Q,2.7,4.36,ee);const Me=Ae("#a7282b",.78,.15);for(const Q of[1.75,2.15]){y(E,[c(Q),.1,l(5.31)],[c(Q),2.68,l(5.31)],.055,Me);for(const ge of[.55,1.75,2.45])k("Abrazadera contra incendios",.15,.085,.12,Q,ge,5.31,Me)}k("Gabinete rojo pasadizo",.48,.83,.19,1.25,1.15,5.3,Me),k("Visor gabinete pasadizo",.31,.55,.025,1.25,1.15,5.19,U);const Oe=T(E,`INFORMACIÓN
SEGURIDAD`,c(1),.68,c(.05),1.85,l(5.36),"#245184",Math.PI);Oe.name="Panel de avisos del pasadizo",k("Muro posterior de cafetería",.18,3.15,8.1,-7.64,1.575,-.95,W,!0),k("Muro lateral derecho azul",5.62,3.15,.18,-4.9,1.575,-5.03,F,!0);const Ye=new Kn({color:"#e0edef",roughness:.09,metalness:0,transparent:!0,opacity:.12,depthWrite:!1,side:un,clearcoat:.9});Ye.userData.senatiAuthored=!0;for(const[Q,ge]of[[-2.07,-.85],[-.8,.36],[.41,.76],[2.02,2.38]])It(Q,ge);k("Dintel acristalado terraza R28",4.51,.37,.12,.155,2.965,-5.03,R),k("Cristal superior de acceso terraza R28",1.26,.45,.032,1.39,2.54,-5.03,Ye);for(const Q of[.76,2.02])k("Jamba acceso terraza R28",.07,2.83,.1,Q,1.415,-5.03,ne,!0);k("Hoja abierta terraza R28",.78,2.2,.035,.34,1.14,-5.12,Ye);for(const Q of[-.05,.73])k("Marco hoja terraza R28",.045,2.24,.055,Q,1.14,-5.12,ne);for(const Q of[.04,2.24])k("Marco hoja terraza R28",.82,.045,.055,.34,Q,-5.12,ne);k("Franja hoja terraza R28",.75,.075,.018,.34,1.17,-5.095,g);const Wt=T(E,"SALIDA",.72,.23,c(1.39),2.69,l(-4.96),"#38674c",0);Wt.name="Salida sobre mampara terraza R28",Wt.material.userData.senatiAuthored=!0,k("Muro lateral del salón hacia pasillo",10.1,3.15,.18,-2.66,1.575,3.12,R,!0),k("Muro alto del corredor izquierdo",5,5.15,.3,-.05,2.575,5.65,B,!0),k("Zócalo azul del corredor",5.05,1.05,.34,-.05,.525,5.46,F);for(const Q of[-1.65,-.1,1.45]){k("Ventana lateral del corredor",1.25,1.34,.06,Q,1.83,5.44,U);for(const ge of[Q-.625,Q+.625])k("Marco lateral del corredor",.065,1.44,.085,ge,1.83,5.39,ne);for(const ge of[1.16,2.5])k("Marco horizontal lateral",1.28,.065,.085,Q,ge,5.39,ne)}const St=-4.93+406*7.96/642,at=.83,be=2.32;for(const[Q,[ge,Ge]]of[[-4.88,-3.45],[-3.39,St-at-.08],[St+at+.08,1.88],[1.94,3]].entries())ve("Mampara cafetería "+(Q+1),2.42,ge,Ge,.09,2.77);k("Jamba azul central",.18,2.91,.14,2.44,1.455,St-at-.07,F,!0),k("Inserto beige vertical de columna",.035,1.58,.1,2.545,1.25,St-at-.07,B),k("Jamba azul derecha",.27,2.91,.32,2.44,1.455,-5.02,F,!0),k("Jamba secundaria de acceso",.18,2.91,.14,2.44,1.455,St+at+.07,F,!0),k("Jamba azul izquierda del acceso",.28,2.91,.24,2.44,1.455,3.11,F,!0);const Qe=[];for(const Q of[-1,1]){const ge=new Ot;ge.name="Puerta corredera de acceso "+Q,ge.userData.photoReference="CAFETERIA-R13",E.add(ge);const Ge=St+Q*.43;S(ge,c(.045),2.5,l(.83),0,1.28,0,U);for(const rt of[-.415,.415])S(ge,c(.085),2.59,l(.048),0,1.29,l(rt),ne);for(const rt of[.035,2.54])S(ge,c(.085),.065,l(.86),0,rt,0,ne);for(const rt of[1.1,1.29])S(ge,c(.052),.058,l(.77),0,rt,0,g);S(ge,c(.12),.38,.045,c(.04),1.22,l(-Q*.31),J),ge.position.set(c(2.32),0,l(Ge+Q*.83)),Qe.push({g:ge,z:Ge,side:Q})}const mt={x0:c(-52+be-.05),x1:c(-52+be+.05),z0:l(3+St-at-.06),z1:l(3+St+at+.06)};let pt=1,ht=null,tt=!1;E.userData.updateDoors=(Q,ge)=>{var qe;const Ge=!ge||(ge.floor===void 0||ge.floor===0)&&Math.hypot((ge.x-c(-49.68))/h,(ge.z-l(3+St))/u)<2.05||!!((qe=ge==null?void 0:ge.peers)!=null&&qe.some(it=>it.floor===0&&Math.hypot((it.x-c(-49.68))/h,(it.z-l(3+St))/u)<2.05)),rt=ht===null?.03:Math.max(0,Math.min(.08,(Q-ht)/1e3));ht=Q,pt=Er.clamp(pt+(Ge?1:-1)*rt*2.7,0,1);for(const{g:it,z:Tt,side:zt}of Qe)it.position.z=l(Tt+zt*.83*pt);if(Ge&&tt){const it=f.indexOf(mt);it>=0&&f.splice(it,1),tt=!1}else!Ge&&pt<.03&&!tt&&(f.push(mt),tt=!0)},k("Carril superior puertas",.14,.075,3.24,2.31,2.67,St,ne),k("Dintel de acceso",.16,.12,1.68,2.46,2.8,St,ne),k("Umbral sin desnivel",.48,.024,1.55,2.43,.012,St,J),k("Marquesina azul frontal",.68,.78,10.55,2.69,3.1,.19,F),k("Techo y volado de cafetería",5.83,.2,10.66,.04,3.43,.19,R),k("Extensión posterior de cubierta R25",5.02,.2,8.28,-5.32,3.43,-.95,R),k("Sofito claro del volado",.94,.12,10.46,2.5,2.71,.19,Y),k("Remate superior azul",.73,.075,10.59,2.69,3.53,.19,R);for(const Q of[-4.77,4.72])k("Luminaria exterior de marquesina",.19,.29,.38,3.09,3.23,Q,B),k("Difusor luminaria exterior",.05,.2,.29,3.2,3.22,Q,ee);for(const Q of[-4.15,-2.1,.15,2.12,4.35])k("Luminaria bajo marquesina",.32,.035,.48,2.53,2.63,Q,ee);const Rt=document.createElement("canvas");Rt.width=2048,Rt.height=192;const lt=Rt.getContext("2d");lt.clearRect(0,0,2048,192),lt.textAlign="center",lt.textBaseline="middle",lt.font="700 126px Arial",lt.lineJoin="round",lt.lineWidth=8,lt.strokeStyle="#102346",lt.fillStyle="#e6e2d5",lt.strokeText("CAFETERÍA",760,100,900),lt.fillText("CAFETERÍA",760,96,900);const Xe=1300,Te=96,pe=69;lt.beginPath();for(let Q=0;Q<6;Q++){const ge=Q*Math.PI/3,Ge=Xe+pe*Math.cos(ge),rt=Te+pe*Math.sin(ge);Q?lt.lineTo(Ge,rt):lt.moveTo(Ge,rt)}lt.closePath(),lt.fill(),lt.strokeStyle="#17396d",lt.lineWidth=14,lt.lineCap="square",lt.beginPath(),lt.moveTo(Xe+pe*.45,Te-pe*.34),lt.lineTo(Xe-pe*.3,Te-pe*.34),lt.lineTo(Xe-pe*.42,Te-pe*.05),lt.lineTo(Xe+pe*.42,Te+pe*.05),lt.lineTo(Xe+pe*.3,Te+pe*.34),lt.lineTo(Xe-pe*.45,Te+pe*.34),lt.stroke(),lt.font="700 108px Arial",lt.fillStyle="#e6e2d5",lt.strokeStyle="#102346",lt.lineWidth=7,lt.strokeText("SENATI",1660,100,620),lt.fillText("SENATI",1660,96,620);const Re=new Vn(Rt);Re.colorSpace=xn;const M=new We(new In(l(10.2),.64),new Mn({map:Re,transparent:!0,depthWrite:!1,alphaTest:.08,roughness:.56,metalness:.35}));M.name="Letrero CAFETERÍA · isotipo · SENATI",M.position.set(c(3.043),3.1,l(.19)),M.rotation.y=Math.PI/2,E.add(M);const P=document.createElement("canvas");P.width=512,P.height=48;const X=P.getContext("2d");X.drawImage(Rt,0,0,512,48);const H=(se=X.getImageData(0,0,512,48))==null?void 0:se.data;if(H){let it=function(Tt,zt,gn,on){const an=[Tt,zt,0],ii=[gn,on,0],qi=[gn,on,-rt],yo=[Tt,zt,-rt];Q.push(...an,...ii,...qi,...an,...qi,...yo)};const Q=[],ge=l(10.2)/512,Ge=.64/48,rt=c(.055),qe=(Tt,zt)=>Tt>=0&&Tt<512&&zt>=0&&zt<48&&H[(zt*512+Tt)*4+3]>110;for(let Tt=0;Tt<48;Tt++)for(let zt=0;zt<512;zt++)if(qe(zt,Tt)){const gn=zt*ge-l(10.2)/2,on=gn+ge,an=.32-Tt*Ge,ii=an-Ge;qe(zt-1,Tt)||it(gn,ii,gn,an),qe(zt+1,Tt)||it(on,an,on,ii),qe(zt,Tt-1)||it(gn,an,on,an),qe(zt,Tt+1)||it(on,ii,gn,ii)}if(Q.length){const Tt=new Qt;Tt.setAttribute("position",new Vt(Q,3)),Tt.computeVertexNormals();const zt=new We(Tt,new Mn({color:"#c7c5bb",roughness:.65,side:un}));zt.name="Relieve tridimensional de letras cafetería",zt.position.copy(M.position),zt.position.x+=rt,zt.rotation.y=Math.PI/2,zt.castShadow=!0,E.add(zt),M.position.x+=rt+.002}}for(const Q of[-3.15,-.05]){const ge=k("Cubierta inclinada posterior",4.25,.12,3.2,-.62,4.02,Q,R);ge.rotation.x=.27;const Ge=new xi;Ge.moveTo(-l(1.55),0),Ge.lineTo(l(1.55),0),Ge.lineTo(l(1.55),.84),Ge.closePath();const rt=new We(new Ni(Ge,{depth:c(.1),bevelEnabled:!1}),B);rt.rotation.y=Math.PI/2,rt.position.set(c(1.48),3.48,l(Q)),E.add(rt),rt.name="Tímpano metálico de cubierta";for(let it=0;it<15;it++){const Tt=-1.45+it*.2,zt=(1.55-Tt)*.27;k("Nervadura de tímpano",.035,zt,.038,1.59,3.48+zt/2,Q+Tt,ne)}const qe=k("Remate azul de cubierta",.14,.13,3.25,1.57,4.02,Q,F);qe.rotation.x=.27}const O=E.children.length,K=f.length,oe={width:9.95,depth:7.96,xMin:-7.55,xMax:2.4,zMin:-4.93,zMax:3.03,reference:{left:34,right:838,top:4,bottom:646},stoolCount:6,entranceZ:St};E.userData.interiorDimensions=oe;const te=Q=>oe.xMin+(Q-34)*oe.width/804,ae=Q=>oe.zMax-(Q-4)*oe.depth/642,et=Q=>Q*oe.width/804,je=Q=>Q*oe.depth/642,ut=Ae("#746c63",.88),ot=Ae("#eeeae4",.76),_t=Ae("#171717",.12,.14),wt=Ae("#b9b5ac",.56),nt=Ae("#be9867",.52),Et=Ae("#c7c7c4",.23,.72),st=Ae("#242724",.48,.3),kt=Ae("#a53235",.72),Mt=new Mn({color:"#f3f4ef",emissive:"#ffffff",emissiveIntensity:1.4,roughness:.55}),Se=new Kn({color:"#dbe8ea",roughness:.075,transparent:!0,opacity:.13,depthWrite:!1,side:un,clearcoat:.9});for(const Q of[_t,Se,Et,wt,ut,ot,nt,st])Q.userData.senatiAuthored=!0;const gt=Ae("#988a7b",.78),ft=Ae("#c2bfb4",.66),yt=Ae("#131719",.25,.28),vt=Ae("#383e40",.3,.36);for(const Q of[gt,ft,yt,vt])Q.userData.senatiAuthored=!0;k("Revestimiento interior posterior",.035,2.9,7.96,-7.525,1.45,-.95,ut),k("Revestimiento interior lateral",9.95,2.9,.035,-2.575,1.45,-4.925,ut),k("Revestimiento interior lateral terraza",5.48,2.9,.035,-4.81,1.45,3.015,ut),k("Cielo raso blanco cafetería",9.95,.09,7.96,-2.575,2.98,-.95,ot);const tn=document.createElement("canvas");tn.width=tn.height=256;const dn=tn.getContext("2d");dn.fillStyle="#ded8cc",dn.fillRect(0,0,256,256),dn.strokeStyle="#a9a397",dn.lineWidth=2,dn.strokeRect(1,1,254,254);for(let Q=0;Q<90;Q++)dn.fillStyle=Q%2?"rgba(255,255,255,.045)":"rgba(50,45,40,.025)",dn.fillRect(Q*37%256,Q*71%256,4,3);const qt=new Vn(tn);qt.colorSpace=xn,qt.wrapS=qt.wrapT=Qn,qt.repeat.set(c(oe.width)/.6,l(oe.depth)/.6);const bn=new Kn({map:qt,roughness:.13,metalness:.02,clearcoat:.85,clearcoatRoughness:.1,envMapIntensity:1,bumpMap:qt,bumpScale:.001});bn.userData.senatiAuthored=!0;const Ln=new We(new In(c(oe.width),l(oe.depth)),bn);Ln.name="Cerámica pulida interior R24",Ln.rotation.x=-Math.PI/2,Ln.position.set(c(-2.575),.035,l(-.95)),Ln.receiveShadow=!0,E.add(Ln);const Ki=Q=>330-(Q-150)*30/380,On=Q=>386-(Q-150)*32/380,yi=[[34,330],[150,330],[530,300],[530,354],[160,On(160)],[160,484],[34,484]];Cn("Encimera negra principal",yi,.075,1,_t),Cn("Mostrador de atención",[[150,337],[523,307],[523,332],[150,365]],.9,0,wt),Ft("Retorno angular de barra",34,337,144,464,.9,.45,wt,!0),Cn("Faldón negro bajo encimera",[[150,On(150)-10],[530,344],[530,354],[150,On(150)]],.17,.83,yt),Cn("Faldón negro lateral R30",[[523,300],[530,300],[530,354],[523,355]],.17,.83,yt),Ft("Faldón negro retorno",34,474,160,484,.17,.915,yt),Ft("Faldón exterior retorno R30",150,386,160,484,.17,.915,yt),Cn("Zócalo negro barra",[[150,337],[523,307],[523,332],[150,365]],.085,.005,st);for(let Q=150;Q<530;Q+=19){const ge=Math.min(Q+19,530);f.push({x0:c(-52+te(Q)),x1:c(-52+te(ge)),z0:l(3+ae(On(Q))),z1:l(3+ae(Ki(ge)))})}f.push({x0:c(-52+te(34)),x1:c(-52+te(160)),z0:l(3+ae(484)),z1:l(3+ae(330))}),oe.barOutline=yi,oe.barSlope=(On(530)-On(150))*je(1)/et(380),Ft("Columna estructural interior R24",465,108,515,159,2.94,1.47,gt,!0),Ft("Revestimiento claro columna",464,107,516,160,1.12,.56,ft);const ti=new We(new vn(.075,.075,.39,14),kt);ti.name="Extintor interior",ti.position.set(c(te(495)),.78,l(ae(167))),E.add(ti),k("Cabezal extintor",.1,.065,.11,te(495),1,ae(167),st),T(E,"EXTINTOR",.4,.2,c(te(495)),1.45,l(ae(161)),"#a53235",Math.PI).name="Señal extintor interior",T(E,"SALIDA",l(.58),.22,c(2.29),2.73,l(-1.9-St),"#376b4a",-Math.PI/2).name="Señal SALIDA interior R25";for(const Q of[140,350,570,750])for(const ge of[125,330,550]){k("Luminaria rectangular de techo",.55,.08,.36,te(Q),2.89,ae(ge),Et);for(const Ge of[-.1,.1])k("Difusor blanco de techo",.44,.035,.12,te(Q),2.832,ae(ge)+Ge,Mt)}for(const[Q,ge,Ge]of[[220,210,2],[650,450,2.8]]){const rt=new Cr("#fff4e3",Ge,6.5,2);rt.position.set(c(te(Q)),2.72,l(ae(ge))),rt.name="Luz interior cafetería R28",E.add(rt)}const bi=new Cr("#f5f2df",15,9,2);bi.position.set(c(.85),2.2,l(2.65)),bi.name="Luz natural desde terraza R28",E.add(bi),Yt("Atención cafetería",537,389,{kind:"vending",machine:"cafe",title:"Menú de cafetería",range:1.25,priority:-3});const Xi=[],ni=[],Ei=[],Zn=new fn,ai=[190,257,324,391,458].map(Q=>[Q,On(Q)+29]);ai.push([90,511]),oe.stools=ai.map(([Q,ge])=>({x:te(Q),z:ae(ge)}));for(const[Q,[ge,Ge]]of ai.entries()){const rt=te(ge),qe=ae(Ge),it=Q===5?0:Math.atan(oe.barSlope),Tt=ni.length,zt=Xi.length,gn=Ei.length;for(const on of[-.18,.18])for(const an of[-.18,.18])ni.push([rt+on,.36,qe+an,.025,.72,.025]);for(const on of[-.19,.19])ni.push([rt,.29,qe+on,.4,.028,.028]);for(const on of[-.19,.19])ni.push([rt+on,.29,qe,.028,.028,.4]);for(const on of[-.18,.18])ni.push([rt+on,.91,qe-.22,.032,.4,.032]);Xi.push([rt,.75,qe,.45,.065,.45]),Ei.push([rt,1.005,qe-.22,1,1,1]);for(const on of[...ni.slice(Tt),...Xi.slice(zt),...Ei.slice(gn)]){const an=on[0]-rt,ii=on[2]-qe;on[0]=rt+Math.cos(it)*an+Math.sin(it)*ii,on[2]=qe-Math.sin(it)*an+Math.cos(it)*ii,on[6]=it}Ht("Taburete alto R29 "+(Q+1),rt,0,qe,{kind:"bench",title:"Sentarse · taburete de cafetería",seatTop:.7825,yaw:Math.PI+it,range:.92,priority:0}),f.push({x0:c(-52+rt-.24),x1:c(-52+rt+.24),z0:l(3+qe-.25),z1:l(3+qe+.24)})}hi("Taburetes R24 · tubos y reposapiés",v,st,ni),hi("Taburetes R24 · asientos",new vn(.5,.5,1,20),nt,Xi);const zn=new xi;zn.moveTo(-.195,-.115),zn.lineTo(.195,-.115),zn.quadraticCurveTo(.205,-.115,.205,-.095),zn.lineTo(.205,.12),zn.quadraticCurveTo(.205,.135,.185,.135),zn.lineTo(-.185,.135),zn.quadraticCurveTo(-.205,.135,-.205,.115),zn.lineTo(-.205,-.095),zn.quadraticCurveTo(-.205,-.115,-.195,-.115);for(const Q of[-.045,.015,.075]){const ge=new co;ge.moveTo(.045,Q-.012),ge.lineTo(.153,Q-.012),ge.lineTo(.153,Q+.012),ge.lineTo(.045,Q+.012),ge.closePath(),zn.holes.push(ge)}const Ys=new Ni(zn,{depth:.026,bevelEnabled:!0,bevelSize:.008,bevelThickness:.006,bevelSegments:1,steps:1});Ys.translate(0,0,-.013),hi("Taburetes R24 · respaldos ranurados",Ys,nt,Ei);const bt=[[],[],[],[]],Gt=[Ae("#a74a35",.73),Ae("#c2ba87",.75),Ae("#75945d",.74),Ae("#a8c4d1",.58)];for(const[Q,[ge,Ge]]of[[90,190],[212,312],[334,445]].entries()){const rt=(ge+Ge)/2,qe=te(rt),it=et(Ge-ge);ae(91);const Tt=ae(83),zt=ae(13),gn=zt-Tt;k("Refrigerador vertical R24 "+Q,it,2.02,.08,qe,1.01,zt-.04,st);for(const an of[-1,1])k("Costado de refrigerador",.065,2.02,gn,qe+an*(it-.065)/2,1.01,(zt+Tt)/2,st);for(const an of[.075,1.945])k("Remate refrigerador",it,.15,gn,qe,an,(zt+Tt)/2,st);f.push({x0:c(-52+qe-it/2),x1:c(-52+qe+it/2),z0:l(3+Tt-.06),z1:l(3+zt)}),k("Interior refrigerador",it-.13,1.63,.035,qe,1.04,zt-.1,Et),k("Puerta acristalada refrigerador",it-.14,1.64,.025,qe,1.04,Tt-.025,Se);for(const an of[-it/2+.045,it/2-.045])k("Marco vertical refrigerador",.055,1.74,.055,qe+an,1.04,Tt-.04,st);k("Franja superior refrigerador",it-.08,.24,.06,qe,1.88,Tt-.04,Q===0?kt:st);const on=T(E,Q===0?"BEBIDAS":Q===1?"REFRIGERADOS":"PRODUCTOS",it-.16,.14,c(qe),1.88,l(Tt-.081),Q===0?"#a53235":"#303635",Math.PI);on.name="Rótulo refrigerador R29 "+Q,on.material.userData.senatiAuthored=!0;for(let an=0;an<4;an++){const ii=.36+an*.38;k("Estante refrigerador",it-.17,.035,gn-.15,qe,ii,(zt+Tt)/2,Et);for(let qi=0;qi<6;qi++){if(Q!==0&&(qi+an)%3===0)continue;const yo=qe+(qi-2.5)*(it-.28)/6;bt[(an+qi+Q)%4].push([yo,ii+.115,Tt+.18,.082,.19,.082]),k("Tapa bebida R28",.045,.035,.045,yo,ii+.225,Tt+.18,st)}}k("Tira LED refrigerador",it-.15,.025,.035,qe,1.77,Tt-.06,Mt)}for(const[Q,ge,Ge,rt]of[[63,162,"drink","#51686e"],[202,342,"snack","#607577"]]){Ft("Expendedora "+Ge,Q,216,ge,270,.66,.33,Ae(rt,.82),!0),Ft("Base vitrina baja "+Ge,Q+4,220,ge-4,266,.055,.7,Et),Ft("Tapa acristalada vitrina "+Ge,Q+4,220,ge-4,266,.035,.99,Se);for(const qe of[220,266])Ft("Frente acristalado vitrina "+Ge,Q+4,qe,ge-4,qe+2,.28,.85,Se);for(const qe of[Q+4,ge-6])Ft("Lateral acristalado vitrina "+Ge,qe,220,qe+2,266,.28,.85,Se);for(let qe=0;qe<4;qe++)bt[qe].push([te(Q+(qe+1)*(ge-Q)/5),.78,ae(245),.12,.13,.12]);Yt("Comprar en expendedora "+Ge,(Q+ge)/2,292,{kind:"vending",machine:Ge,title:Ge==="drink"?"Vitrina de bebidas":"Vitrina de snacks",range:1.1,priority:-2})}{const Q=Se.clone();Q.opacity=.24,Q.userData.senatiAuthored=!0;const ge=te(98),Ge=ae(385),rt=.76,qe=.48;k("Vitrina de sobremesa R30 · base",rt,.07,qe,ge,1.11,Ge,yt),k("Vitrina de sobremesa R30 · cubierta",rt,.035,qe,ge,1.61,Ge,Q);for(const it of[-rt/2,rt/2]){k("Cristal lateral sobremesa R30",.022,.46,qe,ge+it,1.36,Ge,Q);for(const Tt of[-qe/2,qe/2])k("Perfil sobremesa R30",.027,.49,.027,ge+it,1.36,Ge+Tt,vt)}for(const it of[-qe/2,qe/2])k("Cristal frontal sobremesa R30",rt,.46,.022,ge,1.36,Ge+it,Q);for(const it of[1.2,1.4]){k("Estante sobremesa R30",rt-.06,.018,qe-.07,ge,it,Ge,Q);for(let Tt=0;Tt<3;Tt++)k("Bandeja sobremesa R30",.18,.022,.27,ge+(Tt-1)*.23,it+.025,Ge,Et),k("Producto sobremesa R30",.13,.075,.16,ge+(Tt-1)*.23,it+.07,Ge,Gt[(Tt+1)%4])}for(const[it,Tt]of["#a64c32","#cba54b","#e1d6b9"].entries()){const zt=new We(new vn(.032,.039,.15,12),Ae(Tt,.65));zt.name="Condimento de servicio R30",zt.position.set(c(te(110+it*9)),1.15,l(ae(452))),E.add(zt)}}const Ut=te(615),Zt=ae(202),nn=et(150),pn=je(74);Ft("Vitrina refrigerada principal · base",540,165,690,239,.44,.22,Et,!0),k("Zócalo vitrina principal",nn-.05,.1,pn-.06,Ut,.055,Zt,st);for(const Q of[.12,.22,.32,.42])k("Moldura horizontal inox vitrina R28",nn+.02,.022,.045,Ut,Q,Zt-pn/2-.015,J);for(const Q of[.14,.25,.36])for(const ge of[-1,1])k("Moldura lateral inox vitrina R28",.035,.022,pn,Ut+ge*nn/2,Q,Zt,J);const hn=[[-.5,.46],[-.5,.86],[-.45,1],[-.36,1.12],[-.2,1.21],[.02,1.25],[.5,1.25]],Tn=[],fi=[];for(let Q=0;Q<hn.length;Q++){const[ge,Ge]=hn[Q],rt=Zt+ge*pn;if(Tn.push(c(Ut-nn/2),Ge,l(rt),c(Ut+nn/2),Ge,l(rt)),Q){const qe=Q*2;fi.push(qe-2,qe-1,qe,qe-1,qe+1,qe)}}const Pn=new Qt;Pn.setAttribute("position",new Vt(Tn,3)),Pn.setIndex(fi),Pn.computeVertexNormals();const Je=Se.clone();Je.color.set("#b7cbd1"),Je.opacity=.38,Je.roughness=.12,Je.userData.senatiAuthored=!0;const Bt=new We(Pn,Je);Bt.name="Cristal curvo real vitrina R24",E.add(Bt);for(const Q of[Ut-nn/2,Ut+nn/2]){const ge=new xi;for(const[rt,[qe,it]]of hn.entries())rt?ge.lineTo(-l(qe*pn),it-.46):ge.moveTo(-l(qe*pn),it-.46);ge.lineTo(-l(pn/2),0),ge.closePath();const Ge=new We(new vo(ge),Je);Ge.rotation.y=Math.PI/2,Ge.position.set(c(Q),.46,l(Zt)),Ge.name="Lateral transparente vitrina",E.add(Ge);for(let rt=1;rt<hn.length;rt++){const[qe,it]=[hn[rt-1],hn[rt]];y(E,[c(Q),qe[1],l(Zt+qe[0]*pn)],[c(Q),it[1],l(Zt+it[0]*pn)],.018,st)}}k("Fondo vitrina principal",nn,.74,.055,Ut,.81,Zt+pn/2,Se);for(const Q of[-1,1])k("Perfil metálico trasero vitrina R28",.035,.78,.035,Ut+Q*(nn/2-.025),.82,Zt+pn/2,vt);for(const Q of[.57,.87]){k("Estante vitrina curva",nn-.12,.018,pn-.18,Ut,Q,Zt,Se),k("Canto metálico estante vitrina R28",nn-.1,.026,.035,Ut,Q,Zt-pn/2+.09,Et);for(let ge=0;ge<4;ge++){const Ge=Ut+(ge-1.5)*.31;k("Bandeja exposición vitrina R28",.23,.025,.2,Ge,Q+.025,Zt-.08,Et),ge%2===0&&k("Alimento exhibido R28",.17,.075,.14,Ge,Q+.075,Zt-.08,Gt[ge%4])}}k("Iluminación interna vitrina",nn-.15,.035,.045,Ut,1.19,Zt+.15,Mt),Yt("Consultar vitrina refrigerada R25",615,272,{kind:"vending",machine:"cafe",title:"Vitrina · menú virtual",range:1,priority:-2});for(let Q=0;Q<4;Q++)hi("Productos instanciados R25 "+Q,new vn(.5,.5,1,10),Gt[Q],bt[Q]);for(const Q of[265,330]){const ge=(Ki(Q)+On(Q))/2,Ge=new We(new vn(.055,.045,.095,14),ot);Ge.name="Taza sobre barra",Ge.position.set(c(te(Q)),1.13,l(ae(ge))),E.add(Ge),k("Plato sobre barra",.16,.018,.16,te(Q),1.085,ae(ge),ot)}const Xt=(Ki(480)+On(480))/2;k("Caja de atención",.3,.13,.31,te(480),1.14,ae(Xt),st),k("Pantalla caja",.25,.24,.06,te(480),1.3,ae(Xt-9),Et);for(const Q of[140,262,389])T(E,"MENÚ VIRTUAL",.78,.28,c(te(Q)),2.48,l(2.96),"#393937",Math.PI).name="Menú sobre refrigeradores R25";const sn=E.children.slice(O),jt=new Ot;jt.name="Interior cafetería R27 · orientación del plano",jt.position.z=l(-1.9),jt.scale.z=-1,jt.userData.photoReference="CAFETERIA-R13",E.add(jt);for(const Q of sn)jt.add(Q),((ke=Q.userData.campusAction)==null?void 0:ke.yaw)!==void 0&&(Q.userData.campusAction.yaw=Math.PI-Q.userData.campusAction.yaw);const rn=Q=>l(4.1)-Q;for(let Q=K;Q<f.length;Q++){const ge=f[Q],Ge=rn(ge.z1),rt=rn(ge.z0);ge.z0=Ge,ge.z1=rt}oe.stools=oe.stools.map(Q=>({x:Q.x,z:-1.9-Q.z})),oe.referenceOrientation="north-negative-z",Ht("Avisos del pasadizo",.25,0,4.85,{kind:"info",title:"Información del pasadizo",body:"Avisos de cafetería y seguridad. Consulta los canales oficiales.",range:1.05,priority:-2}),new vn(.51,.51,.1,16),new vn(.045,.045,.75,10);const Wn=Ae("#804e43",.94);Wn.userData.senatiSurface="concrete",k("Pavimento rojizo de descanso",1.3,.035,3.3,4.05,.018,-6.45,Wn),k("Pavimento rojizo de descanso · segundo tramo",2.1,.035,3.4,4.45,.018,-9.52,Wn),Xn("Murete frontal de terraza · piedra",4.95,-6.45,.55,3.3),Xn("Giro angular de banca",5.35,-8.1,1.35,.55),Xn("Banca continua derecha",5.75,-9.52,.55,2.84),Xn("Retorno lateral del murete",3.48,-10.95,4.54,.55);for(const Q of[-5.25,-6.3,-7.35])Ht("Banca arquitectónica R17",4.95,0,Q,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});for(const Q of[-8.85,-9.85])Ht("Banca arquitectónica R17",5.75,0,Q,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});Ht("Banca arquitectónica R17",3.15,0,-10.95,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:Math.PI,range:1.2});for(const[Q,[ge,Ge]]of[[-4,St-1],[St+1,-.5]].entries())if(!(Ge<=ge)){k(Q===0?"Base azul bajo baranda del ventanal":"Base azul bajo baranda · segundo tramo",.37,.26,Ge-ge,3.48,.13,(ge+Ge)/2,F,!0);for(const rt of[ge+.035,Ge-.035])k("Poste acero inoxidable",.045,.69,.045,3.48,.605,rt,J);k("Pasamanos de acero inoxidable",.07,.06,Ge-ge,3.48,.97,(ge+Ge)/2,J)}for(const Q of[.18,2.68])for(const ge of[-6.6,-9.2])En(Q,ge,!0);for(const[Q,ge,Ge]of[[1.43,-7.9,3.2],[-.55,-8,2.2]]){k("Mástil de sombrilla",.055,2.35,.055,Q,1.175,ge,ne);const rt=[-Ge/2,0,-Ge/2,Ge/2,0,-Ge/2,Ge/2,0,Ge/2,-Ge/2,0,Ge/2,0,.4,0],qe=new Qt;qe.setAttribute("position",new Vt(rt,3)),qe.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]),qe.computeVertexNormals();const it=new We(qe,new Mn({color:"#e7e2d1",roughness:.96,side:un}));it.name="Sombrilla cuadrangular crema",it.position.set(c(Q),2.35,l(ge)),it.castShadow=!0,E.add(it);for(const Tt of[-1,1])for(const zt of[-1,1])y(E,[c(Q),2.48,l(ge)],[c(Q+Tt*Ge/2),2.35,l(ge+zt*Ge/2)],.018,ne);mn("Remate superior de sombrilla",new vi(.05,8,6),I,Q,2.8,ge)}k("Jardinera rectangular integrada",.8,.025,1.1,6.1,.016,-5.05,Ae("#77664d",.96));const Di=new Dn(m,_.leaf,22),Bn=new fn;for(let Q=0;Q<22;Q++)Bn.position.set(c(6.1+(Q%4-1.5)*.16),.11+Q%3*.04,l(-5.5+Math.floor(Q/4)*.18)),Bn.scale.set(.12,.13,.12),Bn.updateMatrix(),Di.setMatrixAt(Q,Bn.matrix);Di.instanceMatrix.needsUpdate=!0,E.add(Di);for(const[Q,ge,Ge]of[[3.1,4.15,.66],[5.1,3.8,.62]])k("Marco de registro técnico",Ge,.016,.58,Q,.009,ge,ne),k("Tapa de registro técnico",Ge-.06,.018,.52,Q,.017,ge,B);k("Jardinera pequeña de la terraza",.65,.32,.93,3.62,.16,-5.25,x,!0);for(let Q=0;Q<6;Q++){const ge=new We(m,_.leaf);ge.name="Vegetación de jardinera cafetería",ge.position.set(c(3.62+(Q%2-.5)*.24),.45+Q%3*.035,l(-5.58+Q*.13)),ge.scale.set(.16,.22,.13),E.add(ge)}for(const Q of[-4.82,-4.29])k("Papelera azul frente a cafetería",.37,.66,.38,3.03,.33,Q,F,!0)}{let x=function(St,at,be,Qe,mt,pt,ht,tt,Rt=!1){const lt=S(E,c(at),be,l(Qe),c(mt),pt,l(ht),tt,Rt);return lt.name=St,lt},Ye=function(St,at,be,Qe,mt,pt,ht,tt="center"){const Rt=document.createElement("canvas");Rt.width=2048,Rt.height=Math.round(2048*Qe/be);const lt=Rt.getContext("2d");lt.clearRect(0,0,Rt.width,Rt.height),lt.font="900 "+Math.round(Rt.height*ht)+"px Arial",lt.textAlign=tt,lt.textBaseline="middle";const Xe=tt==="left"?42:Rt.width/2,Te=Rt.height/at.length;for(const[M,P]of at.entries()){const X=Te*(M+.5);lt.fillStyle="#142741",lt.fillText(P,Xe+13,X+17,Rt.width-85),lt.fillStyle="#a7a393",lt.fillText(P,Xe+6,X+8,Rt.width-85),lt.fillStyle="#eee8d6",lt.fillText(P,Xe,X,Rt.width-85)}const pe=new Vn(Rt);pe.colorSpace=xn;const Re=new We(new In(l(be),Qe),new Hn({map:pe,transparent:!0,alphaTest:.08,depthWrite:!1}));Re.name=St,Re.rotation.y=Math.PI/2,Re.position.set(c(.43),pt,l(mt)),E.add(Re)};const E=b("Escuela de Administración Industrial",c(-47.2),0,l(15.8));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="ADMIN-R14";const F=Ae("#00469b",.88),R=Ae("#103478",.84);Ae("#8d8273",.94);const B=Ae("#9fa7a9",.38,.65),Y=Ae("#e7e2cf",.54,.12),ne=Ae("#b31d29",.52,.15),J=Ae("#20242a",.67),g=Ae("#557d9b",.61,.15);z("Administración · vereda local",-50,15.8,8.8,12.2,0,"road");const C=[[-5.5,0],[5.5,0],[4.28,5.4],[4.15,6.18],[-4.62,6.18],[-4.72,5.78],[-5.36,5.42]],D=new xi;C.forEach(([St,at],be)=>be?D.lineTo(l(St),at):D.moveTo(l(St),at)),D.closePath();const U=new Ni(D,{depth:c(.42),bevelEnabled:!1}),I=new We(U,F);I.name="Muro azul principal trapezoidal",I.rotation.y=Math.PI/2,I.castShadow=I.receiveShadow=!0,E.add(I),f.push({x0:c(-47.2),x1:c(-46.78),z0:l(10.3),z1:l(21.3)}),x("Zócalo azul inferior",.44,.12,10.85,.2,.06,0,R);const W=new xi;for(let St=0;St<6;St++){const at=St*Math.PI/3,be=l(.57*Math.cos(at)),Qe=.57*Math.sin(at);St?W.lineTo(be,Qe):W.moveTo(be,Qe)}W.closePath();const ee=new We(new Ni(W,{depth:.075,bevelEnabled:!1}),Y);ee.name="Isotipo SENATI en relieve",ee.rotation.y=Math.PI/2,ee.position.set(c(.425),4.96,l(3.04)),ee.castShadow=!0,E.add(ee);const k=document.createElement("canvas");k.width=k.height=256;const ve=k.getContext("2d");ve.clearRect(0,0,256,256),ve.strokeStyle="#123478",ve.lineWidth=22,ve.lineCap="square",ve.lineJoin="miter",ve.beginPath();for(const[St,[at,be]]of[[190,76],[87,76],[65,117],[181,137],[159,180],[66,180]].entries())St?ve.lineTo(at,be):ve.moveTo(at,be);ve.stroke();const Me=new Vn(k);Me.colorSpace=xn;const Oe=new We(new In(l(1.1),1.1),new Hn({map:Me,transparent:!0,alphaTest:.08,depthWrite:!1}));Oe.name="Marca azul del isotipo",Oe.rotation.y=Math.PI/2,Oe.position.set(c(.425)+.079,4.96,l(3.04)),E.add(Oe),Ye("Texto SENATI",["SENATI"],3.1,.67,3.04,3.92,.81),Ye("Texto Escuela de Administración Industrial",["Escuela de","Administración","Industrial"],5.55,2,-1.3,4.68,.29,"left"),x("Hueco oscuro bajo toldo",.045,.56,2.52,.435,2.15,1.9,J);for(const St of[.95,1.9,2.85])x("Marco de ventana bajo toldo",.065,.59,.055,.46,2.15,St,R);const It=x("Toldo azul inclinado",.75,.14,2.73,.82,2.48,1.9,g);It.rotation.z=-.17;for(const St of[.65,1.9,3.15])y(E,[c(.45),1.77,l(St)],[c(1.16),2.42,l(St)],.055,R);x("Gabinete rojo de extintor",.25,.87,.5,.55,1.15,-3.72,ne),x("Hueco negro del gabinete",.025,.67,.35,.687,1.15,-3.72,J);const Wt=new We(new vn(.09,.09,.47,12),ne);Wt.name="Extintor de la escuela",Wt.position.set(c(.7),1.12,l(-3.72)),E.add(Wt),x("Etiqueta del extintor",.03,.16,.14,.79,1.19,-3.72,Y),x("Visor transparente del gabinete",.018,.68,.36,.81,1.15,-3.72,new Kn({color:"#c9d7df",roughness:.27,transparent:!0,opacity:.18,depthWrite:!1}));for(const St of[-3.72,-4.15])x("Placa de seguridad",.03,.3,.22,.45,2.13,St,Y);x("Placa eléctrica lateral",.035,.37,.34,.45,2.34,4.32,B),x("Murete azul hacia cafetería",.43,.79,1.62,.2,.395,-6.28,F,!0),x("Remate del murete",.47,.06,1.66,.2,.82,-6.28,R);for(const St of[.95,2.25,3.5])y(E,[c(St),0,l(5.82)],[c(St),.94,l(5.82)],.036,B);y(E,[c(.95),.94,l(5.82)],[c(3.5),.94,l(5.82)],.044,B);for(const St of[2.3,-1.9])y(E,[c(-.12),6.16,l(St)],[c(-.12),6.96,l(St)],.035,B),x("Foco sobre fachada",.27,.18,.36,.02,6.98,St,J),x("Difusor de foco",.025,.12,.27,.17,6.97,St,Y)}{let I=function(Te,pe,Re,M,P,X,H,O,K=!1){const[oe,te]=U(P,H),ae=S(E,c(pe),Re,l(M),oe,X,te,O,K);return ae.name=Te,ae},W=function(Te,pe,Re=.035,M=g){const[P,X]=U(Te[0],Te[2]),[H,O]=U(pe[0],pe[2]);return y(E,[P,Te[1],X],[H,pe[1],O],Re,M)},ee=function(Te,pe,Re,M,P,X,H,O="#245583",K=Math.PI){const[oe,te]=U(P,H),ae=T(E,pe,l(Re),M,oe,X,te,O,K);return ae.name=Te,ae},k=function(Te,pe,Re,M,P,X){I(Te+" marco",P,X+.09,.065,pe,M,Re,B),I(Te+" vidrio",P-.08,X,.025,pe,M,Re-.048,D);for(let H=-P/2+.2;H<P/2;H+=.43)I("Montante ventana alta",.034,X,.035,pe+H,M,Re-.068,B)},mt=function(Te,pe,Re){for(let M=0;M<9;M++){const P=Re+(M+1)*It;I(Te+" · peldaño "+(M+1),Oe,P,Ye,Me,P/2,pe+(M+.5)*Ye,ne),I("Nariz de peldaño",Oe,.026,.045,Me,P+.009,pe+M*Ye+.025,J)}d.push({stairs:!0,x:c(Me),z:l(pe+9*Ye/2),rot:Math.PI,w:c(Oe),run:l(9*Ye),low:Re,high:Re+9*It})},pt=function(Te,pe,Re,M){I(Te,Oe,M,Re-pe,Me,M/2,(pe+Re)/2,R),d.push({x0:c(Me-Oe/2),x1:c(Me+Oe/2),z0:l(pe),z1:l(Re),y:M})};const E=b("Patio interior junto a cafetería",c(-51.35),0,l(15.4));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="PATIO-R15";const F=Ae("#888078",.96),R=Ae("#b8b4aa",.93),B=Ae("#343a3c",.84),Y=Ae("#00469b",.88),ne=Ae("#e6ac25",.81),J=Ae("#783d33",.81),g=Ae("#aab2b6",.36,.65),x=Ae("#e5e1d5",.84);Ae("#776752",.98);const C=Ae("#4b773e",.94);F.userData.senatiSurface="concrete",R.userData.senatiSurface="concrete";const D=new Kn({color:"#607b83",roughness:.26,metalness:0,transparent:!0,opacity:.65,depthWrite:!1}),U=(Te,pe)=>[c(Te+51.35),l(pe-15.4)];z("Patio R15 · pavimento de concreto",-51.6,15.35,8,11.6,0,"road"),z("Acceso al patio R15",-51.35,9.65,5.9,2.2,0,"road"),I("Muro alto derecho de concreto",.25,5.8,10.9,-55.43,2.9,15.6,F,!0),I("Revestimiento interior del muro azul",.08,5.55,10.3,-47.29,2.775,15.75,F),I("Muro posterior izquierdo",3.48,5.68,.25,-49.08,2.84,21.08,F,!0),I("Muro posterior derecho",2.84,5.68,.25,-54,2.84,21.08,F,!0),I("Dintel posterior",1.76,3.16,.25,-51.72,4.1,21.08,F),z("Umbral posterior del patio",-51.72,21.61,1.7,1.24,0,"tile"),I("Fondo del acceso inferior",1.76,2.62,.16,-51.72,1.31,22.18,B,!0);for(const Te of[-52.56,-50.88])I("Lateral del vano posterior",.13,2.55,1.12,Te,1.275,21.65,Y,!0);I("Marco superior acceso azul",1.82,.11,.18,-51.72,2.5,20.9,Y),I("Losa superior y voladizo posterior",8.14,.24,2.55,-51.38,5.66,19.97,R),I("Canto superior de concreto",8.17,.47,.22,-51.38,5.82,18.7,F),I("Columna central blanca",.29,5.54,.29,-50.15,2.77,18.8,x,!0),I("Columna lateral del pórtico",.28,5.54,.28,-54.8,2.77,18.8,F,!0);for(const Te of[-53.9,-51.5,-49.15])I("Luminaria bajo losa",.35,.025,.2,Te,5.525,19.45,x);k("Ventanal horizontal superior",-51.35,20.91,5.03,7.55,.47),k("Ventanal inferior izquierdo",-49.1,20.91,2.2,3.15,.33),k("Ventanal inferior derecho",-54.05,20.91,2.2,2.65,.33),I("Vierteaguas rojizo superior",7.7,.075,.12,-51.36,4.73,20.79,J);const ve=re(-48.62,10.65,.6,!1,!0,6.15);ve.name="Árbol central del patio R15";for(let Te=0;Te<7;Te++){const pe=new We(m,C);pe.name="Follaje bajo del árbol",pe.scale.set(.52,.38,.52),pe.position.set(c(-48.62)+Math.cos(Te*2.4)*.62,3.95+Te%3*.28,l(10.65)+Math.sin(Te*2.4)*.52),pe.castShadow=!0,a.add(pe)}const Me=-54.22,Oe=1.55,Ye=.29,It=.17,Wt=11.15,St=Wt+9*Ye,at=St+1.12,be=at+9*Ye,Qe=18*It;mt("Tramo inferior",Wt,0),pt("Descanso intermedio",St,at,9*It),mt("Tramo superior",at,9*It),pt("Descanso superior",be,19.35,Qe);const ht=Me+Oe/2+.11,tt=.82,Rt=[[Wt,0],[St,9*It],[at,9*It],[be,Qe],[19.35,Qe]];for(let Te=0;Te<Rt.length-1;Te++){const[pe,Re]=Rt[Te],[M,P]=Rt[Te+1],X=new We(_s(c(.2),l(M-pe),P+tt,Re+tt,0,0),Y);X.name="Parapeto azul escalonado";const[H,O]=U(ht,(pe+M)/2);X.position.set(H,0,O),X.castShadow=X.receiveShadow=!0,E.add(X),W([ht,Re+tt,pe],[ht,P+tt,M],.063,J),f.push({x0:c(ht-.1),x1:c(ht+.1),z0:l(pe),z1:l(M)})}const lt=-55.14;for(let Te=0;Te<Rt.length-1;Te++){const[pe,Re]=Rt[Te],[M,P]=Rt[Te+1];W([lt,Re+1,pe],[lt,P+1,M],.035),W([lt,Re+.78,pe],[lt,Re+1,pe],.027)}I("Protección final del descanso superior",Oe,.96,.12,Me,Qe+.48,19.38,Y,!0),I("Remate de la protección superior",Oe,.075,.17,Me,Qe+1,19.38,J),I("Puerta superior cerrada",1.03,2.15,.12,-54.2,4.15,20.85,B),I("Marco superior azul",1.15,.1,.14,-54.2,5.25,20.82,Y),I("Banco murete izquierdo",.57,.46,5.15,-47.87,.23,17,F,!0),I("Coronación rojiza del banco",.63,.085,5.18,-47.87,.505,17,J),I("Banco de fondo",2.75,.46,.6,-49.16,.23,20.44,F,!0),I("Asiento de fondo",2.79,.085,.64,-49.16,.505,20.44,J),I("Marco de comunicados",1.64,1.02,.08,-49.4,1.52,20.75,x),ee("Cartelera COMUNICADOS",`COMUNICADOS
HORARIOS · AVISOS`,1.48,.88,-49.4,1.52,20.69,"#31577d");for(let Te=0;Te<6;Te++)I("Hoja de comunicado",.17,.18,.012,-49.98+Te*.21,1.31,20.676,x);I("Tablero azul bajo escalera",.075,1.18,1.63,-53.22,1.5,15.12,Y);for(let Te=0;Te<8;Te++)I("Aviso en tablero azul",.02,.31,.24,-53.17,1.28+Math.floor(Te/4)*.44,14.53+Te%4*.37,x);const Xe=["#2459af","#deded7","#9fa4a5","#785343","#353a3d"];for(let Te=0;Te<5;Te++){const pe=12.9+Te*.46,Re=Ae(Xe[Te],.72);I("Contenedor reciclaje "+(Te+1),.43,.73,.4,-52.77,.365,pe,Re,!0),I("Tapa contenedor",.46,.12,.43,-52.77,.79,pe,Re),I("Etiqueta reciclaje",.016,.21,.23,-52.54,.45,pe,x)}ee("Señal de salida del patio","SALIDA",.65,.34,-54.85,3.7,20.69,"#2c8054");for(const Te of[12.1,18.1])I("Canaleta de pavimento",4.1,.008,.038,-50.6,.012,Te,B)}{let U=function(M,P,X,H,O,K,oe,te,ae=!1){const et=S(E,c(P),X,l(H),c(O),K,l(oe),te,ae);return et.name=M,et},I=function(M,P,X,H){const O=new Ot;return O.name=M,O.position.set(c(P),0,l(X)),O.userData.campusAction=H,E.add(O),O},It=function(M,P,X,H,O,K=!1){const oe=new Dn(Oe,O,P);oe.name=K?"Flores anaranjadas":"Follaje irregular instanciado";for(let te=0;te<P;te++){const ae=te*2.399963,et=H*Math.sqrt((te+.5)/P);Me.position.set(X[0]+Math.cos(ae)*et,X[1]+Math.sin(te*3.1)*H*.42,X[2]+Math.sin(ae)*et);const je=(K?.09:.31)*(1+te%5*.12);Me.scale.set(je*1.4,je,je*1.15),Me.rotation.set(te*.13,ae,te*.07),Me.updateMatrix(),oe.setMatrixAt(te,Me.matrix)}return oe.instanceMatrix.needsUpdate=!0,oe.castShadow=!K,oe.receiveShadow=!0,oe.computeBoundingSphere(),M.add(oe),oe},Wt=function(M,P,X){const H=new Ot;H.name="Palmera de hojas tridimensionales",H.position.set(c(M),.53,l(P)),E.add(H);const O=new We(new vn(.16,.25,X,10,10),D);O.position.y=X/2,O.castShadow=!0,H.add(O);const K=new Dn(new fo(.19,.025,4,10),D,Math.floor(X/.32));for(let te=0;te<K.count;te++)Me.position.set(0,.25+te*.32,0),Me.rotation.set(Math.PI/2,0,0),Me.scale.setScalar(1.12-te/K.count*.27),Me.updateMatrix(),K.setMatrixAt(te,Me.matrix);K.instanceMatrix.needsUpdate=!0,H.add(K);const oe=new Ot;oe.position.y=X,H.add(oe),ve.push(oe);for(let te=0;te<12;te++){const ae=te*Math.PI/6,et=1.55+te%3*.24,je=[],ut=[];for(let wt=0;wt<=8;wt++){const nt=wt/8,Et=et*nt,st=.65*Math.sin(Math.PI*nt)-.75*nt*nt,kt=.27*Math.sin(Math.PI*nt)+.018;for(const Mt of[-1,0,1])je.push(Math.cos(ae)*Et+Math.sin(ae)*Mt*kt,st+(Mt===0?.065:0),Math.sin(ae)*Et-Math.cos(ae)*Mt*kt);if(wt<8){const Mt=wt*3;ut.push(Mt,Mt+3,Mt+1,Mt+1,Mt+3,Mt+4,Mt+1,Mt+4,Mt+2,Mt+2,Mt+4,Mt+5)}}const ot=new Qt;ot.setAttribute("position",new Vt(je,3)),ot.setIndex(ut),ot.computeVertexNormals();const _t=new We(ot,new Mn({color:te%3===0?"#657942":"#3f6b35",roughness:.94,side:un}));_t.castShadow=!0,oe.add(_t)}},Te=function(M,P,X,H){const O=new Ot;O.name=M,O.position.set(c(P),0,l(X)),O.rotation.y=H,E.add(O),S(O,.39,.52,.24,0,1.12,0,Rt);const K=new We(new vi(.17,12,8),tt);K.position.y=1.52,O.add(K);const oe=new We(new vi(.172,12,8,0,Math.PI*2,0,Math.PI*.52),Xe);oe.position.y=1.55,O.add(oe);const te=[];for(const ae of[-1,1]){const et=new Ot;et.position.set(ae*.25,1.34,0),O.add(et),S(et,.12,.43,.13,0,-.21,0,tt);const je=new Ot;je.position.set(ae*.105,.86,0),O.add(je),S(je,.17,.72,.19,0,-.36,0,lt),S(je,.18,.11,.25,0,-.75,.03,ne),te.push(et,je)}return O.traverse(ae=>{ae.isGroup&&(ae.userData.photoReference="CAFETERIA-R13")}),{g:O,limbs:te}};const E=b("Plaza cafetería · reconstrucción R16");E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="PLAZA-R16";const F=Ae("#00469b",.89),R=Ae("#898276",.97),B=Ae("#783e35",.83),Y=Ae("#777f83",.83,.35),ne=Ae("#252a2e",.68,.35),J=Ae("#b52630",.64,.25),g=Ae("#d2aa4d",.88),x=Ae("#71654d",.96),C=Ae("#496b37",.94),D=Ae("#71604d",.98);R.userData.senatiSurface="concrete",F.userData.senatiSurface="concrete",Y.userData.senatiSurface="metal",D.userData.senatiSurface="bark",U("Remate de cubierta del pasaje",1.05,.18,2.24,-55.1,2.81,7.55,Y);const W=new xi;W.moveTo(l(0),0),W.lineTo(l(2.1),0),W.lineTo(l(2.1),.7),W.lineTo(0,2.42),W.closePath();const ee=new We(new Ni(W,{depth:c(.12),bevelEnabled:!1}),F);ee.name="Zócalo azul diagonal junto a cafetería",ee.rotation.y=Math.PI/2,ee.position.set(c(-54.36),0,l(11.12)),E.add(ee),U("Jardinera azul frontal",.88,.58,1.52,-48.62,.29,10.65,F,!0),U("Tierra jardinera azul",.68,.035,1.32,-48.62,.6,10.65,x);const k=a.getObjectByName("Árbol central del patio R15"),ve=[],Me=new fn,Oe=new Mr(1,1),Ye=Ae("#bc683f",.88);if(k){const M=new Ot;M.name="Copa natural R16",k.add(M),It(M,62,[0,5.55,0],1.65,C),It(M,26,[0,6.15,.12],1.55,Ye,!0),ve.push(M),k.traverse(P=>{P.isMesh&&P.material===_.trunk&&(P.material=D)})}U("Jardinera de palmeras",3.3,.48,4,-49.15,.24,-10.72,R,!0),U("Tierra de jardinera de palmeras",3.07,.055,3.75,-49.15,.505,-10.72,x),U("Borde de jardinera de palmeras",.14,.09,4,-47.45,.52,-10.72,B),Wt(-49.9,-11.6,7.8),Wt(-48.7,-9.55,6.65),It(E,42,[c(-48.55),2.1,l(-10.8)],.89,C),U("Edificio azul posterior terraza",1.35,4.55,6,-55.965,2.275,-6.55,F,!0),U("Zócalo beige edificio posterior",.36,1.15,6,-55.42,.575,-6.55,R),U("Remate superior edificio posterior",.65,.2,6.15,-55.36,4.59,-6.55,F);for(const M of[-8.45,-6.85,-5.25])U("Marco negro ventana posterior",.09,.9,.88,-55.24,3.25,M,ne),U("Cristal ventana posterior",.035,.76,.72,-55.18,3.25,M,_.glass),U("Montante ventana posterior",.06,.78,.04,-55.15,3.25,M,ne);for(let M=0;M<14;M++){const P=-9.4+M*.43;y(E,[c(-55.37),4.69,l(P)],[c(-55.37),5.05,l(P+.21)],.014,Y),y(E,[c(-55.37),5.05,l(P+.21)],[c(-55.37),4.69,l(P+.43)],.014,Y)}const St=new Ot;St.name="Árbol denso extremo derecho R17",St.position.set(c(-49.55),.53,l(-12.1)),St.userData.photoReference="CAFETERIA-R13",E.add(St),y(St,[0,0,0],[.14,4.5,.08],.17,D);for(let M=0;M<7;M++){const P=M*2.4,X=Math.cos(P),H=Math.sin(P);y(St,[.1,2+M*.27,0],[X*1.1,4.4+M*.2,H*.85],.065,D),It(St,23,[X*.85,4.5+M*.2,H*.7],.75,C)}const at=new Ot;at.name="Árbol posterior de ramas finas",at.position.set(c(-54.4),0,l(-8.7)),at.userData.photoReference="CAFETERIA-R13",E.add(at),y(at,[0,0,0],[.18,3.75,0],.1,D);for(let M=0;M<11;M++){const P=M*2.399963,X=Math.cos(P),H=Math.sin(P),O=2.15+M*.12;y(at,[.1,O,0],[X*.95,O+1.2,H*.82],.035,D);for(let K=0;K<3;K++)y(at,[X*.67,O+.82,H*.57],[X*(1.1+K*.12)+H*.24,O+1.25+K*.15,H*(1+K*.08)-X*.24],.015,D)}z("Plataforma industrial junto a cafetería",-53.48,-14.65,4.8,11,0,"road"),U("Cerramiento posterior industrial",.2,3.4,10.6,-55.15,1.7,-14.75,R,!0);const be=U("Cubierta industrial inclinada",3.25,.15,10.7,-53.57,4.04,-14.75,Y);be.rotation.z=.09;for(const M of[-19.8,-16.45,-13.1,-9.75])U("Columna metálica industrial",.17,3.8,.17,-52.05,1.9,M,ne,!0),U("Viga transversal industrial",3.14,.16,.17,-53.5,3.76,M,ne);U("Viga longitudinal industrial",.18,.27,10.55,-52.05,3.74,-14.75,ne);const Qe=new Dn(v,Y,18);Qe.name="Nervaduras de cerramiento metálico";for(let M=0;M<18;M++)Me.position.set(c(-49)+2.78,1.4,l(-15)-1.25+M*.147),Me.scale.set(.065,2.57,.035),Me.rotation.set(0,0,0),Me.updateMatrix(),Qe.setMatrixAt(M,Me.matrix);Qe.instanceMatrix.needsUpdate=!0,Qe.receiveShadow=!0,E.add(Qe);const mt=T(E,`SEGURIDAD INDUSTRIAL
USAR EPP
ACCESO AUTORIZADO`,.94,.72,c(-49)+2.83,2.32,l(-15),"#345c80",Math.PI/2);mt.name="Cartel de seguridad industrial",I("Información de seguridad industrial",-45.65,-15,{kind:"info",title:"Seguridad industrial",body:"En los talleres, utiliza el equipo de protección indicado y sigue las instrucciones del responsable. Simulación educativa.",range:1.4,priority:-2}),U("Banca de descanso industrial",.55,.45,2.5,-45.7,.225,-17.2,R,!0),U("Asiento banca industrial",.58,.08,2.53,-45.7,.49,-17.2,B);for(const M of[-17.95,-17.2,-16.45])I("Asiento descanso industrial",-45.7,M,{kind:"bench",title:"Sentarse · banca exterior",seatTop:.53,yaw:-Math.PI/2,range:1.35});z("Vereda elevada cafetería R16",-44.9,-.5,1,8.7,.13,"road");for(const[M,P]of[[-3.65,2.2],[2.7,2.25]])U("Bordillo amarillo de vereda",.12,.13,P,-44.38,.065,M,g);const pt=new Ot;pt.name="Hidrante rojo cafetería",pt.position.set(c(-44.75),0,l(4.1)),E.add(pt);for(const[M,P,X,H]of[[.23,.25,.12,.06],[.12,.14,.95,.59],[.18,.15,.16,1.12]]){const O=new We(new vn(M,P,X,16),J);O.position.y=H,O.castShadow=!0,pt.add(O)}for(const M of[-1,1]){const P=new We(new vn(.1,.1,.18,12),J);P.rotation.z=Math.PI/2,P.position.set(M*.19,.82,0),pt.add(P)}f.push({x0:c(-44.75)-.24,x1:c(-44.75)+.24,z0:l(4.1)-.24,z1:l(4.1)+.24}),I("Hidrante · información",-44.2,4.1,{kind:"info",title:"Hidrante contra incendios",body:"Equipo de emergencia. No manipular sin autorización y capacitación.",range:1.25});for(const M of a.children.filter(P=>P.name==="Zona de seguridad circular")){const P=M.children.find(O=>{var K;return((K=O.geometry)==null?void 0:K.type)==="CircleGeometry"}),X=M.children.find(O=>{var K;return((K=O.geometry)==null?void 0:K.type)==="RingGeometry"});P&&(P.material=Ae("#679b89",.94)),X&&(X.material=g);const H=M.children.find(O=>{var K;return((K=O.geometry)==null?void 0:K.type)==="PlaneGeometry"});if(H){M.remove(H),H.geometry.dispose(),(ye=H.material.map)==null||ye.dispose(),H.material.dispose();const O=document.createElement("canvas");O.width=1024,O.height=512;const K=O.getContext("2d");K.clearRect(0,0,1024,512),K.fillStyle="#f0f0e8",K.textAlign="center",K.textBaseline="middle",K.font="bold 156px Arial",K.fillText("ZONA",512,156,940),K.fillText("SEGURA",512,345,940);const oe=new Vn(O);oe.colorSpace=xn;const te=new We(new In(5.45,2.72),new Hn({map:oe,transparent:!0,alphaTest:.1,depthWrite:!1}));te.name="Pintura ZONA SEGURA",te.position.y=.012,te.rotation.x=-Math.PI/2,te.rotateZ(Math.PI/2),M.add(te)}}for(let M=0;M<5;M++)I("Reciclaje "+M,-52.25,12.9+M*.46,{kind:"recycle",title:"Separar residuos",range:1,priority:-2});I("Panel de comunicados",-49.4,19.45,{kind:"info",title:"Comunicados de Administración Industrial",body:"Consulta los avisos y horarios en los canales oficiales de tu escuela. Panel de simulación.",range:1.35,priority:-2});for(const M of[15.5,17,18.5])I("Banco patio",-47.87,M,{kind:"bench",title:"Sentarse · banco del patio",seatTop:.55,yaw:Math.PI/2,range:1.4});const ht=b("Relieve lejano de Lima R16",c(-187),-1.3,0);ht.userData.visualOnly=!0;for(let M=0;M<2;M++){const P=[],X=[];for(let oe=0;oe<=90;oe++){const te=-160+oe*320/90,ae=12+5*Math.sin(oe*.17+M)+2.5*Math.cos(oe*.34)+1.4*Math.sin(oe*.69);if(P.push(-M*26,0,l(te),-M*26-c(6+5*Math.sin(oe*.45)),Math.max(4,ae+M*6),l(te)),oe<90){const et=oe*2;X.push(et,et+1,et+2,et+1,et+3,et+2)}}const O=new Qt;O.setAttribute("position",new Vt(P,3)),O.setIndex(X),O.computeVertexNormals();const K=new We(O,new Mn({color:M?"#a6a8ae":"#92969e",roughness:1,side:un}));ht.add(K)}const tt=Ae("#ba8e6b",.85),Rt=Ae("#145395",.87),lt=Ae("#26323d",.89),Xe=Ae("#3a3029",.94),pe=Te("NPC atención de cafetería",-55.75,1.38,Math.PI),Re=Te("NPC estudiante del patio",-45.3,.1,0);a.userData.tickCafeR16=(M,P)=>{var K,oe,te;(te=(K=a.getObjectByName("Cafetería y caseta técnica"))==null?void 0:(oe=K.userData).updateDoors)==null||te.call(oe,M,P);const X=M*.001;for(let ae=0;ae<ve.length;ae++)ve[ae].rotation.z=.022*Math.sin(X*1.15+ae),ve[ae].rotation.x=.013*Math.cos(X*.92+ae);pe.limbs[0].rotation.x=-.2-.18*Math.sin(X*2),pe.limbs[2].rotation.x=-.22-.14*Math.cos(X*2.2);const H=X*.42;Re.g.position.z=l(.4+1.65*Math.sin(H)),Re.g.rotation.y=Math.cos(H)>0?0:Math.PI;const O=.45*Math.sin(X*7);Re.limbs[0].rotation.x=O,Re.limbs[1].rotation.x=-O,Re.limbs[2].rotation.x=-O,Re.limbs[3].rotation.x=O}}const Pe=b("Caseta con puertas grises y avisos",c(-28.7),0,l(16.2));S(Pe,4.3,2.8,3.1,0,1.4,0,_.white),S(Pe,4.5,.16,3.3,0,2.9,0,_.white);for(const E of[-.8,.8])S(Pe,.04,2.25,1.3,-2.17,1.16,E,_.stone),T(Pe,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,E,"#9b7625",-Math.PI/2);const dt=b("ETI y patio de circulación R19");dt.userData.photoReference="CAFETERIA-R13",dt.userData.visualRevision="ETI-R19",dt.userData.accessRevision="ETI-ACCESS-R19.3";{let U=function(Se,gt,ft,yt,vt,Ft,Ht,Yt,tn=!1){const dn=S(dt,c(gt),ft,l(yt),c(vt),Ft,l(Ht),Yt,tn);return dn.name=Se,dn},I=function(Se,gt,ft,yt){const vt=new Ot;return vt.name=Se,vt.position.set(c(gt),0,l(ft)),vt.userData.campusAction={kind:"info",title:Se,body:yt,range:1.45,priority:-2},dt.add(vt),vt},W=function(Se,gt,ft,yt=dt){const vt=new Dn(v,ft,gt.length);vt.name=Se;for(let Ft=0;Ft<gt.length;Ft++){const[Ht,Yt,tn,dn,qt,bn]=gt[Ft];D.position.set(c(Ht),Yt,l(tn)),D.scale.set(c(dn),qt,l(bn)),D.rotation.set(0,0,0),D.updateMatrix(),vt.setMatrixAt(Ft,D.matrix)}return vt.instanceMatrix.needsUpdate=!0,vt.computeBoundingSphere(),vt.castShadow=vt.receiveShadow=!0,yt.add(vt),vt},k=function(Se,gt){const ft=new Ot;ft.name=gt,ft.userData.photoReference="CAFETERIA-R13",ee.add(ft),S(ft,c(5.5),2.65,l(2.7),0,Se+1.325,0,E,Se===0);for(const yt of[-1.37,1.37]){const vt=[];for(let Ft=0;Ft<28;Ft++)vt.push([-2.61+Ft*.193,Se+1.33,yt,.055,2.39,.085]);W("Corrugado longitudinal de acero",vt,E,ft)}for(const yt of[-2.77,2.77])for(const vt of[-1.31,1.31])S(ft,c(.12),2.69,l(.13),c(yt),Se+1.325,l(vt),F);for(const yt of[-1.37,1.37])for(const vt of[.09,2.55])S(ft,c(5.6),.15,l(.12),0,Se+vt,l(yt),F);for(const yt of[-.67,.67]){S(ft,c(.06),2.35,l(1.23),c(2.78),Se+1.33,l(yt),E);for(const vt of[.28,2.35])S(ft,c(.1),.16,l(.21),c(2.83),Se+vt,l(yt),F);for(const vt of[-.36,.36])S(ft,c(.09),2.09,l(.045),c(2.85),Se+1.32,l(yt+vt),_.steel);S(ft,c(.12),.07,l(.28),c(2.91),Se+1.14,l(yt),F)}for(const yt of[-2.55,2.55])for(const vt of[-1.15,1.15])S(ft,c(.35),.15,l(.35),c(yt),Se+.075,l(vt),F);return ft},Me=function(Se,gt,ft,yt,vt,Ft,Ht,Yt,tn=!1){const dn=S(ve,c(gt),ft,l(yt),c(vt),Ft,l(Ht),Yt,tn);return dn.name=Se,dn},lt=function(Se,gt){const ft=[];for(let yt=0;yt<=gt+.001;yt+=.25)ft.push([yt,1.2,0,.035,2.38,.035]);for(let yt=.15;yt<2.4;yt+=.27)ft.push([gt/2,yt,0,gt,.028,.035]);W("Malla negra cuadriculada",ft,F,Se),S(Se,c(gt),.075,.065,c(gt/2),2.43,0,F),S(Se,c(gt),.075,.065,c(gt/2),.08,0,F)},te=function(Se,gt,ft,yt,vt,Ft=0){const Ht=b(Se,c(gt),Ft,l(ft));Ht.userData.photoReference="CAFETERIA-R13";const Yt=Ae(yt,.65,.18),tn=new vn(.36,.36,.19,16);S(Ht,1.9,.28,vt,0,.62,0,F,!0),S(Ht,1.83,1.5,1.55,0,1.49,-vt/2+.79,Yt),S(Ht,1.56,.62,.035,0,1.79,-vt/2-.002,_.glass);for(const qt of[-1,1]){S(Ht,.035,.57,1.05,qt*.926,1.8,-vt/2+.78,_.glass);for(const bn of[-vt/2+.82,vt/2-.92]){const Ln=new We(tn,J);Ln.rotation.z=Math.PI/2,Ln.position.set(qt*.94,.36,bn),Ht.add(Ln);const Cn=new We(new vn(.17,.17,.205,12),E);Cn.rotation.z=Math.PI/2,Cn.position.copy(Ln.position),Ht.add(Cn)}S(Ht,.31,.18,.05,qt*.66,.69,vt/2+.02,ne)}const dn=vt-1.64;S(Ht,1.9,.15,dn,0,.91,.76,Yt);for(const qt of[-1,1])for(let bn=0;bn<5;bn++)S(Ht,.045,.055,dn,qt*.92,1.2+bn*.32,.76,Yt);for(const qt of[-1,1])for(const bn of[-.7,.75,vt/2-.1])S(Ht,.065,1.72,.065,qt*.93,1.75,bn,E);for(let qt=0;qt<6;qt++)S(Ht,1.88,.06,.065,0,1.12+qt*.29,vt/2-.055,Yt);for(const qt of[-.93,0,.93])S(Ht,.065,1.74,.07,qt,1.74,vt/2-.07,E);return S(Ht,1.98,.12,.14,0,.48,vt/2+.09,F),Ht};const E=Ae("#737d80",.84,.34),F=Ae("#292f34",.82,.25),R=Ae("#d9d9d3",.94),B=Ae("#16447b",.9),Y=Ae("#898276",.96),ne=Ae("#a32d38",.83),J=Ae("#292b2c",.96),g=Ae("#a98054",.96),x=Ae("#3f6136",.95),C=Ae("#d2aa4d",.92);for(const Se of[R,Y,B])Se.userData.senatiSurface="concrete";E.userData.senatiSurface="metal";const D=new fn,ee=b("Contenedor gris de apoyo",c(-49),0,l(-15));ee.userData.photoReference="CAFETERIA-R13",k(0,"Contenedor inferior R19"),k(2.65,"Contenedor superior R19");const ve=b("Escuela de Tecnologías de la Información",c(-46.3),0,l(-23.5));ve.userData.photoReference="CAFETERIA-R13",ve.userData.visualRevision="ETI-R19",z("Planta baja ETI y acceso",-46.3,-23.5,5.7,9.5,0,"road"),z("Galería peatonal y estacionamiento ETI",-43.25,-23.85,2.5,8.6,0,"road"),Me("Muro frontal ETI soporte del banner",5.65,6.18,.25,0,3.09,4.62,B,!0),Me("Muro posterior ETI",5.65,6.18,.24,0,3.09,-4.62,R,!0),Me("Muro izquierdo ETI",.25,6.18,9.05,-2.72,3.09,0,R,!0),Me("Losa entre niveles ETI",5.67,.23,9.32,0,3.1,0,R),Me("Fachada superior blanca ETI",.2,2.84,9.25,2.73,4.63,0,R);for(const[Se,gt]of[[-3.25,2.65],[1.95,5.05]])Me("Muro retranqueado planta inferior",.2,2.88,gt,1.95,1.44,Se,Y,!0);for(const Se of[-4.42,0,4.39])Me("Pilar inferior ETI",.25,3,.25,2.65,1.5,Se,R,!0);Me("Dintel acceso ETI",.3,.4,1.48,1.95,2.68,-1.25,B);const Oe=new Kn({color:"#526c76",roughness:.27,transparent:!0,opacity:.75,depthWrite:!1});for(let Se=0;Se<7;Se++){const gt=-3.75+Se*1.25;Me("Marco ventana superior ETI "+(Se+1),.065,1.55,1.12,2.86,4.73,gt,F),Me("Vidrio ventana superior ETI",.035,1.4,.96,2.905,4.73,gt,Oe),Me("Montante ventana ETI",.06,1.42,.05,2.94,4.73,gt,F)}Me("Jardinera longitudinal ETI",.57,.4,8.85,2.96,3.61,0,R),Me("Tierra de jardinera ETI",.43,.045,8.7,2.99,3.83,0,g);const Ye=new Dn(m,x,60);Ye.name="Vegetación jardinera segundo nivel";for(let Se=0;Se<60;Se++)D.position.set(c(2.98)+(Se%2-.5)*.13,3.95+Se%3*.05,l(-4.22+Se*.143)),D.scale.set(.17,.22,.15),D.rotation.set(Se*.27,Se*.41,0),D.updateMatrix(),Ye.setMatrixAt(Se,D.matrix);Ye.instanceMatrix.needsUpdate=!0,Ye.computeBoundingSphere(),ve.add(Ye);const It=Me("Cubierta metálica inclinada ETI",6.12,.17,9.78,0,6.29,0,B);It.rotation.z=-.065;const Wt=Me("Alero sobresaliente ETI",6.16,.16,.35,0,6.29,4.84,F);Wt.rotation.z=-.065;const St=document.createElement("canvas");St.width=1024,St.height=1280;const at=St.getContext("2d");at.fillStyle="#071c3b",at.fillRect(0,0,1024,1280),at.fillStyle="#092a56",at.fillRect(0,0,1024,800);for(let Se=0;Se<9;Se++){const gt=32+Se*113;at.fillStyle=Se%2?"#123d6c":"#0a2449",at.fillRect(gt,45,86,650);for(let ft=0;ft<19;ft++)at.fillStyle=(ft+Se)%4===0?"#45b8ed":"#1a5589",at.fillRect(gt+8,70+ft*30,65,4),at.fillStyle="#7ed0f4",at.fillRect(gt+13,75+ft*30,5,5)}at.fillStyle="#e5edf5",at.textAlign="left",at.font="bold 58px Arial",at.fillText("ETI",735,90,230),at.font="bold 44px Arial",at.fillText("SENATI",735,145,255),at.beginPath();for(let Se=0;Se<6;Se++){const gt=Se*Math.PI/3,ft=678+38*Math.cos(gt),yt=91+38*Math.sin(gt);Se?at.lineTo(ft,yt):at.moveTo(ft,yt)}at.closePath(),at.fill(),at.strokeStyle="#12355c",at.lineWidth=8,at.beginPath(),at.moveTo(695,76),at.lineTo(667,76),at.lineTo(660,90),at.lineTo(695,96),at.lineTo(688,108),at.lineTo(662,108),at.stroke(),at.fillStyle="#06152b",at.fillRect(0,520,1024,285),at.fillStyle="#f2f4f4",at.font="bold 62px Arial";for(const[Se,gt]of["ESCUELA DE","TECNOLOGÍAS DE","LA INFORMACIÓN"].entries())at.fillText(gt,50,598+Se*72,930);at.fillStyle="#07529a",at.fillRect(0,805,1024,305),at.fillStyle="#93b9d8";for(let Se=0;Se<10;Se++)for(let gt=0;gt<2;gt++)at.fillRect(54+gt*492,844+Se*22,250+Se*71%150,3);at.fillStyle="#e7e9e6",at.fillRect(0,1110,1024,170),at.fillStyle="#8d9ca9";for(let Se=0;Se<5;Se++)at.fillRect(70+Se*192,1180,85,8);const be=new Vn(St);be.colorSpace=xn;const Qe=new We(new In(c(5.4),5.94),new Hn({map:be}));Qe.name="Banner institucional ETI R19",Qe.position.set(0,3.1,l(4.76)),ve.add(Qe),I("Información Escuela de Tecnologías de la Información",-43,-19.1,"Escuela de Tecnologías de la Información (ETI) · SENATI. Consulta la oferta académica vigente en los canales oficiales. El banner reproduce únicamente el texto identificable en la referencia."),I("Acceso planta baja ETI",-43,-24.75,"Acceso al espacio de recepción recreado. Las aulas superiores no se modelan sin fotografías adicionales.");const mt={x:-39,z:-25,w:5.5,run:4,low:-1.15,high:0},pt=b("Rampa continua de acceso industrial R19.3",c(mt.x),0,l(mt.z));pt.userData.photoReference="CAFETERIA-R13",pt.userData.accessRevision="ETI-ACCESS-R19.3",pt.rotation.y=Math.PI;const ht=c(mt.w),tt=l(mt.run),Rt=new We(_s(ht,tt,mt.low,mt.high,-1.3,-1.3),Y);Rt.name="Pavimento transitable de acceso ETI",Rt.receiveShadow=!0,pt.add(Rt),d.push({ramp:!0,x:c(mt.x),z:l(mt.z),rot:Math.PI,w:ht,run:tt,low:mt.low,high:mt.high});for(const Se of[-1,1]){const gt=Se*(ht/2+.07),ft=new We(_s(.14,tt,mt.low+.16,mt.high+.16,-1.3,-1.3),Y);ft.name="Bordillo lateral rampa ETI",ft.position.x=gt,ft.receiveShadow=!0,pt.add(ft),w(pt,[gt,mt.low,tt/2],[gt,mt.high,-tt/2]);const yt=c(mt.x)-gt;f.push({x0:yt-.075,x1:yt+.075,z0:l(-27),z1:l(-23)})}const Xe=b("Reja junto a los contenedores",c(-43.55),0,l(-20.5));Xe.userData.photoReference="CAFETERIA-R13",lt(Xe,1.35),S(Xe,c(1.35),.1,l(.1),c(.675),.08,0,F,!0);for(const Se of[-42.05,-35.95])U("Columna de portón central",.16,2.65,.16,Se,1.325,-20.5,F,!0);const Te=b("Portón abierto de paso al taller",c(-42.05),0,l(-20.5)),pe=b("Portón abierto de paso al taller",c(-35.95),0,l(-20.5));for(const Se of[Te,pe])Se.userData.photoReference="CAFETERIA-R13",lt(Se,2.85);Te.rotation.y=Math.PI/2,pe.rotation.y=Math.PI/2;for(const Se of[-42.05,-35.95])f.push({x0:c(Se)-.05,x1:c(Se)+.05,z0:l(-23.35),z1:l(-20.5)});I("Portón de acceso industrial",-41,-19.4,"Portón mantenido abierto para el recorrido. Circula por la zona central y respeta la señalización. En el campus real, el acceso a talleres depende del personal autorizado.");const Re=b("Zona de seguridad ETI R19",c(-43),.023,l(-17));Re.userData.photoReference="CAFETERIA-R13";const M=new We(new _r(Math.min(c(1.13),l(1.13)),48),Ae("#679b89",.94));M.rotation.x=-Math.PI/2,Re.add(M);const P=Math.min(c(1.13),l(1.13)),X=new We(new Rr(P-.08,P+.025,48),C);X.rotation.x=-Math.PI/2,X.position.y=.003,Re.add(X);const H=document.createElement("canvas");H.width=512,H.height=256;const O=H.getContext("2d");O.clearRect(0,0,512,256),O.font="bold 80px Arial",O.textAlign="center",O.textBaseline="middle",O.fillStyle="#f4f2e8",O.fillText("ZONA",256,79,480),O.fillText("SEGURA",256,176,480);const K=new Vn(H);K.colorSpace=xn;const oe=new We(new In(P*1.65,P*.85),new Hn({map:K,transparent:!0,alphaTest:.1,depthWrite:!1}));oe.rotation.x=-Math.PI/2,oe.rotation.z=Math.PI,oe.position.y=.007,Re.add(oe),te("Camión blanco de carga con rejillas",-34.1,-18.1,"#d4d3cb",5.5),te("Vehículo azul detrás del portón",-43,-26.65,"#315674",2.65);const ae=b("Carretilla de carga R19",c(-32.4),0,l(-18.2));ae.userData.photoReference="CAFETERIA-R13",S(ae,.82,.095,1.15,0,.19,0,F,!0);for(const Se of[-1,1])for(const gt of[-.43,.43]){const ft=new We(new vn(.11,.11,.08,10),J);ft.rotation.z=Math.PI/2,ft.position.set(Se*.35,.11,gt),ae.add(ft)}y(ae,[.34,.24,.5],[.34,1.05,.5],.032,E),y(ae,[-.34,.24,.5],[-.34,1.05,.5],.032,E),y(ae,[-.34,1.05,.5],[.34,1.05,.5],.032,E);for(let Se=0;Se<3;Se++)for(let gt=0;gt<2;gt++)S(ae,.35,.32,.52,(gt-.5)*.37,.4+Se*.32,-.04,g),S(ae,.045,.012,.52,(gt-.5)*.37,.565+Se*.32,-.04,Y);I("Zona de carga y descarga",-35.65,-16.3,"Zona de carga recreada. Mantén libre el carril central y evita el área de maniobra. Vehículos estacionados de ambientación, no conducibles."),z("Vereda de carga ETI R19",-31.8,-18.65,1.65,7.15,.12,"brick");for(const Se of[-15.45,-21.6])U("Bordillo amarillo vereda ETI",.12,.12,1.2,-32.67,.06,Se,C);const et=[];for(let Se=0;Se<18;Se++)et.push([-32.65,.017,-14.4+Se*.08,.38,.02,.035]);W("Rejilla de drenaje ETI",et,F);const je=a.children.find(Se=>Se.name==="Árbol de tronco blanqueado"&&Math.abs(Se.position.x-c(-30))<.2&&Math.abs(Se.position.z-l(-13))<.2);if(je){const Se=new Ot;Se.name="Copa irregular ETI",Se.userData.photoReference="CAFETERIA-R13",je.add(Se);const gt=new Dn(m,x,85);for(let ft=0;ft<85;ft++){const yt=ft*2.399963,vt=1.6*Math.sqrt((ft+.5)/85);D.position.set(Math.cos(yt)*vt,4+Math.sin(ft*2.1)*.72,Math.sin(yt)*vt),D.scale.set(.31+ft%4*.055,.29,.36),D.rotation.set(ft*.18,yt,0),D.updateMatrix(),gt.setMatrixAt(ft,D.matrix)}gt.instanceMatrix.needsUpdate=!0,gt.computeBoundingSphere(),gt.castShadow=!0,Se.add(gt),je.userData.etiCrown=Se}const ut=re(-30,-14.8,.02,!0,!1,7.2);ut.name="Palmera alta junto a ETI R19",ut.userData.photoReference="CAFETERIA-R13";const ot=b("Farola doble patio ETI",c(-36),0,l(-22));ot.userData.photoReference="CAFETERIA-R13",y(ot,[0,0,0],[0,5.7,0],.055,E);for(const Se of[-1,1])y(ot,[0,5.3,0],[Se*.95,5.85,0],.038,E),S(ot,.3,.085,.16,Se*.95,5.85,0,R);for(let Se=0;Se<3;Se++)y(dt,[c(-50),5.8+Se*.45,l(-24.5)],[c(-28),5.6+Se*.45,l(-24.5)],.009,F);const _t=b("NPC mantenimiento ETI R19",c(-35.35),0,l(-15.65));_t.userData.photoReference="CAFETERIA-R13";const wt=Ae("#e56d22",.89),nt=Ae("#aa795b",.9),Et=Ae("#e9d99a",.85);S(_t,.39,.52,.24,0,1.08,0,wt),S(_t,.41,.075,.25,0,1.04,0,Et);for(const Se of[-.11,.11])S(_t,.065,.49,.252,Se,1.08,0,Et);const st=new We(new vi(.16,12,8),nt);st.position.y=1.49,_t.add(st);const kt=[];for(const Se of[-1,1]){const gt=new Ot;gt.userData.photoReference="CAFETERIA-R13",gt.position.set(Se*.105,.83,0),_t.add(gt),S(gt,.17,.7,.18,0,-.35,0,F),S(gt,.18,.11,.25,0,-.75,.04,J),kt.push(gt),S(_t,.13,.44,.14,Se*.27,1.08,0,nt)}const Mt=a.userData.tickCafeR16;a.userData.tickCafeR16=(Se,gt)=>{Mt==null||Mt(Se,gt);const ft=Se*.001;_t.position.z=l(-15.1+.65*Math.sin(ft*.7)),_t.rotation.y=Math.cos(ft*.7)>0?0:Math.PI,kt[0].rotation.x=.28*Math.sin(ft*6),kt[1].rotation.x=-kt[0].rotation.x,je!=null&&je.userData.etiCrown&&(je.userData.etiCrown.rotation.z=.012*Math.sin(ft*1.1))}}const Nt=b("Taller longitudinal de vidrio y portones azules",0,-1.15,l(-37));S(Nt,c(83),.9,l(11),0,.45,0,_.white,!0),S(Nt,c(83),4.9,l(10.5),0,3.35,0,_.glass),S(Nt,c(85),.45,l(12),0,6,0,_.stone);for(let E=-40;E<=40;E+=4)S(Nt,.1,5.2,.13,c(E),3.1,l(5.3),_.black);for(const E of[-31,-20,12,27]){S(Nt,6,4.7,.14,c(E),3,l(5.35),_.blue);for(let F=.9;F<5.3;F+=.14)S(Nt,5.94,.019,.04,c(E),F,l(5.44),_.black);T(Nt,"TALLER",2.6,.45,c(E),5.6,l(5.45))}for(const E of[-32,-5,31])Ue(E,-26.2,"#e5e7df",Math.PI/2,!0),de(E-3,-23.4),de(E+3,-23.4);Ce("Vallado móvil naranja",-35.5,-26,1.8,Math.PI/2);{const E=a.getObjectByName("Vallado móvil naranja");E.position.y=-1.15,f.push({x0:c(-35.5)-.07,x1:c(-35.5)+.07,z0:l(-26)-.9,z1:l(-26)+.9})}for(const E of[-35.25,-34.85,-34.45,-34.05])de(E,-27.85);for(const[E,F]of[[-8,0],[0,4],[6.6,11]])he((E+F)/2,34.2,F-E,3.4,-1);for(const E of[-5,2,9])re(E,34.2,-1,E===2,E===-5),ce(E+3.2,34.2,-.95);const Z=b("Gabinete rojo e hidrante",c(17),-1.15,l(-28.1));S(Z,.7,1.45,.28,0,1,0,_.red,!0),T(Z,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const E of[-.26,.26])S(Z,.05,.35,.06,E,.18,0,_.red);y(a,[c(24),0,l(-18.8)],[c(24),3,l(-18.8)],.075,_.red),y(a,[c(24),.4,l(-18.8)],[c(25),.4,l(-18.8)],.075,_.red);for(const E of[-28.1]){S(a,c(82),.02,.2,0,-1.132,l(E),_.black);for(let F=-40;F<=40;F+=1)S(a,.05,.025,.23,c(F),-1.12,l(E),_.steel)}for(const E of[-25,-8,10,26,40])for(const F of[-25.3,26.4])S(a,.75,.012,.75,c(E),-1.132,l(F),_.stone);for(let E=0;E<10;E++){const F=-27+E*5.8;S(a,7,.012,.08,c(49),-1.135,l(F),_.white),Ue(49,F+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][E%4],-Math.PI/2,!1,E===4)}for(let E=0;E<7;E++)S(a,5,.012,.45,c(39),-1.13,l(-17+E*.8),_.white);for(let E=0;E<12;E++){const F=S(a,4,.012,.08,c(38),-1.13,l(3+E*1.2),_.yellow);F.rotation.y=-.6}for(const E of[-8,10]){const F=b("Zona de seguridad del estacionamiento",c(42),-1.13,l(E)),R=new We(new _r(3.3,48),Ae("#83b3a2"));R.rotation.x=-Math.PI/2,F.add(R);const B=T(F,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");B.rotation.x=-Math.PI/2}const Ne=o?L2(o,{sx:h,sz:u,root:a,M:_,surface:z,box:S,rail:w,stairs:j,ramp:ie,tree:re,planter:he,bench:xe,collisions:f}):null;if(!o){j("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),j("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),ie("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),ie("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),z("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),z("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),z("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),he(36,-15.5,4,6,0),re(36,-17,0,!0),re(36,-14,0,!1,!0);for(const F of[-8,-3])xe(35.4,F,Math.PI/2);const E=b("Monolito rojizo con pedestal azul",c(36),0,l(-1));S(E,.9,.45,.9,0,.22,0,_.blue,!0),S(E,.65,2.05,.65,0,1.47,0,Ae("#bc7259"));for(let F=0;F<4;F++){const R=new We(new fo(.17,.025,5,12),_.trunk);R.position.set(0,.82+F*.43,.333),E.add(R)}}const Ee=b("Toldo azul del jardín exterior",c(37),-1.15,l(39));S(Ee,15,.12,6,0,3,0,Ae("#478e9f"));for(const E of[-7,0,7])for(const F of[-2.8,2.8])y(Ee,[E,0,F],[E,3,F],.055,_.black),S(Ee,.4,.25,.4,E,.12,F,_.yellow);for(const E of[16,24,33])re(E,34,-1,!1);for(const E of[17,23,30])ce(E,34,-.95);const we=b("Mantenimiento de jardines · bolsas y carretilla");for(let E=0;E<13;E++){const F=new We(m,_.bag);F.scale.set(.35+E%3*.05,.32,.3),F.position.set(c(15+E*1.38),-.65,l(32.4+E%2*2.7)),we.add(F);const R=new We(new Ss(.1,.15,5),_.bag);R.position.copy(F.position).add(new $(0,.35,0)),we.add(R)}const De=b("Carretilla de jardinería",c(17),-1.05,l(29));S(De,1.3,.15,.85,0,.35,0,_.trunk);for(const E of[-.5,.5]){y(De,[E,.1,0],[E,1,-.7],.028,_.black);const F=new We(new vn(.16,.16,.08,10),_.black);F.rotation.z=Math.PI/2,F.position.set(E,.16,.3),De.add(F)}for(let E=0;E<3;E++)S(De,.25,.4,.25,-.4+E*.38,.64,0,[_.red,_.yellow,_.green][E]);for(const E of[-25,-7,15,31])Be(E,-28);Be(42,-20,!0),Be(-44,22,!0);for(const E of[-14,12]){const F=b("Papelera exterior",c(-32),0,l(E));S(F,.48,.82,.48,0,.41,0,_.black)}const Fe=b("Señal de salida y punto de reunión",c(37),-1.15,l(-25));y(Fe,[0,0,0],[0,3,0],.045),T(Fe,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const Ve=b("Pabellón colindante blanco y rojo",0,-1.15,l(-53));Ve.userData.photoReference="CAFETERIA-R13";{const E=Ae("#d2d3d1",.87,.16),F=Ae("#51595c",.9),R=Ae("#a63039",.87),B=Ae("#303b42",.9);E.userData.senatiSurface="metal",S(Ve,c(100),8.6,l(5),0,4.3,0,E),S(Ve,c(100.2),.55,l(5.2),0,8.52,0,F);const Y=new Dn(v,F,29),ne=new fn;for(let J=0;J<29;J++)ne.position.set(0,.4+J*.28,l(2.525)),ne.scale.set(c(100),.025,.04),ne.updateMatrix(),Y.setMatrixAt(J,ne.matrix);Y.instanceMatrix.needsUpdate=!0,Ve.add(Y);for(let J=0;J<24;J++){const g=-46+J*4,x=3.8+J*7%5*.82;S(Ve,c(2.8),.92,.045,c(g),x,l(2.57),J%4===3?F:R)}for(let J=-46;J<49;J+=8)S(Ve,c(4.4),2.75,.055,c(J),1.5,l(2.58),B),S(Ve,c(4.65),.15,.12,c(J),2.94,l(2.64),F)}const Ke=b("Pabellón colindante del inicio");Ke.userData.photoReference="CAFETERIA-R13",Ke.userData.visualRevision="ACADEMIC-R21";{let U=function(pe,Re,M,P,X,H,O,K,oe,te=!1){const ae=S(pe,c(M),P,l(X),c(H),O,l(K),oe,te);return ae.name=Re,ae},W=function(pe,Re,M,P,X,H,O){const K=new Ot;K.name=pe,K.userData.photoReference="CAFETERIA-R13",Ke.add(K);const oe=(Re+M)/2,te=M-Re,ae=X-P;z(pe+" · suelo de recepción",oe,P+.8,te,1.6,I,"tile"),U(K,"Muro posterior académico",te,6.15,.25,oe,2.35,X,H,!0),U(K,"Muro lateral académico",.23,6.15,ae,Re,2.35,(P+X)/2,H,!0),U(K,"Muro lateral académico",.23,6.15,ae,M,2.35,(P+X)/2,H,!0),U(K,"Límite posterior de recepción",te,2.7,.22,oe,I+1.35,P+1.6,B,!0);for(const[_t,wt]of[[Re,O-.74],[O+.74,M]]){const nt=wt-_t;U(K,"Paño inferior académico",nt,2.68,.24,(_t+wt)/2,I+1.34,P,H,!0),U(K,"Zócalo oscuro",nt,.34,.055,(_t+wt)/2,I+.17,P-.15,ne)}U(K,"Dintel entrada académica",1.48,.36,.25,O,I+2.51,P,R);for(const _t of[O-.72,O+.72])U(K,"Marco entrada académica",.09,2.3,.1,_t,I+1.15,P-.12,Y);U(K,"Franja azul entre niveles",te+.06,.29,.31,oe,2.08,P-.045,R),U(K,"Volumen superior académico",te,2.86,ae,oe,3.77,(P+X)/2,H);const et=U(K,"Cubierta metálica inclinada académica",te+.38,.16,ae+.55,oe,5.35,(P+X)/2,ne);et.rotation.x=.028,U(K,"Alero oscuro frontal",te+.4,.16,.43,oe,5.47,P-.14,B);function je(_t,wt,nt,Et){U(K,"Marco ventana académica",nt+.1,Et+.1,.08,_t,wt,P-.15,Y),U(K,"Vidrio oscuro académico",nt,Et,.035,_t,wt,P-.207,_.glass);for(const st of[-nt/4,nt/4])U(K,"Montante de ventana",.05,Et,.055,_t+st,wt,P-.24,Y)}if(H===E)for(let _t=Re+1.8;_t<M-1;_t+=3)je(_t,3.75,2.55,1.26),Math.abs(_t-O)>2.2&&je(_t,.84,2.55,1.28);else{je(Re+2.15,3.14,1.65,3.28),U(K,"Sección vertical azul de edificio beige",.94,4.8,.3,Re+.7,1.68,P-.04,R);for(let wt=Re+4.25;wt<M-1.2;wt+=2.9)Math.abs(wt-O)>2.1&&je(wt,.85,2.48,1.25);const _t=U(K,"Marquesina metálica corrugada",te-3,.11,1,oe+.85,1.77,P-.54,Y);_t.rotation.x=-.12;for(let wt=Re+2;wt<M-.2;wt+=.25){const nt=U(K,"Nervadura marquesina",.04,.045,1.02,wt,1.83,P-.54,B);nt.rotation.x=-.12}}z(pe+" · descanso de acceso",O,P-.13,1.8,.56,I,"tile");const ut=P-.41-36.8;ie("Rampa de acceso · "+pe,O,36.8+ut/2,c(1.65),l(ut),-.96,I,Math.PI,-1.28);const ot=new Ot;return ot.name="Información · "+pe,ot.position.set(c(O),I,l(P+.4)),ot.userData.campusAction={kind:"info",title:pe,body:"Acceso de recepción recreado a partir de fotografías. Las aulas no visibles no se han reconstruido.",range:1.25,priority:-2},K.add(ot),K},Wt=function(pe,Re,M){const P=new Ot;P.name="Cactus columnar",P.position.set(c(pe),.15,l(Re)),P.userData.photoReference="CAFETERIA-R13",ee.add(P);const X=new vn(.067,.088,M,9),H=new We(X,x);H.position.y=M/2,H.castShadow=!0,P.add(H);for(const O of[-1,1]){const K=M*(O<0?.38:.58),oe=O*.16;y(P,[0,K,0],[oe,K+.04,0],.048,x),y(P,[oe,K+.04,0],[oe,K+.33,0],.048,x)}};const E=Ae("#e1e2dc",.94),F=Ae("#91877a",.96),R=Ae("#16447e",.9),B=Ae("#303b3f",.87),Y=Ae("#788589",.65,.35),ne=Ae("#383e41",.92),J=Ae("#8a7c63",.96),g=Ae("#496b3f",.94),x=Ae("#4b785b",.93),C=Ae("#cba64f",.92),D=Ae("#b3ada0",.97);for(const pe of[E,F,R,D])pe.userData.senatiSurface="concrete";Y.userData.senatiSurface="metal";const I=-.72;{let kt=function(bt,Gt,Ut,Zt,nn,pn,hn=!1){const fi=hn?je:ot,Pn=(Je,Bt,Xt,sn,jt,rn,mn=!1,En=0)=>{if(!(Xt-Bt<.001||jt-sn<.001))return hn?te(Je,.23,jt-sn,Xt-Bt,fi+En,(sn+jt)/2,(Bt+Xt)/2,rn,mn):te(Je,Xt-Bt,jt-sn,.23,(Bt+Xt)/2,(sn+jt)/2,fi+En,rn,mn)};Pn("Antepecho blanco médico",nn[0][0],pn,bt,Ut,M,!hn&&bt<0),Pn("Dintel blanco médico",nn[0][0],pn,Zt,Gt,M,!1);for(let Je=0;Je<nn.length;Je++){const[Bt,Xt]=nn[Je];Je>0&&Pn("Pilar blanco entre ventanas",nn[Je-1][1],Bt,Ut,Zt,M,bt<0);const sn=(jt,rn,mn,En,Wn,Xn=0)=>Pn("Marco / cristal Servicio Médico",jt,rn,mn,En,Wn,!1,Xn);sn(Bt,Xt,Ut,Ut+.055,X,-.035),sn(Bt,Xt,Zt-.055,Zt,X,-.035);for(const jt of[Bt,Xt,(Bt+Xt)/2,Bt+(Xt-Bt)*.25,Bt+(Xt-Bt)*.75])sn(jt-.027,jt+.027,Ut,Zt,X,-.035);sn(Bt,Xt,Zt-.25,Zt-.2,X,-.035),sn(Bt+.035,Xt-.035,Ut+.05,Zt-.05,H,.025),bt<0&&!hn&&te("Colisión de ventanal médico",Xt-Bt,.04,.18,(Bt+Xt)/2,nt-.03,ot,M,!0)}Pn("Pilar extremo blanco",nn.at(-1)[1],pn,Ut,Zt,M,bt<0)},Ht=function(bt,Gt,Ut,Zt,nn,pn){var Xt,sn;const hn=document.createElement("canvas");hn.width=160,hn.height=40;const Tn=hn.getContext("2d");Tn.clearRect(0,0,160,40),Tn.fillStyle="#fff",Tn.font="bold 27px Arial",Tn.textAlign="center",Tn.textBaseline="middle",Tn.fillText(bt,80,20,154);const fi=(sn=(Xt=Tn.getImageData)==null?void 0:Xt.call(Tn,0,0,160,40))==null?void 0:sn.data;if(!fi){const jt=S(pe,c(Gt),Ut,.022,c(Zt),nn,l(pn),X);jt.name=bt;return}const Pn=[];for(let jt=0;jt<40;jt++){let rn=-1;for(let mn=0;mn<=160;mn++){const En=mn<160&&fi[(jt*160+mn)*4+3]>125;En&&rn<0&&(rn=mn),!En&&rn>=0&&(Pn.push([rn,mn,jt]),rn=-1)}}if(!Pn.length)return;const Je=new Dn(v,X,Pn.length),Bt=new fn;Je.name="Letras metálicas 3D · "+bt;for(let jt=0;jt<Pn.length;jt++){const[rn,mn,En]=Pn[jt];Bt.position.set(c(Zt+(80-(rn+mn)/2)*Gt/160),nn+(20-En-.5)*Ut/40,l(pn)),Bt.scale.set(c((mn-rn)*Gt/160),Ut/40,.035),Bt.updateMatrix(),Je.setMatrixAt(jt,Bt.matrix)}Je.instanceMatrix.needsUpdate=!0,Je.computeBoundingSphere(),Je.castShadow=!0,pe.add(Je)};const pe=new Ot;pe.name="Edificio académico blanco R21",pe.userData.photoReference="CAFETERIA-R13",pe.userData.visualRevision="MEDICAL-R23",Ke.add(pe);const Re={left:-26.2,right:-8,front:32.12,back:49.8,passX:-28,passW:3.1,low:-1.15,landing:-.65,roof:2.12};pe.userData.dimensions=Re;const M=Ae("#e4e4df",.94),P=Ae("#173766",.93),X=Ae("#b9baba",.48,.57),H=new Kn({color:"#798b90",roughness:.35,metalness:.08,transparent:!0,opacity:.7}),O=Ae("#9f3036",.88,.15),K=Ae("#b6b6ae",.88),oe=Ae("#527a3b",.95);M.userData.senatiSurface="concrete",P.userData.senatiSurface="concrete",X.userData.senatiSurface="metal";const te=(bt,Gt,Ut,Zt,nn,pn,hn,Tn,fi=!1)=>U(pe,bt,Gt,Ut,Zt,nn,pn,hn,Tn,fi),ae=(bt,Gt,Ut=.025,Zt=X)=>y(pe,[c(bt[0]),bt[1],l(bt[2])],[c(Gt[0]),Gt[1],l(Gt[2])],Ut,Zt),et=(bt,Gt,Ut,Zt,nn)=>{const pn=new Ot;return pn.name=bt,pn.position.set(c(Gt),Ut,l(Zt)),pn.userData.campusAction=nn,pe.add(pn),pn},{left:je,right:ut,front:ot,back:_t,low:wt,landing:nt,roof:Et}=Re,st=(je+ut)/2,Mt=-9.25,Se=[[-25.45,-23],[-22.65,-20.2],[-19.85,-17.4],[-17.05,-14.6],[-14.25,-11.8]];te("Muro azul institucional médico",.78,2.78,.28,-25.85,nt+1.39,ot-.045,R,!0),kt(nt,2.02,.42,1.42,Se,-10.95),te("Pilar junto a puerta secundaria",.55,2.65,.25,-10.67,nt+1.325,ot,M,!0),te("Pilar extremo acceso secundario",.42,2.65,.25,-8.18,nt+1.325,ot,M,!0),te("Dintel puerta secundaria",2.05,.38,.25,Mt,nt+2.46,ot,M);for(const bt of[Mt-.85,Mt+.85])te("Marco puerta secundaria",.075,2.25,.1,bt,nt+1.125,ot-.13,X);te("Zócalo negro médico",15.1,.2,.1,-18.65,nt+.1,ot-.18,ne),te("Franja azul entre niveles médico",ut-je+.12,.3,.46,st,2.08,ot-.14,R),kt(2.23,5.28,3.04,4.6,[[-26.08,-23.35],[-22.98,-20.25],[-19.88,-17.15],[-16.78,-14.05],[-13.68,-10.95],[-10.58,-8.12]],ut),te("Losa entre niveles",ut-je,.18,_t-ot,st,2.18,(_t+ot)/2,M),te("Muro lateral este médico",.23,5.94,_t-ot,ut,(5.28+nt)/2,(_t+ot)/2,M,!0),te("Muro posterior médico",ut-je,5.94,.24,st,(5.28+nt)/2,_t,M,!0);for(const[bt,Gt]of[[ot,34.45],[35.95,_t]])te("Muro lateral médico con vano real",.24,2.68,Gt-bt,je,nt+1.34,(bt+Gt)/2,M,!0);te("Dintel puerta lateral Servicio Médico",.24,.45,1.5,je,nt+2.44,35.2,M);for(const bt of[34.45,35.95])te("Marco puerta lateral médico",.09,2.2,.07,je-.12,nt+1.1,bt,X);kt(2.23,5.28,3.1,4.55,[[32.24,34.6],[35,37.5],[38,40.6]],_t,!0);const ft=te("Cubierta metálica azul Servicio Médico",ut-je+.45,.15,_t-ot+.48,st,5.34,(_t+ot)/2,P);ft.rotation.x=.012,te("Alero superior oscuro médico",ut-je+.45,.13,.35,st,5.34,ot-.2,P),te("Volumen técnico posterior médico",5.8,1.04,4.2,-17.9,5.66,46.7,M),te("Cubierta técnica posterior médico",6.02,.13,4.45,-17.9,6.24,46.7,P),te("Aire acondicionado exterior médico",.82,.56,.29,-19.65,1.73,ot-.22,M);const yt=new We(new vn(.2,.2,.035,20),B);yt.rotation.x=Math.PI/2,yt.position.set(c(-19.65),1.73,l(ot-.39)),pe.add(yt);const vt=a.getObjectByName("Isotipo SENATI en relieve"),Ft=a.getObjectByName("Marca azul del isotipo");for(const[bt,Gt]of[[vt,ot-.21],[Ft,ot-.255]])if(bt){const Ut=bt.clone();Ut.name="Isotipo SENATI Servicio Médico",Ut.rotation.set(0,Math.PI,0),Ut.scale.set(.4,.4,.4),Ut.position.set(c(-25.85),1.72,l(Gt)),pe.add(Ut)}Ht("SENATI",.64,.21,-25.85,1.31,ot-.23),Ht("Servicio",.7,.23,-25.85,.86,ot-.23),Ht("Médico",.65,.23,-25.85,.6,ot-.23);const Yt=-29.55,tn=-26.33,dn=tn-Yt,qt=(Yt+tn)/2;te("Losa de unión terraza existente",dn,.24,5.9,qt,Et-.12,34.95,K),te("Viga azul continua del pasadizo",dn,.48,.33,qt,Et-.34,32.1,R),te("Muro blanco lateral del pasadizo",.22,2.45,7.55,Yt,nt+1.225,36.15,M,!0),te("Zócalo oscuro del pasadizo",.07,.16,7.55,Yt+.14,nt+.08,36.15,ne);for(const bt of[33.4,35.4,37])te("Luminaria interior Servicio Médico",.72,.045,.18,qt,1.85,bt,M);for(const bt of[32.03,37.87]){for(const Gt of[.26,.57,1.02])ae([-29.65,Et+Gt,bt],[je,Et+Gt,bt]);for(const Gt of[-28.9,-27.5,je])ae([Gt,Et,bt],[Gt,Et+1.03,bt])}z("Pasadizo cubierto Servicio Médico R23",qt,36.1,dn-.24,8.82,nt,"tile");const bn=b("Escalera Servicio Médico R23",c(qt),0,l(31.05));bn.userData.photoReference="CAFETERIA-R13",bn.rotation.y=Math.PI;const Ln=l(1.3),Cn=c(2.75),Ki=(nt-wt)/3;for(let bt=0;bt<3;bt++){const Gt=(bt+1)*Ki,Ut=S(bn,Cn,Gt,Ln/3,0,wt+Gt/2,Ln/2-(bt+.5)*Ln/3,K);Ut.name="Peldaño médico "+(bt+1);const Zt=S(bn,Cn,.095,.024,0,wt+Gt-.047,Ln/2-bt*Ln/3-.008,C);Zt.name="Contrahuella ocre médico"}d.push({stairs:!0,stepCount:3,x:c(qt),z:l(31.05),rot:Math.PI,w:Cn,run:Ln,low:wt,high:nt});for(const bt of[-1,1]){const Gt=bt*(Cn/2+.1),Ut=new We(_s(.18,Ln,wt+.56,nt+.56,wt-.08,wt-.08),R);Ut.name="Murete azul macizo Servicio Médico",Ut.position.x=Gt,Ut.castShadow=Ut.receiveShadow=!0,bn.add(Ut);const Zt=c(qt)-Gt;f.push({x0:Zt-.09,x1:Zt+.09,z0:l(30.4),z1:l(31.7)})}z("Camino adoquinado Servicio Médico R23",qt,29.92,2.8,.96,wt,"brick");const On=new We(_s(c(2.6),l(1.9),wt,nt,wt-.12,wt-.12),K);On.name="Rampa posterior del pasadizo R23",On.position.set(c(qt),0,l(41.45)),pe.add(On),d.push({ramp:!0,x:c(qt),z:l(41.45),rot:0,w:c(2.6),run:l(1.9),low:wt,high:nt});const yi=-9.25;z("Acceso alternativo médico",yi,29,1.75,2.8,wt,"concrete"),ie("Rampa de acceso · Edificio académico blanco R21",yi,30.7,c(1.55),l(2.2),wt,nt,Math.PI,-1.28),z("Descanso entrada alternativa médica",yi,32,1.68,.44,nt,"tile"),z("Interior provisional Servicio Médico",st,37.2,ut-je-.35,10.15,nt,"tile"),z("Umbral lateral Servicio Médico",je,35.2,.9,1.46,nt,"tile"),te("Tabique consultorio provisional",.16,2.65,3,-19.9,nt+1.325,37.9,M,!0),te("Tabique posterior recepción médica",ut-je-.35,2.65,.2,st,nt+1.325,42,M,!0),te("Mostrador médico",1.55,1.02,.55,-23.1,nt+.51,37.75,R,!0),te("Cubierta mostrador",1.65,.08,.68,-23.1,nt+1.06,37.75,M),te("Camilla provisional",.75,.68,1.88,-17.7,nt+.34,38.6,X,!0),te("Colchón camilla",.78,.15,1.9,-17.7,nt+.755,38.6,M),te("Escritorio consultorio",1.3,.76,.64,-15.6,nt+.38,39.3,K,!0),te("Armario médico",.8,1.85,.42,-13.5,nt+.925,41.65,M,!0);for(const bt of[-24.7,-23.9,-23.1]){te("Asiento de sala de espera",.48,.11,.49,bt,nt+.45,33.1,P,!0),te("Respaldo sala de espera",.48,.48,.08,bt,nt+.72,32.87,P);for(const Gt of[-.17,.17])te("Pata asiento",.055,.4,.055,bt+Gt,nt+.2,33.1,X);et("Asiento médico "+bt,bt,nt,33.1,{kind:"chair",title:"Sentarse · Servicio Médico",seatTop:nt+.5,yaw:0,range:1.4,priority:1})}const ti=new Ot;ti.name="NPC atención Servicio Médico",ti.userData.photoReference="CAFETERIA-R13",ti.position.set(c(-23.1),nt,l(38.35)),pe.add(ti),S(ti,.38,.55,.23,0,1.1,0,M);const bi=new We(new vi(.15,12,8),Ae("#b68e71",.9));bi.position.y=1.51,ti.add(bi);for(const bt of[-1,1])S(ti,.15,.74,.18,bt*.1,.4,0,P),S(ti,.12,.47,.14,bt*.26,1.06,0,M);et("Información Servicio Médico",-23.1,nt,37,{kind:"info",title:"Servicio Médico · orientación",body:"Recepción virtual. En una emergencia real, avisa al personal del campus o a los servicios de emergencia. El interior es una propuesta del videojuego.",range:1.6,priority:2}),et("Edificio académico blanco R21",yi,nt,32.5,{kind:"info",title:"Edificio académico blanco R21",body:"Servicio Médico · acceso alternativo y recepción virtual.",range:1.25,priority:-2});for(const[bt,Gt]of[[-25.9,-10.5],[-32.15,-30]]){z("Jardín Servicio Médico R23",(bt+Gt)/2,31.2,Gt-bt,1.16,-1,"grass");for(const Ut of[bt,Gt])te("Bordillo jardín médico",.085,.15,1.2,Ut,-1.075,31.2,C);for(let Ut=bt+.15;Ut<Gt;Ut+=1.45)te("Poste blanco jardín médico",.037,.44,.037,Ut,-.78,30.62,M);ae([bt+.12,-.66,30.62],[Gt-.12,-.66,30.62],.009,M),ae([bt+.12,-.82,30.62],[Gt-.12,-.82,30.62],.009,M)}const Xi=b("Árbol cónico Servicio Médico R23",c(-20.3),-1,l(31.22));Xi.userData.photoReference="CAFETERIA-R13",y(Xi,[0,0,0],[0,4.25,0],.095,_.trunk);const ni=new Dn(m,oe,125),Ei=new fn;for(let bt=0;bt<125;bt++){const Gt=(bt+.5)/125,Ut=bt*2.399963,Zt=(.62*(1-Gt)+.09)*(.35+.65*(bt*19%31)/31);Ei.position.set(Math.cos(Ut)*Zt,.35+Gt*3.85,Math.sin(Ut)*Zt);const nn=.24*(1-Gt)+.08;Ei.scale.set(nn*1.4,nn*1.55,nn*1.25),Ei.rotation.set(0,Ut,bt*.11),Ei.updateMatrix(),ni.setMatrixAt(bt,Ei.matrix)}ni.instanceMatrix.needsUpdate=!0,ni.computeBoundingSphere(),ni.castShadow=!0,Xi.add(ni),f.push({x0:c(-20.3)-.12,x1:c(-20.3)+.12,z0:l(31.22)-.12,z1:l(31.22)+.12});const Zn=-31.3,ai=31.35;te("Base gabinete contra incendios médico",.88,.19,.67,Zn,-.99,ai,K,!0),te("Gabinete rojo Servicio Médico",.79,.96,.24,Zn,-.13,ai,O,!0);for(const bt of[Zn-.33,Zn+.33])te("Soporte gabinete rojo",.065,.54,.065,bt,-.625,ai,O);ae([Zn-.52,-.91,ai],[Zn-.52,.7,ai],.04,O),ae([Zn-.63,.65,ai],[Zn-.41,.65,ai],.046,O),et("Gabinete médico información",Zn,-1.15,ai-.55,{kind:"info",title:"Gabinete contra incendios",body:"Equipo de protección. No manipular sin capacitación ni autorización.",range:1.4});const hi=-30.4,zn=30;for(const bt of[hi-.34,hi+.34])te("Soporte panel orientación",.045,1.4,.045,bt,-.45,zn,X);te("Panel orientación médico",.74,1,.07,hi,-.24,zn,M,!0),te("Cubierta blanca panel orientación",.9,.075,.23,hi,.3,zn,M);const Ys=T(pe,`SENATI
ORIENTACIÓN
↑ SERVICIO MÉDICO`,c(.7),.9,c(hi),-.24,l(zn-.05),"#174a98",Math.PI);Ys.name="Panel institucional de orientación R23",et("Panel mapa Servicio Médico",hi,-1.15,zn-.55,{kind:"info",title:"Orientación · Servicio Médico",body:"Estás junto al corredor inferior y la vía lateral. Servicio Médico: sube las tres gradas. Corredor académico: continúa a la derecha. Consulta el minimapa del campus.",range:1.55,priority:1})}W("Edificio académico beige R21",-6.8,18,39.7,49.8,F,5.3),z("Vereda longitudinal académica R21",4.9,36.15,26.6,1.3,-.96,"brick");for(const pe of[5.3])z("Senda de acceso a edificio R21",pe,33.65,1.72,3.7,-.96,"concrete");const ee=b("Jardín árido junto a la pirámide R21");ee.userData.photoReference="CAFETERIA-R13";const k=-27.55,ve=21,Me=2.65,Oe=1.25;U(ee,"Jardinera árida de piedra",Me,.12,Oe,k,.06,ve,D,!0),U(ee,"Tierra jardín árido",Me-.12,.025,Oe-.12,k,.127,ve,J);for(const pe of[ve-Oe/2,ve+Oe/2])U(ee,"Borde amarillo jardín árido",Me,.15,.1,k,.075,pe,C);for(const pe of[k-Me/2,k+Me/2])U(ee,"Borde amarillo jardín árido",.1,.15,Oe,pe,.075,ve,C);const Ye=new fn,It=new Dn(new Mr(1,0),D,170);It.name="Piedras ornamentales instanciadas";for(let pe=0;pe<170;pe++){const Re=k-Me*.45+Me*.9*(pe*71%173)/173,M=ve-Oe*.4+Oe*.8*(pe*43%179)/179;Ye.position.set(c(Re),.16,l(M)),Ye.scale.set(.035+pe%4*.013,.025+pe%3*.008,.04+pe%5*.009),Ye.rotation.set(pe*.42,pe*.87,0),Ye.updateMatrix(),It.setMatrixAt(pe,Ye.matrix)}It.instanceMatrix.needsUpdate=!0,It.computeBoundingSphere(),ee.add(It),Wt(k-.8,ve+.12,1.22),Wt(k+.18,ve-.3,1.55),Wt(k+.94,ve+.16,1.03);for(const[pe,Re]of[[k-.3,ve+.28],[k+.55,ve+.27]]){const M=new Ot;M.name="Agave jardín árido",M.position.set(c(pe),.15,l(Re)),M.userData.photoReference="CAFETERIA-R13",ee.add(M);for(let P=0;P<9;P++){const X=P*2.399963,H=[-.06,0,0,.06,0,0,.065,.22,.23,0,.6,.43,-.065,.22,.23],O=new Qt;O.setAttribute("position",new Vt(H,3)),O.setIndex([0,1,2,0,2,4,4,2,3]),O.computeVertexNormals();const K=new We(O,new Mn({color:"#3f6654",roughness:.93,side:un}));K.rotation.y=X,M.add(K)}}const St=new We(new vn(.18,.13,.27,12),E);St.position.set(c(k-.18),.28,l(ve-.32)),ee.add(St);const at=new Mn({color:"#dfddd0",roughness:.58,emissive:"#ffdeaa",emissiveIntensity:0});for(const pe of[-15,-3,9,21,31]){const Re=pe===31?31.85:23.03,M=pe===31?-1.15:-.96,P=b("Poste rojo con luminaria",c(pe),M,l(Re));P.userData.photoReference="CAFETERIA-R13";const X=Ae("#874438",.89,.12),H=new Rc([new $(0,0,0),new $(0,4,0),new $(0,4.85,.16),new $(0,5.35,.85),new $(0,5.48,1.3)]),O=new We(new _o(H,22,.047,7,!1),X);O.castShadow=!0,P.add(O),S(P,.24,.14,.24,0,.07,0,Y),S(P,.2,.105,.38,0,5.45,1.34,ne),S(P,.16,.025,.29,0,5.39,1.34,at)}const be=[];for(const pe of[-26,-12,2]){const M=a.children.filter(H=>/Árbol de tronco blanqueado|Palmera de tronco blanqueado/.test(H.name)).find(H=>Math.abs(H.position.x-c(pe))<.1&&Math.abs(H.position.z-l(34.2))<.1);if(!M||M.name.includes("Palmera"))continue;const P=new Ot;P.userData.photoReference="CAFETERIA-R13",P.position.y=4,M.add(P),be.push(P);const X=new Dn(m,g,42);for(let H=0;H<42;H++){const O=H*2.399963,K=1.45*Math.sqrt((H+.5)/42);Ye.position.set(Math.cos(O)*K,.15+Math.sin(H*2.1)*.33,Math.sin(O)*K),Ye.scale.set(.44,.22,.38),Ye.rotation.set(H*.1,O,0),Ye.updateMatrix(),X.setMatrixAt(H,Ye.matrix)}X.instanceMatrix.needsUpdate=!0,X.computeBoundingSphere(),X.castShadow=!0,P.add(X)}for(const[pe,Re]of[[7.4,34.2]]){const M=b("Árbol cónico académico R21",c(pe),-1,l(Re));M.userData.photoReference="CAFETERIA-R13",y(M,[0,0,0],[0,3.9,0],.1,_.trunk);for(let P=0;P<6;P++){const X=new We(new Ss(.67-P*.078,1.1,9),g);X.position.y=1.1+P*.54,X.castShadow=!0,M.add(X)}}const Qe=b("Relieve distante vía lateral R21",c(195),-1.3,0);Qe.userData.visualOnly=!0;const mt=[],pt=[];for(let pe=0;pe<=72;pe++){const Re=-100+pe*200/72,M=11+4.8*Math.sin(pe*.16)+2.4*Math.cos(pe*.35)+1.1*Math.sin(pe*.81);if(mt.push(0,0,l(Re),c(6+2*Math.sin(pe*.3)),Math.max(4,M),l(Re)),pe<72){const P=pe*2;pt.push(P,P+1,P+2,P+1,P+3,P+2)}}const ht=new Qt;ht.setAttribute("position",new Vt(mt,3)),ht.setIndex(pt),ht.computeVertexNormals(),Qe.add(new We(ht,new Mn({color:"#96979a",roughness:1,side:un})));const tt=b("NPC vía académica R21",c(-4.5),-.96,l(36.15));tt.userData.photoReference="CAFETERIA-R13",S(tt,.38,.52,.24,0,1.1,0,R);const Rt=new We(new vi(.16,12,8),Ae("#b98b6e",.9));Rt.position.y=1.51,tt.add(Rt);const lt=[];for(const pe of[-1,1]){const Re=new Ot;Re.userData.photoReference="CAFETERIA-R13",Re.position.set(pe*.105,.85,0),tt.add(Re),S(Re,.17,.7,.19,0,-.35,0,B),S(Re,.18,.11,.25,0,-.75,.03,ne),lt.push(Re)}let Xe=null,Te=-1/0;ct.userData.animate=pe=>{var M,P,X;const Re=pe*.001;if(!Xe&&pe-Te>1e3){let H=a;for(;H.parent;)H=H.parent;Xe=H.getObjectByName("Cielo atmosférico · solo visual"),Te=pe}at.emissiveIntensity=(((X=(P=(M=Xe==null?void 0:Xe.material)==null?void 0:M.uniforms)==null?void 0:P.night)==null?void 0:X.value)||0)*1.8,tt.position.x=c(-4.5+2.3*Math.sin(Re*.38)),tt.rotation.y=Math.cos(Re*.38)>0?Math.PI/2:-Math.PI/2,lt[0].rotation.x=.29*Math.sin(Re*6),lt[1].rotation.x=-lt[0].rotation.x;for(let H=0;H<be.length;H++)be[H].rotation.z=.013*Math.sin(Re*1.1+H)}}{const E=a.userData.tickCafeR16;a.userData.tickCafeR16=(F,R)=>{var B,Y;E==null||E(F,R),(Y=(B=le.userData).animate)==null||Y.call(B,F)}}{const E=a.userData.tickCafeR16;a.userData.tickCafeR16=(F,R)=>{var B,Y;E==null||E(F,R),(Y=(B=ct.userData).animate)==null||Y.call(B,F)}}F2({root:a,X:c,Z:l,group:b,box:S,beam:y,surface:z,mat:Ae,board:T,collisions:f,leafGeo:m,boxGeo:v,M:_});const Ct={left:c(-102),right:c(65),back:l(-44),front:l(59.5)},Dt=[{n:1,x:c(Le),z:l(29),time:"00:00"},{n:2,x:c(Le),z:l(21),time:"00:24"},{n:3,x:c(-39),z:l(8),time:"00:51"},{n:4,x:c(-39),z:l(-8),time:"01:12"},{n:5,x:c(0),z:l(-25),time:"02:03"},{n:6,x:c(42),z:l(-21),time:"03:18"},{n:7,x:c(33),z:l(29),time:"04:54"}];function V(E,F,R){const B=F-E.x,Y=R-E.z;return{x:Math.cos(E.rot)*B-Math.sin(E.rot)*Y,z:Math.sin(E.rot)*B+Math.cos(E.rot)*Y}}function A(E,F){for(const B of d.filter(Y=>Y.ramp||Y.stairs)){const Y=V(B,E,F);if(Math.abs(Y.x)<=B.w/2+.025&&Math.abs(Y.z)<=B.run/2+.025){const ne=O2((B.run/2-Y.z)/B.run,0,1);return B.low+(B.high-B.low)*(B.stepCount?Math.max(0,Math.min(B.stepCount,Math.ceil(ne*B.stepCount-1e-8)))/B.stepCount:ne)}}let R=-1.15;for(const B of d)B.ramp||B.stairs||E>=B.x0&&E<=B.x1&&F>=B.z0&&F<=B.z1&&(R=Math.max(R,B.y));return R}function fe(E,F,R=.18){const{x:B,z:Y}=F;if(B<Ct.left+R||B>Ct.right-R||Y<Ct.back+R||Y>Ct.front-R)return!1;const ne=B>=c(-56)+R&&B<=c(65)-R&&Y>=l(-44)+R&&Y<=l(43)-R,J=B<=c(-49)+R&&B>=c(-102)+R&&Y>=l(9)+R&&Y<=l(59.5)-R,g=B>=c(-59.55)+R&&B<=c(-55.5)&&Y>=l(-1.93)+R&&Y<=l(6.03)-R;return!ne&&!J&&!g||f.some(x=>B>x.x0-R&&B<x.x1+R&&Y>x.z0-R&&Y<x.z1+R)?!1:Math.abs(A(B,Y)-A(E.x,E.z))<=.3}const G=new Map;a.updateWorldMatrix(!0,!0);const me=a.matrixWorld.clone().invert();a.traverse(E=>{var R;if(!E.isMesh||!E.geometry.parameters||E.material.map||Array.isArray(E.material)||((R=E.parent)==null?void 0:R.userData.photoReference)==="CAFETERIA-R13")return;const F=JSON.stringify(E.geometry.parameters)+"/"+E.geometry.type+"/"+E.material.uuid;G.has(F)||G.set(F,[]),G.get(F).push(E)});for(const E of G.values()){if(E.length<3)continue;const F=E[0],R=new Dn(F.geometry,F.material,E.length);R.name="Mobiliario exterior repetido",R.castShadow=E.some(B=>B.castShadow),R.receiveShadow=!0,E.forEach((B,Y)=>{R.setMatrixAt(Y,me.clone().multiply(B.matrixWorld)),B.removeFromParent()}),R.instanceMatrix.needsUpdate=!0,a.add(R)}return{root:a,bounds:Ct,route:Dt,collisions:f,heightAt:A,canWalk:fe,inventory:p,rearAtrium:Ne}}const hs=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1,reflections:!1,particles:0,post:!1,ao:!1,bloom:!1,msaa:0}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:2048,enabled:!0,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:23e5,bump:!0,reflections:!0,particles:100,post:!1,ao:!1,bloom:!1,msaa:2}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:3072,enabled:!0,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:36e5,bump:!0,reflections:!0,particles:180,post:!0,ao:!0,bloom:!1,msaa:2}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0,reflections:!0,particles:320,post:!0,ao:!0,bloom:!0,msaa:4})});function yu(i,e="alto"){return Object.hasOwn(hs,i)?i:Object.hasOwn(hs,e)?e:"alto"}function k2(i,e,t,n,s=1){return Math.max(.55,Math.min(e,i.dpr,Math.sqrt(i.pixels/Math.max(1,t*n)))*Math.max(.65,Math.min(1,s)))}function V2(i,e){return e<48?Math.max(.65,i-.1):e<54?Math.max(.65,i-.05):e>=59?Math.min(1,i+.025):i}const lc=Object.freeze({day:{sky:13889023,ground:11314074,hemi:1.48,sun:2.28,fill:.36,sunColor:16774630,environment:1.18},sunset:{sky:15841680,ground:9269353,hemi:1.15,sun:1.68,fill:.4,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1582915,ground:5464445,hemi:.75,sun:.24,fill:.42,sunColor:10863862,environment:.32}}),G2=Object.freeze(["shadows","reflections","particles","post","ao","bloom"]);function bu(i={}){const e={};for(const t of G2)typeof(i==null?void 0:i[t])=="boolean"&&(e[t]=i[t]);return typeof(i==null?void 0:i.resolution)=="number"&&Number.isFinite(i.resolution)&&(e.resolution=Math.max(.65,Math.min(1,i.resolution))),typeof(i==null?void 0:i.cycle)=="number"&&Number.isFinite(i.cycle)&&(e.cycle=Math.max(60,Math.min(1800,i.cycle))),e}function Mo(i,e={}){const t=hs[yu(i)],n=bu(e);return{shadows:n.shadows??t.enabled,reflections:n.reflections??t.reflections,particles:n.particles===!1?0:n.particles===!0?Math.max(100,t.particles):t.particles,post:n.post??t.post,ao:n.ao??t.ao,bloom:n.bloom??t.bloom,resolution:n.resolution??1,cycle:n.cycle??360}}function H2(i={}){return{exposure:Math.max(.65,Math.min(1.65,Number.isFinite(i.exposure)?i.exposure:1)),fov:Math.max(32,Math.min(85,Number.isFinite(i.fov)?i.fov:55)),hideParticles:i.hideParticles===!0}}const Uh=360;function W2(i,e=Uh){e=Math.max(60,Number(e)||Uh);const t=(i%e+e)%e/e*4,n=Math.floor(t),s=t-n,r=["day","sunset","night","sunset"];return{from:r[n],to:r[(n+1)%4],mix:s*s*(3-2*s)}}const Nh={rain:["#60788d","#adbfce","#c0cbd3"],day:["#4b9cec","#d3edff","#f4f9ff"],sunset:["#7967ab","#f3bb83","#ffe0b3"],night:["#111c43","#263f66","#667c9b"]};function Nl(i){return{...lc[i]||lc.day,hemiColor:i==="night"?11192056:11917055,palette:Nh[i]||Nh.day,night:i==="night"?1:0,cloudAmount:i==="rain"?.96:i==="night"?.27:.69}}function rd(i,e,t){const n=(o,a)=>o+(a-o)*t,s=(o,a)=>new Lt(o).lerp(new Lt(a),t),r={};for(const o of["hemi","sun","fill","environment","night","cloudAmount"])r[o]=n(i[o],e[o]);for(const o of["sky","ground","hemiColor","sunColor"])r[o]=s(i[o],e[o]);return r.palette=i.palette.map((o,a)=>s(o,e.palette[a])),r}function uc(i,e,t){var h,u;const{scene:n,hemi:s,sun:r,fill:o}=i;e.currentClimate=t,(h=n.background)!=null&&h.isColor?n.background.set(t.sky):n.background=new Lt(t.sky),(u=n.fog)==null||u.color.copy(n.background);const a=e.preview?0:e.interiorBlend||0;if(s&&(s.intensity=t.hemi+(Math.max(.95,t.hemi)-t.hemi)*a,s.groundColor.set(t.ground),s.color.set(t.hemiColor)),r&&(r.color.set(t.sunColor),r.intensity=t.sun),o&&(o.intensity=t.fill+.16*a),n.environmentIntensity=e.environmentBase*t.environment,e.sky){e.sky.visible=!e.preview;const c=e.sky.material.uniforms;for(const[l,f]of["zenith","horizon","cloud"].entries())c[f].value.set(t.palette[l]);c.night.value=t.night,c.cloudAmount.value=t.cloudAmount}}function X2(i,e,t){var o;const{from:n,to:s,mix:r}=W2(t,(o=e.features)==null?void 0:o.cycle);uc(i,e,rd(Nl(n),Nl(s),r))}function q2(i=320){const e=new Qt,t=new Float32Array(i*6),n=[];let s=71;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296);for(let h=0;h<i;h++)n.push([(r()-.5)*24,r()*12,(r()-.5)*24,7+r()*4]);e.setAttribute("position",new Yn(t,3).setUsage(_f)),e.setDrawRange(0,i*2);const o=new Xs({color:12049407,transparent:!0,opacity:.28,depthWrite:!1}),a=new wr(e,o);return a.name="Lluvia visual de sesión",a.frustumCulled=!1,a.visible=!1,a.userData.visualOnly=!0,{mesh:a,update(h,u,c=i){a.position.set(u.x,u.y-3,u.z);const l=Math.min(i,c);e.setDrawRange(0,l*2);for(let f=0;f<l;f++){const d=n[f];d[1]-=d[3]*Math.min(.05,Math.max(0,h)),d[1]<0&&(d[1]+=12);const p=f*6;t.set([d[0],d[1],d[2],d[0]+.055,d[1]+.36,d[2]+.035],p)}e.attributes.position.needsUpdate=!0},dispose(){a.removeFromParent(),e.dispose(),o.dispose()}}}function j2(i=64){const e=new Qt,t=new Float32Array(i*3);for(let r=0;r<i;r++){const o=r*2.399963,a=4+r%17*.78;t.set([Math.cos(o)*a,r%11*.6,Math.sin(o)*a],r*3)}e.setAttribute("position",new Yn(t,3));const n=new lu({color:16769968,size:.045,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0}),s=new zf(e,n);return s.name="Partículas ambientales · solo visual",s.userData.visualOnly=!0,s.frustumCulled=!1,s.visible=!1,{mesh:s,update(r,o,a){s.position.set(o.x,o.y-3+Math.sin(r*4e-4)*.4,o.z),s.rotation.y=r*35e-6,e.setDrawRange(0,Math.min(i,a))}}}function Y2(){const i=new Rn({uniforms:{zenith:{value:new Lt("#4b9cec")},horizon:{value:new Lt("#d3edff")},cloud:{value:new Lt("#f4f9ff")},time:{value:0},night:{value:0},cloudAmount:{value:.7}},vertexShader:`varying vec3 vDirection;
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
   }`,side:qn,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),e=new We(new Pi(1,1,1),i);return e.name="Cielo atmosférico · solo visual",e.scale.setScalar(450),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.visualRevision="R6.1-CAMPUS",e}function Z2(i,e){const t=Math.max(6,Math.min(180,Number(e)||56));return i?{left:-t,right:t,top:t,bottom:-t,near:.2,far:35}:{left:-t,right:t,top:t*.83,bottom:-t*.83,near:1,far:t*3.6}}class J2 extends Cf{constructor(){super();const e=new Pi;e.deleteAttribute("uv");const t=new Mn({side:qn}),n=new Mn,s=new Cr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new We(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Dn(e,n,6),a=new fn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const h=new We(e,dr(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const u=new We(e,dr(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const c=new We(e,dr(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);const l=new We(e,dr(43));l.position.set(-.462,8.89,14.52),l.scale.set(4.38,5.441,.088),this.add(l);const f=new We(e,dr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new We(e,dr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function dr(i){return new Xf({color:0,emissive:16777215,emissiveIntensity:i})}const pa=new $(Math.cos(48*Math.PI/180)*Math.sin(46*Math.PI/180),Math.sin(48*Math.PI/180),Math.cos(48*Math.PI/180)*Math.cos(46*Math.PI/180)).normalize();let rs=null;function $2(){if(rs)return rs;const i=512,e=256,t=new Float32Array(i*e*4);for(let n=0;n<e;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,o=(n+.5)/e,a=Math.PI*o,h=(r-.5)*2*Math.PI,u=Math.cos(a),c=Math.sin(a)*Math.cos(h),l=Math.sin(a)*Math.sin(h),f=Math.exp(-Math.abs(u)*5),d=Math.max(0,c*pa.x+u*pa.y+l*pa.z),p=24*Math.pow(d,1800)+1.7*Math.pow(d,48),_=(n*i+s)*4,v=u>0;t.set([(v?.32+.42*f:.19)+p,(v?.57+.26*f:.17)+p*.89,(v?.98+.04*f:.14)+p*.73,1],_)}return rs=new Ir(t,i,e,li,Ai),rs.mapping=no,rs.colorSpace=Es,rs.minFilter=rs.magFilter=Mi,rs.needsUpdate=!0,rs}function K2(i,e=!1){const t=new cc(i);let n;try{return e?(n=new J2,t.fromScene(n,.05)):t.fromEquirectangular($2())}finally{n==null||n.dispose(),t.dispose()}}function od(i,e,t,n=!1){var s;if(!e.sky){const r=Y2();i.add(r),e.sky=r}e.sky.visible=!n,n||(i.fog||(i.fog=new Ec(13623541,.0028)),i.fog.isFogExp2&&(i.fog.density=t==="rain"?.005:t==="night"?.0032:.0016),i.fog.color.copy((s=i.background)!=null&&s.isColor?i.background:new Lt(13889023)))}function Q2(i,e,t){if(!i)return;e?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(pa).multiplyScalar(Math.max(65,t*1.65)),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,Z2(e,t)),n.updateProjectionMatrix(),i.shadow.bias=-3e-4,i.shadow.normalBias=.028,i.shadow.radius=2.5,i.shadow.needsUpdate=!0}const Bs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class js{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ex=new Pc(-1,1,1,-1,0,1);class tx extends Qt{constructor(){super(),this.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vt([0,2,0,0,2,0],2))}}const nx=new tx;class Ic{constructor(e){this._mesh=new We(nx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ex)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ix extends js{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Rn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Bi.clone(e.uniforms),this.material=new Rn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ic(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Fh extends js{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class sx extends js{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class rx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ze);this._width=n.width,this._height=n.height,t=new oi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Si}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ix(Bs),this.copyPass.material.blending=Gn,this.clock=new Jf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Fh!==void 0&&(o instanceof Fh?n=!0:o instanceof sx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ox extends js{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Lt}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const sa={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ze},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new cn},cameraProjectionMatrixInverse:{value:new cn},cameraWorldMatrix:{value:new cn},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new $(-1,-1,-1)},sceneBoxMax:{value:new $(1,1,1)}},vertexShader:`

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
		}`},ra={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},xl={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function ax(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=cx(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=t[o],h=2*Math.PI*a/n,u=new $(Math.cos(h),Math.sin(h),0).normalize();s[o*4]=(u.x*.5+.5)*255,s[o*4+1]=(u.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new Ir(s,e,e);return r.wrapS=Qn,r.wrapT=Qn,r.needsUpdate=!0,r}function cx(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}const oa={defines:{SAMPLES:16,SAMPLE_VECTORS:ad(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ze},cameraProjectionMatrixInverse:{value:new cn},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function ad(i,e,t){const n=lx(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function lx(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new $(Math.cos(r),Math.sin(r),o))}return n}class ux{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,h=Math.floor(e+a),u=Math.floor(t+a),c=(3-Math.sqrt(3))/6,l=(h+u)*c,f=h-l,d=u-l,p=e-f,_=t-d;let v,m;p>_?(v=1,m=0):(v=0,m=1);const S=p-v+c,b=_-m+c,y=p-1+2*c,N=_-1+2*c,L=h&255,q=u&255,z=this.perm[L+this.perm[q]]%12,T=this.perm[L+v+this.perm[q+m]]%12,w=this.perm[L+1+this.perm[q+1]]%12;let j=.5-p*p-_*_;j<0?n=0:(j*=j,n=j*j*this._dot(this.grad3[z],p,_));let ie=.5-S*S-b*b;ie<0?s=0:(ie*=ie,s=ie*ie*this._dot(this.grad3[T],S,b));let re=.5-y*y-N*N;return re<0?r=0:(re*=re,r=re*re*this._dot(this.grad3[w],y,N)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a;const u=(e+t+n)*.3333333333333333,c=Math.floor(e+u),l=Math.floor(t+u),f=Math.floor(n+u),d=1/6,p=(c+l+f)*d,_=c-p,v=l-p,m=f-p,S=e-_,b=t-v,y=n-m;let N,L,q,z,T,w;S>=b?b>=y?(N=1,L=0,q=0,z=1,T=1,w=0):S>=y?(N=1,L=0,q=0,z=1,T=0,w=1):(N=0,L=0,q=1,z=1,T=0,w=1):b<y?(N=0,L=0,q=1,z=0,T=1,w=1):S<y?(N=0,L=1,q=0,z=0,T=1,w=1):(N=0,L=1,q=0,z=1,T=1,w=0);const j=S-N+d,ie=b-L+d,re=y-q+d,he=S-z+2*d,ce=b-T+2*d,xe=y-w+2*d,Be=S-1+3*d,de=b-1+3*d,Ce=y-1+3*d,Ue=c&255,$e=l&255,Le=f&255,He=this.perm[Ue+this.perm[$e+this.perm[Le]]]%12,ct=this.perm[Ue+N+this.perm[$e+L+this.perm[Le+q]]]%12,Ie=this.perm[Ue+z+this.perm[$e+T+this.perm[Le+w]]]%12,le=this.perm[Ue+1+this.perm[$e+1+this.perm[Le+1]]]%12;let ue=.6-S*S-b*b-y*y;ue<0?s=0:(ue*=ue,s=ue*ue*this._dot3(this.grad3[He],S,b,y));let ze=.6-j*j-ie*ie-re*re;ze<0?r=0:(ze*=ze,r=ze*ze*this._dot3(this.grad3[ct],j,ie,re));let _e=.6-he*he-ce*ce-xe*xe;_e<0?o=0:(_e*=_e,o=_e*_e*this._dot3(this.grad3[Ie],he,ce,xe));let Pe=.6-Be*Be-de*de-Ce*Ce;return Pe<0?a=0:(Pe*=Pe,a=Pe*Pe*this._dot3(this.grad3[le],Be,de,Ce)),32*(s+r+o+a)}noise4d(e,t,n,s){const r=this.grad4,o=this.simplex,a=this.perm,h=(Math.sqrt(5)-1)/4,u=(5-Math.sqrt(5))/20;let c,l,f,d,p;const _=(e+t+n+s)*h,v=Math.floor(e+_),m=Math.floor(t+_),S=Math.floor(n+_),b=Math.floor(s+_),y=(v+m+S+b)*u,N=v-y,L=m-y,q=S-y,z=b-y,T=e-N,w=t-L,j=n-q,ie=s-z,re=T>w?32:0,he=T>j?16:0,ce=w>j?8:0,xe=T>ie?4:0,Be=w>ie?2:0,de=j>ie?1:0,Ce=re+he+ce+xe+Be+de,Ue=o[Ce][0]>=3?1:0,$e=o[Ce][1]>=3?1:0,Le=o[Ce][2]>=3?1:0,He=o[Ce][3]>=3?1:0,ct=o[Ce][0]>=2?1:0,Ie=o[Ce][1]>=2?1:0,le=o[Ce][2]>=2?1:0,ue=o[Ce][3]>=2?1:0,ze=o[Ce][0]>=1?1:0,_e=o[Ce][1]>=1?1:0,Pe=o[Ce][2]>=1?1:0,dt=o[Ce][3]>=1?1:0,Nt=T-Ue+u,Z=w-$e+u,Ne=j-Le+u,Ee=ie-He+u,we=T-ct+2*u,De=w-Ie+2*u,Fe=j-le+2*u,Ve=ie-ue+2*u,Ke=T-ze+3*u,Ct=w-_e+3*u,Dt=j-Pe+3*u,V=ie-dt+3*u,A=T-1+4*u,fe=w-1+4*u,G=j-1+4*u,me=ie-1+4*u,se=v&255,ke=m&255,ye=S&255,E=b&255,F=a[se+a[ke+a[ye+a[E]]]]%32,R=a[se+Ue+a[ke+$e+a[ye+Le+a[E+He]]]]%32,B=a[se+ct+a[ke+Ie+a[ye+le+a[E+ue]]]]%32,Y=a[se+ze+a[ke+_e+a[ye+Pe+a[E+dt]]]]%32,ne=a[se+1+a[ke+1+a[ye+1+a[E+1]]]]%32;let J=.6-T*T-w*w-j*j-ie*ie;J<0?c=0:(J*=J,c=J*J*this._dot4(r[F],T,w,j,ie));let g=.6-Nt*Nt-Z*Z-Ne*Ne-Ee*Ee;g<0?l=0:(g*=g,l=g*g*this._dot4(r[R],Nt,Z,Ne,Ee));let x=.6-we*we-De*De-Fe*Fe-Ve*Ve;x<0?f=0:(x*=x,f=x*x*this._dot4(r[B],we,De,Fe,Ve));let C=.6-Ke*Ke-Ct*Ct-Dt*Dt-V*V;C<0?d=0:(C*=C,d=C*C*this._dot4(r[Y],Ke,Ct,Dt,V));let D=.6-A*A-fe*fe-G*G-me*me;return D<0?p=0:(D*=D,p=D*D*this._dot4(r[ne],A,fe,G,me)),27*(c+l+f+d+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class Ui extends js{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=ax(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new oi(this.width,this.height,{type:Si}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Rn({defines:Object.assign({},sa.defines),uniforms:Bi.clone(sa.uniforms),vertexShader:sa.vertexShader,fragmentShader:sa.fragmentShader,blending:Gn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Wf,this.normalMaterial.blending=Gn,this.pdMaterial=new Rn({defines:Object.assign({},oa.defines),uniforms:Bi.clone(oa.uniforms),vertexShader:oa.vertexShader,fragmentShader:oa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Rn({defines:Object.assign({},ra.defines),uniforms:Bi.clone(ra.uniforms),vertexShader:ra.vertexShader,fragmentShader:ra.fragmentShader,blending:Gn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Rn({uniforms:Bi.clone(Bs.uniforms),vertexShader:Bs.vertexShader,fragmentShader:Bs.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:_a,blendDst:pr,blendEquation:wi,blendSrcAlpha:va,blendDstAlpha:pr,blendEquationAlpha:wi}),this.blendMaterial=new Rn({uniforms:Bi.clone(xl.uniforms),vertexShader:xl.vertexShader,fragmentShader:xl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:kl,blendSrc:_a,blendDst:pr,blendEquation:wi,blendSrcAlpha:va,blendDstAlpha:pr,blendEquationAlpha:wi}),this._fsQuad=new Ic(null),this._originalClearColor=new Lt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new wc,this.depthTexture.format=Ws,this.depthTexture.type=Hs,this.normalRenderTarget=new oi(this.width,this.height,{minFilter:ei,magFilter:ei,type:Si,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=ad(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Ui.OUTPUT.Off:break;case Ui.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Gn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Ui.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Gn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Ui.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Gn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Ui.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Ui.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Gn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Ui.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Gn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new ux,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){const h=o,u=a;s[(o*e+a)*4]=(t.noise(h,u)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(h+e,u)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(h,u+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(h+e,u+e)*.5+.5)*255}const r=new Ir(s,e,e,li,Ri);return r.wrapS=Qn,r.wrapT=Qn,r.needsUpdate=!0,r}}Ui.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const hx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Lt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Pr extends js{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ze(e.x,e.y):new Ze(256,256),this.clearColor=new Lt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new oi(r,o,{type:Si}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const l=new oi(r,o,{type:Si});l.texture.name="UnrealBloomPass.h"+c,l.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(l);const f=new oi(r,o,{type:Si});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=hx;this.highPassUniforms=Bi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Rn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const h=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(h[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ze(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Bi.clone(Bs.uniforms),this.blendMaterial=new Rn({uniforms:this.copyUniforms,vertexShader:Bs.vertexShader,fragmentShader:Bs.fragmentShader,blending:ma,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Lt,this._oldClearAlpha=1,this._basic=new Hn,this._fsQuad=new Ic(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ze(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this._fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[h].uniforms.direction.value=Pr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=Pr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[h];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Rn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ze(.5,.5)},direction:{value:new Ze(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new Rn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Pr.BlurDirectionX=new Ze(1,0);Pr.BlurDirectionY=new Ze(0,1);const aa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class fx extends js{constructor(){super(),this.uniforms=Bi.clone(aa.uniforms),this.material=new Hf({name:aa.name,uniforms:this.uniforms,vertexShader:aa.vertexShader,fragmentShader:aa.fragmentShader}),this._fsQuad=new Ic(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ln.getTransfer(this._outputColorSpace)===_n&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Vl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Gl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Hl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===pc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Xl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ql?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Wl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class dx{constructor(e,t,n){const s=e.getSize(new Ze),r=new oi(Math.max(1,s.x),Math.max(1,s.y),{type:Si,depthBuffer:!0,samples:Math.min(4,e.capabilities.maxSamples||0)});this.composer=new rx(e,r),this.renderPass=new ox(t,n),this.ao=new Ui(t,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=Ui.OUTPUT.Default,this.ao.blendIntensity=.4,this.ao.updateGtaoMaterial({radius:.46,distanceExponent:1.35,thickness:.23,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new Pr(s,.1,.28,1.15),this.output=new fx;for(const o of[this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(o);this.size=new Ze,this.ratio=0}render(e,t,n,{ao:s=!0,bloom:r=!0,msaa:o=2,aoScale:a=.5}={}){const h=e.getSize(new Ze),u=e.getPixelRatio(),c=Math.min(o,e.capabilities.maxSamples||0);this.composer.renderTarget1.samples!==c&&(this.composer.renderTarget1.samples=c,this.composer.renderTarget2.samples=c,this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.ratio=0),(!h.equals(this.size)||this.ratio!==u||this.aoScale!==a)&&(this.aoScale=a,this.size.copy(h),this.ratio=u,this.composer.setPixelRatio(u),this.composer.setSize(h.x,h.y),this.ao.setSize(Math.max(1,Math.floor(h.x*u*a)),Math.max(1,Math.floor(h.y*u*a)))),this.renderPass.scene=t,this.renderPass.camera=n,this.ao.scene=t,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const l=[],f=this.ao.render;this.ao.render=function(...d){t.traverseVisible(p=>{var _,v;p.isMesh&&(p.name==="Cielo atmosférico · solo visual"||(Array.isArray(p.material)?p.material.some(m=>m.transparent||m.alphaTest>0):(_=p.material)!=null&&_.transparent||((v=p.material)==null?void 0:v.alphaTest)>0)||p.userData.visualOnly)&&(l.push(p),p.visible=!1)});try{return f.apply(this,d)}finally{for(const p of l)p.visible=!0;l.length=0}};try{this.composer.render()}finally{this.ao.render=f}}dispose(){var e;for(const t of[this.renderPass,this.ao,this.bloom,this.output])(e=t.dispose)==null||e.call(t);this.composer.dispose()}}const vl=new Map;function ca(i,e){let t=Math.imul(i+61,374761393)+Math.imul(e+97,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function gi(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=i-n,o=e-s;r=r*r*(3-2*r),o=o*o*(3-2*o);const a=f=>(f%t+t)%t,h=ca(a(n),a(s)),u=ca(a(n+1),a(s)),c=ca(a(n),a(s+1)),l=ca(a(n+1),a(s+1));return(h+(u-h)*r)*(1-o)+(c+(l-c)*r)*o}function px(i,e,t){if(i==="tile"){const n=Math.min(e%.25,.25-e%.25,t%.25,.25-t%.25);return Math.min(1,n/.009)*.8+gi(e*16,t*16,16)*.025}return i==="asphalt"?.5+.16*(gi(e*128,t*128,128)-.5)+.12*(gi(e*64,t*64,64)-.5):i==="bark"?.5+.15*Math.sin(e*2*Math.PI*18+gi(e*8,t*8,8)*2)+.12*gi(e*64,t*8,8):i==="wood"?.5+.12*Math.sin(t*2*Math.PI*18+gi(e*8,t*8,8)*1.7)+.04*gi(e*32,t*32,32):i==="metal"?.5+.045*gi(e*64,t*64,64)+.026*Math.sin(t*2*Math.PI*64):i==="plastic"?.5+.025*gi(e*32,t*32,32):i==="fabric"?.5+.08*Math.sin(e*2*Math.PI*48)*Math.sin(t*2*Math.PI*48)+.05*gi(e*16,t*16,16):.5+.2*(gi(e*8,t*8,8)-.5)+.13*(gi(e*32,t*32,32)-.5)+.06*(gi(e*128,t*128,128)-.5)}function _l(i,e,t){const n=new Ir(i,e,e);return n.wrapS=n.wrapT=Qn,n.repeat.set(t,t),n.magFilter=Mi,n.minFilter=cs,n.generateMipmaps=!0,n.needsUpdate=!0,n}function cd(i){if(vl.has(i))return vl.get(i);const e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(e*e*4),r=new Uint8Array(e*e*4);for(let u=0;u<e;u++)for(let c=0;c<e;c++)t[u*e+c]=px(i,c/e,u/e);const o=(u,c)=>t[(c+e)%e*e+(u+e)%e];for(let u=0;u<e;u++)for(let c=0;c<e;c++){const l=(u*e+c)*4,f=(o(c+1,u)-o(c-1,u))*2,d=(o(c,u+1)-o(c,u-1))*2,p=Math.hypot(f,d,1);n.set([Math.round(127.5*(1-f/p)),Math.round(127.5*(1-d/p)),Math.round(127.5*(1+1/p)),255],l);const _=Math.round(Er.clamp((i==="tile"?.62:i==="wood"?.66:i==="metal"?.4:i==="plastic"?.52:i==="fabric"?.9:i==="asphalt"?.78:.85)+(o(c,u)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([_,_,_,255],l);const v=Math.round(255*(.76+.24*Er.clamp(o(c,u),0,1)));r.set([v,v,v,255],l)}const a=i==="tile"?5:i==="fabric"?1:3,h={normal:_l(n,e,a),rough:_l(s,e,a),ao:_l(r,e,a)};return vl.set(i,h),h}function mx(i){var t,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(t=i.userData)!=null&&t.senatiAuthored)return null;if(["fabric","wood","metal","plastic","concrete","tile","asphalt","bark"].includes((n=i.userData)==null?void 0:n.senatiSurface))return i.userData.senatiSurface;if(i.metalness>=.45&&!i.map)return"metal";if(!i.map&&/madera|wood/i.test(i.name))return"wood";if(!i.map&&/pl[aá]stico|plastic/i.test(i.name))return"plastic";const e=i.map;return e?((s=e.image)==null?void 0:s.width)===128&&e.image.height===128&&e.repeat.x===3&&e.repeat.y===3&&i.roughness>=.85?"concrete":((r=e.image)==null?void 0:r.width)===256&&e.image.height===256&&e.repeat.x===5&&e.repeat.y===5?"tile":null:null}function gx(i,e,t,n){const s=t?cd(e):null,r=s&&!n.normalMap?s.normal:n.normalMap,o=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===o||(i.normalMap=r,i.roughnessMap=o,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(e==="concrete"?.28:e==="tile"?.18:e==="metal"?.08:e==="plastic"?.07:e==="wood"?.16:.2),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const Sr=new Map,Ml=new Map;function xx(i,e=3,t=3){const n=i+":"+e+":"+t;if(Ml.has(n))return Ml.get(n);const s=cd(i),r=a=>{const h=a.clone();return h.repeat.set(e,t),h.needsUpdate=!0,h},o={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return Ml.set(n,o),o}function vx(i,e,t=3,n=3){const s=xx(e,t,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.75,i.normalScale.setScalar(e==="asphalt"?.45:e==="concrete"?.23:e==="bark"?.3:.18),i.roughness=1,i.metalness=0,i.userData.senatiSurface=e,i.userData.senatiAuthored=!0,i}function _x(i="#0047BA"){return new Kn({color:i,metalness:.35,roughness:.32,clearcoat:.4,clearcoatRoughness:.22})}function Mx(){if(Sr.has("office"))return Sr.get("office");const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#111820",e.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)e.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",e.fillRect(s*32+4,n*42+4,24,13),e.fillStyle="#202831",e.fillRect(s*32+6,n*42+21,20,17);const t=new Vn(i);return t.colorSpace=xn,t.wrapS=t.wrapT=Qn,Sr.set("office",t),t}function Sx({color:i="#1e2d38",opacity:e=1,office:t=!0}={}){return new Kn({color:i,roughness:.2,metalness:.05,ior:1.46,reflectivity:.55,clearcoat:.48,clearcoatRoughness:.16,envMapIntensity:1.05,transparent:e<1,opacity:e,depthWrite:e===1,side:e<1?un:$i,emissive:t?13030627:0,emissiveMap:t?Mx():null,emissiveIntensity:t?.12:0})}function yx(i){const e="paint:"+i;return Sr.has(e)||Sr.set(e,new Kn({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),Sr.get(e)}const Oh=new WeakMap,Sl=new WeakMap;function bx(i){var n;if(Sl.has(i))return Sl.get(i);let e=i,t=!1;for(;e;){if((n=e.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){t=!0;break}e=e.parent}return Sl.set(i,t),t}function Ex(i,e){var u,c,l,f,d;if(!(e!=null&&e.isMeshStandardMaterial)&&!(e!=null&&e.isMeshBasicMaterial)||(u=e.userData)!=null&&u.senatiV20RenderMaterial||(c=e.userData)!=null&&c.senatiAuthored||e.transparent&&e.opacity<=.21)return null;const t=i.name||"",n=(l=e.color)==null?void 0:l.getHexString(),s=e.map;let r=i,o=!1,a=!1,h=!1;for(;r;){const p=r.name||"";o||(o=p.startsWith("Fachada larga")),a||(a=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(p)),h||(h=/^(Árbol de tronco|Palmera de tronco)/.test(p)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(t)?"letters":/^Luz de vestíbulo$/.test(t)?"lamp":/^Texto posterior completo$/.test(t)?"sign":/Mampara posterior| · ventana \d+$/.test(t)||o&&["2d434d","455860","5b727b","27333a"].includes(n)||e.isMeshPhysicalMaterial&&e.transparent&&e.opacity>.21&&!s?"glass":e.isMeshStandardMaterial&&((f=s==null?void 0:s.image)==null?void 0:f.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&e.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(t)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(t)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(t)?"tile":"concrete":((d=s==null?void 0:s.image)==null?void 0:d.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&e.roughness>=.8?"tile":h&&n==="75634d"?"bark":h&&["34633d","487a44","78a349","648c40"].includes(n)?"foliage":!s&&["253d42","2d434d","455860","5b727b","27333a"].includes(n)?"glass":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(t)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":a&&!s&&e.metalness===.25&&e.roughness===.4?"paint":null}function Tx(i,e){var s;let t=Oh.get(i);if(t||(t=new Map,Oh.set(i,t)),t.has(e))return t.get(e);let n;if(["concrete","tile","asphalt","bark"].includes(e)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(vx(n,e,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),e==="concrete"&&(n.normalScale.setScalar(.16),n.aoMapIntensity=.38),e==="tile"&&(n.normalScale.setScalar(.18),n.aoMapIntensity=.42),i.map&&i.map.rotation)for(const o of["normalMap","roughnessMap","aoMap"]){const a=n[o].clone();a.rotation=i.map.rotation,a.center.copy(i.map.center),a.offset.copy(i.map.offset),a.needsUpdate=!0,n[o]=a}}else e==="glass"?(n=Sx({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity,n.roughness=.23,n.envMapIntensity=1.12,n.clearcoat=.4,n.clearcoatRoughness=.18):e==="panel"?n=_x(i.color.clone()):e==="paint"?n=yx(i.color.getHexString().replace(/^/,"#")).clone():e==="foliage"?(n=i.clone(),n.roughness=.82,n.metalness=0,n.emissive.copy(i.color),n.emissiveIntensity=.075):e==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(e==="letters"||e==="lamp"||e==="sign")&&(n=new Mn({color:i.color.clone(),map:i.map||null,roughness:e==="letters"?.25:.55,metalness:0,emissive:e==="lamp"?16768936:14412542,emissiveIntensity:e==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},t.set(e,n),n):i}function wx(i){if(!i.isMesh||Array.isArray(i.material)||!bx(i))return;const e=i.material,t=Ex(i,e);t&&(i.material=Tx(e,t))}const ld="senati3d.calidad-grafica",ud="senati3d.resolucion-adaptativa",yl=new WeakMap,Lc="senati3d.visual-fase1";function Fl(){try{return bu(JSON.parse(Eu(Lc,"{}")))}catch{return{}}}function Bh(i){return{...ui(i).features}}function kh(i,e,t){const n=ui(i);return n.overrides=bu({...n.overrides,[e]:t}),n.features=Mo(n.key,n.overrides),So(Lc,JSON.stringify(n.overrides)),n.context&&Tu(n.context,n.key,{persist:!1}),{...n.features}}function Ax(i){const e=ui(i);return e.overrides={},So(Lc,"{}"),e.context&&Tu(e.context,e.key,{persist:!1}),{...e.features}}function Gx(i,e=null){ui(i).photo=e?H2(e):null}function Hx(i,e){ui(i).interior=e}function Rx({mobile:i=!1}={}){return i?"equilibrado":"alto"}function Eu(i,e){try{return localStorage.getItem(i)??e}catch{return e}}function So(i,e){try{localStorage.setItem(i,e)}catch{}}function hd(){var i;return yu(Eu(ld,Rx({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function fd(){return Eu(ud,"true")==="true"}function dd(){return Fl().ao??Mo(hd()).ao}function Cx(i,e){const t=ui(i);t.overrides={...t.overrides,ao:!!e,...e?{post:!0}:{}},t.features=Mo(t.key,t.overrides),t.postFailed=!1,So(Lc,JSON.stringify(t.overrides))}function ui(i){return yl.has(i)||yl.set(i,{key:"alto",adaptive:1,auto:fd(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,overrides:Fl(),features:Mo("alto",Fl()),contact:dd(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),yl.get(i)}function hc(i,e){const t=i.getSize(new Ze),n=k2(hs[e.key],window.devicePixelRatio||1,t.x,t.y,e.auto?e.adaptive:1)*e.features.resolution,s=Math.max(.55,n);Math.abs(s-i.getPixelRatio())>.015&&i.setPixelRatio(s),e.lastDpr=s}function Px(i,e,t){const n=e.preview?"preview":"campus";if(e.environments??(e.environments={}),!e.environments[n])try{e.environments[n]=K2(i,e.preview)}catch(s){console.warn("IBL no disponible",s)}e.environment=e.environments[n]??null}function Dx(i,e,t){const n=hs[e.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,o=new Set;t.traverseVisible(a=>{var h;if(!(!a.isMesh||!a.material)){wx(a);for(const u of Array.isArray(a.material)?a.material:[a.material]){if(!u||r.has(u))continue;r.add(u);const c=mx(u);let l=e.materialState.get(u);if((h=u.userData)!=null&&h.senatiAuthored){l||(l={authored:!0,normalMap:u.normalMap,roughnessMap:u.roughnessMap,aoMap:u.aoMap,roughness:u.roughness},e.materialState.set(u,l));const f=n.bump?l.normalMap:null,d=n.bump?l.roughnessMap:null,p=n.bump?l.aoMap:null;(u.normalMap!==f||u.roughnessMap!==d||u.aoMap!==p)&&(u.normalMap=f,u.roughnessMap=d,u.aoMap=p,u.roughness=n.bump?l.roughness:.85,u.needsUpdate=!0)}c&&!l&&(l={kind:c,normalMap:u.normalMap,roughnessMap:u.roughnessMap,normalScale:u.normalScale.clone(),roughness:u.roughness},e.materialState.set(u,l)),l&&!l.authored&&gx(u,l.kind,n.bump,l);for(const f of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const d=u[f];if(!d||d.isRenderTargetTexture||o.has(d))continue;o.add(d);const p=Math.min(s,n.anisotropy);d.anisotropy!==p&&(d.anisotropy=p,d.needsUpdate=!0)}}}})}function Wx(i,e="day"){const{renderer:t,scene:n}=i,s=ui(t),r=Object.hasOwn(lc,e)?e:"day";s.climate=r,s.autoClimate=e==="auto",s.climateContext=i,s.cycleStart=performance.now(),s.lastClimate=-1/0,od(n,s,r,s.preview),s.environmentBase=hs[s.key].environment;const o=Nl(r);s.currentClimate&&!s.preview&&!s.autoClimate?s.climateTransition={from:s.currentClimate,to:o,start:performance.now()}:(s.climateTransition=null,uc(i,s,o)),t.shadowMap.needsUpdate=!0}function Tu(i,e,{persist:t=!0}={}){var c,l,f;const{renderer:n,sun:s,scene:r,shadowRadius:o=54}=i,a=yu(e),h=hs[a],u=ui(n);if(u.context=i,u.key=a,u.adaptive=1,u.lastScan=-1/0,u.preview=o<10,u.features=Mo(a,u.overrides),u.postFailed=!1,n.outputColorSpace=xn,n.toneMapping=pc,n.toneMappingExposure=h.exposure,n.shadowMap.enabled=u.features.shadows,n.shadowMap.type=Bl,n.shadowMap.autoUpdate=!1,s){s.castShadow=u.features.shadows;const d=n.capabilities.maxTextureSize||4096,p=Math.max(512,Math.min(h.shadow,d));(s.shadow.mapSize.x!==p||s.shadow.mapSize.y!==p)&&((c=s.shadow.map)==null||c.dispose(),s.shadow.map=null,s.shadow.mapSize.set(p,p)),Q2(s,u.preview,o),s.shadow.needsUpdate=!0}u.features.reflections&&Px(n,u),r.environment=u.features.reflections?((l=u.environment)==null?void 0:l.texture)??null:null,od(r,u,u.climate,u.preview),u.environmentBase=h.environment,r.environmentIntensity=h.environment*(((f=u.currentClimate)==null?void 0:f.environment)??lc[u.climate].environment),hc(n,u),n.shadowMap.needsUpdate=!0,t&&So(ld,a);for(const d of u.controlSync||[])d();return a}function Ix(i,e){const t=ui(i);t.auto=!!e,t.adaptive=1,So(ud,String(t.auto)),hc(i,t)}function Xx(i,e,t){const n=ui(i);n.weatherOutside=t,n.weatherScene=e}function qx(i,e,t){var p,_,v,m,S,b,y;const n=ui(i),s=performance.now(),r=hs[n.key],o=Math.min(.05,Math.max(0,(s-(n.lastWeatherFrame??s))/1e3));if(n.lastWeatherFrame=s,(p=n.sky)!=null&&p.visible&&n.sky.material.uniforms.time&&(n.sky.material.uniforms.time.value=s/1e3),n.climateContext){const N=!n.preview&&((_=n.interior)==null?void 0:_.call(n))===!0?1:0;if(n.interiorBlend=(n.interiorBlend||0)+(N-(n.interiorBlend||0))*Math.min(1,o*3),s-n.lastClimate>=80){if(n.autoClimate&&!n.preview)X2(n.climateContext,n,(s-n.cycleStart)/1e3);else if(n.climateTransition){const L=Math.min(1,(s-n.climateTransition.start)/1400);uc(n.climateContext,n,rd(n.climateTransition.from,n.climateTransition.to,L*L*(3-2*L))),L===1&&(n.climateTransition=null)}else n.interior&&n.currentClimate&&Math.abs((n.lastInteriorBlend??-1)-n.interiorBlend)>.005&&(uc(n.climateContext,n,n.currentClimate),n.lastInteriorBlend=n.interiorBlend);n.lastClimate=s}}const a=n.climate==="rain"&&!n.autoClimate&&!n.preview&&n.weatherScene===e&&((v=n.weatherOutside)==null?void 0:v.call(n))&&n.features.particles>0&&!((m=n.photo)!=null&&m.hideParticles);a&&!n.rain&&(n.rain=q2(),e.add(n.rain.mesh)),n.rain&&(n.rain.mesh.visible=!!a,a&&n.rain.update(o,t.position,n.features.particles));const h=!a&&!n.preview&&n.weatherScene===e&&((S=n.weatherOutside)==null?void 0:S.call(n))&&n.features.particles>0&&!((b=n.photo)!=null&&b.hideParticles);if(h&&!n.motes&&(n.motes=j2(),e.add(n.motes.mesh)),n.motes&&(n.motes.mesh.visible=!!h,h&&n.motes.update(s,t.position,Math.ceil(n.features.particles/5))),n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=V2(n.adaptive,n.fps),hc(i,n)),n.stats)){const N=i.getDrawingBufferSize(new Ze);n.stats.textContent=n.fps+" FPS · "+N.x+" × "+N.y+" px · escala "+Math.round(n.adaptive*100)+"%"}s-n.lastScan>=3500&&(Dx(i,n,e),hc(i,n),n.lastScan=s);const u=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%u===0&&(i.shadowMap.needsUpdate=!0);const c=n.features.post&&(n.features.ao||n.features.bloom)&&!n.postFailed&&!n.preview&&n.adaptive>=.79&&t.isPerspectiveCamera,l=i.toneMappingExposure,f=t.fov;n.photo&&(i.toneMappingExposure=n.photo.exposure,t.isPerspectiveCamera&&(t.fov=n.photo.fov,t.updateProjectionMatrix()));let d=!1;try{if(c)try{n.post||(n.post=new dx(i,e,t)),n.post.render(i,e,t,{ao:n.features.ao,bloom:n.features.bloom,msaa:r.msaa,aoScale:n.key==="ultra"?.7:.5}),d=n.features.ao}catch(N){n.postFailed=!0,(y=n.post)==null||y.dispose(),n.post=null,console.warn("Oclusión desactivada:",N),i.setRenderTarget(null),i.render(e,t)}else i.render(e,t)}finally{n.photo&&(i.toneMappingExposure=l,t.isPerspectiveCamera&&(t.fov=f,t.updateProjectionMatrix()))}return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:d,quality:n.key,features:{...n.features},calls:i.info.render.calls,triangles:i.info.render.triangles}}function jx({container:i,renderer:e,sun:t,scene:n,shadowRadius:s=54,onChange:r}){const o={renderer:e,sun:t,scene:n,shadowRadius:s};let a=hd();const h=document.createElement("label");h.className="graphics-quality-control",h.htmlFor="senati-graphics-quality";const u=document.createElement("span");u.className="graphics-quality-title",u.textContent="Calidad visual · FASE 1";const c=document.createElement("select");c.id="senati-graphics-quality",c.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[S,b]of Object.entries(hs)){const y=document.createElement("option");y.value=S,y.textContent=b.label,c.append(y)}const l=document.createElement("small");l.className="graphics-quality-caption",l.textContent="Iluminación estilizada, PBR, reflejos y calidad configurable en vivo.";const f=document.createElement("label");f.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const d=document.createElement("input");d.type="checkbox",d.checked=fd(),f.append(d,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const p=document.createElement("label");p.style.cssText=f.style.cssText;const _=document.createElement("input");_.type="checkbox",_.checked=dd(),_.id="senati-contact-visual",p.append(_,document.createTextNode("Oclusión ambiental · GTAO"));const v=document.createElement("small");v.className="graphics-quality-caption",v.textContent="Midiendo FPS · objetivo 60",ui(e).stats=v,h.append(u,c,l,v),i&&(i.append(h,f,p),zx(i,e,{excludeAO:!0})),_.addEventListener("change",()=>Cx(e,_.checked));const m=S=>(a=Tu(o,S),c.value=a,_.checked=ui(e).features.ao,r&&r(a),a);return c.addEventListener("change",()=>m(c.value)),d.addEventListener("change",()=>Ix(e,d.checked)),m(a),{select:c,apply:m,get value(){return a}}}let la=null;function Lx(){if(typeof document>"u")return null;if(la)return la;const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");if(!e)return null;e.fillStyle="#e8edf3",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)e.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",e.fillRect(s+2,n+2,60,60),e.fillStyle="rgba(255,255,255,0.17)",e.fillRect(s+3,n+3,58,2);e.strokeStyle="rgba(74,97,123,.19)",e.lineWidth=2;for(let n=0;n<=256;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();const t=new Vn(i);return t.colorSpace=xn,t.wrapS=t.wrapT=Qn,t.repeat.set(5,5),t.anisotropy=8,la=t,la}function zx(i,e,{excludeAO:t=!1}={}){var h;const n=document.createElement("details");n.className="graphics-quality-control";const s=document.createElement("summary");s.textContent="Ajustes gráficos avanzados",n.append(s);const r=[];for(const[u,c]of[["shadows","Sombras dinámicas"],["reflections","Reflejos ambientales"],["particles","Partículas y lluvia"],["post","Posprocesamiento"],["ao","Oclusión ambiental"],["bloom","Brillo suave"]]){if(u==="ao"&&t)continue;const l=document.createElement("label"),f=document.createElement("input");l.style.cssText="display:flex;gap:7px;align-items:center;font-size:11px",f.type="checkbox",f.onchange=()=>kh(e,u,f.checked),l.append(f,document.createTextNode(c)),n.append(l),r.push(()=>{f.checked=!!Bh(e)[u]})}for(const[u,c,l,f,d]of[["resolution","Escala manual",.65,1,.05],["cycle","Duración ciclo (s)",60,1800,60]]){const p=document.createElement("label"),_=document.createElement("input"),v=document.createElement("small");p.textContent=c,_.type="range",_.min=l,_.max=f,_.step=d,_.oninput=()=>{v.textContent=_.value},_.onchange=()=>kh(e,u,Number(_.value)),p.append(_,v),n.append(p),r.push(()=>{_.value=Bh(e)[u],v.textContent=_.value})}const o=document.createElement("button");o.type="button",o.textContent="Restaurar valores del perfil",o.onclick=()=>{Ax(e),a()},n.append(o);const a=()=>r.forEach(u=>u());return((h=ui(e)).controlSync??(h.controlSync=[])).push(a),n.addEventListener("toggle",a),n.addEventListener("focusin",a),i.append(n),a(),n}const en=(i,e=.77,t=0)=>new Mn({color:i,roughness:e,metalness:t});function Pt(i,e,t,n,s,r,o,a,h=!0){const u=new We(new Pi(Math.max(.005,e),Math.max(.005,t),Math.max(.005,n)),a);return u.position.set(s,r,o),u.castShadow=h,u.receiveShadow=!0,i.add(u),u}function Yi(i,e,t,n,s){const r=new $(...e),o=new $(...t),a=o.clone().sub(r),h=new We(new vn(n*.87,n,a.length(),10),s);return h.position.copy(r).add(o).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new $(0,1,0),a.normalize()),h.castShadow=!0,i.add(h),h}function Ls(i,e,t,n,s,r){const o=new xi;s.forEach(([u,c],l)=>l?o.lineTo(-u,c):o.moveTo(-u,c)),o.closePath();const a=new Ni(o,{depth:n-t,bevelEnabled:!1});a.rotateY(Math.PI/2),a.translate(t,0,0);const h=new We(a,r);return h.name=e,h.castShadow=h.receiveShadow=!0,i.add(h),h}function fc(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,o],a)=>a?i.lineTo(r,o):i.moveTo(r,o)),i.closePath(),i.fill(),i.restore()}function Vh(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#f0efec",e.fillRect(0,0,128,128);let t=812;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let r=0;r<2100;r++)e.fillStyle=r%3===0?"#ffffff60":"#60564c23",e.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new Vn(i);return s.colorSpace=xn,s.wrapS=s.wrapT=Qn,s.repeat.set(3,3),s}function ua(i,{width:e,height:t,x:n,y:s,z:r,rotation:o=0,color:a,lines:h=[]}){const u=document.createElement("canvas");u.width=1600,u.height=Math.min(1600,Math.max(140,Math.round(1600*t/e)));const c=u.getContext("2d"),l=u.width,f=u.height;if(a&&(c.fillStyle=a,c.fillRect(0,0,l,f)),c.textBaseline="middle",h.length){const v=f*.135;fc(c,l*.14,f*.16,v),c.fillStyle="white",c.font=`800 ${v}px Arial`,c.textAlign="left",c.fillText("SENATI",l*.23,f*.16,l*.68),c.font=`600 ${f*.087}px Arial`,h.forEach((m,S)=>c.fillText(m,l*.095,f*(.35+.109*S),l*.83))}else fc(c,l*.25,f*.5,f*.7),c.fillStyle="white",c.font=`900 ${f*.92}px Arial`,c.textAlign="center",c.fillText("SENATI",l*.56,f*.51,l*.61);const d=new Vn(u);d.colorSpace=xn;const p=new Hn({map:d,transparent:!a,depthWrite:!!a}),_=new We(new In(e,t),p);return _.position.set(n,s,r),_.rotation.y=o,i.add(_),_}function Ux({shell:i,envelope:e,structure:t,roof:n,width:s,depth:r,levelHeight:o,levels:a,front:h,back:u,walkBounds:c,facadeColor:l,signColor:f}){const d=be=>be*s/56,p=be=>be*r/38,_=o*a,v=s*(27.8/34),m=d(1.15),S=m-v/2,b=m+v/2,y=en(l,.91),N=en(new Lt(l).lerp(new Lt("#d5d0c7"),.3),.87);y.map=N.map=Vh();const L=en("#242c2e",.94),q=en("#a8aba9",.56,.25),z=en("#d4d9da",.4,.38),T=en("#e5e7e7",.74),w=en(f,.65),j=en(new Lt(f).multiplyScalar(.64),.7),ie=["#2d434d","#455860","#5b727b","#27333a"].map(be=>en(be,.29,.13)),re=new Kn({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:un}),he=new Mn({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),ce=[],xe=p(6.2),Be=xe/a,de=.6,Ce=(be,Qe)=>(be>0?h:u)+be*(p(.14)+xe*(1-Qe/_)),Ue=(be,Qe)=>Ce(be,Qe*o)-be*Be*.4,$e=(be,Qe)=>Ue(be,Qe)+be*.45,Le=be=>b-be*de;Pt(e,v,.48,r-2.4,m,-.18,0,N);for(const be of[1,-1]){const Qe=new Ot;Qe.name=be>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add(Qe);const mt=15;for(let Re=0;Re<a;Re++){const M=Re*o,P=Ue(be,Re),X=Le(Re),H=X-S,O=(S+X)/2,K=H/mt,oe=M+o*.52,te=o*.42;Pt(Qe,H,o,.5,O,M+o/2,P-be*.25,L),Pt(Qe,H,o*.3,.34,O,M+o*.15,P+be*.13,N),Pt(Qe,H,o*.26,.62,O,M+o*.87,P+be*.14,y);for(let ae=0;ae<mt;ae++){const et=S+K*(ae+.5),je=ie[(Re*3+ae*7+(be>0?0:2))%ie.length];Pt(Qe,K-.085,te,.05,et,oe,P+be*.03,je,!1),Pt(Qe,.045,te,.11,et+K/2-.025,oe,P+be*.07,q,!1),Pt(Qe,K-.04,.055,.11,et,oe+te*.26,P+be*.07,q,!1),(ae+Re)%3===0&&Pt(Qe,.038,te*.74,.085,et,oe-te*.11,P+be*.065,q,!1);for(const ut of[.33,.66])Pt(Qe,.03,te,.05,et-K/2+K*ut,oe,P+be*.06,L,!1)}for(const ae of[oe-te/2,oe+te/2])Pt(Qe,H,.075,.2,O,ae,P+be*.06,q,!1);for(let ae=0;ae<=5;ae++){const et=S+H*ae/5,je=P+be*.27,ut=P+be*.3;Ls(t,"Contrafuerte escalonado",et-d(.38),et+d(.38),[[je-.48,M],[je+.48,M],[ut+.25,M+o*.74],[ut-.25,M+o*.74]],y)}for(const[ae,et]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(et!==Re)continue;const je=S+K*(ae+.5),ut=M+o*.3+.25;Pt(Qe,.88,.49,.36,je,ut,P+be*.11,T);const ot=new We(new vn(.17,.17,.024,14),L);ot.rotation.x=Math.PI/2,ot.position.set(je-.13,ut,P+be*.3),Qe.add(ot);for(let _t=0;_t<4;_t++)Pt(Qe,.19,.018,.026,je+.22,ut-.12+.08*_t,P+be*.3,q,!1)}}const pt=Ue(be,a-1)+be*.1,ht=Le(a-1),tt=(ht-S)*.97,Rt=(S+ht)/2,lt=Math.min(5.6,o*1.45),Xe=_+lt/2+.17;Pt(i,tt,lt,.28,Rt,Xe,pt,w),ua(i,{width:tt-.16,height:lt-.14,x:Rt,y:Xe,z:pt+be*.151,rotation:be>0?0:Math.PI,color:f});for(let Re=0;Re<10;Re++){const M=Rt+(Re/9-.5)*tt*.94;Pt(i,.09,.27,.13,M,_+.14,pt,L),Yi(i,[M,_+.08,pt-be*1.2],[M,Xe+.18,pt-be*.15],.028,L)}const Te=en("#7d848a",.62,.3);for(const Re of[Rt-tt/2+.08,Rt+tt/2-.08]){const M=pt-be*p(3.6),P=pt-be*.16;Ls(i,"Armazón lateral del letrero",Re-.05,Re+.05,[[M,_+.2],[P,_+.2],[P,Xe+lt/2]],Te);for(const X of[.33,.66])Yi(i,[Re,_+.2,M+(P-M)*X],[Re,_+.2+(lt+.1)*X,M+(P-M)*X],.055,L)}const pe=$e(be,0)+be*.3;ce.push({x0:S,x1:b,z0:Math.min(be>0?h:u,pe),z1:Math.max(be>0?h:u,pe)})}const He=c.left,ct=Math.min(He-d(4),S-d(.12)),Ie=p(-3.25),le=p(10.6),ue=le-Ie,ze=(Ie+le)/2,_e=p(-.75),Pe=Math.min(1.32,ue*.113),dt=Math.min(3.2,o*.67),Nt=o*1.29,Z=Nt-.29,Ne=Pe*2+Math.min(.85,ue*.067),Ee=_e-Ne/2,we=_e+Ne/2,De=Ce(-1,0),Fe=Ce(1,0),Ve=en(new Lt(l).multiplyScalar(.79),.94);Ve.map=y.map,Ve.color.set(l).multiplyScalar(.92);const Ke=en(new Lt(f).multiplyScalar(.58),.72),Ct=[[De,0],[Ie,0],[Ie,_+.21],[Math.min(Ie-p(2),Ce(-1,_)-p(.16)),_+.21]],Dt=[[le,0],[Fe,0],[Math.max(le+p(1.8),Ce(1,_-o*.82)+p(.16)),_-o*.82],[le,_-o*.82]];Ls(e,"Muro lateral de concreto junto a la entrada",ct,He+.1,Ct,Ve),Ls(e,"Volumen inclinado a la derecha de la entrada",ct,He+.1,Dt,Ve),ce.push({x0:ct,x1:He,z0:De,z1:Ie},{x0:ct,x1:He,z0:le,z1:Fe});const V=new Ot;V.name="Entrada principal · plaza lateral",V.position.set(He,0,_e),V.rotation.y=-Math.PI/2,i.add(V);const A=new Ot;A.name="Puerta principal de vidrio de dos hojas",V.add(A);const fe=[];for(const be of[-1,1]){const Qe=new Ot;Qe.name=be<0?"Hoja izquierda":"Hoja derecha",Qe.position.x=be*Pe,A.add(Qe),fe.push(Qe);const mt=-be*(Pe-.027)/2,pt=Pe-.035;Pt(Qe,pt-.075,dt-.11,.043,mt,dt/2,0,re,!1);for(const tt of[-1,1])Pt(Qe,.047,dt,.071,mt+tt*pt/2,dt/2,0,z,!1);for(const tt of[.035,dt-.025])Pt(Qe,pt,.054,.071,mt,tt,0,z,!1);Pt(Qe,pt-.087,.29,.015,mt,1.08,.027,he,!1);const ht=-be*(Pe-.16);Yi(Qe,[ht,.93,.075],[ht,1.3,.075],.018,z);for(const tt of[.96,1.27])Pt(Qe,.028,.025,.063,ht,tt,.05,z,!1)}function G(){fe[0].rotation.y=-Math.PI*.49,fe[1].rotation.y=Math.PI*.49}G();const me=Ne/2-Pe;for(const be of[-1,1])Pt(A,me-.035,dt,.049,be*(Pe+me/2),dt/2,0,re,!1),Pt(A,.063,Z,.094,be*Ne/2,Z/2,0,z,!1),Pt(A,.061,dt,.097,be*(Pe+.04),dt/2,0,z,!1);const se=Z-dt;Pt(A,Ne,se,.06,0,dt+se/2,0,re,!1);for(let be=1;be<4;be++)Pt(A,.052,se,.1,-Ne/2+Ne*be/4,dt+se/2,.01,z,!1);for(let be=0;be<=3;be++)Pt(A,Ne,.055,.1,0,dt+se*be/3,.01,z,!1);const ke=Math.min(.53,se*.29);Pt(A,2*Pe,ke,.075,0,dt+ke/2+.09,.058,j);{const be=2*Pe-.045,Qe=ke-.03,mt=ua(A,{width:be,height:Qe,x:0,y:dt+ke/2+.09,z:.099,color:f}),pt=mt.material.map.image,ht=pt.getContext("2d"),tt=pt.width,Rt=tt*Qe/be;ht.save(),ht.scale(1,pt.height/Rt),ht.fillStyle=f,ht.fillRect(0,0,tt,Rt),fc(ht,tt*.17,Rt*.5,Rt*.68),ht.fillStyle="#fff",ht.textAlign="left",ht.textBaseline="middle",ht.font=`800 ${Rt*.62}px Arial`,ht.fillText("SENATI",tt*.34,Rt*.53,tt*.58),ht.restore(),mt.material.map.needsUpdate=!0}const ye=we+.045,E=le-ye,F=ye+E*.5,R=Math.min(1.05,E*.085),B=Nt-.22,Y=B*.6,ne=new Ot;ne.name="Muro azul y directorio de escuelas",i.add(ne);const J=He-Math.min(d(2.3),He-ct-1),g=He+.1-J,x=J+g/2;Pt(ne,g,B,F-R/2-ye,x,B/2,(ye+F-R/2)/2,Ke),Pt(ne,g,B,le-F-R/2,x,B/2,(le+F+R/2)/2,Ke),Pt(ne,g,Y,R,x,Y/2,F,Ke),Pt(ne,.09,B-Y,R,J+.55,(Y+B)/2,F,L),ce.push({x0:J,x1:He,z0:ye,z1:le}),Pt(ne,.28,B,Ee-Ie,He-.04,B/2,(Ee+Ie)/2,y);const C=(F-R/2-ye)*.91;ua(ne,{width:C,height:B*.69,x:J-.014,y:B*.6,z:ye+C*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const D=He-ct,U=new Ot;U.name="Vuelos, barandas y paños azules del lateral",e.add(U);const I=[Nt,o*1.72,o*3.52];for(const be of I){if(be>=_-.55||be===Nt)continue;if(be>o*2.5){const tt=D-.9;Pt(U,tt,.3,ue,He+.1-tt/2,be,ze,Ve),Pt(U,tt,.055,ue,He+.1-tt/2,be-.18,ze,Ke);continue}const Qe=Nt-.22,mt=be-.2,pt=ct+.3;Pt(U,He+.1-pt,mt-Qe,ue,(He+.1+pt)/2,(mt+Qe)/2,ze,y),Pt(U,He+.1-pt,.07,ue,(He+.1+pt)/2,Qe-.03,ze,T);const ht=pt+.08;for(const tt of[mt+.32,mt+.55])Yi(U,[ht,tt,Ie+.12],[ht,tt,le-.12],.024,z);for(let tt=0;tt<=16;tt++){const Rt=Ie+.12+(ue-.24)*tt/16;Yi(U,[ht,mt,Rt],[ht,mt+.58,Rt],.027,z)}}const W=o*1.72-.2,ee=Math.min(_-.55,o*3.52-.33);if(ee>W){const be=ee-W,Qe=(ee+W)/2,mt=F-R/2-ye,pt=le-(F+R/2);Pt(U,.3,be,mt,He-.22,Qe,ye+mt/2,Ke),Pt(U,.3,be,pt,He-.22,Qe,le-pt/2,Ke),Pt(U,.09,be,R,He+.03,Qe,F,L);const ht=ye-Ie,tt=en(new Lt(l).multiplyScalar(.4),.95);Pt(U,.12,be,ht,He+.05,Qe,Ie+ht/2,tt);const Rt=Math.min(1.3,D-.4),lt=4,Xe=M=>Ie+ht*M/lt,Te=M=>W+be*M/lt,pe=[[Ie,W],[ye,W]];for(let M=lt-1;M>=0;M--)pe.push([Xe(M+1),Te(M+1)],[Xe(M),Te(M+1)]);Ls(U,"Escalera de concreto pegada a la pared sobre la puerta",He+.1-Rt,He+.1,pe,en(new Lt(l).multiplyScalar(.5),.95));const Re=en(new Lt(l).lerp(new Lt("#e4e0d8"),.35),.97);Re.map=y.map;for(let M=1;M<=lt;M++){const P=(Xe(M)+Xe(M-1))/2,X=ht/lt;Pt(U,Rt+.22,.1,X+.08,He+.1-(Rt+.22)/2,Te(M)+.05,P,Re,!1),Pt(U,.1,.26,X,He+.1-Rt-.12,Te(M)-.1,P,en(new Lt(l).multiplyScalar(.62),.95),!1),Pt(U,.05,be/lt-.3,X-.04,He+.1-Rt-.1,Te(M)-.28-(be/lt-.3)/2,P,T,!1)}}Pt(U,.24,_-ee,ue,He+.06,(_+ee)/2,ze,y);for(const be of[o*3.98,o*4.62]){if(be>=_-.65)continue;const Qe=12,mt=ue/Qe,pt=o*.3;for(let ht=0;ht<Qe;ht++){const tt=Ie+(ht+.5)*mt;Pt(U,.085,pt,mt-.05,He-.25,be,tt,ie[ht%ie.length],!1),Pt(U,.12,pt,.055,He-.29,be,tt+mt/2,T,!1)}for(const ht of[-1,1])Pt(U,.14,.08,ue,He-.3,be+ht*pt/2,ze,T,!1)}k();function k(){const be=new Ot;be.name="Fachada SENATI · volúmenes de la referencia",i.add(be);const Qe=en("#d9dcda",.78),mt=en("#b4b8b6",.85),pt=He-ct,ht=o*1.02,tt=_-ht/2+.4,Rt=pt+1.35,lt=He-Rt/2+.1;Pt(be,Rt,ht,ue*.97,lt,tt,ze,Qe);for(let oe=1;oe<12;oe++)Pt(be,.025,ht-.12,.05,lt-Rt/2-.012,tt,ze+ue*.97*(oe/12-.5),mt,!1);const Xe=_-o*.82;Ls(be,"Cierre superior del paño derecho",He+.9,He+1.25,[[le,Xe-.1],[Ce(1,Xe),Xe-.1],[Ce(1,_),_+.2],[le,_+.2]],y);const Te=Math.min(p(3.5),ue*.27),pe=_+o*.86,Re=He+.8,M=ct-1.45,P=Ve.clone();P.color.multiplyScalar(1.08),Pt(be,Re-M,pe+1.35,Te,(Re+M)/2,(pe-1.35)/2,le+Te/2-.12,P),ce.push({x0:M,x1:ct,z0:le-.12,z1:le+Te-.12});for(let oe=0;oe<6;oe++){const te=Ie-p(2.6)+oe*(ue+p(1.6))/6;Yi(be,[ct+.35,_,te],[ct+.35,_+1.55,te],.03,z),Pt(be,.22,.24,.3,ct+.28,_+1.6,te,T)}const X=Math.min(p(2.7),ue*.2),H=o*1.18,O=.55,K=(oe,te,ae,et,je,ut,ot,_t)=>{const wt=ua(be,{width:te,height:ae,x:et,y:je,z:ut,rotation:ot,color:_t}),nt=wt.material.map.image,Et=nt.getContext("2d"),st=nt.width,kt=st*ae/te;Et.save(),Et.scale(1,nt.height/kt),Et.fillStyle=_t,Et.fillRect(0,0,st,kt),fc(Et,st*.22,kt*.075,st*.17),Et.fillStyle="#fff",Et.textAlign="left",Et.textBaseline="middle",Et.font=`800 ${st*.14}px Arial`,Et.fillText("SENATI",st*.35,kt*.075,st*.55),Et.textAlign="center",Et.font=`800 ${st*.13}px Arial`,oe.forEach((ft,yt)=>Et.fillText(ft,st*.5,kt*(.18+.095*yt),st*.9)),Et.fillStyle="#35b8e8",Et.fillRect(st*.08,kt*.43,st*.84,kt*.012);for(let ft=0;ft<7;ft++)Et.fillRect(st*.12,kt*(.5+.06*ft),st*(.76-.07*(ft%3)),kt*.009);Et.restore(),wt.material.map.needsUpdate=!0,wt.name="Banderola · "+oe.join(" ");const Mt={x:Math.sin(ot),z:Math.cos(ot)},Se={x:Math.cos(ot),z:-Math.sin(ot)},gt=Pt(be,te+.1,ae+.1,.12,et-Mt.x*.07,je,ut-Mt.z*.07,z);gt.rotation.y=ot;for(const ft of[-.32,.32])for(const yt of[-.3,.3]){const vt=et+Se.x*te*yt,Ft=ut+Se.z*te*yt;Yi(be,[vt-Mt.x*.12,je+ae*ft,Ft-Mt.z*.12],[vt-Mt.x*O,je+ae*ft,Ft-Mt.z*O],.035,z)}};K(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],X,H,ct-O,H/2+.62,Ie-X/2-p(.35),-Math.PI/2,"#0b3f9c"),K(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,pt*.8),H*.9,ct+(He-ct)*.42,H*.45+.62,Ie+O,0,"#0a6f9e")}const ve=1.35,Me=-.012,Oe=Ce(-1,0)-.86,Ye=Ce(1,0)+.86,It=(be,Qe,mt,pt,ht,tt,Rt=Me)=>{const lt=Pt(i,mt-Qe,ve+Rt,ht-pt,(Qe+mt)/2,(Rt-ve)/2,(pt+ht)/2,tt);lt.name=be};It("Relleno de la base",He,b+.3,Oe+.2,Ye-.2,y,-.4),It("Base del paño izquierdo",ct+.02,He,Oe+.2,Ie,y),It("Base del paño derecho",ct+.02,He,le,Ye-.2,y);for(const[be,Qe]of[[Oe-.08,Oe+.22],[Ye-.22,Ye+.08]])It("Muro azul de la base",ct,b+.55,be,Qe,w,.1);It("Muro azul del extremo",b+.25,b+.55,Oe+.22,Ye-.22,w,.1);for(let be=0;be<a;be++){const Qe=Ue(-1,be)-.2,mt=Ue(1,be)+.2,pt=Le(be);Pt(e,.43,o,mt-Qe,pt+.115,be*o+o/2,(Qe+mt)/2,y),Pt(e,.9,o*.26,mt-Qe+.5,pt+.1,be*o+o*.87,(Qe+mt)/2,y)}const Wt=(()=>{const be=new Ot;be.name="Posterior V17 · volúmenes y portal abierto",e.add(be);const Qe=b,mt=Je=>Qe+d(Je),pt=p,ht=_,tt=o,Rt=en("#eaeae4",.78),lt=en("#f3f4f0",.66),Xe=en("#BFA78F",.91),Te=en("#8A7B6E",.96),pe=Vh();Xe.map=Te.map=pe,Xe.bumpMap=Te.bumpMap=pe,Xe.bumpScale=.045,Te.bumpScale=.035;const Re=en("#0047AB",.62),M=en("#162631",.26,.23),P=en("#17467A",.21,.2),X=new Kn({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:un}),H=(Je,Bt,Xt,sn,jt,rn,mn,En,Wn=!0)=>{const Xn=Pt(be,Xt-Bt,jt-sn,mn-rn,(Bt+Xt)/2,(sn+jt)/2,(rn+mn)/2,En,Wn);return Xn.name=Je,Xn},O=(Je,Bt,Xt,sn,jt,rn,mn,En)=>{const Wn=H(Je,Bt,Xt,sn,jt,rn,mn,En);return jt>1&&ce.push({x0:Bt,x1:Xt,z0:rn,z1:mn}),Wn},K=mt(10),oe=K-4,te=oe-.24,ae=K-.7,et=ae-1.35,je=K+3.2,ut=pt(-14.6);for(const Je of[1,-1]){const Bt=Je>0?pt(14.65):ut,Xt=Ce(Je,0),sn=Ce(Je,ht),jt=Je>0?et-.18:oe;Ls(be,Je>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",mt(-4.1),jt,[[Bt,0],[Xt,0],[sn,ht+.12],[Bt,ht+.12]],Xe),ce.push({x0:mt(-4.1),x1:jt,z0:Math.min(Bt,Xt),z1:Math.max(Bt,Xt)})}O("Aleta azul SENATI",mt(-.2),et,0,ht+2.85,pt(12.7),pt(15.05),Re);function ot({name:Je,x0:Bt,x1:Xt,y0:sn,y1:jt,z0:rn,z1:mn,winY0:En,winY1:Wn,count:Xn,gap:Di,material:Bn,glass:Q=M}){const Ge=Xt-.24,rt=(mn-rn)/Xn;H(Je+" · fondo",Bt,Ge,sn,jt,rn,mn,Bn),H(Je+" · antepecho",Ge,Xt,sn,En,rn,mn,Bn),H(Je+" · dintel",Ge,Xt,Wn,jt,rn,mn,Bn);for(let qe=0;qe<Xn;qe++){const it=rn+qe*rt,Tt=it+rt,zt=it+Di/2,gn=Tt-Di/2;H(Je+" · machón",Ge,Xt,En,Wn,it,zt,Bn),H(Je+" · ventana "+(qe+1),Ge+.025,Ge+.065,En+.035,Wn-.035,zt+.035,gn-.035,Q,!1),H(Je+" · machón",Ge,Xt,En,Wn,gn,Tt,Bn)}}const _t=pt(6.9),wt=pt(12.2);for(let Je=0;Je<2;Je++)ot({name:"Bloque blanco inferior N"+(Je+1),x0:mt(.05),x1:ae,y0:Je*tt,y1:(Je+1)*tt,z0:_t,z1:wt,winY0:Je*tt+tt*.3,winY1:Je*tt+tt*.72,count:1,gap:(wt-_t)*.58,material:Rt});ce.push({x0:mt(.05),x1:ae,z0:_t,z1:wt});const nt=pt(.65),Et=pt(12.55),st=ht-.13,kt=ht-tt*1.85;ot({name:"Voladizo superior blanco",x0:mt(-.85),x1:je,y0:kt,y1:st,z0:nt,z1:Et,winY0:kt+tt*.47,winY1:kt+tt*.88,count:7,gap:(Et-nt)/7*.48,material:Rt}),H("Sofito del gran voladizo blanco",K,je-.015,kt-.1,kt-.008,nt,Et,lt),H("Paño oscuro bajo voladizo blanco",mt(.1),et-.28,2*tt,kt-.11,_t,wt,M);for(const Je of[2*tt+.11,2*tt+.61])H("Baranda de bloque blanco",ae-.1,ae-.055,Je,Je+.045,_t,wt,z,!1);for(let Je=_t+.12;Je<wt;Je+=.9)H("Poste de baranda de bloque blanco",ae-.12,ae-.045,2*tt,2*tt+.66,Je,Je+.045,z,!1);for(let Je=1;Je<7;Je++)H("Junta de revestimiento blanco",je+.002,je+.008,kt+tt*.91,st-.08,nt+(Et-nt)*Je/7-.009,nt+(Et-nt)*Je/7+.009,lt,!1);const Mt=pt(-9.65),Se=pt(-1.1),gt=(Mt+Se)/2,ft=Se-Mt,yt=Math.min(tt*2-.18,ht*.45),vt=K+.55,Ft=vt-3.5,Ht=mt(.65),Yt=p(.56),tn=pt(-10.65),dn=pt(.6);O("Jamba estructural posterior derecha",mt(-.25),K,0,yt,tn,Mt-Yt,Xe),O("Jamba estructural posterior izquierda",mt(-.25),K,0,yt,Se+Yt,dn,Xe);for(const[Je,Bt,Xt]of[["derecha",Mt-Yt,Mt],["izquierda",Se,Se+Yt]])O("Marco blanco lateral "+Je,Ht,vt,0,yt+.38,Bt,Xt,lt);H("Gran marquesina de concreto",Ft-.65,vt+.22,yt,yt+.55,Mt-Yt,Se+Yt,Xe),H("Sofito blanco del portal",Ft-.65,vt+.2,yt-.065,yt-.008,Mt-Yt,Se+Yt,lt,!1),H("Cielo raso del portal",Ht,Ft-.65,yt-.09,yt,Mt,Se,Rt),H("Pavimento del vestíbulo",Ht,vt+.22,-.09,.035,Mt-Yt,Se+Yt,Rt,!1);const qt=[.035,Math.min(2.5,yt*.32),yt*.53,yt*.765,yt-.025],bn=ft/4;for(let Je=0;Je<4;Je++)for(let Bt=0;Bt<4;Bt++){const Xt=Mt+Bt*bn,sn=Xt+bn,jt=qt[Je]+.055,rn=qt[Je+1]-.055,mn=H("Mampara posterior "+(Je+1)+"×"+(Bt+1),Ft-.035,Ft+.015,jt,rn,Xt+.055,sn-.055,Je===0?X:Je===1&&Bt%2===0?P:Bt===1?M:P,!1);Je===0&&[1,2].includes(Bt)&&(mn.name+=" · hoja corrediza")}for(let Je=0;Je<=4;Je++)H("Montante aluminio",Ft+.025,Ft+.13,qt[0],yt,Mt+bn*Je-.045,Mt+bn*Je+.045,z,!1);for(const Je of qt)H("Travesaño aluminio",Ft+.025,Ft+.13,Je-.035,Je+.035,Mt,Se,z,!1);for(const Je of[gt-.22,gt+.22])H("Tirador de puerta",Ft+.15,Ft+.22,.92,1.52,Je-.027,Je+.027,z,!1);H("Carril de puertas corredizas",Ft-.12,Ft+.2,qt[1]-.045,qt[1]+.045,Mt+bn,Se-bn,z,!1),H("Fondo del vestíbulo posterior",Ht,Ht+.2,0,yt-.09,Mt,Se,en("#364954",.85),!1);const Ln=new Hn({color:"#fff4d9"});for(const Je of[gt-bn,gt,gt+bn])H("Luz de vestíbulo",Ht+.55,Ft-.8,yt-.15,yt-.11,Je-.12,Je+.12,Ln,!1);const Cn=yt+.55,Ki=Math.max(Cn+.9,ht-tt*1.72);H("Cuerpo beige del logotipo SENATI",mt(-.3),K,Cn,Ki,tn,dn,Xe),H("Remate vertical del cuerpo central",mt(-.3),K,Ki,ht,tn,dn,Xe);const On=pt(-14.6),yi=tn;O("Zócalo del ala posterior derecha",mt(-.3),oe,0,tt,On,yi,Xe);for(let Je=1;Je<a;Je++){const Bt=Je*tt,Xt=(Je+1)*tt,sn=te-Je*.1;ot({name:"Concreto escalonado alto "+Je,x0:mt(-.3),x1:sn,y0:Bt,y1:Xt,z0:On,z1:yi,winY0:Bt+tt*.27,winY1:Bt+tt*.66,count:2,gap:(yi-On)*.07,material:Xe,glass:Je===a-2?P:M}),H("Fascia de concreto "+Je,sn,oe,Xt-.21,Xt,On,yi,Te)}for(let Je=Cn+tt;Je<ht-.2;Je+=tt)H("Junta horizontal de concreto",K+.003,K+.009,Je,Je+.023,tn+.05,dn-.05,Te,!1);function ti(Je,Bt,Xt,sn,jt,rn,mn=[]){const En=new xi;Bt.forEach(([Di,Bn],Q)=>Q?En.lineTo(Di*jt,Bn*rn):En.moveTo(Di*jt,Bn*rn)),En.closePath();for(const Di of mn){const Bn=new co;Di.forEach(([Q,ge],Ge)=>Ge?Bn.lineTo(Q*jt,ge*rn):Bn.moveTo(Q*jt,ge*rn)),Bn.closePath(),En.holes.push(Bn)}const Wn=new Ni(En,{depth:.1,bevelEnabled:!1});Wn.rotateY(Math.PI/2);const Xn=new We(Wn,lt);Xn.position.set(K+.035,sn,Xt),Xn.name=Je,Xn.castShadow=!0,be.add(Xn)}const bi=Ki-Cn,Xi=Cn+bi*.7,ni=Math.min(p(2.7),bi*.56),Ei=bi*.44;ti("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],gt,Xi,ni,Ei);const ai={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},hi=Math.min(p(6.8),ft*.83),zn=hi/7.1,Ys=Math.min(tt*.45,bi*.27);[..."SENATI"].forEach((Je,Bt)=>ti("Letra "+Je,ai[Je].map(([Xt,sn])=>[Xt-.5,sn-.5]),gt+(2.5-Bt)*zn*1.18,Cn+bi*.245,zn,Ys,Je==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const bt=pt(-15.1),Gt=pt(12.25),Ut=Math.min(2.65,tt*.73),Zt=ht+.4+Ut/2,nn=K+.35,pn=Gt-bt;H("Cartel azul posterior completo",nn-.22,nn,Zt-Ut/2,Zt+Ut/2,bt,Gt,Re);const hn=document.createElement("canvas");hn.width=3072,hn.height=Math.round(hn.width*Ut/pn);const Tn=hn.getContext("2d");Tn.fillStyle="#0047AB",Tn.fillRect(0,0,hn.width,hn.height),Tn.fillStyle="#fff",Tn.font=`700 ${Math.floor(hn.height*.38)}px Arial`,Tn.textBaseline="middle",Tn.textAlign="center",Tn.fillText("Excelencia en",hn.width/2,hn.height*.28,hn.width*.93),Tn.fillText("Formación Tecnológica",hn.width/2,hn.height*.72,hn.width*.93);const fi=new Vn(hn);fi.colorSpace=xn;const Pn=new We(new In(pn-.06,Ut-.06),new Hn({map:fi}));Pn.name="Texto posterior completo",Pn.rotation.y=Math.PI/2,Pn.position.set(nn+.018,Zt,(bt+Gt)/2),be.add(Pn);for(const Je of[bt+.3,Gt-.3,(bt+Gt)/2])Yi(be,[mt(.7),ht+.18,Je],[nn-.23,Zt-Ut*.34,Je],.09,q);return ce.push({x0:mt(-.25),x1:Ft+.03,z0:Mt,z1:Se}),{baseX:mt(-.35),frontX:Math.max(vt+.22,ae,K),lowFace:ae,logoFace:K,cantFace:je,wingFace:oe,blueFace:et,doorX:Ft,doorZ:gt,doorZ0:Mt,doorZ1:Se,z0:Ce(-1,0),z1:Ce(1,0),leftBlockZ:pt(9.5)}})(),St=He-.06,at=b+1.35;return Pt(n,at-St,.45,Ue(1,a-1)-Ue(-1,a-1)+1,(St+at)/2,_+.15,(Ue(1,a-1)+Ue(-1,a-1))/2,N),{entry:{side:"left",x:He,z:_e,halfWidth:Pe,frontZ:h,approach:{x:ct-d(6.6),z:_e,yaw:-Math.PI/2}},entranceLayout:{westX:ct,blueX:J,recessStart:Ie,recessEnd:le,blueStart:ye,doorX:He,doorZ:_e,halfWidth:Pe},rightBoundary:b+.7,obstacles:ce,rear:Wt,setDoorOpen:G}}function Gh({shell:i,envelope:e,roof:t,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const o of[i,e])o.traverse(a=>{a.isMesh&&a.userData.originalMaterial&&(a.material=s==="transparente"?a.userData.ghostMaterial:a.userData.originalMaterial)});i.visible=s!=="estructura",e.visible=s!=="estructura",n.visible=s!=="exterior",t.visible=!!r&&s!=="estructura"}function Nx(i,e,t){const n=r=>({...r,x0:e(r.x0),x1:e(r.x1),z0:t(r.z0),z1:t(r.z1)}),s=r=>({...r,x:e(r.x),xMin:e(r.xMin),xMax:e(r.xMax),zTop:t(r.zTop),zBottom:t(r.zBottom),...r.accessZ===void 0?{}:{z:t(r.z),accessZ:t(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:e(r.x),z:t(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function Yx(i,{width:e=zl,depth:t=Ul,levelHeight:n=b2,levels:s=6,mode:r="exterior",roofVisible:o=!1,facadeColor:a="#988e83",signColor:h="#1251cb"}={}){const u=new Ot;u.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(u);const{x:c,z:l}=E2(e,t);u.scale.set(1,1,1);const f=G=>G*c,d=G=>G*l,p=Nx(os,f,d),_=id.map(G=>({...G,x0:f(G.x0),x1:f(G.x1),z0:d(G.z0),z1:d(G.z1)})),v=R2.map(G=>({...G,x:f(G.x),z:d(G.z)})),m=A2.map(G=>({axis:G.axis,x0:f(G.x0),x1:f(G.x1),z0:d(G.z0),z1:d(G.z1)})),S=C2.map(G=>({...G,x:f(G.x),xMin:f(G.xMin),xMax:f(G.xMax),zTop:d(G.zTop),zBottom:d(G.zBottom)})),b=Mu.map(G=>({...G,x:f(G.x),xMin:f(G.xMin),xMax:f(G.xMax),z:d(G.z),zTop:d(G.zTop),zBottom:d(G.zBottom),accessZ:d(G.accessZ)})),y=b[0],N=w2.map(G=>({...G,x0:f(G.x0),x1:f(G.x1),z0:d(G.z0),z1:d(G.z1)})),L=new Ot;L.name="Fachada",u.add(L);const q=new Ot;q.name="Soportes inclinados visibles",u.add(q);const z=new Ot;z.name="Muros envolventes",u.add(z);const T=new Ot;T.name="Losas esquemáticas (no verificadas)",u.add(T);const w=new Ot;w.name="Azotea",u.add(w);const j=new Ot;j.name="Acceso y entorno referencial",u.add(j);const ie=en(h,.48),re=new Kn({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:un}),he=n*s,ce={left:f(-13.02*56/34),right:f(14.48*56/34),back:d(-8.7*38/20),front:d(8.7*38/20)},xe=Math.max(t/2-2.2,ce.front+.2),Be=Math.min(-t/2+1.16,ce.back-.2),de=Ux({shell:L,envelope:z,structure:q,roof:w,width:e,depth:t,levelHeight:n,levels:s,front:xe,back:Be,walkBounds:ce,facadeColor:a,signColor:h}),Ce=new Mn({color:16777215,roughness:.82,map:Lx()}),Ue=en(5268851,.58,.26),$e=en(15001835,.63),Le=en(15921386,.88),He=en(16317179,.43),ct=en(9727050,.77);en(4685223,.73);const Ie=en(5465979,.34,.62),le=new Ot;le.name="Dos escaleras · comunicación vertical",T.add(le);const ue=new Ot;ue.name="Ascensor didáctico · cabina y puertas",T.add(ue);const ze=[],_e=Array.from({length:s},()=>[]),Pe=.12,dt=n-.17,Nt=[...S.map(G=>({x0:G.xMin,x1:G.xMax,z0:G.zTop,z1:G.zBottom})),...b.map(G=>({x0:G.xMin,x1:G.xMax,z0:G.zTop,z1:G.zBottom}))];function Z(G,me){const se=p.atrium,ke={x0:se.x0,x1:se.x1,z0:se.z0,z1:se.z1},ye=me?[...Nt,ke,...Math.abs(G-n)<.001?p.stairs.map(R=>({x0:R.xMin,x1:R.xMax,z0:R.zTop,z1:R.zBottom})):[]]:[],E=[ce.left,ce.right,...me?ye.flatMap(R=>[R.x0,R.x1]):[]].sort((R,B)=>R-B),F=[ce.back,ce.front,...me?ye.flatMap(R=>[R.z0,R.z1]):[]].sort((R,B)=>R-B);for(let R=0;R<E.length-1;R++)for(let B=0;B<F.length-1;B++){const Y=E[R],ne=E[R+1],J=F[B],g=F[B+1],x=(Y+ne)/2,C=(J+g)/2;me&&ye.some(D=>x>D.x0&&x<D.x1&&C>D.z0&&C<D.z1)||ne-Y<.01||g-J<.01||Pt(T,ne-Y,.15,g-J,x,G,(J+g)/2,Ce,!1)}}const Ne=(G,me,se,ke,ye,E=dt)=>{ke-se>.04&&Pt(G,Pe,E,ke-se,me,ye+E/2,(se+ke)/2,Le,!1)},Ee=(G,me,se,ke,ye,E=dt)=>{ke-se>.04&&Pt(G,ke-se,E,Pe,(se+ke)/2,ye+E/2,me,Le,!1)};function we(G,me="#24527a"){const se=document.createElement("canvas");se.width=1024,se.height=192;const ke=se.getContext("2d");ke.fillStyle=me,ke.fillRect(0,0,se.width,se.height),ke.fillStyle="#fff",ke.textAlign="center",ke.textBaseline="middle",ke.font="bold 79px Arial",ke.fillText(G,512,96,996);const ye=new Vn(se);return ye.colorSpace=xn,new Hn({map:ye,side:un})}function De(G,me,se,ke,ye=2.7,E="#24527a",F=.06){const R=new We(new In(ye,.36),we(me,E));R.rotation.x=-Math.PI/2,R.position.set(se,F,ke),G.add(R)}function Fe(G,me,se,ke){const ye=.72*c,E=2*ye-.04,F=new Ot;F.position.set(me.x-ye+.02,ke,me.z),G.add(F),Pt(F,E,2.4,.052,E/2,1.22,0,me.kind==="bathroom"?Le:re,!1),Pt(F,.04,2.4,.07,E-.02,1.22,0,Ie,!1),ze.push({floor:se,id:me.id,label:me.label,x:me.x,z:me.z,side:"z",pivot:F,rotation:(me.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:ye}),Ee(G,me.z,me.x-ye,me.x+ye,ke+2.44,Math.max(.05,dt-2.44))}function Ve(G,me,se,ke,ye,E){const F=E("#506573",.58,.26);function R(B,Y,ne,J){ye(G,B,1.05,Y,ne,ke+.6,J,F,!1),se.push({x0:ne-B/2,x1:ne+B/2,z0:J-Y/2,z1:J+Y/2})}for(const B of me){for(const Y of[B.xMin-.07,B.xMax+.07])R(.1,B.zBottom-B.zTop,Y,(B.zTop+B.zBottom)/2);R(B.xMax-B.xMin+.2,.1,B.x,B.zBottom+.07)}}function Ke(G,me,se,ke,ye,E,F,R,B){const Y=R("#f7f8f4",.34),ne=R("#b8d7db",.67),J=R("#e0e7e8",.81),g=R("#7a8994",.45,.35);function x(C,D,U,I,W,ee,k){F(G,C,D,U,I,ye+W,ee,k,!1),ke.push({x0:I-C/2,x1:I+C/2,z0:ee-U/2,z1:ee+U/2})}for(const C of me){const D=(C.x0+C.x1)/2,U=(C.z0+C.z1)/2,I=C.x1-C.x0,W=C.z1-C.z0,ee=C.side==="upper"?-1:1,k=ee<0?C.z0:C.z1;F(G,I-.16,.018,W-.16,D,ye+.09,U,ne,!1),B(G,C.label,D,U,Math.min(I-.3,3.2),"#17677b",ye+.113);const ve=k-ee*.83;for(const Me of[-I*.24,I*.24]){const Oe=D+Me;x(.48,.39,.66,Oe,.25,ve,Y),x(.48,.44,.22,Oe,.65,ve+ee*.25,Y),F(G,.44,.045,.46,Oe,ye+.48,ve-ee*.05,Y,!1)}x(.1,2.02,Math.min(2,W*.27),D,1.02,k-ee*Math.min(1,W*.135),J);for(const Me of[U-.55,U+.55]){const Oe=C.x0+.43;x(.64,.1,.78,Oe,.82,Me,Y),x(.28,.65,.26,Oe,.41,Me,Y),F(G,.045,.19,.045,Oe-.16,ye+.96,Me,g,!1)}F(G,.035,.8,1.65,C.x0+.07,ye+1.49,U,g,!1)}for(const C of se){for(const D of[C.xMin-.075,C.xMax+.075])x(.12,E-.17,C.zBottom-C.zTop,D,(E-.17)/2,(C.zTop+C.zBottom)/2,J);B(G,C.name,C.x,C.zBottom+.85,3.25,"#20684b",ye+.101),B(G,"ESCALERA / SALIDA",C.x,C.zTop-.85,3.1,"#20684b",ye+.101)}}for(let G=0;G<s;G++){const me=G*n;Z(me,G!==0);const se=new Ot;se.name=`Planta ${G+1} · salas, pasillos, dos escaleras y ascensor`,T.add(se);const ke=G===0?p.rooms:_,ye=G===0?p.bathrooms:N,E=G===0?p.stairs:S,F=G===0?p.elevators:b;for(const R of G===0?p.walls:m)R.axis==="z"?Ee(se,R.z0,R.x0,R.x1,me):Ne(se,R.x0,R.z0,R.z1,me),_e[G].push({x0:Math.min(R.x0,R.x1)-.11,x1:Math.max(R.x0,R.x1)+.11,z0:Math.min(R.z0,R.z1)-.11,z1:Math.max(R.z0,R.z1)+.11});for(const R of F)_e[G].push({x0:R.xMin-.12,x1:R.xMin+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMax-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zTop+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zBottom-.12,z1:R.zBottom+.12});for(const R of G===0?p.doors:v)Fe(se,R,G,me);G!==0&&Ke(se,ye,E,_e[G],me,n,Pt,en,De);for(const R of ke){const B=(R.x0+R.x1)/2,Y=(R.z0+R.z1)/2;if(G!==0&&De(se,`${G+1} · ${R.label}`,B,Y,Math.min(2.8,R.x1-R.x0-.2),"#2e5680",me+.09),R.pcs){const ne=B+(R.side==="lower"?-1.7*c:0),J=R.z0+.75;Pt(se,Math.min(1.6,R.x1-R.x0-.22),.8,.07,ne,me+1.69,R.z0+.18,He,!1),Pt(se,1.05,.08,.56,ne,me+.78,J,ct);for(const g of[-.44,.44])Pt(se,.07,.74,.45,ne+g,me+.39,J,ct,!1);_e[G].push({x0:ne-.525,x1:ne+.525,z0:J-.28,z1:J+.28})}}G!==0&&De(se,"GALERÍA · PISO "+(G+1),0,d(5.55),4.1,"#246a61",me+.092),G===1&&Ve(se,p.stairs,_e[G],me,Pt,en);for(const R of F){De(se,R.id.toUpperCase(),R.x,R.accessZ+.2,1.85,"#126f7a",me+.075);const B=new We(new In(1.65,.4),we(R.id.toUpperCase()+" · "+(G+1),"#125b71"));B.position.set(R.x,me+2.9,R.zBottom+.08),se.add(B)}}I2({parent:T,levelHeight:n,levels:s,X:f,Z:d,floorWallBoxes:_e,put:Pt,mat:en});for(const[G,me,se]of[...p.stairs.map(ke=>[ke,0,Math.min(1,s-1)]),...S.map(ke=>[ke,1,s-1])]){const ye=(G.zBottom-G.zTop)/21;for(let E=me;E<se;E++)for(let F=0;F<21;F++){const R=(F+1)*n/21,B=G.zBottom-(F+.5)*ye;if(Pt(le,G.xMax-G.xMin-.16,.13,ye+.02,G.x,E*n+R-.06,B,$e,!1),F%4===0)for(const Y of[G.xMin+.1,G.xMax-.1])Yi(le,[Y,E*n+R+.06,B],[Y,E*n+R+1.03,B],.019,Ue)}for(let E=me;E<se;E++)for(const F of[G.xMin+.1,G.xMax-.1])Yi(le,[F,E*n+1.11,G.zBottom],[F,(E+1)*n+1.11,G.zTop],.03,Ue)}for(const[G,me,se]of[...p.elevators.map(ke=>[ke,0,1]),...b.map(ke=>[ke,1,s])]){if(se<=me)continue;const ke=(se-me)*n,ye=(me+se)*n/2;for(const E of[G.xMin,G.xMax])Pt(ue,.11,ke,G.zBottom-G.zTop,E,ye,(G.zBottom+G.zTop)/2,Ie,!1);Pt(ue,G.xMax-G.xMin,ke,.11,G.x,ye,G.zTop,Ie,!1);for(let E=me;E<se;E++){const F=E*n;for(const R of[G.x-.5,G.x+.5])Pt(ue,.96,2.48,.07,R,F+1.28,G.zBottom,re,!1);Pt(ue,G.xMax-G.xMin,.12,.08,G.x,F+2.57,G.zBottom,Ie,!1),Pt(ue,.14,.38,.1,G.xMax+.12,F+1.35,G.zBottom+.22,ie,!1)}}function Ct(G,me,se){const ke=ze.find(ye=>ye.floor===G&&ye.id===me);return ke?(ke.open=!!se,ke.pivot.rotation.y=ke.open?ke.rotation:0,!0):!1}const Dt=S,V=y,A={left:f(-8.7*56/34),right:f(8.45*56/34),back:d(-3.15*38/20),front:d(2.3*38/20)},fe=B2(j,{width:e,depth:t*1.14,signColor:h,entrance:de.entranceLayout,buildingObstacles:de.obstacles,rear:de.rear});for(const G of[L,z])G.traverse(me=>{if(me.isMesh&&me.material){if(me.position.y>he+.45)return;me.userData.originalMaterial=me.material;const se=me.material.clone();se.transparent=!0,se.opacity=.2,se.depthWrite=!1,me.userData.ghostMaterial=se}});return Gh({shell:L,envelope:z,roof:w,interior:T,mode:r,roofVisible:o}),{root:u,roof:w,shell:L,envelope:z,interior:T,structure:q,environment:j,campus:fe,footprint:{left:ce.left,right:de.rightBoundary,back:Be,front:xe},classroomDoors:ze,setClassroomDoorOpen:Ct,classroomBounds:A,scaleX:c,scaleZ:l,width:e,depth:t,setDoorOpen:de.setDoorOpen,entry:de.entry,stairs:Dt[1],staircases:Dt,elevator:V,elevators:b,rooms:_,bathrooms:N,ground:p,roomsByFloor:G=>G===0?p.rooms:_,stairsByFloor:G=>G===0?p.stairs:G===1?[...p.stairs,...S]:S,elevatorsByFloor:G=>G===0?p.elevators:b,firstFloorWalls:_e[0],floorWallBoxes:_e,firstFloorIsEV52:!0,walkBounds:{left:ce.left,right:ce.right,back:ce.back,front:ce.front},setMode(G,me){Gh({shell:L,envelope:z,roof:w,interior:T,mode:G,roofVisible:me})}}}export{E2 as $,pc as A,Gi as B,Lt as C,zp as D,np as E,cu as F,Ot as G,Dp as H,Pi as I,Xs as J,vi as K,Vl as L,Kn as M,xi as N,Ni as O,_i as P,Cr as Q,Up as R,Cf as S,fo as T,Vn as U,$ as V,S2 as W,Hn as X,Dn as Y,fn as Z,Qn as _,Bl as a,Fx as a0,D2 as a1,vn as a2,_o as a3,Rc as a4,Ss as a5,hu as a6,y2 as a7,Xx as a8,Bx as a9,Lf as aa,$d as ab,Df as ac,os as ad,id as ae,Tu as af,Hx as ag,fd as ah,dd as ai,hd as aj,Bh as ak,Ox as al,zx as am,Ix as an,Cx as ao,Gx as ap,vu as aq,Bp as ar,pd as as,md as at,Dr as au,Np as av,go as aw,Ci as ax,xn as b,Ms as c,un as d,Er as e,b2 as f,Ul as g,zl as h,Ze as i,kx as j,Vx as k,Jf as l,jx as m,Mn as n,We as o,Op as p,Wx as q,qx as r,Qt as s,Yn as t,zf as u,lu as v,In as w,Fp as x,Yx as y,wr as z};
