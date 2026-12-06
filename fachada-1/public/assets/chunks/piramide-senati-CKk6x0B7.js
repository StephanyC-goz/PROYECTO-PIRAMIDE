/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cd={ROTATE:0,DOLLY:1,PAN:2},ud={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Oh=0,pc=1,Bh=2,Cc=1,Pc=2,yi=3,Ai=0,wn=1,Kt=2,En=0,Ts=1,ta=2,mc=3,gc=4,Dc=5,ni=100,kh=101,Vh=102,Gh=103,Hh=104,tr=200,Wh=201,Xh=202,qh=203,na=204,ia=205,sa=206,jh=207,ra=208,Yh=209,Zh=210,Jh=211,$h=212,Kh=213,Qh=214,oa=0,aa=1,la=2,As=3,ca=4,ua=5,ha=6,fa=7,el=0,ef=1,tf=2,Hi=0,Ic=1,Lc=2,Uc=3,tl=4,zc=5,Nc=6,Fc=7,Oc=300,Rs=301,Cs=302,Hr=303,da=304,Qr=306,Fn=1e3,ss=1001,pa=1002,Ln=1003,nf=1004,Lr=1005,Qn=1006,$o=1007,Vi=1008,si=1009,Bc=1010,kc=1011,cr=1012,nl=1013,rs=1014,ii=1015,ei=1016,il=1017,sl=1018,Ps=1020,Vc=35902,Gc=35899,Hc=1021,Wc=1022,kn=1023,ur=1026,Ds=1027,rl=1028,ol=1029,Xc=1030,al=1031,ll=1033,Nr=33776,Fr=33777,Or=33778,Br=33779,ma=35840,ga=35841,xa=35842,va=35843,_a=36196,Ma=37492,Sa=37496,ya=37808,Ea=37809,ba=37810,Ta=37811,wa=37812,Aa=37813,Ra=37814,Ca=37815,Pa=37816,Da=37817,Ia=37818,La=37819,Ua=37820,za=37821,Na=36492,Fa=36494,Oa=36495,Ba=36283,ka=36284,Va=36285,Ga=36286,sf=3200,rf=3201,eo=0,of=1,ki="",nn="srgb",os="srgb-linear",Wr="linear",tn="srgb",Ss=7680,xc=519,af=512,lf=513,cf=514,qc=515,uf=516,hf=517,ff=518,df=519,Ha=35044,pf=35048,vc="300 es",mi=2e3,Xr=2001;class as{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Su=1234567;const sr=Math.PI/180,qr=180/Math.PI;function wi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function kt(i,e,t){return Math.max(e,Math.min(t,i))}function jc(i,e){return(i%e+e)%e}function hd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function fd(i,e,t){return i!==e?(t-i)/(e-i):0}function kr(i,e,t){return(1-t)*i+t*e}function dd(i,e,t,n){return kr(i,e,1-Math.exp(-t*n))}function pd(i,e=1){return e-Math.abs(jc(i,e*2)-e)}function md(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function gd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function vd(i,e){return i+Math.random()*(e-i)}function _d(i){return i*(.5-Math.random())}function Md(i){i!==void 0&&(Su=i);let e=Su+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sd(i){return i*sr}function yd(i){return i*qr}function Ed(i){return(i&i-1)===0&&i!==0}function bd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Td(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wd(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),h=o(t/2),u=r((e+n)/2),l=o((e+n)/2),c=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*l,h*c,h*d,a*u);break;case"YZY":i.set(h*d,a*l,h*c,a*u);break;case"ZXZ":i.set(h*c,h*d,a*l,a*u);break;case"XZX":i.set(a*l,h*p,h*f,a*u);break;case"YXY":i.set(h*f,a*l,h*p,a*u);break;case"ZYZ":i.set(h*p,h*f,a*l,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function di(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const hr={DEG2RAD:sr,RAD2DEG:qr,generateUUID:wi,clamp:kt,euclideanModulo:jc,mapLinear:hd,inverseLerp:fd,lerp:kr,damp:dd,pingpong:pd,smoothstep:md,smootherstep:gd,randInt:xd,randFloat:vd,randFloatSpread:_d,seededRandom:Md,degToRad:Sd,radToDeg:yd,isPowerOfTwo:Ed,ceilPowerOfTwo:bd,floorPowerOfTwo:Td,setQuaternionFromProperEuler:wd,normalize:sn,denormalize:di};class qe{constructor(e=0,t=0){qe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xr{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let h=n[s+0],u=n[s+1],l=n[s+2],c=n[s+3];const d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(a===0){e[t+0]=h,e[t+1]=u,e[t+2]=l,e[t+3]=c;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=v;return}if(c!==v||h!==d||u!==f||l!==p){let x=1-a;const m=h*d+u*f+l*p+c*v,S=m>=0?1:-1,E=1-m*m;if(E>Number.EPSILON){const F=Math.sqrt(E),L=Math.atan2(F,m*S);x=Math.sin(x*L)/F,a=Math.sin(a*L)/F}const y=a*S;if(h=h*x+d*y,u=u*x+f*y,l=l*x+p*y,c=c*x+v*y,x===1-a){const F=1/Math.sqrt(h*h+u*u+l*l+c*c);h*=F,u*=F,l*=F,c*=F}}e[t]=h,e[t+1]=u,e[t+2]=l,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],h=n[s+1],u=n[s+2],l=n[s+3],c=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+l*c+h*f-u*d,e[t+1]=h*p+l*d+u*c-a*f,e[t+2]=u*p+l*f+a*d-h*c,e[t+3]=l*p-a*c-h*d-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,h=Math.sin,u=a(n/2),l=a(s/2),c=a(r/2),d=h(n/2),f=h(s/2),p=h(r/2);switch(o){case"XYZ":this._x=d*l*c+u*f*p,this._y=u*f*c-d*l*p,this._z=u*l*p+d*f*c,this._w=u*l*c-d*f*p;break;case"YXZ":this._x=d*l*c+u*f*p,this._y=u*f*c-d*l*p,this._z=u*l*p-d*f*c,this._w=u*l*c+d*f*p;break;case"ZXY":this._x=d*l*c-u*f*p,this._y=u*f*c+d*l*p,this._z=u*l*p+d*f*c,this._w=u*l*c-d*f*p;break;case"ZYX":this._x=d*l*c-u*f*p,this._y=u*f*c+d*l*p,this._z=u*l*p-d*f*c,this._w=u*l*c+d*f*p;break;case"YZX":this._x=d*l*c+u*f*p,this._y=u*f*c+d*l*p,this._z=u*l*p-d*f*c,this._w=u*l*c-d*f*p;break;case"XZY":this._x=d*l*c-u*f*p,this._y=u*f*c-d*l*p,this._z=u*l*p+d*f*c,this._w=u*l*c+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],h=t[9],u=t[2],l=t[6],c=t[10],d=n+a+c;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(l-h)*f,this._y=(r-u)*f,this._z=(o-s)*f}else if(n>a&&n>c){const f=2*Math.sqrt(1+n-a-c);this._w=(l-h)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+u)/f}else if(a>c){const f=2*Math.sqrt(1+a-n-c);this._w=(r-u)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(h+l)/f}else{const f=2*Math.sqrt(1+c-n-a);this._w=(o-s)/f,this._x=(r+u)/f,this._y=(h+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,h=t._y,u=t._z,l=t._w;return this._x=n*l+o*a+s*u-r*h,this._y=s*l+o*h+r*a-n*u,this._z=r*l+o*u+n*h-s*a,this._w=o*l-n*a-s*h-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const h=1-a*a;if(h<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const u=Math.sqrt(h),l=Math.atan2(u,a),c=Math.sin((1-t)*l)/u,d=Math.sin(t*l)/u;return this._w=o*c+this._w*d,this._x=n*c+this._x*d,this._y=s*c+this._y*d,this._z=r*c+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class K{constructor(e=0,t=0,n=0){K.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,h=e.w,u=2*(o*s-a*n),l=2*(a*t-r*s),c=2*(r*n-o*t);return this.x=t+h*u+o*c-a*l,this.y=n+h*l+a*u-r*c,this.z=s+h*c+r*l-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this.z=kt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this.z=kt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,h=t.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tl.copy(this).projectOnVector(e),this.sub(Tl)}reflect(e){return this.sub(Tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Tl=new K,yu=new xr;class Ft{constructor(e,t,n,s,r,o,a,h,u){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,u)}set(e,t,n,s,r,o,a,h,u){const l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=h,l[6]=n,l[7]=o,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],h=n[6],u=n[1],l=n[4],c=n[7],d=n[2],f=n[5],p=n[8],v=s[0],x=s[3],m=s[6],S=s[1],E=s[4],y=s[7],F=s[2],L=s[5],q=s[8];return r[0]=o*v+a*S+h*F,r[3]=o*x+a*E+h*L,r[6]=o*m+a*y+h*q,r[1]=u*v+l*S+c*F,r[4]=u*x+l*E+c*L,r[7]=u*m+l*y+c*q,r[2]=d*v+f*S+p*F,r[5]=d*x+f*E+p*L,r[8]=d*m+f*y+p*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],l=e[8];return t*o*l-t*a*u-n*r*l+n*a*h+s*r*u-s*o*h}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],l=e[8],c=l*o-a*u,d=a*h-l*r,f=u*r-o*h,p=t*c+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=c*v,e[1]=(s*u-l*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(l*t-s*h)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*h-u*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*o+u*a)+o+e,-s*u,s*h,-s*(-u*o+h*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(wl.makeScale(e,t)),this}rotate(e){return this.premultiply(wl.makeRotation(-e)),this}translate(e,t){return this.premultiply(wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wl=new Ft;function mf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Wa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gf(){const i=Wa("canvas");return i.style.display="block",i}const Eu={};function jr(i){i in Eu||(Eu[i]=!0,console.warn(i))}function Ad(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const bu=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tu=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rd(){const i={enabled:!0,workingColorSpace:os,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===tn&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===tn&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?Wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return jr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return jr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[os]:{primaries:e,whitePoint:n,transfer:Wr,toXYZ:bu,fromXYZ:Tu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:tn,toXYZ:bu,fromXYZ:Tu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}const Yt=Rd();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ns;class xf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ns===void 0&&(Ns=Wa("canvas")),Ns.width=e.width,Ns.height=e.height;const s=Ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Wa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wi(t[n]/255)*255):t[n]=Wi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Cd=0;class cl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Al(s[o].image)):r.push(Al(s[o]))}else r=Al(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pd=0;const Rl=new K;class An extends as{constructor(e=An.DEFAULT_IMAGE,t=An.DEFAULT_MAPPING,n=ss,s=ss,r=Qn,o=Vi,a=kn,h=si,u=An.DEFAULT_ANISOTROPY,l=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=wi(),this.name="",this.source=new cl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=h,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fn:e.x=e.x-Math.floor(e.x);break;case ss:e.x=e.x<0?0:1;break;case pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fn:e.y=e.y-Math.floor(e.y);break;case ss:e.y=e.y<0?0:1;break;case pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Oc;An.DEFAULT_ANISOTROPY=1;class on{constructor(e=0,t=0,n=0,s=1){on.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const h=e.elements,u=h[0],l=h[4],c=h[8],d=h[1],f=h[5],p=h[9],v=h[2],x=h[6],m=h[10];if(Math.abs(l-d)<.01&&Math.abs(c-v)<.01&&Math.abs(p-x)<.01){if(Math.abs(l+d)<.1&&Math.abs(c+v)<.1&&Math.abs(p+x)<.1&&Math.abs(u+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(u+1)/2,y=(f+1)/2,F=(m+1)/2,L=(l+d)/4,q=(c+v)/4,U=(p+x)/4;return E>y&&E>F?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=L/n,r=q/n):y>F?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=L/s,r=U/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=q/r,s=U/r),this.set(n,s,r,t),this}let S=Math.sqrt((x-p)*(x-p)+(c-v)*(c-v)+(d-l)*(d-l));return Math.abs(S)<.001&&(S=1),this.x=(x-p)/S,this.y=(c-v)/S,this.z=(d-l)/S,this.w=Math.acos((u+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this.z=kt(this.z,e.z,t.z),this.w=kt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this.z=kt(this.z,e,t),this.w=kt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vf extends as{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new on(0,0,e,t),this.scissorTest=!1,this.viewport=new on(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new An(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new cl(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nn extends vf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Yc extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _f extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xi{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(e.matrixWorld),this.union(lo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yr),co.subVectors(this.max,yr),Fs.subVectors(e.a,yr),Os.subVectors(e.b,yr),Bs.subVectors(e.c,yr),Yi.subVectors(Os,Fs),Zi.subVectors(Bs,Os),ps.subVectors(Fs,Bs);let t=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-ps.z,ps.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,ps.z,0,-ps.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-ps.y,ps.x,0];return!Cl(t,Fs,Os,Bs,co)||(t=[1,0,0,0,1,0,0,0,1],!Cl(t,Fs,Os,Bs,co))?!1:(uo.crossVectors(Yi,Zi),t=[uo.x,uo.y,uo.z],Cl(t,Fs,Os,Bs,co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ii=[new K,new K,new K,new K,new K,new K,new K,new K],li=new K,lo=new xi,Fs=new K,Os=new K,Bs=new K,Yi=new K,Zi=new K,ps=new K,yr=new K,co=new K,uo=new K,ms=new K;function Cl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ms.fromArray(i,r);const a=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),h=e.dot(ms),u=t.dot(ms),l=n.dot(ms);if(Math.max(-Math.max(h,u,l),Math.min(h,u,l))>a)return!1}return!0}const Dd=new xi,Er=new K,Pl=new K;class ls{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Dd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Er.subVectors(e,this.center);const t=Er.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Er.copy(e.center).add(Pl)),this.expandByPoint(Er.copy(e.center).sub(Pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Li=new K,Dl=new K,ho=new K,Ji=new K,Il=new K,fo=new K,Ll=new K;class to{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Dl.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(Dl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(ho),a=Ji.dot(this.direction),h=-Ji.dot(ho),u=Ji.lengthSq(),l=Math.abs(1-o*o);let c,d,f,p;if(l>0)if(c=o*h-a,d=o*a-h,p=r*l,c>=0)if(d>=-p)if(d<=p){const v=1/l;c*=v,d*=v,f=c*(c+o*d+2*a)+d*(o*c+d+2*h)+u}else d=r,c=Math.max(0,-(o*d+a)),f=-c*c+d*(d+2*h)+u;else d=-r,c=Math.max(0,-(o*d+a)),f=-c*c+d*(d+2*h)+u;else d<=-p?(c=Math.max(0,-(-o*r+a)),d=c>0?-r:Math.min(Math.max(-r,-h),r),f=-c*c+d*(d+2*h)+u):d<=p?(c=0,d=Math.min(Math.max(-r,-h),r),f=d*(d+2*h)+u):(c=Math.max(0,-(o*r+a)),d=c>0?r:Math.min(Math.max(-r,-h),r),f=-c*c+d*(d+2*h)+u);else d=o>0?-r:r,c=Math.max(0,-(o*d+a)),f=-c*c+d*(d+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(Dl).addScaledVector(ho,d),f}intersectSphere(e,t){Li.subVectors(e.center,this.origin);const n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,h;const u=1/this.direction.x,l=1/this.direction.y,c=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),l>=0?(r=(e.min.y-d.y)*l,o=(e.max.y-d.y)*l):(r=(e.max.y-d.y)*l,o=(e.min.y-d.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),c>=0?(a=(e.min.z-d.z)*c,h=(e.max.z-d.z)*c):(a=(e.max.z-d.z)*c,h=(e.min.z-d.z)*c),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,n,s,r){Il.subVectors(t,e),fo.subVectors(n,e),Ll.crossVectors(Il,fo);let o=this.direction.dot(Ll),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ji.subVectors(this.origin,e);const h=a*this.direction.dot(fo.crossVectors(Ji,fo));if(h<0)return null;const u=a*this.direction.dot(Il.cross(Ji));if(u<0||h+u>o)return null;const l=-a*Ji.dot(Ll);return l<0?null:this.at(l/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jt{constructor(e,t,n,s,r,o,a,h,u,l,c,d,f,p,v,x){jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,u,l,c,d,f,p,v,x)}set(e,t,n,s,r,o,a,h,u,l,c,d,f,p,v,x){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=h,m[2]=u,m[6]=l,m[10]=c,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/ks.setFromMatrixColumn(e,0).length(),r=1/ks.setFromMatrixColumn(e,1).length(),o=1/ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),u=Math.sin(s),l=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){const d=o*l,f=o*c,p=a*l,v=a*c;t[0]=h*l,t[4]=-h*c,t[8]=u,t[1]=f+p*u,t[5]=d-v*u,t[9]=-a*h,t[2]=v-d*u,t[6]=p+f*u,t[10]=o*h}else if(e.order==="YXZ"){const d=h*l,f=h*c,p=u*l,v=u*c;t[0]=d+v*a,t[4]=p*a-f,t[8]=o*u,t[1]=o*c,t[5]=o*l,t[9]=-a,t[2]=f*a-p,t[6]=v+d*a,t[10]=o*h}else if(e.order==="ZXY"){const d=h*l,f=h*c,p=u*l,v=u*c;t[0]=d-v*a,t[4]=-o*c,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*l,t[9]=v-d*a,t[2]=-o*u,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){const d=o*l,f=o*c,p=a*l,v=a*c;t[0]=h*l,t[4]=p*u-f,t[8]=d*u+v,t[1]=h*c,t[5]=v*u+d,t[9]=f*u-p,t[2]=-u,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){const d=o*h,f=o*u,p=a*h,v=a*u;t[0]=h*l,t[4]=v-d*c,t[8]=p*c+f,t[1]=c,t[5]=o*l,t[9]=-a*l,t[2]=-u*l,t[6]=f*c+p,t[10]=d-v*c}else if(e.order==="XZY"){const d=o*h,f=o*u,p=a*h,v=a*u;t[0]=h*l,t[4]=-c,t[8]=u*l,t[1]=d*c+v,t[5]=o*l,t[9]=f*c-p,t[2]=p*c-f,t[6]=a*l,t[10]=v*c+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Id,e,Ld)}lookAt(e,t,n){const s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),$i.crossVectors(n,qn),$i.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),$i.crossVectors(n,qn)),$i.normalize(),po.crossVectors(qn,$i),s[0]=$i.x,s[4]=po.x,s[8]=qn.x,s[1]=$i.y,s[5]=po.y,s[9]=qn.y,s[2]=$i.z,s[6]=po.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],h=n[8],u=n[12],l=n[1],c=n[5],d=n[9],f=n[13],p=n[2],v=n[6],x=n[10],m=n[14],S=n[3],E=n[7],y=n[11],F=n[15],L=s[0],q=s[4],U=s[8],A=s[12],R=s[1],Z=s[5],te=s[9],re=s[13],fe=s[2],le=s[6],Me=s[10],ke=s[14],pe=s[3],Ae=s[7],Ne=s[11],Je=s[15];return r[0]=o*L+a*R+h*fe+u*pe,r[4]=o*q+a*Z+h*le+u*Ae,r[8]=o*U+a*te+h*Me+u*Ne,r[12]=o*A+a*re+h*ke+u*Je,r[1]=l*L+c*R+d*fe+f*pe,r[5]=l*q+c*Z+d*le+f*Ae,r[9]=l*U+c*te+d*Me+f*Ne,r[13]=l*A+c*re+d*ke+f*Je,r[2]=p*L+v*R+x*fe+m*pe,r[6]=p*q+v*Z+x*le+m*Ae,r[10]=p*U+v*te+x*Me+m*Ne,r[14]=p*A+v*re+x*ke+m*Je,r[3]=S*L+E*R+y*fe+F*pe,r[7]=S*q+E*Z+y*le+F*Ae,r[11]=S*U+E*te+y*Me+F*Ne,r[15]=S*A+E*re+y*ke+F*Je,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],h=e[9],u=e[13],l=e[2],c=e[6],d=e[10],f=e[14],p=e[3],v=e[7],x=e[11],m=e[15];return p*(+r*h*c-s*u*c-r*a*d+n*u*d+s*a*f-n*h*f)+v*(+t*h*f-t*u*d+r*o*d-s*o*f+s*u*l-r*h*l)+x*(+t*u*c-t*a*f-r*o*c+n*o*f+r*a*l-n*u*l)+m*(-s*a*l-t*h*c+t*a*d+s*o*c-n*o*d+n*h*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],l=e[8],c=e[9],d=e[10],f=e[11],p=e[12],v=e[13],x=e[14],m=e[15],S=c*x*u-v*d*u+v*h*f-a*x*f-c*h*m+a*d*m,E=p*d*u-l*x*u-p*h*f+o*x*f+l*h*m-o*d*m,y=l*v*u-p*c*u+p*a*f-o*v*f-l*a*m+o*c*m,F=p*c*h-l*v*h-p*a*d+o*v*d+l*a*x-o*c*x,L=t*S+n*E+s*y+r*F;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/L;return e[0]=S*q,e[1]=(v*d*r-c*x*r-v*s*f+n*x*f+c*s*m-n*d*m)*q,e[2]=(a*x*r-v*h*r+v*s*u-n*x*u-a*s*m+n*h*m)*q,e[3]=(c*h*r-a*d*r-c*s*u+n*d*u+a*s*f-n*h*f)*q,e[4]=E*q,e[5]=(l*x*r-p*d*r+p*s*f-t*x*f-l*s*m+t*d*m)*q,e[6]=(p*h*r-o*x*r-p*s*u+t*x*u+o*s*m-t*h*m)*q,e[7]=(o*d*r-l*h*r+l*s*u-t*d*u-o*s*f+t*h*f)*q,e[8]=y*q,e[9]=(p*c*r-l*v*r-p*n*f+t*v*f+l*n*m-t*c*m)*q,e[10]=(o*v*r-p*a*r+p*n*u-t*v*u-o*n*m+t*a*m)*q,e[11]=(l*a*r-o*c*r-l*n*u+t*c*u+o*n*f-t*a*f)*q,e[12]=F*q,e[13]=(l*v*s-p*c*s+p*n*d-t*v*d-l*n*x+t*c*x)*q,e[14]=(p*a*s-o*v*s-p*n*h+t*v*h+o*n*x-t*a*x)*q,e[15]=(o*c*s-l*a*s+l*n*h-t*c*h-o*n*d+t*a*d)*q,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,h=e.z,u=r*o,l=r*a;return this.set(u*o+n,u*a-s*h,u*h+s*a,0,u*a+s*h,l*a+n,l*h-s*o,0,u*h-s*a,l*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,h=t._w,u=r+r,l=o+o,c=a+a,d=r*u,f=r*l,p=r*c,v=o*l,x=o*c,m=a*c,S=h*u,E=h*l,y=h*c,F=n.x,L=n.y,q=n.z;return s[0]=(1-(v+m))*F,s[1]=(f+y)*F,s[2]=(p-E)*F,s[3]=0,s[4]=(f-y)*L,s[5]=(1-(d+m))*L,s[6]=(x+S)*L,s[7]=0,s[8]=(p+E)*q,s[9]=(x-S)*q,s[10]=(1-(d+v))*q,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=ks.set(s[0],s[1],s[2]).length();const o=ks.set(s[4],s[5],s[6]).length(),a=ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ci.copy(this);const u=1/r,l=1/o,c=1/a;return ci.elements[0]*=u,ci.elements[1]*=u,ci.elements[2]*=u,ci.elements[4]*=l,ci.elements[5]*=l,ci.elements[6]*=l,ci.elements[8]*=c,ci.elements[9]*=c,ci.elements[10]*=c,t.setFromRotationMatrix(ci),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=mi,h=!1){const u=this.elements,l=2*r/(t-e),c=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let p,v;if(h)p=r/(o-r),v=o*r/(o-r);else if(a===mi)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Xr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=c,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=mi,h=!1){const u=this.elements,l=2/(t-e),c=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let p,v;if(h)p=1/(o-r),v=o/(o-r);else if(a===mi)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Xr)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=c,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=p,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ks=new K,ci=new jt,Id=new K(0,0,0),Ld=new K(1,1,1),$i=new K,po=new K,qn=new K,wu=new jt,Au=new xr;class ri{constructor(e=0,t=0,n=0,s=ri.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],h=s[1],u=s[5],l=s[9],c=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,f),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Au.setFromEuler(this),this.setFromQuaternion(Au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ri.DEFAULT_ORDER="XYZ";class ul{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ud=0;const Ru=new K,Vs=new xr,Ui=new jt,mo=new K,br=new K,zd=new K,Nd=new xr,Cu=new K(1,0,0),Pu=new K(0,1,0),Du=new K(0,0,1),Iu={type:"added"},Fd={type:"removed"},Gs={type:"childadded",child:null},Ul={type:"childremoved",child:null};class Qt extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qt.DEFAULT_UP.clone();const e=new K,t=new ri,n=new xr,s=new K(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Ft}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=Qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ul,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(Cu,e)}rotateY(e){return this.rotateOnAxis(Pu,e)}rotateZ(e){return this.rotateOnAxis(Du,e)}translateOnAxis(e,t){return Ru.copy(e).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cu,e)}translateY(e){return this.translateOnAxis(Pu,e)}translateZ(e){return this.translateOnAxis(Du,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mo.copy(e):mo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(br,mo,this.up):Ui.lookAt(mo,br,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(Ui),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Iu),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fd),Ul.child=e,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Iu),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,e,zd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,Nd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const h=a.shapes;if(Array.isArray(h))for(let u=0,l=h.length;u<l;u++){const c=h[u];r(e.shapes,c)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let h=0,u=this.material.length;h<u;h++)a.push(r(e.materials,this.material[h]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const h=this.animations[a];s.animations.push(r(e.animations,h))}}if(t){const a=o(e.geometries),h=o(e.materials),u=o(e.textures),l=o(e.images),c=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),l.length>0&&(n.images=l),c.length>0&&(n.shapes=c),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const h=[];for(const u in a){const l=a[u];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Qt.DEFAULT_UP=new K(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ui=new K,zi=new K,zl=new K,Ni=new K,Hs=new K,Ws=new K,Lu=new K,Nl=new K,Fl=new K,Ol=new K,Bl=new on,kl=new on,Vl=new on;class Bn{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ui.subVectors(e,t),s.cross(ui);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ui.subVectors(s,t),zi.subVectors(n,t),zl.subVectors(e,t);const o=ui.dot(ui),a=ui.dot(zi),h=ui.dot(zl),u=zi.dot(zi),l=zi.dot(zl),c=o*u-a*a;if(c===0)return r.set(0,0,0),null;const d=1/c,f=(u*h-a*l)*d,p=(o*l-a*h)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,s,r,o,a,h){return this.getBarycoord(e,t,n,s,Ni)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Ni.x),h.addScaledVector(o,Ni.y),h.addScaledVector(a,Ni.z),h)}static getInterpolatedAttribute(e,t,n,s,r,o){return Bl.setScalar(0),kl.setScalar(0),Vl.setScalar(0),Bl.fromBufferAttribute(e,t),kl.fromBufferAttribute(e,n),Vl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Bl,r.x),o.addScaledVector(kl,r.y),o.addScaledVector(Vl,r.z),o}static isFrontFacing(e,t,n,s){return ui.subVectors(n,t),zi.subVectors(e,t),ui.cross(zi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ui.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Bn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Hs.subVectors(s,n),Ws.subVectors(r,n),Nl.subVectors(e,n);const h=Hs.dot(Nl),u=Ws.dot(Nl);if(h<=0&&u<=0)return t.copy(n);Fl.subVectors(e,s);const l=Hs.dot(Fl),c=Ws.dot(Fl);if(l>=0&&c<=l)return t.copy(s);const d=h*c-l*u;if(d<=0&&h>=0&&l<=0)return o=h/(h-l),t.copy(n).addScaledVector(Hs,o);Ol.subVectors(e,r);const f=Hs.dot(Ol),p=Ws.dot(Ol);if(p>=0&&f<=p)return t.copy(r);const v=f*u-h*p;if(v<=0&&u>=0&&p<=0)return a=u/(u-p),t.copy(n).addScaledVector(Ws,a);const x=l*p-f*c;if(x<=0&&c-l>=0&&f-p>=0)return Lu.subVectors(r,s),a=(c-l)/(c-l+(f-p)),t.copy(s).addScaledVector(Lu,a);const m=1/(x+v+d);return o=v*m,a=d*m,t.copy(n).addScaledVector(Hs,o).addScaledVector(Ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},go={h:0,s:0,l:0};function Gl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Et{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Yt.workingColorSpace){if(e=jc(e,1),t=kt(t,0,1),n=kt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Gl(o,r,e+1/3),this.g=Gl(o,r,e),this.b=Gl(o,r,e-1/3)}return Yt.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){const n=Mf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return Yt.workingToColorSpace(In.copy(this),e),Math.round(kt(In.r*255,0,255))*65536+Math.round(kt(In.g*255,0,255))*256+Math.round(kt(In.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Yt.workingColorSpace){Yt.workingToColorSpace(In.copy(this),t);const n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let h,u;const l=(a+o)/2;if(a===o)h=0,u=0;else{const c=o-a;switch(u=l<=.5?c/(o+a):c/(2-o-a),o){case n:h=(s-r)/c+(s<r?6:0);break;case s:h=(r-n)/c+2;break;case r:h=(n-s)/c+4;break}h/=6}return e.h=h,e.s=u,e.l=l,e}getRGB(e,t=Yt.workingColorSpace){return Yt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=nn){Yt.workingToColorSpace(In.copy(this),e);const t=In.r,n=In.g,s=In.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(go);const n=kr(Ki.h,go.h,t),s=kr(Ki.s,go.s,t),r=kr(Ki.l,go.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const In=new Et;Et.NAMES=Mf;let Od=0;class vi extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=Ts,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=na,this.blendDst=ia,this.blendEquation=ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==Ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==na&&(n.blendSrc=this.blendSrc),this.blendDst!==ia&&(n.blendDst=this.blendDst),this.blendEquation!==ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const h=r[a];delete h.metadata,o.push(h)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class bn extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gn=new K,xo=new qe;let Bd=0;class Rn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ha,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix3(e),this.setXY(t,xo.x,xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=sn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=di(t,this.array)),t}setX(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=di(t,this.array)),t}setY(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=di(t,this.array)),t}setW(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),s=sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ha&&(e.usage=this.usage),e}}class Zc extends Rn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Jc extends Rn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ct extends Rn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let kd=0;const ti=new jt,Hl=new Qt,Xs=new K,jn=new xi,Tr=new xi,yn=new K;class Ht extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mf(e)?Jc:Zc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,n){return ti.makeTranslation(e,t,n),this.applyMatrix4(ti),this}scale(e,t,n){return ti.makeScale(e,t,n),this.applyMatrix4(ti),this}lookAt(e){return Hl.lookAt(e),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){const n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Tr.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(jn.min,Tr.min),jn.expandByPoint(yn),yn.addVectors(jn.max,Tr.max),jn.expandByPoint(yn)):(jn.expandByPoint(Tr.min),jn.expandByPoint(Tr.max))}jn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)yn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(yn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],h=this.morphTargetsRelative;for(let u=0,l=a.count;u<l;u++)yn.fromBufferAttribute(a,u),h&&(Xs.fromBufferAttribute(e,u),yn.add(Xs)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],h=[];for(let U=0;U<n.count;U++)a[U]=new K,h[U]=new K;const u=new K,l=new K,c=new K,d=new qe,f=new qe,p=new qe,v=new K,x=new K;function m(U,A,R){u.fromBufferAttribute(n,U),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,R),d.fromBufferAttribute(r,U),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,R),l.sub(u),c.sub(u),f.sub(d),p.sub(d);const Z=1/(f.x*p.y-p.x*f.y);isFinite(Z)&&(v.copy(l).multiplyScalar(p.y).addScaledVector(c,-f.y).multiplyScalar(Z),x.copy(c).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(Z),a[U].add(v),a[A].add(v),a[R].add(v),h[U].add(x),h[A].add(x),h[R].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let U=0,A=S.length;U<A;++U){const R=S[U],Z=R.start,te=R.count;for(let re=Z,fe=Z+te;re<fe;re+=3)m(e.getX(re+0),e.getX(re+1),e.getX(re+2))}const E=new K,y=new K,F=new K,L=new K;function q(U){F.fromBufferAttribute(s,U),L.copy(F);const A=a[U];E.copy(A),E.sub(F.multiplyScalar(F.dot(A))).normalize(),y.crossVectors(L,A);const Z=y.dot(h[U])<0?-1:1;o.setXYZW(U,E.x,E.y,E.z,Z)}for(let U=0,A=S.length;U<A;++U){const R=S[U],Z=R.start,te=R.count;for(let re=Z,fe=Z+te;re<fe;re+=3)q(e.getX(re+0)),q(e.getX(re+1)),q(e.getX(re+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Rn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new K,r=new K,o=new K,a=new K,h=new K,u=new K,l=new K,c=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),v=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,x),l.subVectors(o,r),c.subVectors(s,r),l.cross(c),a.fromBufferAttribute(n,p),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,x),a.add(l),h.add(l),u.add(l),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,h.x,h.y,h.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),l.subVectors(o,r),c.subVectors(s,r),l.cross(c),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(a,h){const u=a.array,l=a.itemSize,c=a.normalized,d=new u.constructor(h.length*l);let f=0,p=0;for(let v=0,x=h.length;v<x;v++){a.isInterleavedBufferAttribute?f=h[v]*a.data.stride+a.offset:f=h[v]*l;for(let m=0;m<l;m++)d[p++]=u[f++]}return new Rn(d,l,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ht,n=this.index.array,s=this.attributes;for(const a in s){const h=s[a],u=e(h,n);t.setAttribute(a,u)}const r=this.morphAttributes;for(const a in r){const h=[],u=r[a];for(let l=0,c=u.length;l<c;l++){const d=u[l],f=e(d,n);h.push(f)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,h=o.length;a<h;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const u in h)h[u]!==void 0&&(e[u]=h[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const u=n[h];e.data.attributes[h]=u.toJSON(e.data)}const s={};let r=!1;for(const h in this.morphAttributes){const u=this.morphAttributes[h],l=[];for(let c=0,d=u.length;c<d;c++){const f=u[c];l.push(f.toJSON(e.data))}l.length>0&&(s[h]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const u in s){const l=s[u];this.setAttribute(u,l.clone(t))}const r=e.morphAttributes;for(const u in r){const l=[],c=r[u];for(let d=0,f=c.length;d<f;d++)l.push(c[d].clone(t));this.morphAttributes[u]=l}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,l=o.length;u<l;u++){const c=o[u];this.addGroup(c.start,c.count,c.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Uu=new jt,gs=new to,vo=new ls,zu=new K,_o=new K,Mo=new K,So=new K,Wl=new K,yo=new K,Nu=new K,Eo=new K;class Ye extends Qt{constructor(e=new Ht,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){yo.set(0,0,0);for(let h=0,u=r.length;h<u;h++){const l=a[h],c=r[h];l!==0&&(Wl.fromBufferAttribute(c,e),o?yo.addScaledVector(Wl,l):yo.addScaledVector(Wl.sub(t),l))}t.add(yo)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(vo.containsPoint(gs.origin)===!1&&(gs.intersectSphere(vo,zu)===null||gs.origin.distanceToSquared(zu)>(e.far-e.near)**2))&&(Uu.copy(r).invert(),gs.copy(e.ray).applyMatrix4(Uu),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,c=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const x=d[p],m=o[x.materialIndex],S=Math.max(x.start,f.start),E=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let y=S,F=E;y<F;y+=3){const L=a.getX(y),q=a.getX(y+1),U=a.getX(y+2);s=bo(this,m,e,n,u,l,c,L,q,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let x=p,m=v;x<m;x+=3){const S=a.getX(x),E=a.getX(x+1),y=a.getX(x+2);s=bo(this,o,e,n,u,l,c,S,E,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const x=d[p],m=o[x.materialIndex],S=Math.max(x.start,f.start),E=Math.min(h.count,Math.min(x.start+x.count,f.start+f.count));for(let y=S,F=E;y<F;y+=3){const L=y,q=y+1,U=y+2;s=bo(this,m,e,n,u,l,c,L,q,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(h.count,f.start+f.count);for(let x=p,m=v;x<m;x+=3){const S=x,E=x+1,y=x+2;s=bo(this,o,e,n,u,l,c,S,E,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}}function Vd(i,e,t,n,s,r,o,a){let h;if(e.side===wn?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,e.side===Ai,a),h===null)return null;Eo.copy(a),Eo.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(Eo);return u<t.near||u>t.far?null:{distance:u,point:Eo.clone(),object:i}}function bo(i,e,t,n,s,r,o,a,h,u){i.getVertexPosition(a,_o),i.getVertexPosition(h,Mo),i.getVertexPosition(u,So);const l=Vd(i,e,t,n,_o,Mo,So,Nu);if(l){const c=new K;Bn.getBarycoord(Nu,_o,Mo,So,c),s&&(l.uv=Bn.getInterpolatedAttribute(s,a,h,u,c,new qe)),r&&(l.uv1=Bn.getInterpolatedAttribute(r,a,h,u,c,new qe)),o&&(l.normal=Bn.getInterpolatedAttribute(o,a,h,u,c,new K),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const d={a,b:h,c:u,normal:new K,materialIndex:0};Bn.getNormal(_o,Mo,So,d.normal),l.face=d,l.barycoord=c}return l}class oi extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const h=[],u=[],l=[],c=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Ct(u,3)),this.setAttribute("normal",new Ct(l,3)),this.setAttribute("uv",new Ct(c,2));function p(v,x,m,S,E,y,F,L,q,U,A){const R=y/q,Z=F/U,te=y/2,re=F/2,fe=L/2,le=q+1,Me=U+1;let ke=0,pe=0;const Ae=new K;for(let Ne=0;Ne<Me;Ne++){const Je=Ne*Z-re;for(let Ie=0;Ie<le;Ie++){const We=Ie*R-te;Ae[v]=We*S,Ae[x]=Je*E,Ae[m]=fe,u.push(Ae.x,Ae.y,Ae.z),Ae[v]=0,Ae[x]=0,Ae[m]=L>0?1:-1,l.push(Ae.x,Ae.y,Ae.z),c.push(Ie/q),c.push(1-Ne/U),ke+=1}}for(let Ne=0;Ne<U;Ne++)for(let Je=0;Je<q;Je++){const Ie=d+Je+le*Ne,We=d+Je+le*(Ne+1),ot=d+(Je+1)+le*(Ne+1),De=d+(Je+1)+le*Ne;h.push(Ie,We,De),h.push(We,ot,De),pe+=6}a.addGroup(f,pe,A),f+=pe,d+=ke}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function fr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function zn(i){const e={};for(let t=0;t<i.length;t++){const n=fr(i[t]);for(const s in n)e[s]=n[s]}return e}function Gd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Yt.workingColorSpace}const pi={clone:fr,merge:zn};var Hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class dn extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hd,this.fragmentShader=Wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=Gd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class $c extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qi=new K,Fu=new qe,Ou=new qe;class $n extends $c{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=qr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,Fu,Ou),t.subVectors(Ou,Fu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(sr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const h=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*n/u,s*=o.width/h,n*=o.height/u}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const qs=-90,js=1;class yf extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new $n(qs,js,e,t);s.layers=this.layers,this.add(s);const r=new $n(qs,js,e,t);r.layers=this.layers,this.add(r);const o=new $n(qs,js,e,t);o.layers=this.layers,this.add(o);const a=new $n(qs,js,e,t);a.layers=this.layers,this.add(a);const h=new $n(qs,js,e,t);h.layers=this.layers,this.add(h);const u=new $n(qs,js,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,h]=t;for(const u of t)this.remove(u);if(e===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,h,u,l]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,l),e.setRenderTarget(c,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Kc extends An{constructor(e=[],t=Rs,n,s,r,o,a,h,u,l){super(e,t,n,s,r,o,a,h,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ef extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Kc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oi(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:En});r.uniforms.tEquirect.value=t;const o=new Ye(s,r),a=t.minFilter;return t.minFilter===Vi&&(t.minFilter=Qn),new yf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class At extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xd={type:"move"};class Ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,h=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const v of e.hand.values()){const x=t.getJointPose(v,n),m=this._getHandJoint(u,v);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}const l=u.joints["index-finger-tip"],c=u.joints["thumb-tip"],d=l.position.distanceTo(c.position),f=.02,p=.005;u.inputState.pinching&&d>f+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=f-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xd)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new At;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class hl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(e),this.density=t}clone(){return new hl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Qc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Et(e),this.near=t,this.far=n}clone(){return new Qc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class bf extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Tf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ha,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Un=new K;class Yr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=sn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=sn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=di(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),s=sn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Rn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Yr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class wf extends vi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ys;const wr=new K,Zs=new K,Js=new K,$s=new qe,Ar=new qe,Af=new jt,To=new K,Rr=new K,wo=new K,Bu=new qe,Xl=new qe,ku=new qe;class qd extends Qt{constructor(e=new wf){if(super(),this.isSprite=!0,this.type="Sprite",Ys===void 0){Ys=new Ht;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Tf(t,5);Ys.setIndex([0,1,2,0,2,3]),Ys.setAttribute("position",new Yr(n,3,0,!1)),Ys.setAttribute("uv",new Yr(n,2,3,!1))}this.geometry=Ys,this.material=e,this.center=new qe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),Af.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-Js.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Ao(To.set(-.5,-.5,0),Js,o,Zs,s,r),Ao(Rr.set(.5,-.5,0),Js,o,Zs,s,r),Ao(wo.set(.5,.5,0),Js,o,Zs,s,r),Bu.set(0,0),Xl.set(1,0),ku.set(1,1);let a=e.ray.intersectTriangle(To,Rr,wo,!1,wr);if(a===null&&(Ao(Rr.set(-.5,.5,0),Js,o,Zs,s,r),Xl.set(0,1),a=e.ray.intersectTriangle(To,wo,Rr,!1,wr),a===null))return;const h=e.ray.origin.distanceTo(wr);h<e.near||h>e.far||t.push({distance:h,point:wr.clone(),uv:Bn.getInterpolation(wr,To,Rr,wo,Bu,Xl,ku,new qe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ao(i,e,t,n,s,r){$s.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ar.x=r*$s.x-s*$s.y,Ar.y=s*$s.x+r*$s.y):Ar.copy($s),i.copy(e),i.x+=Ar.x,i.y+=Ar.y,i.applyMatrix4(Af)}class vr extends An{constructor(e=null,t=1,n=1,s,r,o,a,h,u=Ln,l=Ln,c,d){super(null,o,a,h,u,l,s,r,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _c extends Rn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ks=new jt,Vu=new jt,Ro=[],Gu=new xi,jd=new jt,Cr=new Ye,Pr=new ls;class xn extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _c(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),Gu.copy(e.boundingBox).applyMatrix4(Ks),this.boundingBox.union(Gu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ls),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),Pr.copy(e.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(n),e.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),Vu.multiplyMatrices(n,Ks),Cr.matrixWorld=Vu,Cr.raycast(e,Ro);for(let o=0,a=Ro.length;o<a;o++){const h=Ro[o];h.instanceId=r,h.object=this,t.push(h)}Ro.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _c(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vr(new Float32Array(s*this.count),s,this.count,rl,ii));const r=this.morphTexture.source.data.data;let o=0;for(let u=0;u<n.length;u++)o+=n[u];const a=this.geometry.morphTargetsRelative?1:1-o,h=s*e;r[h]=a,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ql=new K,Yd=new K,Zd=new Ft;class ns{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ql.subVectors(n,t).cross(Yd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ql),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Zd.getNormalMatrix(e),s=this.coplanarPoint(ql).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xs=new ls,Jd=new qe(.5,.5),Co=new K;class fl{constructor(e=new ns,t=new ns,n=new ns,s=new ns,r=new ns,o=new ns){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mi,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],h=r[2],u=r[3],l=r[4],c=r[5],d=r[6],f=r[7],p=r[8],v=r[9],x=r[10],m=r[11],S=r[12],E=r[13],y=r[14],F=r[15];if(s[0].setComponents(u-o,f-l,m-p,F-S).normalize(),s[1].setComponents(u+o,f+l,m+p,F+S).normalize(),s[2].setComponents(u+a,f+c,m+v,F+E).normalize(),s[3].setComponents(u-a,f-c,m-v,F-E).normalize(),n)s[4].setComponents(h,d,x,y).normalize(),s[5].setComponents(u-h,f-d,m-x,F-y).normalize();else if(s[4].setComponents(u-h,f-d,m-x,F-y).normalize(),t===mi)s[5].setComponents(u+h,f+d,m+x,F+y).normalize();else if(t===Xr)s[5].setComponents(h,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);const t=Jd.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Co.x=s.normal.x>0?e.max.x:e.min.x,Co.y=s.normal.y>0?e.max.y:e.min.y,Co.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Is extends vi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Xa=new K,qa=new K,Hu=new jt,Dr=new to,Po=new ls,jl=new K,Wu=new K;class Rf extends Qt{constructor(e=new Ht,t=new Is){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Xa.fromBufferAttribute(t,s-1),qa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Xa.distanceTo(qa);e.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,e.ray.intersectsSphere(Po)===!1)return;Hu.copy(s).invert(),Dr.copy(e.ray).applyMatrix4(Hu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,u=this.isLineSegments?2:1,l=n.index,d=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let v=f,x=p-1;v<x;v+=u){const m=l.getX(v),S=l.getX(v+1),E=Do(this,e,Dr,h,m,S,v);E&&t.push(E)}if(this.isLineLoop){const v=l.getX(p-1),x=l.getX(f),m=Do(this,e,Dr,h,v,x,p-1);m&&t.push(m)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=f,x=p-1;v<x;v+=u){const m=Do(this,e,Dr,h,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){const v=Do(this,e,Dr,h,p-1,f,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Do(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(Xa.fromBufferAttribute(a,s),qa.fromBufferAttribute(a,r),t.distanceSqToSegment(Xa,qa,jl,Wu)>n)return;jl.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(jl);if(!(u<e.near||u>e.far))return{distance:u,point:Wu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Xu=new K,qu=new K;class dr extends Rf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Xu.fromBufferAttribute(t,s),qu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xu.distanceTo(qu);e.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class eu extends vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ju=new jt,Mc=new to,Io=new ls,Lo=new K;class Cf extends Qt{constructor(e=new Ht,t=new eu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;ju.copy(s).invert(),Mc.copy(e.ray).applyMatrix4(ju);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,u=n.index,c=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,v=f;p<v;p++){const x=u.getX(p);Lo.fromBufferAttribute(c,x),Yu(Lo,x,h,s,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,v=f;p<v;p++)Lo.fromBufferAttribute(c,p),Yu(Lo,p,h,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Yu(i,e,t,n,s,r,o){const a=Mc.distanceSqToPoint(i);if(a<t){const h=new K;Mc.closestPointToPoint(i,h),h.applyMatrix4(n);const u=s.ray.origin.distanceTo(h);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Tn extends An{constructor(e,t,n,s,r,o,a,h,u){super(e,t,n,s,r,o,a,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class dl extends An{constructor(e,t,n=rs,s,r,o,a=Ln,h=Ln,u,l=ur,c=1){if(l!==ur&&l!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:c};super(d,s,r,o,a,h,l,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class tu extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class nu extends Ht{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],h=[],u=[],l=t/2,c=Math.PI/2*e,d=t,f=2*c+d,p=n*2+r,v=s+1,x=new K,m=new K;for(let S=0;S<=p;S++){let E=0,y=0,F=0,L=0;if(S<=n){const A=S/n,R=A*Math.PI/2;y=-l-e*Math.cos(R),F=e*Math.sin(R),L=-e*Math.cos(R),E=A*c}else if(S<=n+r){const A=(S-n)/r;y=-l+A*t,F=e,L=0,E=c+A*d}else{const A=(S-n-r)/n,R=A*Math.PI/2;y=l+e*Math.sin(R),F=e*Math.cos(R),L=e*Math.sin(R),E=c+d+A*c}const q=Math.max(0,Math.min(1,E/f));let U=0;S===0?U=.5/s:S===p&&(U=-.5/s);for(let A=0;A<=s;A++){const R=A/s,Z=R*Math.PI*2,te=Math.sin(Z),re=Math.cos(Z);m.x=-F*re,m.y=y,m.z=F*te,a.push(m.x,m.y,m.z),x.set(-F*re,L,F*te),x.normalize(),h.push(x.x,x.y,x.z),u.push(R+U,q)}if(S>0){const A=(S-1)*v;for(let R=0;R<s;R++){const Z=A+R,te=A+R+1,re=S*v+R,fe=S*v+R+1;o.push(Z,te,re),o.push(te,fe,re)}}}this.setIndex(o),this.setAttribute("position",new Ct(a,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class or extends Ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],h=[],u=new K,l=new qe;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let c=0,d=3;c<=t;c++,d+=3){const f=n+c/t*s;u.x=e*Math.cos(f),u.y=e*Math.sin(f),o.push(u.x,u.y,u.z),a.push(0,0,1),l.x=(o[d]/e+1)/2,l.y=(o[d+1]/e+1)/2,h.push(l.x,l.y)}for(let c=1;c<=t;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new Ct(o,3)),this.setAttribute("normal",new Ct(a,3)),this.setAttribute("uv",new Ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new or(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ln extends Ht{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};const u=this;s=Math.floor(s),r=Math.floor(r);const l=[],c=[],d=[],f=[];let p=0;const v=[],x=n/2;let m=0;S(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(f,2));function S(){const y=new K,F=new K;let L=0;const q=(t-e)/n;for(let U=0;U<=r;U++){const A=[],R=U/r,Z=R*(t-e)+e;for(let te=0;te<=s;te++){const re=te/s,fe=re*h+a,le=Math.sin(fe),Me=Math.cos(fe);F.x=Z*le,F.y=-R*n+x,F.z=Z*Me,c.push(F.x,F.y,F.z),y.set(le,q,Me).normalize(),d.push(y.x,y.y,y.z),f.push(re,1-R),A.push(p++)}v.push(A)}for(let U=0;U<s;U++)for(let A=0;A<r;A++){const R=v[A][U],Z=v[A+1][U],te=v[A+1][U+1],re=v[A][U+1];(e>0||A!==0)&&(l.push(R,Z,re),L+=3),(t>0||A!==r-1)&&(l.push(Z,te,re),L+=3)}u.addGroup(m,L,0),m+=L}function E(y){const F=p,L=new qe,q=new K;let U=0;const A=y===!0?e:t,R=y===!0?1:-1;for(let te=1;te<=s;te++)c.push(0,x*R,0),d.push(0,R,0),f.push(.5,.5),p++;const Z=p;for(let te=0;te<=s;te++){const fe=te/s*h+a,le=Math.cos(fe),Me=Math.sin(fe);q.x=A*Me,q.y=x*R,q.z=A*le,c.push(q.x,q.y,q.z),d.push(0,R,0),L.x=le*.5+.5,L.y=Me*.5*R+.5,f.push(L.x,L.y),p++}for(let te=0;te<s;te++){const re=F+te,fe=Z+te;y===!0?l.push(fe,fe+1,re):l.push(fe+1,fe,re),U+=3}u.addGroup(m,U,y===!0?1:2),m+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ln(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class is extends ln{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new is(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class no extends Ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),u(n),l(),this.setAttribute("position",new Ct(r,3)),this.setAttribute("normal",new Ct(r.slice(),3)),this.setAttribute("uv",new Ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const E=new K,y=new K,F=new K;for(let L=0;L<t.length;L+=3)f(t[L+0],E),f(t[L+1],y),f(t[L+2],F),h(E,y,F,S)}function h(S,E,y,F){const L=F+1,q=[];for(let U=0;U<=L;U++){q[U]=[];const A=S.clone().lerp(y,U/L),R=E.clone().lerp(y,U/L),Z=L-U;for(let te=0;te<=Z;te++)te===0&&U===L?q[U][te]=A:q[U][te]=A.clone().lerp(R,te/Z)}for(let U=0;U<L;U++)for(let A=0;A<2*(L-U)-1;A++){const R=Math.floor(A/2);A%2===0?(d(q[U][R+1]),d(q[U+1][R]),d(q[U][R])):(d(q[U][R+1]),d(q[U+1][R+1]),d(q[U+1][R]))}}function u(S){const E=new K;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(S),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function l(){const S=new K;for(let E=0;E<r.length;E+=3){S.x=r[E+0],S.y=r[E+1],S.z=r[E+2];const y=x(S)/2/Math.PI+.5,F=m(S)/Math.PI+.5;o.push(y,1-F)}p(),c()}function c(){for(let S=0;S<o.length;S+=6){const E=o[S+0],y=o[S+2],F=o[S+4],L=Math.max(E,y,F),q=Math.min(E,y,F);L>.9&&q<.1&&(E<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),F<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,E){const y=S*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function p(){const S=new K,E=new K,y=new K,F=new K,L=new qe,q=new qe,U=new qe;for(let A=0,R=0;A<r.length;A+=9,R+=6){S.set(r[A+0],r[A+1],r[A+2]),E.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),L.set(o[R+0],o[R+1]),q.set(o[R+2],o[R+3]),U.set(o[R+4],o[R+5]),F.copy(S).add(E).add(y).divideScalar(3);const Z=x(F);v(L,R+0,S,Z),v(q,R+2,E,Z),v(U,R+4,y,Z)}}function v(S,E,y,F){F<0&&S.x===1&&(o[E]=S.x-1),y.x===0&&y.z===0&&(o[E]=F/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new no(e.vertices,e.indices,e.radius,e.details)}}const Uo=new K,zo=new K,Yl=new K,No=new Bn;class $d extends Ht{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(sr*t),o=e.getIndex(),a=e.getAttribute("position"),h=o?o.count:a.count,u=[0,0,0],l=["a","b","c"],c=new Array(3),d={},f=[];for(let p=0;p<h;p+=3){o?(u[0]=o.getX(p),u[1]=o.getX(p+1),u[2]=o.getX(p+2)):(u[0]=p,u[1]=p+1,u[2]=p+2);const{a:v,b:x,c:m}=No;if(v.fromBufferAttribute(a,u[0]),x.fromBufferAttribute(a,u[1]),m.fromBufferAttribute(a,u[2]),No.getNormal(Yl),c[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,c[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,c[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(c[0]===c[1]||c[1]===c[2]||c[2]===c[0]))for(let S=0;S<3;S++){const E=(S+1)%3,y=c[S],F=c[E],L=No[l[S]],q=No[l[E]],U=`${y}_${F}`,A=`${F}_${y}`;A in d&&d[A]?(Yl.dot(d[A].normal)<=r&&(f.push(L.x,L.y,L.z),f.push(q.x,q.y,q.z)),d[A]=null):U in d||(d[U]={index0:u[S],index1:u[E],normal:Yl.clone()})}}for(const p in d)if(d[p]){const{index0:v,index1:x}=d[p];Uo.fromBufferAttribute(a,v),zo.fromBufferAttribute(a,x),f.push(Uo.x,Uo.y,Uo.z),f.push(zo.x,zo.y,zo.z)}this.setAttribute("position",new Ct(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class _i{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,h=r-1,u;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),u=n[s]-o,u<0)a=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);const l=n[s],d=n[s+1]-l,f=(o-l)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),h=t||(o.isVector2?new qe:new K);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new K,s=[],r=[],o=[],a=new K,h=new jt;for(let f=0;f<=e;f++){const p=f/e;s[f]=this.getTangentAt(p,new K)}r[0]=new K,o[0]=new K;let u=Number.MAX_VALUE;const l=Math.abs(s[0].x),c=Math.abs(s[0].y),d=Math.abs(s[0].z);l<=u&&(u=l,n.set(1,0,0)),c<=u&&(u=c,n.set(0,1,0)),d<=u&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(kt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(h.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(kt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(h.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class pl extends _i{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(e,t=new qe){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let h=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const l=Math.cos(this.aRotation),c=Math.sin(this.aRotation),d=h-this.aX,f=u-this.aY;h=d*l-f*c+this.aX,u=d*c+f*l+this.aY}return n.set(h,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Pf extends pl{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function iu(){let i=0,e=0,t=0,n=0;function s(r,o,a,h){i=r,e=a,t=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,u){s(o,a,u*(a-r),u*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,u,l,c){let d=(o-r)/u-(a-r)/(u+l)+(a-o)/l,f=(a-o)/l-(h-o)/(l+c)+(h-a)/c;d*=l,f*=l,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Fo=new K,Zl=new iu,Jl=new iu,$l=new iu;class ml extends _i{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new K){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let u,l;this.closed||a>0?u=s[(a-1)%r]:(Fo.subVectors(s[0],s[1]).add(s[0]),u=Fo);const c=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(Fo.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Fo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(u.distanceToSquared(c),f),v=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(l),f);v<1e-4&&(v=1),p<1e-4&&(p=v),x<1e-4&&(x=v),Zl.initNonuniformCatmullRom(u.x,c.x,d.x,l.x,p,v,x),Jl.initNonuniformCatmullRom(u.y,c.y,d.y,l.y,p,v,x),$l.initNonuniformCatmullRom(u.z,c.z,d.z,l.z,p,v,x)}else this.curveType==="catmullrom"&&(Zl.initCatmullRom(u.x,c.x,d.x,l.x,this.tension),Jl.initCatmullRom(u.y,c.y,d.y,l.y,this.tension),$l.initCatmullRom(u.z,c.z,d.z,l.z,this.tension));return n.set(Zl.calc(h),Jl.calc(h),$l.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new K().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Zu(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,h=i*a;return(2*t-2*n+r+o)*h+(-3*t+3*n-2*r-o)*a+r*i+t}function Kd(i,e){const t=1-i;return t*t*e}function Qd(i,e){return 2*(1-i)*i*e}function ep(i,e){return i*i*e}function Vr(i,e,t,n){return Kd(i,e)+Qd(i,t)+ep(i,n)}function tp(i,e){const t=1-i;return t*t*t*e}function np(i,e){const t=1-i;return 3*t*t*i*e}function ip(i,e){return 3*(1-i)*i*i*e}function sp(i,e){return i*i*i*e}function Gr(i,e,t,n,s){return tp(i,e)+np(i,t)+ip(i,n)+sp(i,s)}class su extends _i{constructor(e=new qe,t=new qe,n=new qe,s=new qe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new qe){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gr(e,s.x,r.x,o.x,a.x),Gr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Df extends _i{constructor(e=new K,t=new K,n=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new K){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gr(e,s.x,r.x,o.x,a.x),Gr(e,s.y,r.y,o.y,a.y),Gr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ru extends _i{constructor(e=new qe,t=new qe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new qe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new qe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class If extends _i{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new K){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ou extends _i{constructor(e=new qe,t=new qe,n=new qe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new qe){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Vr(e,s.x,r.x,o.x),Vr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class au extends _i{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Vr(e,s.x,r.x,o.x),Vr(e,s.y,r.y,o.y),Vr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lu extends _i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new qe){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,h=s[o===0?o:o-1],u=s[o],l=s[o>s.length-2?s.length-1:o+1],c=s[o>s.length-3?s.length-1:o+2];return n.set(Zu(a,h.x,u.x,l.x,c.x),Zu(a,h.y,u.y,l.y,c.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new qe().fromArray(s))}return this}}var ja=Object.freeze({__proto__:null,ArcCurve:Pf,CatmullRomCurve3:ml,CubicBezierCurve:su,CubicBezierCurve3:Df,EllipseCurve:pl,LineCurve:ru,LineCurve3:If,QuadraticBezierCurve:ou,QuadraticBezierCurve3:au,SplineCurve:lu});class Lf extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ja[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],h=a.getLength(),u=h===0?0:1-o/h;return a.getPointAt(u,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,h=o.getPoints(a);for(let u=0;u<h.length;u++){const l=h[u];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new ja[s.type]().fromJSON(s))}return this}}class Ya extends Lf{constructor(e){super(),this.type="Path",this.currentPoint=new qe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new ru(this.currentPoint.clone(),new qe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new ou(this.currentPoint.clone(),new qe(e,t),new qe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new su(this.currentPoint.clone(),new qe(e,t),new qe(n,s),new qe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new lu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+a,t+h,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,h){const u=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+u,t+l,n,s,r,o,a,h),this}absellipse(e,t,n,s,r,o,a,h){const u=new pl(e,t,n,s,r,o,a,h);if(this.curves.length>0){const c=u.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(u);const l=u.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class bi extends Ya{constructor(e){super(e),this.uuid=wi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Ya().fromJSON(s))}return this}}function rp(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Uf(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,h,u;if(n&&(r=up(i,e,r,t)),i.length>80*t){a=1/0,h=1/0;let l=-1/0,c=-1/0;for(let d=t;d<s;d+=t){const f=i[d],p=i[d+1];f<a&&(a=f),p<h&&(h=p),f>l&&(l=f),p>c&&(c=p)}u=Math.max(l-a,c-h),u=u!==0?32767/u:0}return Zr(r,o,t,a,h,u,0),o}function Uf(i,e,t,n,s){let r;if(s===Sp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ju(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ju(o/n|0,i[o],i[o+1],r);return r&&pr(r,r.next)&&($r(r),r=r.next),r}function Ls(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(pr(t,t.next)||un(t.prev,t,t.next)===0)){if($r(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Zr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&mp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const h=i.prev,u=i.next;if(r?ap(i,n,s,r):op(i)){e.push(h.i,i.i,u.i),$r(i),i=u.next,a=u.next;continue}if(i=u,i===a){o?o===1?(i=lp(Ls(i),e),Zr(i,e,t,n,s,r,2)):o===2&&cp(i,e,t,n,s,r):Zr(Ls(i),e,t,n,s,r,1);break}}}function op(i){const e=i.prev,t=i,n=i.next;if(un(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,h=t.y,u=n.y,l=Math.min(s,r,o),c=Math.min(a,h,u),d=Math.max(s,r,o),f=Math.max(a,h,u);let p=n.next;for(;p!==e;){if(p.x>=l&&p.x<=d&&p.y>=c&&p.y<=f&&Ur(s,a,r,h,o,u,p.x,p.y)&&un(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ap(i,e,t,n){const s=i.prev,r=i,o=i.next;if(un(s,r,o)>=0)return!1;const a=s.x,h=r.x,u=o.x,l=s.y,c=r.y,d=o.y,f=Math.min(a,h,u),p=Math.min(l,c,d),v=Math.max(a,h,u),x=Math.max(l,c,d),m=Sc(f,p,e,t,n),S=Sc(v,x,e,t,n);let E=i.prevZ,y=i.nextZ;for(;E&&E.z>=m&&y&&y.z<=S;){if(E.x>=f&&E.x<=v&&E.y>=p&&E.y<=x&&E!==s&&E!==o&&Ur(a,l,h,c,u,d,E.x,E.y)&&un(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&Ur(a,l,h,c,u,d,y.x,y.y)&&un(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=v&&E.y>=p&&E.y<=x&&E!==s&&E!==o&&Ur(a,l,h,c,u,d,E.x,E.y)&&un(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=S;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&Ur(a,l,h,c,u,d,y.x,y.y)&&un(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function lp(i,e){let t=i;do{const n=t.prev,s=t.next.next;!pr(n,s)&&Nf(n,t,t.next,s)&&Jr(n,s)&&Jr(s,n)&&(e.push(n.i,t.i,s.i),$r(t),$r(t.next),t=i=s),t=t.next}while(t!==i);return Ls(t)}function cp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vp(o,a)){let h=Ff(o,a);o=Ls(o,o.next),h=Ls(h,h.next),Zr(o,e,t,n,s,r,0),Zr(h,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function up(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,h=r<o-1?e[r+1]*n:i.length,u=Uf(i,a,h,n,!1);u===u.next&&(u.steiner=!0),s.push(xp(u))}s.sort(hp);for(let r=0;r<s.length;r++)t=fp(s[r],t);return t}function hp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function fp(i,e){const t=dp(i,e);if(!t)return e;const n=Ff(t,i);return Ls(n,n.next),Ls(t,t.next)}function dp(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(pr(i,t))return t;do{if(pr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const c=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(c<=n&&c>r&&(r=c,o=t.x<t.next.x?t:t.next,c===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,h=o.x,u=o.y;let l=1/0;t=o;do{if(n>=t.x&&t.x>=h&&n!==t.x&&zf(s<u?n:r,s,h,u,s<u?r:n,s,t.x,t.y)){const c=Math.abs(s-t.y)/(n-t.x);Jr(t,i)&&(c<l||c===l&&(t.x>o.x||t.x===o.x&&pp(o,t)))&&(o=t,l=c)}t=t.next}while(t!==a);return o}function pp(i,e){return un(i.prev,i,e.prev)<0&&un(e.next,i,i.next)<0}function mp(i,e,t,n){let s=i;do s.z===0&&(s.z=Sc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gp(s)}function gp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let h=t;for(;a>0||h>0&&o;)a!==0&&(h===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Sc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function xp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function zf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Ur(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&zf(i,e,t,n,s,r,o,a)}function vp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!_p(i,e)&&(Jr(i,e)&&Jr(e,i)&&Mp(i,e)&&(un(i.prev,i,e.prev)||un(i,e.prev,e))||pr(i,e)&&un(i.prev,i,i.next)>0&&un(e.prev,e,e.next)>0)}function un(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function pr(i,e){return i.x===e.x&&i.y===e.y}function Nf(i,e,t,n){const s=Bo(un(i,e,t)),r=Bo(un(i,e,n)),o=Bo(un(t,n,i)),a=Bo(un(t,n,e));return!!(s!==r&&o!==a||s===0&&Oo(i,t,e)||r===0&&Oo(i,n,e)||o===0&&Oo(t,i,n)||a===0&&Oo(t,e,n))}function Oo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Bo(i){return i>0?1:i<0?-1:0}function _p(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Nf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Jr(i,e){return un(i.prev,i,i.next)<0?un(i,e,i.next)>=0&&un(i,i.prev,e)>=0:un(i,e,i.prev)<0||un(i,i.next,e)<0}function Mp(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ff(i,e){const t=yc(i.i,i.x,i.y),n=yc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ju(i,e,t,n){const s=yc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $r(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class yp{static triangulate(e,t,n=2){return rp(e,t,n)}}class Ti{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Ti.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];$u(e),Ku(n,e);let o=e.length;t.forEach($u);for(let h=0;h<t.length;h++)s.push(o),o+=t[h].length,Ku(n,t[h]);const a=yp.triangulate(n,s);for(let h=0;h<a.length;h+=3)r.push(a.slice(h,h+3));return r}}function $u(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ku(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Gi extends Ht{constructor(e=new bi([new qe(.5,.5),new qe(-.5,.5),new qe(-.5,-.5),new qe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,h=e.length;a<h;a++){const u=e[a];o(u)}this.setAttribute("position",new Ct(s,3)),this.setAttribute("uv",new Ct(r,2)),this.computeVertexNormals();function o(a){const h=[],u=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,c=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Ep;let E,y=!1,F,L,q,U;m&&(E=m.getSpacedPoints(l),y=!0,d=!1,F=m.computeFrenetFrames(l,!1),L=new K,q=new K,U=new K),d||(x=0,f=0,p=0,v=0);const A=a.extractPoints(u);let R=A.shape;const Z=A.holes;if(!Ti.isClockWise(R)){R=R.reverse();for(let Fe=0,Ee=Z.length;Fe<Ee;Fe++){const be=Z[Fe];Ti.isClockWise(be)&&(Z[Fe]=be.reverse())}}function re(Fe){const be=10000000000000001e-36;let Pe=Fe[0];for(let Oe=1;Oe<=Fe.length;Oe++){const He=Oe%Fe.length,Qe=Fe[He],gt=Qe.x-Pe.x,St=Qe.y-Pe.y,k=gt*gt+St*St,C=Math.max(Math.abs(Qe.x),Math.abs(Qe.y),Math.abs(Pe.x),Math.abs(Pe.y)),de=be*C*C;if(k<=de){Fe.splice(He,1),Oe--;continue}Pe=Qe}}re(R),Z.forEach(re);const fe=Z.length,le=R;for(let Fe=0;Fe<fe;Fe++){const Ee=Z[Fe];R=R.concat(Ee)}function Me(Fe,Ee,be){return Ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),Fe.clone().addScaledVector(Ee,be)}const ke=R.length;function pe(Fe,Ee,be){let Pe,Oe,He;const Qe=Fe.x-Ee.x,gt=Fe.y-Ee.y,St=be.x-Fe.x,k=be.y-Fe.y,C=Qe*Qe+gt*gt,de=Qe*k-gt*St;if(Math.abs(de)>Number.EPSILON){const G=Math.sqrt(C),me=Math.sqrt(St*St+k*k),ie=Ee.x-gt/G,Ve=Ee.y+Qe/G,b=be.x-k/me,z=be.y+St/me,H=((b-ie)*k-(z-Ve)*St)/(Qe*k-gt*St);Pe=ie+Qe*H-Fe.x,Oe=Ve+gt*H-Fe.y;const P=Pe*Pe+Oe*Oe;if(P<=2)return new qe(Pe,Oe);He=Math.sqrt(P/2)}else{let G=!1;Qe>Number.EPSILON?St>Number.EPSILON&&(G=!0):Qe<-Number.EPSILON?St<-Number.EPSILON&&(G=!0):Math.sign(gt)===Math.sign(k)&&(G=!0),G?(Pe=-gt,Oe=Qe,He=Math.sqrt(C)):(Pe=Qe,Oe=gt,He=Math.sqrt(C/2))}return new qe(Pe/He,Oe/He)}const Ae=[];for(let Fe=0,Ee=le.length,be=Ee-1,Pe=Fe+1;Fe<Ee;Fe++,be++,Pe++)be===Ee&&(be=0),Pe===Ee&&(Pe=0),Ae[Fe]=pe(le[Fe],le[be],le[Pe]);const Ne=[];let Je,Ie=Ae.concat();for(let Fe=0,Ee=fe;Fe<Ee;Fe++){const be=Z[Fe];Je=[];for(let Pe=0,Oe=be.length,He=Oe-1,Qe=Pe+1;Pe<Oe;Pe++,He++,Qe++)He===Oe&&(He=0),Qe===Oe&&(Qe=0),Je[Pe]=pe(be[Pe],be[He],be[Qe]);Ne.push(Je),Ie=Ie.concat(Je)}let We;if(x===0)We=Ti.triangulateShape(le,Z);else{const Fe=[],Ee=[];for(let be=0;be<x;be++){const Pe=be/x,Oe=f*Math.cos(Pe*Math.PI/2),He=p*Math.sin(Pe*Math.PI/2)+v;for(let Qe=0,gt=le.length;Qe<gt;Qe++){const St=Me(le[Qe],Ae[Qe],He);Se(St.x,St.y,-Oe),Pe===0&&Fe.push(St)}for(let Qe=0,gt=fe;Qe<gt;Qe++){const St=Z[Qe];Je=Ne[Qe];const k=[];for(let C=0,de=St.length;C<de;C++){const G=Me(St[C],Je[C],He);Se(G.x,G.y,-Oe),Pe===0&&k.push(G)}Pe===0&&Ee.push(k)}}We=Ti.triangulateShape(Fe,Ee)}const ot=We.length,De=p+v;for(let Fe=0;Fe<ke;Fe++){const Ee=d?Me(R[Fe],Ie[Fe],De):R[Fe];y?(q.copy(F.normals[0]).multiplyScalar(Ee.x),L.copy(F.binormals[0]).multiplyScalar(Ee.y),U.copy(E[0]).add(q).add(L),Se(U.x,U.y,U.z)):Se(Ee.x,Ee.y,0)}for(let Fe=1;Fe<=l;Fe++)for(let Ee=0;Ee<ke;Ee++){const be=d?Me(R[Ee],Ie[Ee],De):R[Ee];y?(q.copy(F.normals[Fe]).multiplyScalar(be.x),L.copy(F.binormals[Fe]).multiplyScalar(be.y),U.copy(E[Fe]).add(q).add(L),Se(U.x,U.y,U.z)):Se(be.x,be.y,c/l*Fe)}for(let Fe=x-1;Fe>=0;Fe--){const Ee=Fe/x,be=f*Math.cos(Ee*Math.PI/2),Pe=p*Math.sin(Ee*Math.PI/2)+v;for(let Oe=0,He=le.length;Oe<He;Oe++){const Qe=Me(le[Oe],Ae[Oe],Pe);Se(Qe.x,Qe.y,c+be)}for(let Oe=0,He=Z.length;Oe<He;Oe++){const Qe=Z[Oe];Je=Ne[Oe];for(let gt=0,St=Qe.length;gt<St;gt++){const k=Me(Qe[gt],Je[gt],Pe);y?Se(k.x,k.y+E[l-1].y,E[l-1].x+be):Se(k.x,k.y,c+be)}}}ce(),ue();function ce(){const Fe=s.length/3;if(d){let Ee=0,be=ke*Ee;for(let Pe=0;Pe<ot;Pe++){const Oe=We[Pe];Ce(Oe[2]+be,Oe[1]+be,Oe[0]+be)}Ee=l+x*2,be=ke*Ee;for(let Pe=0;Pe<ot;Pe++){const Oe=We[Pe];Ce(Oe[0]+be,Oe[1]+be,Oe[2]+be)}}else{for(let Ee=0;Ee<ot;Ee++){const be=We[Ee];Ce(be[2],be[1],be[0])}for(let Ee=0;Ee<ot;Ee++){const be=We[Ee];Ce(be[0]+ke*l,be[1]+ke*l,be[2]+ke*l)}}n.addGroup(Fe,s.length/3-Fe,0)}function ue(){const Fe=s.length/3;let Ee=0;Le(le,Ee),Ee+=le.length;for(let be=0,Pe=Z.length;be<Pe;be++){const Oe=Z[be];Le(Oe,Ee),Ee+=Oe.length}n.addGroup(Fe,s.length/3-Fe,1)}function Le(Fe,Ee){let be=Fe.length;for(;--be>=0;){const Pe=be;let Oe=be-1;Oe<0&&(Oe=Fe.length-1);for(let He=0,Qe=l+x*2;He<Qe;He++){const gt=ke*He,St=ke*(He+1),k=Ee+Pe+gt,C=Ee+Oe+gt,de=Ee+Oe+St,G=Ee+Pe+St;at(k,C,de,G)}}}function Se(Fe,Ee,be){h.push(Fe),h.push(Ee),h.push(be)}function Ce(Fe,Ee,be){Tt(Fe),Tt(Ee),Tt(be);const Pe=s.length/3,Oe=S.generateTopUV(n,s,Pe-3,Pe-2,Pe-1);$(Oe[0]),$(Oe[1]),$(Oe[2])}function at(Fe,Ee,be,Pe){Tt(Fe),Tt(Ee),Tt(Pe),Tt(Ee),Tt(be),Tt(Pe);const Oe=s.length/3,He=S.generateSideWallUV(n,s,Oe-6,Oe-3,Oe-2,Oe-1);$(He[0]),$(He[1]),$(He[3]),$(He[1]),$(He[2]),$(He[3])}function Tt(Fe){s.push(h[Fe*3+0]),s.push(h[Fe*3+1]),s.push(h[Fe*3+2])}function $(Fe){r.push(Fe.x),r.push(Fe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return bp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ja[s.type]().fromJSON(s)),new Gi(n,e.options)}}const Ep={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],h=e[n*3+1],u=e[s*3],l=e[s*3+1];return[new qe(r,o),new qe(a,h),new qe(u,l)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],h=e[t*3+2],u=e[n*3],l=e[n*3+1],c=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],v=e[r*3],x=e[r*3+1],m=e[r*3+2];return Math.abs(a-l)<Math.abs(o-u)?[new qe(o,1-h),new qe(u,1-c),new qe(d,1-p),new qe(v,1-m)]:[new qe(a,1-h),new qe(l,1-c),new qe(f,1-p),new qe(x,1-m)]}};function bp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ar extends no{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ar(e.radius,e.detail)}}class cu extends no{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new cu(e.radius,e.detail)}}class vn extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),h=Math.floor(s),u=a+1,l=h+1,c=e/a,d=t/h,f=[],p=[],v=[],x=[];for(let m=0;m<l;m++){const S=m*d-o;for(let E=0;E<u;E++){const y=E*c-r;p.push(y,-S,0),v.push(0,0,1),x.push(E/a),x.push(1-m/h)}}for(let m=0;m<h;m++)for(let S=0;S<a;S++){const E=S+u*m,y=S+u*(m+1),F=S+1+u*(m+1),L=S+1+u*m;f.push(E,y,L),f.push(y,F,L)}this.setIndex(f),this.setAttribute("position",new Ct(p,3)),this.setAttribute("normal",new Ct(v,3)),this.setAttribute("uv",new Ct(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vn(e.width,e.height,e.widthSegments,e.heightSegments)}}class mr extends Ht{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],h=[],u=[],l=[];let c=e;const d=(t-e)/s,f=new K,p=new qe;for(let v=0;v<=s;v++){for(let x=0;x<=n;x++){const m=r+x/n*o;f.x=c*Math.cos(m),f.y=c*Math.sin(m),h.push(f.x,f.y,f.z),u.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}c+=d}for(let v=0;v<s;v++){const x=v*(n+1);for(let m=0;m<n;m++){const S=m+x,E=S,y=S+n+1,F=S+n+2,L=S+1;a.push(E,y,L),a.push(y,F,L)}}this.setIndex(a),this.setAttribute("position",new Ct(h,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class gl extends Ht{constructor(e=new bi([new qe(0,.5),new qe(-.5,-.5),new qe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,h=0;if(Array.isArray(e)===!1)u(e);else for(let l=0;l<e.length;l++)u(e[l]),this.addGroup(a,h,l),a+=h,h=0;this.setIndex(n),this.setAttribute("position",new Ct(s,3)),this.setAttribute("normal",new Ct(r,3)),this.setAttribute("uv",new Ct(o,2));function u(l){const c=s.length/3,d=l.extractPoints(t);let f=d.shape;const p=d.holes;Ti.isClockWise(f)===!1&&(f=f.reverse());for(let x=0,m=p.length;x<m;x++){const S=p[x];Ti.isClockWise(S)===!0&&(p[x]=S.reverse())}const v=Ti.triangulateShape(f,p);for(let x=0,m=p.length;x<m;x++){const S=p[x];f=f.concat(S)}for(let x=0,m=f.length;x<m;x++){const S=f[x];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let x=0,m=v.length;x<m;x++){const S=v[x],E=S[0]+c,y=S[1]+c,F=S[2]+c;n.push(E,y,F),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Tp(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new gl(n,e.curveSegments)}}function Tp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Jn extends Ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const h=Math.min(o+a,Math.PI);let u=0;const l=[],c=new K,d=new K,f=[],p=[],v=[],x=[];for(let m=0;m<=n;m++){const S=[],E=m/n;let y=0;m===0&&o===0?y=.5/t:m===n&&h===Math.PI&&(y=-.5/t);for(let F=0;F<=t;F++){const L=F/t;c.x=-e*Math.cos(s+L*r)*Math.sin(o+E*a),c.y=e*Math.cos(o+E*a),c.z=e*Math.sin(s+L*r)*Math.sin(o+E*a),p.push(c.x,c.y,c.z),d.copy(c).normalize(),v.push(d.x,d.y,d.z),x.push(L+y,1-E),S.push(u++)}l.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){const E=l[m][S+1],y=l[m][S],F=l[m+1][S],L=l[m+1][S+1];(m!==0||o>0)&&f.push(E,y,L),(m!==n-1||h<Math.PI)&&f.push(y,F,L)}this.setIndex(f),this.setAttribute("position",new Ct(p,3)),this.setAttribute("normal",new Ct(v,3)),this.setAttribute("uv",new Ct(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Kr extends Ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],h=[],u=[],l=new K,c=new K,d=new K;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){const v=p/s*r,x=f/n*Math.PI*2;c.x=(e+t*Math.cos(x))*Math.cos(v),c.y=(e+t*Math.cos(x))*Math.sin(v),c.z=t*Math.sin(x),a.push(c.x,c.y,c.z),l.x=e*Math.cos(v),l.y=e*Math.sin(v),d.subVectors(c,l).normalize(),h.push(d.x,d.y,d.z),u.push(p/s),u.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){const v=(s+1)*f+p-1,x=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,S=(s+1)*f+p;o.push(v,x,S),o.push(x,m,S)}this.setIndex(o),this.setAttribute("position",new Ct(a,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class io extends Ht{constructor(e=new au(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new K,h=new K,u=new qe;let l=new K;const c=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(f,2));function v(){for(let E=0;E<t;E++)x(E);x(r===!1?t:0),S(),m()}function x(E){l=e.getPointAt(E/t,l);const y=o.normals[E],F=o.binormals[E];for(let L=0;L<=s;L++){const q=L/s*Math.PI*2,U=Math.sin(q),A=-Math.cos(q);h.x=A*y.x+U*F.x,h.y=A*y.y+U*F.y,h.z=A*y.z+U*F.z,h.normalize(),d.push(h.x,h.y,h.z),a.x=l.x+n*h.x,a.y=l.y+n*h.y,a.z=l.z+n*h.z,c.push(a.x,a.y,a.z)}}function m(){for(let E=1;E<=t;E++)for(let y=1;y<=s;y++){const F=(s+1)*(E-1)+(y-1),L=(s+1)*E+(y-1),q=(s+1)*E+y,U=(s+1)*(E-1)+y;p.push(F,L,U),p.push(L,q,U)}}function S(){for(let E=0;E<=t;E++)for(let y=0;y<=s;y++)u.x=E/t,u.y=y/s,f.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new io(new ja[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Of extends dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class rn extends vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eo,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Kn extends rn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Bf extends vi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eo,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class kf extends vi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eo,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vf extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Gf extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class xl extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class wp extends xl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Kl=new jt,Qu=new K,eh=new K;class Hf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fl,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Qu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qu),eh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(eh),t.updateMatrixWorld(),Kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const th=new jt,Ir=new K,Ql=new K;class Ap extends Hf{constructor(){super(new $n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qe(4,2),this._viewportCount=6,this._viewports=[new on(2,1,1,1),new on(0,1,1,1),new on(3,1,1,1),new on(1,1,1,1),new on(3,0,1,1),new on(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ir.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ir),Ql.copy(n.position),Ql.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ql),n.updateMatrixWorld(),s.makeTranslation(-Ir.x,-Ir.y,-Ir.z),th.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(th,n.coordinateSystem,n.reversedDepth)}}class vl extends xl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ap}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class _l extends $c{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,h=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=l*this.view.offsetY,h=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Rp extends Hf{constructor(){super(new _l(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cp extends xl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Rp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Wf extends $n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Xf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const nh=new jt;class Pp{constructor(e,t,n=0,s=1/0){this.ray=new to(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ul,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nh),this}intersectObject(e,t=!0,n=[]){return Ec(e,this,n,t),n.sort(ih),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ec(e[s],this,n,t);return n.sort(ih),n}}function ih(i,e){return i.distance-e.distance}function Ec(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Ec(r[o],e,t,!0)}}class Dp{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=kt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(kt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ip extends dr{constructor(e=10,t=10,n=4473924,s=8947848){n=new Et(n),s=new Et(s);const r=t/2,o=e/t,a=e/2,h=[],u=[];for(let d=0,f=0,p=-a;d<=t;d++,p+=o){h.push(-a,0,p,a,0,p),h.push(p,0,-a,p,0,a);const v=d===r?n:s;v.toArray(u,f),f+=3,v.toArray(u,f),f+=3,v.toArray(u,f),f+=3,v.toArray(u,f),f+=3}const l=new Ht;l.setAttribute("position",new Ct(h,3)),l.setAttribute("color",new Ct(u,3));const c=new Is({vertexColors:!0,toneMapped:!1});super(l,c),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const ko=new xi;class Lp extends dr{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Ht;r.setIndex(new Rn(n,1)),r.setAttribute("position",new Rn(s,3)),super(r,new Is({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&ko.setFromObject(this.object),ko.isEmpty())return;const e=ko.min,t=ko.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Up extends as{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function sh(i,e,t,n){const s=zp(n);switch(t){case Hc:return i*e;case rl:return i*e/s.components*s.byteLength;case ol:return i*e/s.components*s.byteLength;case Xc:return i*e*2/s.components*s.byteLength;case al:return i*e*2/s.components*s.byteLength;case Wc:return i*e*3/s.components*s.byteLength;case kn:return i*e*4/s.components*s.byteLength;case ll:return i*e*4/s.components*s.byteLength;case Nr:case Fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Or:case Br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ga:case va:return Math.max(i,16)*Math.max(e,8)/4;case ma:case xa:return Math.max(i,8)*Math.max(e,8)/2;case _a:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ba:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Da:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case La:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ua:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case za:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Na:case Fa:case Oa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ba:case ka:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Va:case Ga:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zp(i){switch(i){case si:case Bc:return{byteLength:1,components:1};case cr:case kc:case ei:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case rs:case nl:case ii:return{byteLength:4,components:1};case Vc:case Gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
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
}`,Bt={alphahash_fragment:Fp,alphahash_pars_fragment:Op,alphamap_fragment:Bp,alphamap_pars_fragment:kp,alphatest_fragment:Vp,alphatest_pars_fragment:Gp,aomap_fragment:Hp,aomap_pars_fragment:Wp,batching_pars_vertex:Xp,batching_vertex:qp,begin_vertex:jp,beginnormal_vertex:Yp,bsdfs:Zp,iridescence_fragment:Jp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:e0,clipping_planes_vertex:t0,color_fragment:n0,color_pars_fragment:i0,color_pars_vertex:s0,color_vertex:r0,common:o0,cube_uv_reflection_fragment:a0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:u0,emissivemap_fragment:h0,emissivemap_pars_fragment:f0,colorspace_fragment:d0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:x0,envmap_pars_vertex:v0,envmap_physical_pars_fragment:C0,envmap_vertex:_0,fog_vertex:M0,fog_pars_vertex:S0,fog_fragment:y0,fog_pars_fragment:E0,gradientmap_pars_fragment:b0,lightmap_pars_fragment:T0,lights_lambert_fragment:w0,lights_lambert_pars_fragment:A0,lights_pars_begin:R0,lights_toon_fragment:P0,lights_toon_pars_fragment:D0,lights_phong_fragment:I0,lights_phong_pars_fragment:L0,lights_physical_fragment:U0,lights_physical_pars_fragment:z0,lights_fragment_begin:N0,lights_fragment_maps:F0,lights_fragment_end:O0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:k0,logdepthbuf_pars_vertex:V0,logdepthbuf_vertex:G0,map_fragment:H0,map_pars_fragment:W0,map_particle_fragment:X0,map_particle_pars_fragment:q0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:Y0,morphinstance_vertex:Z0,morphcolor_vertex:J0,morphnormal_vertex:$0,morphtarget_pars_vertex:K0,morphtarget_vertex:Q0,normal_fragment_begin:em,normal_fragment_maps:tm,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:sm,normalmap_pars_fragment:rm,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:am,clearcoat_pars_fragment:lm,iridescence_pars_fragment:cm,opaque_fragment:um,packing:hm,premultiplied_alpha_fragment:fm,project_vertex:dm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:xm,shadowmap_pars_fragment:vm,shadowmap_pars_vertex:_m,shadowmap_vertex:Mm,shadowmask_pars_fragment:Sm,skinbase_vertex:ym,skinning_pars_vertex:Em,skinning_vertex:bm,skinnormal_vertex:Tm,specularmap_fragment:wm,specularmap_pars_fragment:Am,tonemapping_fragment:Rm,tonemapping_pars_fragment:Cm,transmission_fragment:Pm,transmission_pars_fragment:Dm,uv_pars_fragment:Im,uv_pars_vertex:Lm,uv_vertex:Um,worldpos_vertex:zm,background_vert:Nm,background_frag:Fm,backgroundCube_vert:Om,backgroundCube_frag:Bm,cube_vert:km,cube_frag:Vm,depth_vert:Gm,depth_frag:Hm,distanceRGBA_vert:Wm,distanceRGBA_frag:Xm,equirect_vert:qm,equirect_frag:jm,linedashed_vert:Ym,linedashed_frag:Zm,meshbasic_vert:Jm,meshbasic_frag:$m,meshlambert_vert:Km,meshlambert_frag:Qm,meshmatcap_vert:e1,meshmatcap_frag:t1,meshnormal_vert:n1,meshnormal_frag:i1,meshphong_vert:s1,meshphong_frag:r1,meshphysical_vert:o1,meshphysical_frag:a1,meshtoon_vert:l1,meshtoon_frag:c1,points_vert:u1,points_frag:h1,shadow_vert:f1,shadow_frag:d1,sprite_vert:p1,sprite_frag:m1},mt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},fi={basic:{uniforms:zn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:zn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Et(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:zn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:zn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:zn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Et(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:zn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:zn([mt.points,mt.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:zn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:zn([mt.common,mt.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:zn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:zn([mt.sprite,mt.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:zn([mt.common,mt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:zn([mt.lights,mt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};fi.physical={uniforms:zn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};const Vo={r:0,b:0,g:0},vs=new ri,g1=new jt;function x1(i,e,t,n,s,r,o){const a=new Et(0);let h=r===!0?0:1,u,l,c=null,d=0,f=null;function p(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?t:e).get(y)),y}function v(E){let y=!1;const F=p(E);F===null?m(a,h):F&&F.isColor&&(m(F,1),y=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(E,y){const F=p(y);F&&(F.isCubeTexture||F.mapping===Qr)?(l===void 0&&(l=new Ye(new oi(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:fr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(L,q,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),vs.copy(y.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),l.material.uniforms.envMap.value=F,l.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(g1.makeRotationFromEuler(vs)),l.material.toneMapped=Yt.getTransfer(F.colorSpace)!==tn,(c!==F||d!==F.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,c=F,d=F.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):F&&F.isTexture&&(u===void 0&&(u=new Ye(new vn(2,2),new dn({name:"BackgroundMaterial",uniforms:fr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=F,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=Yt.getTransfer(F.colorSpace)!==tn,F.matrixAutoUpdate===!0&&F.updateMatrix(),u.material.uniforms.uvTransform.value.copy(F.matrix),(c!==F||d!==F.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,c=F,d=F.version,f=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null))}function m(E,y){E.getRGB(Vo,Sf(i)),n.buffers.color.setClear(Vo.r,Vo.g,Vo.b,y,o)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,y=1){a.set(E),h=y,m(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(E){h=E,m(a,h)},render:v,addToRenderList:x,dispose:S}}function v1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(R,Z,te,re,fe){let le=!1;const Me=c(re,te,Z);r!==Me&&(r=Me,u(r.object)),le=f(R,re,te,fe),le&&p(R,re,te,fe),fe!==null&&e.update(fe,i.ELEMENT_ARRAY_BUFFER),(le||o)&&(o=!1,y(R,Z,te,re),fe!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(fe).buffer))}function h(){return i.createVertexArray()}function u(R){return i.bindVertexArray(R)}function l(R){return i.deleteVertexArray(R)}function c(R,Z,te){const re=te.wireframe===!0;let fe=n[R.id];fe===void 0&&(fe={},n[R.id]=fe);let le=fe[Z.id];le===void 0&&(le={},fe[Z.id]=le);let Me=le[re];return Me===void 0&&(Me=d(h()),le[re]=Me),Me}function d(R){const Z=[],te=[],re=[];for(let fe=0;fe<t;fe++)Z[fe]=0,te[fe]=0,re[fe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:te,attributeDivisors:re,object:R,attributes:{},index:null}}function f(R,Z,te,re){const fe=r.attributes,le=Z.attributes;let Me=0;const ke=te.getAttributes();for(const pe in ke)if(ke[pe].location>=0){const Ne=fe[pe];let Je=le[pe];if(Je===void 0&&(pe==="instanceMatrix"&&R.instanceMatrix&&(Je=R.instanceMatrix),pe==="instanceColor"&&R.instanceColor&&(Je=R.instanceColor)),Ne===void 0||Ne.attribute!==Je||Je&&Ne.data!==Je.data)return!0;Me++}return r.attributesNum!==Me||r.index!==re}function p(R,Z,te,re){const fe={},le=Z.attributes;let Me=0;const ke=te.getAttributes();for(const pe in ke)if(ke[pe].location>=0){let Ne=le[pe];Ne===void 0&&(pe==="instanceMatrix"&&R.instanceMatrix&&(Ne=R.instanceMatrix),pe==="instanceColor"&&R.instanceColor&&(Ne=R.instanceColor));const Je={};Je.attribute=Ne,Ne&&Ne.data&&(Je.data=Ne.data),fe[pe]=Je,Me++}r.attributes=fe,r.attributesNum=Me,r.index=re}function v(){const R=r.newAttributes;for(let Z=0,te=R.length;Z<te;Z++)R[Z]=0}function x(R){m(R,0)}function m(R,Z){const te=r.newAttributes,re=r.enabledAttributes,fe=r.attributeDivisors;te[R]=1,re[R]===0&&(i.enableVertexAttribArray(R),re[R]=1),fe[R]!==Z&&(i.vertexAttribDivisor(R,Z),fe[R]=Z)}function S(){const R=r.newAttributes,Z=r.enabledAttributes;for(let te=0,re=Z.length;te<re;te++)Z[te]!==R[te]&&(i.disableVertexAttribArray(te),Z[te]=0)}function E(R,Z,te,re,fe,le,Me){Me===!0?i.vertexAttribIPointer(R,Z,te,fe,le):i.vertexAttribPointer(R,Z,te,re,fe,le)}function y(R,Z,te,re){v();const fe=re.attributes,le=te.getAttributes(),Me=Z.defaultAttributeValues;for(const ke in le){const pe=le[ke];if(pe.location>=0){let Ae=fe[ke];if(Ae===void 0&&(ke==="instanceMatrix"&&R.instanceMatrix&&(Ae=R.instanceMatrix),ke==="instanceColor"&&R.instanceColor&&(Ae=R.instanceColor)),Ae!==void 0){const Ne=Ae.normalized,Je=Ae.itemSize,Ie=e.get(Ae);if(Ie===void 0)continue;const We=Ie.buffer,ot=Ie.type,De=Ie.bytesPerElement,ce=ot===i.INT||ot===i.UNSIGNED_INT||Ae.gpuType===nl;if(Ae.isInterleavedBufferAttribute){const ue=Ae.data,Le=ue.stride,Se=Ae.offset;if(ue.isInstancedInterleavedBuffer){for(let Ce=0;Ce<pe.locationSize;Ce++)m(pe.location+Ce,ue.meshPerAttribute);R.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ce=0;Ce<pe.locationSize;Ce++)x(pe.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,We);for(let Ce=0;Ce<pe.locationSize;Ce++)E(pe.location+Ce,Je/pe.locationSize,ot,Ne,Le*De,(Se+Je/pe.locationSize*Ce)*De,ce)}else{if(Ae.isInstancedBufferAttribute){for(let ue=0;ue<pe.locationSize;ue++)m(pe.location+ue,Ae.meshPerAttribute);R.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let ue=0;ue<pe.locationSize;ue++)x(pe.location+ue);i.bindBuffer(i.ARRAY_BUFFER,We);for(let ue=0;ue<pe.locationSize;ue++)E(pe.location+ue,Je/pe.locationSize,ot,Ne,Je*De,Je/pe.locationSize*ue*De,ce)}}else if(Me!==void 0){const Ne=Me[ke];if(Ne!==void 0)switch(Ne.length){case 2:i.vertexAttrib2fv(pe.location,Ne);break;case 3:i.vertexAttrib3fv(pe.location,Ne);break;case 4:i.vertexAttrib4fv(pe.location,Ne);break;default:i.vertexAttrib1fv(pe.location,Ne)}}}}S()}function F(){U();for(const R in n){const Z=n[R];for(const te in Z){const re=Z[te];for(const fe in re)l(re[fe].object),delete re[fe];delete Z[te]}delete n[R]}}function L(R){if(n[R.id]===void 0)return;const Z=n[R.id];for(const te in Z){const re=Z[te];for(const fe in re)l(re[fe].object),delete re[fe];delete Z[te]}delete n[R.id]}function q(R){for(const Z in n){const te=n[Z];if(te[R.id]===void 0)continue;const re=te[R.id];for(const fe in re)l(re[fe].object),delete re[fe];delete te[R.id]}}function U(){A(),o=!0,r!==s&&(r=s,u(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:A,dispose:F,releaseStatesOfGeometry:L,releaseStatesOfProgram:q,initAttributes:v,enableAttribute:x,disableUnusedAttributes:S}}function _1(i,e,t){let n;function s(u){n=u}function r(u,l){i.drawArrays(n,u,l),t.update(l,n,1)}function o(u,l,c){c!==0&&(i.drawArraysInstanced(n,u,l,c),t.update(l,n,c))}function a(u,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,l,0,c);let f=0;for(let p=0;p<c;p++)f+=l[p];t.update(f,n,1)}function h(u,l,c,d){if(c===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<u.length;p++)o(u[p],l[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,l,0,d,0,c);let p=0;for(let v=0;v<c;v++)p+=l[v]*d[v];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function M1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const q=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(q){return!(q!==kn&&n.convert(q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(q){const U=q===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(q!==si&&n.convert(q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&q!==ii&&!U)}function h(q){if(q==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";q="mediump"}return q==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const l=h(u);l!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);const c=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=p>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:F,maxSamples:L}}function S1(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new ns,a=new Ft,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){const f=c.length!==0||d||n!==0||s;return s=d,n=c.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,d){t=l(c,d,0)},this.setState=function(c,d,f){const p=c.clippingPlanes,v=c.clipIntersection,x=c.clipShadows,m=i.get(c);if(!s||p===null||p.length===0||r&&!x)r?l(null):u();else{const S=r?0:n,E=S*4;let y=m.clippingState||null;h.value=y,y=l(p,d,E,f);for(let F=0;F!==E;++F)y[F]=t[F];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function u(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(c,d,f,p){const v=c!==null?c.length:0;let x=null;if(v!==0){if(x=h.value,p!==!0||x===null){const m=f+v*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<m)&&(x=new Float32Array(m));for(let E=0,y=f;E!==v;++E,y+=4)o.copy(c[E]).applyMatrix4(S,a),o.normal.toArray(x,y),x[y+3]=o.constant}h.value=x,h.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function y1(i){let e=new WeakMap;function t(o,a){return a===Hr?o.mapping=Rs:a===da&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Hr||a===da)if(e.has(o)){const h=e.get(o).texture;return t(h,o.mapping)}else{const h=o.image;if(h&&h.height>0){const u=new Ef(h.height);return u.fromEquirectangularTexture(i,o),e.set(o,u),o.addEventListener("dispose",s),t(u.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const h=e.get(a);h!==void 0&&(e.delete(a),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const nr=4,rh=[.125,.215,.35,.446,.526,.582],Es=20,ec=new _l,oh=new Et;let tc=null,nc=0,ic=0,sc=!1;const ys=(1+Math.sqrt(5))/2,Qs=1/ys,ah=[new K(-ys,Qs,0),new K(ys,Qs,0),new K(-Qs,0,ys),new K(Qs,0,ys),new K(0,ys,-Qs),new K(0,ys,Qs),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],E1=new K;class Za{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=E1}=r;tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,a),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tc,nc,ic),this._renderer.xr.enabled=sc,e.scissorTest=!1,Go(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rs||e.mapping===Cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:ei,format:kn,colorSpace:os,depthBuffer:!1},s=lh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lh(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b1(r)),this._blurMaterial=T1(r,e,t)}return s}_compileMaterial(e){const t=new Ye(this._lodPlanes[0],e);this._renderer.compile(t,ec)}_sceneToCubeUV(e,t,n,s,r){const h=new $n(90,1,t,n),u=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,f=c.toneMapping;c.getClearColor(oh),c.toneMapping=Hi,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(s),c.clearDepth(),c.setRenderTarget(null));const v=new bn({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),x=new Ye(new oi,v);let m=!1;const S=e.background;S?S.isColor&&(v.color.copy(S),e.background=null,m=!0):(v.color.copy(oh),m=!0);for(let E=0;E<6;E++){const y=E%3;y===0?(h.up.set(0,u[E],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+l[E],r.y,r.z)):y===1?(h.up.set(0,0,u[E]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+l[E],r.z)):(h.up.set(0,u[E],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+l[E]));const F=this._cubeSize;Go(s,y*F,E>2?F:0,F,F),c.setRenderTarget(s),m&&c.render(x,h),c.render(e,h)}x.geometry.dispose(),x.material.dispose(),c.toneMapping=f,c.autoClear=d,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Rs||e.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ch());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const h=this._cubeSize;Go(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(o,ec)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ah[(s-r-1)%ah.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const h=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,c=new Ye(this._lodPlanes[s],u),d=u.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Es-1),v=r/p,x=isFinite(r)?1+Math.floor(l*v):Es;x>Es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Es}`);const m=[];let S=0;for(let q=0;q<Es;++q){const U=q/v,A=Math.exp(-U*U/2);m.push(A),q===0?S+=A:q<x&&(S+=2*A)}for(let q=0;q<m.length;q++)m[q]=m[q]/S;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:E}=this;d.dTheta.value=p,d.mipInt.value=E-n;const y=this._sizeLods[s],F=3*y*(s>E-nr?s-E+nr:0),L=4*(this._cubeSize-y);Go(t,F,L,3*y,2*y),h.setRenderTarget(t),h.render(c,ec)}}function b1(i){const e=[],t=[],n=[];let s=i;const r=i-nr+1+rh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let h=1/a;o>i-nr?h=rh[o-i+nr-1]:o===0&&(h=0),n.push(h);const u=1/(a-2),l=-u,c=1+u,d=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,p=6,v=3,x=2,m=1,S=new Float32Array(v*p*f),E=new Float32Array(x*p*f),y=new Float32Array(m*p*f);for(let L=0;L<f;L++){const q=L%3*2/3-1,U=L>2?0:-1,A=[q,U,0,q+2/3,U,0,q+2/3,U+1,0,q,U,0,q+2/3,U+1,0,q,U+1,0];S.set(A,v*p*L),E.set(d,x*p*L);const R=[L,L,L,L,L,L];y.set(R,m*p*L)}const F=new Ht;F.setAttribute("position",new Rn(S,v)),F.setAttribute("uv",new Rn(E,x)),F.setAttribute("faceIndex",new Rn(y,m)),e.push(F),s>nr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function lh(i,e,t){const n=new Nn(i,e,t);return n.texture.mapping=Qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Go(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function T1(i,e,t){const n=new Float32Array(Es),s=new K(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uu(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function ch(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uu(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function uh(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function uu(){return`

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
	`}function w1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const h=a.mapping,u=h===Hr||h===da,l=h===Rs||h===Cs;if(u||l){let c=e.get(a);const d=c!==void 0?c.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Za(i)),c=u?t.fromEquirectangular(a,c):t.fromCubemap(a,c),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),c.texture;if(c!==void 0)return c.texture;{const f=a.image;return u&&f&&f.height>0||l&&f&&s(f)?(t===null&&(t=new Za(i)),c=u?t.fromEquirectangular(a):t.fromCubemap(a),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),a.addEventListener("dispose",r),c.texture):null}}}return a}function s(a){let h=0;const u=6;for(let l=0;l<u;l++)a[l]!==void 0&&h++;return h===u}function r(a){const h=a.target;h.removeEventListener("dispose",r);const u=e.get(h);u!==void 0&&(e.delete(h),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function A1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&jr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function R1(i,e,t,n){const s={},r=new WeakMap;function o(c){const d=c.target;d.index!==null&&e.remove(d.index);for(const p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(c,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function h(c){const d=c.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function u(c){const d=[],f=c.index,p=c.attributes.position;let v=0;if(f!==null){const S=f.array;v=f.version;for(let E=0,y=S.length;E<y;E+=3){const F=S[E+0],L=S[E+1],q=S[E+2];d.push(F,L,L,q,q,F)}}else if(p!==void 0){const S=p.array;v=p.version;for(let E=0,y=S.length/3-1;E<y;E+=3){const F=E+0,L=E+1,q=E+2;d.push(F,L,L,q,q,F)}}else return;const x=new(mf(d)?Jc:Zc)(d,1);x.version=v;const m=r.get(c);m&&e.remove(m),r.set(c,x)}function l(c){const d=r.get(c);if(d){const f=c.index;f!==null&&d.version<f.version&&u(c)}else u(c);return r.get(c)}return{get:a,update:h,getWireframeAttribute:l}}function C1(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function h(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function u(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*o,p),t.update(f,n,p))}function l(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let x=0;for(let m=0;m<p;m++)x+=f[m];t.update(x,n,1)}function c(d,f,p,v){if(p===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<d.length;m++)u(d[m]/o,f[m],v[m]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,p);let m=0;for(let S=0;S<p;S++)m+=f[S]*v[S];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=u,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function P1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function D1(i,e,t){const n=new WeakMap,s=new on;function r(o,a,h){const u=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=l!==void 0?l.length:0;let d=n.get(a);if(d===void 0||d.count!==c){let A=function(){q.dispose(),n.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let E=0;f===!0&&(E=1),p===!0&&(E=2),v===!0&&(E=3);let y=a.attributes.position.count*E,F=1;y>e.maxTextureSize&&(F=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const L=new Float32Array(y*F*4*c),q=new Yc(L,y,F,c);q.type=ii,q.needsUpdate=!0;const U=E*4;for(let R=0;R<c;R++){const Z=x[R],te=m[R],re=S[R],fe=y*F*4*R;for(let le=0;le<Z.count;le++){const Me=le*U;f===!0&&(s.fromBufferAttribute(Z,le),L[fe+Me+0]=s.x,L[fe+Me+1]=s.y,L[fe+Me+2]=s.z,L[fe+Me+3]=0),p===!0&&(s.fromBufferAttribute(te,le),L[fe+Me+4]=s.x,L[fe+Me+5]=s.y,L[fe+Me+6]=s.z,L[fe+Me+7]=0),v===!0&&(s.fromBufferAttribute(re,le),L[fe+Me+8]=s.x,L[fe+Me+9]=s.y,L[fe+Me+10]=s.z,L[fe+Me+11]=re.itemSize===4?s.w:1)}}d={count:c,texture:q,size:new qe(y,F)},n.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<u.length;v++)f+=u[v];const p=a.morphTargetsRelative?1:1-f;h.getUniforms().setValue(i,"morphTargetBaseInfluence",p),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function I1(i,e,t,n){let s=new WeakMap;function r(h){const u=n.render.frame,l=h.geometry,c=e.get(h,l);if(s.get(c)!==u&&(e.update(c),s.set(c,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==u&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,u))),h.isSkinnedMesh){const d=h.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return c}function o(){s=new WeakMap}function a(h){const u=h.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}const jf=new An,hh=new dl(1,1),Yf=new Yc,Zf=new _f,Jf=new Kc,fh=[],dh=[],ph=new Float32Array(16),mh=new Float32Array(9),gh=new Float32Array(4);function _r(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=fh[s];if(r===void 0&&(r=new Float32Array(s),fh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ml(i,e){let t=dh[e];t===void 0&&(t=new Int32Array(e),dh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function L1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function U1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2fv(this.addr,e),Sn(t,e)}}function z1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;i.uniform3fv(this.addr,e),Sn(t,e)}}function N1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4fv(this.addr,e),Sn(t,e)}}function F1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;gh.set(n),i.uniformMatrix2fv(this.addr,!1,gh),Sn(t,n)}}function O1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;mh.set(n),i.uniformMatrix3fv(this.addr,!1,mh),Sn(t,n)}}function B1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;ph.set(n),i.uniformMatrix4fv(this.addr,!1,ph),Sn(t,n)}}function k1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function V1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2iv(this.addr,e),Sn(t,e)}}function G1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3iv(this.addr,e),Sn(t,e)}}function H1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4iv(this.addr,e),Sn(t,e)}}function W1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function X1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2uiv(this.addr,e),Sn(t,e)}}function q1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3uiv(this.addr,e),Sn(t,e)}}function j1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4uiv(this.addr,e),Sn(t,e)}}function Y1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hh.compareFunction=qc,r=hh):r=jf,t.setTexture2D(e||r,s)}function Z1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zf,s)}function J1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Jf,s)}function $1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Yf,s)}function K1(i){switch(i){case 5126:return L1;case 35664:return U1;case 35665:return z1;case 35666:return N1;case 35674:return F1;case 35675:return O1;case 35676:return B1;case 5124:case 35670:return k1;case 35667:case 35671:return V1;case 35668:case 35672:return G1;case 35669:case 35673:return H1;case 5125:return W1;case 36294:return X1;case 36295:return q1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return $1}}function Q1(i,e){i.uniform1fv(this.addr,e)}function eg(i,e){const t=_r(e,this.size,2);i.uniform2fv(this.addr,t)}function tg(i,e){const t=_r(e,this.size,3);i.uniform3fv(this.addr,t)}function ng(i,e){const t=_r(e,this.size,4);i.uniform4fv(this.addr,t)}function ig(i,e){const t=_r(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sg(i,e){const t=_r(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rg(i,e){const t=_r(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function og(i,e){i.uniform1iv(this.addr,e)}function ag(i,e){i.uniform2iv(this.addr,e)}function lg(i,e){i.uniform3iv(this.addr,e)}function cg(i,e){i.uniform4iv(this.addr,e)}function ug(i,e){i.uniform1uiv(this.addr,e)}function hg(i,e){i.uniform2uiv(this.addr,e)}function fg(i,e){i.uniform3uiv(this.addr,e)}function dg(i,e){i.uniform4uiv(this.addr,e)}function pg(i,e,t){const n=this.cache,s=e.length,r=Ml(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||jf,r[o])}function mg(i,e,t){const n=this.cache,s=e.length,r=Ml(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Zf,r[o])}function gg(i,e,t){const n=this.cache,s=e.length,r=Ml(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Jf,r[o])}function xg(i,e,t){const n=this.cache,s=e.length,r=Ml(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Yf,r[o])}function vg(i){switch(i){case 5126:return Q1;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return og;case 35667:case 35671:return ag;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return ug;case 36294:return hg;case 36295:return fg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return xg}}class _g{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=K1(t.type)}}class Mg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vg(t.type)}}class Sg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const rc=/(\w+)(\])?(\[|\.)?/g;function xh(i,e){i.seq.push(e),i.map[e.id]=e}function yg(i,e,t){const n=i.name,s=n.length;for(rc.lastIndex=0;;){const r=rc.exec(n),o=rc.lastIndex;let a=r[1];const h=r[2]==="]",u=r[3];if(h&&(a=a|0),u===void 0||u==="["&&o+2===s){xh(t,u===void 0?new _g(a,i,e):new Mg(a,i,e));break}else{let c=t.map[a];c===void 0&&(c=new Sg(a),xh(t,c)),t=c}}}class Qo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);yg(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function vh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Eg=37297;let bg=0;function Tg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const _h=new Ft;function wg(i){Yt._getMatrix(_h,Yt.workingColorSpace,i);const e=`mat3( ${_h.elements.map(t=>t.toFixed(4))} )`;switch(Yt.getTransfer(i)){case Wr:return[e,"LinearTransferOETF"];case tn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Tg(i.getShaderSource(e),a)}else return r}function Ag(i,e){const t=wg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rg(i,e){let t;switch(e){case Ic:t="Linear";break;case Lc:t="Reinhard";break;case Uc:t="Cineon";break;case tl:t="ACESFilmic";break;case Nc:t="AgX";break;case Fc:t="Neutral";break;case zc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ho=new K;function Cg(){Yt.getLuminanceCoefficients(Ho);const i=Ho.x.toFixed(4),e=Ho.y.toFixed(4),t=Ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function Dg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ig(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function zr(i){return i!==""}function Sh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(i){return i.replace(Lg,zg)}const Ug=new Map;function zg(i,e){let t=Bt[e];if(t===void 0){const n=Ug.get(e);if(n!==void 0)t=Bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return bc(t)}const Ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eh(i){return i.replace(Ng,Fg)}function Fg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Og(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yi&&(e="SHADOWMAP_TYPE_VSM"),e}function Bg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rs:case Cs:e="ENVMAP_TYPE_CUBE";break;case Qr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Cs:e="ENVMAP_MODE_REFRACTION";break}return e}function Vg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case el:e="ENVMAP_BLENDING_MULTIPLY";break;case ef:e="ENVMAP_BLENDING_MIX";break;case tf:e="ENVMAP_BLENDING_ADD";break}return e}function Gg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Hg(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const h=Og(t),u=Bg(t),l=kg(t),c=Vg(t),d=Gg(t),f=Pg(t),p=Dg(r),v=s.createProgram();let x,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(zr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(zr).join(`
`),m.length>0&&(m+=`
`)):(x=[bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),m=[bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?Bt.tonemapping_pars_fragment:"",t.toneMapping!==Hi?Rg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,Ag("linearToOutputTexel",t.outputColorSpace),Cg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zr).join(`
`)),o=bc(o),o=Sh(o,t),o=yh(o,t),a=bc(a),a=Sh(a,t),a=yh(a,t),o=Eh(o),a=Eh(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const E=S+x+o,y=S+m+a,F=vh(s,s.VERTEX_SHADER,E),L=vh(s,s.FRAGMENT_SHADER,y);s.attachShader(v,F),s.attachShader(v,L),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function q(Z){if(i.debug.checkShaderErrors){const te=s.getProgramInfoLog(v)||"",re=s.getShaderInfoLog(F)||"",fe=s.getShaderInfoLog(L)||"",le=te.trim(),Me=re.trim(),ke=fe.trim();let pe=!0,Ae=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(pe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,F,L);else{const Ne=Mh(s,F,"vertex"),Je=Mh(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+Z.name+`
Material Type: `+Z.type+`

Program Info Log: `+le+`
`+Ne+`
`+Je)}else le!==""?console.warn("THREE.WebGLProgram: Program Info Log:",le):(Me===""||ke==="")&&(Ae=!1);Ae&&(Z.diagnostics={runnable:pe,programLog:le,vertexShader:{log:Me,prefix:x},fragmentShader:{log:ke,prefix:m}})}s.deleteShader(F),s.deleteShader(L),U=new Qo(s,v),A=Ig(s,v)}let U;this.getUniforms=function(){return U===void 0&&q(this),U};let A;this.getAttributes=function(){return A===void 0&&q(this),A};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(v,Eg)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=F,this.fragmentShader=L,this}let Wg=0;class Xg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new qg(e),t.set(e,n)),n}}class qg{constructor(e){this.id=Wg++,this.code=e,this.usedTimes=0}}function jg(i,e,t,n,s,r,o){const a=new ul,h=new Xg,u=new Set,l=[],c=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(A){return u.add(A),A===0?"uv":`uv${A}`}function x(A,R,Z,te,re){const fe=te.fog,le=re.geometry,Me=A.isMeshStandardMaterial?te.environment:null,ke=(A.isMeshStandardMaterial?t:e).get(A.envMap||Me),pe=ke&&ke.mapping===Qr?ke.image.height:null,Ae=p[A.type];A.precision!==null&&(f=s.getMaxPrecision(A.precision),f!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",f,"instead."));const Ne=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Je=Ne!==void 0?Ne.length:0;let Ie=0;le.morphAttributes.position!==void 0&&(Ie=1),le.morphAttributes.normal!==void 0&&(Ie=2),le.morphAttributes.color!==void 0&&(Ie=3);let We,ot,De,ce;if(Ae){const we=fi[Ae];We=we.vertexShader,ot=we.fragmentShader}else We=A.vertexShader,ot=A.fragmentShader,h.update(A),De=h.getVertexShaderID(A),ce=h.getFragmentShaderID(A);const ue=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),Se=re.isInstancedMesh===!0,Ce=re.isBatchedMesh===!0,at=!!A.map,Tt=!!A.matcap,$=!!ke,Fe=!!A.aoMap,Ee=!!A.lightMap,be=!!A.bumpMap,Pe=!!A.normalMap,Oe=!!A.displacementMap,He=!!A.emissiveMap,Qe=!!A.metalnessMap,gt=!!A.roughnessMap,St=A.anisotropy>0,k=A.clearcoat>0,C=A.dispersion>0,de=A.iridescence>0,G=A.sheen>0,me=A.transmission>0,ie=St&&!!A.anisotropyMap,Ve=k&&!!A.clearcoatMap,b=k&&!!A.clearcoatNormalMap,z=k&&!!A.clearcoatRoughnessMap,H=de&&!!A.iridescenceMap,P=de&&!!A.iridescenceThicknessMap,B=G&&!!A.sheenColorMap,se=G&&!!A.sheenRoughnessMap,Q=!!A.specularMap,ae=!!A.specularColorMap,g=!!A.specularIntensityMap,_=me&&!!A.transmissionMap,T=me&&!!A.thicknessMap,D=!!A.gradientMap,V=!!A.alphaMap,N=A.alphaTest>0,X=!!A.alphaHash,W=!!A.extensions;let ne=Hi;A.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(ne=i.toneMapping);const xe={shaderID:Ae,shaderType:A.type,shaderName:A.name,vertexShader:We,fragmentShader:ot,defines:A.defines,customVertexShaderID:De,customFragmentShaderID:ce,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:f,batching:Ce,batchingColor:Ce&&re._colorsTexture!==null,instancing:Se,instancingColor:Se&&re.instanceColor!==null,instancingMorph:Se&&re.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:os,alphaToCoverage:!!A.alphaToCoverage,map:at,matcap:Tt,envMap:$,envMapMode:$&&ke.mapping,envMapCubeUVHeight:pe,aoMap:Fe,lightMap:Ee,bumpMap:be,normalMap:Pe,displacementMap:d&&Oe,emissiveMap:He,normalMapObjectSpace:Pe&&A.normalMapType===of,normalMapTangentSpace:Pe&&A.normalMapType===eo,metalnessMap:Qe,roughnessMap:gt,anisotropy:St,anisotropyMap:ie,clearcoat:k,clearcoatMap:Ve,clearcoatNormalMap:b,clearcoatRoughnessMap:z,dispersion:C,iridescence:de,iridescenceMap:H,iridescenceThicknessMap:P,sheen:G,sheenColorMap:B,sheenRoughnessMap:se,specularMap:Q,specularColorMap:ae,specularIntensityMap:g,transmission:me,transmissionMap:_,thicknessMap:T,gradientMap:D,opaque:A.transparent===!1&&A.blending===Ts&&A.alphaToCoverage===!1,alphaMap:V,alphaTest:N,alphaHash:X,combine:A.combine,mapUv:at&&v(A.map.channel),aoMapUv:Fe&&v(A.aoMap.channel),lightMapUv:Ee&&v(A.lightMap.channel),bumpMapUv:be&&v(A.bumpMap.channel),normalMapUv:Pe&&v(A.normalMap.channel),displacementMapUv:Oe&&v(A.displacementMap.channel),emissiveMapUv:He&&v(A.emissiveMap.channel),metalnessMapUv:Qe&&v(A.metalnessMap.channel),roughnessMapUv:gt&&v(A.roughnessMap.channel),anisotropyMapUv:ie&&v(A.anisotropyMap.channel),clearcoatMapUv:Ve&&v(A.clearcoatMap.channel),clearcoatNormalMapUv:b&&v(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&v(A.clearcoatRoughnessMap.channel),iridescenceMapUv:H&&v(A.iridescenceMap.channel),iridescenceThicknessMapUv:P&&v(A.iridescenceThicknessMap.channel),sheenColorMapUv:B&&v(A.sheenColorMap.channel),sheenRoughnessMapUv:se&&v(A.sheenRoughnessMap.channel),specularMapUv:Q&&v(A.specularMap.channel),specularColorMapUv:ae&&v(A.specularColorMap.channel),specularIntensityMapUv:g&&v(A.specularIntensityMap.channel),transmissionMapUv:_&&v(A.transmissionMap.channel),thicknessMapUv:T&&v(A.thicknessMap.channel),alphaMapUv:V&&v(A.alphaMap.channel),vertexTangents:!!le.attributes.tangent&&(Pe||St),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,pointsUvs:re.isPoints===!0&&!!le.attributes.uv&&(at||V),fog:!!fe,useFog:A.fog===!0,fogExp2:!!fe&&fe.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:Le,skinning:re.isSkinnedMesh===!0,morphTargets:le.morphAttributes.position!==void 0,morphNormals:le.morphAttributes.normal!==void 0,morphColors:le.morphAttributes.color!==void 0,morphTargetsCount:Je,morphTextureStride:Ie,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&Z.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:at&&A.map.isVideoTexture===!0&&Yt.getTransfer(A.map.colorSpace)===tn,decodeVideoTextureEmissive:He&&A.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(A.emissiveMap.colorSpace)===tn,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Kt,flipSided:A.side===wn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:W&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(W&&A.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return xe.vertexUv1s=u.has(1),xe.vertexUv2s=u.has(2),xe.vertexUv3s=u.has(3),u.clear(),xe}function m(A){const R=[];if(A.shaderID?R.push(A.shaderID):(R.push(A.customVertexShaderID),R.push(A.customFragmentShaderID)),A.defines!==void 0)for(const Z in A.defines)R.push(Z),R.push(A.defines[Z]);return A.isRawShaderMaterial===!1&&(S(R,A),E(R,A),R.push(i.outputColorSpace)),R.push(A.customProgramCacheKey),R.join()}function S(A,R){A.push(R.precision),A.push(R.outputColorSpace),A.push(R.envMapMode),A.push(R.envMapCubeUVHeight),A.push(R.mapUv),A.push(R.alphaMapUv),A.push(R.lightMapUv),A.push(R.aoMapUv),A.push(R.bumpMapUv),A.push(R.normalMapUv),A.push(R.displacementMapUv),A.push(R.emissiveMapUv),A.push(R.metalnessMapUv),A.push(R.roughnessMapUv),A.push(R.anisotropyMapUv),A.push(R.clearcoatMapUv),A.push(R.clearcoatNormalMapUv),A.push(R.clearcoatRoughnessMapUv),A.push(R.iridescenceMapUv),A.push(R.iridescenceThicknessMapUv),A.push(R.sheenColorMapUv),A.push(R.sheenRoughnessMapUv),A.push(R.specularMapUv),A.push(R.specularColorMapUv),A.push(R.specularIntensityMapUv),A.push(R.transmissionMapUv),A.push(R.thicknessMapUv),A.push(R.combine),A.push(R.fogExp2),A.push(R.sizeAttenuation),A.push(R.morphTargetsCount),A.push(R.morphAttributeCount),A.push(R.numDirLights),A.push(R.numPointLights),A.push(R.numSpotLights),A.push(R.numSpotLightMaps),A.push(R.numHemiLights),A.push(R.numRectAreaLights),A.push(R.numDirLightShadows),A.push(R.numPointLightShadows),A.push(R.numSpotLightShadows),A.push(R.numSpotLightShadowsWithMaps),A.push(R.numLightProbes),A.push(R.shadowMapType),A.push(R.toneMapping),A.push(R.numClippingPlanes),A.push(R.numClipIntersection),A.push(R.depthPacking)}function E(A,R){a.disableAll(),R.supportsVertexTextures&&a.enable(0),R.instancing&&a.enable(1),R.instancingColor&&a.enable(2),R.instancingMorph&&a.enable(3),R.matcap&&a.enable(4),R.envMap&&a.enable(5),R.normalMapObjectSpace&&a.enable(6),R.normalMapTangentSpace&&a.enable(7),R.clearcoat&&a.enable(8),R.iridescence&&a.enable(9),R.alphaTest&&a.enable(10),R.vertexColors&&a.enable(11),R.vertexAlphas&&a.enable(12),R.vertexUv1s&&a.enable(13),R.vertexUv2s&&a.enable(14),R.vertexUv3s&&a.enable(15),R.vertexTangents&&a.enable(16),R.anisotropy&&a.enable(17),R.alphaHash&&a.enable(18),R.batching&&a.enable(19),R.dispersion&&a.enable(20),R.batchingColor&&a.enable(21),R.gradientMap&&a.enable(22),A.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),A.push(a.mask)}function y(A){const R=p[A.type];let Z;if(R){const te=fi[R];Z=pi.clone(te.uniforms)}else Z=A.uniforms;return Z}function F(A,R){let Z;for(let te=0,re=l.length;te<re;te++){const fe=l[te];if(fe.cacheKey===R){Z=fe,++Z.usedTimes;break}}return Z===void 0&&(Z=new Hg(i,R,A,r),l.push(Z)),Z}function L(A){if(--A.usedTimes===0){const R=l.indexOf(A);l[R]=l[l.length-1],l.pop(),A.destroy()}}function q(A){h.remove(A)}function U(){h.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:y,acquireProgram:F,releaseProgram:L,releaseShaderCache:q,programs:l,dispose:U}}function Yg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Zg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Th(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(c,d,f,p,v,x){let m=i[e];return m===void 0?(m={id:c.id,object:c,geometry:d,material:f,groupOrder:p,renderOrder:c.renderOrder,z:v,group:x},i[e]=m):(m.id=c.id,m.object=c,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=c.renderOrder,m.z=v,m.group=x),e++,m}function a(c,d,f,p,v,x){const m=o(c,d,f,p,v,x);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function h(c,d,f,p,v,x){const m=o(c,d,f,p,v,x);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function u(c,d){t.length>1&&t.sort(c||Zg),n.length>1&&n.sort(d||Th),s.length>1&&s.sort(d||Th)}function l(){for(let c=e,d=i.length;c<d;c++){const f=i[c];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:l,sort:u}}function Jg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new wh,i.set(n,[o])):s>=r.length?(o=new wh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function $g(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new K,color:new Et};break;case"SpotLight":t={position:new K,direction:new K,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new Et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":t={color:new Et,position:new K,halfWidth:new K,halfHeight:new K};break}return i[e.id]=t,t}}}function Kg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Qg=0;function e2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function t2(i){const e=new $g,t=Kg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new K);const s=new K,r=new jt,o=new jt;function a(u){let l=0,c=0,d=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let f=0,p=0,v=0,x=0,m=0,S=0,E=0,y=0,F=0,L=0,q=0;u.sort(e2);for(let A=0,R=u.length;A<R;A++){const Z=u[A],te=Z.color,re=Z.intensity,fe=Z.distance,le=Z.shadow&&Z.shadow.map?Z.shadow.map.texture:null;if(Z.isAmbientLight)l+=te.r*re,c+=te.g*re,d+=te.b*re;else if(Z.isLightProbe){for(let Me=0;Me<9;Me++)n.probe[Me].addScaledVector(Z.sh.coefficients[Me],re);q++}else if(Z.isDirectionalLight){const Me=e.get(Z);if(Me.color.copy(Z.color).multiplyScalar(Z.intensity),Z.castShadow){const ke=Z.shadow,pe=t.get(Z);pe.shadowIntensity=ke.intensity,pe.shadowBias=ke.bias,pe.shadowNormalBias=ke.normalBias,pe.shadowRadius=ke.radius,pe.shadowMapSize=ke.mapSize,n.directionalShadow[f]=pe,n.directionalShadowMap[f]=le,n.directionalShadowMatrix[f]=Z.shadow.matrix,S++}n.directional[f]=Me,f++}else if(Z.isSpotLight){const Me=e.get(Z);Me.position.setFromMatrixPosition(Z.matrixWorld),Me.color.copy(te).multiplyScalar(re),Me.distance=fe,Me.coneCos=Math.cos(Z.angle),Me.penumbraCos=Math.cos(Z.angle*(1-Z.penumbra)),Me.decay=Z.decay,n.spot[v]=Me;const ke=Z.shadow;if(Z.map&&(n.spotLightMap[F]=Z.map,F++,ke.updateMatrices(Z),Z.castShadow&&L++),n.spotLightMatrix[v]=ke.matrix,Z.castShadow){const pe=t.get(Z);pe.shadowIntensity=ke.intensity,pe.shadowBias=ke.bias,pe.shadowNormalBias=ke.normalBias,pe.shadowRadius=ke.radius,pe.shadowMapSize=ke.mapSize,n.spotShadow[v]=pe,n.spotShadowMap[v]=le,y++}v++}else if(Z.isRectAreaLight){const Me=e.get(Z);Me.color.copy(te).multiplyScalar(re),Me.halfWidth.set(Z.width*.5,0,0),Me.halfHeight.set(0,Z.height*.5,0),n.rectArea[x]=Me,x++}else if(Z.isPointLight){const Me=e.get(Z);if(Me.color.copy(Z.color).multiplyScalar(Z.intensity),Me.distance=Z.distance,Me.decay=Z.decay,Z.castShadow){const ke=Z.shadow,pe=t.get(Z);pe.shadowIntensity=ke.intensity,pe.shadowBias=ke.bias,pe.shadowNormalBias=ke.normalBias,pe.shadowRadius=ke.radius,pe.shadowMapSize=ke.mapSize,pe.shadowCameraNear=ke.camera.near,pe.shadowCameraFar=ke.camera.far,n.pointShadow[p]=pe,n.pointShadowMap[p]=le,n.pointShadowMatrix[p]=Z.shadow.matrix,E++}n.point[p]=Me,p++}else if(Z.isHemisphereLight){const Me=e.get(Z);Me.skyColor.copy(Z.color).multiplyScalar(re),Me.groundColor.copy(Z.groundColor).multiplyScalar(re),n.hemi[m]=Me,m++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=d;const U=n.hash;(U.directionalLength!==f||U.pointLength!==p||U.spotLength!==v||U.rectAreaLength!==x||U.hemiLength!==m||U.numDirectionalShadows!==S||U.numPointShadows!==E||U.numSpotShadows!==y||U.numSpotMaps!==F||U.numLightProbes!==q)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=x,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=y+F-L,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=q,U.directionalLength=f,U.pointLength=p,U.spotLength=v,U.rectAreaLength=x,U.hemiLength=m,U.numDirectionalShadows=S,U.numPointShadows=E,U.numSpotShadows=y,U.numSpotMaps=F,U.numLightProbes=q,n.version=Qg++)}function h(u,l){let c=0,d=0,f=0,p=0,v=0;const x=l.matrixWorldInverse;for(let m=0,S=u.length;m<S;m++){const E=u[m];if(E.isDirectionalLight){const y=n.directional[c];y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),c++}else if(E.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),f++}else if(E.isRectAreaLight){const y=n.rectArea[p];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(E.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(E.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(x),d++}else if(E.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(x),v++}}}return{setup:a,setupView:h,state:n}}function Ah(i){const e=new t2(i),t=[],n=[];function s(l){u.camera=l,t.length=0,n.length=0}function r(l){t.push(l)}function o(l){n.push(l)}function a(){e.setup(t)}function h(l){e.setupView(t,l)}const u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function n2(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Ah(i),e.set(s,[a])):r>=o.length?(a=new Ah(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const i2=`void main() {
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
}`;function r2(i,e,t){let n=new fl;const s=new qe,r=new qe,o=new on,a=new Vf({depthPacking:rf}),h=new Gf,u={},l=t.maxTextureSize,c={[Ai]:wn,[wn]:Ai,[Kt]:Kt},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:i2,fragmentShader:s2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Ht;p.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ye(p,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cc;let m=this.type;this.render=function(L,q,U){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||L.length===0)return;const A=i.getRenderTarget(),R=i.getActiveCubeFace(),Z=i.getActiveMipmapLevel(),te=i.state;te.setBlending(En),te.buffers.depth.getReversed()===!0?te.buffers.color.setClear(0,0,0,0):te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);const re=m!==yi&&this.type===yi,fe=m===yi&&this.type!==yi;for(let le=0,Me=L.length;le<Me;le++){const ke=L[le],pe=ke.shadow;if(pe===void 0){console.warn("THREE.WebGLShadowMap:",ke,"has no shadow.");continue}if(pe.autoUpdate===!1&&pe.needsUpdate===!1)continue;s.copy(pe.mapSize);const Ae=pe.getFrameExtents();if(s.multiply(Ae),r.copy(pe.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/Ae.x),s.x=r.x*Ae.x,pe.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/Ae.y),s.y=r.y*Ae.y,pe.mapSize.y=r.y)),pe.map===null||re===!0||fe===!0){const Je=this.type!==yi?{minFilter:Ln,magFilter:Ln}:{};pe.map!==null&&pe.map.dispose(),pe.map=new Nn(s.x,s.y,Je),pe.map.texture.name=ke.name+".shadowMap",pe.camera.updateProjectionMatrix()}i.setRenderTarget(pe.map),i.clear();const Ne=pe.getViewportCount();for(let Je=0;Je<Ne;Je++){const Ie=pe.getViewport(Je);o.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),te.viewport(o),pe.updateMatrices(ke,Je),n=pe.getFrustum(),y(q,U,pe.camera,ke,this.type)}pe.isPointLightShadow!==!0&&this.type===yi&&S(pe,U),pe.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(A,R,Z)};function S(L,q){const U=e.update(v);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,f.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Nn(s.x,s.y)),d.uniforms.shadow_pass.value=L.map.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(q,null,U,d,v,null),f.uniforms.shadow_pass.value=L.mapPass.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(q,null,U,f,v,null)}function E(L,q,U,A){let R=null;const Z=U.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(Z!==void 0)R=Z;else if(R=U.isPointLight===!0?h:a,i.localClippingEnabled&&q.clipShadows===!0&&Array.isArray(q.clippingPlanes)&&q.clippingPlanes.length!==0||q.displacementMap&&q.displacementScale!==0||q.alphaMap&&q.alphaTest>0||q.map&&q.alphaTest>0||q.alphaToCoverage===!0){const te=R.uuid,re=q.uuid;let fe=u[te];fe===void 0&&(fe={},u[te]=fe);let le=fe[re];le===void 0&&(le=R.clone(),fe[re]=le,q.addEventListener("dispose",F)),R=le}if(R.visible=q.visible,R.wireframe=q.wireframe,A===yi?R.side=q.shadowSide!==null?q.shadowSide:q.side:R.side=q.shadowSide!==null?q.shadowSide:c[q.side],R.alphaMap=q.alphaMap,R.alphaTest=q.alphaToCoverage===!0?.5:q.alphaTest,R.map=q.map,R.clipShadows=q.clipShadows,R.clippingPlanes=q.clippingPlanes,R.clipIntersection=q.clipIntersection,R.displacementMap=q.displacementMap,R.displacementScale=q.displacementScale,R.displacementBias=q.displacementBias,R.wireframeLinewidth=q.wireframeLinewidth,R.linewidth=q.linewidth,U.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const te=i.properties.get(R);te.light=U}return R}function y(L,q,U,A,R){if(L.visible===!1)return;if(L.layers.test(q.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&R===yi)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,L.matrixWorld);const re=e.update(L),fe=L.material;if(Array.isArray(fe)){const le=re.groups;for(let Me=0,ke=le.length;Me<ke;Me++){const pe=le[Me],Ae=fe[pe.materialIndex];if(Ae&&Ae.visible){const Ne=E(L,Ae,A,R);L.onBeforeShadow(i,L,q,U,re,Ne,pe),i.renderBufferDirect(U,null,re,Ne,L,pe),L.onAfterShadow(i,L,q,U,re,Ne,pe)}}}else if(fe.visible){const le=E(L,fe,A,R);L.onBeforeShadow(i,L,q,U,re,le,null),i.renderBufferDirect(U,null,re,le,L,null),L.onAfterShadow(i,L,q,U,re,le,null)}}const te=L.children;for(let re=0,fe=te.length;re<fe;re++)y(te[re],q,U,A,R)}function F(L){L.target.removeEventListener("dispose",F);for(const U in u){const A=u[U],R=L.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}const o2={[oa]:aa,[la]:ha,[ca]:fa,[As]:ua,[aa]:oa,[ha]:la,[fa]:ca,[ua]:As};function a2(i,e){function t(){let _=!1;const T=new on;let D=null;const V=new on(0,0,0,0);return{setMask:function(N){D!==N&&!_&&(i.colorMask(N,N,N,N),D=N)},setLocked:function(N){_=N},setClear:function(N,X,W,ne,xe){xe===!0&&(N*=ne,X*=ne,W*=ne),T.set(N,X,W,ne),V.equals(T)===!1&&(i.clearColor(N,X,W,ne),V.copy(T))},reset:function(){_=!1,D=null,V.set(-1,0,0,0)}}}function n(){let _=!1,T=!1,D=null,V=null,N=null;return{setReversed:function(X){if(T!==X){const W=e.get("EXT_clip_control");X?W.clipControlEXT(W.LOWER_LEFT_EXT,W.ZERO_TO_ONE_EXT):W.clipControlEXT(W.LOWER_LEFT_EXT,W.NEGATIVE_ONE_TO_ONE_EXT),T=X;const ne=N;N=null,this.setClear(ne)}},getReversed:function(){return T},setTest:function(X){X?ue(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(X){D!==X&&!_&&(i.depthMask(X),D=X)},setFunc:function(X){if(T&&(X=o2[X]),V!==X){switch(X){case oa:i.depthFunc(i.NEVER);break;case aa:i.depthFunc(i.ALWAYS);break;case la:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case ca:i.depthFunc(i.EQUAL);break;case ua:i.depthFunc(i.GEQUAL);break;case ha:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}V=X}},setLocked:function(X){_=X},setClear:function(X){N!==X&&(T&&(X=1-X),i.clearDepth(X),N=X)},reset:function(){_=!1,D=null,V=null,N=null,T=!1}}}function s(){let _=!1,T=null,D=null,V=null,N=null,X=null,W=null,ne=null,xe=null;return{setTest:function(we){_||(we?ue(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(we){T!==we&&!_&&(i.stencilMask(we),T=we)},setFunc:function(we,Ge,rt){(D!==we||V!==Ge||N!==rt)&&(i.stencilFunc(we,Ge,rt),D=we,V=Ge,N=rt)},setOp:function(we,Ge,rt){(X!==we||W!==Ge||ne!==rt)&&(i.stencilOp(we,Ge,rt),X=we,W=Ge,ne=rt)},setLocked:function(we){_=we},setClear:function(we){xe!==we&&(i.clearStencil(we),xe=we)},reset:function(){_=!1,T=null,D=null,V=null,N=null,X=null,W=null,ne=null,xe=null}}}const r=new t,o=new n,a=new s,h=new WeakMap,u=new WeakMap;let l={},c={},d=new WeakMap,f=[],p=null,v=!1,x=null,m=null,S=null,E=null,y=null,F=null,L=null,q=new Et(0,0,0),U=0,A=!1,R=null,Z=null,te=null,re=null,fe=null;const le=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Me=!1,ke=0;const pe=i.getParameter(i.VERSION);pe.indexOf("WebGL")!==-1?(ke=parseFloat(/^WebGL (\d)/.exec(pe)[1]),Me=ke>=1):pe.indexOf("OpenGL ES")!==-1&&(ke=parseFloat(/^OpenGL ES (\d)/.exec(pe)[1]),Me=ke>=2);let Ae=null,Ne={};const Je=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),We=new on().fromArray(Je),ot=new on().fromArray(Ie);function De(_,T,D,V){const N=new Uint8Array(4),X=i.createTexture();i.bindTexture(_,X),i.texParameteri(_,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(_,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let W=0;W<D;W++)_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY?i.texImage3D(T,0,i.RGBA,1,1,V,0,i.RGBA,i.UNSIGNED_BYTE,N):i.texImage2D(T+W,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,N);return X}const ce={};ce[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(i.DEPTH_TEST),o.setFunc(As),be(!1),Pe(pc),ue(i.CULL_FACE),Fe(En);function ue(_){l[_]!==!0&&(i.enable(_),l[_]=!0)}function Le(_){l[_]!==!1&&(i.disable(_),l[_]=!1)}function Se(_,T){return c[_]!==T?(i.bindFramebuffer(_,T),c[_]=T,_===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=T),_===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=T),!0):!1}function Ce(_,T){let D=f,V=!1;if(_){D=d.get(T),D===void 0&&(D=[],d.set(T,D));const N=_.textures;if(D.length!==N.length||D[0]!==i.COLOR_ATTACHMENT0){for(let X=0,W=N.length;X<W;X++)D[X]=i.COLOR_ATTACHMENT0+X;D.length=N.length,V=!0}}else D[0]!==i.BACK&&(D[0]=i.BACK,V=!0);V&&i.drawBuffers(D)}function at(_){return p!==_?(i.useProgram(_),p=_,!0):!1}const Tt={[ni]:i.FUNC_ADD,[kh]:i.FUNC_SUBTRACT,[Vh]:i.FUNC_REVERSE_SUBTRACT};Tt[Gh]=i.MIN,Tt[Hh]=i.MAX;const $={[tr]:i.ZERO,[Wh]:i.ONE,[Xh]:i.SRC_COLOR,[na]:i.SRC_ALPHA,[Zh]:i.SRC_ALPHA_SATURATE,[ra]:i.DST_COLOR,[sa]:i.DST_ALPHA,[qh]:i.ONE_MINUS_SRC_COLOR,[ia]:i.ONE_MINUS_SRC_ALPHA,[Yh]:i.ONE_MINUS_DST_COLOR,[jh]:i.ONE_MINUS_DST_ALPHA,[Jh]:i.CONSTANT_COLOR,[$h]:i.ONE_MINUS_CONSTANT_COLOR,[Kh]:i.CONSTANT_ALPHA,[Qh]:i.ONE_MINUS_CONSTANT_ALPHA};function Fe(_,T,D,V,N,X,W,ne,xe,we){if(_===En){v===!0&&(Le(i.BLEND),v=!1);return}if(v===!1&&(ue(i.BLEND),v=!0),_!==Dc){if(_!==x||we!==A){if((m!==ni||y!==ni)&&(i.blendEquation(i.FUNC_ADD),m=ni,y=ni),we)switch(_){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ta:i.blendFunc(i.ONE,i.ONE);break;case mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",_);break}else switch(_){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ta:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",_);break}S=null,E=null,F=null,L=null,q.set(0,0,0),U=0,x=_,A=we}return}N=N||T,X=X||D,W=W||V,(T!==m||N!==y)&&(i.blendEquationSeparate(Tt[T],Tt[N]),m=T,y=N),(D!==S||V!==E||X!==F||W!==L)&&(i.blendFuncSeparate($[D],$[V],$[X],$[W]),S=D,E=V,F=X,L=W),(ne.equals(q)===!1||xe!==U)&&(i.blendColor(ne.r,ne.g,ne.b,xe),q.copy(ne),U=xe),x=_,A=!1}function Ee(_,T){_.side===Kt?Le(i.CULL_FACE):ue(i.CULL_FACE);let D=_.side===wn;T&&(D=!D),be(D),_.blending===Ts&&_.transparent===!1?Fe(En):Fe(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),o.setFunc(_.depthFunc),o.setTest(_.depthTest),o.setMask(_.depthWrite),r.setMask(_.colorWrite);const V=_.stencilWrite;a.setTest(V),V&&(a.setMask(_.stencilWriteMask),a.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),a.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),He(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(_){R!==_&&(_?i.frontFace(i.CW):i.frontFace(i.CCW),R=_)}function Pe(_){_!==Oh?(ue(i.CULL_FACE),_!==Z&&(_===pc?i.cullFace(i.BACK):_===Bh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),Z=_}function Oe(_){_!==te&&(Me&&i.lineWidth(_),te=_)}function He(_,T,D){_?(ue(i.POLYGON_OFFSET_FILL),(re!==T||fe!==D)&&(i.polygonOffset(T,D),re=T,fe=D)):Le(i.POLYGON_OFFSET_FILL)}function Qe(_){_?ue(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function gt(_){_===void 0&&(_=i.TEXTURE0+le-1),Ae!==_&&(i.activeTexture(_),Ae=_)}function St(_,T,D){D===void 0&&(Ae===null?D=i.TEXTURE0+le-1:D=Ae);let V=Ne[D];V===void 0&&(V={type:void 0,texture:void 0},Ne[D]=V),(V.type!==_||V.texture!==T)&&(Ae!==D&&(i.activeTexture(D),Ae=D),i.bindTexture(_,T||ce[_]),V.type=_,V.texture=T)}function k(){const _=Ne[Ae];_!==void 0&&_.type!==void 0&&(i.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function de(){try{i.compressedTexImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function G(){try{i.texSubImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function me(){try{i.texSubImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function b(){try{i.texStorage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function z(){try{i.texStorage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function H(){try{i.texImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function P(){try{i.texImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function B(_){We.equals(_)===!1&&(i.scissor(_.x,_.y,_.z,_.w),We.copy(_))}function se(_){ot.equals(_)===!1&&(i.viewport(_.x,_.y,_.z,_.w),ot.copy(_))}function Q(_,T){let D=u.get(T);D===void 0&&(D=new WeakMap,u.set(T,D));let V=D.get(_);V===void 0&&(V=i.getUniformBlockIndex(T,_.name),D.set(_,V))}function ae(_,T){const V=u.get(T).get(_);h.get(T)!==V&&(i.uniformBlockBinding(T,V,_.__bindingPointIndex),h.set(T,V))}function g(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},Ae=null,Ne={},c={},d=new WeakMap,f=[],p=null,v=!1,x=null,m=null,S=null,E=null,y=null,F=null,L=null,q=new Et(0,0,0),U=0,A=!1,R=null,Z=null,te=null,re=null,fe=null,We.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:Le,bindFramebuffer:Se,drawBuffers:Ce,useProgram:at,setBlending:Fe,setMaterial:Ee,setFlipSided:be,setCullFace:Pe,setLineWidth:Oe,setPolygonOffset:He,setScissorTest:Qe,activeTexture:gt,bindTexture:St,unbindTexture:k,compressedTexImage2D:C,compressedTexImage3D:de,texImage2D:H,texImage3D:P,updateUBOMapping:Q,uniformBlockBinding:ae,texStorage2D:b,texStorage3D:z,texSubImage2D:G,texSubImage3D:me,compressedTexSubImage2D:ie,compressedTexSubImage3D:Ve,scissor:B,viewport:se,reset:g}}function l2(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new qe,l=new WeakMap;let c;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(k,C){return f?new OffscreenCanvas(k,C):Wa("canvas")}function v(k,C,de){let G=1;const me=St(k);if((me.width>de||me.height>de)&&(G=de/Math.max(me.width,me.height)),G<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const ie=Math.floor(G*me.width),Ve=Math.floor(G*me.height);c===void 0&&(c=p(ie,Ve));const b=C?p(ie,Ve):c;return b.width=ie,b.height=Ve,b.getContext("2d").drawImage(k,0,0,ie,Ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+ie+"x"+Ve+")."),b}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),k;return k}function x(k){return k.generateMipmaps}function m(k){i.generateMipmap(k)}function S(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(k,C,de,G,me=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let ie=C;if(C===i.RED&&(de===i.FLOAT&&(ie=i.R32F),de===i.HALF_FLOAT&&(ie=i.R16F),de===i.UNSIGNED_BYTE&&(ie=i.R8)),C===i.RED_INTEGER&&(de===i.UNSIGNED_BYTE&&(ie=i.R8UI),de===i.UNSIGNED_SHORT&&(ie=i.R16UI),de===i.UNSIGNED_INT&&(ie=i.R32UI),de===i.BYTE&&(ie=i.R8I),de===i.SHORT&&(ie=i.R16I),de===i.INT&&(ie=i.R32I)),C===i.RG&&(de===i.FLOAT&&(ie=i.RG32F),de===i.HALF_FLOAT&&(ie=i.RG16F),de===i.UNSIGNED_BYTE&&(ie=i.RG8)),C===i.RG_INTEGER&&(de===i.UNSIGNED_BYTE&&(ie=i.RG8UI),de===i.UNSIGNED_SHORT&&(ie=i.RG16UI),de===i.UNSIGNED_INT&&(ie=i.RG32UI),de===i.BYTE&&(ie=i.RG8I),de===i.SHORT&&(ie=i.RG16I),de===i.INT&&(ie=i.RG32I)),C===i.RGB_INTEGER&&(de===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),de===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),de===i.UNSIGNED_INT&&(ie=i.RGB32UI),de===i.BYTE&&(ie=i.RGB8I),de===i.SHORT&&(ie=i.RGB16I),de===i.INT&&(ie=i.RGB32I)),C===i.RGBA_INTEGER&&(de===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),de===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),de===i.UNSIGNED_INT&&(ie=i.RGBA32UI),de===i.BYTE&&(ie=i.RGBA8I),de===i.SHORT&&(ie=i.RGBA16I),de===i.INT&&(ie=i.RGBA32I)),C===i.RGB&&(de===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),de===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),C===i.RGBA){const Ve=me?Wr:Yt.getTransfer(G);de===i.FLOAT&&(ie=i.RGBA32F),de===i.HALF_FLOAT&&(ie=i.RGBA16F),de===i.UNSIGNED_BYTE&&(ie=Ve===tn?i.SRGB8_ALPHA8:i.RGBA8),de===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),de===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function y(k,C){let de;return k?C===null||C===rs||C===Ps?de=i.DEPTH24_STENCIL8:C===ii?de=i.DEPTH32F_STENCIL8:C===cr&&(de=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===rs||C===Ps?de=i.DEPTH_COMPONENT24:C===ii?de=i.DEPTH_COMPONENT32F:C===cr&&(de=i.DEPTH_COMPONENT16),de}function F(k,C){return x(k)===!0||k.isFramebufferTexture&&k.minFilter!==Ln&&k.minFilter!==Qn?Math.log2(Math.max(C.width,C.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?C.mipmaps.length:1}function L(k){const C=k.target;C.removeEventListener("dispose",L),U(C),C.isVideoTexture&&l.delete(C)}function q(k){const C=k.target;C.removeEventListener("dispose",q),R(C)}function U(k){const C=n.get(k);if(C.__webglInit===void 0)return;const de=k.source,G=d.get(de);if(G){const me=G[C.__cacheKey];me.usedTimes--,me.usedTimes===0&&A(k),Object.keys(G).length===0&&d.delete(de)}n.remove(k)}function A(k){const C=n.get(k);i.deleteTexture(C.__webglTexture);const de=k.source,G=d.get(de);delete G[C.__cacheKey],o.memory.textures--}function R(k){const C=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(C.__webglFramebuffer[G]))for(let me=0;me<C.__webglFramebuffer[G].length;me++)i.deleteFramebuffer(C.__webglFramebuffer[G][me]);else i.deleteFramebuffer(C.__webglFramebuffer[G]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[G])}else{if(Array.isArray(C.__webglFramebuffer))for(let G=0;G<C.__webglFramebuffer.length;G++)i.deleteFramebuffer(C.__webglFramebuffer[G]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let G=0;G<C.__webglColorRenderbuffer.length;G++)C.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[G]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const de=k.textures;for(let G=0,me=de.length;G<me;G++){const ie=n.get(de[G]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(de[G])}n.remove(k)}let Z=0;function te(){Z=0}function re(){const k=Z;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),Z+=1,k}function fe(k){const C=[];return C.push(k.wrapS),C.push(k.wrapT),C.push(k.wrapR||0),C.push(k.magFilter),C.push(k.minFilter),C.push(k.anisotropy),C.push(k.internalFormat),C.push(k.format),C.push(k.type),C.push(k.generateMipmaps),C.push(k.premultiplyAlpha),C.push(k.flipY),C.push(k.unpackAlignment),C.push(k.colorSpace),C.join()}function le(k,C){const de=n.get(k);if(k.isVideoTexture&&Qe(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&de.__version!==k.version){const G=k.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(de,k,C);return}}else k.isExternalTexture&&(de.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,de.__webglTexture,i.TEXTURE0+C)}function Me(k,C){const de=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&de.__version!==k.version){ce(de,k,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,de.__webglTexture,i.TEXTURE0+C)}function ke(k,C){const de=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&de.__version!==k.version){ce(de,k,C);return}t.bindTexture(i.TEXTURE_3D,de.__webglTexture,i.TEXTURE0+C)}function pe(k,C){const de=n.get(k);if(k.version>0&&de.__version!==k.version){ue(de,k,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture,i.TEXTURE0+C)}const Ae={[Fn]:i.REPEAT,[ss]:i.CLAMP_TO_EDGE,[pa]:i.MIRRORED_REPEAT},Ne={[Ln]:i.NEAREST,[nf]:i.NEAREST_MIPMAP_NEAREST,[Lr]:i.NEAREST_MIPMAP_LINEAR,[Qn]:i.LINEAR,[$o]:i.LINEAR_MIPMAP_NEAREST,[Vi]:i.LINEAR_MIPMAP_LINEAR},Je={[af]:i.NEVER,[df]:i.ALWAYS,[lf]:i.LESS,[qc]:i.LEQUAL,[cf]:i.EQUAL,[ff]:i.GEQUAL,[uf]:i.GREATER,[hf]:i.NOTEQUAL};function Ie(k,C){if(C.type===ii&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Qn||C.magFilter===$o||C.magFilter===Lr||C.magFilter===Vi||C.minFilter===Qn||C.minFilter===$o||C.minFilter===Lr||C.minFilter===Vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,Ae[C.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,Ae[C.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,Ae[C.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,Ne[C.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,Ne[C.minFilter]),C.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,Je[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ln||C.minFilter!==Lr&&C.minFilter!==Vi||C.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const de=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function We(k,C){let de=!1;k.__webglInit===void 0&&(k.__webglInit=!0,C.addEventListener("dispose",L));const G=C.source;let me=d.get(G);me===void 0&&(me={},d.set(G,me));const ie=fe(C);if(ie!==k.__cacheKey){me[ie]===void 0&&(me[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,de=!0),me[ie].usedTimes++;const Ve=me[k.__cacheKey];Ve!==void 0&&(me[k.__cacheKey].usedTimes--,Ve.usedTimes===0&&A(C)),k.__cacheKey=ie,k.__webglTexture=me[ie].texture}return de}function ot(k,C,de){return Math.floor(Math.floor(k/de)/C)}function De(k,C,de,G){const ie=k.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,de,G,C.data);else{ie.sort((P,B)=>P.start-B.start);let Ve=0;for(let P=1;P<ie.length;P++){const B=ie[Ve],se=ie[P],Q=B.start+B.count,ae=ot(se.start,C.width,4),g=ot(B.start,C.width,4);se.start<=Q+1&&ae===g&&ot(se.start+se.count-1,C.width,4)===ae?B.count=Math.max(B.count,se.start+se.count-B.start):(++Ve,ie[Ve]=se)}ie.length=Ve+1;const b=i.getParameter(i.UNPACK_ROW_LENGTH),z=i.getParameter(i.UNPACK_SKIP_PIXELS),H=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let P=0,B=ie.length;P<B;P++){const se=ie[P],Q=Math.floor(se.start/4),ae=Math.ceil(se.count/4),g=Q%C.width,_=Math.floor(Q/C.width),T=ae,D=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,g),i.pixelStorei(i.UNPACK_SKIP_ROWS,_),t.texSubImage2D(i.TEXTURE_2D,0,g,_,T,D,de,G,C.data)}k.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,b),i.pixelStorei(i.UNPACK_SKIP_PIXELS,z),i.pixelStorei(i.UNPACK_SKIP_ROWS,H)}}function ce(k,C,de){let G=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(G=i.TEXTURE_3D);const me=We(k,C),ie=C.source;t.bindTexture(G,k.__webglTexture,i.TEXTURE0+de);const Ve=n.get(ie);if(ie.version!==Ve.__version||me===!0){t.activeTexture(i.TEXTURE0+de);const b=Yt.getPrimaries(Yt.workingColorSpace),z=C.colorSpace===ki?null:Yt.getPrimaries(C.colorSpace),H=C.colorSpace===ki||b===z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let P=v(C.image,!1,s.maxTextureSize);P=gt(C,P);const B=r.convert(C.format,C.colorSpace),se=r.convert(C.type);let Q=E(C.internalFormat,B,se,C.colorSpace,C.isVideoTexture);Ie(G,C);let ae;const g=C.mipmaps,_=C.isVideoTexture!==!0,T=Ve.__version===void 0||me===!0,D=ie.dataReady,V=F(C,P);if(C.isDepthTexture)Q=y(C.format===Ds,C.type),T&&(_?t.texStorage2D(i.TEXTURE_2D,1,Q,P.width,P.height):t.texImage2D(i.TEXTURE_2D,0,Q,P.width,P.height,0,B,se,null));else if(C.isDataTexture)if(g.length>0){_&&T&&t.texStorage2D(i.TEXTURE_2D,V,Q,g[0].width,g[0].height);for(let N=0,X=g.length;N<X;N++)ae=g[N],_?D&&t.texSubImage2D(i.TEXTURE_2D,N,0,0,ae.width,ae.height,B,se,ae.data):t.texImage2D(i.TEXTURE_2D,N,Q,ae.width,ae.height,0,B,se,ae.data);C.generateMipmaps=!1}else _?(T&&t.texStorage2D(i.TEXTURE_2D,V,Q,P.width,P.height),D&&De(C,P,B,se)):t.texImage2D(i.TEXTURE_2D,0,Q,P.width,P.height,0,B,se,P.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){_&&T&&t.texStorage3D(i.TEXTURE_2D_ARRAY,V,Q,g[0].width,g[0].height,P.depth);for(let N=0,X=g.length;N<X;N++)if(ae=g[N],C.format!==kn)if(B!==null)if(_){if(D)if(C.layerUpdates.size>0){const W=sh(ae.width,ae.height,C.format,C.type);for(const ne of C.layerUpdates){const xe=ae.data.subarray(ne*W/ae.data.BYTES_PER_ELEMENT,(ne+1)*W/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,N,0,0,ne,ae.width,ae.height,1,B,xe)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,N,0,0,0,ae.width,ae.height,P.depth,B,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,N,Q,ae.width,ae.height,P.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,N,0,0,0,ae.width,ae.height,P.depth,B,se,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,N,Q,ae.width,ae.height,P.depth,0,B,se,ae.data)}else{_&&T&&t.texStorage2D(i.TEXTURE_2D,V,Q,g[0].width,g[0].height);for(let N=0,X=g.length;N<X;N++)ae=g[N],C.format!==kn?B!==null?_?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,N,0,0,ae.width,ae.height,B,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,N,Q,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_?D&&t.texSubImage2D(i.TEXTURE_2D,N,0,0,ae.width,ae.height,B,se,ae.data):t.texImage2D(i.TEXTURE_2D,N,Q,ae.width,ae.height,0,B,se,ae.data)}else if(C.isDataArrayTexture)if(_){if(T&&t.texStorage3D(i.TEXTURE_2D_ARRAY,V,Q,P.width,P.height,P.depth),D)if(C.layerUpdates.size>0){const N=sh(P.width,P.height,C.format,C.type);for(const X of C.layerUpdates){const W=P.data.subarray(X*N/P.data.BYTES_PER_ELEMENT,(X+1)*N/P.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,X,P.width,P.height,1,B,se,W)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,P.width,P.height,P.depth,B,se,P.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,P.width,P.height,P.depth,0,B,se,P.data);else if(C.isData3DTexture)_?(T&&t.texStorage3D(i.TEXTURE_3D,V,Q,P.width,P.height,P.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,P.width,P.height,P.depth,B,se,P.data)):t.texImage3D(i.TEXTURE_3D,0,Q,P.width,P.height,P.depth,0,B,se,P.data);else if(C.isFramebufferTexture){if(T)if(_)t.texStorage2D(i.TEXTURE_2D,V,Q,P.width,P.height);else{let N=P.width,X=P.height;for(let W=0;W<V;W++)t.texImage2D(i.TEXTURE_2D,W,Q,N,X,0,B,se,null),N>>=1,X>>=1}}else if(g.length>0){if(_&&T){const N=St(g[0]);t.texStorage2D(i.TEXTURE_2D,V,Q,N.width,N.height)}for(let N=0,X=g.length;N<X;N++)ae=g[N],_?D&&t.texSubImage2D(i.TEXTURE_2D,N,0,0,B,se,ae):t.texImage2D(i.TEXTURE_2D,N,Q,B,se,ae);C.generateMipmaps=!1}else if(_){if(T){const N=St(P);t.texStorage2D(i.TEXTURE_2D,V,Q,N.width,N.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,B,se,P)}else t.texImage2D(i.TEXTURE_2D,0,Q,B,se,P);x(C)&&m(G),Ve.__version=ie.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function ue(k,C,de){if(C.image.length!==6)return;const G=We(k,C),me=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+de);const ie=n.get(me);if(me.version!==ie.__version||G===!0){t.activeTexture(i.TEXTURE0+de);const Ve=Yt.getPrimaries(Yt.workingColorSpace),b=C.colorSpace===ki?null:Yt.getPrimaries(C.colorSpace),z=C.colorSpace===ki||Ve===b?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);const H=C.isCompressedTexture||C.image[0].isCompressedTexture,P=C.image[0]&&C.image[0].isDataTexture,B=[];for(let X=0;X<6;X++)!H&&!P?B[X]=v(C.image[X],!0,s.maxCubemapSize):B[X]=P?C.image[X].image:C.image[X],B[X]=gt(C,B[X]);const se=B[0],Q=r.convert(C.format,C.colorSpace),ae=r.convert(C.type),g=E(C.internalFormat,Q,ae,C.colorSpace),_=C.isVideoTexture!==!0,T=ie.__version===void 0||G===!0,D=me.dataReady;let V=F(C,se);Ie(i.TEXTURE_CUBE_MAP,C);let N;if(H){_&&T&&t.texStorage2D(i.TEXTURE_CUBE_MAP,V,g,se.width,se.height);for(let X=0;X<6;X++){N=B[X].mipmaps;for(let W=0;W<N.length;W++){const ne=N[W];C.format!==kn?Q!==null?_?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,W,0,0,ne.width,ne.height,Q,ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,W,g,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,W,0,0,ne.width,ne.height,Q,ae,ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,W,g,ne.width,ne.height,0,Q,ae,ne.data)}}}else{if(N=C.mipmaps,_&&T){N.length>0&&V++;const X=St(B[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,V,g,X.width,X.height)}for(let X=0;X<6;X++)if(P){_?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,B[X].width,B[X].height,Q,ae,B[X].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,g,B[X].width,B[X].height,0,Q,ae,B[X].data);for(let W=0;W<N.length;W++){const xe=N[W].image[X].image;_?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,W+1,0,0,xe.width,xe.height,Q,ae,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,W+1,g,xe.width,xe.height,0,Q,ae,xe.data)}}else{_?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Q,ae,B[X]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,g,Q,ae,B[X]);for(let W=0;W<N.length;W++){const ne=N[W];_?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,W+1,0,0,Q,ae,ne.image[X]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,W+1,g,Q,ae,ne.image[X])}}}x(C)&&m(i.TEXTURE_CUBE_MAP),ie.__version=me.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function Le(k,C,de,G,me,ie){const Ve=r.convert(de.format,de.colorSpace),b=r.convert(de.type),z=E(de.internalFormat,Ve,b,de.colorSpace),H=n.get(C),P=n.get(de);if(P.__renderTarget=C,!H.__hasExternalTextures){const B=Math.max(1,C.width>>ie),se=Math.max(1,C.height>>ie);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,ie,z,B,se,C.depth,0,Ve,b,null):t.texImage2D(me,ie,z,B,se,0,Ve,b,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),He(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,me,P.__webglTexture,0,Oe(C)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,me,P.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(k,C,de){if(i.bindRenderbuffer(i.RENDERBUFFER,k),C.depthBuffer){const G=C.depthTexture,me=G&&G.isDepthTexture?G.type:null,ie=y(C.stencilBuffer,me),Ve=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,b=Oe(C);He(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,b,ie,C.width,C.height):de?i.renderbufferStorageMultisample(i.RENDERBUFFER,b,ie,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ie,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ve,i.RENDERBUFFER,k)}else{const G=C.textures;for(let me=0;me<G.length;me++){const ie=G[me],Ve=r.convert(ie.format,ie.colorSpace),b=r.convert(ie.type),z=E(ie.internalFormat,Ve,b,ie.colorSpace),H=Oe(C);de&&He(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,H,z,C.width,C.height):He(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,H,z,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,z,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(k,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const G=n.get(C.depthTexture);G.__renderTarget=C,(!G.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),le(C.depthTexture,0);const me=G.__webglTexture,ie=Oe(C);if(C.depthTexture.format===ur)He(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(C.depthTexture.format===Ds)He(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function at(k){const C=n.get(k),de=k.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==k.depthTexture){const G=k.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),G){const me=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,G.removeEventListener("dispose",me)};G.addEventListener("dispose",me),C.__depthDisposeCallback=me}C.__boundDepthTexture=G}if(k.depthTexture&&!C.__autoAllocateDepthBuffer){if(de)throw new Error("target.depthTexture not supported in Cube render targets");const G=k.texture.mipmaps;G&&G.length>0?Ce(C.__webglFramebuffer[0],k):Ce(C.__webglFramebuffer,k)}else if(de){C.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[G]),C.__webglDepthbuffer[G]===void 0)C.__webglDepthbuffer[G]=i.createRenderbuffer(),Se(C.__webglDepthbuffer[G],k,!1);else{const me=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=C.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,ie)}}else{const G=k.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Se(C.__webglDepthbuffer,k,!1);else{const me=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,ie)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(k,C,de){const G=n.get(k);C!==void 0&&Le(G.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),de!==void 0&&at(k)}function $(k){const C=k.texture,de=n.get(k),G=n.get(C);k.addEventListener("dispose",q);const me=k.textures,ie=k.isWebGLCubeRenderTarget===!0,Ve=me.length>1;if(Ve||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=C.version,o.memory.textures++),ie){de.__webglFramebuffer=[];for(let b=0;b<6;b++)if(C.mipmaps&&C.mipmaps.length>0){de.__webglFramebuffer[b]=[];for(let z=0;z<C.mipmaps.length;z++)de.__webglFramebuffer[b][z]=i.createFramebuffer()}else de.__webglFramebuffer[b]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){de.__webglFramebuffer=[];for(let b=0;b<C.mipmaps.length;b++)de.__webglFramebuffer[b]=i.createFramebuffer()}else de.__webglFramebuffer=i.createFramebuffer();if(Ve)for(let b=0,z=me.length;b<z;b++){const H=n.get(me[b]);H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&He(k)===!1){de.__webglMultisampledFramebuffer=i.createFramebuffer(),de.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer);for(let b=0;b<me.length;b++){const z=me[b];de.__webglColorRenderbuffer[b]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,de.__webglColorRenderbuffer[b]);const H=r.convert(z.format,z.colorSpace),P=r.convert(z.type),B=E(z.internalFormat,H,P,z.colorSpace,k.isXRRenderTarget===!0),se=Oe(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,B,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+b,i.RENDERBUFFER,de.__webglColorRenderbuffer[b])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(de.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(de.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,C);for(let b=0;b<6;b++)if(C.mipmaps&&C.mipmaps.length>0)for(let z=0;z<C.mipmaps.length;z++)Le(de.__webglFramebuffer[b][z],k,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+b,z);else Le(de.__webglFramebuffer[b],k,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+b,0);x(C)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ve){for(let b=0,z=me.length;b<z;b++){const H=me[b],P=n.get(H);let B=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(B=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,P.__webglTexture),Ie(B,H),Le(de.__webglFramebuffer,k,H,i.COLOR_ATTACHMENT0+b,B,0),x(H)&&m(B)}t.unbindTexture()}else{let b=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(b=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(b,G.__webglTexture),Ie(b,C),C.mipmaps&&C.mipmaps.length>0)for(let z=0;z<C.mipmaps.length;z++)Le(de.__webglFramebuffer[z],k,C,i.COLOR_ATTACHMENT0,b,z);else Le(de.__webglFramebuffer,k,C,i.COLOR_ATTACHMENT0,b,0);x(C)&&m(b),t.unbindTexture()}k.depthBuffer&&at(k)}function Fe(k){const C=k.textures;for(let de=0,G=C.length;de<G;de++){const me=C[de];if(x(me)){const ie=S(k),Ve=n.get(me).__webglTexture;t.bindTexture(ie,Ve),m(ie),t.unbindTexture()}}}const Ee=[],be=[];function Pe(k){if(k.samples>0){if(He(k)===!1){const C=k.textures,de=k.width,G=k.height;let me=i.COLOR_BUFFER_BIT;const ie=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ve=n.get(k),b=C.length>1;if(b)for(let H=0;H<C.length;H++)t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer);const z=k.texture.mipmaps;z&&z.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let H=0;H<C.length;H++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),b){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ve.__webglColorRenderbuffer[H]);const P=n.get(C[H]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,de,G,0,0,de,G,me,i.NEAREST),h===!0&&(Ee.length=0,be.length=0,Ee.push(i.COLOR_ATTACHMENT0+H),k.depthBuffer&&k.resolveDepthBuffer===!1&&(Ee.push(ie),be.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,be)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),b)for(let H=0;H<C.length;H++){t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,Ve.__webglColorRenderbuffer[H]);const P=n.get(C[H]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&h){const C=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Oe(k){return Math.min(s.maxSamples,k.samples)}function He(k){const C=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Qe(k){const C=o.render.frame;l.get(k)!==C&&(l.set(k,C),k.update())}function gt(k,C){const de=k.colorSpace,G=k.format,me=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||de!==os&&de!==ki&&(Yt.getTransfer(de)===tn?(G!==kn||me!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",de)),C}function St(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(u.width=k.naturalWidth||k.width,u.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(u.width=k.displayWidth,u.height=k.displayHeight):(u.width=k.width,u.height=k.height),u}this.allocateTextureUnit=re,this.resetTextureUnits=te,this.setTexture2D=le,this.setTexture2DArray=Me,this.setTexture3D=ke,this.setTextureCube=pe,this.rebindTextures=Tt,this.setupRenderTarget=$,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=He}function $f(i,e){function t(n,s=ki){let r;const o=Yt.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bc)return i.BYTE;if(n===kc)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===rs)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===Hc)return i.ALPHA;if(n===Wc)return i.RGB;if(n===kn)return i.RGBA;if(n===ur)return i.DEPTH_COMPONENT;if(n===Ds)return i.DEPTH_STENCIL;if(n===rl)return i.RED;if(n===ol)return i.RED_INTEGER;if(n===Xc)return i.RG;if(n===al)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===Nr||n===Fr||n===Or||n===Br)if(o===tn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ma||n===ga||n===xa||n===va)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_a||n===Ma||n===Sa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_a||n===Ma)return o===tn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sa)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ya||n===Ea||n===ba||n===Ta||n===wa||n===Aa||n===Ra||n===Ca||n===Pa||n===Da||n===Ia||n===La||n===Ua||n===za)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ya)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ea)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ba)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ta)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wa)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Aa)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ra)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ca)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pa)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Da)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ia)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===La)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ua)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===za)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Na||n===Fa||n===Oa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Na)return o===tn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ba||n===ka||n===Va||n===Ga)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ba)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ga)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const c2=`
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

}`;class h2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new tu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new dn({vertexShader:c2,fragmentShader:u2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class f2 extends as{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",h=1,u=null,l=null,c=null,d=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",x=new h2,m={},S=t.getContextAttributes();let E=null,y=null;const F=[],L=[],q=new qe;let U=null;const A=new $n;A.viewport=new on;const R=new $n;R.viewport=new on;const Z=[A,R],te=new Wf;let re=null,fe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let ue=F[ce];return ue===void 0&&(ue=new Ko,F[ce]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(ce){let ue=F[ce];return ue===void 0&&(ue=new Ko,F[ce]=ue),ue.getGripSpace()},this.getHand=function(ce){let ue=F[ce];return ue===void 0&&(ue=new Ko,F[ce]=ue),ue.getHandSpace()};function le(ce){const ue=L.indexOf(ce.inputSource);if(ue===-1)return;const Le=F[ue];Le!==void 0&&(Le.update(ce.inputSource,ce.frame,u||o),Le.dispatchEvent({type:ce.type,data:ce.inputSource}))}function Me(){s.removeEventListener("select",le),s.removeEventListener("selectstart",le),s.removeEventListener("selectend",le),s.removeEventListener("squeeze",le),s.removeEventListener("squeezestart",le),s.removeEventListener("squeezeend",le),s.removeEventListener("end",Me),s.removeEventListener("inputsourceschange",ke);for(let ce=0;ce<F.length;ce++){const ue=L[ce];ue!==null&&(L[ce]=null,F[ce].disconnect(ue))}re=null,fe=null,x.reset();for(const ce in m)delete m[ce];e.setRenderTarget(E),f=null,d=null,c=null,s=null,y=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(q.width,q.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){r=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){a=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(ce){u=ce},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return c===null&&v&&(c=new XRWebGLBinding(s,t)),c},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ce){if(s=ce,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",le),s.addEventListener("selectstart",le),s.addEventListener("selectend",le),s.addEventListener("squeeze",le),s.addEventListener("squeezestart",le),s.addEventListener("squeezeend",le),s.addEventListener("end",Me),s.addEventListener("inputsourceschange",ke),S.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(q),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,Se=null,Ce=null;S.depth&&(Ce=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=S.stencil?Ds:ur,Se=S.stencil?Ps:rs);const at={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};c=this.getBinding(),d=c.createProjectionLayer(at),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Nn(d.textureWidth,d.textureHeight,{format:kn,type:si,depthTexture:new dl(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Le={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Nn(f.framebufferWidth,f.framebufferHeight,{format:kn,type:si,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),u=null,o=await s.requestReferenceSpace(a),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ke(ce){for(let ue=0;ue<ce.removed.length;ue++){const Le=ce.removed[ue],Se=L.indexOf(Le);Se>=0&&(L[Se]=null,F[Se].disconnect(Le))}for(let ue=0;ue<ce.added.length;ue++){const Le=ce.added[ue];let Se=L.indexOf(Le);if(Se===-1){for(let at=0;at<F.length;at++)if(at>=L.length){L.push(Le),Se=at;break}else if(L[at]===null){L[at]=Le,Se=at;break}if(Se===-1)break}const Ce=F[Se];Ce&&Ce.connect(Le)}}const pe=new K,Ae=new K;function Ne(ce,ue,Le){pe.setFromMatrixPosition(ue.matrixWorld),Ae.setFromMatrixPosition(Le.matrixWorld);const Se=pe.distanceTo(Ae),Ce=ue.projectionMatrix.elements,at=Le.projectionMatrix.elements,Tt=Ce[14]/(Ce[10]-1),$=Ce[14]/(Ce[10]+1),Fe=(Ce[9]+1)/Ce[5],Ee=(Ce[9]-1)/Ce[5],be=(Ce[8]-1)/Ce[0],Pe=(at[8]+1)/at[0],Oe=Tt*be,He=Tt*Pe,Qe=Se/(-be+Pe),gt=Qe*-be;if(ue.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),ce.translateX(gt),ce.translateZ(Qe),ce.matrixWorld.compose(ce.position,ce.quaternion,ce.scale),ce.matrixWorldInverse.copy(ce.matrixWorld).invert(),Ce[10]===-1)ce.projectionMatrix.copy(ue.projectionMatrix),ce.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{const St=Tt+Qe,k=$+Qe,C=Oe-gt,de=He+(Se-gt),G=Fe*$/k*St,me=Ee*$/k*St;ce.projectionMatrix.makePerspective(C,de,G,me,St,k),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert()}}function Je(ce,ue){ue===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(ue.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(s===null)return;let ue=ce.near,Le=ce.far;x.texture!==null&&(x.depthNear>0&&(ue=x.depthNear),x.depthFar>0&&(Le=x.depthFar)),te.near=R.near=A.near=ue,te.far=R.far=A.far=Le,(re!==te.near||fe!==te.far)&&(s.updateRenderState({depthNear:te.near,depthFar:te.far}),re=te.near,fe=te.far),te.layers.mask=ce.layers.mask|6,A.layers.mask=te.layers.mask&3,R.layers.mask=te.layers.mask&5;const Se=ce.parent,Ce=te.cameras;Je(te,Se);for(let at=0;at<Ce.length;at++)Je(Ce[at],Se);Ce.length===2?Ne(te,A,R):te.projectionMatrix.copy(A.projectionMatrix),Ie(ce,te,Se)};function Ie(ce,ue,Le){Le===null?ce.matrix.copy(ue.matrixWorld):(ce.matrix.copy(Le.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(ue.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(ue.projectionMatrix),ce.projectionMatrixInverse.copy(ue.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=qr*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return te},this.getFoveation=function(){if(!(d===null&&f===null))return h},this.setFoveation=function(ce){h=ce,d!==null&&(d.fixedFoveation=ce),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ce)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(te)},this.getCameraTexture=function(ce){return m[ce]};let We=null;function ot(ce,ue){if(l=ue.getViewerPose(u||o),p=ue,l!==null){const Le=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Se=!1;Le.length!==te.cameras.length&&(te.cameras.length=0,Se=!0);for(let $=0;$<Le.length;$++){const Fe=Le[$];let Ee=null;if(f!==null)Ee=f.getViewport(Fe);else{const Pe=c.getViewSubImage(d,Fe);Ee=Pe.viewport,$===0&&(e.setRenderTargetTextures(y,Pe.colorTexture,Pe.depthStencilTexture),e.setRenderTarget(y))}let be=Z[$];be===void 0&&(be=new $n,be.layers.enable($),be.viewport=new on,Z[$]=be),be.matrix.fromArray(Fe.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Fe.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),$===0&&(te.matrix.copy(be.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale)),Se===!0&&te.cameras.push(be)}const Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){c=n.getBinding();const $=c.getDepthInformation(Le[0]);$&&$.isValid&&$.texture&&x.init($,s.renderState)}if(Ce&&Ce.includes("camera-access")&&v){e.state.unbindTexture(),c=n.getBinding();for(let $=0;$<Le.length;$++){const Fe=Le[$].camera;if(Fe){let Ee=m[Fe];Ee||(Ee=new tu,m[Fe]=Ee);const be=c.getCameraImage(Fe);Ee.sourceTexture=be}}}}for(let Le=0;Le<F.length;Le++){const Se=L[Le],Ce=F[Le];Se!==null&&Ce!==void 0&&Ce.update(Se,ue,u||o)}We&&We(ce,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),p=null}const De=new qf;De.setAnimationLoop(ot),this.setAnimationLoop=function(ce){We=ce},this.dispose=function(){}}}const _s=new ri,d2=new jt;function p2(i,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,Sf(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,S,E,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),c(x,m)):m.isMeshPhongMaterial?(r(x,m),l(x,m)):m.isMeshStandardMaterial?(r(x,m),d(x,m),m.isMeshPhysicalMaterial&&f(x,m,y)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),v(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?h(x,m,S,E):m.isSpriteMaterial?u(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===wn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===wn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);const S=e.get(m),E=S.envMap,y=S.envMapRotation;E&&(x.envMap.value=E,_s.copy(y),_s.x*=-1,_s.y*=-1,_s.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),x.envMapRotation.value.setFromMatrix4(d2.makeRotationFromEuler(_s)),x.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function h(x,m,S,E){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*S,x.scale.value=E*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function u(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function l(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function c(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function d(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function f(x,m,S){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===wn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function v(x,m){const S=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function m2(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(S,E){const y=E.program;n.uniformBlockBinding(S,y)}function u(S,E){let y=s[S.id];y===void 0&&(p(S),y=l(S),s[S.id]=y,S.addEventListener("dispose",x));const F=E.program;n.updateUBOMapping(S,F);const L=e.render.frame;r[S.id]!==L&&(d(S),r[S.id]=L)}function l(S){const E=c();S.__bindingPointIndex=E;const y=i.createBuffer(),F=S.__size,L=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,F,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,y),y}function c(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const E=s[S.id],y=S.uniforms,F=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let L=0,q=y.length;L<q;L++){const U=Array.isArray(y[L])?y[L]:[y[L]];for(let A=0,R=U.length;A<R;A++){const Z=U[A];if(f(Z,L,A,F)===!0){const te=Z.__offset,re=Array.isArray(Z.value)?Z.value:[Z.value];let fe=0;for(let le=0;le<re.length;le++){const Me=re[le],ke=v(Me);typeof Me=="number"||typeof Me=="boolean"?(Z.__data[0]=Me,i.bufferSubData(i.UNIFORM_BUFFER,te+fe,Z.__data)):Me.isMatrix3?(Z.__data[0]=Me.elements[0],Z.__data[1]=Me.elements[1],Z.__data[2]=Me.elements[2],Z.__data[3]=0,Z.__data[4]=Me.elements[3],Z.__data[5]=Me.elements[4],Z.__data[6]=Me.elements[5],Z.__data[7]=0,Z.__data[8]=Me.elements[6],Z.__data[9]=Me.elements[7],Z.__data[10]=Me.elements[8],Z.__data[11]=0):(Me.toArray(Z.__data,fe),fe+=ke.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,te,Z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,E,y,F){const L=S.value,q=E+"_"+y;if(F[q]===void 0)return typeof L=="number"||typeof L=="boolean"?F[q]=L:F[q]=L.clone(),!0;{const U=F[q];if(typeof L=="number"||typeof L=="boolean"){if(U!==L)return F[q]=L,!0}else if(U.equals(L)===!1)return U.copy(L),!0}return!1}function p(S){const E=S.uniforms;let y=0;const F=16;for(let q=0,U=E.length;q<U;q++){const A=Array.isArray(E[q])?E[q]:[E[q]];for(let R=0,Z=A.length;R<Z;R++){const te=A[R],re=Array.isArray(te.value)?te.value:[te.value];for(let fe=0,le=re.length;fe<le;fe++){const Me=re[fe],ke=v(Me),pe=y%F,Ae=pe%ke.boundary,Ne=pe+Ae;y+=Ae,Ne!==0&&F-Ne<ke.storage&&(y+=F-Ne),te.__data=new Float32Array(ke.storage/Float32Array.BYTES_PER_ELEMENT),te.__offset=y,y+=ke.storage}}}const L=y%F;return L>0&&(y+=F-L),S.__size=y,S.__cache={},this}function v(S){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),E}function x(S){const E=S.target;E.removeEventListener("dispose",x);const y=o.indexOf(E.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(const S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:h,update:u,dispose:m}}class g2{constructor(e={}){const{canvas:t=gf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const p=new Uint32Array(4),v=new Int32Array(4);let x=null,m=null;const S=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let F=!1;this._outputColorSpace=nn;let L=0,q=0,U=null,A=-1,R=null;const Z=new on,te=new on;let re=null;const fe=new Et(0);let le=0,Me=t.width,ke=t.height,pe=1,Ae=null,Ne=null;const Je=new on(0,0,Me,ke),Ie=new on(0,0,Me,ke);let We=!1;const ot=new fl;let De=!1,ce=!1;const ue=new jt,Le=new K,Se=new on,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function Tt(){return U===null?pe:1}let $=n;function Fe(M,I){return t.getContext(M,I)}try{const M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",D,!1),t.addEventListener("webglcontextrestored",V,!1),t.addEventListener("webglcontextcreationerror",N,!1),$===null){const I="webgl2";if($=Fe(I,M),$===null)throw Fe(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Ee,be,Pe,Oe,He,Qe,gt,St,k,C,de,G,me,ie,Ve,b,z,H,P,B,se,Q,ae,g;function _(){Ee=new A1($),Ee.init(),Q=new $f($,Ee),be=new M1($,Ee,e,Q),Pe=new a2($,Ee),be.reversedDepthBuffer&&d&&Pe.buffers.depth.setReversed(!0),Oe=new P1($),He=new Yg,Qe=new l2($,Ee,Pe,He,be,Q,Oe),gt=new y1(y),St=new w1(y),k=new Np($),ae=new v1($,k),C=new R1($,k,Oe,ae),de=new I1($,C,k,Oe),P=new D1($,be,Qe),b=new S1(He),G=new jg(y,gt,St,Ee,be,ae,b),me=new p2(y,He),ie=new Jg,Ve=new n2(Ee),H=new x1(y,gt,St,Pe,de,f,h),z=new r2(y,de,be),g=new m2($,Oe,be,Pe),B=new _1($,Ee,Oe),se=new C1($,Ee,Oe),Oe.programs=G.programs,y.capabilities=be,y.extensions=Ee,y.properties=He,y.renderLists=ie,y.shadowMap=z,y.state=Pe,y.info=Oe}_();const T=new f2(y,$);this.xr=T,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){const M=Ee.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Ee.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(M){M!==void 0&&(pe=M,this.setSize(Me,ke,!1))},this.getSize=function(M){return M.set(Me,ke)},this.setSize=function(M,I,Y=!0){if(T.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Me=M,ke=I,t.width=Math.floor(M*pe),t.height=Math.floor(I*pe),Y===!0&&(t.style.width=M+"px",t.style.height=I+"px"),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(Me*pe,ke*pe).floor()},this.setDrawingBufferSize=function(M,I,Y){Me=M,ke=I,pe=Y,t.width=Math.floor(M*Y),t.height=Math.floor(I*Y),this.setViewport(0,0,M,I)},this.getCurrentViewport=function(M){return M.copy(Z)},this.getViewport=function(M){return M.copy(Je)},this.setViewport=function(M,I,Y,O){M.isVector4?Je.set(M.x,M.y,M.z,M.w):Je.set(M,I,Y,O),Pe.viewport(Z.copy(Je).multiplyScalar(pe).round())},this.getScissor=function(M){return M.copy(Ie)},this.setScissor=function(M,I,Y,O){M.isVector4?Ie.set(M.x,M.y,M.z,M.w):Ie.set(M,I,Y,O),Pe.scissor(te.copy(Ie).multiplyScalar(pe).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(M){Pe.setScissorTest(We=M)},this.setOpaqueSort=function(M){Ae=M},this.setTransparentSort=function(M){Ne=M},this.getClearColor=function(M){return M.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(M=!0,I=!0,Y=!0){let O=0;if(M){let w=!1;if(U!==null){const j=U.texture.format;w=j===ll||j===al||j===ol}if(w){const j=U.texture.type,J=j===si||j===rs||j===cr||j===Ps||j===il||j===sl,oe=H.getClearColor(),_e=H.getClearAlpha(),Te=oe.r,Be=oe.g,Re=oe.b;J?(p[0]=Te,p[1]=Be,p[2]=Re,p[3]=_e,$.clearBufferuiv($.COLOR,0,p)):(v[0]=Te,v[1]=Be,v[2]=Re,v[3]=_e,$.clearBufferiv($.COLOR,0,v))}else O|=$.COLOR_BUFFER_BIT}I&&(O|=$.DEPTH_BUFFER_BIT),Y&&(O|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",D,!1),t.removeEventListener("webglcontextrestored",V,!1),t.removeEventListener("webglcontextcreationerror",N,!1),H.dispose(),ie.dispose(),Ve.dispose(),He.dispose(),gt.dispose(),St.dispose(),de.dispose(),ae.dispose(),g.dispose(),G.dispose(),T.dispose(),T.removeEventListener("sessionstart",rt),T.removeEventListener("sessionend",Pt),ft.stop()};function D(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function V(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const M=Oe.autoReset,I=z.enabled,Y=z.autoUpdate,O=z.needsUpdate,w=z.type;_(),Oe.autoReset=M,z.enabled=I,z.autoUpdate=Y,z.needsUpdate=O,z.type=w}function N(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function X(M){const I=M.target;I.removeEventListener("dispose",X),W(I)}function W(M){ne(M),He.remove(M)}function ne(M){const I=He.get(M).programs;I!==void 0&&(I.forEach(function(Y){G.releaseProgram(Y)}),M.isShaderMaterial&&G.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,Y,O,w,j){I===null&&(I=Ce);const J=w.isMesh&&w.matrixWorld.determinant()<0,oe=xt(M,I,Y,O,w);Pe.setMaterial(O,J);let _e=Y.index,Te=1;if(O.wireframe===!0){if(_e=C.getWireframeAttribute(Y),_e===void 0)return;Te=2}const Be=Y.drawRange,Re=Y.attributes.position;let Ke=Be.start*Te,it=(Be.start+Be.count)*Te;j!==null&&(Ke=Math.max(Ke,j.start*Te),it=Math.min(it,(j.start+j.count)*Te)),_e!==null?(Ke=Math.max(Ke,0),it=Math.min(it,_e.count)):Re!=null&&(Ke=Math.max(Ke,0),it=Math.min(it,Re.count));const Ze=it-Ke;if(Ze<0||Ze===1/0)return;ae.setup(w,O,oe,Y,_e);let wt,yt=B;if(_e!==null&&(wt=k.get(_e),yt=se,yt.setIndex(wt)),w.isMesh)O.wireframe===!0?(Pe.setLineWidth(O.wireframeLinewidth*Tt()),yt.setMode($.LINES)):yt.setMode($.TRIANGLES);else if(w.isLine){let ht=O.linewidth;ht===void 0&&(ht=1),Pe.setLineWidth(ht*Tt()),w.isLineSegments?yt.setMode($.LINES):w.isLineLoop?yt.setMode($.LINE_LOOP):yt.setMode($.LINE_STRIP)}else w.isPoints?yt.setMode($.POINTS):w.isSprite&&yt.setMode($.TRIANGLES);if(w.isBatchedMesh)if(w._multiDrawInstances!==null)jr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount,w._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))yt.renderMultiDraw(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount);else{const ht=w._multiDrawStarts,bt=w._multiDrawCounts,ve=w._multiDrawCount,nt=_e?k.get(_e).bytesPerElement:1,dt=He.get(O).currentProgram.getUniforms();for(let Mt=0;Mt<ve;Mt++)dt.setValue($,"_gl_DrawID",Mt),yt.render(ht[Mt]/nt,bt[Mt])}else if(w.isInstancedMesh)yt.renderInstances(Ke,Ze,w.count);else if(Y.isInstancedBufferGeometry){const ht=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,bt=Math.min(Y.instanceCount,ht);yt.renderInstances(Ke,Ze,bt)}else yt.render(Ke,Ze)};function xe(M,I,Y){M.transparent===!0&&M.side===Kt&&M.forceSinglePass===!1?(M.side=wn,M.needsUpdate=!0,et(M,I,Y),M.side=Ai,M.needsUpdate=!0,et(M,I,Y),M.side=Kt):et(M,I,Y)}this.compile=function(M,I,Y=null){Y===null&&(Y=M),m=Ve.get(Y),m.init(I),E.push(m),Y.traverseVisible(function(w){w.isLight&&w.layers.test(I.layers)&&(m.pushLight(w),w.castShadow&&m.pushShadow(w))}),M!==Y&&M.traverseVisible(function(w){w.isLight&&w.layers.test(I.layers)&&(m.pushLight(w),w.castShadow&&m.pushShadow(w))}),m.setupLights();const O=new Set;return M.traverse(function(w){if(!(w.isMesh||w.isPoints||w.isLine||w.isSprite))return;const j=w.material;if(j)if(Array.isArray(j))for(let J=0;J<j.length;J++){const oe=j[J];xe(oe,Y,w),O.add(oe)}else xe(j,Y,w),O.add(j)}),m=E.pop(),O},this.compileAsync=function(M,I,Y=null){const O=this.compile(M,I,Y);return new Promise(w=>{function j(){if(O.forEach(function(J){He.get(J).currentProgram.isReady()&&O.delete(J)}),O.size===0){w(M);return}setTimeout(j,10)}Ee.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let we=null;function Ge(M){we&&we(M)}function rt(){ft.stop()}function Pt(){ft.start()}const ft=new qf;ft.setAnimationLoop(Ge),typeof self<"u"&&ft.setContext(self),this.setAnimationLoop=function(M){we=M,T.setAnimationLoop(M),M===null?ft.stop():ft.start()},T.addEventListener("sessionstart",rt),T.addEventListener("sessionend",Pt),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),T.enabled===!0&&T.isPresenting===!0&&(T.cameraAutoUpdate===!0&&T.updateCamera(I),I=T.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,I,U),m=Ve.get(M,E.length),m.init(I),E.push(m),ue.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),ot.setFromProjectionMatrix(ue,mi,I.reversedDepth),ce=this.localClippingEnabled,De=b.init(this.clippingPlanes,ce),x=ie.get(M,S.length),x.init(),S.push(x),T.enabled===!0&&T.isPresenting===!0){const j=y.xr.getDepthSensingMesh();j!==null&&st(j,I,-1/0,y.sortObjects)}st(M,I,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(Ae,Ne),at=T.enabled===!1||T.isPresenting===!1||T.hasDepthSensing()===!1,at&&H.addToRenderList(x,M),this.info.render.frame++,De===!0&&b.beginShadows();const Y=m.state.shadowsArray;z.render(Y,M,I),De===!0&&b.endShadows(),this.info.autoReset===!0&&this.info.reset();const O=x.opaque,w=x.transmissive;if(m.setupLights(),I.isArrayCamera){const j=I.cameras;if(w.length>0)for(let J=0,oe=j.length;J<oe;J++){const _e=j[J];he(O,w,M,_e)}at&&H.render(M);for(let J=0,oe=j.length;J<oe;J++){const _e=j[J];zt(x,M,_e,_e.viewport)}}else w.length>0&&he(O,w,M,I),at&&H.render(M),zt(x,M,I);U!==null&&q===0&&(Qe.updateMultisampleRenderTarget(U),Qe.updateRenderTargetMipmap(U)),M.isScene===!0&&M.onAfterRender(y,M,I),ae.resetDefaultState(),A=-1,R=null,E.pop(),E.length>0?(m=E[E.length-1],De===!0&&b.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function st(M,I,Y,O){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)Y=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)m.pushLight(M),M.castShadow&&m.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||ot.intersectsSprite(M)){O&&Se.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ue);const J=de.update(M),oe=M.material;oe.visible&&x.push(M,J,oe,Y,Se.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||ot.intersectsObject(M))){const J=de.update(M),oe=M.material;if(O&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Se.copy(M.boundingSphere.center)):(J.boundingSphere===null&&J.computeBoundingSphere(),Se.copy(J.boundingSphere.center)),Se.applyMatrix4(M.matrixWorld).applyMatrix4(ue)),Array.isArray(oe)){const _e=J.groups;for(let Te=0,Be=_e.length;Te<Be;Te++){const Re=_e[Te],Ke=oe[Re.materialIndex];Ke&&Ke.visible&&x.push(M,J,Ke,Y,Se.z,Re)}}else oe.visible&&x.push(M,J,oe,Y,Se.z,null)}}const j=M.children;for(let J=0,oe=j.length;J<oe;J++)st(j[J],I,Y,O)}function zt(M,I,Y,O){const w=M.opaque,j=M.transmissive,J=M.transparent;m.setupLightsView(Y),De===!0&&b.setGlobalState(y.clippingPlanes,Y),O&&Pe.viewport(Z.copy(O)),w.length>0&&tt(w,I,Y),j.length>0&&tt(j,I,Y),J.length>0&&tt(J,I,Y),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function he(M,I,Y,O){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[O.id]===void 0&&(m.state.transmissionRenderTarget[O.id]=new Nn(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?ei:si,minFilter:Vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));const j=m.state.transmissionRenderTarget[O.id],J=O.viewport||Z;j.setSize(J.z*y.transmissionResolutionScale,J.w*y.transmissionResolutionScale);const oe=y.getRenderTarget(),_e=y.getActiveCubeFace(),Te=y.getActiveMipmapLevel();y.setRenderTarget(j),y.getClearColor(fe),le=y.getClearAlpha(),le<1&&y.setClearColor(16777215,.5),y.clear(),at&&H.render(Y);const Be=y.toneMapping;y.toneMapping=Hi;const Re=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),m.setupLightsView(O),De===!0&&b.setGlobalState(y.clippingPlanes,O),tt(M,Y,O),Qe.updateMultisampleRenderTarget(j),Qe.updateRenderTargetMipmap(j),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let it=0,Ze=I.length;it<Ze;it++){const wt=I[it],yt=wt.object,ht=wt.geometry,bt=wt.material,ve=wt.group;if(bt.side===Kt&&yt.layers.test(O.layers)){const nt=bt.side;bt.side=wn,bt.needsUpdate=!0,ct(yt,Y,O,ht,bt,ve),bt.side=nt,bt.needsUpdate=!0,Ke=!0}}Ke===!0&&(Qe.updateMultisampleRenderTarget(j),Qe.updateRenderTargetMipmap(j))}y.setRenderTarget(oe,_e,Te),y.setClearColor(fe,le),Re!==void 0&&(O.viewport=Re),y.toneMapping=Be}function tt(M,I,Y){const O=I.isScene===!0?I.overrideMaterial:null;for(let w=0,j=M.length;w<j;w++){const J=M[w],oe=J.object,_e=J.geometry,Te=J.group;let Be=J.material;Be.allowOverride===!0&&O!==null&&(Be=O),oe.layers.test(Y.layers)&&ct(oe,I,Y,_e,Be,Te)}}function ct(M,I,Y,O,w,j){M.onBeforeRender(y,I,Y,O,w,j),M.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),w.onBeforeRender(y,I,Y,O,M,j),w.transparent===!0&&w.side===Kt&&w.forceSinglePass===!1?(w.side=wn,w.needsUpdate=!0,y.renderBufferDirect(Y,I,O,w,M,j),w.side=Ai,w.needsUpdate=!0,y.renderBufferDirect(Y,I,O,w,M,j),w.side=Kt):y.renderBufferDirect(Y,I,O,w,M,j),M.onAfterRender(y,I,Y,O,w,j)}function et(M,I,Y){I.isScene!==!0&&(I=Ce);const O=He.get(M),w=m.state.lights,j=m.state.shadowsArray,J=w.state.version,oe=G.getParameters(M,w.state,j,I,Y),_e=G.getProgramCacheKey(oe);let Te=O.programs;O.environment=M.isMeshStandardMaterial?I.environment:null,O.fog=I.fog,O.envMap=(M.isMeshStandardMaterial?St:gt).get(M.envMap||O.environment),O.envMapRotation=O.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,Te===void 0&&(M.addEventListener("dispose",X),Te=new Map,O.programs=Te);let Be=Te.get(_e);if(Be!==void 0){if(O.currentProgram===Be&&O.lightsStateVersion===J)return je(M,oe),Be}else oe.uniforms=G.getUniforms(M),M.onBeforeCompile(oe,y),Be=G.acquireProgram(oe,_e),Te.set(_e,Be),O.uniforms=oe.uniforms;const Re=O.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Re.clippingPlanes=b.uniform),je(M,oe),O.needsLights=ye(M),O.lightsStateVersion=J,O.needsLights&&(Re.ambientLightColor.value=w.state.ambient,Re.lightProbe.value=w.state.probe,Re.directionalLights.value=w.state.directional,Re.directionalLightShadows.value=w.state.directionalShadow,Re.spotLights.value=w.state.spot,Re.spotLightShadows.value=w.state.spotShadow,Re.rectAreaLights.value=w.state.rectArea,Re.ltc_1.value=w.state.rectAreaLTC1,Re.ltc_2.value=w.state.rectAreaLTC2,Re.pointLights.value=w.state.point,Re.pointLightShadows.value=w.state.pointShadow,Re.hemisphereLights.value=w.state.hemi,Re.directionalShadowMap.value=w.state.directionalShadowMap,Re.directionalShadowMatrix.value=w.state.directionalShadowMatrix,Re.spotShadowMap.value=w.state.spotShadowMap,Re.spotLightMatrix.value=w.state.spotLightMatrix,Re.spotLightMap.value=w.state.spotLightMap,Re.pointShadowMap.value=w.state.pointShadowMap,Re.pointShadowMatrix.value=w.state.pointShadowMatrix),O.currentProgram=Be,O.uniformsList=null,Be}function lt(M){if(M.uniformsList===null){const I=M.currentProgram.getUniforms();M.uniformsList=Qo.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function je(M,I){const Y=He.get(M);Y.outputColorSpace=I.outputColorSpace,Y.batching=I.batching,Y.batchingColor=I.batchingColor,Y.instancing=I.instancing,Y.instancingColor=I.instancingColor,Y.instancingMorph=I.instancingMorph,Y.skinning=I.skinning,Y.morphTargets=I.morphTargets,Y.morphNormals=I.morphNormals,Y.morphColors=I.morphColors,Y.morphTargetsCount=I.morphTargetsCount,Y.numClippingPlanes=I.numClippingPlanes,Y.numIntersection=I.numClipIntersection,Y.vertexAlphas=I.vertexAlphas,Y.vertexTangents=I.vertexTangents,Y.toneMapping=I.toneMapping}function xt(M,I,Y,O,w){I.isScene!==!0&&(I=Ce),Qe.resetTextureUnits();const j=I.fog,J=O.isMeshStandardMaterial?I.environment:null,oe=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:os,_e=(O.isMeshStandardMaterial?St:gt).get(O.envMap||J),Te=O.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Be=!!Y.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Re=!!Y.morphAttributes.position,Ke=!!Y.morphAttributes.normal,it=!!Y.morphAttributes.color;let Ze=Hi;O.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ze=y.toneMapping);const wt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,yt=wt!==void 0?wt.length:0,ht=He.get(O),bt=m.state.lights;if(De===!0&&(ce===!0||M!==R)){const Vt=M===R&&O.id===A;b.setState(O,M,Vt)}let ve=!1;O.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==bt.state.version||ht.outputColorSpace!==oe||w.isBatchedMesh&&ht.batching===!1||!w.isBatchedMesh&&ht.batching===!0||w.isBatchedMesh&&ht.batchingColor===!0&&w.colorTexture===null||w.isBatchedMesh&&ht.batchingColor===!1&&w.colorTexture!==null||w.isInstancedMesh&&ht.instancing===!1||!w.isInstancedMesh&&ht.instancing===!0||w.isSkinnedMesh&&ht.skinning===!1||!w.isSkinnedMesh&&ht.skinning===!0||w.isInstancedMesh&&ht.instancingColor===!0&&w.instanceColor===null||w.isInstancedMesh&&ht.instancingColor===!1&&w.instanceColor!==null||w.isInstancedMesh&&ht.instancingMorph===!0&&w.morphTexture===null||w.isInstancedMesh&&ht.instancingMorph===!1&&w.morphTexture!==null||ht.envMap!==_e||O.fog===!0&&ht.fog!==j||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==b.numPlanes||ht.numIntersection!==b.numIntersection)||ht.vertexAlphas!==Te||ht.vertexTangents!==Be||ht.morphTargets!==Re||ht.morphNormals!==Ke||ht.morphColors!==it||ht.toneMapping!==Ze||ht.morphTargetsCount!==yt)&&(ve=!0):(ve=!0,ht.__version=O.version);let nt=ht.currentProgram;ve===!0&&(nt=et(O,I,w));let dt=!1,Mt=!1,pt=!1;const Dt=nt.getUniforms(),Rt=ht.uniforms;if(Pe.useProgram(nt.program)&&(dt=!0,Mt=!0,pt=!0),O.id!==A&&(A=O.id,Mt=!0),dt||R!==M){Pe.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Dt.setValue($,"projectionMatrix",M.projectionMatrix),Dt.setValue($,"viewMatrix",M.matrixWorldInverse);const Xt=Dt.map.cameraPosition;Xt!==void 0&&Xt.setValue($,Le.setFromMatrixPosition(M.matrixWorld)),be.logarithmicDepthBuffer&&Dt.setValue($,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Dt.setValue($,"isOrthographic",M.isOrthographicCamera===!0),R!==M&&(R=M,Mt=!0,pt=!0)}if(w.isSkinnedMesh){Dt.setOptional($,w,"bindMatrix"),Dt.setOptional($,w,"bindMatrixInverse");const Vt=w.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),Dt.setValue($,"boneTexture",Vt.boneTexture,Qe))}w.isBatchedMesh&&(Dt.setOptional($,w,"batchingTexture"),Dt.setValue($,"batchingTexture",w._matricesTexture,Qe),Dt.setOptional($,w,"batchingIdTexture"),Dt.setValue($,"batchingIdTexture",w._indirectTexture,Qe),Dt.setOptional($,w,"batchingColorTexture"),w._colorsTexture!==null&&Dt.setValue($,"batchingColorTexture",w._colorsTexture,Qe));const Wt=Y.morphAttributes;if((Wt.position!==void 0||Wt.normal!==void 0||Wt.color!==void 0)&&P.update(w,Y,nt),(Mt||ht.receiveShadow!==w.receiveShadow)&&(ht.receiveShadow=w.receiveShadow,Dt.setValue($,"receiveShadow",w.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(Rt.envMap.value=_e,Rt.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&I.environment!==null&&(Rt.envMapIntensity.value=I.environmentIntensity),Mt&&(Dt.setValue($,"toneMappingExposure",y.toneMappingExposure),ht.needsLights&&$e(Rt,pt),j&&O.fog===!0&&me.refreshFogUniforms(Rt,j),me.refreshMaterialUniforms(Rt,O,pe,ke,m.state.transmissionRenderTarget[M.id]),Qo.upload($,lt(ht),Rt,Qe)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Qo.upload($,lt(ht),Rt,Qe),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Dt.setValue($,"center",w.center),Dt.setValue($,"modelViewMatrix",w.modelViewMatrix),Dt.setValue($,"normalMatrix",w.normalMatrix),Dt.setValue($,"modelMatrix",w.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){const Vt=O.uniformsGroups;for(let Xt=0,qt=Vt.length;Xt<qt;Xt++){const en=Vt[Xt];g.update(en,nt),g.bind(en,nt)}}return nt}function $e(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function ye(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(M,I,Y){const O=He.get(M);O.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),He.get(M.texture).__webglTexture=I,He.get(M.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:Y,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,I){const Y=He.get(M);Y.__webglFramebuffer=I,Y.__useDefaultFramebuffer=I===void 0};const ge=$.createFramebuffer();this.setRenderTarget=function(M,I=0,Y=0){U=M,L=I,q=Y;let O=!0,w=null,j=!1,J=!1;if(M){const _e=He.get(M);if(_e.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer($.FRAMEBUFFER,null),O=!1;else if(_e.__webglFramebuffer===void 0)Qe.setupRenderTarget(M);else if(_e.__hasExternalTextures)Qe.rebindTextures(M,He.get(M.texture).__webglTexture,He.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Re=M.depthTexture;if(_e.__boundDepthTexture!==Re){if(Re!==null&&He.has(Re)&&(M.width!==Re.image.width||M.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(M)}}const Te=M.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(J=!0);const Be=He.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Be[I])?w=Be[I][Y]:w=Be[I],j=!0):M.samples>0&&Qe.useMultisampledRTT(M)===!1?w=He.get(M).__webglMultisampledFramebuffer:Array.isArray(Be)?w=Be[Y]:w=Be,Z.copy(M.viewport),te.copy(M.scissor),re=M.scissorTest}else Z.copy(Je).multiplyScalar(pe).floor(),te.copy(Ie).multiplyScalar(pe).floor(),re=We;if(Y!==0&&(w=ge),Pe.bindFramebuffer($.FRAMEBUFFER,w)&&O&&Pe.drawBuffers(M,w),Pe.viewport(Z),Pe.scissor(te),Pe.setScissorTest(re),j){const _e=He.get(M.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+I,_e.__webglTexture,Y)}else if(J){const _e=I;for(let Te=0;Te<M.textures.length;Te++){const Be=He.get(M.textures[Te]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Te,Be.__webglTexture,Y,_e)}}else if(M!==null&&Y!==0){const _e=He.get(M.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,_e.__webglTexture,Y)}A=-1},this.readRenderTargetPixels=function(M,I,Y,O,w,j,J,oe=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=He.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&J!==void 0&&(_e=_e[J]),_e){Pe.bindFramebuffer($.FRAMEBUFFER,_e);try{const Te=M.textures[oe],Be=Te.format,Re=Te.type;if(!be.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-O&&Y>=0&&Y<=M.height-w&&(M.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+oe),$.readPixels(I,Y,O,w,Q.convert(Be),Q.convert(Re),j))}finally{const Te=U!==null?He.get(U).__webglFramebuffer:null;Pe.bindFramebuffer($.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(M,I,Y,O,w,j,J,oe=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=He.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&J!==void 0&&(_e=_e[J]),_e)if(I>=0&&I<=M.width-O&&Y>=0&&Y<=M.height-w){Pe.bindFramebuffer($.FRAMEBUFFER,_e);const Te=M.textures[oe],Be=Te.format,Re=Te.type;if(!be.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Ke),$.bufferData($.PIXEL_PACK_BUFFER,j.byteLength,$.STREAM_READ),M.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+oe),$.readPixels(I,Y,O,w,Q.convert(Be),Q.convert(Re),0);const it=U!==null?He.get(U).__webglFramebuffer:null;Pe.bindFramebuffer($.FRAMEBUFFER,it);const Ze=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Ad($,Ze,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Ke),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,j),$.deleteBuffer(Ke),$.deleteSync(Ze),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,I=null,Y=0){const O=Math.pow(2,-Y),w=Math.floor(M.image.width*O),j=Math.floor(M.image.height*O),J=I!==null?I.x:0,oe=I!==null?I.y:0;Qe.setTexture2D(M,0),$.copyTexSubImage2D($.TEXTURE_2D,Y,0,0,J,oe,w,j),Pe.unbindTexture()};const Ue=$.createFramebuffer(),ee=$.createFramebuffer();this.copyTextureToTexture=function(M,I,Y=null,O=null,w=0,j=null){j===null&&(w!==0?(jr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),j=w,w=0):j=0);let J,oe,_e,Te,Be,Re,Ke,it,Ze;const wt=M.isCompressedTexture?M.mipmaps[j]:M.image;if(Y!==null)J=Y.max.x-Y.min.x,oe=Y.max.y-Y.min.y,_e=Y.isBox3?Y.max.z-Y.min.z:1,Te=Y.min.x,Be=Y.min.y,Re=Y.isBox3?Y.min.z:0;else{const Wt=Math.pow(2,-w);J=Math.floor(wt.width*Wt),oe=Math.floor(wt.height*Wt),M.isDataArrayTexture?_e=wt.depth:M.isData3DTexture?_e=Math.floor(wt.depth*Wt):_e=1,Te=0,Be=0,Re=0}O!==null?(Ke=O.x,it=O.y,Ze=O.z):(Ke=0,it=0,Ze=0);const yt=Q.convert(I.format),ht=Q.convert(I.type);let bt;I.isData3DTexture?(Qe.setTexture3D(I,0),bt=$.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Qe.setTexture2DArray(I,0),bt=$.TEXTURE_2D_ARRAY):(Qe.setTexture2D(I,0),bt=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,I.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,I.unpackAlignment);const ve=$.getParameter($.UNPACK_ROW_LENGTH),nt=$.getParameter($.UNPACK_IMAGE_HEIGHT),dt=$.getParameter($.UNPACK_SKIP_PIXELS),Mt=$.getParameter($.UNPACK_SKIP_ROWS),pt=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,wt.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,wt.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,Te),$.pixelStorei($.UNPACK_SKIP_ROWS,Be),$.pixelStorei($.UNPACK_SKIP_IMAGES,Re);const Dt=M.isDataArrayTexture||M.isData3DTexture,Rt=I.isDataArrayTexture||I.isData3DTexture;if(M.isDepthTexture){const Wt=He.get(M),Vt=He.get(I),Xt=He.get(Wt.__renderTarget),qt=He.get(Vt.__renderTarget);Pe.bindFramebuffer($.READ_FRAMEBUFFER,Xt.__webglFramebuffer),Pe.bindFramebuffer($.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let en=0;en<_e;en++)Dt&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,He.get(M).__webglTexture,w,Re+en),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,He.get(I).__webglTexture,j,Ze+en)),$.blitFramebuffer(Te,Be,J,oe,Ke,it,J,oe,$.DEPTH_BUFFER_BIT,$.NEAREST);Pe.bindFramebuffer($.READ_FRAMEBUFFER,null),Pe.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(w!==0||M.isRenderTargetTexture||He.has(M)){const Wt=He.get(M),Vt=He.get(I);Pe.bindFramebuffer($.READ_FRAMEBUFFER,Ue),Pe.bindFramebuffer($.DRAW_FRAMEBUFFER,ee);for(let Xt=0;Xt<_e;Xt++)Dt?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Wt.__webglTexture,w,Re+Xt):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Wt.__webglTexture,w),Rt?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Vt.__webglTexture,j,Ze+Xt):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Vt.__webglTexture,j),w!==0?$.blitFramebuffer(Te,Be,J,oe,Ke,it,J,oe,$.COLOR_BUFFER_BIT,$.NEAREST):Rt?$.copyTexSubImage3D(bt,j,Ke,it,Ze+Xt,Te,Be,J,oe):$.copyTexSubImage2D(bt,j,Ke,it,Te,Be,J,oe);Pe.bindFramebuffer($.READ_FRAMEBUFFER,null),Pe.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Rt?M.isDataTexture||M.isData3DTexture?$.texSubImage3D(bt,j,Ke,it,Ze,J,oe,_e,yt,ht,wt.data):I.isCompressedArrayTexture?$.compressedTexSubImage3D(bt,j,Ke,it,Ze,J,oe,_e,yt,wt.data):$.texSubImage3D(bt,j,Ke,it,Ze,J,oe,_e,yt,ht,wt):M.isDataTexture?$.texSubImage2D($.TEXTURE_2D,j,Ke,it,J,oe,yt,ht,wt.data):M.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,j,Ke,it,wt.width,wt.height,yt,wt.data):$.texSubImage2D($.TEXTURE_2D,j,Ke,it,J,oe,yt,ht,wt);$.pixelStorei($.UNPACK_ROW_LENGTH,ve),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,nt),$.pixelStorei($.UNPACK_SKIP_PIXELS,dt),$.pixelStorei($.UNPACK_SKIP_ROWS,Mt),$.pixelStorei($.UNPACK_SKIP_IMAGES,pt),j===0&&I.generateMipmaps&&$.generateMipmap(bt),Pe.unbindTexture()},this.initRenderTarget=function(M){He.get(M).__webglFramebuffer===void 0&&Qe.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Qe.setTextureCube(M,0):M.isData3DTexture?Qe.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Qe.setTexture2DArray(M,0):Qe.setTexture2D(M,0),Pe.unbindTexture()},this.resetState=function(){L=0,q=0,U=null,Pe.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Yt._getUnpackColorSpace()}}const x2=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:tl,AddEquation:ni,AddOperation:tf,AdditiveBlending:ta,AgXToneMapping:Nc,AlphaFormat:Hc,AlwaysCompare:df,AlwaysDepth:aa,AlwaysStencilFunc:xc,ArcCurve:Pf,ArrayCamera:Wf,BackSide:wn,BasicDepthPacking:sf,Box3:xi,BoxGeometry:oi,BoxHelper:Lp,BufferAttribute:Rn,BufferGeometry:Ht,ByteType:Bc,Camera:$c,CanvasTexture:Tn,CapsuleGeometry:nu,CatmullRomCurve3:ml,CineonToneMapping:Uc,CircleGeometry:or,ClampToEdgeWrapping:ss,Clock:Xf,Color:Et,ColorManagement:Yt,ConeGeometry:is,ConstantAlphaFactor:Kh,ConstantColorFactor:Jh,Controls:Up,CubeCamera:yf,CubeReflectionMapping:Rs,CubeRefractionMapping:Cs,CubeTexture:Kc,CubeUVReflectionMapping:Qr,CubicBezierCurve:su,CubicBezierCurve3:Df,CullFaceBack:pc,CullFaceFront:Bh,CullFaceNone:Oh,Curve:_i,CurvePath:Lf,CustomBlending:Dc,CustomToneMapping:zc,CylinderGeometry:ln,Data3DTexture:_f,DataArrayTexture:Yc,DataTexture:vr,DepthFormat:ur,DepthStencilFormat:Ds,DepthTexture:dl,DirectionalLight:Cp,DoubleSide:Kt,DstAlphaFactor:sa,DstColorFactor:ra,DynamicDrawUsage:pf,EdgesGeometry:$d,EllipseCurve:pl,EqualCompare:cf,EqualDepth:ca,EquirectangularReflectionMapping:Hr,EquirectangularRefractionMapping:da,Euler:ri,EventDispatcher:as,ExternalTexture:tu,ExtrudeGeometry:Gi,Float32BufferAttribute:Ct,FloatType:ii,Fog:Qc,FogExp2:hl,FrontSide:Ai,Frustum:fl,GLSL3:vc,GreaterCompare:uf,GreaterDepth:ha,GreaterEqualCompare:ff,GreaterEqualDepth:ua,GridHelper:Ip,Group:At,HalfFloatType:ei,HemisphereLight:wp,IcosahedronGeometry:ar,ImageUtils:xf,InstancedBufferAttribute:_c,InstancedMesh:xn,IntType:nl,InterleavedBuffer:Tf,InterleavedBufferAttribute:Yr,KeepStencilOp:Ss,Layers:ul,LessCompare:lf,LessDepth:la,LessEqualCompare:qc,LessEqualDepth:As,Light:xl,Line:Rf,LineBasicMaterial:Is,LineCurve:ru,LineCurve3:If,LineSegments:dr,LinearFilter:Qn,LinearMipmapLinearFilter:Vi,LinearMipmapNearestFilter:$o,LinearSRGBColorSpace:os,LinearToneMapping:Ic,LinearTransfer:Wr,MOUSE:cd,Material:vi,MathUtils:hr,Matrix3:Ft,Matrix4:jt,MaxEquation:Hh,Mesh:Ye,MeshBasicMaterial:bn,MeshDepthMaterial:Vf,MeshDistanceMaterial:Gf,MeshLambertMaterial:kf,MeshNormalMaterial:Bf,MeshPhysicalMaterial:Kn,MeshStandardMaterial:rn,MinEquation:Gh,MirroredRepeatWrapping:pa,MixOperation:ef,MultiplyBlending:gc,MultiplyOperation:el,NearestFilter:Ln,NearestMipmapLinearFilter:Lr,NearestMipmapNearestFilter:nf,NeutralToneMapping:Fc,NeverCompare:af,NeverDepth:oa,NoBlending:En,NoColorSpace:ki,NoToneMapping:Hi,NormalBlending:Ts,NotEqualCompare:hf,NotEqualDepth:fa,Object3D:Qt,ObjectSpaceNormalMap:of,OctahedronGeometry:cu,OneFactor:Wh,OneMinusConstantAlphaFactor:Qh,OneMinusConstantColorFactor:$h,OneMinusDstAlphaFactor:jh,OneMinusDstColorFactor:Yh,OneMinusSrcAlphaFactor:ia,OneMinusSrcColorFactor:qh,OrthographicCamera:_l,PCFShadowMap:Cc,PCFSoftShadowMap:Pc,PMREMGenerator:Za,Path:Ya,PerspectiveCamera:$n,Plane:ns,PlaneGeometry:vn,PointLight:vl,Points:Cf,PointsMaterial:eu,PolyhedronGeometry:no,QuadraticBezierCurve:ou,QuadraticBezierCurve3:au,Quaternion:xr,RED_GREEN_RGTC2_Format:Va,RED_RGTC1_Format:Ba,REVISION:"180",RGBADepthPacking:rf,RGBAFormat:kn,RGBAIntegerFormat:ll,RGBA_ASTC_10x10_Format:La,RGBA_ASTC_10x5_Format:Pa,RGBA_ASTC_10x6_Format:Da,RGBA_ASTC_10x8_Format:Ia,RGBA_ASTC_12x10_Format:Ua,RGBA_ASTC_12x12_Format:za,RGBA_ASTC_4x4_Format:ya,RGBA_ASTC_5x4_Format:Ea,RGBA_ASTC_5x5_Format:ba,RGBA_ASTC_6x5_Format:Ta,RGBA_ASTC_6x6_Format:wa,RGBA_ASTC_8x5_Format:Aa,RGBA_ASTC_8x6_Format:Ra,RGBA_ASTC_8x8_Format:Ca,RGBA_BPTC_Format:Na,RGBA_ETC2_EAC_Format:Sa,RGBA_PVRTC_2BPPV1_Format:va,RGBA_PVRTC_4BPPV1_Format:xa,RGBA_S3TC_DXT1_Format:Fr,RGBA_S3TC_DXT3_Format:Or,RGBA_S3TC_DXT5_Format:Br,RGBFormat:Wc,RGB_BPTC_SIGNED_Format:Fa,RGB_BPTC_UNSIGNED_Format:Oa,RGB_ETC1_Format:_a,RGB_ETC2_Format:Ma,RGB_PVRTC_2BPPV1_Format:ga,RGB_PVRTC_4BPPV1_Format:ma,RGB_S3TC_DXT1_Format:Nr,RGFormat:Xc,RGIntegerFormat:al,RawShaderMaterial:Of,Ray:to,Raycaster:Pp,RedFormat:rl,RedIntegerFormat:ol,ReinhardToneMapping:Lc,RenderTarget:vf,RepeatWrapping:Fn,ReverseSubtractEquation:Vh,RingGeometry:mr,SIGNED_RED_GREEN_RGTC2_Format:Ga,SIGNED_RED_RGTC1_Format:ka,SRGBColorSpace:nn,SRGBTransfer:tn,Scene:bf,ShaderChunk:Bt,ShaderLib:fi,ShaderMaterial:dn,Shape:bi,ShapeGeometry:gl,ShapeUtils:Ti,ShortType:kc,Source:cl,Sphere:ls,SphereGeometry:Jn,Spherical:Dp,SplineCurve:lu,Sprite:qd,SpriteMaterial:wf,SrcAlphaFactor:na,SrcAlphaSaturateFactor:Zh,SrcColorFactor:Xh,StaticDrawUsage:Ha,SubtractEquation:kh,SubtractiveBlending:mc,TOUCH:ud,TangentSpaceNormalMap:eo,Texture:An,TorusGeometry:Kr,Triangle:Bn,TubeGeometry:io,UVMapping:Oc,Uint16BufferAttribute:Zc,Uint32BufferAttribute:Jc,UniformsLib:mt,UniformsUtils:pi,UnsignedByteType:si,UnsignedInt101111Type:Gc,UnsignedInt248Type:Ps,UnsignedInt5999Type:Vc,UnsignedIntType:rs,UnsignedShort4444Type:il,UnsignedShort5551Type:sl,UnsignedShortType:cr,VSMShadowMap:yi,Vector2:qe,Vector3:K,Vector4:on,WebGLCoordinateSystem:mi,WebGLCubeRenderTarget:Ef,WebGLRenderTarget:Nn,WebGLRenderer:g2,WebGLUtils:$f,WebGPUCoordinateSystem:Xr,WebXRController:Ko,ZeroFactor:tr,createCanvasElement:gf},Symbol.toStringTag,{value:"Module"})),Tc=56,wc=38,v2=3.8,_2=(i=Tc,e=wc)=>({x:i/Tc,z:e/wc});function M2(){const i=[],e=[],t=[],n=[],s=new Set,r=(u,l,c,d,f,p,v,x,m)=>Object.freeze({id:u,label:l,x0:c,x1:d,z0:f,z1:p,pcs:v,side:x,kind:m});for(let u=0;u<5;u++){let l=-13.7+5.8*u,c=-13.7+5.8*(u+1);i.push(r("N"+(u+1),"Aula "+(u+1),l,c,-14.5,-6.5,4,"upper","classroom"),r("S"+(u+1),"Aula "+(u+6),l,c,6.5,14.5,4,"lower","classroom"))}e.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function o(u,l,c,d,f){const p=[u,l,c,d,f].map(v=>typeof v=="number"?v.toFixed(6):v).join(":");s.has(p)||(s.add(p),t.push(Object.freeze({axis:u,x0:l,z0:c,x1:d,z1:f})))}for(const u of[...i,...e]){const{x0:l,x1:c,z0:d,z1:f,side:p}=u,v=(l+c)/2,x=p==="upper"?f:d,m=p==="upper"?d:f;o("z",l,m,c,m),o("x",l,d,l,f),o("x",c,d,c,f),o("z",l,x,v-.72,x),o("z",v+.72,x,c,x),n.push(Object.freeze({id:(u.kind==="bathroom"?"bano-":"aula-")+u.id,label:u.label,x:v,z:x,side:"z",roomSide:p,kind:u.kind}))}const a=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],h=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(e),walls:Object.freeze(t),doors:Object.freeze(n),stairs:Object.freeze(a.map(Object.freeze)),elevators:Object.freeze(h.map(Object.freeze))}}const Mr=M2(),Kf=Mr.rooms,S2=Mr.bathrooms,y2=Mr.walls,E2=Mr.doors,b2=Mr.stairs,hu=Mr.elevators;hu[0];function T2(){const i=[],e=[],t=[],n=[],s=new Set;function r(f,p,v,x,m){const S=[f,p,v,x,m].join(":");s.has(S)||(s.add(S),n.push({axis:f,x0:p,z0:v,x1:x,z1:m}))}const o=Object.freeze({w:1.9,A:{x0:-10.2,x1:-8.3,zStart:-2.45},B:{z0:-6.4,z1:-4.5,xEnd:-13.3},C:{x0:-13.3,x1:-11.4},D:{z0:-10.2,z1:-8.3,xEnd:-19.8},back:-15.3,divider:-15.4,left:-21.2,right:-8}),a=o.D.z0,h=[{id:"S110",label:"Laboratorio 110",sign:"LAB. 110",x0:o.divider,x1:o.right,doorX:(o.C.x0+o.C.x1)/2,aforo:25},{id:"S210",label:"Salón 210",sign:"SALÓN 210",x0:o.left,x1:o.divider,doorX:-18,aforo:20}];for(const f of h)i.push({id:f.id,label:f.label,x0:f.x0,x1:f.x1,z0:o.back,z1:a,pcs:4,side:"upper",kind:"classroom",aforo:f.aforo}),r("z",f.x0,o.back,f.x1,o.back),r("x",f.x0,o.back,f.x0,a),r("x",f.x1,o.back,f.x1,a),r("z",f.x0,a,f.doorX-.72,a),r("z",f.doorX+.72,a,f.x1,a),t.push({id:"p1-"+f.id,label:f.label,sign:f.sign,aforo:f.aforo,x:f.doorX,z:a,side:"z",roomSide:"upper",kind:"classroom"});e.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),e.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const u=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],l=hu.map(f=>({...f}));return{rooms:i,bathrooms:e,doors:t,walls:n,stairs:u,elevators:l,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4},zigzag:o}}const Bi=T2(),w2=(i=1)=>i===0?Bi.rooms:Kf;function Ix(i=1,e=1,t=1){const n=[];for(const s of w2(t).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,o=(s.z0+s.z1)/2;for(const a of[-1.35,1.05])for(const h of t===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+h)*i,z:(o+a)*e,room:s.id})}return n}const ut=Bi.atrium,Yn=10.2;function gi(i,e,t,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const o=new Tn(r);return o.colorSpace=nn,o.anisotropy=8,s&&(o.wrapS=o.wrapT=Fn,o.repeat.set(...s)),n?new bn({map:o,toneMapped:!1,side:Kt}):new rn({map:o,roughness:.8,side:Kt})}function fu(i,e,t,n,s,r){let o=7;const a=()=>(o=o*16807%2147483647)/2147483647;for(let h=0;h<n;h++)i.fillStyle=s[h%s.length],i.fillRect(a()*e,a()*t,r*(.5+a()),r*(.5+a()))}function Fi(i,e){return gi(256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),fu(t,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:e})}function oc(i,e,t){return gi(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),fu(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let o=0;o<70;o++)n.fillStyle="#8b857b1a",n.fillRect(o*67%s,o*37%r,2,22+o%5*7);n.strokeStyle=e,n.lineWidth=2;for(let o=0;o<=2;o++)n.beginPath(),n.moveTo(o*128,0),n.lineTo(o*128,r),n.moveTo(0,o*128),n.lineTo(s,o*128),n.stroke()},{lit:!1,repeat:t})}function Qf(i,e,t,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r,a=e+n*Math.cos(o),h=t+n*Math.sin(o);r?i.lineTo(a,h):i.moveTo(a,h)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(e+n*.45,t-n*.34),i.lineTo(e-n*.3,t-n*.34),i.lineTo(e-n*.42,t-n*.05),i.lineTo(e+n*.42,t+n*.05),i.lineTo(e+n*.3,t+n*.34),i.lineTo(e-n*.45,t+n*.34),i.stroke()}function bs(i,e,t,n,s,r){e.forEach((o,a)=>i.fillText(o,t,n+a*s,r))}function Rh(i,e,t){const s=Math.round(512*t/e);return gi(512,s,r=>{const o=i==="idiomas",a=s*.58;r.fillStyle=o?"#5aa9d6":"#17306f",r.fillRect(0,0,512,a),r.fillStyle="#f4f5f6",r.fillRect(0,a,512,s-a),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const h=s*.19;if(o){r.strokeRect(150,h-135,105,75),r.strokeRect(255,h-155,105,75);for(const u of[170,342])r.beginPath(),r.arc(u,h,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(u-55,h+135),r.lineTo(u-45,h+70),r.lineTo(u+45,h+70),r.lineTo(u+55,h+135),r.stroke()}else r.strokeRect(165,h-70,182,128),r.beginPath(),r.moveTo(165,h+20),r.lineTo(347,h+20),r.moveTo(256,h+58),r.lineTo(256,h+105),r.moveTo(205,h+108),r.lineTo(307,h+108),r.stroke();r.textAlign="center",r.textBaseline="middle",o?(r.font="900 76px Arial",r.fillStyle="#fff",bs(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",bs(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",bs(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",bs(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${o?60:52}px Arial`,bs(r,o?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,o?s*.675:s*.637,s*(o?.03:.027),420),Qf(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(o?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(o?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function fn(i,e,t,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:o=800}={}){const h=Math.max(64,Math.round(768*e/i));return gi(768,h,u=>{u.fillStyle=n,u.fillRect(0,0,768,h),u.fillStyle=s,u.textAlign="center",u.textBaseline="middle";const l=h/t.length;u.font=`${o} ${Math.round(l*r)}px Arial`,t.forEach((c,d)=>u.fillText(c,768/2,l*(d+.53),744))})}function es(){return gi(512,320,(i,e,t)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,e,t),i.fillStyle="#1b4a8c",i.fillRect(0,0,e,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let o=0;o<6;o++)i.fillRect(s+7,r+52+o*9,50+o*13%18,3)}})}function ac(i,e,t){return gi(256,Math.round(256*e/i),(n,s,r)=>{n.fillStyle=t?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),Qf(n,52,r*.55,30,t?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=t?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function Ch(i,e){return gi(256,Math.round(256*e/i),(t,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,o)=>{t.fillStyle=r,t.fillRect(0,o*s/6,n,s/6+1)}),t.fillStyle="#fff",t.fillRect(55,12,146,40),t.fillStyle="#10295c",t.textAlign="center",t.textBaseline="middle",t.font="800 24px Arial",t.fillText("SENATI",n/2,33),t.fillStyle="#fff",t.font="900 43px Arial",bs(t,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),t.fillStyle="#ffd23f",t.font="900 31px Arial",bs(t,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),t.fillStyle="#fff",t.fillRect(n/2-34,s*.79,68,68),t.fillStyle="#111";for(let r=0;r<30;r++)t.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function A2({parent:i,levelHeight:e,levels:t,X:n,Z:s,floorWallBoxes:r,put:o,mat:a}){const h=new At;h.name="Hall central SENATI · primer piso según fotos",i.add(h);const u=e*t;r[0];const l=(g,_,T,D,V,N,X)=>o(h,n(_-g),D-T,s(N-V),n((g+_)/2),(T+D)/2,s((V+N)/2),X,!1),c=(g,_,T,D,V)=>r[g].push({x0:n(_),x1:n(T),z0:s(D),z1:s(V)}),d=(g,_,T,D,V,N,X)=>{l(g,_,T,D,V,N,X),c(0,g,_,V,N)},f={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function p(g,_,T,D,V,N,X,W){const ne=g[1]==="x"?s(1):n(1),xe=new Ye(new vn(V*ne,N),X);return xe.position.set(n(_),T,s(D)),xe.rotation.y=f[g],W&&(xe.name=W),h.add(xe),xe}const v=new bn({color:16645360,toneMapped:!1}),x=a("#e9eae6",.88),m=a("#ece9df",.9),S=a("#1750a4",.62),E=a("#132e63",.7),y=a("#a5262a",.55,.2),F=a("#8f989e",.42,.5),L=a("#202429",.55,.25),q=a("#dfe3e4",.4,.3),U=a("#8c3a28",.65),A=a("#4a4f55",.8),R=new rn({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),Z=new rn({color:13622493,roughness:.7,emissive:3161150}),te=new rn({color:15986650,roughness:.9,emissive:6972752}),re=Fi("#7d6c5c",[3,7]),fe=Fi("#8b7a69",[8,1]),le=Fi("#7f8b8d",[1,8]),Me=Fi("#aa9a83",[5,2]),ke=Fi("#8e8a82",[1,2]),pe=oc("#bcb9b1","#8f8c84",[28,18]);function Ae(g,_,T,D,V,N){const X=new Ye(new vn(n(_-g),s(D-T)),V);X.rotation.x=-Math.PI/2,X.position.set(n((g+_)/2),N,s((T+D)/2)),h.add(X)}Ae(-21.43,23.8,-15,13.5,pe,.081),Ae(-7.4,ut.x1,5.35,Yn,oc("#ae9a80","#877560",[18,5]),.084);const Ne=e-.09,Je=(g,_,T,D,V=m)=>d(g,_,0,Ne,T,D,V),Ie=Bi.zigzag;Je(-21.43,Ie.A.x0,-2.57,-2.45,Me),Je(Ie.A.x1,-7.65,-2.57,-2.45,Me),Je(-21.43,-16.06,.95,1.07,S),Je(-12.74,-7.65,.95,1.07,m),l(-12.74,-7.65,0,1.05,.935,.95,S);const We=.12,ot=(g,_,T,D,V=m)=>Je(g,_,T,D,V);ot(Ie.A.x0-We,Ie.A.x0,Ie.B.z1,-2.45),ot(Ie.A.x1,Ie.A.x1+We,Ie.B.z0-We,-2.45),ot(Ie.C.x0-We,Ie.A.x0,Ie.B.z1,Ie.B.z1+We),ot(Ie.C.x1,Ie.A.x1,Ie.B.z0-We,Ie.B.z0),ot(Ie.C.x0-We,Ie.C.x0,Ie.D.z1,Ie.B.z1),ot(Ie.C.x1,Ie.C.x1+We,Ie.D.z0,Ie.B.z0),ot(Ie.D.xEnd-We,Ie.C.x0,Ie.D.z1,Ie.D.z1+We),ot(Ie.D.xEnd-We,Ie.D.xEnd,Ie.D.z0,Ie.D.z1+We);for(const g of Bi.doors){const _=g.id==="p1-S110";p("+z",g.x,2.76,g.z+.075,1.15,.42,fn(1.15,.42,[g.sign||g.label.toUpperCase()]),"Rótulo "+g.label),p("+z",g.x-.95,1.9,g.z+.07,.34,.3,fn(.34,.3,["AFORO",String(g.aforo)],{bg:"#142a78",size:.32}),"Aforo "+g.label),_&&p("+z",g.x-.95,1.55,g.z+.07,.34,.18,fn(.34,.18,["ETI Lab. 110"],{bg:"#4a6fa8",size:.4}),"Placa ETI Laboratorio 110")}{const g=Bi.doors[0].x,_=Bi.doors[0].z;l(g-.76,g+.76,2.38,2.5,_-.07,_+.07,q);for(const T of[g-.76,g,g+.76])l(T-.035,T+.035,0,2.5,_-.07,_+.07,q)}{const _=Ie.D.z1;l(-16.2-.5,-16.2+.5,0,2.2,_-.035,_,a("#8d9195",.55,.2)),p("-z",-16.2+.2,1.55,_-.04,.3,.42,fn(.3,.42,["PROHIBIDO","EL INGRESO"],{bg:"#fff",fg:"#b01820",size:.3}),"Cartel prohibido"),p("-z",-16.2-.2,1.2,_-.04,.34,.28,fn(.34,.28,["AFORO","4"],{bg:"#142a78",size:.32}),"Aforo cuarto técnico")}{const g=Ie.D.xEnd,_=(Ie.D.z0+Ie.D.z1)/2;l(g+.005,g+.05,0,2.15,_-.45,_+.45,q),l(g+.045,g+.06,.1,2.08,_-.38,_+.38,Z)}p("-x",Ie.A.x1-.01,1.9,-3.6,.5,.7,fn(.5,.7,["+","CAMILLA"],{bg:"#17824a",size:.3}),"Señal de camilla"),p("+z",-15,2.76,Ie.D.z0+.075,.95,.28,fn(.95,.28,["► SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA"),p("+z",Ie.A.x1-.9,1.72,Ie.B.z0+.01,1.1,.8,es(),"Panel de avisos (zigzag)"),l(Ie.A.x0+.1,Ie.A.x0+.19,3,3.09,Ie.B.z1,-2.45,y),l(Ie.C.x0,Ie.A.x0,3,3.09,Ie.B.z1-.19,Ie.B.z1-.1,y),l(Ie.C.x0+.1,Ie.C.x0+.19,3,3.09,Ie.D.z1,Ie.B.z1,y),l(Ie.D.xEnd,Ie.C.x0,3,3.09,Ie.D.z1-.19,Ie.D.z1-.1,y);for(const[g,_]of[[.95,4.4],[5.6,9.8],[11,13.5]])Je(-16.06,-15.94,g,_);for(const[g,_]of[[1.07,6.4],[7.8,13.5]])Je(-12.86,-12.74,g,_);Je(-16.06,-12.74,13.5,13.62),p("-z",-14.4,1.75,13.485,1.5,1,es());for(const g of[4.4,9.8,6.4]){const _=g===6.4?-12.8:-16,T=g===6.4?1.4:1.2;l(_-.09,_+.09,2.5,Ne,g,g+T,m);for(const D of[g,g+T])l(_-.1,_+.1,0,2.5,D-.045,D+.045,S)}p("-x",-12.875,2.85,7.1,1.35,.5,fn(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),l(-12.97,-12.89,.02,2.42,7.84,9.1,a("#b9c4c9",.5,.3)),Je(-12.86,-7.65,7.8,7.92),Je(-7.65,-7.4,4.6,7.92,re);for(const g of Bi.stairs)for(const _ of[g.xMin-.08,g.xMax+.08])d(_-.05,_+.05,0,1.1,g.zTop,g.zBottom,a("#d5d9da",.8));const De=a("#f6f7f4",.3),ce=oc("#bcd3d6","#8fadb3",[4,4]);for(const g of Bi.bathrooms){const _=g.id==="WC1",T=(g.z0+g.z1)/2;Ae(g.x0,g.x1,g.z0,g.z1,ce,.086),Je(g.x0-.12,g.x0,g.z0,g.z1),Je(g.x0,-16.06,g.z0-.06,g.z0+.06),Je(g.x0,-16.06,g.z1-.06,g.z1+.06);for(const V of[g.z0+.65,g.z1-.65])d(g.x0+.2,g.x0+.85,.1,.52,V-.24,V+.24,De),l(g.x0+.05,g.x0+.24,.4,.95,V-.26,V+.26,De);d(g.x0,g.x0+1.6,0,2,T-.05,T+.05,a("#cdd7da",.7));for(const V of[-18.2,-17.1])d(V-.3,V+.3,.78,.92,g.z0+.06,g.z0+.5,De),p("+z",V,1.65,g.z0+.075,.62,.7,a("#9fc0cc",.12,.7));const D=_?5:10.4;p("+x",-15.925,2.76,D,1.3,.42,fn(1.3,.42,[_?"♂  HOMBRES":"♀  MUJERES"],{bg:_?"#1251a8":"#9b2c63"}),"SS. HH. "+(_?"Hombres":"Mujeres")),p("+x",-15.925,1.6,D-.92,.34,.5,fn(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[g,_,T]of[[-9.25,-1.7,"◄ LAB. 110 · SALÓN 210"],[-14.4,.2,"ESCALERAS · SS. HH. ►"]])p("-x",g,2.98,_,1.75,.34,fn(1.75,.34,[T]),T);l(-20.55,-20.3,2.78,Ne,-2.45,.95,S),p("-x",-20.57,3.22,-.75,2.6,.72,fn(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),d(-19.4,-18.55,0,1.02,-2.45,-2.08,S),l(-19.42,-18.53,.5,.56,-2.1,-2.05,E);for(const g of[-17.5,-11.4])l(g-.52,g+.52,.02,2.42,-2.45,-2.4,q),l(g-.45,g+.45,.1,2.34,-2.4,-2.385,a("#b7c3c5",.6)),l(g+.26,g+.34,1.1,1.16,-2.385,-2.34,F);l(-16.72,-16.52,.55,1.18,-2.45,-2.28,y),d(-17.05,-16.55,0,Ne,.62,.95,Me),p("-z",-18.15,1.72,.935,1.35,1.15,es()),p("-z",-20,1.65,.935,.72,1,fn(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),p("-z",-10.1,1.72,.92,1.7,1.1,es());for(const g of[-2.2,.65]){l(-21.2,-7.6,3.36,3.45,g,g+.09,y);for(let _=-20;_<-8;_+=2.4)l(_,_+.07,3.36,Ne,g-.02,g+.11,y)}l(-21,-7.7,3.5,3.56,.2,.32,F);for(const g of[-19,-16.9,-14.4,-11.8,-9.4])l(g-.12,g+.12,3.59,3.63,-1.35,-.15,v);for(const g of[3,10])l(-15,-13.8,3.59,3.63,g-.1,g+.1,v);for(const[g,_]of[[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])l(g-.3,g+.3,3.59,3.63,_-.1,_+.1,v);const ue=ut.x0-.25;l(ue,ut.x0,0,u-.05,ut.z0,-2.45,re),l(ue,ut.x0,0,u-.05,.95,ut.z1,re),l(ue,ut.x0,3.12,u-.05,-2.45,.95,re),c(0,ue,ut.x0,ut.z0,-2.45),c(0,ue,ut.x0,.95,ut.z1),d(ue,ut.x0,0,Ne,ut.z1,4.6,re),d(ue,ut.x0,0,Ne,7.92,Yn,re),d(ue,ut.x0,0,Ne,-Yn,ut.z0,re),d(ut.x0,-6.55,0,u-.7,1.35,3.85,le);for(const g of[6.4,19.4])p("+x",-6.53,g,2.6,.62,.46,fn(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");p("+x",ut.x0+.02,3.36,-.75,1.25,.36,fn(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const Le=(g,_,T,D,V,N)=>{d(g-.06,g,.12,D+.12,_-T/2,_+T/2,L),p("+x",g+.006,D/2+.12,_,T,D,V,N),c(0,g-.25,g+.06,_-T/2,_+T/2),l(g-.28,g+.14,.08,.13,_-T/2,_+T/2,F)};Le(-6.15,4.35,.86,2.15,ac(.86,2.15,!1),"Roll-up ETI SENATI"),Le(-6.15,3.18,.9,2.2,Ch(.9,2.2),"Roll-up Dale play 1"),Le(-6.15,2.16,.9,2.2,Ch(.9,2.2),"Roll-up Dale play 2"),p("+x",ut.x0+.02,1.72,5.75,1.3,1.05,es()),l(ut.x0,ut.x0+.015,1.1,2.35,1.02,1.34,v),p("+x",ut.x0+.02,2.65,1.16,.3,.34,fn(.3,.34,["S"],{bg:"#17824a",size:.75}));const Se=ut.x1,Ce=ut.x1+.28,at=-.45,Tt=.85;l(Se,Ce,0,u-.05,ut.z0,at,re),l(Se,Ce,0,u-.05,Tt,ut.z1,re),l(Se,Ce,2.55,u-.05,at,Tt,re),c(0,Se,Ce,ut.z0,at),c(0,Se,Ce,Tt,ut.z1);for(const g of[at,Tt])l(Se-.035,Se+.1,0,2.55,g-.05,g+.05,q);for(const g of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])l(Se-.07,Se,g-.62,g+.62,-.31,.71,q),l(Se-.085,Se-.07,g-.52,g+.52,-.21,.61,te),l(Se-.095,Se-.085,g-.52,g-.46,-.21,.61,F),l(Se-.1,Se-.09,g+.2,g+.46,.2,.52,v),l(Se-.05,Se,g+.9,g+1.04,-.36,.76,q);p("-x",Se-.09,11.25,-2.4,2.65,13.6,Rh("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),p("-x",Se-.09,10.85,2.8,2.65,13.4,Rh("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),l(Se-.26,Se-.12,3.25,3.38,-Yn+.2,Yn-.2,y);for(let g=-9;g<10;g+=1.65)l(Se-.2,Se,3.2,3.43,g,g+.08,y);const $=fn(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});d(Se-.68,Se-.02,0,2.05,-3.55,-2.55,a("#b8161d",.5)),p("-x",Se-.69,1.08,-3.05,.88,1.82,$,"Máquina Coca-Cola"),d(Se-.68,Se-.02,0,2.05,-2.45,-1.4,L),p("-x",Se-.69,1.12,-1.93,.92,1.7,fn(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),p("-x",Se-.015,1.7,-4.05,.85,1.05,es()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((g,_)=>{const T=1.14+_*.37;d(Se-.52,Se-.14,.08,.88,T,T+.31,a(g,.65)),l(Se-.54,Se-.13,.88,.95,T-.01,T+.32,A),p("-x",Se-.528,.52,T+.155,.19,.2,fn(.19,.2,["♻"],{bg:g,fg:_?"#fff":"#26603c",size:.9}))}),p("-x",Se-.02,1.2,1.87,1.55,.24,fn(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),d(Se-.55,Se-.1,0,1.45,2.68,3.14,a("#16806d",.6)),p("-x",Se-.56,1.16,2.91,.4,.45,fn(.4,.45,["♻"],{bg:"#5aa646",size:.8})),d(Se-.35,Se-.24,.08,2.05,3.22,3.86,L),p("-x",Se-.36,1.06,3.54,.64,1.96,ac(.64,1.96,!0),"Roll-up negro ETI"),p("-x",Se-.02,1.68,4.22,.68,1.55,es());function Fe(g){const _=g*Yn,T=g>0?"-z":"+z";d(ut.x0,ut.x1,0,Ne,Math.min(_,_+g*.14),Math.max(_,_+g*.14),m);const D=_-g*.025,V=(N,X,W,ne,xe,we=.05)=>l(N,X,W,ne,Math.min(D,D-g*we),Math.max(D,D-g*we),xe);for(let N=ut.x0+.15,X=0;N<ut.x1-1.5;N+=1.55,X++)X%5===3?V(N+.12,N+1.43,0,2.38,te,.02):(V(N+.06,N+1.49,.08,.98,a("#dfe3dd",.85),.02),V(N+.06,N+1.49,1.05,2.34,R,.025),V(N+.75,N+.79,1.02,2.36,q,.05)),V(N-.045,N+.045,0,2.45,S,.07),V(N,N+1.55,1,1.06,q,.055);V(ut.x0,ut.x1,2.42,2.72,S,.11),V(ut.x0,ut.x1,2.72,Ne,x,.03);for(const N of[-5.2,1.1,7.4])p(T,N,1.72,_-g*.12,1.05,.72,es());for(const N of[-2.6,4.9]){const X=g*(Yn-.58);for(let W=0;W<4;W++){const ne=N+W*.55;l(ne,ne+.49,.43,.5,X-.24,X+.24,L),l(ne,ne+.49,.54,.98,X+g*.22-.035,X+g*.22+.035,L)}for(const W of[N+.1,N+2.06])l(W,W+.07,.08,.43,X-.2,X+.2,F);l(N,N+2.14,.34,.4,X-.04,X+.04,F),c(0,N,N+2.14,X-.28,X+.28)}for(const N of[-3.5,8.1]){const X=g*(Yn-.4);d(N-.17,N+.17,0,.9,X-.17,X+.17,a("#5d3f2c",.7)),l(N-.15,N+.15,.92,1.34,X-.15,X+.15,new rn({color:7127272,transparent:!0,opacity:.7}))}for(const N of[-6.9,2.9])l(N,N+.2,.85,1.45,Math.min(D,D-g*.2),Math.max(D,D-g*.2),y);p(T,0,2.92,_-g*.16,.95,.28,fn(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}Fe(1),Fe(-1);for(const[g,_]of[[ut.z1,Yn],[-Yn,ut.z0]])d(Se,Ce,0,Ne,g,_,re);d(-5.6,8.2,0,.43,4.82,5.34,E),l(-5.62,8.22,.43,.5,4.76,5.4,a("#1c2d52",.65)),l(-5.6,8.2,.1,.19,4.74,4.82,S);for(const[g,_]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])d(g-.06,g+.06,0,1.02,_-.06,_+.06,L);l(-5.9,-4.6,.91,.96,6.485,6.515,L),l(-4.615,-4.585,.91,.96,6.5,7.7,L),d(-6.75,-6.45,.1,1.7,6.3,6.9,F);for(let g=0;g<4;g++)l(-6.45,-6.43,.35+g*.34,.62+g*.34,6.35,6.85,S);const Ee=ut.x0,be=ut.x1,Pe=(Ee+be)/2,Oe=(g,_,T,D,V=0,N=.12,X=Ee,W=be)=>{const ne=g*ut.z1,xe=ne-g*V,we=ne+g*N;l(X,W,_,T,Math.min(xe,we),Math.max(xe,we),D)},He=[Ee+.2,Pe,be-.2];function Qe(g,_,T,D,V,N){Oe(g,_,T,N,.02,.03);const X=(be-Ee)/D;for(let W=0;W<=D;W++){const ne=Math.min(be-.08,Ee+W*X);Oe(g,_,T,V,.09,0,ne,ne+.08)}for(const W of[_,T-.07])Oe(g,W,W+.07,V,.1,0)}function gt(g,_){Oe(g,_+.98,_+1.05,F,.07,0),Oe(g,_+.55,_+.59,F,.06,-.01);for(let T=Ee+.1;T<be;T+=1.15)Oe(g,_,_+1,F,.06,-.01,T,T+.045)}Oe(1,3.12,3.92,x,.1),Oe(1,2.94,3.05,y,.3,-.18);for(let g=Ee+.9;g<be;g+=2.5){Oe(1,2.98,3.2,y,.3,0,g,g+.07);const _=new Ye(new Jn(.15,12,8),v);_.position.set(n(g+.7),3.5,s(ut.z1-.2)),h.add(_)}Qe(1,3.95,4.28,14,q,Z),Oe(1,4.3,5.12,S,.34),gt(1,5.12),Oe(1,6.5,6.57,y,.05,0);for(let g=Ee+1.2;g<be;g+=2.8){const _=new Ye(new Jn(.14,10,8),a("#f3f4f2",.4));_.position.set(n(g),6.75,s(ut.z1-.1)),h.add(_)}Oe(1,6.9,7.62,S,.16),Oe(1,7.62,8.02,x,.12),Qe(1,8.05,9.25,12,q,Z),Oe(1,9.3,10.05,fe,.2),Oe(1,10.7,11.55,fe,.28),Qe(1,12.15,13.55,16,U,R);for(let g=Ee+.8;g<be;g+=2.35)Oe(1,12.55,13.15,x,.04,-.01,g,g+.48);Oe(1,13.6,14.4,fe,.22),Oe(1,14.9,15.75,fe,.34),gt(1,15.75),Oe(1,18.55,19.5,fe,.26),gt(1,19.5),Oe(1,22,22.65,fe,.2);for(let g=Ee+2;g<be;g+=3.6)Oe(1,18.3,18.38,v,0,.2,g,g+1.3);Oe(-1,3.15,3.98,x,.14);for(const g of[Pe-2.5,Pe+2.5])Oe(-1,3.4,3.68,v,.2,-.13,g,g+.34);Oe(-1,3.98,4.62,S,.3),Oe(-1,4.62,6.82,x,.2),Oe(-1,6.82,6.96,A,.34);for(let g=0;g<6;g++){const _=(be-Ee)/6,T=Ee+g*_+.26,D=T+_-.52;Oe(-1,5.1,6.28,Z,.225,-.2,T,D);for(const V of[T,(T+D)/2,D])Oe(-1,5.06,6.32,q,.25,-.2,V-.035,V+.035)}for(const g of[8.2,12,15.8,19.55])Oe(-1,g-.85,g+.12,fe,.22),Oe(-1,g+.75,g+.98,fe,.12),g===12||g===19.55?gt(-1,g+.12):Qe(-1,g+1.55,g+2.55,12,q,Z);Oe(-1,22.1,22.7,fe,.2);for(const g of[-1,1])for(const _ of He)Oe(g,7.95,u-.1,fe,.42,-.02,_-.19,_+.19);for(const g of He)Oe(1,5.12,7.95,S,.14,0,g-.17,g+.17);l(Ee,-3.1,2.62,3.14,ut.z0-1.7,ut.z0+.75,S),l(Ee,-3.12,3.14,4.92,ut.z0+.68,ut.z0+.72,R),l(-3.14,-3.12,3.14,4.92,ut.z0-.2,ut.z0+.72,R);for(let g=Ee+.1;g<=-3.1;g+=.7)l(g,g+.05,3.14,4.92,ut.z0+.7,ut.z0+.76,q);for(const g of[3.14,4.1,4.9])l(Ee,-3.09,g,g+.06,ut.z0+.7,ut.z0+.76,q);l(Ee,-3.05,4.96,5.08,ut.z0-.2,ut.z0+.82,x);for(const g of[-.9,6.1])d(g-.16,g+.16,0,Ne,ut.z0-.2,ut.z0+.14,S),g>0&&d(g-.58,g-.16,0,Ne,ut.z0-.2,ut.z0+.14,ke);for(const g of[-1,1]){for(let _=Ee+1.4;_<be;_+=2.3)l(_,_+.16,3.42,Ne,Math.min(g*4.75,g*Yn),Math.max(g*4.75,g*Yn),ke);for(const _ of[6.4,8.3])l(Ee,be,3.5,Ne,g*_-.08,g*_+.08,ke);for(let _=Ee+2.2;_<be-1;_+=4.6)for(const T of[5.7,9.1])l(_,_+1.35,3.37,3.42,g*T-.07,g*T+.07,v)}const St=new bn({color:15332340,side:Kt,toneMapped:!1});l(Ee,be,u-.12,u-.09,-2.15,2.15,St);for(let g=Ee;g<=be;g+=2.325)l(g-.045,g+.045,u-.2,u-.12,-2.15,2.15,S);for(const g of[-2.15,0,2.15])l(Ee,be,u-.2,u-.12,g-.05,g+.05,F);for(const g of[-1,1]){l(Ee,be,u-.35,u-.08,Math.min(g*2.2,g*4.6),Math.max(g*2.2,g*4.6),fe);for(let _=Ee+1;_<be;_+=2.1)l(_,_+.18,u-.58,u-.35,Math.min(g*2.2,g*4.6),Math.max(g*2.2,g*4.6),fe)}for(let g=1;g<t;g++){for(const _ of[ut.z0,ut.z1])c(g,ue,Ce,_-.14,_+.14);c(g,ue,ut.x0,ut.z0,ut.z1),c(g,ut.x1,Ce,ut.z0,ut.z1)}h.userData.visualRevision="ATRIO-R3";const k=Fi("#796253",[4,8]),C=Fi("#6b5d50",[8,2]),de=Fi("#8d999a",[2,9]);k.roughness=.91,C.roughness=.88,de.roughness=.86;for(const g of[k,C,de])g.bumpMap=g.map,g.bumpScale=.025,g.userData.senatiAuthored=!0;const G=a("#0B3B8C",.46),me=a("#d5d1c9",.75),ie=Fi("#79746c",[6,2]);ie.bumpMap=ie.map,ie.bumpScale=.018;const Ve=new Kn({color:"#b8c7c8",roughness:.16,metalness:.04,transparent:!0,opacity:.55,depthWrite:!1,side:Kt,clearcoat:.45,ior:1.5,envMapIntensity:1.15}),b=gi(512,512,(g,_,T)=>{g.fillStyle="#b9b2a6",g.fillRect(0,0,_,T);let D=923;const V=()=>(D=Math.imul(D,1664525)+1013904223>>>0)/4294967296;for(let N=0;N<220;N++){const X=V()*_,W=V()*T;g.strokeStyle=N%3?"#827b7045":"#f5efe366",g.lineWidth=.7+V()*2,g.beginPath(),g.moveTo(X,W),g.lineTo(X+V()*10-5,W+40+V()*120),g.stroke()}fu(g,_,T,3500,["#b1a99d35","#eae5da32","#71695b18"],2),g.strokeStyle="#827a70",g.lineWidth=2.2,g.strokeRect(0,0,_,T),g.beginPath(),g.moveTo(_/2,0),g.lineTo(_/2,T),g.stroke(),g.strokeStyle="#e0d9cb",g.lineWidth=1,g.strokeRect(2,2,_-4,T-4)},{lit:!1,repeat:[(ut.x1-ut.x0)/1.2,(ut.z1-ut.z0)/1.2]});b.roughness=.42,b.metalness=.02,b.envMapIntensity=.95,b.bumpMap=b.map,b.bumpScale=.012,b.userData.senatiAuthored=!0;const z=new Ye(new vn(n(ut.x1-ut.x0),s(ut.z1-ut.z0)),b);z.name="Atrio · porcelanato pulido de referencia",z.rotation.x=-Math.PI/2,z.position.set(n((ut.x0+ut.x1)/2),.093,0),z.receiveShadow=!0,h.add(z);for(const g of h.children){if(!g.isMesh||g===z)continue;const _=g.position;g.geometry.parameters;const T=_.x/n(1),D=_.z/s(1);T<ut.x0-.4||T>ut.x1+.4||Math.abs(D)>Yn+.25||(g.material===re&&_.y>3.15?g.material=k:g.material===fe&&_.y>7.5?g.material=C:g.material===le&&_.y>3?g.material=de:g.material===S&&_.y>3.8?g.material=G:g.material===x&&_.y>3.8?g.material=me:g.material===R&&_.y>3.1?g.material=Ve:g.material===ke&&_.y>3.35&&_.y<e&&(g.material=ie),[k,C,de,ie,G,me].includes(g.material)&&(g.receiveShadow=!0,g.castShadow=g.material!==me))}for(const[g,_,T,D,V]of[[ut.x0+3,u-4,0,220,22],[ut.x1-3,u-4,0,190,22],[ut.x0+2.7,3.15,0,55,9],[ut.x1-2.7,3.15,0,55,9]]){const N=new vl(16771795,D,V,2);N.position.set(n(g),_,s(T)),N.castShadow=!1,h.add(N)}const H=gi(64,64,(g,_,T)=>{const D=g.createLinearGradient(0,0,0,T);D&&(D.addColorStop(0,"#30251f40"),D.addColorStop(1,"#30251f00"),g.fillStyle=D,g.fillRect(0,0,_,T))});H.transparent=!0,H.depthWrite=!1,H.side=Kt;for(const g of[-1,1]){const _=new Ye(new vn(n(ut.x1-ut.x0),s(.8)),H);_.rotation.x=-Math.PI/2,_.rotation.z=g===1?0:Math.PI,_.position.set(n((ut.x0+ut.x1)/2),.096,s(g*(ut.z1-.4))),h.add(_)}for(const g of h.children)g.isMesh&&g.material===St&&(g.material=new bn({color:16050648,side:Kt,toneMapped:!1}));const P=[];function B(g,_,T,D,V={}){return g.userData.hallAction={kind:_,title:T,body:D,...V},P.push(g),g}function se(g){return gi(512,1024,(_,T,D)=>{_.fillStyle=g?"#ae2026":"#15191d",_.fillRect(0,0,T,D),_.fillStyle="#edf2f5",_.fillRect(24,24,464,118),_.fillStyle=g?"#b21f26":"#1a2838",_.textAlign="center",_.font="900 52px Arial",_.fillText(g?"BEBIDAS":"SNACKS",256,100),_.fillStyle="#111c25",_.fillRect(32,158,350,620);const V=["#da3838","#3e92cf","#f2bb45","#6aae55","#e4e2d1","#a65aaa"];for(let N=0;N<4;N++){for(let X=0;X<3;X++){const W=46+X*110,ne=180+N*148;_.fillStyle=V[(N*3+X)%6],_.fillRect(W,ne,76,98),_.fillStyle="#ffffffbd",_.fillRect(W+10,ne+32,56,24),_.fillStyle="#111a22",_.font="bold 18px Arial",_.fillText(String(N*3+X+1),W+38,ne+88)}_.fillStyle="#89949a",_.fillRect(37,292+N*148,337,6)}_.fillStyle="#8496a22b",_.fillRect(32,158,350,620),_.fillStyle="#242c32",_.fillRect(395,198,91,230),_.fillStyle="#63d7a6",_.fillRect(407,215,67,48),_.fillStyle="#f0f3f4";for(let N=0;N<9;N++)_.fillRect(408+N%3*23,290+Math.floor(N/3)*24,16,16);_.fillStyle="#090e12",_.fillRect(88,831,335,115),_.fillStyle="#8a9499",_.fillRect(96,831,318,13),_.fillStyle="#eef2f3",_.font="bold 26px Arial",_.fillText("RECOGE AQUÍ",256,991)})}for(const g of h.children.slice())if(g.isMesh)if(g.name==="Máquina Coca-Cola"||g.name==="Máquina de snacks"){const _=g.name==="Máquina Coca-Cola",T=se(_);g.material=new rn({map:T.map,emissiveMap:T.map,emissive:16777215,emissiveIntensity:.65,roughness:.34,metalness:.1,side:Kt}),g.name=_?"Máquina Coca-Cola":"Máquina de snacks";const D=new Ye(_?new ln(.055,.055,.18,10):new oi(.12,.16,.045),a(_?"#247bbc":"#e3ad34",.53));D.visible=!1,D.position.copy(g.position),D.position.x-=.12,D.position.y=.4,h.add(D);let V=0;B(g,"vending",_?"Comprar bebida":"Comprar snack","Elige un producto con créditos virtuales.",{machine:_?"drink":"snack",use:()=>{const N=++V;D.visible=!0;const X=performance.now();function W(ne){if(N!==V)return;const xe=Math.min(1,(ne-X)/420);D.position.y=.68-.35*xe,D.rotation.z=xe*.85,xe<1?requestAnimationFrame(W):setTimeout(()=>{N===V&&(D.visible=!1)},1200)}requestAnimationFrame(W)}})}else g.name==="Roll-up ETI SENATI"?B(g,"brochure","Tomar folleto ETI","Recoge o devuelve un folleto de orientación académica."):(g.name==="Roll-up Dale play 1"||g.name==="Roll-up Dale play 2")&&B(g,"activity","Reto tecnológico","Completa una pregunta sobre redes o programación.",{activity:g.name.endsWith("1")?"network":"code"});const Q=gi(256,512,(g,_,T)=>{g.clearRect(0,0,_,T),g.fillStyle="#285c39",g.fillRect(83,40,90,78),g.fillStyle="#548e49",g.fillRect(44,115,168,168),g.fillRect(18,131,42,167),g.fillRect(196,131,42,167),g.fillStyle="#273b3c",g.fillRect(73,280,46,165),g.fillRect(137,280,46,165),g.fillStyle="#b12329",g.fillRect(26,460,204,38)});Q.transparent=!0,Q.alphaTest=.4,Q.depthWrite=!0;for(const g of[.85,1.46]){const _=p("+x",-6.1,1.03,g,.58,2.06,Q,"Figura promocional del atrio");B(_,"activity","Reto de orientación","Pon a prueba lo que sabes del campus.",{activity:"orientation"})}const ae=p("+x",-6.41,1.35,6.6,.31,.4,ac(.31,.4,!1),"Folleto ETI manipulable");return B(ae,"brochure","Recoger folleto del exhibidor","Puedes recogerlo y devolverlo.",{use:g=>{ae.visible=!g}}),h.userData.hallActions=P,h}function R2(i,e){const{sx:t,sz:n,root:s,M:r,surface:o,box:a,rail:h,stairs:u,ramp:l,tree:c,planter:d,bench:f,collisions:p}=e,v=pe=>pe/t,x=pe=>pe/n,m=i.frontX+3.6*t,S=i.baseX,E=i.z0-1*n,y=i.z1+1*n,F=(pe,Ae,Ne,Je,Ie,We=0,ot="brick")=>o(pe,v((Ae+Ne)/2),x((Je+Ie)/2),v(Ne-Ae),x(Ie-Je),We,ot);F("Atrio posterior elevado V20",S,m,E,y);const L=3.4*n,q=3.6*n,U=3.6;u("Escalera posterior hacia estacionamiento",v(m+U/2),x(L),q,U,-1.15,0,Math.PI/2);const A=1.85,R=.38,Z=m+A/2+.18,te=Z+A+R,re=Math.min(y-2.1,20*n),fe=re-8,le=(re+fe)/2;l("Rampa posterior superior",v(Z),x(le),A,re-fe,-.575,0,Math.PI),l("Rampa posterior inferior",v(te),x(le),A,re-fe,-1.15,-.575,0),F("Descanso intermedio de rampas",Z-A/2-.06,te+A/2+.06,fe-1.85,fe,-.575),F("Descanso superior de rampa",m,Z+A/2+.06,re,re+1.85),F("Descanso inferior hacia estacionamiento",te-A/2-.08,te+A/2+.08,re,re+1.85,-1.15);const Me=[[E,L-q/2-.12],[L+q/2+.12,re-.08],[re+1.93,y]];for(const[pe,Ae]of Me)Ae-pe<.25||(a(s,.24,.62,Ae-pe,m-.12,.31,(pe+Ae)/2,r.blue,!0),a(s,.28,.06,Ae-pe,m-.12,.65,(pe+Ae)/2,r.white),h(s,[m-.12,.68,pe],[m-.12,.68,Ae]),a(s,.04,.045,Ae-pe,m-.12,1.18,(pe+Ae)/2,r.steel));function ke(pe,Ae,Ne){const Je=i.frontX+.2,Ie=m-1.2*t,We=Ae*i.leftBlockZ/9.5,ot=Ne*i.leftBlockZ/9.5,De=.12;F(pe,Je+De,Ie-De,We+De,ot-De,.025,"grass");for(const[ce,ue,Le,Se]of[[Je,Je+De,We,ot],[Ie-De,Ie,We,ot],[Je+De,Ie-De,We,We+De],[Je+De,Ie-De,ot-De,ot]]){const Ce=a(s,ue-ce,.1,Se-Le,(ce+ue)/2,.05,(Le+Se)/2,r.white,!0);Ce.name="Bordillo blanco · "+pe;const at=a(s,ue-ce,.025,Se-Le,(ce+ue)/2,.0125,(Le+Se)/2,r.blue,!0);at.name="Zócalo azul · "+pe}}ke("Césped superior frente al bloque blanco",7.1,11.9),ke("Césped superior al costado del portal",-1.65,.75);for(const pe of[E+2.05,y-2.05]){const Ae=m-1.25*t;d(v(Ae),x(pe),1.45,2.4,0),pe>0&&c(v(Ae),x(pe),.02,!0,!1,3);const Ne=pe>0?pe-3.1:pe+3.1;Math.abs(Ne-L)>q/2+1.8&&f(v(m-1.45),x(Ne),Math.PI/2)}return{edge:m,center:L,rHigh:re,rLow:fe,uX:Z,lX:te}}const ir=(i,e,t)=>Math.max(e,Math.min(t,i));function C2({halfX:i=15,halfZ:e=7,goalHalf:t=1.65,duration:n=180}={}){const s={active:!1,team:0,score:[0,0],remaining:n,ball:{x:0,y:.13,z:0,vx:0,vy:0,vz:0},shots:0,passes:0,goals:0,finished:!1,cooldown:0,request:0};function r(){Object.assign(s.ball,{x:0,y:.13,z:0,vx:0,vy:0,vz:0}),s.cooldown=.75}function o(u=0){Object.assign(s,{active:!0,team:u===1?1:0,score:[0,0],remaining:n,shots:0,passes:0,goals:0,finished:!1,request:0}),r()}function a(u,l,c,d=.5,f=!1){const p=s.ball,v=Math.hypot(l,c);if(!s.active||s.finished||s.cooldown>0||!v||Math.hypot(u.x-p.x,u.z-p.z)>1.55||p.y>.65)return!1;const x=f?7:7+ir(d,0,1)*12;return p.vx=l/v*x,p.vz=c/v*x,p.vy=f?.35:1.5+d*1.1,s.cooldown=.28,u.human&&(f?s.passes++:s.shots++),!0}function h(u,l){if(!s.active||s.finished)return null;if(u=ir(u,0,.035),s.remaining=Math.max(0,s.remaining-u),s.cooldown=Math.max(0,s.cooldown-u),s.request=Math.max(0,s.request-u),!s.remaining)return s.finished=!0,"finish";const c=s.ball;if(l&&s.cooldown===0&&c.y<.35&&Math.hypot(c.vx,c.vz)<3.8&&Math.hypot(l.x-c.x,l.z-c.z)<.9){const f=ir(l.x+l.dx*.65,-i+.15,i-.15),p=ir(l.z+l.dz*.65,-e+.15,e-.15);c.vx+=(f-c.x)*u*35,c.vz+=(p-c.z)*u*35}c.vy-=9.81*u,c.y+=c.vy*u,c.y<.13&&(c.y=.13,c.vy=Math.abs(c.vy)>.7?-c.vy*.36:0),c.x+=c.vx*u,c.z+=c.vz*u;const d=Math.exp(-(c.y<.15?1.75:.22)*u);if(c.vx*=d,c.vz*=d,Math.abs(c.x)>=i&&Math.abs(c.z)<t&&c.y<1.65){const f=c.x>0?0:1;return s.score[f]++,f===s.team&&s.goals++,r(),"goal"}return Math.abs(c.x)>i&&(c.x=Math.sign(c.x)*i,c.vx*=-.62),Math.abs(c.z)>e&&(c.z=Math.sign(c.z)*e,c.vz*=-.62),null}return{state:s,start:o,kick:a,step:h,reset:r}}function P2(i,e,t,{halfX:n,halfZ:s,goalHalf:r,ground:o}){const a=C2({halfX:n,halfZ:s,goalHalf:r}),h=a.state,u=De=>new i.MeshStandardMaterial({color:De,roughness:.88}),l=u("#eeede5"),c=u("#242d34"),d=u("#b88f70"),f=[u("#2355a1"),u("#dddcd2")],p=new i.Mesh(new i.SphereGeometry(.13,16,12),l);p.name="Balón físico R22",p.castShadow=!0,e.add(p);const v=new i.InstancedMesh(new i.IcosahedronGeometry(.033,0),c,12),x=new i.Object3D;for(let De=0;De<12;De++){const ce=1-2*(De+.5)/12,ue=De*2.399963,Le=Math.sqrt(1-ce*ce);x.position.set(Math.cos(ue)*Le*.12,ce*.12,Math.sin(ue)*Le*.12),x.updateMatrix(),v.setMatrixAt(De,x.matrix)}v.instanceMatrix.needsUpdate=!0,p.add(v);const m=[],S=new i.BoxGeometry(1,1,1),E=new i.SphereGeometry(.15,10,8);function y(De,ce,ue,Le,Se,Ce,at,Tt,$){const Fe=new i.Mesh(ce,ue);Fe.position.set(Le,Se,Ce),Fe.scale.set(at,Tt,$),Fe.castShadow=!0,De.add(Fe)}for(let De=0;De<4;De++){const ce=De<2?0:1,ue=new i.Group;ue.name="Futbolista NPC "+(De+1),ue.userData.photoReference="CAFETERIA-R13",e.add(ue),y(ue,S,f[ce],0,1.05,0,.35,.53,.23),y(ue,E,d,0,1.48,0,1,1,1);const Le=[];for(const Se of[-1,1]){const Ce=new i.Group;Ce.position.set(Se*.1,.79,0),Ce.userData.photoReference="CAFETERIA-R13",ue.add(Ce),y(Ce,S,c,0,-.35,0,.16,.7,.16),Le.push(Ce),y(ue,S,d,Se*.24,1.02,0,.12,.42,.13)}m.push({g:ue,legs:Le,team:ce,x:(ce===0?-1:1)*n*.48,z:(De%2?1:-1)*s*.55})}let F,L=null,q=0,U=!1,A=0,R=null,Z="",te=!1,re,fe,le=!0;function Me(De){try{fe??(fe=new(window.AudioContext||window.webkitAudioContext)),fe.resume().catch(()=>{});const ce=fe.createOscillator(),ue=fe.createGain(),Le=fe.currentTime;ce.type=De==="kick"?"triangle":"sine",ce.frequency.setValueAtTime(De==="kick"?120:De==="goal"?620:880,Le),ce.frequency.exponentialRampToValueAtTime(De==="kick"?55:430,Le+.18),ue.gain.setValueAtTime(.04,Le),ue.gain.exponentialRampToValueAtTime(.001,Le+.2),ce.connect(ue),ue.connect(fe.destination),ce.start(Le),ce.stop(Le+.21)}catch{}}const ke=De=>({x:De.x-t.x,z:De.z-t.z,dx:-Math.sin(De.yaw||0),dz:-Math.cos(De.yaw||0),human:!0}),pe=De=>!!De&&Math.abs(De.x-t.x)<n+.65&&Math.abs(De.z-t.z)<s+.65&&De.floor===0;function Ae(){if(!F)return;F.hidden=!h.active;const De=Math.ceil(h.remaining);F.textContent="FÚTBOL LOCAL · "+(h.team===0?"AZUL":"BLANCO")+"   "+h.score[0]+" – "+h.score[1]+"   "+Math.floor(De/60)+":"+String(De%60).padStart(2,"0")+(le?`
`+(h.finished?"Partido terminado · E para salir":"Clic izq. disparar · clic der. cargar · Q pase · R pedir pase · Tab datos · E salir")+`
Tiros `+h.shots+" · Pases "+h.passes+" · Goles de equipo "+h.goals+(U?" · Potencia "+Math.round(Math.min(1,(performance.now()-A)/1e3)*100)+"%":"")+(Z?`
`+Z:""):"")}function Ne(De,ce){a.start(De),L=null,q=0,Z="Partido contra NPC",re=ce,te=!1,U=!1,F||(F=document.createElement("div"),F.setAttribute("role","status"),F.style.cssText="position:fixed;top:100px;left:50%;transform:translateX(-50%);max-width:80vw;white-space:pre-line;text-align:center;background:#10243bed;color:#fff;border:1px solid #426795;border-radius:10px;padding:9px 15px;font:600 12px/1.55 system-ui;pointer-events:none;z-index:9997",document.body.append(F)),Me("whistle"),Ae()}function Je(){h.active=!1,U=!1,R=null,L=null,Ae()}function Ie(De,ce=!0){if(!h.active||!R)return!1;const ue=De.toLowerCase();if(!["q","r","tab","e"].includes(ue))return!1;if(!ce)return!0;if(ue==="e")return Je(),!0;if(ue==="tab")return le=!le,Ae(),!0;if(h.finished)return!0;const Le=ke(R);if(ue==="q"){const Se=m.filter(Ce=>Ce.team===h.team).sort((Ce,at)=>Math.hypot(Ce.x-Le.x,Ce.z-Le.z)-Math.hypot(at.x-Le.x,at.z-Le.z))[0];a.kick(Le,Se.x-Le.x,Se.z-Le.z,.35,!0)&&Me("kick")}return ue==="r"&&(h.request=2,Z="Pase solicitado"),!0}function We(De,ce){if(!h.active||!R)return!1;if(De===2)return ce?(U=!0,A=performance.now()):U=!1,!0;if(De===0&&ce){const ue=ke(R),Le=U?Math.min(1,(performance.now()-A)/1e3):.48;return a.kick(ue,ue.dx,ue.dz,Le)&&(Me("kick"),Z="Disparo"),U=!1,!0}return!1}function ot(De,ce){if(h.active&&!pe(ce)&&Je(),!h.active){p.position.set(t.x,o+.13,t.z);for(const Se of m)Se.g.position.set(t.x+Se.x,o,t.z+Se.z);return}R=ce;const ue=L===null?0:Math.min(.1,Math.max(0,(De-L)/1e3));L=De,q+=ue;const Le=ke(ce);for(;q>=1/60;){q-=1/60;const Se=a.step(1/60,Le);Se==="goal"&&(Z="¡Gol!",Me("goal")),Se==="finish"&&(Z="Partido finalizado",Me("whistle"),te||(te=!0,re==null||re(h.score[h.team]>h.score[1-h.team]?3:1)));for(const Ce of m){if(h.finished)continue;const at=h.ball,Tt=Math.hypot(Ce.x-at.x,Ce.z-at.z);let $=at.x+(Ce.team===0?-.4:.4),Fe=at.z+(Ce.z>0?.4:-.4);Tt>n*.7&&($=at.x*.4+(Ce.team===0?-n*.3:n*.3),Fe=Ce.z>0?s*.45:-s*.45);const Ee=$-Ce.x,be=Fe-Ce.z,Pe=Math.hypot(Ee,be)||1,Oe=Ce.team===h.team?1.85:2,He=Math.hypot(Ce.x-Le.x,Ce.z-Le.z);He>.6&&(Ce.x=ir(Ce.x+Ee/Pe*Oe/60,-n+.4,n-.4),Ce.z=ir(Ce.z+be/Pe*Oe/60,-s+.4,s-.4)),Ce.g.rotation.y=Math.atan2(Ee,be),Tt<.85&&Math.hypot(at.vx,at.vz)<2.2&&He>1&&(Ce.team===h.team&&h.request>0?(a.kick(Ce,Le.x-Ce.x,Le.z-Ce.z,.3,!0),h.request=0):(Ce.team!==h.team||He>2)&&a.kick(Ce,(Ce.team===0?n:-n)-Ce.x,-Ce.z,.65))}}p.position.set(t.x+h.ball.x,o+h.ball.y,t.z+h.ball.z),p.rotation.x+=h.ball.vz*ue/.13,p.rotation.z-=h.ball.vx*ue/.13;for(const Se of m)Se.g.position.set(t.x+Se.x,o,t.z+Se.z),Se.legs[0].rotation.x=h.finished?0:.35*Math.sin(De*.009),Se.legs[1].rotation.x=-Se.legs[0].rotation.x;Ae()}return{sim:a,inside:pe,start:Ne,leave:Je,input:Ie,pointer:We,update:ot,get active(){return h.active}}}function Lx(i,e,t){const n=o=>{o.preventDefault(),o.stopImmediatePropagation()},s=o=>{var h;const a=i();!(a!=null&&a.active)||!e()||/INPUT|TEXTAREA|SELECT/.test(((h=o.target)==null?void 0:h.tagName)||"")||a.input(o.key,!o.repeat)&&n(o)},r=o=>{const a=i();a!=null&&a.active&&e()&&o.target===t&&document.pointerLockElement===t&&a.pointer(o.button,o.type==="pointerdown")&&n(o)};window.addEventListener("keydown",s,!0),window.addEventListener("pointerdown",r,!0),window.addEventListener("pointerup",r,!0),window.addEventListener("contextmenu",o=>{var a;(a=i())!=null&&a.active&&e()&&o.target===t&&o.preventDefault()},!0)}const D2=Object.freeze({start:63,end:116,anchorX:14,anchorZ:2.5,roadZ:-25.2,roadWidth:7.4,fieldX:86,fieldZ:-39,fieldLength:30,fieldWidth:14,ground:-1.15,gateX:74.5,gateWidth:2.4});function I2({root:i,X:e,Z:t,group:n,box:s,beam:r,surface:o,mat:a,board:h,collisions:u,leafGeo:l,boxGeo:c,M:d}){var Q,ae;const f=D2,p=f.ground,v=n("Vía principal y campo deportivo R22");v.userData.photoReference="CAFETERIA-R13",v.userData.visualRevision="SPORTS-R22";const x=g=>e(f.anchorX-g),m=g=>t(f.anchorZ-g),S=(g,_,T,D,V,N,X)=>o(g,f.anchorX-_,f.anchorZ-T,D,V,N,X);v.userData.layoutRevision="SPORTS-STAIRS-R22.5";const E=a("#174a98",.94),y=a("#938a7d",.96),F=a("#d9dad3",.94),L=a("#303b3d",.88,.22),q=a("#dba440",.9),U=a("#a5a7a0",.96);a("#568448",.96);const A=a("#4b773e",.96),R=a("#796348",.97),Z=a("#375f38",.96),te=a("#bd4b30",.92),re=a("#858e91",.5,.5);for(const g of[y,E,U,F])g.userData.senatiSurface="concrete";L.userData.senatiSurface="metal",R.userData.senatiSurface="bark";const fe=new Qt;function le(g,_,T,D,V,N,X,W,ne=!1,xe=v){const we=s(xe,e(_),T,t(D),x(V),N,m(X),W,ne);return we.name=g,we}function Me(g,_,T=.025,D=L,V=v){return r(V,[x(g[0]),g[1],m(g[2])],[x(_[0]),_[1],m(_[2])],T,D)}function ke(g,_,T,D=c,V=v){const N=new xn(D,T,_.length);N.name=g;for(let X=0;X<_.length;X++){const[W,ne,xe,we,Ge,rt,Pt=0]=_[X],ft=V===i.getObjectByName("Relieve distante vía lateral R21");fe.position.set(ft?e(W):x(W),ne,ft?t(xe):m(xe)),fe.scale.set(we,Ge,rt),fe.rotation.set(0,Pt,0),fe.updateMatrix(),N.setMatrixAt(X,fe.matrix)}return N.instanceMatrix.needsUpdate=!0,N.computeBoundingSphere(),N.castShadow=N.receiveShadow=!0,V.add(N),N}function pe(g,_,T,D,V={}){const N=new At;N.name=g,N.position.set(x(_),p,m(T)),N.userData.campusAction={kind:"info",title:g,body:D,range:1.6,priority:-2,...V},v.add(N)}S("Terreno de conexión R22",89.5,-31.75,53,50.5,p-.015,"road"),S("Prolongación vía principal R22",89.5,f.roadZ,53,7.4,p,"road"),S("Enlace desde escaleras azules R22.4",61.65,f.roadZ,2.7,1.65,p,"road"),S("Vereda campo R22",89.5,-30,53,2.2,p+.12,"concrete"),S("Vereda académica R22",93.5,-20.1,45,2,p+.12,"concrete"),S("Explanada de concreto junto al campo R22.5",66.8,-34.3,6.7,6.3,p+.12,"concrete"),S("Jardines académicos R22",93.5,-17.9,45,2.4,p+.12,"grass");const Ae=[];for(let g=63;g<116;g+=2.5)for(const _ of[-28.9,-21.5])(_===-28.9||g>=71)&&Ae.push([g+Math.min(2.5,116-g)/2,p+.06,_,e(Math.min(2.5,116-g)),.12,t(.14)]);ke("Bordillos amarillos R22",Ae,q);for(let g=0;g<8;g++)le("Paso peatonal pintado R22",2.2,.008,.45,79,p+.025,-28.1+g*.83,F);for(let g=0;g<5;g++)le("Reparación discreta pavimento",.85,.009,.61,68+g*9,p+.024,-25.9+g%2*.65,U),le("Registro de drenaje R22",.53,.012,.38,69+g*9,p+.145,-29.75,L);const Ne=n("Campo de fútbol SENATI R22");Ne.userData.photoReference="CAFETERIA-R13",Ne.userData.visualRevision="FOOTBALL-R22",S("Campo de fútbol · césped deportivo R22",86,-39,32,16,p+.035,"grass");const Je=[];for(let g=0;g<5;g++)Je.push([73.2+g*6.4,p+.05,-39,e(3.18),.009,t(15.8)]);ke("Franjas césped deportivo",Je,A,c,Ne);function Ie(g,_,T,D){le("Línea blanca campo",T,.009,D,g,p+.066,_,F,!1,Ne)}for(const g of[71,101])Ie(g,-39,.075,14);for(const g of[-46,-32])Ie(86,g,30,.075);Ie(86,-39,.075,14);const We=new Ye(new mr(1.85,1.92,48),F);We.rotation.x=-Math.PI/2,We.position.set(x(86),p+.072,m(-39)),We.scale.set(e(1),t(1),1),Ne.add(We);for(const g of[-1,1]){const _=86+g*15,T=_+g*.85;Ie(_-g*3.2,-39,.075,6.1);for(const W of[-42.05,-35.95])Ie(_-g*1.6,W,3.2,.075);Ie(_-g*2.2,-39,.13,.13);const D=new At;D.name="Portería con red 3D",D.userData.photoReference="CAFETERIA-R13",Ne.add(D);for(const W of[-40.65,-37.35])Me([_,p+.06,W],[_,p+1.71,W],.035,F,D),Me([_,p+1.71,W],[T,p+1.45,W],.025,F,D),Me([T,p+.06,W],[T,p+1.45,W],.025,F,D);Me([_,p+1.71,-40.65],[_,p+1.71,-37.35],.035,F,D);const V=[],N=(W,ne)=>V.push(x(W[0]),W[1],m(W[2]),x(ne[0]),ne[1],m(ne[2]));for(let W=0;W<=16;W++){const ne=-40.65+W*3.3/16;N([_,p+1.71,ne],[T,p+1.45,ne]),N([T,p+1.45,ne],[T,p+.06,ne])}for(let W=0;W<8;W++){const ne=p+.08+W*.195;N([T,ne,-40.65],[T,ne,-37.35]);for(const xe of[-40.65,-37.35])N([_,ne,xe],[T,ne,xe])}const X=new Ht;X.setAttribute("position",new Ct(V,3)),D.add(new dr(X,new Is({color:"#e4e3d9",transparent:!0,opacity:.85})))}function ot(g,_){const T=Math.hypot(_[0]-g[0],_[1]-g[1]),D=(_[0]-g[0])/T,V=(_[1]-g[1])/T,N=Math.abs(D)>.5;le("Muro amarillo perimetral campo",N?T:.17,.58,N?.17:T,(g[0]+_[0])/2,p+.29,(g[1]+_[1])/2,q,!0,Ne);const X=[],W=(Ge,rt,Pt,ft,st,zt)=>X.push(x(Ge),rt,m(Pt),x(ft),st,m(zt));for(let Ge=0;Ge<=Math.ceil(T/.19);Ge++){const rt=Math.min(T,Ge*.19),Pt=g[0]+D*rt,ft=g[1]+V*rt;W(Pt,p+.58,ft,Pt,p+3.55,ft)}for(let Ge=p+.58;Ge<=p+3.56;Ge+=.19)W(g[0],Ge,g[1],_[0],Ge,_[1]);const ne=new Ht;ne.setAttribute("position",new Ct(X,3));const xe=new dr(ne,new Is({color:"#293436"}));xe.name="Malla metálica campo",Ne.add(xe);const we=[];for(let Ge=0;Ge<=Math.ceil(T/2.4);Ge++){const rt=Math.min(T,Ge*2.4);we.push([g[0]+D*rt,p+1.8,g[1]+V*rt,.065,3.6,.065])}ke("Postes del cerramiento",we,L,c,Ne);for(const Ge of[p+.62,p+3.55])Me([g[0],Ge,g[1]],[_[0],Ge,_[1]],.026,L,Ne)}const De=f.gateX-f.gateWidth/2,ce=f.gateX+f.gateWidth/2;ot([70,-47],[102,-47]),ot([70,-47],[70,-31]),ot([102,-47],[102,-31]),ot([70,-31],[De,-31]),ot([ce,-31],[102,-31]);const ue=n("Portón deportivo abierto R22",x(De),p,m(-31));ue.userData.photoReference="CAFETERIA-R13";const Le=new At;Le.userData.photoReference="CAFETERIA-R13",ue.add(Le),Le.rotation.y=3*Math.PI/2;const Se=e(f.gateWidth);for(let g=0;g<=12;g++)s(Le,.035,2.65,.035,Se*g/12,1.325,0,L);for(const g of[.08,1.25,2.65])s(Le,Se,.06,.055,Se/2,g,0,L);const Ce={x0:x(De)-.06,x1:x(De)+.06,z0:m(-31),z1:m(-31)+Se},at={x0:x(ce),x1:x(De),z0:m(-31)-.06,z1:m(-31)+.06};u.push(Ce);let Tt=Math.PI/2,$=null,Fe=!1;function Ee(g,_){var V;const T=!_||_.floor!==0||Math.hypot(_.x-x(f.gateX),_.z-m(-31))<3.5||((V=_.peers)==null?void 0:V.some(N=>N.floor===0&&Math.hypot(N.x-x(f.gateX),N.z-m(-31))<3.5)),D=$===null?.03:Math.min(.08,Math.max(0,(g-$)/1e3));if($=g,Tt=hr.clamp(Tt+(T?1:-1)*D*4,0,Math.PI/2),Le.rotation.y=Math.PI+Tt,T&&Fe){const N=u.indexOf(at);N>=0&&u.splice(N,1),Fe=!1}else!T&&Tt<.03&&!Fe&&(u.push(at),Fe=!0)}ue.userData.updateGate=Ee,S("Acceso al campo deportivo R22",f.gateX,-30.8,2.3,1.6,p+.035,"concrete");const be=[];for(let g=0;g<13;g++){const _=70.4+g*2.45;Math.abs(_-f.gateX)<1.65||(be.push([_,p+.48,-29.4,1,1,1]),u.push({x0:x(_)-.09,x1:x(_)+.09,z0:m(-29.4)-.09,z1:m(-29.4)+.09}))}ke("Bolardos cilíndricos amarillos R22",be,q,new ln(.078,.095,.96,12)),pe("Jugar fútbol · E",f.gateX,-32.15,"Partido de tres minutos contra NPC. Elige equipo. El portón se abre automáticamente al acercarte.",{football:!0,range:2});const Pe=n("Punto de llegada campo R22.2",x(62.3),p,m(-25.2));Pe.userData.visualOnly=!0,Pe.userData.photoReference="CAFETERIA-R13";const Oe=n("Señal de acceso al campo R22.2",x(74.5),p,m(-28.2));Oe.userData.photoReference="CAFETERIA-R13",s(Oe,.08,1.65,.08,0,.825,0,L),h(Oe,`CAMPO DE FÚTBOL
↑ ACCESO`,2.15,.66,0,1.78,0,"#174a98");const He=n("Señal junto a escaleras azules R22.4",x(64.2),p,m(-28));He.userData.photoReference="CAFETERIA-R13",s(He,.075,1.55,.075,0,.775,0,L),h(He,"CAMPO DE FÚTBOL →",2.15,.46,0,1.67,0,"#174a98",Math.PI/2);const Qe=P2(x2,Ne,{x:x(86),z:m(-39)},{halfX:e(15),halfZ:t(7),goalHalf:t(1.65),ground:p+.06});i.userData.football=Qe,S("Patio posterior talleres deportivos R22",86,-51.8,38,8.2,p,"road");for(let g=0;g<3;g++){const _=74+g*12,T=10.8,D=7,V=-53,N=3.9+g*.2,X=V+D/2,W=V-D/2,ne=n("Taller industrial R22 "+(g+1));ne.userData.photoReference="CAFETERIA-R13",le("Muro posterior taller",T,N,.22,_,p+N/2,W,y,!0,ne);for(const rt of[-1,1])le("Muro lateral taller",.22,N,D,_+rt*T/2,p+N/2,V,y,!0,ne),le("Paño frontal taller",T/2-1,N,.22,_+rt*(T/4+.5),p+N/2,X,F,!0,ne),le("Columna azul taller",.23,N,.3,_+rt*(T/2-.15),p+N/2,X+.03,E,!0,ne),le("Ventanal horizontal taller",T/2-1.5,1.02,.045,_+rt*(T/4+.5),p+2.63,X+.13,d.glass,!1,ne);const xe=.27,we=Math.tan(xe)*e(T/2);for(const rt of[-1,1]){const Pt=le("Cubierta metálica a dos aguas",T/2/Math.cos(xe)+.18,.12,D+.4,_+rt*T/4,p+N+we/2,V,y,!1,ne);Pt.rotation.z=rt*xe;for(let ft=0;ft<15;ft++){const st=le("Nervadura cubierta",T/2/Math.cos(xe),.025,.035,_+rt*T/4,p+N+we/2+.075,V-D/2+ft*D/14,re,!1,ne);st.rotation.z=rt*xe}}const Ge=new bi;Ge.moveTo(-e(T/2),0),Ge.lineTo(e(T/2),0),Ge.lineTo(0,we),Ge.closePath();for(const rt of[X,W]){const Pt=new Ye(new gl(Ge),new rn({color:"#b9b1a2",roughness:.96,side:Kt}));Pt.position.set(x(_),p+N,m(rt)),Pt.name="Tímpano taller industrial",ne.add(Pt)}le("Dintel superior taller",2.1,N-2.6,.26,_,p+(N+2.6)/2,X,E,!1,ne),S("Recepción taller "+(g+1),_,V,T-.35,D-.35,p,"concrete");for(const rt of[-1,1]){le("Mesa de trabajo provisional",1.45,.12,.72,_+rt*2,p+.9,V+.5,U,!0,ne);for(const Pt of[-.6,.6])for(const ft of[-.25,.25])le("Pata mesa taller",.055,.84,.055,_+rt*2+Pt,p+.42,V+.5+ft,L,!1,ne);le("Armario técnico provisional",.8,1.8,.48,_+rt*3,p+.9,V-2.5,E,!0,ne)}pe("Taller industrial "+(g+1),_,X-.8,"Área de formación técnica provisional. La distribución interior no está confirmada por las fotografías.")}const gt=n("Edificación académica azul y blanca R22");gt.userData.photoReference="CAFETERIA-R13",S("Acceso académico vía principal R22",100,-16.8,25,3.4,p+.12,"concrete");const St=-15,k=-6.5;le("Muro beige longitudinal R22",27,5.6,.26,91.5,p+2.8,St,y,!0,gt);for(const g of[107.2,113.8])le("Columna alta azul SENATI R22",.48,6.2,.7,g,p+3.1,St-.25,E,!0,gt);for(const g of[107.95,113.05])le("Paño blanco académico R22",1.5,3.2,.22,g,p+1.6,St,F,!0,gt),le("Vidrio académico R22",1.35,2.3,.055,g,p+1.5,St-.14,d.glass,!1,gt);le("Volumen superior acceso",7.3,2.25,8.5,110.5,p+4.35,(St+k)/2,F,!1,gt),le("Cubierta entrada académica",7.6,.22,8.7,110.5,p+5.6,(St+k)/2,E,!1,gt),le("Muro posterior recepción",7.3,3.25,.24,110.5,p+1.625,k,y,!0,gt);for(const g of[106.9,114.1])le("Muro lateral recepción",.23,3.25,8.4,g,p+1.625,(St+k)/2,y,!0,gt);S("Recepción académica R22",110.5,-10.75,7,8.1,p+.12,"tile"),h(gt,"SENATI",e(5.8),.72,x(110.5),p+3.7,m(St-.36),"#174a98",0).name="Letrero SENATI R22",h(gt,`SENATI
TECNOLOGÍA Y
FORMACIÓN`,e(1.75),3.2,x(88),p+2.5,m(St-.15),"#174a98",0).name="Banner institucional vía principal R22",pe("Información académica R22",110.5,-14,"Recepción académica recreada. Las aulas no visibles no se han modelado.");const C=i.getObjectByName("Relieve distante vía lateral R21");if(C){let V=function(W,ne){const xe=(W-135)/92,we=Math.sin(Math.PI*Math.min(1,Math.max(0,xe)));return Math.max(0,we*(22+10*Math.sin(ne*.035)+7*Math.cos(ne*.061)+3*Math.sin(ne*.115)))};for(const W of[...C.children])C.remove(W),(Q=W.geometry)==null||Q.dispose(),(ae=W.material)==null||ae.dispose();C.position.set(0,-1.3,0);const g=[],_=[],T=18,D=60;for(let W=0;W<=T;W++)for(let ne=0;ne<=D;ne++){const xe=135+W*92/T,we=-130+ne*260/D;if(g.push(e(xe),V(xe,we),t(we)),W<T&&ne<D){const Ge=W*(D+1)+ne;_.push(Ge,Ge+D+1,Ge+1,Ge+1,Ge+D+1,Ge+D+2)}}const N=new Ht;N.setAttribute("position",new Ct(g,3)),N.setIndex(_),N.computeVertexNormals(),C.add(new Ye(N,new rn({color:"#78828e",roughness:1,side:Kt})));const X=[];for(let W=0;W<480;W++){const ne=145+W*47%540/10,xe=-73+W*73%1460/10,we=.65+W%4*.24;X.push([ne,V(ne,xe)+we/2-.18,xe,e(.8+W%3*.35),we,t(.7+W%5*.16)])}for(let W=0;W<4;W++)ke("Viviendas lejanas instanciadas "+W,X.filter((ne,xe)=>xe%4===W),[F,y,U,a("#b09b86",.96)][W],c,C)}const de=[];function G(g,_,T,D,V){const N=n(V?"Árbol florido vía R22":"Árbol ornamental vía R22",x(g),p+.12,m(_));N.userData.photoReference="CAFETERIA-R13",r(N,[0,0,0],[.24,T*.54,.1],.18,R),r(N,[.24,T*.54,.1],[.55,T*.86,0],.11,R);const X=new At;X.userData.photoReference="CAFETERIA-R13",N.add(X),de.push(X);const W=new xn(l,Z,94);for(let ne=0;ne<94;ne++){const xe=ne*2.399963,we=D*Math.sqrt((ne+.5)/94);fe.position.set(Math.cos(xe)*we,T*.83+Math.sin(ne*2.1)*.35,Math.sin(xe)*we*.75),fe.scale.set(.25+ne%5*.055,.14+ne%3*.04,.31),fe.rotation.set(ne*.23,xe,0),fe.updateMatrix(),W.setMatrixAt(ne,fe.matrix)}W.instanceMatrix.needsUpdate=!0,W.computeBoundingSphere(),W.castShadow=!0,X.add(W);for(let ne=0;ne<9;ne++){const xe=ne*2.399963,we=Math.cos(xe)*D,Ge=Math.sin(xe)*D*.75;r(N,[.2,T*.43,0],[we*.77,T*.77,Ge*.77],.06,R);for(let rt=0;rt<3;rt++)r(N,[we*.65,T*.71,Ge*.65],[we*(.9+rt*.08)+.17,T*.83+rt*.1,Ge*(.9+rt*.08)],.018,R)}if(V){const ne=new xn(l,te,55);for(let xe=0;xe<55;xe++){const we=xe*2.399963,Ge=D*.92*Math.sqrt((xe+.5)/55);fe.position.set(Math.cos(we)*Ge,T*.86+Math.sin(xe)*.21,Math.sin(we)*Ge*.72),fe.scale.set(.13,.09,.15),fe.updateMatrix(),ne.setMatrixAt(xe,fe.matrix)}ne.instanceMatrix.needsUpdate=!0,ne.computeBoundingSphere(),X.add(ne);for(let xe=0;xe<11;xe++){const we=xe*2.4;r(N,[Math.cos(we)*D*.7,T*.78,Math.sin(we)*D*.53],[Math.cos(we)*D*.73,T*.78-.46,Math.sin(we)*D*.55],.027,R)}}u.push({x0:x(g)-.22,x1:x(g)+.22,z0:m(_)-.22,z1:m(_)+.22})}for(const[g,_]of[73,82,91,100,105].entries())G(_,-17.9,3.7+g%3*.45,1.2+g%2*.3,g%2===0);const me=[];new oi(1,1,1);const ie=new Jn(.15,10,8),Ve=a("#b58c6d",.91),b=a("#245394",.91);for(let g=0;g<5;g++){const _=n("Estudiante en circulación R22 "+(g+1),x(72+g*7),p+.12,m(g%2?-20.1:-30));_.userData.photoReference="CAFETERIA-R13",s(_,.34,.51,.22,0,1.08,0,g%3===0?F:b),s(_,.28,.37,.13,0,1.07,-.16,L);const T=new Ye(ie,Ve);T.position.y=1.48,_.add(T);const D=[];for(const V of[-1,1]){const N=new At;N.userData.photoReference="CAFETERIA-R13",N.position.set(V*.1,.8,0),_.add(N),s(N,.16,.7,.17,0,-.35,0,L),s(N,.17,.1,.23,0,-.75,.04,L),D.push(N),s(_,.12,.42,.13,V*.24,1.02,0,Ve)}me.push({g:_,legs:D,x:72+g*7,z:g%2?-20.1:-30,phase:g*1.7})}const z=new rn({color:"#e6e3d9",roughness:.6,emissive:"#ffe4b5",emissiveIntensity:0}),H=[];for(const[g,_]of[67,77,88,99,110].entries()){const T=n("Alumbrado vía R22",x(_),p,m(-21.65));T.userData.photoReference="CAFETERIA-R13";const D=a(g===0?"#858e91":"#874438",.86,.2);r(T,[0,0,0],[0,5.1,0],.055,D);for(const N of g===0?[-1,1]:[-1]){const X=new ml([new K(0,4.75,0),new K(0,5.12,N*.18),new K(0,5.52,N*.85),new K(0,5.58,N*1.25)]);T.add(new Ye(new io(X,12,.035,6,!1),D)),s(T,.24,.09,.36,0,5.55,N*1.3,L),s(T,.18,.024,.3,0,5.49,N*1.3,z)}const V=new vl("#ffe1b4",0,11,2);V.position.set(0,5.35,-1.1),T.add(V),H.push(V)}let P=null,B=-1/0;const se=i.userData.tickCafeR16;return i.userData.tickCafeR16=(g,_)=>{var D,V,N;if(se==null||se(g,_),!P&&g-B>1e3){let X=i;for(;X.parent;)X=X.parent;P=X.getObjectByName("Cielo atmosférico · solo visual"),B=g}const T=((N=(V=(D=P==null?void 0:P.material)==null?void 0:D.uniforms)==null?void 0:V.night)==null?void 0:N.value)||0;z.emissiveIntensity=T*1.7;for(const X of H)X.intensity=T&&_&&Math.hypot(_.x-X.parent.position.x,_.z-X.parent.position.z)<13?T*35:0;for(let X=0;X<de.length;X++)de[X].rotation.z=.008*Math.sin(g*.0012+X);Ee(g,_);for(const X of me){const W=g*55e-5+X.phase,ne=x(X.x+1.35*Math.sin(W));if(!_||Math.hypot(_.x-ne,_.z-X.g.position.z)>.75)X.g.position.x=ne,X.g.rotation.y=Math.cos(W)>0?Math.PI/2:-Math.PI/2,X.legs[0].rotation.x=.28*Math.sin(g*.006+X.phase),X.legs[1].rotation.x=-X.legs[0].rotation.x;else for(const xe of X.legs)xe.rotation.x=0}Qe.update(g,_)},{zone:v,field:Ne,game:Qe}}const Ux=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],ze=(i,e=.83,t=0)=>new rn({color:i,roughness:e,metalness:t}),L2=hr.clamp;function zx(i,e){const t={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return t?Math.abs(Number(i.pos_x)-t.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2+t.frontOffset))<.03:!1}function Nx(i,e){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2-1.5))<.03}function ts(i,e,t,n,s,r){const o=i/2,a=e/2,h=new Ht;h.setAttribute("position",new Ct([-o,r,-a,o,r,-a,o,s,a,-o,s,a,-o,n,-a,o,n,-a,o,t,a,-o,t,a],3)),h.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const u=h.toNonIndexed();return u.computeVertexNormals(),u}function U2(i,{width:e=56,depth:t=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:o}={}){var ie,Ve;const a=new At;a.name="Exterior · recorrido del video 1–7",i.add(a);const h=e/56,u=t/38,l=b=>b*h,c=b=>b*u,d=[...r],f=[],p=[],v={blue:ze(n),white:ze("#ecece6"),concrete:ze("#aaa79e"),stone:ze("#6c706e"),yellow:ze("#d6ad59"),steel:ze("#adb7b9",.29,.75),black:ze("#232e34"),red:ze("#a53b34"),green:ze("#78a349"),grass:ze("#648c40"),foliage:ze("#34633d"),leaf:ze("#487a44"),trunk:ze("#75634d"),glass:ze("#253d42",.26,.3),orange:ze("#ed783a"),bag:ze("#40ac69"),violet:ze("#a29dc4"),lilac:ze("#c0badb")},x=new oi(1,1,1),m=new ar(1,1);function S(b,z,H,P,B,se,Q,ae,g=!1){const _=new Ye(x,ae);if(_.scale.set(z,H,P),_.position.set(B,se,Q),_.castShadow=H>.15,_.receiveShadow=!0,b.add(_),g){_.updateWorldMatrix(!0,!1);const T=new xi().setFromObject(_);d.push({x0:T.min.x,x1:T.max.x,z0:T.min.z,z1:T.max.z})}return _}function E(b,z=0,H=0,P=0){const B=new At;return B.name=b,B.position.set(z,H,P),a.add(B),p.push(b),B}function y(b,z,H,P=.035,B=v.steel){const se=new K(...z),Q=new K(...H),ae=Q.clone().sub(se),g=new Ye(new ln(P,P,ae.length(),6),B);return g.position.copy(se.add(Q).multiplyScalar(.5)),g.quaternion.setFromUnitVectors(new K(0,1,0),ae.normalize()),b.add(g),g}function F(b){const z=document.createElement("canvas");z.width=z.height=256;const H=z.getContext("2d");H.fillStyle=b==="asphalt"?"#26292c":b==="road"?"#a8a9a6":b==="brick"?"#8d9290":b==="grass"?"#6f9245":b==="tile"?"#bcbeb9":"#b5b4ad",H.fillRect(0,0,256,256);let P=78;const B=()=>(P=P*1664525+1013904223>>>0,P/4294967296);for(let Q=0;Q<2400;Q++){const ae=B();H.fillStyle=`rgba(${ae>.5?"255,255,230":"40,48,30"},.09)`,H.fillRect(B()*256,B()*256,1+B()*3,1+B()*3)}if(H.strokeStyle=b==="brick"?"#616a68":"#92948e",H.lineWidth=1,b==="brick")for(let Q=-32;Q<288;Q+=32)for(let ae=-64;ae<288;ae+=64)H.strokeRect(ae+(Q%64?32:0),Q,64,32);else if(b==="tile")for(let Q=0;Q<4;Q++)H.strokeRect(Q*64,0,64,256);else if(b==="road"){H.strokeStyle="#7f817e",H.lineWidth=2,H.strokeRect(0,0,256,256),H.lineWidth=1,H.strokeStyle="#8d8f8b";for(let Q=0;Q<3;Q++){H.beginPath();let ae=B()*256,g=B()*256;H.moveTo(ae,g);for(let _=0;_<7;_++)ae+=(B()-.5)*60,g+=(B()-.2)*40,H.lineTo(ae,g);H.stroke()}}else b!=="grass"&&b!=="asphalt"&&H.strokeRect(0,0,256,256);const se=new Tn(z);return se.colorSpace=nn,se.wrapS=se.wrapT=Fn,b==="brick"&&(se.center.set(.5,.5),se.rotation=Math.PI/4),se}const L={road:F("road"),asphalt:F("asphalt"),brick:F("brick"),concrete:F("concrete"),grass:F("grass"),tile:F("tile")},q=new Map;function U(b,z,H,P,B,se=0,Q="concrete"){z=l(z),H=c(H),P=l(P),B=c(B);const ae=`${Q}:${P}:${B}`;if(!q.has(ae)){const _=L[Q].clone(),T=Q==="tile"?4:Q==="brick"?2:Q==="road"?6:4,D=Q==="tile"?1.18:T;_.repeat.set(P/T,B/D),q.set(ae,new rn({map:_,roughness:.97}))}const g=S(a,P,.12,B,z,se-.06+(f.length+1)*15e-5,H,q.get(ae));if(g.name=b,se>-1.1){const _=se-.1,T=S(a,P-.02,_+1.31,B-.02,z,(_-1.31)/2,H,v.concrete);T.name="Relleno · "+b}return f.push({x0:z-P/2,x1:z+P/2,z0:H-B/2,z1:H+B/2,y:se}),g}function A(b,z,H,P,B,se,Q,ae="#1251cb",g=0){const _=document.createElement("canvas");_.width=1024,_.height=512;const T=_.getContext("2d");T.fillStyle=ae,T.fillRect(0,0,1024,512),T.fillStyle="#fff",T.textAlign="center",T.textBaseline="middle";const D=z.split(`
`);T.font=`bold ${D.length>3?49:68}px Arial`,D.forEach((X,W)=>T.fillText(X,512,256+(W-(D.length-1)/2)*86,970));const V=new Tn(_);V.colorSpace=nn;const N=new Ye(new vn(H,P),new bn({map:V,side:Kt}));return N.position.set(B,se,Q),N.rotation.y=g,b.add(N),N}function R(b,z,H){y(b,[z[0],z[1]+1,z[2]],[H[0],H[1]+1,H[2]]);const P=Math.ceil(Math.hypot(H[0]-z[0],H[2]-z[2])/1.8);for(let B=0;B<=P;B++){let se=B/P;const Q=z.map((ae,g)=>ae+(H[g]-ae)*se);y(b,Q,[Q[0],Q[1]+1,Q[2]],.027)}}function Z(b,z,H,P,B,se,Q,ae=0,g=!1){const _=E(b,l(z),0,c(H));_.rotation.y=ae;const T=8;for(let D=0;D<T;D++){const V=(Q-se)*(D+1)/T;S(_,P,V,B/T,0,se+V/2,B/2-(D+.5)*B/T,g?v.yellow:v.stone),S(_,P,.022,.055,0,se+V+.012,B/2-D*B/T-.04,v.steel)}for(const D of[-P/2+.16,0,P/2-.16])R(_,[D,se,B/2],[D,Q,-B/2]);f.push({x0:l(z)-P/2,x1:l(z)+P/2,z0:c(H)-B/2,z1:c(H)+B/2,stairs:!0,x:l(z),z:c(H),rot:ae,w:P,run:B,low:se,high:Q})}function te(b,z,H,P,B,se,Q,ae=0,g){const _=E(b,l(z),0,c(H));_.rotation.y=ae;const T=new Ye(ts(P,B,se,Q,g??se-.13,g??Q-.13),v.concrete);T.name="Superficie de la rampa",T.receiveShadow=!0,_.add(T);for(const D of[-1,1]){const V=D*P/2,N=new Ye(ts(.16,B,se+.69,Q+.69,se-.05,Q-.05),D<0?v.blue:v.white);N.position.x=V,N.castShadow=N.receiveShadow=!0,_.add(N),R(_,[V,se,B/2],[V,Q,-B/2]),N.updateWorldMatrix(!0,!1);const X=new xi().setFromObject(N);d.push({x0:X.min.x,x1:X.max.x,z0:X.min.z,z1:X.max.z})}if(g===void 0)for(let D=.18;D<B;D+=.18){const V=se+(Q-se)*D/B;S(_,P,.012,.018,0,V+.012,B/2-D,v.stone)}f.push({ramp:!0,x:l(z),z:c(H),rot:ae,w:P,run:B,low:se,high:Q})}function re(b,z,H=0,P=!1,B=!1,se=P?6.3:4.1){b=l(b),z=c(z);const Q=E(P?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",b,H,z),ae=se,g=P?ae/6.3:1;if(y(Q,[0,0,0],[.13*g,ae,0],P?.21*g:.15,v.trunk),y(Q,[0,0,0],[.025*g,1.1*g,0],P?.22*g:.16,v.white),P)for(let _=0;_<9;_++){let T=_*Math.PI*2/9;const D=new Ye(m,v.leaf);D.scale.set(.46*g,.18*g,2.1*g),D.position.set(Math.sin(T)*1.2*g,ae-.25*g,Math.cos(T)*1.2*g),D.rotation.set(-.25,T,0),Q.add(D)}else for(let _=0;_<5;_++){let T=_*2.4;y(Q,[.06,2.1,0],[Math.cos(T),ae-.5,Math.sin(T)],.055,v.trunk);const D=new Ye(m,_%2?v.foliage:v.leaf);if(D.scale.set(1.45,.9,1.35),D.position.set(Math.cos(T)*.65,ae-.2+_%2*.35,Math.sin(T)*.65),D.castShadow=!0,Q.add(D),B){const V=new Ye(m,ze("#bc684c"));V.scale.set(.9,.18,.7),V.position.copy(D.position).add(new K(0,.8,0)),Q.add(V)}}return d.push({x0:b-.25,x1:b+.25,z0:z-.25,z1:z+.25}),Q}function fe(b,z,H,P,B=0,se=!1){const Q=l(b),ae=c(z),g=l(H),_=c(P),T=E("Jardinera elevada · piedra y césped");if(S(T,g,.45,_,Q,B-.22,ae,v.stone,!0),U("Césped",b,z,H-.16,P-.16,B+.02,"grass"),se)for(let D=0;D<Math.ceil(H/.9);D++){const V=l(b-H/2+(D+.5)*H/Math.ceil(H/.9)),N=new Ye(m,v.foliage);N.scale.set(.75,.9,.72),N.position.set(V,B+.8,ae),T.add(N);for(let X=0;X<3;X++){const W=new Ye(m,X%2?v.violet:v.lilac);W.scale.set(.1,.08,.1),W.position.set(V+.35*Math.cos(D+X*2),B+1+X*.15,ae+.6),T.add(W)}}return T}function le(b,z,H=0){const P=E("Agave",l(b),H,c(z));for(let B=0;B<9;B++){const se=B*2.4,Q=new Ye(new is(.11,.85,4),v.leaf);Q.position.set(Math.cos(se)*.22,.32,Math.sin(se)*.22),Q.rotation.set(Math.cos(se)*.5,0,Math.sin(se)*.5),P.add(Q)}}function Me(b,z,H=0,P=0){const B=E("Banca de granito oscuro",l(b),P,c(z));B.rotation.y=H,S(B,3.3,.16,.72,0,.47,0,v.black,!0);for(const se of[-1.2,1.2])S(B,.24,.4,.62,se,.2,0,v.stone)}function ke(b,z,H=!1){const P=E(H?"Farola doble":"Poste rojo con luminaria",l(b),-1.15,c(z));S(P,.3,.3,.3,0,.15,0,v.red),y(P,[0,0,0],[0,6,0],.065,H?v.steel:v.red);for(const B of H?[-1,1]:[1])y(P,[0,5.5,0],[B*.95,6.2,0],.045),S(P,.43,.09,.22,B*1,6.2,0,v.white)}function pe(b,z,H=-1.15){const P=E("Cono naranja",l(b),H,c(z));S(P,.45,.045,.45,0,.025,0,v.orange);const B=new Ye(new is(.19,.67,10),v.orange);B.position.y=.36,P.add(B);const se=new Ye(new ln(.1,.13,.11,10),v.white);se.position.y=.4,P.add(se)}function Ae(b,z,H,P,B=0,se=!1){const Q=E(b,l(z),0,c(H));Q.rotation.y=B;for(let ae=-P/2;ae<=P/2;ae+=se?.2:.35)S(Q,.035,2.45,.035,ae,1.23,0,v.black);for(const ae of[.2,1.2,2.4])S(Q,P,.055,.065,0,ae,0,v.black);for(const ae of[-P/2,P/2])S(Q,.12,2.65,.12,ae,1.32,0,v.black);se&&R(Q,[-P/2,0,0],[P/2,0,0])}function Ne(b,z,H="#d9dfe0",P=0,B=!1,se=!1){const Q=E(B?"Camión de prácticas":se?"Furgón estacionado":"Auto estacionado",l(b),-1.15,c(z));Q.rotation.y=P;const ae=ze(H,.4,.25);S(Q,1.85,.57,B?5.8:4.1,0,.68,0,ae,!0),S(Q,1.67,se?1.55:.82,B?1.7:se?3.4:2.25,0,se?1.7:1.28,B?1.85:-.1,ae),S(Q,1.52,.52,.035,0,se?1.95:1.48,B?2.72:se?1.72:1.04,v.glass);for(const g of[-1,1]){S(Q,.03,.49,B?1.38:1.9,g*.85,1.45,B?1.85:-.1,v.glass);for(const _ of[-1.36,1.36]){const T=new Ye(new ln(.35,.35,.18,12),v.black);T.rotation.z=Math.PI/2,T.position.set(g*.91,.36,_),Q.add(T)}S(Q,.39,.15,.04,g*.55,.75,B?2.93:2.07,v.white)}if(B){S(Q,1.88,.16,4,0,1.02,-.9,v.stone);for(const g of[-2.7,-.9,.8])S(Q,1.85,.43,.07,0,1.3,g,v.white)}}U("Suelo general",4,0,144,112,-1.3),U("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),U("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),U("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const Je=s?s.westX/h:-29;U("Plaza de las zonas de seguridad 3 y 4",(Je-49)/2,0,Je+49,46,0),U("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),o||U("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),U("Vereda junto a talleres",0,-30.1,88,2.2,-.96),U("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),U("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const Ie=-34.4,We=E("Acceso 2 · muro azul y escalinata"),ot=E("Vía lateral y jardines R21");ot.userData.photoReference="CAFETERIA-R13",ot.userData.visualRevision="SIDE-ROAD-R21";const De={wallStart:-17.45,wallEnd:23.5,wallZ:21.2,walkZ:22.2,walkWidth:1.45,walkY:-.96};{const b=ze("#16417d",.89),z=ze("#a39f94",.96),H=ze("#c8a34c",.93),P=ze("#525858",.97),B=ze("#a3abad",.42,.6);b.userData.senatiSurface="concrete",z.userData.senatiSurface="concrete",B.userData.senatiSurface="metal";const{wallStart:se,wallEnd:Q,wallZ:ae,walkY:g}=De,_=S(We,l(Q-se),1.9,c(.29),l((se+Q)/2),-.2,c(ae),b,!0);_.name="Muro azul longitudinal junto a pirámide";const T=S(We,l(Q-se),.065,c(.35),l((se+Q)/2),.785,c(ae),b);T.name="Coronación del muro azul";const D=document.createElement("canvas");D.width=D.height=256;const V=D.getContext("2d");V.fillStyle="#5d6563",V.fillRect(0,0,256,256);for(let ne=-2;ne<18;ne++)for(let xe=-2;xe<18;xe++){const we=((ne-xe)%4+4)%4;if(we!==0&&we!==3)continue;const Ge=129+(ne*17+xe*31+1e3)%22;V.fillStyle="rgb("+Ge+","+(Ge+3)+","+(Ge+1)+")",V.fillRect(ne*16+1,xe*16+1,(we===0?32:16)-2,(we===0?16:32)-2)}const N=new Tn(D);N.colorSpace=nn,N.wrapS=N.wrapT=Fn,N.repeat.set(l(Q-se)/1.7,c(De.walkWidth)/1.7),N.rotation=Math.PI/4;const X=U("Vereda adoquinada de la pista",(se+Q)/2,De.walkZ,Q-se,De.walkWidth,g,"brick");X.material=new rn({map:N,roughness:.96}),X.material.userData.senatiSurface="concrete";for(let ne=se;ne<Q;ne+=2.4){const xe=Math.min(2.4,Q-ne),we=S(ot,l(xe),.18,c(.13),l(ne+xe/2),-1.055,c(De.walkZ+De.walkWidth/2),Math.round((ne-se)/2.4)%4===0?H:z);we.name="Bordillo lateral de concreto"}for(const ne of[-13.4,-3.5,6.1,15.7]){const xe=S(ot,.48,.012,.43,l(ne),g+.012,c(22.13),P);xe.name="Registro técnico vereda R21";for(let we=0;we<6;we++)S(ot,.018,.01,.37,l(ne)+(we-2.5)*.066,g+.022,c(22.13),B)}const W=E("Seto recortado junto al muro azul");W.userData.photoReference="CAFETERIA-R13";for(const[ne,xe]of[[-2.2,3.1],[8.9,2.2],[19.2,3],[29,3]]){const we=S(W,l(xe),.42,c(.55),l(ne),-.78,c(33.05),v.foliage,!0);we.name="Seto bajo jardín académico"}for(const ne of[-2,10,22,33])re(ne/h,33.2/u,-.96,!1,!1,5.4);for(const ne of[4,16,28]){const xe=E("Palma cica",ne,-.96,34.4);for(let we=0;we<10;we++){const Ge=we*Math.PI*2/10,rt=new Ye(new is(.09,1.5,4),v.leaf);rt.position.set(Math.cos(Ge)*.5,.8,Math.sin(Ge)*.5),rt.rotation.set(Math.sin(Ge)*1,0,Math.cos(Ge)*1),xe.add(rt)}S(xe,.14,.8,.14,0,.4,0,v.trunk)}}o||U("Terraza trasera",32.3/h,0,3.9/h,59/u,0,"concrete"),S(a,l(87),.18,.16,0,-1.08,c(31.6),v.yellow);for(const b of[-28.2,-22.55])S(a,l(89),.16,.14,0,-1.08,c(b),v.yellow);const ce=E("Patio de circulación y corredores R20");ce.userData.photoReference="CAFETERIA-R13",ce.userData.visualRevision="CIRCULATION-R20";{let T=function($e,ye,ge,Ue,ee,M,I,Y,O=!1){const w=S(ce,l(ye),ge,c(Ue),l(ee),M,c(I),Y,O);return w.name=$e,w},D=function($e,ye,ge=.035,Ue=Q){return y(ce,[l($e[0]),$e[1],c($e[2])],[l(ye[0]),ye[1],c(ye[2])],ge,Ue)},V=function($e,ye,ge,Ue){const ee=new At;ee.name=$e,ee.position.set(l(ye),-1.15,c(ge)),ee.userData.campusAction={kind:"info",title:$e,body:Ue,range:1.5,priority:-2},ce.add(ee)},xe=function($e,ye,ge,Ue){const ee=E($e,l(ye),0,c(24.8));ee.userData.photoReference="CAFETERIA-R13",ee.userData.circulationR20=!0;const M=l(ge),I=c(ne),Y=(W-X)/N;for(let O=0;O<N;O++){const w=(O+1)*Y,j=S(ee,M,w,I/N,0,X+w/2,I/2-(O+.5)*I/N,P);j.name="Peldaño R20 "+(O+1);const J=S(ee,M,.012,.025,0,X+w+.006,I/2-O*I/N-.021,Q);J.name="Nariz de peldaño"}f.push({stairs:!0,stepCount:N,x:l(ye),z:c(24.8),rot:0,w:M,run:I,low:X,high:W});for(const O of[-1,1]){const w=O*(M/2+.07),j=l(ye)+w,J=Ue?.82:.12,oe=new Ye(ts(Ue?.24:.14,I,X+J,W+J,-1.3,-1.3),Ue?ze("#153a74",.94):P);oe.name="Protección lateral inclinada R20",oe.position.x=w,oe.castShadow=oe.receiveShadow=!0,ee.add(oe),R(ee,[w,X,I/2],[w,W,-I/2]),Ue&&(y(ee,[w,X+J,I/2],[w,W+J,-I/2],.045,Q),y(ee,[w-O*.145,X+.65,I/2],[w-O*.145,W+.65,-I/2],.035,Q)),d.push({x0:j-(Ue?.12:.075),x1:j+(Ue?.12:.075),z0:c(23),z1:c(26.6)})}return ee},ct=function($e,ye,ge,Ue,ee,M){const I=E($e,l(ye),we,c(ge));I.userData.photoReference="CAFETERIA-R13",y(I,[0,0,0],[.22,Ue*.58,.1],.16,g),y(I,[.22,Ue*.58,.1],[.65,Ue*.88,.12],.105,g);const Y=new At;Y.position.set(.3,Ue*.7,0),Y.userData.photoReference="CAFETERIA-R13",I.add(Y),zt.push(Y);for(let w=0;w<7;w++){const j=w*2.399963,J=Math.cos(j),oe=Math.sin(j);y(I,[.18,Ue*.43,0],[J*ee*.72,Ue*.84,oe*ee*.58],.045,g)}const O=new xn(m,_,78);O.name="Follaje irregular R20";for(let w=0;w<78;w++){const j=w*2.399963,J=ee*Math.sqrt((w+.5)/78);he.position.set(Math.cos(j)*J,Ue*.16+Math.sin(w*1.9)*.38,Math.sin(j)*J*.77);const oe=.27+w%5*.065;he.scale.set(oe*1.6,oe*.72,oe*1.25),he.rotation.set(w*.22,j,0),he.updateMatrix(),O.setMatrixAt(w,he.matrix)}O.instanceMatrix.needsUpdate=!0,O.computeBoundingSphere(),O.castShadow=!0,Y.add(O);{const w=new xn(m,tt,33);for(let j=0;j<33;j++){const J=j*2.399963,oe=ee*.9*Math.sqrt((j+.5)/33);he.position.set(Math.cos(J)*oe,Ue*.16+.42+Math.sin(j)*.19,Math.sin(J)*oe*.7),he.scale.set(.18,.13,.2),he.updateMatrix(),w.setMatrixAt(j,he.matrix)}w.instanceMatrix.needsUpdate=!0,w.computeBoundingSphere(),Y.add(w)}return d.push({x0:l(ye)-.24,x1:l(ye)+.24,z0:c(ge)-.24,z1:c(ge)+.24}),I};const b=ze("#12468e",.94),z=ze("#16365d",.91),H=ze("#cbc7ba",.96),P=ze("#a29e94",.95);ze("#87393e",.92);const B=ze("#263238",.89),se=ze("#d1a249",.88),Q=ze("#b3b9b9",.37,.65),ae=ze("#79674e",.97),g=ze("#736047",.96),_=ze("#3e6237",.96);for(const $e of[b,H,P])$e.userData.senatiSurface="concrete";Q.userData.senatiSurface="metal",U("Corredor inferior R20 · pavimento",-39.3,32.65,19.4,12.1,-1.15,"road"),U("Descanso inferior derecho R20",-47.05,27.35,3.8,1.5,-1.15,"road");const N=8,X=-1.15,W=0,ne=3.6;xe("Escalinata amarilla del inicio",Ie,5.8,!0),xe("Escalera central del patio R20",-40.9,3.6,!1),xe("Escalera junto a Administración R20",-46.3,2.5,!1);for(const[$e,ye]of[[-49,-47.72],[-44.88,-42.84],[-38.96,-37.44],[-31.34,-30.3]]){T("Borde macizo del patio superior",ye-$e,.18,.18,($e+ye)/2,.09,23,b,!0),D([$e,.94,23],[ye,.94,23],.035);for(const ge of[$e,ye])D([ge,.08,23],[ge,.94,23],.028)}const we=-1.15,Ge=2.12,rt=32.1,Pt=37.75;T("Losa superior terraza R20",19.4,.24,5.9,-39.3,Ge-.12,34.95,P),T("Viga azul longitudinal continua",19.5,.48,.33,-39.3,Ge-.34,rt,b);for(const $e of[-48.85,-44.5,-40.2,-35.9,-31.65,-29.7])T("Columna azul corredor inferior",.24,Ge-we-.3,.26,$e,(Ge+we-.3)/2,rt,b,!0);for(const[$e,ye]of[[-43.25,-40.85],[-39.55,-37.35],[-36.05,-33.85],[-32.55,-29.65]]){const ge=($e+ye)/2,Ue=ye-$e;T("Muro modular de bloques claros",Ue,2.26,.24,ge,we+1.13,35.7,v.white,!0),T("Franja inferior azul oscuro",Ue,.62,.07,ge,we+.31,35.55,z);for(let M=we+.72,I=0;M<we+2.2;M+=.2,I++){T("Junta horizontal de bloques",Ue,.012,.012,ge,M,35.5,P);for(let Y=$e+.18+I%2*.2;Y<ye-.08;Y+=.4)T("Junta vertical de ladrillo",.012,.19,.012,Y,M+.095,35.5,P)}T("Ventana horizontal bajo cubierta",Ue,.36,.065,ge,1.43,35.52,B);const ee=A(ce,`INFORMACIÓN
AVISOS`,l(Math.min(1.3,Ue-.2)),.6,l(ge),we+1.48,c(35.48),"#813e43");ee.name="Panel informativo corredor R20"}for(const $e of[-40.2,-36.7,-33.2])T("Dintel de acceso modular",1.24,.38,.24,$e,1.3,35.7,z),T("Marco lateral de acceso",.09,2.18,.12,$e-.57,we+1.09,35.56,B),T("Marco lateral de acceso",.09,2.18,.12,$e+.57,we+1.09,35.56,B),T("Hoja azul de puerta académica abierta",.075,2.08,.98,$e+.53,we+1.04,36.23,z,!0);T("Límite posterior del pabellón",13.9,2.95,.24,-36.55,we+1.475,Pt,H,!0);for(const $e of[-48.9,-44.6])for(const ye of[34.9,37.55])T("Columna del pasadizo abierto derecho",.15,2.92,.16,$e,we+1.46,ye,B,!0);for(const $e of[-46.65,-42,-37.7,-33.4])T("Luminaria bajo corredor",.72,.045,.18,$e,1.84,33.25,v.white);for(const $e of[32.03,37.87]){for(let ye=-48.9;ye<=-29.65;ye+=1.6)D([ye,Ge,$e],[ye,Ge+1.03,$e],.027);for(const ye of[.26,.57,1.02])D([-48.9,Ge+ye,$e],[-29.65,Ge+ye,$e],.028)}for(const $e of[-48.9]){for(const ye of[32.03,34,36,37.87])D([$e,Ge,ye],[$e,Ge+1.03,ye],.027);for(const ye of[.26,.57,1.02])D([$e,Ge+ye,32.03],[$e,Ge+ye,37.87],.028)}T("Caseta técnica blanca de terraza",3.25,1.35,1.95,-39.5,Ge+.675,36.25,H),T("Cubierta de caseta técnica",3.45,.12,2.12,-39.5,Ge+1.41,36.25,B);for(const $e of[-40.2,-38.8])T("Conducto de ventilación",.24,.68,.24,$e,Ge+1.67,36.25,Q);const ft=new ln(.065,.079,.73,12),st=[-47.85,-44.2,-42.85,-38.8,-37.6,-35.7,-33.9,-31.8,-30.2];for(const $e of st){const ye=new Ye(ft,se);ye.name="Bolardo amarillo R20",ye.position.set(l($e),we+.365,c(30.45)),ye.castShadow=!0,ce.add(ye),d.push({x0:l($e)-.08,x1:l($e)+.08,z0:c(30.45)-.08,z1:c(30.45)+.08})}const zt=[],he=new Qt,tt=ze("#bd542d",.93);for(const[$e,ye,ge,Ue]of[[-37.8,30.95,1.05,.85]])T("Jardinera inferior de concreto",ge,.22,Ue,$e,we+.11,ye,H,!0),T("Tierra jardinera inferior",ge-.14,.025,Ue-.14,$e,we+.23,ye,ae);ct("Árbol florido de circulación R20",-37.8,30.95,4.1,2.2);for(const[$e,ye,ge,Ue]of[[-43.3,21.9,1.35,.8],[-44.7,22.4,.85,.85],[-42,20.7,1.1,.65]])T("Reparación de pavimento patio superior",ge,.012,Ue,$e,.017,ye,P);T("Marco de registro técnico R20",.74,.012,.56,-43.3,.024,21.9,B),T("Tapa de registro técnico R20",.66,.012,.48,-43.3,.032,21.9,H),V("Panel de circulación académica",-41,34.6,"Corredor inferior del campus. Las conexiones de la terraza superior se mantienen pendientes de referencia fotográfica."),V("Información de seguridad del desnivel",-45,31.35,"Utiliza las escaleras y pasamanos. Los bolardos separan las áreas de circulación.");const et=E("NPC corredor inferior R20",l(-39),we,c(33.55));et.userData.photoReference="CAFETERIA-R13";const lt=ze("#ba9073",.9);S(et,.38,.51,.23,0,1.09,0,b);const je=new Ye(new Jn(.16,12,8),lt);je.position.y=1.5,et.add(je);const xt=[];for(const $e of[-1,1]){const ye=new At;ye.position.set($e*.105,.85,0),ye.userData.photoReference="CAFETERIA-R13",et.add(ye),S(ye,.16,.72,.18,0,-.36,0,B),S(ye,.18,.1,.24,0,-.76,.04,B),xt.push(ye),S(et,.12,.43,.13,$e*.25,1.07,0,lt)}ce.userData.animate=$e=>{const ye=$e*.001;et.position.x=l(-39+2.2*Math.sin(ye*.36)),et.rotation.y=Math.cos(ye*.36)>0?Math.PI/2:-Math.PI/2,xt[0].rotation.x=.32*Math.sin(ye*6),xt[1].rotation.x=-xt[0].rotation.x;for(let ge=0;ge<zt.length;ge++)zt[ge].rotation.z=.015*Math.sin(ye*1.2+ge)}}for(let b=0;b<8;b++)S(a,l(.45),.012,c(4.8),l(Ie+b*.75-2.625),-1.135,c(29),v.white);for(const b of[-8,14])for(let z=0;z<8;z++){const H=S(ot,l(2.6),.008,c(.43),l(b),-1.138,c(24.25+z*.83),v.white);H.name="Paso peatonal lateral R21"}const ue=-29,Le=-18.8,Se=24.35;te("Rampa junto al acceso 2",(ue+Le)/2,Se,c(2.2),l(Le-ue),-1.15,0,Math.PI/2,-1.27),U("Descanso inferior de la rampa frontal",Le+.9,Se,1.8,2.2,-1.15),S(We,l(2.3),1.03,c(3.25),l(ue-1.15),-.635,c(23.825),v.concrete),U("Descanso superior de la rampa frontal",ue-1.15,23.825,2.3,3.25,0,"brick"),S(We,l(2.3),.69,.16,l(ue-1.15),.345,c(25.45),v.blue,!0);for(const b of[8,-8]){const z=E("Zona de seguridad circular",l(-39),.022,c(b)),H=new Ye(new or(4.3,64),ze("#83b3a2"));H.rotation.x=-Math.PI/2,z.add(H);const P=new Ye(new mr(4.25,4.36,64),v.yellow);P.rotation.x=-Math.PI/2,P.position.y=.005,z.add(P);const B=A(z,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");B.rotation.x=-Math.PI/2}for(const b of[12,-13]){const z=fe(-30.1,b,3.4,5.8,0);le(-30.5,b-1),le(-29.4,b+1),re(-30,b,0),Me(-32.9,b,Math.PI/2),A(z,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,l(-28.25),2,c(b),"#147faa",-Math.PI/2)}if(s){const{westX:b,blueX:z,recessStart:H,recessEnd:P,blueStart:B,doorX:se,doorZ:Q,halfWidth:ae}=s,g=l(-31.8),_=se-g;U("Atrio de concreto de la entrada",(g+se)/(2*h),(H+P)/(2*u),_/h,(P-H)/u,0,"concrete");const T=l(3.6);U("Losetas grises bajo el pórtico",(se-T/2)/h,Q/u,T/h,(2*ae+.36)/u,0,"tile");const D=E("Borde amarillo y rejilla frente al acceso");S(D,.065,.016,c(2.55),se-l(2.5),.016,Q,v.yellow);const V=b-l(1.6);S(D,.58,.018,2*ae+.17,V,.014,Q,v.stone);for(let rt=0;rt<9;rt++)S(D,.021,.008,2*ae+.11,V-.25+rt*.062,.026,Q,v.black);const N=.18,X=b-l(2.6),W=Q-ae-.55,ne=B-.05,xe=(rt,Pt,ft,st,zt)=>U(rt,(Pt+ft)/(2*h),(st+zt)/(2*u),(ft-Pt)/h,(zt-st)/u,N,"concrete");xe("Vereda elevada izquierda",X,b,-c(19),W),xe("Vereda elevada derecha",X,b,ne,c(19)),xe("Vereda elevada bajo el pórtico",b,z,ne,P);for(const[rt,Pt]of[[-c(19),W],[ne,c(19)]])S(a,.18,N+.012,Pt-rt,X+.07,(N+.012)/2,(rt+Pt)/2,v.yellow);for(const rt of[W,ne])S(a,b-X,.02,.12,(b+X)/2,N+.008,rt,v.yellow);const we=(z-l(.75))/h,Ge=(B+(P-B)*.57)/u;fe(we,Ge,1.1,2.3,N),re(we,Ge,N,!0,!1,2.68),le(we-.2,Ge+.72,N);for(const rt of[.34,.82])Me((b-l(.75))/h,(B+(P-B)*rt)/u,Math.PI/2,N)}{let W=function(w,j,J,oe,_e,Te,Be,Re,Ke=!1){const it=S(b,l(j),J,c(oe),l(_e),Te,c(Be),Re,Ke);return it.name=w,it},ne=function(w,j,J,oe,_e,Te){const Be=oe-J,Re=Te-_e,Ke=(J+oe)/2,it=(_e+Te)/2;W(w,.028,Re,Be,j,it,Ke,D,!0);for(const Ze of[J,oe])W("Montante de mampara",.075,Re+.06,.065,j+.018,it,Ze,se);for(const Ze of[_e,Te])W("Marco horizontal",.075,.065,Be,j+.018,Ze,Ke,se);W("Travesaño negro superior",.06,.048,Be,j+.026,Te-.56,Ke,se);for(const Ze of[1.1,1.29])W("Franja ámbar del vidrio",.014,.064,Be-.1,j+.029,Ze,Ke,ae)},ge=function(w,j,J,oe,_e){const Te=new At;return Te.name=w,Te.position.set(l(j),J,c(oe)),Te.userData.campusAction=_e,b.add(Te),Te},Ue=function(w,j,J,oe,_e,Te){const Be=new Ye(j,J);return Be.name=w,Be.position.set(l(oe),_e,c(Te)),Be.castShadow=Be.receiveShadow=!0,b.add(Be),Be},ee=function(w,j,J=!1){W("Mesa rectangular de cafetería",.72,.065,1.12,w,.76,j,J?T:P);for(const Te of[-.27,.27])for(const Be of[-.46,.46])W("Pata metálica de mesa",.045,.72,.045,w+Te,.36,j+Be,se);const oe=l(-52+w),_e=c(3+j);d.push({x0:oe-.46,x1:oe+.46,z0:_e-.46,z1:_e+.46});for(const Te of[-1,1]){W("Asiento de silla",.38,.09,.38,w+.74*Te,.45,j,T),ge("Asiento cafetería",w+.74*Te,0,j,{kind:"bench",title:"Sentarse · silla de cafetería",seatTop:.495,yaw:Te>0?Math.PI/2:-Math.PI/2,range:1.2,priority:-1}),W("Respaldo de silla",.065,.37,.39,w+.93*Te,.68,j,T);for(const Be of[-.14,.14])for(const Re of[-.14,.14])W("Pata de silla",.032,.43,.032,w+.74*Te+Be,.22,j+Re,se)}},I=function(w,j,J,oe,_e){W(w,oe,.36,_e,j,.23,J,_,!0),W("Base rojiza de banca",oe+.025,.08,_e+.025,j,.04,J,g),W("Coronación rojiza de banca",oe+.09,.075,_e+.09,j,.4125,J,g)};const b=E("Cafetería y caseta técnica",l(-52),0,c(3));b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="CAFE-R18";const z=ze("#123b79",.96),H=ze("#103366",.92),P=ze("#898276",.96),B=ze("#b7b7ac",.87),se=ze("#242b30",.43,.52),Q=ze("#bfc4c5",.3,.72),ae=ze("#ce8d36",.57),g=ze("#843f36",.8),_=ze("#a39c90",.96),T=ze("#bda078",.82);T.name="Madera cafetería",T.userData.senatiSurface="wood";const D=new Kn({color:"#a9c1bf",metalness:0,roughness:.21,transparent:!0,opacity:.24,depthWrite:!1,side:Kt,envMapIntensity:.8,clearcoat:.25});D.userData.senatiAuthored=!0;const V=ze("#eeebe0",.9),N=ze("#535753",.88),X=new rn({color:"#f0e5c7",emissive:"#fff0c8",emissiveIntensity:.65,roughness:.7});P.userData.senatiSurface="concrete",z.userData.senatiSurface="concrete",se.userData.senatiSurface="metal",_.userData.senatiSurface="concrete",U("Cafetería · piso y paso lateral",-52,3,7.6,12.2,0,"road"),U("Cafetería · terraza de concreto",-50.5,-5.65,10.1,6.5,0,"tile"),U("Salida posterior pasadizo R17",-55.05,7.55,1.75,2.3,0,"road"),U("Conexión posterior al patio R17",-54.8,9.18,1.95,1.05,0,"road"),W("Muro superior rugoso del edificio lateral",5.9,2.75,.34,-.55,6.5,5.68,P),W("Canto superior del edificio lateral",5.9,.25,.62,-.55,7.94,5.62,P);for(const w of[-2.95,-.85,1.25,2.35])W("Pilar estructural izquierdo",.24,2.65,.48,w,6.47,5.42,P),W("Viga estructural izquierda",1.72,.2,.36,w+.62,5.44,5.4,P);for(const w of[-1.9,.2,1.85])W("Vano oscuro retranqueado nivel superior",1.32,1.54,.055,w,6.55,5.48,N);W("Techo bajo continuo del pasadizo",5.75,.16,2.25,-.38,2.8,4.39,B);for(const w of[-2.25,-.65,.95])W("Luz del pasadizo",.28,.035,.46,w,2.7,4.36,X);const xe=ze("#a7282b",.78,.15);for(const w of[1.75,2.15]){y(b,[l(w),.1,c(5.31)],[l(w),2.68,c(5.31)],.055,xe);for(const j of[.55,1.75,2.45])W("Abrazadera contra incendios",.15,.085,.12,w,j,5.31,xe)}W("Gabinete rojo pasadizo",.48,.83,.19,1.25,1.15,5.3,xe),W("Visor gabinete pasadizo",.31,.55,.025,1.25,1.15,5.19,D);const we=A(b,`INFORMACIÓN
SEGURIDAD`,l(1),.68,l(.05),1.85,c(5.36),"#245184",Math.PI);we.name="Panel de avisos del pasadizo",W("Muro posterior de cafetería",.18,3.15,8.1,-2.4,1.575,-.95,N,!0),W("Muro lateral derecho azul",4.75,3.15,.18,0,1.575,-5.03,z,!0),W("Muro lateral del salón hacia pasillo",4.75,3.15,.18,0,1.575,3.12,H,!0),W("Muro alto del corredor izquierdo",5,5.15,.3,-.05,2.575,5.65,P,!0),W("Zócalo azul del corredor",5.05,1.05,.34,-.05,.525,5.46,z);for(const w of[-1.65,-.1,1.45]){W("Ventana lateral del corredor",1.25,1.34,.06,w,1.83,5.44,D);for(const j of[w-.625,w+.625])W("Marco lateral del corredor",.065,1.44,.085,j,1.83,5.39,se);for(const j of[1.16,2.5])W("Marco horizontal lateral",1.28,.065,.085,w,j,5.39,se)}for(const[w,[j,J]]of[[-4.88,-3.72],[-3.67,-2.46],[-1.8,-.36],[-.31,1.13]].entries())ne("Mampara cafetería "+(w+1),2.42,j,J,.09,2.77);W("Jamba azul central",.34,2.91,.66,2.44,1.455,-2.13,z,!0),W("Inserto beige vertical de columna",.035,1.58,.29,2.635,1.25,-2.13,P),W("Jamba azul derecha",.27,2.91,.32,2.44,1.455,-5.02,z,!0),W("Jamba azul izquierda del acceso",.28,2.91,.24,2.44,1.455,3.11,z,!0);const Ge=[];for(const w of[-1,1]){const j=new At;j.name="Puerta corredera de acceso "+w,j.userData.photoReference="CAFETERIA-R13",b.add(j);const J=2.04+w*.43;S(j,l(.045),2.5,c(.83),0,1.28,0,D);for(const oe of[-.415,.415])S(j,l(.085),2.59,c(.048),0,1.29,c(oe),se);for(const oe of[.035,2.54])S(j,l(.085),.065,c(.86),0,oe,0,se);for(const oe of[1.1,1.29])S(j,l(.052),.058,c(.77),0,oe,0,ae);S(j,l(.12),.38,.045,l(.04),1.22,c(-w*.31),Q),j.position.set(l(2.32),0,c(J+w*.83)),Ge.push({g:j,z:J,side:w})}const rt={x0:l(-49.73),x1:l(-49.63),z0:c(4.18),z1:c(5.96)};let Pt=1,ft=null,st=!1;b.userData.updateDoors=(w,j)=>{const J=!j||Math.hypot((j.x-l(-49.68))/h,(j.z-c(5.04))/u)<2.05,oe=ft===null?.03:Math.max(0,Math.min(.08,(w-ft)/1e3));ft=w,Pt=hr.clamp(Pt+(J?1:-1)*oe*2.7,0,1);for(const{g:_e,z:Te,side:Be}of Ge)_e.position.z=c(Te+Be*.83*Pt);if(J&&st){const _e=d.indexOf(rt);_e>=0&&d.splice(_e,1),st=!1}else!J&&Pt<.03&&!st&&(d.push(rt),st=!0)},W("Carril superior puertas",.14,.075,3.24,2.31,2.67,2.04,se),W("Dintel de acceso",.16,.12,1.68,2.46,2.8,2.06,se),W("Umbral sin desnivel",.48,.024,1.55,2.43,.012,2.01,Q),W("Marquesina azul frontal",.68,.78,10.55,2.69,3.1,.19,z),W("Techo y volado de cafetería",5.83,.2,10.66,.04,3.43,.19,H),W("Sofito claro del volado",.94,.12,10.46,2.5,2.71,.19,B),W("Remate superior azul",.73,.075,10.59,2.69,3.53,.19,H);for(const w of[-4.77,4.72])W("Luminaria exterior de marquesina",.19,.29,.38,3.09,3.23,w,P),W("Difusor luminaria exterior",.05,.2,.29,3.2,3.22,w,X);for(const w of[-4.15,-2.1,.15,2.12,4.35])W("Luminaria bajo marquesina",.32,.035,.48,2.53,2.63,w,X);const zt=document.createElement("canvas");zt.width=2048,zt.height=192;const he=zt.getContext("2d");he.clearRect(0,0,2048,192),he.textAlign="center",he.textBaseline="middle",he.font="700 126px Arial",he.lineJoin="round",he.lineWidth=8,he.strokeStyle="#102346",he.fillStyle="#e6e2d5",he.strokeText("CAFETERÍA",760,100,900),he.fillText("CAFETERÍA",760,96,900);const tt=1300,ct=96,et=69;he.beginPath();for(let w=0;w<6;w++){const j=w*Math.PI/3,J=tt+et*Math.cos(j),oe=ct+et*Math.sin(j);w?he.lineTo(J,oe):he.moveTo(J,oe)}he.closePath(),he.fill(),he.strokeStyle="#17396d",he.lineWidth=14,he.lineCap="square",he.beginPath(),he.moveTo(tt+et*.45,ct-et*.34),he.lineTo(tt-et*.3,ct-et*.34),he.lineTo(tt-et*.42,ct-et*.05),he.lineTo(tt+et*.42,ct+et*.05),he.lineTo(tt+et*.3,ct+et*.34),he.lineTo(tt-et*.45,ct+et*.34),he.stroke(),he.font="700 108px Arial",he.fillStyle="#e6e2d5",he.strokeStyle="#102346",he.lineWidth=7,he.strokeText("SENATI",1660,100,620),he.fillText("SENATI",1660,96,620);const lt=new Tn(zt);lt.colorSpace=nn;const je=new Ye(new vn(c(10.2),.64),new rn({map:lt,transparent:!0,depthWrite:!1,alphaTest:.08,roughness:.56,metalness:.35}));je.name="Letrero CAFETERÍA · isotipo · SENATI",je.position.set(l(3.043),3.1,c(.19)),je.rotation.y=Math.PI/2,b.add(je);const xt=document.createElement("canvas");xt.width=512,xt.height=48;const $e=xt.getContext("2d");$e.drawImage(zt,0,0,512,48);const ye=(ie=$e.getImageData(0,0,512,48))==null?void 0:ie.data;if(ye){let Te=function(Be,Re,Ke,it){const Ze=[Be,Re,0],wt=[Ke,it,0],yt=[Ke,it,-oe],ht=[Be,Re,-oe];w.push(...Ze,...wt,...yt,...Ze,...yt,...ht)};const w=[],j=c(10.2)/512,J=.64/48,oe=l(.055),_e=(Be,Re)=>Be>=0&&Be<512&&Re>=0&&Re<48&&ye[(Re*512+Be)*4+3]>110;for(let Be=0;Be<48;Be++)for(let Re=0;Re<512;Re++)if(_e(Re,Be)){const Ke=Re*j-c(10.2)/2,it=Ke+j,Ze=.32-Be*J,wt=Ze-J;_e(Re-1,Be)||Te(Ke,wt,Ke,Ze),_e(Re+1,Be)||Te(it,Ze,it,wt),_e(Re,Be-1)||Te(Ke,Ze,it,Ze),_e(Re,Be+1)||Te(it,wt,Ke,wt)}if(w.length){const Be=new Ht;Be.setAttribute("position",new Ct(w,3)),Be.computeVertexNormals();const Re=new Ye(Be,new rn({color:"#c7c5bb",roughness:.65,side:Kt}));Re.name="Relieve tridimensional de letras cafetería",Re.position.copy(je.position),Re.position.x+=oe,Re.rotation.y=Math.PI/2,Re.castShadow=!0,b.add(Re),je.position.x+=oe+.002}}for(const w of[-3.15,-.05]){const j=W("Cubierta inclinada posterior",4.25,.12,3.2,-.62,4.02,w,H);j.rotation.x=.27;const J=new bi;J.moveTo(-c(1.55),0),J.lineTo(c(1.55),0),J.lineTo(c(1.55),.84),J.closePath();const oe=new Ye(new Gi(J,{depth:l(.1),bevelEnabled:!1}),P);oe.rotation.y=Math.PI/2,oe.position.set(l(1.48),3.48,c(w)),b.add(oe),oe.name="Tímpano metálico de cubierta";for(let Te=0;Te<15;Te++){const Be=-1.45+Te*.2,Re=(1.55-Be)*.27;W("Nervadura de tímpano",.035,Re,.038,1.59,3.48+Re/2,w+Be,se)}const _e=W("Remate azul de cubierta",.14,.13,3.25,1.57,4.02,w,z);_e.rotation.x=.27}W("Mostrador de atención",.72,1,3.8,-1.38,.5,-2.35,T,!0),W("Encimera del mostrador",.86,.12,3.95,-1.38,1.06,-2.35,N),W("Mueble del fondo",.27,1.92,2.8,-2.2,1.09,-2.5,N);for(const w of[-3.65,-2.55,-1.45])W("Panel del menú interior",.055,.56,.95,-1.98,2.22,w,P);ge("Avisos del pasadizo",.25,0,4.85,{kind:"info",title:"Información del pasadizo",body:"Avisos de cafetería y seguridad. Consulta los canales oficiales.",range:1.05,priority:-2}),ge("Atención cafetería",-.5,0,-1.35,{kind:"vending",machine:"cafe",title:"Menú de cafetería",range:1.3,priority:-3});for(const w of[-3.65,-2.55,-1.45]){const j=A(b,`CAFETERÍA
MENÚ VIRTUAL`,c(.84),.42,l(-1.95),2.22,c(w),"#26384a",Math.PI/2);j.name="Menú sobre mostrador"}for(const[w,j,J]of[[1.55,"drink","#245b9f"],[.78,"snack","#56626a"]]){W("Expendedora "+j,.56,1.75,.66,-1.95,.875,w,ze(J,.82),!0),W("Vidrio expendedora "+j,.035,.94,.52,-1.64,1.15,w,D);for(let oe=0;oe<3;oe++)for(let _e=0;_e<3;_e++)W("Producto en vitrina",.075,.15,.1,-1.68,.82+oe*.28,w-.17+_e*.17,[ae,V,z][(oe+_e)%3]);W("Bandeja de entrega",.045,.2,.43,-1.63,.31,w,se),ge("Comprar en expendedora "+j,-1.3,0,w,{kind:"vending",machine:j,title:j==="drink"?"Expendedora de bebidas":"Expendedora de snacks",range:1.1,priority:-2})}new ln(.51,.51,.1,16),new ln(.045,.045,.75,10),ee(.25,-3.65),ee(.25,-.38);const M=ze("#804e43",.94);M.userData.senatiSurface="concrete",W("Pavimento rojizo de descanso",1.3,.035,3.3,4.05,.018,-6.45,M),W("Pavimento rojizo de descanso · segundo tramo",2.1,.035,3.4,4.45,.018,-9.52,M),I("Murete frontal de terraza · piedra",4.95,-6.45,.55,3.3),I("Giro angular de banca",5.35,-8.1,1.35,.55),I("Banca continua derecha",5.75,-9.52,.55,2.84),I("Retorno lateral del murete",3.48,-10.95,4.54,.55);for(const w of[-5.25,-6.3,-7.35])ge("Banca arquitectónica R17",4.95,0,w,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});for(const w of[-8.85,-9.85])ge("Banca arquitectónica R17",5.75,0,w,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});ge("Banca arquitectónica R17",3.15,0,-10.95,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:Math.PI,range:1.2}),W("Base azul bajo baranda del ventanal",.37,.26,3.5,3.48,.13,-2.25,z,!0);for(const w of[-.58,-1.7,-2.8,-3.9])W("Poste acero inoxidable",.045,.69,.045,3.48,.605,w,Q);W("Pasamanos de acero inoxidable",.07,.06,3.5,3.48,.97,-2.25,Q);for(const w of[.18,2.68])for(const j of[-6.6,-9.2])ee(w,j,!0);for(const[w,j,J]of[[1.43,-7.9,3.2],[-.55,-8,2.2]]){W("Mástil de sombrilla",.055,2.35,.055,w,1.175,j,se);const oe=[-J/2,0,-J/2,J/2,0,-J/2,J/2,0,J/2,-J/2,0,J/2,0,.4,0],_e=new Ht;_e.setAttribute("position",new Ct(oe,3)),_e.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]),_e.computeVertexNormals();const Te=new Ye(_e,new rn({color:"#e7e2d1",roughness:.96,side:Kt}));Te.name="Sombrilla cuadrangular crema",Te.position.set(l(w),2.35,c(j)),Te.castShadow=!0,b.add(Te);for(const Be of[-1,1])for(const Re of[-1,1])y(b,[l(w),2.48,c(j)],[l(w+Be*J/2),2.35,c(j+Re*J/2)],.018,se);Ue("Remate superior de sombrilla",new Jn(.05,8,6),V,w,2.8,j)}W("Jardinera rectangular integrada",.8,.025,1.1,6.1,.016,-5.05,ze("#77664d",.96));const Y=new xn(m,v.leaf,22),O=new Qt;for(let w=0;w<22;w++)O.position.set(l(6.1+(w%4-1.5)*.16),.11+w%3*.04,c(-5.5+Math.floor(w/4)*.18)),O.scale.set(.12,.13,.12),O.updateMatrix(),Y.setMatrixAt(w,O.matrix);Y.instanceMatrix.needsUpdate=!0,b.add(Y);for(const[w,j,J]of[[3.1,4.15,.66],[5.1,3.8,.62]])W("Marco de registro técnico",J,.016,.58,w,.009,j,se),W("Tapa de registro técnico",J-.06,.018,.52,w,.017,j,P);W("Jardinera pequeña de la terraza",.65,.32,.93,3.62,.16,-5.25,g,!0);for(let w=0;w<6;w++){const j=new Ye(m,v.leaf);j.name="Vegetación de jardinera cafetería",j.position.set(l(3.62+(w%2-.5)*.24),.45+w%3*.035,c(-5.58+w*.13)),j.scale.set(.16,.22,.13),b.add(j)}for(const w of[-4.82,-4.29])W("Papelera azul frente a cafetería",.37,.66,.38,3.03,.33,w,z,!0)}{let g=function(ft,st,zt,he,tt,ct,et,lt,je=!1){const xt=S(b,l(st),zt,c(he),l(tt),ct,c(et),lt,je);return xt.name=ft,xt},Ge=function(ft,st,zt,he,tt,ct,et,lt="center"){const je=document.createElement("canvas");je.width=2048,je.height=Math.round(2048*he/zt);const xt=je.getContext("2d");xt.clearRect(0,0,je.width,je.height),xt.font="900 "+Math.round(je.height*et)+"px Arial",xt.textAlign=lt,xt.textBaseline="middle";const $e=lt==="left"?42:je.width/2,ye=je.height/st.length;for(const[ee,M]of st.entries()){const I=ye*(ee+.5);xt.fillStyle="#142741",xt.fillText(M,$e+13,I+17,je.width-85),xt.fillStyle="#a7a393",xt.fillText(M,$e+6,I+8,je.width-85),xt.fillStyle="#eee8d6",xt.fillText(M,$e,I,je.width-85)}const ge=new Tn(je);ge.colorSpace=nn;const Ue=new Ye(new vn(c(zt),he),new bn({map:ge,transparent:!0,alphaTest:.08,depthWrite:!1}));Ue.name=ft,Ue.rotation.y=Math.PI/2,Ue.position.set(l(.43),ct,c(tt)),b.add(Ue)};const b=E("Escuela de Administración Industrial",l(-47.2),0,c(15.8));b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="ADMIN-R14";const z=ze("#00469b",.88),H=ze("#103478",.84);ze("#8d8273",.94);const P=ze("#9fa7a9",.38,.65),B=ze("#e7e2cf",.54,.12),se=ze("#b31d29",.52,.15),Q=ze("#20242a",.67),ae=ze("#557d9b",.61,.15);U("Administración · vereda local",-50,15.8,8.8,12.2,0,"road");const _=[[-5.5,0],[5.5,0],[4.28,5.4],[4.15,6.18],[-4.62,6.18],[-4.72,5.78],[-5.36,5.42]],T=new bi;_.forEach(([ft,st],zt)=>zt?T.lineTo(c(ft),st):T.moveTo(c(ft),st)),T.closePath();const D=new Gi(T,{depth:l(.42),bevelEnabled:!1}),V=new Ye(D,z);V.name="Muro azul principal trapezoidal",V.rotation.y=Math.PI/2,V.castShadow=V.receiveShadow=!0,b.add(V),d.push({x0:l(-47.2),x1:l(-46.78),z0:c(10.3),z1:c(21.3)}),g("Zócalo azul inferior",.44,.12,10.85,.2,.06,0,H);const N=new bi;for(let ft=0;ft<6;ft++){const st=ft*Math.PI/3,zt=c(.57*Math.cos(st)),he=.57*Math.sin(st);ft?N.lineTo(zt,he):N.moveTo(zt,he)}N.closePath();const X=new Ye(new Gi(N,{depth:.075,bevelEnabled:!1}),B);X.name="Isotipo SENATI en relieve",X.rotation.y=Math.PI/2,X.position.set(l(.425),4.96,c(3.04)),X.castShadow=!0,b.add(X);const W=document.createElement("canvas");W.width=W.height=256;const ne=W.getContext("2d");ne.clearRect(0,0,256,256),ne.strokeStyle="#123478",ne.lineWidth=22,ne.lineCap="square",ne.lineJoin="miter",ne.beginPath();for(const[ft,[st,zt]]of[[190,76],[87,76],[65,117],[181,137],[159,180],[66,180]].entries())ft?ne.lineTo(st,zt):ne.moveTo(st,zt);ne.stroke();const xe=new Tn(W);xe.colorSpace=nn;const we=new Ye(new vn(c(1.1),1.1),new bn({map:xe,transparent:!0,alphaTest:.08,depthWrite:!1}));we.name="Marca azul del isotipo",we.rotation.y=Math.PI/2,we.position.set(l(.425)+.079,4.96,c(3.04)),b.add(we),Ge("Texto SENATI",["SENATI"],3.1,.67,3.04,3.92,.81),Ge("Texto Escuela de Administración Industrial",["Escuela de","Administración","Industrial"],5.55,2,-1.3,4.68,.29,"left"),g("Hueco oscuro bajo toldo",.045,.56,2.52,.435,2.15,1.9,Q);for(const ft of[.95,1.9,2.85])g("Marco de ventana bajo toldo",.065,.59,.055,.46,2.15,ft,H);const rt=g("Toldo azul inclinado",.75,.14,2.73,.82,2.48,1.9,ae);rt.rotation.z=-.17;for(const ft of[.65,1.9,3.15])y(b,[l(.45),1.77,c(ft)],[l(1.16),2.42,c(ft)],.055,H);g("Gabinete rojo de extintor",.25,.87,.5,.55,1.15,-3.72,se),g("Hueco negro del gabinete",.025,.67,.35,.687,1.15,-3.72,Q);const Pt=new Ye(new ln(.09,.09,.47,12),se);Pt.name="Extintor de la escuela",Pt.position.set(l(.7),1.12,c(-3.72)),b.add(Pt),g("Etiqueta del extintor",.03,.16,.14,.79,1.19,-3.72,B),g("Visor transparente del gabinete",.018,.68,.36,.81,1.15,-3.72,new Kn({color:"#c9d7df",roughness:.27,transparent:!0,opacity:.18,depthWrite:!1}));for(const ft of[-3.72,-4.15])g("Placa de seguridad",.03,.3,.22,.45,2.13,ft,B);g("Placa eléctrica lateral",.035,.37,.34,.45,2.34,4.32,P),g("Murete azul hacia cafetería",.43,.79,1.62,.2,.395,-6.28,z,!0),g("Remate del murete",.47,.06,1.66,.2,.82,-6.28,H);for(const ft of[.95,2.25,3.5])y(b,[l(ft),0,c(5.82)],[l(ft),.94,c(5.82)],.036,P);y(b,[l(.95),.94,c(5.82)],[l(3.5),.94,c(5.82)],.044,P);for(const ft of[2.3,-1.9])y(b,[l(-.12),6.16,c(ft)],[l(-.12),6.96,c(ft)],.035,P),g("Foco sobre fachada",.27,.18,.36,.02,6.98,ft,Q),g("Difusor de foco",.025,.12,.27,.17,6.97,ft,B)}{let V=function(ye,ge,Ue,ee,M,I,Y,O,w=!1){const[j,J]=D(M,Y),oe=S(b,l(ge),Ue,c(ee),j,I,J,O,w);return oe.name=ye,oe},N=function(ye,ge,Ue=.035,ee=ae){const[M,I]=D(ye[0],ye[2]),[Y,O]=D(ge[0],ge[2]);return y(b,[M,ye[1],I],[Y,ge[1],O],Ue,ee)},X=function(ye,ge,Ue,ee,M,I,Y,O="#245583",w=Math.PI){const[j,J]=D(M,Y),oe=A(b,ge,c(Ue),ee,j,I,J,O,w);return oe.name=ye,oe},W=function(ye,ge,Ue,ee,M,I){V(ye+" marco",M,I+.09,.065,ge,ee,Ue,P),V(ye+" vidrio",M-.08,I,.025,ge,ee,Ue-.048,T);for(let Y=-M/2+.2;Y<M/2;Y+=.43)V("Montante ventana alta",.034,I,.035,ge+Y,ee,Ue-.068,P)},tt=function(ye,ge,Ue){for(let ee=0;ee<9;ee++){const M=Ue+(ee+1)*rt;V(ye+" · peldaño "+(ee+1),we,M,Ge,xe,M/2,ge+(ee+.5)*Ge,se),V("Nariz de peldaño",we,.026,.045,xe,M+.009,ge+ee*Ge+.025,Q)}f.push({stairs:!0,x:l(xe),z:c(ge+9*Ge/2),rot:Math.PI,w:l(we),run:c(9*Ge),low:Ue,high:Ue+9*rt})},ct=function(ye,ge,Ue,ee){V(ye,we,ee,Ue-ge,xe,ee/2,(ge+Ue)/2,H),f.push({x0:l(xe-we/2),x1:l(xe+we/2),z0:c(ge),z1:c(Ue),y:ee})};const b=E("Patio interior junto a cafetería",l(-51.35),0,c(15.4));b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="PATIO-R15";const z=ze("#888078",.96),H=ze("#b8b4aa",.93),P=ze("#343a3c",.84),B=ze("#00469b",.88),se=ze("#e6ac25",.81),Q=ze("#783d33",.81),ae=ze("#aab2b6",.36,.65),g=ze("#e5e1d5",.84);ze("#776752",.98);const _=ze("#4b773e",.94);z.userData.senatiSurface="concrete",H.userData.senatiSurface="concrete";const T=new Kn({color:"#607b83",roughness:.26,metalness:0,transparent:!0,opacity:.65,depthWrite:!1}),D=(ye,ge)=>[l(ye+51.35),c(ge-15.4)];U("Patio R15 · pavimento de concreto",-51.6,15.35,8,11.6,0,"road"),U("Acceso al patio R15",-51.35,9.65,5.9,2.2,0,"road"),V("Muro alto derecho de concreto",.25,5.8,10.9,-55.43,2.9,15.6,z,!0),V("Revestimiento interior del muro azul",.08,5.55,10.3,-47.29,2.775,15.75,z),V("Muro posterior izquierdo",3.48,5.68,.25,-49.08,2.84,21.08,z,!0),V("Muro posterior derecho",2.84,5.68,.25,-54,2.84,21.08,z,!0),V("Dintel posterior",1.76,3.16,.25,-51.72,4.1,21.08,z),U("Umbral posterior del patio",-51.72,21.61,1.7,1.24,0,"tile"),V("Fondo del acceso inferior",1.76,2.62,.16,-51.72,1.31,22.18,P,!0);for(const ye of[-52.56,-50.88])V("Lateral del vano posterior",.13,2.55,1.12,ye,1.275,21.65,B,!0);V("Marco superior acceso azul",1.82,.11,.18,-51.72,2.5,20.9,B),V("Losa superior y voladizo posterior",8.14,.24,2.55,-51.38,5.66,19.97,H),V("Canto superior de concreto",8.17,.47,.22,-51.38,5.82,18.7,z),V("Columna central blanca",.29,5.54,.29,-50.15,2.77,18.8,g,!0),V("Columna lateral del pórtico",.28,5.54,.28,-54.8,2.77,18.8,z,!0);for(const ye of[-53.9,-51.5,-49.15])V("Luminaria bajo losa",.35,.025,.2,ye,5.525,19.45,g);W("Ventanal horizontal superior",-51.35,20.91,5.03,7.55,.47),W("Ventanal inferior izquierdo",-49.1,20.91,2.2,3.15,.33),W("Ventanal inferior derecho",-54.05,20.91,2.2,2.65,.33),V("Vierteaguas rojizo superior",7.7,.075,.12,-51.36,4.73,20.79,Q);const ne=re(-48.62,10.65,.6,!1,!0,6.15);ne.name="Árbol central del patio R15";for(let ye=0;ye<7;ye++){const ge=new Ye(m,_);ge.name="Follaje bajo del árbol",ge.scale.set(.52,.38,.52),ge.position.set(l(-48.62)+Math.cos(ye*2.4)*.62,3.95+ye%3*.28,c(10.65)+Math.sin(ye*2.4)*.52),ge.castShadow=!0,a.add(ge)}const xe=-54.22,we=1.55,Ge=.29,rt=.17,Pt=11.15,ft=Pt+9*Ge,st=ft+1.12,zt=st+9*Ge,he=18*rt;tt("Tramo inferior",Pt,0),ct("Descanso intermedio",ft,st,9*rt),tt("Tramo superior",st,9*rt),ct("Descanso superior",zt,19.35,he);const et=xe+we/2+.11,lt=.82,je=[[Pt,0],[ft,9*rt],[st,9*rt],[zt,he],[19.35,he]];for(let ye=0;ye<je.length-1;ye++){const[ge,Ue]=je[ye],[ee,M]=je[ye+1],I=new Ye(ts(l(.2),c(ee-ge),M+lt,Ue+lt,0,0),B);I.name="Parapeto azul escalonado";const[Y,O]=D(et,(ge+ee)/2);I.position.set(Y,0,O),I.castShadow=I.receiveShadow=!0,b.add(I),N([et,Ue+lt,ge],[et,M+lt,ee],.063,Q),d.push({x0:l(et-.1),x1:l(et+.1),z0:c(ge),z1:c(ee)})}const xt=-55.14;for(let ye=0;ye<je.length-1;ye++){const[ge,Ue]=je[ye],[ee,M]=je[ye+1];N([xt,Ue+1,ge],[xt,M+1,ee],.035),N([xt,Ue+.78,ge],[xt,Ue+1,ge],.027)}V("Protección final del descanso superior",we,.96,.12,xe,he+.48,19.38,B,!0),V("Remate de la protección superior",we,.075,.17,xe,he+1,19.38,Q),V("Puerta superior cerrada",1.03,2.15,.12,-54.2,4.15,20.85,P),V("Marco superior azul",1.15,.1,.14,-54.2,5.25,20.82,B),V("Banco murete izquierdo",.57,.46,5.15,-47.87,.23,17,z,!0),V("Coronación rojiza del banco",.63,.085,5.18,-47.87,.505,17,Q),V("Banco de fondo",2.75,.46,.6,-49.16,.23,20.44,z,!0),V("Asiento de fondo",2.79,.085,.64,-49.16,.505,20.44,Q),V("Marco de comunicados",1.64,1.02,.08,-49.4,1.52,20.75,g),X("Cartelera COMUNICADOS",`COMUNICADOS
HORARIOS · AVISOS`,1.48,.88,-49.4,1.52,20.69,"#31577d");for(let ye=0;ye<6;ye++)V("Hoja de comunicado",.17,.18,.012,-49.98+ye*.21,1.31,20.676,g);V("Tablero azul bajo escalera",.075,1.18,1.63,-53.22,1.5,15.12,B);for(let ye=0;ye<8;ye++)V("Aviso en tablero azul",.02,.31,.24,-53.17,1.28+Math.floor(ye/4)*.44,14.53+ye%4*.37,g);const $e=["#2459af","#deded7","#9fa4a5","#785343","#353a3d"];for(let ye=0;ye<5;ye++){const ge=12.9+ye*.46,Ue=ze($e[ye],.72);V("Contenedor reciclaje "+(ye+1),.43,.73,.4,-52.77,.365,ge,Ue,!0),V("Tapa contenedor",.46,.12,.43,-52.77,.79,ge,Ue),V("Etiqueta reciclaje",.016,.21,.23,-52.54,.45,ge,g)}X("Señal de salida del patio","SALIDA",.65,.34,-54.85,3.7,20.69,"#2c8054");for(const ye of[12.1,18.1])V("Canaleta de pavimento",4.1,.008,.038,-50.6,.012,ye,P)}{let D=function(ee,M,I,Y,O,w,j,J,oe=!1){const _e=S(b,l(M),I,c(Y),l(O),w,c(j),J,oe);return _e.name=ee,_e},V=function(ee,M,I,Y){const O=new At;return O.name=ee,O.position.set(l(M),0,c(I)),O.userData.campusAction=Y,b.add(O),O},rt=function(ee,M,I,Y,O,w=!1){const j=new xn(we,O,M);j.name=w?"Flores anaranjadas":"Follaje irregular instanciado";for(let J=0;J<M;J++){const oe=J*2.399963,_e=Y*Math.sqrt((J+.5)/M);xe.position.set(I[0]+Math.cos(oe)*_e,I[1]+Math.sin(J*3.1)*Y*.42,I[2]+Math.sin(oe)*_e);const Te=(w?.09:.31)*(1+J%5*.12);xe.scale.set(Te*1.4,Te,Te*1.15),xe.rotation.set(J*.13,oe,J*.07),xe.updateMatrix(),j.setMatrixAt(J,xe.matrix)}return j.instanceMatrix.needsUpdate=!0,j.castShadow=!w,j.receiveShadow=!0,j.computeBoundingSphere(),ee.add(j),j},Pt=function(ee,M,I){const Y=new At;Y.name="Palmera de hojas tridimensionales",Y.position.set(l(ee),.53,c(M)),b.add(Y);const O=new Ye(new ln(.16,.25,I,10,10),T);O.position.y=I/2,O.castShadow=!0,Y.add(O);const w=new xn(new Kr(.19,.025,4,10),T,Math.floor(I/.32));for(let J=0;J<w.count;J++)xe.position.set(0,.25+J*.32,0),xe.rotation.set(Math.PI/2,0,0),xe.scale.setScalar(1.12-J/w.count*.27),xe.updateMatrix(),w.setMatrixAt(J,xe.matrix);w.instanceMatrix.needsUpdate=!0,Y.add(w);const j=new At;j.position.y=I,Y.add(j),ne.push(j);for(let J=0;J<12;J++){const oe=J*Math.PI/6,_e=1.55+J%3*.24,Te=[],Be=[];for(let it=0;it<=8;it++){const Ze=it/8,wt=_e*Ze,yt=.65*Math.sin(Math.PI*Ze)-.75*Ze*Ze,ht=.27*Math.sin(Math.PI*Ze)+.018;for(const bt of[-1,0,1])Te.push(Math.cos(oe)*wt+Math.sin(oe)*bt*ht,yt+(bt===0?.065:0),Math.sin(oe)*wt-Math.cos(oe)*bt*ht);if(it<8){const bt=it*3;Be.push(bt,bt+3,bt+1,bt+1,bt+3,bt+4,bt+1,bt+4,bt+2,bt+2,bt+4,bt+5)}}const Re=new Ht;Re.setAttribute("position",new Ct(Te,3)),Re.setIndex(Be),Re.computeVertexNormals();const Ke=new Ye(Re,new rn({color:J%3===0?"#657942":"#3f6b35",roughness:.94,side:Kt}));Ke.castShadow=!0,j.add(Ke)}},ye=function(ee,M,I,Y){const O=new At;O.name=ee,O.position.set(l(M),0,c(I)),O.rotation.y=Y,b.add(O),S(O,.39,.52,.24,0,1.12,0,je);const w=new Ye(new Jn(.17,12,8),lt);w.position.y=1.52,O.add(w);const j=new Ye(new Jn(.172,12,8,0,Math.PI*2,0,Math.PI*.52),$e);j.position.y=1.55,O.add(j);const J=[];for(const oe of[-1,1]){const _e=new At;_e.position.set(oe*.25,1.34,0),O.add(_e),S(_e,.12,.43,.13,0,-.21,0,lt);const Te=new At;Te.position.set(oe*.105,.86,0),O.add(Te),S(Te,.17,.72,.19,0,-.36,0,xt),S(Te,.18,.11,.25,0,-.75,.03,se),J.push(_e,Te)}return O.traverse(oe=>{oe.isGroup&&(oe.userData.photoReference="CAFETERIA-R13")}),{g:O,limbs:J}};const b=E("Plaza cafetería · reconstrucción R16");b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="PLAZA-R16";const z=ze("#00469b",.89),H=ze("#898276",.97),P=ze("#783e35",.83),B=ze("#777f83",.83,.35),se=ze("#252a2e",.68,.35),Q=ze("#b52630",.64,.25),ae=ze("#d2aa4d",.88),g=ze("#71654d",.96),_=ze("#496b37",.94),T=ze("#71604d",.98);H.userData.senatiSurface="concrete",z.userData.senatiSurface="concrete",B.userData.senatiSurface="metal",T.userData.senatiSurface="bark",D("Remate de cubierta del pasaje",1.05,.18,2.24,-55.1,2.81,7.55,B);const N=new bi;N.moveTo(c(0),0),N.lineTo(c(2.1),0),N.lineTo(c(2.1),.7),N.lineTo(0,2.42),N.closePath();const X=new Ye(new Gi(N,{depth:l(.12),bevelEnabled:!1}),z);X.name="Zócalo azul diagonal junto a cafetería",X.rotation.y=Math.PI/2,X.position.set(l(-54.36),0,c(11.12)),b.add(X),D("Jardinera azul frontal",.88,.58,1.52,-48.62,.29,10.65,z,!0),D("Tierra jardinera azul",.68,.035,1.32,-48.62,.6,10.65,g);const W=a.getObjectByName("Árbol central del patio R15"),ne=[],xe=new Qt,we=new ar(1,1),Ge=ze("#bc683f",.88);if(W){const ee=new At;ee.name="Copa natural R16",W.add(ee),rt(ee,62,[0,5.55,0],1.65,_),rt(ee,26,[0,6.15,.12],1.55,Ge,!0),ne.push(ee),W.traverse(M=>{M.isMesh&&M.material===v.trunk&&(M.material=T)})}D("Jardinera de palmeras",3.3,.48,4,-49.15,.24,-10.72,H,!0),D("Tierra de jardinera de palmeras",3.07,.055,3.75,-49.15,.505,-10.72,g),D("Borde de jardinera de palmeras",.14,.09,4,-47.45,.52,-10.72,P),Pt(-49.9,-11.6,7.8),Pt(-48.7,-9.55,6.65),rt(b,42,[l(-48.55),2.1,c(-10.8)],.89,_),D("Edificio azul posterior terraza",1.35,4.55,6,-55.965,2.275,-6.55,z,!0),D("Zócalo beige edificio posterior",.36,1.15,6,-55.42,.575,-6.55,H),D("Remate superior edificio posterior",.65,.2,6.15,-55.36,4.59,-6.55,z);for(const ee of[-8.45,-6.85,-5.25])D("Marco negro ventana posterior",.09,.9,.88,-55.24,3.25,ee,se),D("Cristal ventana posterior",.035,.76,.72,-55.18,3.25,ee,v.glass),D("Montante ventana posterior",.06,.78,.04,-55.15,3.25,ee,se);for(let ee=0;ee<14;ee++){const M=-9.4+ee*.43;y(b,[l(-55.37),4.69,c(M)],[l(-55.37),5.05,c(M+.21)],.014,B),y(b,[l(-55.37),5.05,c(M+.21)],[l(-55.37),4.69,c(M+.43)],.014,B)}const ft=new At;ft.name="Árbol denso extremo derecho R17",ft.position.set(l(-49.55),.53,c(-12.1)),ft.userData.photoReference="CAFETERIA-R13",b.add(ft),y(ft,[0,0,0],[.14,4.5,.08],.17,T);for(let ee=0;ee<7;ee++){const M=ee*2.4,I=Math.cos(M),Y=Math.sin(M);y(ft,[.1,2+ee*.27,0],[I*1.1,4.4+ee*.2,Y*.85],.065,T),rt(ft,23,[I*.85,4.5+ee*.2,Y*.7],.75,_)}const st=new At;st.name="Árbol posterior de ramas finas",st.position.set(l(-54.4),0,c(-8.7)),st.userData.photoReference="CAFETERIA-R13",b.add(st),y(st,[0,0,0],[.18,3.75,0],.1,T);for(let ee=0;ee<11;ee++){const M=ee*2.399963,I=Math.cos(M),Y=Math.sin(M),O=2.15+ee*.12;y(st,[.1,O,0],[I*.95,O+1.2,Y*.82],.035,T);for(let w=0;w<3;w++)y(st,[I*.67,O+.82,Y*.57],[I*(1.1+w*.12)+Y*.24,O+1.25+w*.15,Y*(1+w*.08)-I*.24],.015,T)}U("Plataforma industrial junto a cafetería",-53.48,-14.65,4.8,11,0,"road"),D("Cerramiento posterior industrial",.2,3.4,10.6,-55.15,1.7,-14.75,H,!0);const zt=D("Cubierta industrial inclinada",3.25,.15,10.7,-53.57,4.04,-14.75,B);zt.rotation.z=.09;for(const ee of[-19.8,-16.45,-13.1,-9.75])D("Columna metálica industrial",.17,3.8,.17,-52.05,1.9,ee,se,!0),D("Viga transversal industrial",3.14,.16,.17,-53.5,3.76,ee,se);D("Viga longitudinal industrial",.18,.27,10.55,-52.05,3.74,-14.75,se);const he=new xn(x,B,18);he.name="Nervaduras de cerramiento metálico";for(let ee=0;ee<18;ee++)xe.position.set(l(-49)+2.78,1.4,c(-15)-1.25+ee*.147),xe.scale.set(.065,2.57,.035),xe.rotation.set(0,0,0),xe.updateMatrix(),he.setMatrixAt(ee,xe.matrix);he.instanceMatrix.needsUpdate=!0,he.receiveShadow=!0,b.add(he);const tt=A(b,`SEGURIDAD INDUSTRIAL
USAR EPP
ACCESO AUTORIZADO`,.94,.72,l(-49)+2.83,2.32,c(-15),"#345c80",Math.PI/2);tt.name="Cartel de seguridad industrial",V("Información de seguridad industrial",-45.65,-15,{kind:"info",title:"Seguridad industrial",body:"En los talleres, utiliza el equipo de protección indicado y sigue las instrucciones del responsable. Simulación educativa.",range:1.4,priority:-2}),D("Banca de descanso industrial",.55,.45,2.5,-45.7,.225,-17.2,H,!0),D("Asiento banca industrial",.58,.08,2.53,-45.7,.49,-17.2,P);for(const ee of[-17.95,-17.2,-16.45])V("Asiento descanso industrial",-45.7,ee,{kind:"bench",title:"Sentarse · banca exterior",seatTop:.53,yaw:-Math.PI/2,range:1.35});U("Vereda elevada cafetería R16",-44.9,-.5,1,8.7,.13,"road");for(const[ee,M]of[[-3.65,2.2],[2.7,2.25]])D("Bordillo amarillo de vereda",.12,.13,M,-44.38,.065,ee,ae);const ct=new At;ct.name="Hidrante rojo cafetería",ct.position.set(l(-44.75),0,c(4.1)),b.add(ct);for(const[ee,M,I,Y]of[[.23,.25,.12,.06],[.12,.14,.95,.59],[.18,.15,.16,1.12]]){const O=new Ye(new ln(ee,M,I,16),Q);O.position.y=Y,O.castShadow=!0,ct.add(O)}for(const ee of[-1,1]){const M=new Ye(new ln(.1,.1,.18,12),Q);M.rotation.z=Math.PI/2,M.position.set(ee*.19,.82,0),ct.add(M)}d.push({x0:l(-44.75)-.24,x1:l(-44.75)+.24,z0:c(4.1)-.24,z1:c(4.1)+.24}),V("Hidrante · información",-44.2,4.1,{kind:"info",title:"Hidrante contra incendios",body:"Equipo de emergencia. No manipular sin autorización y capacitación.",range:1.25});for(const ee of a.children.filter(M=>M.name==="Zona de seguridad circular")){const M=ee.children.find(O=>{var w;return((w=O.geometry)==null?void 0:w.type)==="CircleGeometry"}),I=ee.children.find(O=>{var w;return((w=O.geometry)==null?void 0:w.type)==="RingGeometry"});M&&(M.material=ze("#679b89",.94)),I&&(I.material=ae);const Y=ee.children.find(O=>{var w;return((w=O.geometry)==null?void 0:w.type)==="PlaneGeometry"});if(Y){ee.remove(Y),Y.geometry.dispose(),(Ve=Y.material.map)==null||Ve.dispose(),Y.material.dispose();const O=document.createElement("canvas");O.width=1024,O.height=512;const w=O.getContext("2d");w.clearRect(0,0,1024,512),w.fillStyle="#f0f0e8",w.textAlign="center",w.textBaseline="middle",w.font="bold 156px Arial",w.fillText("ZONA",512,156,940),w.fillText("SEGURA",512,345,940);const j=new Tn(O);j.colorSpace=nn;const J=new Ye(new vn(5.45,2.72),new bn({map:j,transparent:!0,alphaTest:.1,depthWrite:!1}));J.name="Pintura ZONA SEGURA",J.position.y=.012,J.rotation.x=-Math.PI/2,J.rotateZ(Math.PI/2),ee.add(J)}}for(let ee=0;ee<5;ee++)V("Reciclaje "+ee,-52.25,12.9+ee*.46,{kind:"recycle",title:"Separar residuos",range:1,priority:-2});V("Panel de comunicados",-49.4,19.45,{kind:"info",title:"Comunicados de Administración Industrial",body:"Consulta los avisos y horarios en los canales oficiales de tu escuela. Panel de simulación.",range:1.35,priority:-2});for(const ee of[15.5,17,18.5])V("Banco patio",-47.87,ee,{kind:"bench",title:"Sentarse · banco del patio",seatTop:.55,yaw:Math.PI/2,range:1.4});const et=E("Relieve lejano de Lima R16",l(-187),-1.3,0);et.userData.visualOnly=!0;for(let ee=0;ee<2;ee++){const M=[],I=[];for(let j=0;j<=90;j++){const J=-160+j*320/90,oe=12+5*Math.sin(j*.17+ee)+2.5*Math.cos(j*.34)+1.4*Math.sin(j*.69);if(M.push(-ee*26,0,c(J),-ee*26-l(6+5*Math.sin(j*.45)),Math.max(4,oe+ee*6),c(J)),j<90){const _e=j*2;I.push(_e,_e+1,_e+2,_e+1,_e+3,_e+2)}}const O=new Ht;O.setAttribute("position",new Ct(M,3)),O.setIndex(I),O.computeVertexNormals();const w=new Ye(O,new rn({color:ee?"#a6a8ae":"#92969e",roughness:1,side:Kt}));et.add(w)}const lt=ze("#ba8e6b",.85),je=ze("#145395",.87),xt=ze("#26323d",.89),$e=ze("#3a3029",.94),ge=ye("NPC atención de cafetería",-54.02,.3,Math.PI/2),Ue=ye("NPC estudiante del patio",-45.3,.1,0);a.userData.tickCafeR16=(ee,M)=>{var w,j,J;(J=(w=a.getObjectByName("Cafetería y caseta técnica"))==null?void 0:(j=w.userData).updateDoors)==null||J.call(j,ee,M);const I=ee*.001;for(let oe=0;oe<ne.length;oe++)ne[oe].rotation.z=.022*Math.sin(I*1.15+oe),ne[oe].rotation.x=.013*Math.cos(I*.92+oe);ge.limbs[0].rotation.x=-.2-.18*Math.sin(I*2);const Y=I*.42;Ue.g.position.z=c(.4+1.65*Math.sin(Y)),Ue.g.rotation.y=Math.cos(Y)>0?0:Math.PI;const O=.45*Math.sin(I*7);Ue.limbs[0].rotation.x=O,Ue.limbs[1].rotation.x=-O,Ue.limbs[2].rotation.x=-O,Ue.limbs[3].rotation.x=O}}const Ce=E("Caseta con puertas grises y avisos",l(-28.7),0,c(16.2));S(Ce,4.3,2.8,3.1,0,1.4,0,v.white),S(Ce,4.5,.16,3.3,0,2.9,0,v.white);for(const b of[-.8,.8])S(Ce,.04,2.25,1.3,-2.17,1.16,b,v.stone),A(Ce,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,b,"#9b7625",-Math.PI/2);const at=E("ETI y patio de circulación R19");at.userData.photoReference="CAFETERIA-R13",at.userData.visualRevision="ETI-R19",at.userData.accessRevision="ETI-ACCESS-R19.3";{let D=function(ve,nt,dt,Mt,pt,Dt,Rt,Wt,Vt=!1){const Xt=S(at,l(nt),dt,c(Mt),l(pt),Dt,c(Rt),Wt,Vt);return Xt.name=ve,Xt},V=function(ve,nt,dt,Mt){const pt=new At;return pt.name=ve,pt.position.set(l(nt),0,c(dt)),pt.userData.campusAction={kind:"info",title:ve,body:Mt,range:1.45,priority:-2},at.add(pt),pt},N=function(ve,nt,dt,Mt=at){const pt=new xn(x,dt,nt.length);pt.name=ve;for(let Dt=0;Dt<nt.length;Dt++){const[Rt,Wt,Vt,Xt,qt,en]=nt[Dt];T.position.set(l(Rt),Wt,c(Vt)),T.scale.set(l(Xt),qt,c(en)),T.rotation.set(0,0,0),T.updateMatrix(),pt.setMatrixAt(Dt,T.matrix)}return pt.instanceMatrix.needsUpdate=!0,pt.computeBoundingSphere(),pt.castShadow=pt.receiveShadow=!0,Mt.add(pt),pt},W=function(ve,nt){const dt=new At;dt.name=nt,dt.userData.photoReference="CAFETERIA-R13",X.add(dt),S(dt,l(5.5),2.65,c(2.7),0,ve+1.325,0,b,ve===0);for(const Mt of[-1.37,1.37]){const pt=[];for(let Dt=0;Dt<28;Dt++)pt.push([-2.61+Dt*.193,ve+1.33,Mt,.055,2.39,.085]);N("Corrugado longitudinal de acero",pt,b,dt)}for(const Mt of[-2.77,2.77])for(const pt of[-1.31,1.31])S(dt,l(.12),2.69,c(.13),l(Mt),ve+1.325,c(pt),z);for(const Mt of[-1.37,1.37])for(const pt of[.09,2.55])S(dt,l(5.6),.15,c(.12),0,ve+pt,c(Mt),z);for(const Mt of[-.67,.67]){S(dt,l(.06),2.35,c(1.23),l(2.78),ve+1.33,c(Mt),b);for(const pt of[.28,2.35])S(dt,l(.1),.16,c(.21),l(2.83),ve+pt,c(Mt),z);for(const pt of[-.36,.36])S(dt,l(.09),2.09,c(.045),l(2.85),ve+1.32,c(Mt+pt),v.steel);S(dt,l(.12),.07,c(.28),l(2.91),ve+1.14,c(Mt),z)}for(const Mt of[-2.55,2.55])for(const pt of[-1.15,1.15])S(dt,l(.35),.15,c(.35),l(Mt),ve+.075,c(pt),z);return dt},xe=function(ve,nt,dt,Mt,pt,Dt,Rt,Wt,Vt=!1){const Xt=S(ne,l(nt),dt,c(Mt),l(pt),Dt,c(Rt),Wt,Vt);return Xt.name=ve,Xt},xt=function(ve,nt){const dt=[];for(let Mt=0;Mt<=nt+.001;Mt+=.25)dt.push([Mt,1.2,0,.035,2.38,.035]);for(let Mt=.15;Mt<2.4;Mt+=.27)dt.push([nt/2,Mt,0,nt,.028,.035]);N("Malla negra cuadriculada",dt,z,ve),S(ve,l(nt),.075,.065,l(nt/2),2.43,0,z),S(ve,l(nt),.075,.065,l(nt/2),.08,0,z)},J=function(ve,nt,dt,Mt,pt,Dt=0){const Rt=E(ve,l(nt),Dt,c(dt));Rt.userData.photoReference="CAFETERIA-R13";const Wt=ze(Mt,.65,.18),Vt=new ln(.36,.36,.19,16);S(Rt,1.9,.28,pt,0,.62,0,z,!0),S(Rt,1.83,1.5,1.55,0,1.49,-pt/2+.79,Wt),S(Rt,1.56,.62,.035,0,1.79,-pt/2-.002,v.glass);for(const qt of[-1,1]){S(Rt,.035,.57,1.05,qt*.926,1.8,-pt/2+.78,v.glass);for(const en of[-pt/2+.82,pt/2-.92]){const pn=new Ye(Vt,Q);pn.rotation.z=Math.PI/2,pn.position.set(qt*.94,.36,en),Rt.add(pn);const Mi=new Ye(new ln(.17,.17,.205,12),b);Mi.rotation.z=Math.PI/2,Mi.position.copy(pn.position),Rt.add(Mi)}S(Rt,.31,.18,.05,qt*.66,.69,pt/2+.02,se)}const Xt=pt-1.64;S(Rt,1.9,.15,Xt,0,.91,.76,Wt);for(const qt of[-1,1])for(let en=0;en<5;en++)S(Rt,.045,.055,Xt,qt*.92,1.2+en*.32,.76,Wt);for(const qt of[-1,1])for(const en of[-.7,.75,pt/2-.1])S(Rt,.065,1.72,.065,qt*.93,1.75,en,b);for(let qt=0;qt<6;qt++)S(Rt,1.88,.06,.065,0,1.12+qt*.29,pt/2-.055,Wt);for(const qt of[-.93,0,.93])S(Rt,.065,1.74,.07,qt,1.74,pt/2-.07,b);return S(Rt,1.98,.12,.14,0,.48,pt/2+.09,z),Rt};const b=ze("#737d80",.84,.34),z=ze("#292f34",.82,.25),H=ze("#d9d9d3",.94),P=ze("#16447b",.9),B=ze("#898276",.96),se=ze("#a32d38",.83),Q=ze("#292b2c",.96),ae=ze("#a98054",.96),g=ze("#3f6136",.95),_=ze("#d2aa4d",.92);for(const ve of[H,B,P])ve.userData.senatiSurface="concrete";b.userData.senatiSurface="metal";const T=new Qt,X=E("Contenedor gris de apoyo",l(-49),0,c(-15));X.userData.photoReference="CAFETERIA-R13",W(0,"Contenedor inferior R19"),W(2.65,"Contenedor superior R19");const ne=E("Escuela de Tecnologías de la Información",l(-46.3),0,c(-23.5));ne.userData.photoReference="CAFETERIA-R13",ne.userData.visualRevision="ETI-R19",U("Planta baja ETI y acceso",-46.3,-23.5,5.7,9.5,0,"road"),U("Galería peatonal y estacionamiento ETI",-43.25,-23.85,2.5,8.6,0,"road"),xe("Muro frontal ETI soporte del banner",5.65,6.18,.25,0,3.09,4.62,P,!0),xe("Muro posterior ETI",5.65,6.18,.24,0,3.09,-4.62,H,!0),xe("Muro izquierdo ETI",.25,6.18,9.05,-2.72,3.09,0,H,!0),xe("Losa entre niveles ETI",5.67,.23,9.32,0,3.1,0,H),xe("Fachada superior blanca ETI",.2,2.84,9.25,2.73,4.63,0,H);for(const[ve,nt]of[[-3.25,2.65],[1.95,5.05]])xe("Muro retranqueado planta inferior",.2,2.88,nt,1.95,1.44,ve,B,!0);for(const ve of[-4.42,0,4.39])xe("Pilar inferior ETI",.25,3,.25,2.65,1.5,ve,H,!0);xe("Dintel acceso ETI",.3,.4,1.48,1.95,2.68,-1.25,P);const we=new Kn({color:"#526c76",roughness:.27,transparent:!0,opacity:.75,depthWrite:!1});for(let ve=0;ve<7;ve++){const nt=-3.75+ve*1.25;xe("Marco ventana superior ETI "+(ve+1),.065,1.55,1.12,2.86,4.73,nt,z),xe("Vidrio ventana superior ETI",.035,1.4,.96,2.905,4.73,nt,we),xe("Montante ventana ETI",.06,1.42,.05,2.94,4.73,nt,z)}xe("Jardinera longitudinal ETI",.57,.4,8.85,2.96,3.61,0,H),xe("Tierra de jardinera ETI",.43,.045,8.7,2.99,3.83,0,ae);const Ge=new xn(m,g,60);Ge.name="Vegetación jardinera segundo nivel";for(let ve=0;ve<60;ve++)T.position.set(l(2.98)+(ve%2-.5)*.13,3.95+ve%3*.05,c(-4.22+ve*.143)),T.scale.set(.17,.22,.15),T.rotation.set(ve*.27,ve*.41,0),T.updateMatrix(),Ge.setMatrixAt(ve,T.matrix);Ge.instanceMatrix.needsUpdate=!0,Ge.computeBoundingSphere(),ne.add(Ge);const rt=xe("Cubierta metálica inclinada ETI",6.12,.17,9.78,0,6.29,0,P);rt.rotation.z=-.065;const Pt=xe("Alero sobresaliente ETI",6.16,.16,.35,0,6.29,4.84,z);Pt.rotation.z=-.065;const ft=document.createElement("canvas");ft.width=1024,ft.height=1280;const st=ft.getContext("2d");st.fillStyle="#071c3b",st.fillRect(0,0,1024,1280),st.fillStyle="#092a56",st.fillRect(0,0,1024,800);for(let ve=0;ve<9;ve++){const nt=32+ve*113;st.fillStyle=ve%2?"#123d6c":"#0a2449",st.fillRect(nt,45,86,650);for(let dt=0;dt<19;dt++)st.fillStyle=(dt+ve)%4===0?"#45b8ed":"#1a5589",st.fillRect(nt+8,70+dt*30,65,4),st.fillStyle="#7ed0f4",st.fillRect(nt+13,75+dt*30,5,5)}st.fillStyle="#e5edf5",st.textAlign="left",st.font="bold 58px Arial",st.fillText("ETI",735,90,230),st.font="bold 44px Arial",st.fillText("SENATI",735,145,255),st.beginPath();for(let ve=0;ve<6;ve++){const nt=ve*Math.PI/3,dt=678+38*Math.cos(nt),Mt=91+38*Math.sin(nt);ve?st.lineTo(dt,Mt):st.moveTo(dt,Mt)}st.closePath(),st.fill(),st.strokeStyle="#12355c",st.lineWidth=8,st.beginPath(),st.moveTo(695,76),st.lineTo(667,76),st.lineTo(660,90),st.lineTo(695,96),st.lineTo(688,108),st.lineTo(662,108),st.stroke(),st.fillStyle="#06152b",st.fillRect(0,520,1024,285),st.fillStyle="#f2f4f4",st.font="bold 62px Arial";for(const[ve,nt]of["ESCUELA DE","TECNOLOGÍAS DE","LA INFORMACIÓN"].entries())st.fillText(nt,50,598+ve*72,930);st.fillStyle="#07529a",st.fillRect(0,805,1024,305),st.fillStyle="#93b9d8";for(let ve=0;ve<10;ve++)for(let nt=0;nt<2;nt++)st.fillRect(54+nt*492,844+ve*22,250+ve*71%150,3);st.fillStyle="#e7e9e6",st.fillRect(0,1110,1024,170),st.fillStyle="#8d9ca9";for(let ve=0;ve<5;ve++)st.fillRect(70+ve*192,1180,85,8);const zt=new Tn(ft);zt.colorSpace=nn;const he=new Ye(new vn(l(5.4),5.94),new bn({map:zt}));he.name="Banner institucional ETI R19",he.position.set(0,3.1,c(4.76)),ne.add(he),V("Información Escuela de Tecnologías de la Información",-43,-19.1,"Escuela de Tecnologías de la Información (ETI) · SENATI. Consulta la oferta académica vigente en los canales oficiales. El banner reproduce únicamente el texto identificable en la referencia."),V("Acceso planta baja ETI",-43,-24.75,"Acceso al espacio de recepción recreado. Las aulas superiores no se modelan sin fotografías adicionales.");const tt={x:-39,z:-25,w:5.5,run:4,low:-1.15,high:0},ct=E("Rampa continua de acceso industrial R19.3",l(tt.x),0,c(tt.z));ct.userData.photoReference="CAFETERIA-R13",ct.userData.accessRevision="ETI-ACCESS-R19.3",ct.rotation.y=Math.PI;const et=l(tt.w),lt=c(tt.run),je=new Ye(ts(et,lt,tt.low,tt.high,-1.3,-1.3),B);je.name="Pavimento transitable de acceso ETI",je.receiveShadow=!0,ct.add(je),f.push({ramp:!0,x:l(tt.x),z:c(tt.z),rot:Math.PI,w:et,run:lt,low:tt.low,high:tt.high});for(const ve of[-1,1]){const nt=ve*(et/2+.07),dt=new Ye(ts(.14,lt,tt.low+.16,tt.high+.16,-1.3,-1.3),B);dt.name="Bordillo lateral rampa ETI",dt.position.x=nt,dt.receiveShadow=!0,ct.add(dt),R(ct,[nt,tt.low,lt/2],[nt,tt.high,-lt/2]);const Mt=l(tt.x)-nt;d.push({x0:Mt-.075,x1:Mt+.075,z0:c(-27),z1:c(-23)})}const $e=E("Reja junto a los contenedores",l(-43.55),0,c(-20.5));$e.userData.photoReference="CAFETERIA-R13",xt($e,1.35),S($e,l(1.35),.1,c(.1),l(.675),.08,0,z,!0);for(const ve of[-42.05,-35.95])D("Columna de portón central",.16,2.65,.16,ve,1.325,-20.5,z,!0);const ye=E("Portón abierto de paso al taller",l(-42.05),0,c(-20.5)),ge=E("Portón abierto de paso al taller",l(-35.95),0,c(-20.5));for(const ve of[ye,ge])ve.userData.photoReference="CAFETERIA-R13",xt(ve,2.85);ye.rotation.y=Math.PI/2,ge.rotation.y=Math.PI/2;for(const ve of[-42.05,-35.95])d.push({x0:l(ve)-.05,x1:l(ve)+.05,z0:c(-23.35),z1:c(-20.5)});V("Portón de acceso industrial",-41,-19.4,"Portón mantenido abierto para el recorrido. Circula por la zona central y respeta la señalización. En el campus real, el acceso a talleres depende del personal autorizado.");const Ue=E("Zona de seguridad ETI R19",l(-43),.023,c(-17));Ue.userData.photoReference="CAFETERIA-R13";const ee=new Ye(new or(Math.min(l(1.13),c(1.13)),48),ze("#679b89",.94));ee.rotation.x=-Math.PI/2,Ue.add(ee);const M=Math.min(l(1.13),c(1.13)),I=new Ye(new mr(M-.08,M+.025,48),_);I.rotation.x=-Math.PI/2,I.position.y=.003,Ue.add(I);const Y=document.createElement("canvas");Y.width=512,Y.height=256;const O=Y.getContext("2d");O.clearRect(0,0,512,256),O.font="bold 80px Arial",O.textAlign="center",O.textBaseline="middle",O.fillStyle="#f4f2e8",O.fillText("ZONA",256,79,480),O.fillText("SEGURA",256,176,480);const w=new Tn(Y);w.colorSpace=nn;const j=new Ye(new vn(M*1.65,M*.85),new bn({map:w,transparent:!0,alphaTest:.1,depthWrite:!1}));j.rotation.x=-Math.PI/2,j.rotation.z=Math.PI,j.position.y=.007,Ue.add(j),J("Camión blanco de carga con rejillas",-34.1,-18.1,"#d4d3cb",5.5),J("Vehículo azul detrás del portón",-43,-26.65,"#315674",2.65);const oe=E("Carretilla de carga R19",l(-32.4),0,c(-18.2));oe.userData.photoReference="CAFETERIA-R13",S(oe,.82,.095,1.15,0,.19,0,z,!0);for(const ve of[-1,1])for(const nt of[-.43,.43]){const dt=new Ye(new ln(.11,.11,.08,10),Q);dt.rotation.z=Math.PI/2,dt.position.set(ve*.35,.11,nt),oe.add(dt)}y(oe,[.34,.24,.5],[.34,1.05,.5],.032,b),y(oe,[-.34,.24,.5],[-.34,1.05,.5],.032,b),y(oe,[-.34,1.05,.5],[.34,1.05,.5],.032,b);for(let ve=0;ve<3;ve++)for(let nt=0;nt<2;nt++)S(oe,.35,.32,.52,(nt-.5)*.37,.4+ve*.32,-.04,ae),S(oe,.045,.012,.52,(nt-.5)*.37,.565+ve*.32,-.04,B);V("Zona de carga y descarga",-35.65,-16.3,"Zona de carga recreada. Mantén libre el carril central y evita el área de maniobra. Vehículos estacionados de ambientación, no conducibles."),U("Vereda de carga ETI R19",-31.8,-18.65,1.65,7.15,.12,"brick");for(const ve of[-15.45,-21.6])D("Bordillo amarillo vereda ETI",.12,.12,1.2,-32.67,.06,ve,_);const _e=[];for(let ve=0;ve<18;ve++)_e.push([-32.65,.017,-14.4+ve*.08,.38,.02,.035]);N("Rejilla de drenaje ETI",_e,z);const Te=a.children.find(ve=>ve.name==="Árbol de tronco blanqueado"&&Math.abs(ve.position.x-l(-30))<.2&&Math.abs(ve.position.z-c(-13))<.2);if(Te){const ve=new At;ve.name="Copa irregular ETI",ve.userData.photoReference="CAFETERIA-R13",Te.add(ve);const nt=new xn(m,g,85);for(let dt=0;dt<85;dt++){const Mt=dt*2.399963,pt=1.6*Math.sqrt((dt+.5)/85);T.position.set(Math.cos(Mt)*pt,4+Math.sin(dt*2.1)*.72,Math.sin(Mt)*pt),T.scale.set(.31+dt%4*.055,.29,.36),T.rotation.set(dt*.18,Mt,0),T.updateMatrix(),nt.setMatrixAt(dt,T.matrix)}nt.instanceMatrix.needsUpdate=!0,nt.computeBoundingSphere(),nt.castShadow=!0,ve.add(nt),Te.userData.etiCrown=ve}const Be=re(-30,-14.8,.02,!0,!1,7.2);Be.name="Palmera alta junto a ETI R19",Be.userData.photoReference="CAFETERIA-R13";const Re=E("Farola doble patio ETI",l(-36),0,c(-22));Re.userData.photoReference="CAFETERIA-R13",y(Re,[0,0,0],[0,5.7,0],.055,b);for(const ve of[-1,1])y(Re,[0,5.3,0],[ve*.95,5.85,0],.038,b),S(Re,.3,.085,.16,ve*.95,5.85,0,H);for(let ve=0;ve<3;ve++)y(at,[l(-50),5.8+ve*.45,c(-24.5)],[l(-28),5.6+ve*.45,c(-24.5)],.009,z);const Ke=E("NPC mantenimiento ETI R19",l(-35.35),0,c(-15.65));Ke.userData.photoReference="CAFETERIA-R13";const it=ze("#e56d22",.89),Ze=ze("#aa795b",.9),wt=ze("#e9d99a",.85);S(Ke,.39,.52,.24,0,1.08,0,it),S(Ke,.41,.075,.25,0,1.04,0,wt);for(const ve of[-.11,.11])S(Ke,.065,.49,.252,ve,1.08,0,wt);const yt=new Ye(new Jn(.16,12,8),Ze);yt.position.y=1.49,Ke.add(yt);const ht=[];for(const ve of[-1,1]){const nt=new At;nt.userData.photoReference="CAFETERIA-R13",nt.position.set(ve*.105,.83,0),Ke.add(nt),S(nt,.17,.7,.18,0,-.35,0,z),S(nt,.18,.11,.25,0,-.75,.04,Q),ht.push(nt),S(Ke,.13,.44,.14,ve*.27,1.08,0,Ze)}const bt=a.userData.tickCafeR16;a.userData.tickCafeR16=(ve,nt)=>{bt==null||bt(ve,nt);const dt=ve*.001;Ke.position.z=c(-15.1+.65*Math.sin(dt*.7)),Ke.rotation.y=Math.cos(dt*.7)>0?0:Math.PI,ht[0].rotation.x=.28*Math.sin(dt*6),ht[1].rotation.x=-ht[0].rotation.x,Te!=null&&Te.userData.etiCrown&&(Te.userData.etiCrown.rotation.z=.012*Math.sin(dt*1.1))}}const Tt=E("Taller longitudinal de vidrio y portones azules",0,-1.15,c(-37));S(Tt,l(83),.9,c(11),0,.45,0,v.white,!0),S(Tt,l(83),4.9,c(10.5),0,3.35,0,v.glass),S(Tt,l(85),.45,c(12),0,6,0,v.stone);for(let b=-40;b<=40;b+=4)S(Tt,.1,5.2,.13,l(b),3.1,c(5.3),v.black);for(const b of[-31,-20,12,27]){S(Tt,6,4.7,.14,l(b),3,c(5.35),v.blue);for(let z=.9;z<5.3;z+=.14)S(Tt,5.94,.019,.04,l(b),z,c(5.44),v.black);A(Tt,"TALLER",2.6,.45,l(b),5.6,c(5.45))}for(const b of[-32,-5,31])Ne(b,-26.2,"#e5e7df",Math.PI/2,!0),pe(b-3,-23.4),pe(b+3,-23.4);Ae("Vallado móvil naranja",-35.5,-26,1.8,Math.PI/2);{const b=a.getObjectByName("Vallado móvil naranja");b.position.y=-1.15,d.push({x0:l(-35.5)-.07,x1:l(-35.5)+.07,z0:c(-26)-.9,z1:c(-26)+.9})}for(const b of[-35.25,-34.85,-34.45,-34.05])pe(b,-27.85);for(const[b,z]of[[-8,0],[0,4],[6.6,11]])fe((b+z)/2,34.2,z-b,3.4,-1);for(const b of[-5,2,9])re(b,34.2,-1,b===2,b===-5),le(b+3.2,34.2,-.95);const $=E("Gabinete rojo e hidrante",l(17),-1.15,c(-28.1));S($,.7,1.45,.28,0,1,0,v.red,!0),A($,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const b of[-.26,.26])S($,.05,.35,.06,b,.18,0,v.red);y(a,[l(24),0,c(-18.8)],[l(24),3,c(-18.8)],.075,v.red),y(a,[l(24),.4,c(-18.8)],[l(25),.4,c(-18.8)],.075,v.red);for(const b of[-28.1]){S(a,l(82),.02,.2,0,-1.132,c(b),v.black);for(let z=-40;z<=40;z+=1)S(a,.05,.025,.23,l(z),-1.12,c(b),v.steel)}for(const b of[-25,-8,10,26,40])for(const z of[-25.3,26.4])S(a,.75,.012,.75,l(b),-1.132,c(z),v.stone);for(let b=0;b<10;b++){const z=-27+b*5.8;S(a,7,.012,.08,l(49),-1.135,c(z),v.white),Ne(49,z+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][b%4],-Math.PI/2,!1,b===4)}for(let b=0;b<7;b++)S(a,5,.012,.45,l(39),-1.13,c(-17+b*.8),v.white);for(let b=0;b<12;b++){const z=S(a,4,.012,.08,l(38),-1.13,c(3+b*1.2),v.yellow);z.rotation.y=-.6}for(const b of[-8,10]){const z=E("Zona de seguridad del estacionamiento",l(42),-1.13,c(b)),H=new Ye(new or(3.3,48),ze("#83b3a2"));H.rotation.x=-Math.PI/2,z.add(H);const P=A(z,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");P.rotation.x=-Math.PI/2}const Fe=o?R2(o,{sx:h,sz:u,root:a,M:v,surface:U,box:S,rail:R,stairs:Z,ramp:te,tree:re,planter:fe,bench:Me,collisions:d}):null;if(!o){Z("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),Z("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),te("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),te("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),U("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),U("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),U("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),fe(36,-15.5,4,6,0),re(36,-17,0,!0),re(36,-14,0,!1,!0);for(const z of[-8,-3])Me(35.4,z,Math.PI/2);const b=E("Monolito rojizo con pedestal azul",l(36),0,c(-1));S(b,.9,.45,.9,0,.22,0,v.blue,!0),S(b,.65,2.05,.65,0,1.47,0,ze("#bc7259"));for(let z=0;z<4;z++){const H=new Ye(new Kr(.17,.025,5,12),v.trunk);H.position.set(0,.82+z*.43,.333),b.add(H)}}const Ee=E("Toldo azul del jardín exterior",l(37),-1.15,c(39));S(Ee,15,.12,6,0,3,0,ze("#478e9f"));for(const b of[-7,0,7])for(const z of[-2.8,2.8])y(Ee,[b,0,z],[b,3,z],.055,v.black),S(Ee,.4,.25,.4,b,.12,z,v.yellow);for(const b of[16,24,33])re(b,34,-1,!1);for(const b of[17,23,30])le(b,34,-.95);const be=E("Mantenimiento de jardines · bolsas y carretilla");for(let b=0;b<13;b++){const z=new Ye(m,v.bag);z.scale.set(.35+b%3*.05,.32,.3),z.position.set(l(15+b*1.38),-.65,c(32.4+b%2*2.7)),be.add(z);const H=new Ye(new is(.1,.15,5),v.bag);H.position.copy(z.position).add(new K(0,.35,0)),be.add(H)}const Pe=E("Carretilla de jardinería",l(17),-1.05,c(29));S(Pe,1.3,.15,.85,0,.35,0,v.trunk);for(const b of[-.5,.5]){y(Pe,[b,.1,0],[b,1,-.7],.028,v.black);const z=new Ye(new ln(.16,.16,.08,10),v.black);z.rotation.z=Math.PI/2,z.position.set(b,.16,.3),Pe.add(z)}for(let b=0;b<3;b++)S(Pe,.25,.4,.25,-.4+b*.38,.64,0,[v.red,v.yellow,v.green][b]);for(const b of[-25,-7,15,31])ke(b,-28);ke(42,-20,!0),ke(-44,22,!0);for(const b of[-14,12]){const z=E("Papelera exterior",l(-32),0,c(b));S(z,.48,.82,.48,0,.41,0,v.black)}const Oe=E("Señal de salida y punto de reunión",l(37),-1.15,c(-25));y(Oe,[0,0,0],[0,3,0],.045),A(Oe,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const He=E("Pabellón colindante blanco y rojo",0,-1.15,c(-53));He.userData.photoReference="CAFETERIA-R13";{const b=ze("#d2d3d1",.87,.16),z=ze("#51595c",.9),H=ze("#a63039",.87),P=ze("#303b42",.9);b.userData.senatiSurface="metal",S(He,l(100),8.6,c(5),0,4.3,0,b),S(He,l(100.2),.55,c(5.2),0,8.52,0,z);const B=new xn(x,z,29),se=new Qt;for(let Q=0;Q<29;Q++)se.position.set(0,.4+Q*.28,c(2.525)),se.scale.set(l(100),.025,.04),se.updateMatrix(),B.setMatrixAt(Q,se.matrix);B.instanceMatrix.needsUpdate=!0,He.add(B);for(let Q=0;Q<24;Q++){const ae=-46+Q*4,g=3.8+Q*7%5*.82;S(He,l(2.8),.92,.045,l(ae),g,c(2.57),Q%4===3?z:H)}for(let Q=-46;Q<49;Q+=8)S(He,l(4.4),2.75,.055,l(Q),1.5,c(2.58),P),S(He,l(4.65),.15,.12,l(Q),2.94,c(2.64),z)}const Qe=E("Pabellón colindante del inicio");Qe.userData.photoReference="CAFETERIA-R13",Qe.userData.visualRevision="ACADEMIC-R21";{let D=function(ge,Ue,ee,M,I,Y,O,w,j,J=!1){const oe=S(ge,l(ee),M,c(I),l(Y),O,c(w),j,J);return oe.name=Ue,oe},N=function(ge,Ue,ee,M,I,Y,O){const w=new At;w.name=ge,w.userData.photoReference="CAFETERIA-R13",Qe.add(w);const j=(Ue+ee)/2,J=ee-Ue,oe=I-M;U(ge+" · suelo de recepción",j,M+.8,J,1.6,V,"tile"),D(w,"Muro posterior académico",J,6.15,.25,j,2.35,I,Y,!0),D(w,"Muro lateral académico",.23,6.15,oe,Ue,2.35,(M+I)/2,Y,!0),D(w,"Muro lateral académico",.23,6.15,oe,ee,2.35,(M+I)/2,Y,!0),D(w,"Límite posterior de recepción",J,2.7,.22,j,V+1.35,M+1.6,P,!0);for(const[Ke,it]of[[Ue,O-.74],[O+.74,ee]]){const Ze=it-Ke;D(w,"Paño inferior académico",Ze,2.68,.24,(Ke+it)/2,V+1.34,M,Y,!0),D(w,"Zócalo oscuro",Ze,.34,.055,(Ke+it)/2,V+.17,M-.15,se)}D(w,"Dintel entrada académica",1.48,.36,.25,O,V+2.51,M,H);for(const Ke of[O-.72,O+.72])D(w,"Marco entrada académica",.09,2.3,.1,Ke,V+1.15,M-.12,B);D(w,"Franja azul entre niveles",J+.06,.29,.31,j,2.08,M-.045,H),D(w,"Volumen superior académico",J,2.86,oe,j,3.77,(M+I)/2,Y);const _e=D(w,"Cubierta metálica inclinada académica",J+.38,.16,oe+.55,j,5.35,(M+I)/2,se);_e.rotation.x=.028,D(w,"Alero oscuro frontal",J+.4,.16,.43,j,5.47,M-.14,P);function Te(Ke,it,Ze,wt){D(w,"Marco ventana académica",Ze+.1,wt+.1,.08,Ke,it,M-.15,B),D(w,"Vidrio oscuro académico",Ze,wt,.035,Ke,it,M-.207,v.glass);for(const yt of[-Ze/4,Ze/4])D(w,"Montante de ventana",.05,wt,.055,Ke+yt,it,M-.24,B)}if(Y===b)for(let Ke=Ue+1.8;Ke<ee-1;Ke+=3)Te(Ke,3.75,2.55,1.26),Math.abs(Ke-O)>2.2&&Te(Ke,.84,2.55,1.28);else{Te(Ue+2.15,3.14,1.65,3.28),D(w,"Sección vertical azul de edificio beige",.94,4.8,.3,Ue+.7,1.68,M-.04,H);for(let it=Ue+4.25;it<ee-1.2;it+=2.9)Math.abs(it-O)>2.1&&Te(it,.85,2.48,1.25);const Ke=D(w,"Marquesina metálica corrugada",J-3,.11,1,j+.85,1.77,M-.54,B);Ke.rotation.x=-.12;for(let it=Ue+2;it<ee-.2;it+=.25){const Ze=D(w,"Nervadura marquesina",.04,.045,1.02,it,1.83,M-.54,P);Ze.rotation.x=-.12}}U(ge+" · descanso de acceso",O,M-.13,1.8,.56,V,"tile");const Be=M-.41-36.8;te("Rampa de acceso · "+ge,O,36.8+Be/2,l(1.65),c(Be),-.96,V,Math.PI,-1.28);const Re=new At;return Re.name="Información · "+ge,Re.position.set(l(O),V,c(M+.4)),Re.userData.campusAction={kind:"info",title:ge,body:"Acceso de recepción recreado a partir de fotografías. Las aulas no visibles no se han reconstruido.",range:1.25,priority:-2},w.add(Re),w},Pt=function(ge,Ue,ee){const M=new At;M.name="Cactus columnar",M.position.set(l(ge),.15,c(Ue)),M.userData.photoReference="CAFETERIA-R13",X.add(M);const I=new ln(.067,.088,ee,9),Y=new Ye(I,g);Y.position.y=ee/2,Y.castShadow=!0,M.add(Y);for(const O of[-1,1]){const w=ee*(O<0?.38:.58),j=O*.16;y(M,[0,w,0],[j,w+.04,0],.048,g),y(M,[j,w+.04,0],[j,w+.33,0],.048,g)}};const b=ze("#e1e2dc",.94),z=ze("#91877a",.96),H=ze("#16447e",.9),P=ze("#303b3f",.87),B=ze("#788589",.65,.35),se=ze("#383e41",.92),Q=ze("#8a7c63",.96),ae=ze("#496b3f",.94),g=ze("#4b785b",.93),_=ze("#cba64f",.92),T=ze("#b3ada0",.97);for(const ge of[b,z,H,T])ge.userData.senatiSurface="concrete";B.userData.senatiSurface="metal";const V=-.72;{let ht=function(vt,It,Ut,Zt,hn,_n,Hn=!1){const Cn=Hn?Te:Re,On=(mn,Xe,Lt,Nt,Ot,$t,Jt=!1,cn=0)=>{if(!(Lt-Xe<.001||Ot-Nt<.001))return Hn?J(mn,.23,Ot-Nt,Lt-Xe,Cn+cn,(Nt+Ot)/2,(Xe+Lt)/2,$t,Jt):J(mn,Lt-Xe,Ot-Nt,.23,(Xe+Lt)/2,(Nt+Ot)/2,Cn+cn,$t,Jt)};On("Antepecho blanco médico",hn[0][0],_n,vt,Ut,ee,!Hn&&vt<0),On("Dintel blanco médico",hn[0][0],_n,Zt,It,ee,!1);for(let mn=0;mn<hn.length;mn++){const[Xe,Lt]=hn[mn];mn>0&&On("Pilar blanco entre ventanas",hn[mn-1][1],Xe,Ut,Zt,ee,vt<0);const Nt=(Ot,$t,Jt,cn,Pn,Wn=0)=>On("Marco / cristal Servicio Médico",Ot,$t,Jt,cn,Pn,!1,Wn);Nt(Xe,Lt,Ut,Ut+.055,I,-.035),Nt(Xe,Lt,Zt-.055,Zt,I,-.035);for(const Ot of[Xe,Lt,(Xe+Lt)/2,Xe+(Lt-Xe)*.25,Xe+(Lt-Xe)*.75])Nt(Ot-.027,Ot+.027,Ut,Zt,I,-.035);Nt(Xe,Lt,Zt-.25,Zt-.2,I,-.035),Nt(Xe+.035,Lt-.035,Ut+.05,Zt-.05,Y,.025),vt<0&&!Hn&&J("Colisión de ventanal médico",Lt-Xe,.04,.18,(Xe+Lt)/2,Ze-.03,Re,ee,!0)}On("Pilar extremo blanco",hn.at(-1)[1],_n,Ut,Zt,ee,vt<0)},Rt=function(vt,It,Ut,Zt,hn,_n){var Lt,Nt;const Hn=document.createElement("canvas");Hn.width=160,Hn.height=40;const an=Hn.getContext("2d");an.clearRect(0,0,160,40),an.fillStyle="#fff",an.font="bold 27px Arial",an.textAlign="center",an.textBaseline="middle",an.fillText(vt,80,20,154);const Cn=(Nt=(Lt=an.getImageData)==null?void 0:Lt.call(an,0,0,160,40))==null?void 0:Nt.data;if(!Cn){const Ot=S(ge,l(It),Ut,.022,l(Zt),hn,c(_n),I);Ot.name=vt;return}const On=[];for(let Ot=0;Ot<40;Ot++){let $t=-1;for(let Jt=0;Jt<=160;Jt++){const cn=Jt<160&&Cn[(Ot*160+Jt)*4+3]>125;cn&&$t<0&&($t=Jt),!cn&&$t>=0&&(On.push([$t,Jt,Ot]),$t=-1)}}if(!On.length)return;const mn=new xn(x,I,On.length),Xe=new Qt;mn.name="Letras metálicas 3D · "+vt;for(let Ot=0;Ot<On.length;Ot++){const[$t,Jt,cn]=On[Ot];Xe.position.set(l(Zt+(80-($t+Jt)/2)*It/160),hn+(20-cn-.5)*Ut/40,c(_n)),Xe.scale.set(l((Jt-$t)*It/160),Ut/40,.035),Xe.updateMatrix(),mn.setMatrixAt(Ot,Xe.matrix)}mn.instanceMatrix.needsUpdate=!0,mn.computeBoundingSphere(),mn.castShadow=!0,ge.add(mn)};const ge=new At;ge.name="Edificio académico blanco R21",ge.userData.photoReference="CAFETERIA-R13",ge.userData.visualRevision="MEDICAL-R23",Qe.add(ge);const Ue={left:-26.2,right:-8,front:32.12,back:49.8,passX:-28,passW:3.1,low:-1.15,landing:-.65,roof:2.12};ge.userData.dimensions=Ue;const ee=ze("#e4e4df",.94),M=ze("#173766",.93),I=ze("#b9baba",.48,.57),Y=new Kn({color:"#798b90",roughness:.35,metalness:.08,transparent:!0,opacity:.7}),O=ze("#9f3036",.88,.15),w=ze("#b6b6ae",.88),j=ze("#527a3b",.95);ee.userData.senatiSurface="concrete",M.userData.senatiSurface="concrete",I.userData.senatiSurface="metal";const J=(vt,It,Ut,Zt,hn,_n,Hn,an,Cn=!1)=>D(ge,vt,It,Ut,Zt,hn,_n,Hn,an,Cn),oe=(vt,It,Ut=.025,Zt=I)=>y(ge,[l(vt[0]),vt[1],c(vt[2])],[l(It[0]),It[1],c(It[2])],Ut,Zt),_e=(vt,It,Ut,Zt,hn)=>{const _n=new At;return _n.name=vt,_n.position.set(l(It),Ut,c(Zt)),_n.userData.campusAction=hn,ge.add(_n),_n},{left:Te,right:Be,front:Re,back:Ke,low:it,landing:Ze,roof:wt}=Ue,yt=(Te+Be)/2,bt=-9.25,ve=[[-25.45,-23],[-22.65,-20.2],[-19.85,-17.4],[-17.05,-14.6],[-14.25,-11.8]];J("Muro azul institucional médico",.78,2.78,.28,-25.85,Ze+1.39,Re-.045,H,!0),ht(Ze,2.02,.42,1.42,ve,-10.95),J("Pilar junto a puerta secundaria",.55,2.65,.25,-10.67,Ze+1.325,Re,ee,!0),J("Pilar extremo acceso secundario",.42,2.65,.25,-8.18,Ze+1.325,Re,ee,!0),J("Dintel puerta secundaria",2.05,.38,.25,bt,Ze+2.46,Re,ee);for(const vt of[bt-.85,bt+.85])J("Marco puerta secundaria",.075,2.25,.1,vt,Ze+1.125,Re-.13,I);J("Zócalo negro médico",15.1,.2,.1,-18.65,Ze+.1,Re-.18,se),J("Franja azul entre niveles médico",Be-Te+.12,.3,.46,yt,2.08,Re-.14,H),ht(2.23,5.28,3.04,4.6,[[-26.08,-23.35],[-22.98,-20.25],[-19.88,-17.15],[-16.78,-14.05],[-13.68,-10.95],[-10.58,-8.12]],Be),J("Losa entre niveles",Be-Te,.18,Ke-Re,yt,2.18,(Ke+Re)/2,ee),J("Muro lateral este médico",.23,5.94,Ke-Re,Be,(5.28+Ze)/2,(Ke+Re)/2,ee,!0),J("Muro posterior médico",Be-Te,5.94,.24,yt,(5.28+Ze)/2,Ke,ee,!0);for(const[vt,It]of[[Re,34.45],[35.95,Ke]])J("Muro lateral médico con vano real",.24,2.68,It-vt,Te,Ze+1.34,(vt+It)/2,ee,!0);J("Dintel puerta lateral Servicio Médico",.24,.45,1.5,Te,Ze+2.44,35.2,ee);for(const vt of[34.45,35.95])J("Marco puerta lateral médico",.09,2.2,.07,Te-.12,Ze+1.1,vt,I);ht(2.23,5.28,3.1,4.55,[[32.24,34.6],[35,37.5],[38,40.6]],Ke,!0);const dt=J("Cubierta metálica azul Servicio Médico",Be-Te+.45,.15,Ke-Re+.48,yt,5.34,(Ke+Re)/2,M);dt.rotation.x=.012,J("Alero superior oscuro médico",Be-Te+.45,.13,.35,yt,5.34,Re-.2,M),J("Volumen técnico posterior médico",5.8,1.04,4.2,-17.9,5.66,46.7,ee),J("Cubierta técnica posterior médico",6.02,.13,4.45,-17.9,6.24,46.7,M),J("Aire acondicionado exterior médico",.82,.56,.29,-19.65,1.73,Re-.22,ee);const Mt=new Ye(new ln(.2,.2,.035,20),P);Mt.rotation.x=Math.PI/2,Mt.position.set(l(-19.65),1.73,c(Re-.39)),ge.add(Mt);const pt=a.getObjectByName("Isotipo SENATI en relieve"),Dt=a.getObjectByName("Marca azul del isotipo");for(const[vt,It]of[[pt,Re-.21],[Dt,Re-.255]])if(vt){const Ut=vt.clone();Ut.name="Isotipo SENATI Servicio Médico",Ut.rotation.set(0,Math.PI,0),Ut.scale.set(.4,.4,.4),Ut.position.set(l(-25.85),1.72,c(It)),ge.add(Ut)}Rt("SENATI",.64,.21,-25.85,1.31,Re-.23),Rt("Servicio",.7,.23,-25.85,.86,Re-.23),Rt("Médico",.65,.23,-25.85,.6,Re-.23);const Wt=-29.55,Vt=-26.33,Xt=Vt-Wt,qt=(Wt+Vt)/2;J("Losa de unión terraza existente",Xt,.24,5.9,qt,wt-.12,34.95,w),J("Viga azul continua del pasadizo",Xt,.48,.33,qt,wt-.34,32.1,H),J("Muro blanco lateral del pasadizo",.22,2.45,7.55,Wt,Ze+1.225,36.15,ee,!0),J("Zócalo oscuro del pasadizo",.07,.16,7.55,Wt+.14,Ze+.08,36.15,se);for(const vt of[33.4,35.4,37])J("Luminaria interior Servicio Médico",.72,.045,.18,qt,1.85,vt,ee);for(const vt of[32.03,37.87]){for(const It of[.26,.57,1.02])oe([-29.65,wt+It,vt],[Te,wt+It,vt]);for(const It of[-28.9,-27.5,Te])oe([It,wt,vt],[It,wt+1.03,vt])}U("Pasadizo cubierto Servicio Médico R23",qt,36.1,Xt-.24,8.82,Ze,"tile");const en=E("Escalera Servicio Médico R23",l(qt),0,c(31.05));en.userData.photoReference="CAFETERIA-R13",en.rotation.y=Math.PI;const pn=c(1.3),Mi=l(2.75),qi=(Ze-it)/3;for(let vt=0;vt<3;vt++){const It=(vt+1)*qi,Ut=S(en,Mi,It,pn/3,0,it+It/2,pn/2-(vt+.5)*pn/3,w);Ut.name="Peldaño médico "+(vt+1);const Zt=S(en,Mi,.095,.024,0,it+It-.047,pn/2-vt*pn/3-.008,_);Zt.name="Contrahuella ocre médico"}f.push({stairs:!0,stepCount:3,x:l(qt),z:c(31.05),rot:Math.PI,w:Mi,run:pn,low:it,high:Ze});for(const vt of[-1,1]){const It=vt*(Mi/2+.1),Ut=new Ye(ts(.18,pn,it+.56,Ze+.56,it-.08,it-.08),H);Ut.name="Murete azul macizo Servicio Médico",Ut.position.x=It,Ut.castShadow=Ut.receiveShadow=!0,en.add(Ut);const Zt=l(qt)-It;d.push({x0:Zt-.09,x1:Zt+.09,z0:c(30.4),z1:c(31.7)})}U("Camino adoquinado Servicio Médico R23",qt,29.92,2.8,.96,it,"brick");const cs=new Ye(ts(l(2.6),c(1.9),it,Ze,it-.12,it-.12),w);cs.name="Rampa posterior del pasadizo R23",cs.position.set(l(qt),0,c(41.45)),ge.add(cs),f.push({ramp:!0,x:l(qt),z:c(41.45),rot:0,w:l(2.6),run:c(1.9),low:it,high:Ze});const Ri=-9.25;U("Acceso alternativo médico",Ri,29,1.75,2.8,it,"concrete"),te("Rampa de acceso · Edificio académico blanco R21",Ri,30.7,l(1.55),c(2.2),it,Ze,Math.PI,-1.28),U("Descanso entrada alternativa médica",Ri,32,1.68,.44,Ze,"tile"),U("Interior provisional Servicio Médico",yt,37.2,Be-Te-.35,10.15,Ze,"tile"),U("Umbral lateral Servicio Médico",Te,35.2,.9,1.46,Ze,"tile"),J("Tabique consultorio provisional",.16,2.65,3,-19.9,Ze+1.325,37.9,ee,!0),J("Tabique posterior recepción médica",Be-Te-.35,2.65,.2,yt,Ze+1.325,42,ee,!0),J("Mostrador médico",1.55,1.02,.55,-23.1,Ze+.51,37.75,H,!0),J("Cubierta mostrador",1.65,.08,.68,-23.1,Ze+1.06,37.75,ee),J("Camilla provisional",.75,.68,1.88,-17.7,Ze+.34,38.6,I,!0),J("Colchón camilla",.78,.15,1.9,-17.7,Ze+.755,38.6,ee),J("Escritorio consultorio",1.3,.76,.64,-15.6,Ze+.38,39.3,w,!0),J("Armario médico",.8,1.85,.42,-13.5,Ze+.925,41.65,ee,!0);for(const vt of[-24.7,-23.9,-23.1]){J("Asiento de sala de espera",.48,.11,.49,vt,Ze+.45,33.1,M,!0),J("Respaldo sala de espera",.48,.48,.08,vt,Ze+.72,32.87,M);for(const It of[-.17,.17])J("Pata asiento",.055,.4,.055,vt+It,Ze+.2,33.1,I);_e("Asiento médico "+vt,vt,Ze,33.1,{kind:"chair",title:"Sentarse · Servicio Médico",seatTop:Ze+.5,yaw:0,range:1.4,priority:1})}const Gn=new At;Gn.name="NPC atención Servicio Médico",Gn.userData.photoReference="CAFETERIA-R13",Gn.position.set(l(-23.1),Ze,c(38.35)),ge.add(Gn),S(Gn,.38,.55,.23,0,1.1,0,ee);const Sr=new Ye(new Jn(.15,12,8),ze("#b68e71",.9));Sr.position.y=1.51,Gn.add(Sr);for(const vt of[-1,1])S(Gn,.15,.74,.18,vt*.1,.4,0,M),S(Gn,.12,.47,.14,vt*.26,1.06,0,ee);_e("Información Servicio Médico",-23.1,Ze,37,{kind:"info",title:"Servicio Médico · orientación",body:"Recepción virtual. En una emergencia real, avisa al personal del campus o a los servicios de emergencia. El interior es una propuesta del videojuego.",range:1.6,priority:2}),_e("Edificio académico blanco R21",Ri,Ze,32.5,{kind:"info",title:"Edificio académico blanco R21",body:"Servicio Médico · acceso alternativo y recepción virtual.",range:1.25,priority:-2});for(const[vt,It]of[[-25.9,-10.5],[-32.15,-30]]){U("Jardín Servicio Médico R23",(vt+It)/2,31.2,It-vt,1.16,-1,"grass");for(const Ut of[vt,It])J("Bordillo jardín médico",.085,.15,1.2,Ut,-1.075,31.2,_);for(let Ut=vt+.15;Ut<It;Ut+=1.45)J("Poste blanco jardín médico",.037,.44,.037,Ut,-.78,30.62,ee);oe([vt+.12,-.66,30.62],[It-.12,-.66,30.62],.009,ee),oe([vt+.12,-.82,30.62],[It-.12,-.82,30.62],.009,ee)}const Ci=E("Árbol cónico Servicio Médico R23",l(-20.3),-1,c(31.22));Ci.userData.photoReference="CAFETERIA-R13",y(Ci,[0,0,0],[0,4.25,0],.095,v.trunk);const us=new xn(m,j,125),hs=new Qt;for(let vt=0;vt<125;vt++){const It=(vt+.5)/125,Ut=vt*2.399963,Zt=(.62*(1-It)+.09)*(.35+.65*(vt*19%31)/31);hs.position.set(Math.cos(Ut)*Zt,.35+It*3.85,Math.sin(Ut)*Zt);const hn=.24*(1-It)+.08;hs.scale.set(hn*1.4,hn*1.55,hn*1.25),hs.rotation.set(0,Ut,vt*.11),hs.updateMatrix(),us.setMatrixAt(vt,hs.matrix)}us.instanceMatrix.needsUpdate=!0,us.computeBoundingSphere(),us.castShadow=!0,Ci.add(us),d.push({x0:l(-20.3)-.12,x1:l(-20.3)+.12,z0:c(31.22)-.12,z1:c(31.22)+.12});const ai=-31.3,Pi=31.35;J("Base gabinete contra incendios médico",.88,.19,.67,ai,-.99,Pi,w,!0),J("Gabinete rojo Servicio Médico",.79,.96,.24,ai,-.13,Pi,O,!0);for(const vt of[ai-.33,ai+.33])J("Soporte gabinete rojo",.065,.54,.065,vt,-.625,Pi,O);oe([ai-.52,-.91,Pi],[ai-.52,.7,Pi],.04,O),oe([ai-.63,.65,Pi],[ai-.41,.65,Pi],.046,O),_e("Gabinete médico información",ai,-1.15,Pi-.55,{kind:"info",title:"Gabinete contra incendios",body:"Equipo de protección. No manipular sin capacitación ni autorización.",range:1.4});const ji=-30.4,fs=30;for(const vt of[ji-.34,ji+.34])J("Soporte panel orientación",.045,1.4,.045,vt,-.45,fs,I);J("Panel orientación médico",.74,1,.07,ji,-.24,fs,ee,!0),J("Cubierta blanca panel orientación",.9,.075,.23,ji,.3,fs,ee);const oo=A(ge,`SENATI
ORIENTACIÓN
↑ SERVICIO MÉDICO`,l(.7),.9,l(ji),-.24,c(fs-.05),"#174a98",Math.PI);oo.name="Panel institucional de orientación R23",_e("Panel mapa Servicio Médico",ji,-1.15,fs-.55,{kind:"info",title:"Orientación · Servicio Médico",body:"Estás junto al corredor inferior y la vía lateral. Servicio Médico: sube las tres gradas. Corredor académico: continúa a la derecha. Consulta el minimapa del campus.",range:1.55,priority:1})}N("Edificio académico beige R21",-6.8,18,39.7,49.8,z,5.3),U("Vereda longitudinal académica R21",4.9,36.15,26.6,1.3,-.96,"brick");for(const ge of[5.3])U("Senda de acceso a edificio R21",ge,33.65,1.72,3.7,-.96,"concrete");const X=E("Jardín árido junto a la pirámide R21");X.userData.photoReference="CAFETERIA-R13";const W=-27.55,ne=21,xe=2.65,we=1.25;D(X,"Jardinera árida de piedra",xe,.12,we,W,.06,ne,T,!0),D(X,"Tierra jardín árido",xe-.12,.025,we-.12,W,.127,ne,Q);for(const ge of[ne-we/2,ne+we/2])D(X,"Borde amarillo jardín árido",xe,.15,.1,W,.075,ge,_);for(const ge of[W-xe/2,W+xe/2])D(X,"Borde amarillo jardín árido",.1,.15,we,ge,.075,ne,_);const Ge=new Qt,rt=new xn(new ar(1,0),T,170);rt.name="Piedras ornamentales instanciadas";for(let ge=0;ge<170;ge++){const Ue=W-xe*.45+xe*.9*(ge*71%173)/173,ee=ne-we*.4+we*.8*(ge*43%179)/179;Ge.position.set(l(Ue),.16,c(ee)),Ge.scale.set(.035+ge%4*.013,.025+ge%3*.008,.04+ge%5*.009),Ge.rotation.set(ge*.42,ge*.87,0),Ge.updateMatrix(),rt.setMatrixAt(ge,Ge.matrix)}rt.instanceMatrix.needsUpdate=!0,rt.computeBoundingSphere(),X.add(rt),Pt(W-.8,ne+.12,1.22),Pt(W+.18,ne-.3,1.55),Pt(W+.94,ne+.16,1.03);for(const[ge,Ue]of[[W-.3,ne+.28],[W+.55,ne+.27]]){const ee=new At;ee.name="Agave jardín árido",ee.position.set(l(ge),.15,c(Ue)),ee.userData.photoReference="CAFETERIA-R13",X.add(ee);for(let M=0;M<9;M++){const I=M*2.399963,Y=[-.06,0,0,.06,0,0,.065,.22,.23,0,.6,.43,-.065,.22,.23],O=new Ht;O.setAttribute("position",new Ct(Y,3)),O.setIndex([0,1,2,0,2,4,4,2,3]),O.computeVertexNormals();const w=new Ye(O,new rn({color:"#3f6654",roughness:.93,side:Kt}));w.rotation.y=I,ee.add(w)}}const ft=new Ye(new ln(.18,.13,.27,12),b);ft.position.set(l(W-.18),.28,c(ne-.32)),X.add(ft);const st=new rn({color:"#dfddd0",roughness:.58,emissive:"#ffdeaa",emissiveIntensity:0});for(const ge of[-15,-3,9,21,31]){const Ue=ge===31?31.85:23.03,ee=ge===31?-1.15:-.96,M=E("Poste rojo con luminaria",l(ge),ee,c(Ue));M.userData.photoReference="CAFETERIA-R13";const I=ze("#874438",.89,.12),Y=new ml([new K(0,0,0),new K(0,4,0),new K(0,4.85,.16),new K(0,5.35,.85),new K(0,5.48,1.3)]),O=new Ye(new io(Y,22,.047,7,!1),I);O.castShadow=!0,M.add(O),S(M,.24,.14,.24,0,.07,0,B),S(M,.2,.105,.38,0,5.45,1.34,se),S(M,.16,.025,.29,0,5.39,1.34,st)}const zt=[];for(const ge of[-26,-12,2]){const ee=a.children.filter(Y=>/Árbol de tronco blanqueado|Palmera de tronco blanqueado/.test(Y.name)).find(Y=>Math.abs(Y.position.x-l(ge))<.1&&Math.abs(Y.position.z-c(34.2))<.1);if(!ee||ee.name.includes("Palmera"))continue;const M=new At;M.userData.photoReference="CAFETERIA-R13",M.position.y=4,ee.add(M),zt.push(M);const I=new xn(m,ae,42);for(let Y=0;Y<42;Y++){const O=Y*2.399963,w=1.45*Math.sqrt((Y+.5)/42);Ge.position.set(Math.cos(O)*w,.15+Math.sin(Y*2.1)*.33,Math.sin(O)*w),Ge.scale.set(.44,.22,.38),Ge.rotation.set(Y*.1,O,0),Ge.updateMatrix(),I.setMatrixAt(Y,Ge.matrix)}I.instanceMatrix.needsUpdate=!0,I.computeBoundingSphere(),I.castShadow=!0,M.add(I)}for(const[ge,Ue]of[[7.4,34.2]]){const ee=E("Árbol cónico académico R21",l(ge),-1,c(Ue));ee.userData.photoReference="CAFETERIA-R13",y(ee,[0,0,0],[0,3.9,0],.1,v.trunk);for(let M=0;M<6;M++){const I=new Ye(new is(.67-M*.078,1.1,9),ae);I.position.y=1.1+M*.54,I.castShadow=!0,ee.add(I)}}const he=E("Relieve distante vía lateral R21",l(195),-1.3,0);he.userData.visualOnly=!0;const tt=[],ct=[];for(let ge=0;ge<=72;ge++){const Ue=-100+ge*200/72,ee=11+4.8*Math.sin(ge*.16)+2.4*Math.cos(ge*.35)+1.1*Math.sin(ge*.81);if(tt.push(0,0,c(Ue),l(6+2*Math.sin(ge*.3)),Math.max(4,ee),c(Ue)),ge<72){const M=ge*2;ct.push(M,M+1,M+2,M+1,M+3,M+2)}}const et=new Ht;et.setAttribute("position",new Ct(tt,3)),et.setIndex(ct),et.computeVertexNormals(),he.add(new Ye(et,new rn({color:"#96979a",roughness:1,side:Kt})));const lt=E("NPC vía académica R21",l(-4.5),-.96,c(36.15));lt.userData.photoReference="CAFETERIA-R13",S(lt,.38,.52,.24,0,1.1,0,H);const je=new Ye(new Jn(.16,12,8),ze("#b98b6e",.9));je.position.y=1.51,lt.add(je);const xt=[];for(const ge of[-1,1]){const Ue=new At;Ue.userData.photoReference="CAFETERIA-R13",Ue.position.set(ge*.105,.85,0),lt.add(Ue),S(Ue,.17,.7,.19,0,-.35,0,P),S(Ue,.18,.11,.25,0,-.75,.03,se),xt.push(Ue)}let $e=null,ye=-1/0;ot.userData.animate=ge=>{var ee,M,I;const Ue=ge*.001;if(!$e&&ge-ye>1e3){let Y=a;for(;Y.parent;)Y=Y.parent;$e=Y.getObjectByName("Cielo atmosférico · solo visual"),ye=ge}st.emissiveIntensity=(((I=(M=(ee=$e==null?void 0:$e.material)==null?void 0:ee.uniforms)==null?void 0:M.night)==null?void 0:I.value)||0)*1.8,lt.position.x=l(-4.5+2.3*Math.sin(Ue*.38)),lt.rotation.y=Math.cos(Ue*.38)>0?Math.PI/2:-Math.PI/2,xt[0].rotation.x=.29*Math.sin(Ue*6),xt[1].rotation.x=-xt[0].rotation.x;for(let Y=0;Y<zt.length;Y++)zt[Y].rotation.z=.013*Math.sin(Ue*1.1+Y)}}{const b=a.userData.tickCafeR16;a.userData.tickCafeR16=(z,H)=>{var P,B;b==null||b(z,H),(B=(P=ce.userData).animate)==null||B.call(P,z)}}{const b=a.userData.tickCafeR16;a.userData.tickCafeR16=(z,H)=>{var P,B;b==null||b(z,H),(B=(P=ot.userData).animate)==null||B.call(P,z)}}I2({root:a,X:l,Z:c,group:E,box:S,beam:y,surface:U,mat:ze,board:A,collisions:d,leafGeo:m,boxGeo:x,M:v});const gt={left:l(-102),right:l(65),back:c(-44),front:c(59.5)},St=[{n:1,x:l(Ie),z:c(29),time:"00:00"},{n:2,x:l(Ie),z:c(21),time:"00:24"},{n:3,x:l(-39),z:c(8),time:"00:51"},{n:4,x:l(-39),z:c(-8),time:"01:12"},{n:5,x:l(0),z:c(-25),time:"02:03"},{n:6,x:l(42),z:c(-21),time:"03:18"},{n:7,x:l(33),z:c(29),time:"04:54"}];function k(b,z,H){const P=z-b.x,B=H-b.z;return{x:Math.cos(b.rot)*P-Math.sin(b.rot)*B,z:Math.sin(b.rot)*P+Math.cos(b.rot)*B}}function C(b,z){for(const P of f.filter(B=>B.ramp||B.stairs)){const B=k(P,b,z);if(Math.abs(B.x)<=P.w/2+.025&&Math.abs(B.z)<=P.run/2+.025){const se=L2((P.run/2-B.z)/P.run,0,1);return P.low+(P.high-P.low)*(P.stepCount?Math.max(0,Math.min(P.stepCount,Math.ceil(se*P.stepCount-1e-8)))/P.stepCount:se)}}let H=-1.15;for(const P of f)P.ramp||P.stairs||b>=P.x0&&b<=P.x1&&z>=P.z0&&z<=P.z1&&(H=Math.max(H,P.y));return H}function de(b,z,H=.18){const{x:P,z:B}=z;if(P<gt.left+H||P>gt.right-H||B<gt.back+H||B>gt.front-H)return!1;const se=P>=l(-56)+H&&P<=l(65)-H&&B>=c(-44)+H&&B<=c(43)-H,Q=P<=l(-49)+H&&P>=l(-102)+H&&B>=c(9)+H&&B<=c(59.5)-H;return!se&&!Q||d.some(ae=>P>ae.x0-H&&P<ae.x1+H&&B>ae.z0-H&&B<ae.z1+H)?!1:Math.abs(C(P,B)-C(b.x,b.z))<=.3}const G=new Map;a.updateWorldMatrix(!0,!0);const me=a.matrixWorld.clone().invert();a.traverse(b=>{var H;if(!b.isMesh||!b.geometry.parameters||b.material.map||Array.isArray(b.material)||((H=b.parent)==null?void 0:H.userData.photoReference)==="CAFETERIA-R13")return;const z=JSON.stringify(b.geometry.parameters)+"/"+b.geometry.type+"/"+b.material.uuid;G.has(z)||G.set(z,[]),G.get(z).push(b)});for(const b of G.values()){if(b.length<3)continue;const z=b[0],H=new xn(z.geometry,z.material,b.length);H.name="Mobiliario exterior repetido",H.castShadow=b.some(P=>P.castShadow),H.receiveShadow=!0,b.forEach((P,B)=>{H.setMatrixAt(B,me.clone().multiply(P.matrixWorld)),P.removeFromParent()}),H.instanceMatrix.needsUpdate=!0,a.add(H)}return{root:a,bounds:gt,route:St,collisions:d,heightAt:C,canWalk:de,inventory:p,rearAtrium:Fe}}const Xi=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1,reflections:!1,particles:0,post:!1,ao:!1,bloom:!1,msaa:0}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:2048,enabled:!0,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:23e5,bump:!0,reflections:!0,particles:100,post:!1,ao:!1,bloom:!1,msaa:2}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:3072,enabled:!0,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:36e5,bump:!0,reflections:!0,particles:180,post:!0,ao:!0,bloom:!1,msaa:2}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0,reflections:!0,particles:320,post:!0,ao:!0,bloom:!0,msaa:4})});function du(i,e="alto"){return Object.hasOwn(Xi,i)?i:Object.hasOwn(Xi,e)?e:"alto"}function z2(i,e,t,n,s=1){return Math.max(.55,Math.min(e,i.dpr,Math.sqrt(i.pixels/Math.max(1,t*n)))*Math.max(.65,Math.min(1,s)))}function N2(i,e){return e<48?Math.max(.65,i-.1):e<54?Math.max(.65,i-.05):e>=59?Math.min(1,i+.025):i}const Ja=Object.freeze({day:{sky:13889023,ground:11314074,hemi:1.48,sun:2.28,fill:.36,sunColor:16774630,environment:1.18},sunset:{sky:15841680,ground:9269353,hemi:1.15,sun:1.68,fill:.4,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1582915,ground:5464445,hemi:.75,sun:.24,fill:.42,sunColor:10863862,environment:.32}}),F2=Object.freeze(["shadows","reflections","particles","post","ao","bloom"]);function pu(i={}){const e={};for(const t of F2)typeof(i==null?void 0:i[t])=="boolean"&&(e[t]=i[t]);return typeof(i==null?void 0:i.resolution)=="number"&&Number.isFinite(i.resolution)&&(e.resolution=Math.max(.65,Math.min(1,i.resolution))),typeof(i==null?void 0:i.cycle)=="number"&&Number.isFinite(i.cycle)&&(e.cycle=Math.max(60,Math.min(1800,i.cycle))),e}function so(i,e={}){const t=Xi[du(i)],n=pu(e);return{shadows:n.shadows??t.enabled,reflections:n.reflections??t.reflections,particles:n.particles===!1?0:n.particles===!0?Math.max(100,t.particles):t.particles,post:n.post??t.post,ao:n.ao??t.ao,bloom:n.bloom??t.bloom,resolution:n.resolution??1,cycle:n.cycle??360}}function O2(i={}){return{exposure:Math.max(.65,Math.min(1.65,Number.isFinite(i.exposure)?i.exposure:1)),fov:Math.max(32,Math.min(85,Number.isFinite(i.fov)?i.fov:55)),hideParticles:i.hideParticles===!0}}const Ph=360;function B2(i,e=Ph){e=Math.max(60,Number(e)||Ph);const t=(i%e+e)%e/e*4,n=Math.floor(t),s=t-n,r=["day","sunset","night","sunset"];return{from:r[n],to:r[(n+1)%4],mix:s*s*(3-2*s)}}const Dh={rain:["#60788d","#adbfce","#c0cbd3"],day:["#4b9cec","#d3edff","#f4f9ff"],sunset:["#7967ab","#f3bb83","#ffe0b3"],night:["#111c43","#263f66","#667c9b"]};function Ac(i){return{...Ja[i]||Ja.day,hemiColor:i==="night"?11192056:11917055,palette:Dh[i]||Dh.day,night:i==="night"?1:0,cloudAmount:i==="rain"?.96:i==="night"?.27:.69}}function ed(i,e,t){const n=(o,a)=>o+(a-o)*t,s=(o,a)=>new Et(o).lerp(new Et(a),t),r={};for(const o of["hemi","sun","fill","environment","night","cloudAmount"])r[o]=n(i[o],e[o]);for(const o of["sky","ground","hemiColor","sunColor"])r[o]=s(i[o],e[o]);return r.palette=i.palette.map((o,a)=>s(o,e.palette[a])),r}function $a(i,e,t){var h,u;const{scene:n,hemi:s,sun:r,fill:o}=i;e.currentClimate=t,(h=n.background)!=null&&h.isColor?n.background.set(t.sky):n.background=new Et(t.sky),(u=n.fog)==null||u.color.copy(n.background);const a=e.preview?0:e.interiorBlend||0;if(s&&(s.intensity=t.hemi+(Math.max(.95,t.hemi)-t.hemi)*a,s.groundColor.set(t.ground),s.color.set(t.hemiColor)),r&&(r.color.set(t.sunColor),r.intensity=t.sun),o&&(o.intensity=t.fill+.16*a),n.environmentIntensity=e.environmentBase*t.environment,e.sky){e.sky.visible=!e.preview;const l=e.sky.material.uniforms;for(const[c,d]of["zenith","horizon","cloud"].entries())l[d].value.set(t.palette[c]);l.night.value=t.night,l.cloudAmount.value=t.cloudAmount}}function k2(i,e,t){var o;const{from:n,to:s,mix:r}=B2(t,(o=e.features)==null?void 0:o.cycle);$a(i,e,ed(Ac(n),Ac(s),r))}function V2(i=320){const e=new Ht,t=new Float32Array(i*6),n=[];let s=71;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296);for(let h=0;h<i;h++)n.push([(r()-.5)*24,r()*12,(r()-.5)*24,7+r()*4]);e.setAttribute("position",new Rn(t,3).setUsage(pf)),e.setDrawRange(0,i*2);const o=new Is({color:12049407,transparent:!0,opacity:.28,depthWrite:!1}),a=new dr(e,o);return a.name="Lluvia visual de sesión",a.frustumCulled=!1,a.visible=!1,a.userData.visualOnly=!0,{mesh:a,update(h,u,l=i){a.position.set(u.x,u.y-3,u.z);const c=Math.min(i,l);e.setDrawRange(0,c*2);for(let d=0;d<c;d++){const f=n[d];f[1]-=f[3]*Math.min(.05,Math.max(0,h)),f[1]<0&&(f[1]+=12);const p=d*6;t.set([f[0],f[1],f[2],f[0]+.055,f[1]+.36,f[2]+.035],p)}e.attributes.position.needsUpdate=!0},dispose(){a.removeFromParent(),e.dispose(),o.dispose()}}}function G2(i=64){const e=new Ht,t=new Float32Array(i*3);for(let r=0;r<i;r++){const o=r*2.399963,a=4+r%17*.78;t.set([Math.cos(o)*a,r%11*.6,Math.sin(o)*a],r*3)}e.setAttribute("position",new Rn(t,3));const n=new eu({color:16769968,size:.045,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0}),s=new Cf(e,n);return s.name="Partículas ambientales · solo visual",s.userData.visualOnly=!0,s.frustumCulled=!1,s.visible=!1,{mesh:s,update(r,o,a){s.position.set(o.x,o.y-3+Math.sin(r*4e-4)*.4,o.z),s.rotation.y=r*35e-6,e.setDrawRange(0,Math.min(i,a))}}}function H2(){const i=new dn({uniforms:{zenith:{value:new Et("#4b9cec")},horizon:{value:new Et("#d3edff")},cloud:{value:new Et("#f4f9ff")},time:{value:0},night:{value:0},cloudAmount:{value:.7}},vertexShader:`varying vec3 vDirection;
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
   }`,side:wn,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),e=new Ye(new oi(1,1,1),i);return e.name="Cielo atmosférico · solo visual",e.scale.setScalar(450),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.visualRevision="R6.1-CAMPUS",e}function W2(i,e){const t=Math.max(6,Math.min(180,Number(e)||56));return i?{left:-t,right:t,top:t,bottom:-t,near:.2,far:35}:{left:-t,right:t,top:t*.83,bottom:-t*.83,near:1,far:t*3.6}}class X2 extends bf{constructor(){super();const e=new oi;e.deleteAttribute("uv");const t=new rn({side:wn}),n=new rn,s=new vl(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Ye(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new xn(e,n,6),a=new Qt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const h=new Ye(e,er(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const u=new Ye(e,er(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const l=new Ye(e,er(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);const c=new Ye(e,er(43));c.position.set(-.462,8.89,14.52),c.scale.set(4.38,5.441,.088),this.add(c);const d=new Ye(e,er(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const f=new Ye(e,er(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function er(i){return new kf({color:0,emissive:16777215,emissiveIntensity:i})}const ea=new K(Math.cos(48*Math.PI/180)*Math.sin(46*Math.PI/180),Math.sin(48*Math.PI/180),Math.cos(48*Math.PI/180)*Math.cos(46*Math.PI/180)).normalize();let Oi=null;function q2(){if(Oi)return Oi;const i=512,e=256,t=new Float32Array(i*e*4);for(let n=0;n<e;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,o=(n+.5)/e,a=Math.PI*o,h=(r-.5)*2*Math.PI,u=Math.cos(a),l=Math.sin(a)*Math.cos(h),c=Math.sin(a)*Math.sin(h),d=Math.exp(-Math.abs(u)*5),f=Math.max(0,l*ea.x+u*ea.y+c*ea.z),p=24*Math.pow(f,1800)+1.7*Math.pow(f,48),v=(n*i+s)*4,x=u>0;t.set([(x?.32+.42*d:.19)+p,(x?.57+.26*d:.17)+p*.89,(x?.98+.04*d:.14)+p*.73,1],v)}return Oi=new vr(t,i,e,kn,ii),Oi.mapping=Hr,Oi.colorSpace=os,Oi.minFilter=Oi.magFilter=Qn,Oi.needsUpdate=!0,Oi}function j2(i,e=!1){const t=new Za(i);let n;try{return e?(n=new X2,t.fromScene(n,.05)):t.fromEquirectangular(q2())}finally{n==null||n.dispose(),t.dispose()}}function td(i,e,t,n=!1){var s;if(!e.sky){const r=H2();i.add(r),e.sky=r}e.sky.visible=!n,n||(i.fog||(i.fog=new hl(13623541,.0028)),i.fog.isFogExp2&&(i.fog.density=t==="rain"?.005:t==="night"?.0032:.0016),i.fog.color.copy((s=i.background)!=null&&s.isColor?i.background:new Et(13889023)))}function Y2(i,e,t){if(!i)return;e?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(ea).multiplyScalar(Math.max(65,t*1.65)),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,W2(e,t)),n.updateProjectionMatrix(),i.shadow.bias=-3e-4,i.shadow.normalBias=.028,i.shadow.radius=2.5,i.shadow.needsUpdate=!0}const ws={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Us{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Z2=new _l(-1,1,1,-1,0,1);class J2 extends Ht{constructor(){super(),this.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ct([0,2,0,0,2,0],2))}}const $2=new J2;class Sl{constructor(e){this._mesh=new Ye($2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Z2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class K2 extends Us{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof dn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=pi.clone(e.uniforms),this.material=new dn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Sl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ih extends Us{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Q2 extends Us{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ex{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new qe);this._width=n.width,this._height=n.height,t=new Nn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ei}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new K2(ws),this.copyPass.material.blending=En,this.clock=new Xf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ih!==void 0&&(o instanceof Ih?n=!0:o instanceof Q2&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new qe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class tx extends Us{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Et}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const Wo={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new qe},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new jt},cameraProjectionMatrixInverse:{value:new jt},cameraWorldMatrix:{value:new jt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new K(-1,-1,-1)},sceneBoxMax:{value:new K(1,1,1)}},vertexShader:`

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
		}`},Xo={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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
		}`};function nx(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=ix(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=t[o],h=2*Math.PI*a/n,u=new K(Math.cos(h),Math.sin(h),0).normalize();s[o*4]=(u.x*.5+.5)*255,s[o*4+1]=(u.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new vr(s,e,e);return r.wrapS=Fn,r.wrapT=Fn,r.needsUpdate=!0,r}function ix(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}const qo={defines:{SAMPLES:16,SAMPLE_VECTORS:nd(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new qe},cameraProjectionMatrixInverse:{value:new jt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function nd(i,e,t){const n=sx(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function sx(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new K(Math.cos(r),Math.sin(r),o))}return n}class rx{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,h=Math.floor(e+a),u=Math.floor(t+a),l=(3-Math.sqrt(3))/6,c=(h+u)*l,d=h-c,f=u-c,p=e-d,v=t-f;let x,m;p>v?(x=1,m=0):(x=0,m=1);const S=p-x+l,E=v-m+l,y=p-1+2*l,F=v-1+2*l,L=h&255,q=u&255,U=this.perm[L+this.perm[q]]%12,A=this.perm[L+x+this.perm[q+m]]%12,R=this.perm[L+1+this.perm[q+1]]%12;let Z=.5-p*p-v*v;Z<0?n=0:(Z*=Z,n=Z*Z*this._dot(this.grad3[U],p,v));let te=.5-S*S-E*E;te<0?s=0:(te*=te,s=te*te*this._dot(this.grad3[A],S,E));let re=.5-y*y-F*F;return re<0?r=0:(re*=re,r=re*re*this._dot(this.grad3[R],y,F)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a;const u=(e+t+n)*.3333333333333333,l=Math.floor(e+u),c=Math.floor(t+u),d=Math.floor(n+u),f=1/6,p=(l+c+d)*f,v=l-p,x=c-p,m=d-p,S=e-v,E=t-x,y=n-m;let F,L,q,U,A,R;S>=E?E>=y?(F=1,L=0,q=0,U=1,A=1,R=0):S>=y?(F=1,L=0,q=0,U=1,A=0,R=1):(F=0,L=0,q=1,U=1,A=0,R=1):E<y?(F=0,L=0,q=1,U=0,A=1,R=1):S<y?(F=0,L=1,q=0,U=0,A=1,R=1):(F=0,L=1,q=0,U=1,A=1,R=0);const Z=S-F+f,te=E-L+f,re=y-q+f,fe=S-U+2*f,le=E-A+2*f,Me=y-R+2*f,ke=S-1+3*f,pe=E-1+3*f,Ae=y-1+3*f,Ne=l&255,Je=c&255,Ie=d&255,We=this.perm[Ne+this.perm[Je+this.perm[Ie]]]%12,ot=this.perm[Ne+F+this.perm[Je+L+this.perm[Ie+q]]]%12,De=this.perm[Ne+U+this.perm[Je+A+this.perm[Ie+R]]]%12,ce=this.perm[Ne+1+this.perm[Je+1+this.perm[Ie+1]]]%12;let ue=.6-S*S-E*E-y*y;ue<0?s=0:(ue*=ue,s=ue*ue*this._dot3(this.grad3[We],S,E,y));let Le=.6-Z*Z-te*te-re*re;Le<0?r=0:(Le*=Le,r=Le*Le*this._dot3(this.grad3[ot],Z,te,re));let Se=.6-fe*fe-le*le-Me*Me;Se<0?o=0:(Se*=Se,o=Se*Se*this._dot3(this.grad3[De],fe,le,Me));let Ce=.6-ke*ke-pe*pe-Ae*Ae;return Ce<0?a=0:(Ce*=Ce,a=Ce*Ce*this._dot3(this.grad3[ce],ke,pe,Ae)),32*(s+r+o+a)}noise4d(e,t,n,s){const r=this.grad4,o=this.simplex,a=this.perm,h=(Math.sqrt(5)-1)/4,u=(5-Math.sqrt(5))/20;let l,c,d,f,p;const v=(e+t+n+s)*h,x=Math.floor(e+v),m=Math.floor(t+v),S=Math.floor(n+v),E=Math.floor(s+v),y=(x+m+S+E)*u,F=x-y,L=m-y,q=S-y,U=E-y,A=e-F,R=t-L,Z=n-q,te=s-U,re=A>R?32:0,fe=A>Z?16:0,le=R>Z?8:0,Me=A>te?4:0,ke=R>te?2:0,pe=Z>te?1:0,Ae=re+fe+le+Me+ke+pe,Ne=o[Ae][0]>=3?1:0,Je=o[Ae][1]>=3?1:0,Ie=o[Ae][2]>=3?1:0,We=o[Ae][3]>=3?1:0,ot=o[Ae][0]>=2?1:0,De=o[Ae][1]>=2?1:0,ce=o[Ae][2]>=2?1:0,ue=o[Ae][3]>=2?1:0,Le=o[Ae][0]>=1?1:0,Se=o[Ae][1]>=1?1:0,Ce=o[Ae][2]>=1?1:0,at=o[Ae][3]>=1?1:0,Tt=A-Ne+u,$=R-Je+u,Fe=Z-Ie+u,Ee=te-We+u,be=A-ot+2*u,Pe=R-De+2*u,Oe=Z-ce+2*u,He=te-ue+2*u,Qe=A-Le+3*u,gt=R-Se+3*u,St=Z-Ce+3*u,k=te-at+3*u,C=A-1+4*u,de=R-1+4*u,G=Z-1+4*u,me=te-1+4*u,ie=x&255,Ve=m&255,b=S&255,z=E&255,H=a[ie+a[Ve+a[b+a[z]]]]%32,P=a[ie+Ne+a[Ve+Je+a[b+Ie+a[z+We]]]]%32,B=a[ie+ot+a[Ve+De+a[b+ce+a[z+ue]]]]%32,se=a[ie+Le+a[Ve+Se+a[b+Ce+a[z+at]]]]%32,Q=a[ie+1+a[Ve+1+a[b+1+a[z+1]]]]%32;let ae=.6-A*A-R*R-Z*Z-te*te;ae<0?l=0:(ae*=ae,l=ae*ae*this._dot4(r[H],A,R,Z,te));let g=.6-Tt*Tt-$*$-Fe*Fe-Ee*Ee;g<0?c=0:(g*=g,c=g*g*this._dot4(r[P],Tt,$,Fe,Ee));let _=.6-be*be-Pe*Pe-Oe*Oe-He*He;_<0?d=0:(_*=_,d=_*_*this._dot4(r[B],be,Pe,Oe,He));let T=.6-Qe*Qe-gt*gt-St*St-k*k;T<0?f=0:(T*=T,f=T*T*this._dot4(r[se],Qe,gt,St,k));let D=.6-C*C-de*de-G*G-me*me;return D<0?p=0:(D*=D,p=D*D*this._dot4(r[Q],C,de,G,me)),27*(l+c+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class hi extends Us{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=nx(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Nn(this.width,this.height,{type:ei}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new dn({defines:Object.assign({},Wo.defines),uniforms:pi.clone(Wo.uniforms),vertexShader:Wo.vertexShader,fragmentShader:Wo.fragmentShader,blending:En,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Bf,this.normalMaterial.blending=En,this.pdMaterial=new dn({defines:Object.assign({},qo.defines),uniforms:pi.clone(qo.uniforms),vertexShader:qo.vertexShader,fragmentShader:qo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new dn({defines:Object.assign({},Xo.defines),uniforms:pi.clone(Xo.uniforms),vertexShader:Xo.vertexShader,fragmentShader:Xo.fragmentShader,blending:En}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new dn({uniforms:pi.clone(ws.uniforms),vertexShader:ws.vertexShader,fragmentShader:ws.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ra,blendDst:tr,blendEquation:ni,blendSrcAlpha:sa,blendDstAlpha:tr,blendEquationAlpha:ni}),this.blendMaterial=new dn({uniforms:pi.clone(lc.uniforms),vertexShader:lc.vertexShader,fragmentShader:lc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Dc,blendSrc:ra,blendDst:tr,blendEquation:ni,blendSrcAlpha:sa,blendDstAlpha:tr,blendEquationAlpha:ni}),this._fsQuad=new Sl(null),this._originalClearColor=new Et,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new dl,this.depthTexture.format=Ds,this.depthTexture.type=Ps,this.normalRenderTarget=new Nn(this.width,this.height,{minFilter:Ln,magFilter:Ln,type:ei,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=nd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case hi.OUTPUT.Off:break;case hi.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=En,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case hi.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=En,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case hi.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=En,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case hi.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case hi.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=En,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case hi.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=En,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new rx,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){const h=o,u=a;s[(o*e+a)*4]=(t.noise(h,u)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(h+e,u)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(h,u+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(h+e,u+e)*.5+.5)*255}const r=new vr(s,e,e,kn,si);return r.wrapS=Fn,r.wrapT=Fn,r.needsUpdate=!0,r}}hi.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const ox={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class gr extends Us{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new qe(e.x,e.y):new qe(256,256),this.clearColor=new Et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Nn(r,o,{type:ei}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const c=new Nn(r,o,{type:ei});c.texture.name="UnrealBloomPass.h"+l,c.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(c);const d=new Nn(r,o,{type:ei});d.texture.name="UnrealBloomPass.v"+l,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=ox;this.highPassUniforms=pi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new dn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const h=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(h[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new qe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pi.clone(ws.uniforms),this.blendMaterial=new dn({uniforms:this.copyUniforms,vertexShader:ws.vertexShader,fragmentShader:ws.fragmentShader,blending:ta,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Et,this._oldClearAlpha=1,this._basic=new bn,this._fsQuad=new Sl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new qe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this._fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[h].uniforms.direction.value=gr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=gr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[h];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new dn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new qe(.5,.5)},direction:{value:new qe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new dn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}gr.BlurDirectionX=new qe(1,0);gr.BlurDirectionY=new qe(0,1);const jo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class ax extends Us{constructor(){super(),this.uniforms=pi.clone(jo.uniforms),this.material=new Of({name:jo.name,uniforms:this.uniforms,vertexShader:jo.vertexShader,fragmentShader:jo.fragmentShader}),this._fsQuad=new Sl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Yt.getTransfer(this._outputColorSpace)===tn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ic?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Lc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Uc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===tl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===zc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class lx{constructor(e,t,n){const s=e.getSize(new qe),r=new Nn(Math.max(1,s.x),Math.max(1,s.y),{type:ei,depthBuffer:!0,samples:Math.min(4,e.capabilities.maxSamples||0)});this.composer=new ex(e,r),this.renderPass=new tx(t,n),this.ao=new hi(t,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=hi.OUTPUT.Default,this.ao.blendIntensity=.4,this.ao.updateGtaoMaterial({radius:.46,distanceExponent:1.35,thickness:.23,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new gr(s,.1,.28,1.15),this.output=new ax;for(const o of[this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(o);this.size=new qe,this.ratio=0}render(e,t,n,{ao:s=!0,bloom:r=!0,msaa:o=2,aoScale:a=.5}={}){const h=e.getSize(new qe),u=e.getPixelRatio(),l=Math.min(o,e.capabilities.maxSamples||0);this.composer.renderTarget1.samples!==l&&(this.composer.renderTarget1.samples=l,this.composer.renderTarget2.samples=l,this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.ratio=0),(!h.equals(this.size)||this.ratio!==u||this.aoScale!==a)&&(this.aoScale=a,this.size.copy(h),this.ratio=u,this.composer.setPixelRatio(u),this.composer.setSize(h.x,h.y),this.ao.setSize(Math.max(1,Math.floor(h.x*u*a)),Math.max(1,Math.floor(h.y*u*a)))),this.renderPass.scene=t,this.renderPass.camera=n,this.ao.scene=t,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const c=[],d=this.ao.render;this.ao.render=function(...f){t.traverseVisible(p=>{var v,x;p.isMesh&&(p.name==="Cielo atmosférico · solo visual"||(Array.isArray(p.material)?p.material.some(m=>m.transparent||m.alphaTest>0):(v=p.material)!=null&&v.transparent||((x=p.material)==null?void 0:x.alphaTest)>0)||p.userData.visualOnly)&&(c.push(p),p.visible=!1)});try{return d.apply(this,f)}finally{for(const p of c)p.visible=!0;c.length=0}};try{this.composer.render()}finally{this.ao.render=d}}dispose(){var e;for(const t of[this.renderPass,this.ao,this.bloom,this.output])(e=t.dispose)==null||e.call(t);this.composer.dispose()}}const cc=new Map;function Yo(i,e){let t=Math.imul(i+61,374761393)+Math.imul(e+97,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function Zn(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=i-n,o=e-s;r=r*r*(3-2*r),o=o*o*(3-2*o);const a=d=>(d%t+t)%t,h=Yo(a(n),a(s)),u=Yo(a(n+1),a(s)),l=Yo(a(n),a(s+1)),c=Yo(a(n+1),a(s+1));return(h+(u-h)*r)*(1-o)+(l+(c-l)*r)*o}function cx(i,e,t){if(i==="tile"){const n=Math.min(e%.25,.25-e%.25,t%.25,.25-t%.25);return Math.min(1,n/.009)*.8+Zn(e*16,t*16,16)*.025}return i==="asphalt"?.5+.16*(Zn(e*128,t*128,128)-.5)+.12*(Zn(e*64,t*64,64)-.5):i==="bark"?.5+.15*Math.sin(e*2*Math.PI*18+Zn(e*8,t*8,8)*2)+.12*Zn(e*64,t*8,8):i==="wood"?.5+.12*Math.sin(t*2*Math.PI*18+Zn(e*8,t*8,8)*1.7)+.04*Zn(e*32,t*32,32):i==="metal"?.5+.045*Zn(e*64,t*64,64)+.026*Math.sin(t*2*Math.PI*64):i==="plastic"?.5+.025*Zn(e*32,t*32,32):i==="fabric"?.5+.08*Math.sin(e*2*Math.PI*48)*Math.sin(t*2*Math.PI*48)+.05*Zn(e*16,t*16,16):.5+.2*(Zn(e*8,t*8,8)-.5)+.13*(Zn(e*32,t*32,32)-.5)+.06*(Zn(e*128,t*128,128)-.5)}function uc(i,e,t){const n=new vr(i,e,e);return n.wrapS=n.wrapT=Fn,n.repeat.set(t,t),n.magFilter=Qn,n.minFilter=Vi,n.generateMipmaps=!0,n.needsUpdate=!0,n}function id(i){if(cc.has(i))return cc.get(i);const e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(e*e*4),r=new Uint8Array(e*e*4);for(let u=0;u<e;u++)for(let l=0;l<e;l++)t[u*e+l]=cx(i,l/e,u/e);const o=(u,l)=>t[(l+e)%e*e+(u+e)%e];for(let u=0;u<e;u++)for(let l=0;l<e;l++){const c=(u*e+l)*4,d=(o(l+1,u)-o(l-1,u))*2,f=(o(l,u+1)-o(l,u-1))*2,p=Math.hypot(d,f,1);n.set([Math.round(127.5*(1-d/p)),Math.round(127.5*(1-f/p)),Math.round(127.5*(1+1/p)),255],c);const v=Math.round(hr.clamp((i==="tile"?.62:i==="wood"?.66:i==="metal"?.4:i==="plastic"?.52:i==="fabric"?.9:i==="asphalt"?.78:.85)+(o(l,u)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([v,v,v,255],c);const x=Math.round(255*(.76+.24*hr.clamp(o(l,u),0,1)));r.set([x,x,x,255],c)}const a=i==="tile"?5:i==="fabric"?1:3,h={normal:uc(n,e,a),rough:uc(s,e,a),ao:uc(r,e,a)};return cc.set(i,h),h}function ux(i){var t,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(t=i.userData)!=null&&t.senatiAuthored)return null;if(["fabric","wood","metal","plastic","concrete","tile","asphalt","bark"].includes((n=i.userData)==null?void 0:n.senatiSurface))return i.userData.senatiSurface;if(i.metalness>=.45&&!i.map)return"metal";if(!i.map&&/madera|wood/i.test(i.name))return"wood";if(!i.map&&/pl[aá]stico|plastic/i.test(i.name))return"plastic";const e=i.map;return e?((s=e.image)==null?void 0:s.width)===128&&e.image.height===128&&e.repeat.x===3&&e.repeat.y===3&&i.roughness>=.85?"concrete":((r=e.image)==null?void 0:r.width)===256&&e.image.height===256&&e.repeat.x===5&&e.repeat.y===5?"tile":null:null}function hx(i,e,t,n){const s=t?id(e):null,r=s&&!n.normalMap?s.normal:n.normalMap,o=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===o||(i.normalMap=r,i.roughnessMap=o,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(e==="concrete"?.28:e==="tile"?.18:e==="metal"?.08:e==="plastic"?.07:e==="wood"?.16:.2),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const lr=new Map,hc=new Map;function fx(i,e=3,t=3){const n=i+":"+e+":"+t;if(hc.has(n))return hc.get(n);const s=id(i),r=a=>{const h=a.clone();return h.repeat.set(e,t),h.needsUpdate=!0,h},o={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return hc.set(n,o),o}function dx(i,e,t=3,n=3){const s=fx(e,t,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.75,i.normalScale.setScalar(e==="asphalt"?.45:e==="concrete"?.23:e==="bark"?.3:.18),i.roughness=1,i.metalness=0,i.userData.senatiSurface=e,i.userData.senatiAuthored=!0,i}function px(i="#0047BA"){return new Kn({color:i,metalness:.35,roughness:.32,clearcoat:.4,clearcoatRoughness:.22})}function mx(){if(lr.has("office"))return lr.get("office");const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#111820",e.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)e.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",e.fillRect(s*32+4,n*42+4,24,13),e.fillStyle="#202831",e.fillRect(s*32+6,n*42+21,20,17);const t=new Tn(i);return t.colorSpace=nn,t.wrapS=t.wrapT=Fn,lr.set("office",t),t}function gx({color:i="#1e2d38",opacity:e=1,office:t=!0}={}){return new Kn({color:i,roughness:.2,metalness:.05,ior:1.46,reflectivity:.55,clearcoat:.48,clearcoatRoughness:.16,envMapIntensity:1.05,transparent:e<1,opacity:e,depthWrite:e===1,side:e<1?Kt:Ai,emissive:t?13030627:0,emissiveMap:t?mx():null,emissiveIntensity:t?.12:0})}function xx(i){const e="paint:"+i;return lr.has(e)||lr.set(e,new Kn({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),lr.get(e)}const Lh=new WeakMap,fc=new WeakMap;function vx(i){var n;if(fc.has(i))return fc.get(i);let e=i,t=!1;for(;e;){if((n=e.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){t=!0;break}e=e.parent}return fc.set(i,t),t}function _x(i,e){var u,l,c,d,f;if(!(e!=null&&e.isMeshStandardMaterial)&&!(e!=null&&e.isMeshBasicMaterial)||(u=e.userData)!=null&&u.senatiV20RenderMaterial||(l=e.userData)!=null&&l.senatiAuthored||e.transparent&&e.opacity<=.21)return null;const t=i.name||"",n=(c=e.color)==null?void 0:c.getHexString(),s=e.map;let r=i,o=!1,a=!1,h=!1;for(;r;){const p=r.name||"";o||(o=p.startsWith("Fachada larga")),a||(a=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(p)),h||(h=/^(Árbol de tronco|Palmera de tronco)/.test(p)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(t)?"letters":/^Luz de vestíbulo$/.test(t)?"lamp":/^Texto posterior completo$/.test(t)?"sign":/Mampara posterior| · ventana \d+$/.test(t)||o&&["2d434d","455860","5b727b","27333a"].includes(n)||e.isMeshPhysicalMaterial&&e.transparent&&e.opacity>.21&&!s?"glass":e.isMeshStandardMaterial&&((d=s==null?void 0:s.image)==null?void 0:d.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&e.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(t)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(t)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(t)?"tile":"concrete":((f=s==null?void 0:s.image)==null?void 0:f.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&e.roughness>=.8?"tile":h&&n==="75634d"?"bark":h&&["34633d","487a44","78a349","648c40"].includes(n)?"foliage":!s&&["253d42","2d434d","455860","5b727b","27333a"].includes(n)?"glass":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(t)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":a&&!s&&e.metalness===.25&&e.roughness===.4?"paint":null}function Mx(i,e){var s;let t=Lh.get(i);if(t||(t=new Map,Lh.set(i,t)),t.has(e))return t.get(e);let n;if(["concrete","tile","asphalt","bark"].includes(e)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(dx(n,e,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),e==="concrete"&&(n.normalScale.setScalar(.16),n.aoMapIntensity=.38),e==="tile"&&(n.normalScale.setScalar(.18),n.aoMapIntensity=.42),i.map&&i.map.rotation)for(const o of["normalMap","roughnessMap","aoMap"]){const a=n[o].clone();a.rotation=i.map.rotation,a.center.copy(i.map.center),a.offset.copy(i.map.offset),a.needsUpdate=!0,n[o]=a}}else e==="glass"?(n=gx({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity,n.roughness=.23,n.envMapIntensity=1.12,n.clearcoat=.4,n.clearcoatRoughness=.18):e==="panel"?n=px(i.color.clone()):e==="paint"?n=xx(i.color.getHexString().replace(/^/,"#")).clone():e==="foliage"?(n=i.clone(),n.roughness=.82,n.metalness=0,n.emissive.copy(i.color),n.emissiveIntensity=.075):e==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(e==="letters"||e==="lamp"||e==="sign")&&(n=new rn({color:i.color.clone(),map:i.map||null,roughness:e==="letters"?.25:.55,metalness:0,emissive:e==="lamp"?16768936:14412542,emissiveIntensity:e==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},t.set(e,n),n):i}function Sx(i){if(!i.isMesh||Array.isArray(i.material)||!vx(i))return;const e=i.material,t=_x(i,e);t&&(i.material=Mx(e,t))}const sd="senati3d.calidad-grafica",rd="senati3d.resolucion-adaptativa",dc=new WeakMap,yl="senati3d.visual-fase1";function Rc(){try{return pu(JSON.parse(mu(yl,"{}")))}catch{return{}}}function Uh(i){return{...Vn(i).features}}function zh(i,e,t){const n=Vn(i);return n.overrides=pu({...n.overrides,[e]:t}),n.features=so(n.key,n.overrides),ro(yl,JSON.stringify(n.overrides)),n.context&&gu(n.context,n.key,{persist:!1}),{...n.features}}function yx(i){const e=Vn(i);return e.overrides={},ro(yl,"{}"),e.context&&gu(e.context,e.key,{persist:!1}),{...e.features}}function Fx(i,e=null){Vn(i).photo=e?O2(e):null}function Ox(i,e){Vn(i).interior=e}function Ex({mobile:i=!1}={}){return i?"equilibrado":"alto"}function mu(i,e){try{return localStorage.getItem(i)??e}catch{return e}}function ro(i,e){try{localStorage.setItem(i,e)}catch{}}function od(){var i;return du(mu(sd,Ex({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function ad(){return mu(rd,"true")==="true"}function ld(){return Rc().ao??so(od()).ao}function bx(i,e){const t=Vn(i);t.overrides={...t.overrides,ao:!!e,...e?{post:!0}:{}},t.features=so(t.key,t.overrides),t.postFailed=!1,ro(yl,JSON.stringify(t.overrides))}function Vn(i){return dc.has(i)||dc.set(i,{key:"alto",adaptive:1,auto:ad(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,overrides:Rc(),features:so("alto",Rc()),contact:ld(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),dc.get(i)}function Ka(i,e){const t=i.getSize(new qe),n=z2(Xi[e.key],window.devicePixelRatio||1,t.x,t.y,e.auto?e.adaptive:1)*e.features.resolution,s=Math.max(.55,n);Math.abs(s-i.getPixelRatio())>.015&&i.setPixelRatio(s),e.lastDpr=s}function Tx(i,e,t){const n=e.preview?"preview":"campus";if(e.environments??(e.environments={}),!e.environments[n])try{e.environments[n]=j2(i,e.preview)}catch(s){console.warn("IBL no disponible",s)}e.environment=e.environments[n]??null}function wx(i,e,t){const n=Xi[e.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,o=new Set;t.traverseVisible(a=>{var h;if(!(!a.isMesh||!a.material)){Sx(a);for(const u of Array.isArray(a.material)?a.material:[a.material]){if(!u||r.has(u))continue;r.add(u);const l=ux(u);let c=e.materialState.get(u);if((h=u.userData)!=null&&h.senatiAuthored){c||(c={authored:!0,normalMap:u.normalMap,roughnessMap:u.roughnessMap,aoMap:u.aoMap,roughness:u.roughness},e.materialState.set(u,c));const d=n.bump?c.normalMap:null,f=n.bump?c.roughnessMap:null,p=n.bump?c.aoMap:null;(u.normalMap!==d||u.roughnessMap!==f||u.aoMap!==p)&&(u.normalMap=d,u.roughnessMap=f,u.aoMap=p,u.roughness=n.bump?c.roughness:.85,u.needsUpdate=!0)}l&&!c&&(c={kind:l,normalMap:u.normalMap,roughnessMap:u.roughnessMap,normalScale:u.normalScale.clone(),roughness:u.roughness},e.materialState.set(u,c)),c&&!c.authored&&hx(u,c.kind,n.bump,c);for(const d of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const f=u[d];if(!f||f.isRenderTargetTexture||o.has(f))continue;o.add(f);const p=Math.min(s,n.anisotropy);f.anisotropy!==p&&(f.anisotropy=p,f.needsUpdate=!0)}}}})}function Bx(i,e="day"){const{renderer:t,scene:n}=i,s=Vn(t),r=Object.hasOwn(Ja,e)?e:"day";s.climate=r,s.autoClimate=e==="auto",s.climateContext=i,s.cycleStart=performance.now(),s.lastClimate=-1/0,td(n,s,r,s.preview),s.environmentBase=Xi[s.key].environment;const o=Ac(r);s.currentClimate&&!s.preview&&!s.autoClimate?s.climateTransition={from:s.currentClimate,to:o,start:performance.now()}:(s.climateTransition=null,$a(i,s,o)),t.shadowMap.needsUpdate=!0}function gu(i,e,{persist:t=!0}={}){var l,c,d;const{renderer:n,sun:s,scene:r,shadowRadius:o=54}=i,a=du(e),h=Xi[a],u=Vn(n);if(u.context=i,u.key=a,u.adaptive=1,u.lastScan=-1/0,u.preview=o<10,u.features=so(a,u.overrides),u.postFailed=!1,n.outputColorSpace=nn,n.toneMapping=tl,n.toneMappingExposure=h.exposure,n.shadowMap.enabled=u.features.shadows,n.shadowMap.type=Pc,n.shadowMap.autoUpdate=!1,s){s.castShadow=u.features.shadows;const f=n.capabilities.maxTextureSize||4096,p=Math.max(512,Math.min(h.shadow,f));(s.shadow.mapSize.x!==p||s.shadow.mapSize.y!==p)&&((l=s.shadow.map)==null||l.dispose(),s.shadow.map=null,s.shadow.mapSize.set(p,p)),Y2(s,u.preview,o),s.shadow.needsUpdate=!0}u.features.reflections&&Tx(n,u),r.environment=u.features.reflections?((c=u.environment)==null?void 0:c.texture)??null:null,td(r,u,u.climate,u.preview),u.environmentBase=h.environment,r.environmentIntensity=h.environment*(((d=u.currentClimate)==null?void 0:d.environment)??Ja[u.climate].environment),Ka(n,u),n.shadowMap.needsUpdate=!0,t&&ro(sd,a);for(const f of u.controlSync||[])f();return a}function Ax(i,e){const t=Vn(i);t.auto=!!e,t.adaptive=1,ro(rd,String(t.auto)),Ka(i,t)}function kx(i,e,t){const n=Vn(i);n.weatherOutside=t,n.weatherScene=e}function Vx(i,e,t){var p,v,x,m,S,E,y;const n=Vn(i),s=performance.now(),r=Xi[n.key],o=Math.min(.05,Math.max(0,(s-(n.lastWeatherFrame??s))/1e3));if(n.lastWeatherFrame=s,(p=n.sky)!=null&&p.visible&&n.sky.material.uniforms.time&&(n.sky.material.uniforms.time.value=s/1e3),n.climateContext){const F=!n.preview&&((v=n.interior)==null?void 0:v.call(n))===!0?1:0;if(n.interiorBlend=(n.interiorBlend||0)+(F-(n.interiorBlend||0))*Math.min(1,o*3),s-n.lastClimate>=80){if(n.autoClimate&&!n.preview)k2(n.climateContext,n,(s-n.cycleStart)/1e3);else if(n.climateTransition){const L=Math.min(1,(s-n.climateTransition.start)/1400);$a(n.climateContext,n,ed(n.climateTransition.from,n.climateTransition.to,L*L*(3-2*L))),L===1&&(n.climateTransition=null)}else n.interior&&n.currentClimate&&Math.abs((n.lastInteriorBlend??-1)-n.interiorBlend)>.005&&($a(n.climateContext,n,n.currentClimate),n.lastInteriorBlend=n.interiorBlend);n.lastClimate=s}}const a=n.climate==="rain"&&!n.autoClimate&&!n.preview&&n.weatherScene===e&&((x=n.weatherOutside)==null?void 0:x.call(n))&&n.features.particles>0&&!((m=n.photo)!=null&&m.hideParticles);a&&!n.rain&&(n.rain=V2(),e.add(n.rain.mesh)),n.rain&&(n.rain.mesh.visible=!!a,a&&n.rain.update(o,t.position,n.features.particles));const h=!a&&!n.preview&&n.weatherScene===e&&((S=n.weatherOutside)==null?void 0:S.call(n))&&n.features.particles>0&&!((E=n.photo)!=null&&E.hideParticles);if(h&&!n.motes&&(n.motes=G2(),e.add(n.motes.mesh)),n.motes&&(n.motes.mesh.visible=!!h,h&&n.motes.update(s,t.position,Math.ceil(n.features.particles/5))),n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=N2(n.adaptive,n.fps),Ka(i,n)),n.stats)){const F=i.getDrawingBufferSize(new qe);n.stats.textContent=n.fps+" FPS · "+F.x+" × "+F.y+" px · escala "+Math.round(n.adaptive*100)+"%"}s-n.lastScan>=3500&&(wx(i,n,e),Ka(i,n),n.lastScan=s);const u=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%u===0&&(i.shadowMap.needsUpdate=!0);const l=n.features.post&&(n.features.ao||n.features.bloom)&&!n.postFailed&&!n.preview&&n.adaptive>=.79&&t.isPerspectiveCamera,c=i.toneMappingExposure,d=t.fov;n.photo&&(i.toneMappingExposure=n.photo.exposure,t.isPerspectiveCamera&&(t.fov=n.photo.fov,t.updateProjectionMatrix()));let f=!1;try{if(l)try{n.post||(n.post=new lx(i,e,t)),n.post.render(i,e,t,{ao:n.features.ao,bloom:n.features.bloom,msaa:r.msaa,aoScale:n.key==="ultra"?.7:.5}),f=n.features.ao}catch(F){n.postFailed=!0,(y=n.post)==null||y.dispose(),n.post=null,console.warn("Oclusión desactivada:",F),i.setRenderTarget(null),i.render(e,t)}else i.render(e,t)}finally{n.photo&&(i.toneMappingExposure=c,t.isPerspectiveCamera&&(t.fov=d,t.updateProjectionMatrix()))}return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:f,quality:n.key,features:{...n.features},calls:i.info.render.calls,triangles:i.info.render.triangles}}function Gx({container:i,renderer:e,sun:t,scene:n,shadowRadius:s=54,onChange:r}){const o={renderer:e,sun:t,scene:n,shadowRadius:s};let a=od();const h=document.createElement("label");h.className="graphics-quality-control",h.htmlFor="senati-graphics-quality";const u=document.createElement("span");u.className="graphics-quality-title",u.textContent="Calidad visual · FASE 1";const l=document.createElement("select");l.id="senati-graphics-quality",l.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[S,E]of Object.entries(Xi)){const y=document.createElement("option");y.value=S,y.textContent=E.label,l.append(y)}const c=document.createElement("small");c.className="graphics-quality-caption",c.textContent="Iluminación estilizada, PBR, reflejos y calidad configurable en vivo.";const d=document.createElement("label");d.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const f=document.createElement("input");f.type="checkbox",f.checked=ad(),d.append(f,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const p=document.createElement("label");p.style.cssText=d.style.cssText;const v=document.createElement("input");v.type="checkbox",v.checked=ld(),v.id="senati-contact-visual",p.append(v,document.createTextNode("Oclusión ambiental · GTAO"));const x=document.createElement("small");x.className="graphics-quality-caption",x.textContent="Midiendo FPS · objetivo 60",Vn(e).stats=x,h.append(u,l,c,x),i&&(i.append(h,d,p),Cx(i,e,{excludeAO:!0})),v.addEventListener("change",()=>bx(e,v.checked));const m=S=>(a=gu(o,S),l.value=a,v.checked=Vn(e).features.ao,r&&r(a),a);return l.addEventListener("change",()=>m(l.value)),f.addEventListener("change",()=>Ax(e,f.checked)),m(a),{select:l,apply:m,get value(){return a}}}let Zo=null;function Rx(){if(typeof document>"u")return null;if(Zo)return Zo;const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");if(!e)return null;e.fillStyle="#e8edf3",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)e.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",e.fillRect(s+2,n+2,60,60),e.fillStyle="rgba(255,255,255,0.17)",e.fillRect(s+3,n+3,58,2);e.strokeStyle="rgba(74,97,123,.19)",e.lineWidth=2;for(let n=0;n<=256;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();const t=new Tn(i);return t.colorSpace=nn,t.wrapS=t.wrapT=Fn,t.repeat.set(5,5),t.anisotropy=8,Zo=t,Zo}function Cx(i,e,{excludeAO:t=!1}={}){var h;const n=document.createElement("details");n.className="graphics-quality-control";const s=document.createElement("summary");s.textContent="Ajustes gráficos avanzados",n.append(s);const r=[];for(const[u,l]of[["shadows","Sombras dinámicas"],["reflections","Reflejos ambientales"],["particles","Partículas y lluvia"],["post","Posprocesamiento"],["ao","Oclusión ambiental"],["bloom","Brillo suave"]]){if(u==="ao"&&t)continue;const c=document.createElement("label"),d=document.createElement("input");c.style.cssText="display:flex;gap:7px;align-items:center;font-size:11px",d.type="checkbox",d.onchange=()=>zh(e,u,d.checked),c.append(d,document.createTextNode(l)),n.append(c),r.push(()=>{d.checked=!!Uh(e)[u]})}for(const[u,l,c,d,f]of[["resolution","Escala manual",.65,1,.05],["cycle","Duración ciclo (s)",60,1800,60]]){const p=document.createElement("label"),v=document.createElement("input"),x=document.createElement("small");p.textContent=l,v.type="range",v.min=c,v.max=d,v.step=f,v.oninput=()=>{x.textContent=v.value},v.onchange=()=>zh(e,u,Number(v.value)),p.append(v,x),n.append(p),r.push(()=>{v.value=Uh(e)[u],x.textContent=v.value})}const o=document.createElement("button");o.type="button",o.textContent="Restaurar valores del perfil",o.onclick=()=>{yx(e),a()},n.append(o);const a=()=>r.forEach(u=>u());return((h=Vn(e)).controlSync??(h.controlSync=[])).push(a),n.addEventListener("toggle",a),n.addEventListener("focusin",a),i.append(n),a(),n}const Gt=(i,e=.77,t=0)=>new rn({color:i,roughness:e,metalness:t});function _t(i,e,t,n,s,r,o,a,h=!0){const u=new Ye(new oi(Math.max(.005,e),Math.max(.005,t),Math.max(.005,n)),a);return u.position.set(s,r,o),u.castShadow=h,u.receiveShadow=!0,i.add(u),u}function Ei(i,e,t,n,s){const r=new K(...e),o=new K(...t),a=o.clone().sub(r),h=new Ye(new ln(n*.87,n,a.length(),10),s);return h.position.copy(r).add(o).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new K(0,1,0),a.normalize()),h.castShadow=!0,i.add(h),h}function Ms(i,e,t,n,s,r){const o=new bi;s.forEach(([u,l],c)=>c?o.lineTo(-u,l):o.moveTo(-u,l)),o.closePath();const a=new Gi(o,{depth:n-t,bevelEnabled:!1});a.rotateY(Math.PI/2),a.translate(t,0,0);const h=new Ye(a,r);return h.name=e,h.castShadow=h.receiveShadow=!0,i.add(h),h}function Qa(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,o],a)=>a?i.lineTo(r,o):i.moveTo(r,o)),i.closePath(),i.fill(),i.restore()}function Nh(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#f0efec",e.fillRect(0,0,128,128);let t=812;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let r=0;r<2100;r++)e.fillStyle=r%3===0?"#ffffff60":"#60564c23",e.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new Tn(i);return s.colorSpace=nn,s.wrapS=s.wrapT=Fn,s.repeat.set(3,3),s}function Jo(i,{width:e,height:t,x:n,y:s,z:r,rotation:o=0,color:a,lines:h=[]}){const u=document.createElement("canvas");u.width=1600,u.height=Math.min(1600,Math.max(140,Math.round(1600*t/e)));const l=u.getContext("2d"),c=u.width,d=u.height;if(a&&(l.fillStyle=a,l.fillRect(0,0,c,d)),l.textBaseline="middle",h.length){const x=d*.135;Qa(l,c*.14,d*.16,x),l.fillStyle="white",l.font=`800 ${x}px Arial`,l.textAlign="left",l.fillText("SENATI",c*.23,d*.16,c*.68),l.font=`600 ${d*.087}px Arial`,h.forEach((m,S)=>l.fillText(m,c*.095,d*(.35+.109*S),c*.83))}else Qa(l,c*.25,d*.5,d*.7),l.fillStyle="white",l.font=`900 ${d*.92}px Arial`,l.textAlign="center",l.fillText("SENATI",c*.56,d*.51,c*.61);const f=new Tn(u);f.colorSpace=nn;const p=new bn({map:f,transparent:!a,depthWrite:!!a}),v=new Ye(new vn(e,t),p);return v.position.set(n,s,r),v.rotation.y=o,i.add(v),v}function Px({shell:i,envelope:e,structure:t,roof:n,width:s,depth:r,levelHeight:o,levels:a,front:h,back:u,walkBounds:l,facadeColor:c,signColor:d}){const f=he=>he*s/56,p=he=>he*r/38,v=o*a,x=s*(27.8/34),m=f(1.15),S=m-x/2,E=m+x/2,y=Gt(c,.91),F=Gt(new Et(c).lerp(new Et("#d5d0c7"),.3),.87);y.map=F.map=Nh();const L=Gt("#242c2e",.94),q=Gt("#a8aba9",.56,.25),U=Gt("#d4d9da",.4,.38),A=Gt("#e5e7e7",.74),R=Gt(d,.65),Z=Gt(new Et(d).multiplyScalar(.64),.7),te=["#2d434d","#455860","#5b727b","#27333a"].map(he=>Gt(he,.29,.13)),re=new Kn({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:Kt}),fe=new rn({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),le=[],Me=p(6.2),ke=Me/a,pe=.6,Ae=(he,tt)=>(he>0?h:u)+he*(p(.14)+Me*(1-tt/v)),Ne=(he,tt)=>Ae(he,tt*o)-he*ke*.4,Je=(he,tt)=>Ne(he,tt)+he*.45,Ie=he=>E-he*pe;_t(e,x,.48,r-2.4,m,-.18,0,F);for(const he of[1,-1]){const tt=new At;tt.name=he>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add(tt);const ct=15;for(let ee=0;ee<a;ee++){const M=ee*o,I=Ne(he,ee),Y=Ie(ee),O=Y-S,w=(S+Y)/2,j=O/ct,J=M+o*.52,oe=o*.42;_t(tt,O,o,.5,w,M+o/2,I-he*.25,L),_t(tt,O,o*.3,.34,w,M+o*.15,I+he*.13,F),_t(tt,O,o*.26,.62,w,M+o*.87,I+he*.14,y);for(let _e=0;_e<ct;_e++){const Te=S+j*(_e+.5),Be=te[(ee*3+_e*7+(he>0?0:2))%te.length];_t(tt,j-.085,oe,.05,Te,J,I+he*.03,Be,!1),_t(tt,.045,oe,.11,Te+j/2-.025,J,I+he*.07,q,!1),_t(tt,j-.04,.055,.11,Te,J+oe*.26,I+he*.07,q,!1),(_e+ee)%3===0&&_t(tt,.038,oe*.74,.085,Te,J-oe*.11,I+he*.065,q,!1);for(const Re of[.33,.66])_t(tt,.03,oe,.05,Te-j/2+j*Re,J,I+he*.06,L,!1)}for(const _e of[J-oe/2,J+oe/2])_t(tt,O,.075,.2,w,_e,I+he*.06,q,!1);for(let _e=0;_e<=5;_e++){const Te=S+O*_e/5,Be=I+he*.27,Re=I+he*.3;Ms(t,"Contrafuerte escalonado",Te-f(.38),Te+f(.38),[[Be-.48,M],[Be+.48,M],[Re+.25,M+o*.74],[Re-.25,M+o*.74]],y)}for(const[_e,Te]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(Te!==ee)continue;const Be=S+j*(_e+.5),Re=M+o*.3+.25;_t(tt,.88,.49,.36,Be,Re,I+he*.11,A);const Ke=new Ye(new ln(.17,.17,.024,14),L);Ke.rotation.x=Math.PI/2,Ke.position.set(Be-.13,Re,I+he*.3),tt.add(Ke);for(let it=0;it<4;it++)_t(tt,.19,.018,.026,Be+.22,Re-.12+.08*it,I+he*.3,q,!1)}}const et=Ne(he,a-1)+he*.1,lt=Ie(a-1),je=(lt-S)*.97,xt=(S+lt)/2,$e=Math.min(5.6,o*1.45),ye=v+$e/2+.17;_t(i,je,$e,.28,xt,ye,et,R),Jo(i,{width:je-.16,height:$e-.14,x:xt,y:ye,z:et+he*.151,rotation:he>0?0:Math.PI,color:d});for(let ee=0;ee<10;ee++){const M=xt+(ee/9-.5)*je*.94;_t(i,.09,.27,.13,M,v+.14,et,L),Ei(i,[M,v+.08,et-he*1.2],[M,ye+.18,et-he*.15],.028,L)}const ge=Gt("#7d848a",.62,.3);for(const ee of[xt-je/2+.08,xt+je/2-.08]){const M=et-he*p(3.6),I=et-he*.16;Ms(i,"Armazón lateral del letrero",ee-.05,ee+.05,[[M,v+.2],[I,v+.2],[I,ye+$e/2]],ge);for(const Y of[.33,.66])Ei(i,[ee,v+.2,M+(I-M)*Y],[ee,v+.2+($e+.1)*Y,M+(I-M)*Y],.055,L)}const Ue=Je(he,0)+he*.3;le.push({x0:S,x1:E,z0:Math.min(he>0?h:u,Ue),z1:Math.max(he>0?h:u,Ue)})}const We=l.left,ot=Math.min(We-f(4),S-f(.12)),De=p(-3.25),ce=p(10.6),ue=ce-De,Le=(De+ce)/2,Se=p(-.75),Ce=Math.min(1.32,ue*.113),at=Math.min(3.2,o*.67),Tt=o*1.29,$=Tt-.29,Fe=Ce*2+Math.min(.85,ue*.067),Ee=Se-Fe/2,be=Se+Fe/2,Pe=Ae(-1,0),Oe=Ae(1,0),He=Gt(new Et(c).multiplyScalar(.79),.94);He.map=y.map,He.color.set(c).multiplyScalar(.92);const Qe=Gt(new Et(d).multiplyScalar(.58),.72),gt=[[Pe,0],[De,0],[De,v+.21],[Math.min(De-p(2),Ae(-1,v)-p(.16)),v+.21]],St=[[ce,0],[Oe,0],[Math.max(ce+p(1.8),Ae(1,v-o*.82)+p(.16)),v-o*.82],[ce,v-o*.82]];Ms(e,"Muro lateral de concreto junto a la entrada",ot,We+.1,gt,He),Ms(e,"Volumen inclinado a la derecha de la entrada",ot,We+.1,St,He),le.push({x0:ot,x1:We,z0:Pe,z1:De},{x0:ot,x1:We,z0:ce,z1:Oe});const k=new At;k.name="Entrada principal · plaza lateral",k.position.set(We,0,Se),k.rotation.y=-Math.PI/2,i.add(k);const C=new At;C.name="Puerta principal de vidrio de dos hojas",k.add(C);const de=[];for(const he of[-1,1]){const tt=new At;tt.name=he<0?"Hoja izquierda":"Hoja derecha",tt.position.x=he*Ce,C.add(tt),de.push(tt);const ct=-he*(Ce-.027)/2,et=Ce-.035;_t(tt,et-.075,at-.11,.043,ct,at/2,0,re,!1);for(const je of[-1,1])_t(tt,.047,at,.071,ct+je*et/2,at/2,0,U,!1);for(const je of[.035,at-.025])_t(tt,et,.054,.071,ct,je,0,U,!1);_t(tt,et-.087,.29,.015,ct,1.08,.027,fe,!1);const lt=-he*(Ce-.16);Ei(tt,[lt,.93,.075],[lt,1.3,.075],.018,U);for(const je of[.96,1.27])_t(tt,.028,.025,.063,lt,je,.05,U,!1)}function G(){de[0].rotation.y=-Math.PI*.49,de[1].rotation.y=Math.PI*.49}G();const me=Fe/2-Ce;for(const he of[-1,1])_t(C,me-.035,at,.049,he*(Ce+me/2),at/2,0,re,!1),_t(C,.063,$,.094,he*Fe/2,$/2,0,U,!1),_t(C,.061,at,.097,he*(Ce+.04),at/2,0,U,!1);const ie=$-at;_t(C,Fe,ie,.06,0,at+ie/2,0,re,!1);for(let he=1;he<4;he++)_t(C,.052,ie,.1,-Fe/2+Fe*he/4,at+ie/2,.01,U,!1);for(let he=0;he<=3;he++)_t(C,Fe,.055,.1,0,at+ie*he/3,.01,U,!1);const Ve=Math.min(.53,ie*.29);_t(C,2*Ce,Ve,.075,0,at+Ve/2+.09,.058,Z);{const he=2*Ce-.045,tt=Ve-.03,ct=Jo(C,{width:he,height:tt,x:0,y:at+Ve/2+.09,z:.099,color:d}),et=ct.material.map.image,lt=et.getContext("2d"),je=et.width,xt=je*tt/he;lt.save(),lt.scale(1,et.height/xt),lt.fillStyle=d,lt.fillRect(0,0,je,xt),Qa(lt,je*.17,xt*.5,xt*.68),lt.fillStyle="#fff",lt.textAlign="left",lt.textBaseline="middle",lt.font=`800 ${xt*.62}px Arial`,lt.fillText("SENATI",je*.34,xt*.53,je*.58),lt.restore(),ct.material.map.needsUpdate=!0}const b=be+.045,z=ce-b,H=b+z*.5,P=Math.min(1.05,z*.085),B=Tt-.22,se=B*.6,Q=new At;Q.name="Muro azul y directorio de escuelas",i.add(Q);const ae=We-Math.min(f(2.3),We-ot-1),g=We+.1-ae,_=ae+g/2;_t(Q,g,B,H-P/2-b,_,B/2,(b+H-P/2)/2,Qe),_t(Q,g,B,ce-H-P/2,_,B/2,(ce+H+P/2)/2,Qe),_t(Q,g,se,P,_,se/2,H,Qe),_t(Q,.09,B-se,P,ae+.55,(se+B)/2,H,L),le.push({x0:ae,x1:We,z0:b,z1:ce}),_t(Q,.28,B,Ee-De,We-.04,B/2,(Ee+De)/2,y);const T=(H-P/2-b)*.91;Jo(Q,{width:T,height:B*.69,x:ae-.014,y:B*.6,z:b+T*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const D=We-ot,V=new At;V.name="Vuelos, barandas y paños azules del lateral",e.add(V);const N=[Tt,o*1.72,o*3.52];for(const he of N){if(he>=v-.55||he===Tt)continue;if(he>o*2.5){const je=D-.9;_t(V,je,.3,ue,We+.1-je/2,he,Le,He),_t(V,je,.055,ue,We+.1-je/2,he-.18,Le,Qe);continue}const tt=Tt-.22,ct=he-.2,et=ot+.3;_t(V,We+.1-et,ct-tt,ue,(We+.1+et)/2,(ct+tt)/2,Le,y),_t(V,We+.1-et,.07,ue,(We+.1+et)/2,tt-.03,Le,A);const lt=et+.08;for(const je of[ct+.32,ct+.55])Ei(V,[lt,je,De+.12],[lt,je,ce-.12],.024,U);for(let je=0;je<=16;je++){const xt=De+.12+(ue-.24)*je/16;Ei(V,[lt,ct,xt],[lt,ct+.58,xt],.027,U)}}const X=o*1.72-.2,W=Math.min(v-.55,o*3.52-.33);if(W>X){const he=W-X,tt=(W+X)/2,ct=H-P/2-b,et=ce-(H+P/2);_t(V,.3,he,ct,We-.22,tt,b+ct/2,Qe),_t(V,.3,he,et,We-.22,tt,ce-et/2,Qe),_t(V,.09,he,P,We+.03,tt,H,L);const lt=b-De,je=Gt(new Et(c).multiplyScalar(.4),.95);_t(V,.12,he,lt,We+.05,tt,De+lt/2,je);const xt=Math.min(1.3,D-.4),$e=4,ye=M=>De+lt*M/$e,ge=M=>X+he*M/$e,Ue=[[De,X],[b,X]];for(let M=$e-1;M>=0;M--)Ue.push([ye(M+1),ge(M+1)],[ye(M),ge(M+1)]);Ms(V,"Escalera de concreto pegada a la pared sobre la puerta",We+.1-xt,We+.1,Ue,Gt(new Et(c).multiplyScalar(.5),.95));const ee=Gt(new Et(c).lerp(new Et("#e4e0d8"),.35),.97);ee.map=y.map;for(let M=1;M<=$e;M++){const I=(ye(M)+ye(M-1))/2,Y=lt/$e;_t(V,xt+.22,.1,Y+.08,We+.1-(xt+.22)/2,ge(M)+.05,I,ee,!1),_t(V,.1,.26,Y,We+.1-xt-.12,ge(M)-.1,I,Gt(new Et(c).multiplyScalar(.62),.95),!1),_t(V,.05,he/$e-.3,Y-.04,We+.1-xt-.1,ge(M)-.28-(he/$e-.3)/2,I,A,!1)}}_t(V,.24,v-W,ue,We+.06,(v+W)/2,Le,y);for(const he of[o*3.98,o*4.62]){if(he>=v-.65)continue;const tt=12,ct=ue/tt,et=o*.3;for(let lt=0;lt<tt;lt++){const je=De+(lt+.5)*ct;_t(V,.085,et,ct-.05,We-.25,he,je,te[lt%te.length],!1),_t(V,.12,et,.055,We-.29,he,je+ct/2,A,!1)}for(const lt of[-1,1])_t(V,.14,.08,ue,We-.3,he+lt*et/2,Le,A,!1)}ne();function ne(){const he=new At;he.name="Fachada SENATI · volúmenes de la referencia",i.add(he);const tt=Gt("#d9dcda",.78),ct=Gt("#b4b8b6",.85),et=We-ot,lt=o*1.02,je=v-lt/2+.4,xt=et+1.35,$e=We-xt/2+.1;_t(he,xt,lt,ue*.97,$e,je,Le,tt);for(let J=1;J<12;J++)_t(he,.025,lt-.12,.05,$e-xt/2-.012,je,Le+ue*.97*(J/12-.5),ct,!1);const ye=v-o*.82;Ms(he,"Cierre superior del paño derecho",We+.9,We+1.25,[[ce,ye-.1],[Ae(1,ye),ye-.1],[Ae(1,v),v+.2],[ce,v+.2]],y);const ge=Math.min(p(3.5),ue*.27),Ue=v+o*.86,ee=We+.8,M=ot-1.45,I=He.clone();I.color.multiplyScalar(1.08),_t(he,ee-M,Ue+1.35,ge,(ee+M)/2,(Ue-1.35)/2,ce+ge/2-.12,I),le.push({x0:M,x1:ot,z0:ce-.12,z1:ce+ge-.12});for(let J=0;J<6;J++){const oe=De-p(2.6)+J*(ue+p(1.6))/6;Ei(he,[ot+.35,v,oe],[ot+.35,v+1.55,oe],.03,U),_t(he,.22,.24,.3,ot+.28,v+1.6,oe,A)}const Y=Math.min(p(2.7),ue*.2),O=o*1.18,w=.55,j=(J,oe,_e,Te,Be,Re,Ke,it)=>{const Ze=Jo(he,{width:oe,height:_e,x:Te,y:Be,z:Re,rotation:Ke,color:it}),wt=Ze.material.map.image,yt=wt.getContext("2d"),ht=wt.width,bt=ht*_e/oe;yt.save(),yt.scale(1,wt.height/bt),yt.fillStyle=it,yt.fillRect(0,0,ht,bt),Qa(yt,ht*.22,bt*.075,ht*.17),yt.fillStyle="#fff",yt.textAlign="left",yt.textBaseline="middle",yt.font=`800 ${ht*.14}px Arial`,yt.fillText("SENATI",ht*.35,bt*.075,ht*.55),yt.textAlign="center",yt.font=`800 ${ht*.13}px Arial`,J.forEach((Mt,pt)=>yt.fillText(Mt,ht*.5,bt*(.18+.095*pt),ht*.9)),yt.fillStyle="#35b8e8",yt.fillRect(ht*.08,bt*.43,ht*.84,bt*.012);for(let Mt=0;Mt<7;Mt++)yt.fillRect(ht*.12,bt*(.5+.06*Mt),ht*(.76-.07*(Mt%3)),bt*.009);yt.restore(),Ze.material.map.needsUpdate=!0,Ze.name="Banderola · "+J.join(" ");const ve={x:Math.sin(Ke),z:Math.cos(Ke)},nt={x:Math.cos(Ke),z:-Math.sin(Ke)},dt=_t(he,oe+.1,_e+.1,.12,Te-ve.x*.07,Be,Re-ve.z*.07,U);dt.rotation.y=Ke;for(const Mt of[-.32,.32])for(const pt of[-.3,.3]){const Dt=Te+nt.x*oe*pt,Rt=Re+nt.z*oe*pt;Ei(he,[Dt-ve.x*.12,Be+_e*Mt,Rt-ve.z*.12],[Dt-ve.x*w,Be+_e*Mt,Rt-ve.z*w],.035,U)}};j(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],Y,O,ot-w,O/2+.62,De-Y/2-p(.35),-Math.PI/2,"#0b3f9c"),j(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,et*.8),O*.9,ot+(We-ot)*.42,O*.45+.62,De+w,0,"#0a6f9e")}const xe=1.35,we=-.012,Ge=Ae(-1,0)-.86,rt=Ae(1,0)+.86,Pt=(he,tt,ct,et,lt,je,xt=we)=>{const $e=_t(i,ct-tt,xe+xt,lt-et,(tt+ct)/2,(xt-xe)/2,(et+lt)/2,je);$e.name=he};Pt("Relleno de la base",We,E+.3,Ge+.2,rt-.2,y,-.4),Pt("Base del paño izquierdo",ot+.02,We,Ge+.2,De,y),Pt("Base del paño derecho",ot+.02,We,ce,rt-.2,y);for(const[he,tt]of[[Ge-.08,Ge+.22],[rt-.22,rt+.08]])Pt("Muro azul de la base",ot,E+.55,he,tt,R,.1);Pt("Muro azul del extremo",E+.25,E+.55,Ge+.22,rt-.22,R,.1);for(let he=0;he<a;he++){const tt=Ne(-1,he)-.2,ct=Ne(1,he)+.2,et=Ie(he);_t(e,.43,o,ct-tt,et+.115,he*o+o/2,(tt+ct)/2,y),_t(e,.9,o*.26,ct-tt+.5,et+.1,he*o+o*.87,(tt+ct)/2,y)}const ft=(()=>{const he=new At;he.name="Posterior V17 · volúmenes y portal abierto",e.add(he);const tt=E,ct=Xe=>tt+f(Xe),et=p,lt=v,je=o,xt=Gt("#eaeae4",.78),$e=Gt("#f3f4f0",.66),ye=Gt("#BFA78F",.91),ge=Gt("#8A7B6E",.96),Ue=Nh();ye.map=ge.map=Ue,ye.bumpMap=ge.bumpMap=Ue,ye.bumpScale=.045,ge.bumpScale=.035;const ee=Gt("#0047AB",.62),M=Gt("#162631",.26,.23),I=Gt("#17467A",.21,.2),Y=new Kn({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:Kt}),O=(Xe,Lt,Nt,Ot,$t,Jt,cn,Pn,Wn=!0)=>{const Si=_t(he,Nt-Lt,$t-Ot,cn-Jt,(Lt+Nt)/2,(Ot+$t)/2,(Jt+cn)/2,Pn,Wn);return Si.name=Xe,Si},w=(Xe,Lt,Nt,Ot,$t,Jt,cn,Pn)=>{const Wn=O(Xe,Lt,Nt,Ot,$t,Jt,cn,Pn);return $t>1&&le.push({x0:Lt,x1:Nt,z0:Jt,z1:cn}),Wn},j=ct(10),J=j-4,oe=J-.24,_e=j-.7,Te=_e-1.35,Be=j+3.2,Re=et(-14.6);for(const Xe of[1,-1]){const Lt=Xe>0?et(14.65):Re,Nt=Ae(Xe,0),Ot=Ae(Xe,lt),$t=Xe>0?Te-.18:J;Ms(he,Xe>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",ct(-4.1),$t,[[Lt,0],[Nt,0],[Ot,lt+.12],[Lt,lt+.12]],ye),le.push({x0:ct(-4.1),x1:$t,z0:Math.min(Lt,Nt),z1:Math.max(Lt,Nt)})}w("Aleta azul SENATI",ct(-.2),Te,0,lt+2.85,et(12.7),et(15.05),ee);function Ke({name:Xe,x0:Lt,x1:Nt,y0:Ot,y1:$t,z0:Jt,z1:cn,winY0:Pn,winY1:Wn,count:Si,gap:ds,material:Xn,glass:zs=M}){const Di=Nt-.24,xu=(cn-Jt)/Si;O(Xe+" · fondo",Lt,Di,Ot,$t,Jt,cn,Xn),O(Xe+" · antepecho",Di,Nt,Ot,Pn,Jt,cn,Xn),O(Xe+" · dintel",Di,Nt,Wn,$t,Jt,cn,Xn);for(let ao=0;ao<Si;ao++){const bl=Jt+ao*xu,vu=bl+xu,_u=bl+ds/2,Mu=vu-ds/2;O(Xe+" · machón",Di,Nt,Pn,Wn,bl,_u,Xn),O(Xe+" · ventana "+(ao+1),Di+.025,Di+.065,Pn+.035,Wn-.035,_u+.035,Mu-.035,zs,!1),O(Xe+" · machón",Di,Nt,Pn,Wn,Mu,vu,Xn)}}const it=et(6.9),Ze=et(12.2);for(let Xe=0;Xe<2;Xe++)Ke({name:"Bloque blanco inferior N"+(Xe+1),x0:ct(.05),x1:_e,y0:Xe*je,y1:(Xe+1)*je,z0:it,z1:Ze,winY0:Xe*je+je*.3,winY1:Xe*je+je*.72,count:1,gap:(Ze-it)*.58,material:xt});le.push({x0:ct(.05),x1:_e,z0:it,z1:Ze});const wt=et(.65),yt=et(12.55),ht=lt-.13,bt=lt-je*1.85;Ke({name:"Voladizo superior blanco",x0:ct(-.85),x1:Be,y0:bt,y1:ht,z0:wt,z1:yt,winY0:bt+je*.47,winY1:bt+je*.88,count:7,gap:(yt-wt)/7*.48,material:xt}),O("Sofito del gran voladizo blanco",j,Be-.015,bt-.1,bt-.008,wt,yt,$e),O("Paño oscuro bajo voladizo blanco",ct(.1),Te-.28,2*je,bt-.11,it,Ze,M);for(const Xe of[2*je+.11,2*je+.61])O("Baranda de bloque blanco",_e-.1,_e-.055,Xe,Xe+.045,it,Ze,U,!1);for(let Xe=it+.12;Xe<Ze;Xe+=.9)O("Poste de baranda de bloque blanco",_e-.12,_e-.045,2*je,2*je+.66,Xe,Xe+.045,U,!1);for(let Xe=1;Xe<7;Xe++)O("Junta de revestimiento blanco",Be+.002,Be+.008,bt+je*.91,ht-.08,wt+(yt-wt)*Xe/7-.009,wt+(yt-wt)*Xe/7+.009,$e,!1);const ve=et(-9.65),nt=et(-1.1),dt=(ve+nt)/2,Mt=nt-ve,pt=Math.min(je*2-.18,lt*.45),Dt=j+.55,Rt=Dt-3.5,Wt=ct(.65),Vt=p(.56),Xt=et(-10.65),qt=et(.6);w("Jamba estructural posterior derecha",ct(-.25),j,0,pt,Xt,ve-Vt,ye),w("Jamba estructural posterior izquierda",ct(-.25),j,0,pt,nt+Vt,qt,ye);for(const[Xe,Lt,Nt]of[["derecha",ve-Vt,ve],["izquierda",nt,nt+Vt]])w("Marco blanco lateral "+Xe,Wt,Dt,0,pt+.38,Lt,Nt,$e);O("Gran marquesina de concreto",Rt-.65,Dt+.22,pt,pt+.55,ve-Vt,nt+Vt,ye),O("Sofito blanco del portal",Rt-.65,Dt+.2,pt-.065,pt-.008,ve-Vt,nt+Vt,$e,!1),O("Cielo raso del portal",Wt,Rt-.65,pt-.09,pt,ve,nt,xt),O("Pavimento del vestíbulo",Wt,Dt+.22,-.09,.035,ve-Vt,nt+Vt,xt,!1);const en=[.035,Math.min(2.5,pt*.32),pt*.53,pt*.765,pt-.025],pn=Mt/4;for(let Xe=0;Xe<4;Xe++)for(let Lt=0;Lt<4;Lt++){const Nt=ve+Lt*pn,Ot=Nt+pn,$t=en[Xe]+.055,Jt=en[Xe+1]-.055,cn=O("Mampara posterior "+(Xe+1)+"×"+(Lt+1),Rt-.035,Rt+.015,$t,Jt,Nt+.055,Ot-.055,Xe===0?Y:Xe===1&&Lt%2===0?I:Lt===1?M:I,!1);Xe===0&&[1,2].includes(Lt)&&(cn.name+=" · hoja corrediza")}for(let Xe=0;Xe<=4;Xe++)O("Montante aluminio",Rt+.025,Rt+.13,en[0],pt,ve+pn*Xe-.045,ve+pn*Xe+.045,U,!1);for(const Xe of en)O("Travesaño aluminio",Rt+.025,Rt+.13,Xe-.035,Xe+.035,ve,nt,U,!1);for(const Xe of[dt-.22,dt+.22])O("Tirador de puerta",Rt+.15,Rt+.22,.92,1.52,Xe-.027,Xe+.027,U,!1);O("Carril de puertas corredizas",Rt-.12,Rt+.2,en[1]-.045,en[1]+.045,ve+pn,nt-pn,U,!1),O("Fondo del vestíbulo posterior",Wt,Wt+.2,0,pt-.09,ve,nt,Gt("#364954",.85),!1);const Mi=new bn({color:"#fff4d9"});for(const Xe of[dt-pn,dt,dt+pn])O("Luz de vestíbulo",Wt+.55,Rt-.8,pt-.15,pt-.11,Xe-.12,Xe+.12,Mi,!1);const qi=pt+.55,cs=Math.max(qi+.9,lt-je*1.72);O("Cuerpo beige del logotipo SENATI",ct(-.3),j,qi,cs,Xt,qt,ye),O("Remate vertical del cuerpo central",ct(-.3),j,cs,lt,Xt,qt,ye);const Ri=et(-14.6),Gn=Xt;w("Zócalo del ala posterior derecha",ct(-.3),J,0,je,Ri,Gn,ye);for(let Xe=1;Xe<a;Xe++){const Lt=Xe*je,Nt=(Xe+1)*je,Ot=oe-Xe*.1;Ke({name:"Concreto escalonado alto "+Xe,x0:ct(-.3),x1:Ot,y0:Lt,y1:Nt,z0:Ri,z1:Gn,winY0:Lt+je*.27,winY1:Lt+je*.66,count:2,gap:(Gn-Ri)*.07,material:ye,glass:Xe===a-2?I:M}),O("Fascia de concreto "+Xe,Ot,J,Nt-.21,Nt,Ri,Gn,ge)}for(let Xe=qi+je;Xe<lt-.2;Xe+=je)O("Junta horizontal de concreto",j+.003,j+.009,Xe,Xe+.023,Xt+.05,qt-.05,ge,!1);function Sr(Xe,Lt,Nt,Ot,$t,Jt,cn=[]){const Pn=new bi;Lt.forEach(([ds,Xn],zs)=>zs?Pn.lineTo(ds*$t,Xn*Jt):Pn.moveTo(ds*$t,Xn*Jt)),Pn.closePath();for(const ds of cn){const Xn=new Ya;ds.forEach(([zs,El],Di)=>Di?Xn.lineTo(zs*$t,El*Jt):Xn.moveTo(zs*$t,El*Jt)),Xn.closePath(),Pn.holes.push(Xn)}const Wn=new Gi(Pn,{depth:.1,bevelEnabled:!1});Wn.rotateY(Math.PI/2);const Si=new Ye(Wn,$e);Si.position.set(j+.035,Ot,Nt),Si.name=Xe,Si.castShadow=!0,he.add(Si)}const Ci=cs-qi,us=qi+Ci*.7,hs=Math.min(p(2.7),Ci*.56),ai=Ci*.44;Sr("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],dt,us,hs,ai);const ji={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},fs=Math.min(p(6.8),Mt*.83),oo=fs/7.1,vt=Math.min(je*.45,Ci*.27);[..."SENATI"].forEach((Xe,Lt)=>Sr("Letra "+Xe,ji[Xe].map(([Nt,Ot])=>[Nt-.5,Ot-.5]),dt+(2.5-Lt)*oo*1.18,qi+Ci*.245,oo,vt,Xe==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const It=et(-15.1),Ut=et(12.25),Zt=Math.min(2.65,je*.73),hn=lt+.4+Zt/2,_n=j+.35,Hn=Ut-It;O("Cartel azul posterior completo",_n-.22,_n,hn-Zt/2,hn+Zt/2,It,Ut,ee);const an=document.createElement("canvas");an.width=3072,an.height=Math.round(an.width*Zt/Hn);const Cn=an.getContext("2d");Cn.fillStyle="#0047AB",Cn.fillRect(0,0,an.width,an.height),Cn.fillStyle="#fff",Cn.font=`700 ${Math.floor(an.height*.38)}px Arial`,Cn.textBaseline="middle",Cn.textAlign="center",Cn.fillText("Excelencia en",an.width/2,an.height*.28,an.width*.93),Cn.fillText("Formación Tecnológica",an.width/2,an.height*.72,an.width*.93);const On=new Tn(an);On.colorSpace=nn;const mn=new Ye(new vn(Hn-.06,Zt-.06),new bn({map:On}));mn.name="Texto posterior completo",mn.rotation.y=Math.PI/2,mn.position.set(_n+.018,hn,(It+Ut)/2),he.add(mn);for(const Xe of[It+.3,Ut-.3,(It+Ut)/2])Ei(he,[ct(.7),lt+.18,Xe],[_n-.23,hn-Zt*.34,Xe],.09,q);return le.push({x0:ct(-.25),x1:Rt+.03,z0:ve,z1:nt}),{baseX:ct(-.35),frontX:Math.max(Dt+.22,_e,j),lowFace:_e,logoFace:j,cantFace:Be,wingFace:J,blueFace:Te,doorX:Rt,doorZ:dt,doorZ0:ve,doorZ1:nt,z0:Ae(-1,0),z1:Ae(1,0),leftBlockZ:et(9.5)}})(),st=We-.06,zt=E+1.35;return _t(n,zt-st,.45,Ne(1,a-1)-Ne(-1,a-1)+1,(st+zt)/2,v+.15,(Ne(1,a-1)+Ne(-1,a-1))/2,F),{entry:{side:"left",x:We,z:Se,halfWidth:Ce,frontZ:h,approach:{x:ot-f(6.6),z:Se,yaw:-Math.PI/2}},entranceLayout:{westX:ot,blueX:ae,recessStart:De,recessEnd:ce,blueStart:b,doorX:We,doorZ:Se,halfWidth:Ce},rightBoundary:E+.7,obstacles:le,rear:ft,setDoorOpen:G}}function Fh({shell:i,envelope:e,roof:t,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const o of[i,e])o.traverse(a=>{a.isMesh&&a.userData.originalMaterial&&(a.material=s==="transparente"?a.userData.ghostMaterial:a.userData.originalMaterial)});i.visible=s!=="estructura",e.visible=s!=="estructura",n.visible=s!=="exterior",t.visible=!!r&&s!=="estructura"}function Dx(i,e,t){const n=r=>({...r,x0:e(r.x0),x1:e(r.x1),z0:t(r.z0),z1:t(r.z1)}),s=r=>({...r,x:e(r.x),xMin:e(r.xMin),xMax:e(r.xMax),zTop:t(r.zTop),zBottom:t(r.zBottom),...r.accessZ===void 0?{}:{z:t(r.z),accessZ:t(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:e(r.x),z:t(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function Hx(i,{width:e=Tc,depth:t=wc,levelHeight:n=v2,levels:s=6,mode:r="exterior",roofVisible:o=!1,facadeColor:a="#988e83",signColor:h="#1251cb"}={}){const u=new At;u.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(u);const{x:l,z:c}=_2(e,t);u.scale.set(1,1,1);const d=G=>G*l,f=G=>G*c,p=Dx(Bi,d,f),v=Kf.map(G=>({...G,x0:d(G.x0),x1:d(G.x1),z0:f(G.z0),z1:f(G.z1)})),x=E2.map(G=>({...G,x:d(G.x),z:f(G.z)})),m=y2.map(G=>({axis:G.axis,x0:d(G.x0),x1:d(G.x1),z0:f(G.z0),z1:f(G.z1)})),S=b2.map(G=>({...G,x:d(G.x),xMin:d(G.xMin),xMax:d(G.xMax),zTop:f(G.zTop),zBottom:f(G.zBottom)})),E=hu.map(G=>({...G,x:d(G.x),xMin:d(G.xMin),xMax:d(G.xMax),z:f(G.z),zTop:f(G.zTop),zBottom:f(G.zBottom),accessZ:f(G.accessZ)})),y=E[0],F=S2.map(G=>({...G,x0:d(G.x0),x1:d(G.x1),z0:f(G.z0),z1:f(G.z1)})),L=new At;L.name="Fachada",u.add(L);const q=new At;q.name="Soportes inclinados visibles",u.add(q);const U=new At;U.name="Muros envolventes",u.add(U);const A=new At;A.name="Losas esquemáticas (no verificadas)",u.add(A);const R=new At;R.name="Azotea",u.add(R);const Z=new At;Z.name="Acceso y entorno referencial",u.add(Z);const te=Gt(h,.48),re=new Kn({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:Kt}),fe=n*s,le={left:d(-13.02*56/34),right:d(14.48*56/34),back:f(-8.7*38/20),front:f(8.7*38/20)},Me=Math.max(t/2-2.2,le.front+.2),ke=Math.min(-t/2+1.16,le.back-.2),pe=Px({shell:L,envelope:U,structure:q,roof:R,width:e,depth:t,levelHeight:n,levels:s,front:Me,back:ke,walkBounds:le,facadeColor:a,signColor:h}),Ae=new rn({color:16777215,roughness:.82,map:Rx()}),Ne=Gt(5268851,.58,.26),Je=Gt(15001835,.63),Ie=Gt(15921386,.88),We=Gt(16317179,.43),ot=Gt(9727050,.77);Gt(4685223,.73);const De=Gt(5465979,.34,.62),ce=new At;ce.name="Dos escaleras · comunicación vertical",A.add(ce);const ue=new At;ue.name="Ascensor didáctico · cabina y puertas",A.add(ue);const Le=[],Se=Array.from({length:s},()=>[]),Ce=.12,at=n-.17,Tt=[...S.map(G=>({x0:G.xMin,x1:G.xMax,z0:G.zTop,z1:G.zBottom})),...E.map(G=>({x0:G.xMin,x1:G.xMax,z0:G.zTop,z1:G.zBottom}))];function $(G,me){const ie=p.atrium,Ve={x0:ie.x0,x1:ie.x1,z0:ie.z0,z1:ie.z1},b=me?[...Tt,Ve,...Math.abs(G-n)<.001?p.stairs.map(P=>({x0:P.xMin,x1:P.xMax,z0:P.zTop,z1:P.zBottom})):[]]:[],z=[le.left,le.right,...me?b.flatMap(P=>[P.x0,P.x1]):[]].sort((P,B)=>P-B),H=[le.back,le.front,...me?b.flatMap(P=>[P.z0,P.z1]):[]].sort((P,B)=>P-B);for(let P=0;P<z.length-1;P++)for(let B=0;B<H.length-1;B++){const se=z[P],Q=z[P+1],ae=H[B],g=H[B+1],_=(se+Q)/2,T=(ae+g)/2;me&&b.some(D=>_>D.x0&&_<D.x1&&T>D.z0&&T<D.z1)||Q-se<.01||g-ae<.01||_t(A,Q-se,.15,g-ae,_,G,(ae+g)/2,Ae,!1)}}const Fe=(G,me,ie,Ve,b,z=at)=>{Ve-ie>.04&&_t(G,Ce,z,Ve-ie,me,b+z/2,(ie+Ve)/2,Ie,!1)},Ee=(G,me,ie,Ve,b,z=at)=>{Ve-ie>.04&&_t(G,Ve-ie,z,Ce,(ie+Ve)/2,b+z/2,me,Ie,!1)};function be(G,me="#24527a"){const ie=document.createElement("canvas");ie.width=1024,ie.height=192;const Ve=ie.getContext("2d");Ve.fillStyle=me,Ve.fillRect(0,0,ie.width,ie.height),Ve.fillStyle="#fff",Ve.textAlign="center",Ve.textBaseline="middle",Ve.font="bold 79px Arial",Ve.fillText(G,512,96,996);const b=new Tn(ie);return b.colorSpace=nn,new bn({map:b,side:Kt})}function Pe(G,me,ie,Ve,b=2.7,z="#24527a",H=.06){const P=new Ye(new vn(b,.36),be(me,z));P.rotation.x=-Math.PI/2,P.position.set(ie,H,Ve),G.add(P)}function Oe(G,me,ie,Ve){const b=.72*l,z=2*b-.04,H=new At;H.position.set(me.x-b+.02,Ve,me.z),G.add(H),_t(H,z,2.4,.052,z/2,1.22,0,me.kind==="bathroom"?Ie:re,!1),_t(H,.04,2.4,.07,z-.02,1.22,0,De,!1),Le.push({floor:ie,id:me.id,label:me.label,x:me.x,z:me.z,side:"z",pivot:H,rotation:(me.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:b}),Ee(G,me.z,me.x-b,me.x+b,Ve+2.44,Math.max(.05,at-2.44))}function He(G,me,ie,Ve,b,z){const H=z("#506573",.58,.26);function P(B,se,Q,ae){b(G,B,1.05,se,Q,Ve+.6,ae,H,!1),ie.push({x0:Q-B/2,x1:Q+B/2,z0:ae-se/2,z1:ae+se/2})}for(const B of me){for(const se of[B.xMin-.07,B.xMax+.07])P(.1,B.zBottom-B.zTop,se,(B.zTop+B.zBottom)/2);P(B.xMax-B.xMin+.2,.1,B.x,B.zBottom+.07)}}function Qe(G,me,ie,Ve,b,z,H,P,B){const se=P("#f7f8f4",.34),Q=P("#b8d7db",.67),ae=P("#e0e7e8",.81),g=P("#7a8994",.45,.35);function _(T,D,V,N,X,W,ne){H(G,T,D,V,N,b+X,W,ne,!1),Ve.push({x0:N-T/2,x1:N+T/2,z0:W-V/2,z1:W+V/2})}for(const T of me){const D=(T.x0+T.x1)/2,V=(T.z0+T.z1)/2,N=T.x1-T.x0,X=T.z1-T.z0,W=T.side==="upper"?-1:1,ne=W<0?T.z0:T.z1;H(G,N-.16,.018,X-.16,D,b+.09,V,Q,!1),B(G,T.label,D,V,Math.min(N-.3,3.2),"#17677b",b+.113);const xe=ne-W*.83;for(const we of[-N*.24,N*.24]){const Ge=D+we;_(.48,.39,.66,Ge,.25,xe,se),_(.48,.44,.22,Ge,.65,xe+W*.25,se),H(G,.44,.045,.46,Ge,b+.48,xe-W*.05,se,!1)}_(.1,2.02,Math.min(2,X*.27),D,1.02,ne-W*Math.min(1,X*.135),ae);for(const we of[V-.55,V+.55]){const Ge=T.x0+.43;_(.64,.1,.78,Ge,.82,we,se),_(.28,.65,.26,Ge,.41,we,se),H(G,.045,.19,.045,Ge-.16,b+.96,we,g,!1)}H(G,.035,.8,1.65,T.x0+.07,b+1.49,V,g,!1)}for(const T of ie){for(const D of[T.xMin-.075,T.xMax+.075])_(.12,z-.17,T.zBottom-T.zTop,D,(z-.17)/2,(T.zTop+T.zBottom)/2,ae);B(G,T.name,T.x,T.zBottom+.85,3.25,"#20684b",b+.101),B(G,"ESCALERA / SALIDA",T.x,T.zTop-.85,3.1,"#20684b",b+.101)}}for(let G=0;G<s;G++){const me=G*n;$(me,G!==0);const ie=new At;ie.name=`Planta ${G+1} · salas, pasillos, dos escaleras y ascensor`,A.add(ie);const Ve=G===0?p.rooms:v,b=G===0?p.bathrooms:F,z=G===0?p.stairs:S,H=G===0?p.elevators:E;for(const P of G===0?p.walls:m)P.axis==="z"?Ee(ie,P.z0,P.x0,P.x1,me):Fe(ie,P.x0,P.z0,P.z1,me),Se[G].push({x0:Math.min(P.x0,P.x1)-.11,x1:Math.max(P.x0,P.x1)+.11,z0:Math.min(P.z0,P.z1)-.11,z1:Math.max(P.z0,P.z1)+.11});for(const P of H)Se[G].push({x0:P.xMin-.12,x1:P.xMin+.12,z0:P.zTop-.12,z1:P.zBottom+.12},{x0:P.xMax-.12,x1:P.xMax+.12,z0:P.zTop-.12,z1:P.zBottom+.12},{x0:P.xMin-.12,x1:P.xMax+.12,z0:P.zTop-.12,z1:P.zTop+.12},{x0:P.xMin-.12,x1:P.xMax+.12,z0:P.zBottom-.12,z1:P.zBottom+.12});for(const P of G===0?p.doors:x)Oe(ie,P,G,me);G!==0&&Qe(ie,b,z,Se[G],me,n,_t,Gt,Pe);for(const P of Ve){const B=(P.x0+P.x1)/2,se=(P.z0+P.z1)/2;if(G!==0&&Pe(ie,`${G+1} · ${P.label}`,B,se,Math.min(2.8,P.x1-P.x0-.2),"#2e5680",me+.09),P.pcs){const Q=B+(P.side==="lower"?-1.7*l:0),ae=P.z0+.75;_t(ie,Math.min(1.6,P.x1-P.x0-.22),.8,.07,Q,me+1.69,P.z0+.18,We,!1),_t(ie,1.05,.08,.56,Q,me+.78,ae,ot);for(const g of[-.44,.44])_t(ie,.07,.74,.45,Q+g,me+.39,ae,ot,!1);Se[G].push({x0:Q-.525,x1:Q+.525,z0:ae-.28,z1:ae+.28})}}G!==0&&Pe(ie,"GALERÍA · PISO "+(G+1),0,f(5.55),4.1,"#246a61",me+.092),G===1&&He(ie,p.stairs,Se[G],me,_t,Gt);for(const P of H){Pe(ie,P.id.toUpperCase(),P.x,P.accessZ+.2,1.85,"#126f7a",me+.075);const B=new Ye(new vn(1.65,.4),be(P.id.toUpperCase()+" · "+(G+1),"#125b71"));B.position.set(P.x,me+2.9,P.zBottom+.08),ie.add(B)}}A2({parent:A,levelHeight:n,levels:s,X:d,Z:f,floorWallBoxes:Se,put:_t,mat:Gt});for(const[G,me,ie]of[...p.stairs.map(Ve=>[Ve,0,Math.min(1,s-1)]),...S.map(Ve=>[Ve,1,s-1])]){const b=(G.zBottom-G.zTop)/21;for(let z=me;z<ie;z++)for(let H=0;H<21;H++){const P=(H+1)*n/21,B=G.zBottom-(H+.5)*b;if(_t(ce,G.xMax-G.xMin-.16,.13,b+.02,G.x,z*n+P-.06,B,Je,!1),H%4===0)for(const se of[G.xMin+.1,G.xMax-.1])Ei(ce,[se,z*n+P+.06,B],[se,z*n+P+1.03,B],.019,Ne)}for(let z=me;z<ie;z++)for(const H of[G.xMin+.1,G.xMax-.1])Ei(ce,[H,z*n+1.11,G.zBottom],[H,(z+1)*n+1.11,G.zTop],.03,Ne)}for(const[G,me,ie]of[...p.elevators.map(Ve=>[Ve,0,1]),...E.map(Ve=>[Ve,1,s])]){if(ie<=me)continue;const Ve=(ie-me)*n,b=(me+ie)*n/2;for(const z of[G.xMin,G.xMax])_t(ue,.11,Ve,G.zBottom-G.zTop,z,b,(G.zBottom+G.zTop)/2,De,!1);_t(ue,G.xMax-G.xMin,Ve,.11,G.x,b,G.zTop,De,!1);for(let z=me;z<ie;z++){const H=z*n;for(const P of[G.x-.5,G.x+.5])_t(ue,.96,2.48,.07,P,H+1.28,G.zBottom,re,!1);_t(ue,G.xMax-G.xMin,.12,.08,G.x,H+2.57,G.zBottom,De,!1),_t(ue,.14,.38,.1,G.xMax+.12,H+1.35,G.zBottom+.22,te,!1)}}function gt(G,me,ie){const Ve=Le.find(b=>b.floor===G&&b.id===me);return Ve?(Ve.open=!!ie,Ve.pivot.rotation.y=Ve.open?Ve.rotation:0,!0):!1}const St=S,k=y,C={left:d(-8.7*56/34),right:d(8.45*56/34),back:f(-3.15*38/20),front:f(2.3*38/20)},de=U2(Z,{width:e,depth:t*1.14,signColor:h,entrance:pe.entranceLayout,buildingObstacles:pe.obstacles,rear:pe.rear});for(const G of[L,U])G.traverse(me=>{if(me.isMesh&&me.material){if(me.position.y>fe+.45)return;me.userData.originalMaterial=me.material;const ie=me.material.clone();ie.transparent=!0,ie.opacity=.2,ie.depthWrite=!1,me.userData.ghostMaterial=ie}});return Fh({shell:L,envelope:U,roof:R,interior:A,mode:r,roofVisible:o}),{root:u,roof:R,shell:L,envelope:U,interior:A,structure:q,environment:Z,campus:de,footprint:{left:le.left,right:pe.rightBoundary,back:ke,front:Me},classroomDoors:Le,setClassroomDoorOpen:gt,classroomBounds:C,scaleX:l,scaleZ:c,width:e,depth:t,setDoorOpen:pe.setDoorOpen,entry:pe.entry,stairs:St[1],staircases:St,elevator:k,elevators:E,rooms:v,bathrooms:F,ground:p,roomsByFloor:G=>G===0?p.rooms:v,stairsByFloor:G=>G===0?p.stairs:G===1?[...p.stairs,...S]:S,elevatorsByFloor:G=>G===0?p.elevators:E,firstFloorWalls:Se[0],floorWallBoxes:Se,firstFloorIsEV52:!0,walkBounds:{left:le.left,right:le.right,back:le.back,front:le.front},setMode(G,me){Fh({shell:L,envelope:U,roof:R,interior:A,mode:G,roofVisible:me})}}}export{_2 as $,tl as A,xi as B,Et as C,Cp as D,$d as E,Qc as F,At as G,wp as H,oi as I,Is as J,Jn as K,Ic as L,Kn as M,bi as N,Gi as O,$n as P,vl as Q,Pp as R,bf as S,Kr as T,Tn as U,K as V,g2 as W,bn as X,xn as Y,Qt as Z,Fn as _,Pc as a,Ix as a0,w2 as a1,ln as a2,io as a3,ml as a4,is as a5,nu as a6,x2 as a7,kx as a8,Ux as a9,Rf as aa,qd as ab,wf as ac,Bi as ad,Kf as ae,gu as af,Ox as ag,ad as ah,ld as ai,od as aj,Uh as ak,Lx as al,Cx as am,Ax as an,bx as ao,Fx as ap,cu as aq,Up as ar,cd as as,ud as at,xr as au,Dp as av,to as aw,ri as ax,nn as b,ns as c,Kt as d,hr as e,v2 as f,wc as g,Tc as h,qe as i,zx as j,Nx as k,Xf as l,Gx as m,rn as n,Ye as o,Lp as p,Bx as q,Vx as r,Ht as s,Rn as t,Cf as u,eu as v,vn as w,Ip as x,Hx as y,dr as z};
