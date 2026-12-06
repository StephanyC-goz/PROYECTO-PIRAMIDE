/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cd={ROTATE:0,DOLLY:1,PAN:2},ud={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Oh=0,pc=1,Bh=2,Cc=1,Pc=2,Ui=3,Oi=0,Fn=1,on=2,zn=0,As=1,ia=2,mc=3,gc=4,Dc=5,mi=100,kh=101,Vh=102,Gh=103,Hh=104,ir=200,Wh=201,Xh=202,qh=203,sa=204,ra=205,oa=206,jh=207,aa=208,Yh=209,Zh=210,Jh=211,$h=212,Kh=213,Qh=214,la=0,ca=1,ua=2,Cs=3,ha=4,fa=5,da=6,pa=7,nl=0,ef=1,tf=2,$i=0,Ic=1,Lc=2,Uc=3,il=4,zc=5,Nc=6,Fc=7,Oc=300,Ps=301,Ds=302,Wr=303,ma=304,eo=306,Wn=1e3,us=1001,ga=1002,Xn=1003,nf=1004,Ur=1005,ui=1006,Qo=1007,Zi=1008,xi=1009,Bc=1010,kc=1011,hr=1012,sl=1013,hs=1014,gi=1015,hi=1016,rl=1017,ol=1018,Is=1020,Vc=35902,Gc=35899,Hc=1021,Wc=1022,Qn=1023,fr=1026,Ls=1027,al=1028,ll=1029,Xc=1030,cl=1031,ul=1033,Fr=33776,Or=33777,Br=33778,kr=33779,xa=35840,va=35841,_a=35842,Ma=35843,Sa=36196,ya=37492,ba=37496,Ea=37808,Ta=37809,wa=37810,Aa=37811,Ra=37812,Ca=37813,Pa=37814,Da=37815,Ia=37816,La=37817,Ua=37818,za=37819,Na=37820,Fa=37821,Oa=36492,Ba=36494,ka=36495,Va=36283,Ga=36284,Ha=36285,Wa=36286,sf=3200,rf=3201,to=0,of=1,Yi="",un="srgb",fs="srgb-linear",Xr="linear",hn="srgb",bs=7680,xc=519,af=512,lf=513,cf=514,qc=515,uf=516,hf=517,ff=518,df=519,Xa=35044,pf=35048,vc="300 es",Ri=2e3,qr=2001;class ds{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Su=1234567;const or=Math.PI/180,jr=180/Math.PI;function Fi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[t&63|128]+Gn[t>>8&255]+"-"+Gn[t>>16&255]+Gn[t>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function Zt(i,e,t){return Math.max(e,Math.min(t,i))}function jc(i,e){return(i%e+e)%e}function hd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function fd(i,e,t){return i!==e?(t-i)/(e-i):0}function Vr(i,e,t){return(1-t)*i+t*e}function dd(i,e,t,n){return Vr(i,e,1-Math.exp(-t*n))}function pd(i,e=1){return e-Math.abs(jc(i,e*2)-e)}function md(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function gd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function vd(i,e){return i+Math.random()*(e-i)}function _d(i){return i*(.5-Math.random())}function Md(i){i!==void 0&&(Su=i);let e=Su+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sd(i){return i*or}function yd(i){return i*jr}function bd(i){return(i&i-1)===0&&i!==0}function Ed(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Td(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wd(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),h=o(t/2),u=r((e+n)/2),l=o((e+n)/2),c=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*l,h*c,h*d,a*u);break;case"YZY":i.set(h*d,a*l,h*c,a*u);break;case"ZXZ":i.set(h*c,h*d,a*l,a*u);break;case"XZX":i.set(a*l,h*p,h*f,a*u);break;case"YXY":i.set(h*f,a*l,h*p,a*u);break;case"ZYZ":i.set(h*p,h*f,a*l,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ti(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const dr={DEG2RAD:or,RAD2DEG:jr,generateUUID:Fi,clamp:Zt,euclideanModulo:jc,mapLinear:hd,inverseLerp:fd,lerp:Vr,damp:dd,pingpong:pd,smoothstep:md,smootherstep:gd,randInt:xd,randFloat:vd,randFloatSpread:_d,seededRandom:Md,degToRad:Sd,radToDeg:yd,isPowerOfTwo:bd,ceilPowerOfTwo:Ed,floorPowerOfTwo:Td,setQuaternionFromProperEuler:wd,normalize:pn,denormalize:Ti};class Ye{constructor(e=0,t=0){Ye.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Zt(this.x,e.x,t.x),this.y=Zt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Zt(this.x,e,t),this.y=Zt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _r{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let h=n[s+0],u=n[s+1],l=n[s+2],c=n[s+3];const d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(a===0){e[t+0]=h,e[t+1]=u,e[t+2]=l,e[t+3]=c;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=v;return}if(c!==v||h!==d||u!==f||l!==p){let x=1-a;const m=h*d+u*f+l*p+c*v,S=m>=0?1:-1,E=1-m*m;if(E>Number.EPSILON){const F=Math.sqrt(E),I=Math.atan2(F,m*S);x=Math.sin(x*I)/F,a=Math.sin(a*I)/F}const y=a*S;if(h=h*x+d*y,u=u*x+f*y,l=l*x+p*y,c=c*x+v*y,x===1-a){const F=1/Math.sqrt(h*h+u*u+l*l+c*c);h*=F,u*=F,l*=F,c*=F}}e[t]=h,e[t+1]=u,e[t+2]=l,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],h=n[s+1],u=n[s+2],l=n[s+3],c=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+l*c+h*f-u*d,e[t+1]=h*p+l*d+u*c-a*f,e[t+2]=u*p+l*f+a*d-h*c,e[t+3]=l*p-a*c-h*d-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,h=Math.sin,u=a(n/2),l=a(s/2),c=a(r/2),d=h(n/2),f=h(s/2),p=h(r/2);switch(o){case"XYZ":this._x=d*l*c+u*f*p,this._y=u*f*c-d*l*p,this._z=u*l*p+d*f*c,this._w=u*l*c-d*f*p;break;case"YXZ":this._x=d*l*c+u*f*p,this._y=u*f*c-d*l*p,this._z=u*l*p-d*f*c,this._w=u*l*c+d*f*p;break;case"ZXY":this._x=d*l*c-u*f*p,this._y=u*f*c+d*l*p,this._z=u*l*p+d*f*c,this._w=u*l*c-d*f*p;break;case"ZYX":this._x=d*l*c-u*f*p,this._y=u*f*c+d*l*p,this._z=u*l*p-d*f*c,this._w=u*l*c+d*f*p;break;case"YZX":this._x=d*l*c+u*f*p,this._y=u*f*c+d*l*p,this._z=u*l*p-d*f*c,this._w=u*l*c-d*f*p;break;case"XZY":this._x=d*l*c-u*f*p,this._y=u*f*c-d*l*p,this._z=u*l*p+d*f*c,this._w=u*l*c+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],h=t[9],u=t[2],l=t[6],c=t[10],d=n+a+c;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(l-h)*f,this._y=(r-u)*f,this._z=(o-s)*f}else if(n>a&&n>c){const f=2*Math.sqrt(1+n-a-c);this._w=(l-h)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+u)/f}else if(a>c){const f=2*Math.sqrt(1+a-n-c);this._w=(r-u)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(h+l)/f}else{const f=2*Math.sqrt(1+c-n-a);this._w=(o-s)/f,this._x=(r+u)/f,this._y=(h+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Zt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,h=t._y,u=t._z,l=t._w;return this._x=n*l+o*a+s*u-r*h,this._y=s*l+o*h+r*a-n*u,this._z=r*l+o*u+n*h-s*a,this._w=o*l-n*a-s*h-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const h=1-a*a;if(h<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const u=Math.sqrt(h),l=Math.atan2(u,a),c=Math.sin((1-t)*l)/u,d=Math.sin(t*l)/u;return this._w=o*c+this._w*d,this._x=n*c+this._x*d,this._y=s*c+this._y*d,this._z=r*c+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(e=0,t=0,n=0){J.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,h=e.w,u=2*(o*s-a*n),l=2*(a*t-r*s),c=2*(r*n-o*t);return this.x=t+h*u+o*c-a*l,this.y=n+h*l+a*u-r*c,this.z=s+h*c+r*l-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Zt(this.x,e.x,t.x),this.y=Zt(this.y,e.y,t.y),this.z=Zt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Zt(this.x,e,t),this.y=Zt(this.y,e,t),this.z=Zt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,h=t.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tl.copy(this).projectOnVector(e),this.sub(Tl)}reflect(e){return this.sub(Tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Tl=new J,yu=new _r;class qt{constructor(e,t,n,s,r,o,a,h,u){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,u)}set(e,t,n,s,r,o,a,h,u){const l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=h,l[6]=n,l[7]=o,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],h=n[6],u=n[1],l=n[4],c=n[7],d=n[2],f=n[5],p=n[8],v=s[0],x=s[3],m=s[6],S=s[1],E=s[4],y=s[7],F=s[2],I=s[5],q=s[8];return r[0]=o*v+a*S+h*F,r[3]=o*x+a*E+h*I,r[6]=o*m+a*y+h*q,r[1]=u*v+l*S+c*F,r[4]=u*x+l*E+c*I,r[7]=u*m+l*y+c*q,r[2]=d*v+f*S+p*F,r[5]=d*x+f*E+p*I,r[8]=d*m+f*y+p*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],l=e[8];return t*o*l-t*a*u-n*r*l+n*a*h+s*r*u-s*o*h}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],l=e[8],c=l*o-a*u,d=a*h-l*r,f=u*r-o*h,p=t*c+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=c*v,e[1]=(s*u-l*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(l*t-s*h)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*h-u*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*o+u*a)+o+e,-s*u,s*h,-s*(-u*o+h*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(wl.makeScale(e,t)),this}rotate(e){return this.premultiply(wl.makeRotation(-e)),this}translate(e,t){return this.premultiply(wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wl=new qt;function mf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gf(){const i=qa("canvas");return i.style.display="block",i}const bu={};function Yr(i){i in bu||(bu[i]=!0,console.warn(i))}function Ad(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Eu=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tu=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rd(){const i={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===hn&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===hn&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fs]:{primaries:e,whitePoint:n,transfer:Xr,toXYZ:Eu,fromXYZ:Tu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:hn,toXYZ:Eu,fromXYZ:Tu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}const nn=Rd();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Os;class xf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Os===void 0&&(Os=qa("canvas")),Os.width=e.width,Os.height=e.height;const s=Os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ki(t[n]/255)*255):t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Cd=0;class hl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Al(s[o].image)):r.push(Al(s[o]))}else r=Al(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pd=0;const Rl=new J;class On extends ds{constructor(e=On.DEFAULT_IMAGE,t=On.DEFAULT_MAPPING,n=us,s=us,r=ui,o=Zi,a=Qn,h=xi,u=On.DEFAULT_ANISOTROPY,l=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Fi(),this.name="",this.source=new hl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wn:e.x=e.x-Math.floor(e.x);break;case us:e.x=e.x<0?0:1;break;case ga:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wn:e.y=e.y-Math.floor(e.y);break;case us:e.y=e.y<0?0:1;break;case ga:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Oc;On.DEFAULT_ANISOTROPY=1;class mn{constructor(e=0,t=0,n=0,s=1){mn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const h=e.elements,u=h[0],l=h[4],c=h[8],d=h[1],f=h[5],p=h[9],v=h[2],x=h[6],m=h[10];if(Math.abs(l-d)<.01&&Math.abs(c-v)<.01&&Math.abs(p-x)<.01){if(Math.abs(l+d)<.1&&Math.abs(c+v)<.1&&Math.abs(p+x)<.1&&Math.abs(u+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(u+1)/2,y=(f+1)/2,F=(m+1)/2,I=(l+d)/4,q=(c+v)/4,z=(p+x)/4;return E>y&&E>F?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=I/n,r=q/n):y>F?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=I/s,r=z/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=q/r,s=z/r),this.set(n,s,r,t),this}let S=Math.sqrt((x-p)*(x-p)+(c-v)*(c-v)+(d-l)*(d-l));return Math.abs(S)<.001&&(S=1),this.x=(x-p)/S,this.y=(c-v)/S,this.z=(d-l)/S,this.w=Math.acos((u+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Zt(this.x,e.x,t.x),this.y=Zt(this.y,e.y,t.y),this.z=Zt(this.z,e.z,t.z),this.w=Zt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Zt(this.x,e,t),this.y=Zt(this.y,e,t),this.z=Zt(this.z,e,t),this.w=Zt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vf extends ds{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mn(0,0,e,t),this.scissorTest=!1,this.viewport=new mn(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new On(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new hl(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jn extends vf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Yc extends On{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _f extends On{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pi{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mi):Mi.fromBufferAttribute(r,o),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(e.matrixWorld),this.union(uo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(br),ho.subVectors(this.max,br),Bs.subVectors(e.a,br),ks.subVectors(e.b,br),Vs.subVectors(e.c,br),es.subVectors(ks,Bs),ts.subVectors(Vs,ks),gs.subVectors(Bs,Vs);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-gs.z,gs.y,es.z,0,-es.x,ts.z,0,-ts.x,gs.z,0,-gs.x,-es.y,es.x,0,-ts.y,ts.x,0,-gs.y,gs.x,0];return!Cl(t,Bs,ks,Vs,ho)||(t=[1,0,0,0,1,0,0,0,1],!Cl(t,Bs,ks,Vs,ho))?!1:(fo.crossVectors(es,ts),t=[fo.x,fo.y,fo.z],Cl(t,Bs,ks,Vs,ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ki=[new J,new J,new J,new J,new J,new J,new J,new J],Mi=new J,uo=new Pi,Bs=new J,ks=new J,Vs=new J,es=new J,ts=new J,gs=new J,br=new J,ho=new J,fo=new J,xs=new J;function Cl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xs.fromArray(i,r);const a=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),h=e.dot(xs),u=t.dot(xs),l=n.dot(xs);if(Math.max(-Math.max(h,u,l),Math.min(h,u,l))>a)return!1}return!0}const Dd=new Pi,Er=new J,Pl=new J;class ps{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Dd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Er.subVectors(e,this.center);const t=Er.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Er.copy(e.center).add(Pl)),this.expandByPoint(Er.copy(e.center).sub(Pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Vi=new J,Dl=new J,po=new J,ns=new J,Il=new J,mo=new J,Ll=new J;class no{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Dl.copy(e).add(t).multiplyScalar(.5),po.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(Dl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(po),a=ns.dot(this.direction),h=-ns.dot(po),u=ns.lengthSq(),l=Math.abs(1-o*o);let c,d,f,p;if(l>0)if(c=o*h-a,d=o*a-h,p=r*l,c>=0)if(d>=-p)if(d<=p){const v=1/l;c*=v,d*=v,f=c*(c+o*d+2*a)+d*(o*c+d+2*h)+u}else d=r,c=Math.max(0,-(o*d+a)),f=-c*c+d*(d+2*h)+u;else d=-r,c=Math.max(0,-(o*d+a)),f=-c*c+d*(d+2*h)+u;else d<=-p?(c=Math.max(0,-(-o*r+a)),d=c>0?-r:Math.min(Math.max(-r,-h),r),f=-c*c+d*(d+2*h)+u):d<=p?(c=0,d=Math.min(Math.max(-r,-h),r),f=d*(d+2*h)+u):(c=Math.max(0,-(o*r+a)),d=c>0?r:Math.min(Math.max(-r,-h),r),f=-c*c+d*(d+2*h)+u);else d=o>0?-r:r,c=Math.max(0,-(o*d+a)),f=-c*c+d*(d+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(Dl).addScaledVector(po,d),f}intersectSphere(e,t){Vi.subVectors(e.center,this.origin);const n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,h;const u=1/this.direction.x,l=1/this.direction.y,c=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),l>=0?(r=(e.min.y-d.y)*l,o=(e.max.y-d.y)*l):(r=(e.max.y-d.y)*l,o=(e.min.y-d.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),c>=0?(a=(e.min.z-d.z)*c,h=(e.max.z-d.z)*c):(a=(e.max.z-d.z)*c,h=(e.min.z-d.z)*c),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,n,s,r){Il.subVectors(t,e),mo.subVectors(n,e),Ll.crossVectors(Il,mo);let o=this.direction.dot(Ll),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,e);const h=a*this.direction.dot(mo.crossVectors(ns,mo));if(h<0)return null;const u=a*this.direction.dot(Il.cross(ns));if(u<0||h+u>o)return null;const l=-a*ns.dot(Ll);return l<0?null:this.at(l/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tn{constructor(e,t,n,s,r,o,a,h,u,l,c,d,f,p,v,x){tn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,u,l,c,d,f,p,v,x)}set(e,t,n,s,r,o,a,h,u,l,c,d,f,p,v,x){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=h,m[2]=u,m[6]=l,m[10]=c,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tn().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Gs.setFromMatrixColumn(e,0).length(),r=1/Gs.setFromMatrixColumn(e,1).length(),o=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),u=Math.sin(s),l=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){const d=o*l,f=o*c,p=a*l,v=a*c;t[0]=h*l,t[4]=-h*c,t[8]=u,t[1]=f+p*u,t[5]=d-v*u,t[9]=-a*h,t[2]=v-d*u,t[6]=p+f*u,t[10]=o*h}else if(e.order==="YXZ"){const d=h*l,f=h*c,p=u*l,v=u*c;t[0]=d+v*a,t[4]=p*a-f,t[8]=o*u,t[1]=o*c,t[5]=o*l,t[9]=-a,t[2]=f*a-p,t[6]=v+d*a,t[10]=o*h}else if(e.order==="ZXY"){const d=h*l,f=h*c,p=u*l,v=u*c;t[0]=d-v*a,t[4]=-o*c,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*l,t[9]=v-d*a,t[2]=-o*u,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){const d=o*l,f=o*c,p=a*l,v=a*c;t[0]=h*l,t[4]=p*u-f,t[8]=d*u+v,t[1]=h*c,t[5]=v*u+d,t[9]=f*u-p,t[2]=-u,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){const d=o*h,f=o*u,p=a*h,v=a*u;t[0]=h*l,t[4]=v-d*c,t[8]=p*c+f,t[1]=c,t[5]=o*l,t[9]=-a*l,t[2]=-u*l,t[6]=f*c+p,t[10]=d-v*c}else if(e.order==="XZY"){const d=o*h,f=o*u,p=a*h,v=a*u;t[0]=h*l,t[4]=-c,t[8]=u*l,t[1]=d*c+v,t[5]=o*l,t[9]=f*c-p,t[2]=p*c-f,t[6]=a*l,t[10]=v*c+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Id,e,Ld)}lookAt(e,t,n){const s=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),is.crossVectors(n,si),is.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),is.crossVectors(n,si)),is.normalize(),go.crossVectors(si,is),s[0]=is.x,s[4]=go.x,s[8]=si.x,s[1]=is.y,s[5]=go.y,s[9]=si.y,s[2]=is.z,s[6]=go.z,s[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],h=n[8],u=n[12],l=n[1],c=n[5],d=n[9],f=n[13],p=n[2],v=n[6],x=n[10],m=n[14],S=n[3],E=n[7],y=n[11],F=n[15],I=s[0],q=s[4],z=s[8],w=s[12],A=s[1],Y=s[5],ee=s[9],se=s[13],fe=s[2],le=s[6],_e=s[10],Be=s[14],pe=s[3],Re=s[7],ze=s[11],Je=s[15];return r[0]=o*I+a*A+h*fe+u*pe,r[4]=o*q+a*Y+h*le+u*Re,r[8]=o*z+a*ee+h*_e+u*ze,r[12]=o*w+a*se+h*Be+u*Je,r[1]=l*I+c*A+d*fe+f*pe,r[5]=l*q+c*Y+d*le+f*Re,r[9]=l*z+c*ee+d*_e+f*ze,r[13]=l*w+c*se+d*Be+f*Je,r[2]=p*I+v*A+x*fe+m*pe,r[6]=p*q+v*Y+x*le+m*Re,r[10]=p*z+v*ee+x*_e+m*ze,r[14]=p*w+v*se+x*Be+m*Je,r[3]=S*I+E*A+y*fe+F*pe,r[7]=S*q+E*Y+y*le+F*Re,r[11]=S*z+E*ee+y*_e+F*ze,r[15]=S*w+E*se+y*Be+F*Je,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],h=e[9],u=e[13],l=e[2],c=e[6],d=e[10],f=e[14],p=e[3],v=e[7],x=e[11],m=e[15];return p*(+r*h*c-s*u*c-r*a*d+n*u*d+s*a*f-n*h*f)+v*(+t*h*f-t*u*d+r*o*d-s*o*f+s*u*l-r*h*l)+x*(+t*u*c-t*a*f-r*o*c+n*o*f+r*a*l-n*u*l)+m*(-s*a*l-t*h*c+t*a*d+s*o*c-n*o*d+n*h*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],l=e[8],c=e[9],d=e[10],f=e[11],p=e[12],v=e[13],x=e[14],m=e[15],S=c*x*u-v*d*u+v*h*f-a*x*f-c*h*m+a*d*m,E=p*d*u-l*x*u-p*h*f+o*x*f+l*h*m-o*d*m,y=l*v*u-p*c*u+p*a*f-o*v*f-l*a*m+o*c*m,F=p*c*h-l*v*h-p*a*d+o*v*d+l*a*x-o*c*x,I=t*S+n*E+s*y+r*F;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/I;return e[0]=S*q,e[1]=(v*d*r-c*x*r-v*s*f+n*x*f+c*s*m-n*d*m)*q,e[2]=(a*x*r-v*h*r+v*s*u-n*x*u-a*s*m+n*h*m)*q,e[3]=(c*h*r-a*d*r-c*s*u+n*d*u+a*s*f-n*h*f)*q,e[4]=E*q,e[5]=(l*x*r-p*d*r+p*s*f-t*x*f-l*s*m+t*d*m)*q,e[6]=(p*h*r-o*x*r-p*s*u+t*x*u+o*s*m-t*h*m)*q,e[7]=(o*d*r-l*h*r+l*s*u-t*d*u-o*s*f+t*h*f)*q,e[8]=y*q,e[9]=(p*c*r-l*v*r-p*n*f+t*v*f+l*n*m-t*c*m)*q,e[10]=(o*v*r-p*a*r+p*n*u-t*v*u-o*n*m+t*a*m)*q,e[11]=(l*a*r-o*c*r-l*n*u+t*c*u+o*n*f-t*a*f)*q,e[12]=F*q,e[13]=(l*v*s-p*c*s+p*n*d-t*v*d-l*n*x+t*c*x)*q,e[14]=(p*a*s-o*v*s-p*n*h+t*v*h+o*n*x-t*a*x)*q,e[15]=(o*c*s-l*a*s+l*n*h-t*c*h-o*n*d+t*a*d)*q,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,h=e.z,u=r*o,l=r*a;return this.set(u*o+n,u*a-s*h,u*h+s*a,0,u*a+s*h,l*a+n,l*h-s*o,0,u*h-s*a,l*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,h=t._w,u=r+r,l=o+o,c=a+a,d=r*u,f=r*l,p=r*c,v=o*l,x=o*c,m=a*c,S=h*u,E=h*l,y=h*c,F=n.x,I=n.y,q=n.z;return s[0]=(1-(v+m))*F,s[1]=(f+y)*F,s[2]=(p-E)*F,s[3]=0,s[4]=(f-y)*I,s[5]=(1-(d+m))*I,s[6]=(x+S)*I,s[7]=0,s[8]=(p+E)*q,s[9]=(x-S)*q,s[10]=(1-(d+v))*q,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Gs.set(s[0],s[1],s[2]).length();const o=Gs.set(s[4],s[5],s[6]).length(),a=Gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Si.copy(this);const u=1/r,l=1/o,c=1/a;return Si.elements[0]*=u,Si.elements[1]*=u,Si.elements[2]*=u,Si.elements[4]*=l,Si.elements[5]*=l,Si.elements[6]*=l,Si.elements[8]*=c,Si.elements[9]*=c,Si.elements[10]*=c,t.setFromRotationMatrix(Si),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ri,h=!1){const u=this.elements,l=2*r/(t-e),c=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let p,v;if(h)p=r/(o-r),v=o*r/(o-r);else if(a===Ri)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===qr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=c,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ri,h=!1){const u=this.elements,l=2/(t-e),c=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let p,v;if(h)p=1/(o-r),v=o/(o-r);else if(a===Ri)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===qr)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=c,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=p,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Gs=new J,Si=new tn,Id=new J(0,0,0),Ld=new J(1,1,1),is=new J,go=new J,si=new J,wu=new tn,Au=new _r;class vi{constructor(e=0,t=0,n=0,s=vi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],h=s[1],u=s[5],l=s[9],c=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,f),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Zt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Au.setFromEuler(this),this.setFromQuaternion(Au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vi.DEFAULT_ORDER="XYZ";class fl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ud=0;const Ru=new J,Hs=new _r,Gi=new tn,xo=new J,Tr=new J,zd=new J,Nd=new _r,Cu=new J(1,0,0),Pu=new J(0,1,0),Du=new J(0,0,1),Iu={type:"added"},Fd={type:"removed"},Ws={type:"childadded",child:null},Ul={type:"childremoved",child:null};class cn extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const e=new J,t=new vi,n=new _r,s=new J(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tn},normalMatrix:{value:new qt}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(Cu,e)}rotateY(e){return this.rotateOnAxis(Pu,e)}rotateZ(e){return this.rotateOnAxis(Du,e)}translateOnAxis(e,t){return Ru.copy(e).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cu,e)}translateY(e){return this.translateOnAxis(Pu,e)}translateZ(e){return this.translateOnAxis(Du,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xo.copy(e):xo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Tr,xo,this.up):Gi.lookAt(xo,Tr,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Gi),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Iu),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fd),Ul.child=e,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Iu),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,zd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Nd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const h=a.shapes;if(Array.isArray(h))for(let u=0,l=h.length;u<l;u++){const c=h[u];r(e.shapes,c)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let h=0,u=this.material.length;h<u;h++)a.push(r(e.materials,this.material[h]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const h=this.animations[a];s.animations.push(r(e.animations,h))}}if(t){const a=o(e.geometries),h=o(e.materials),u=o(e.textures),l=o(e.images),c=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),l.length>0&&(n.images=l),c.length>0&&(n.shapes=c),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const h=[];for(const u in a){const l=a[u];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}cn.DEFAULT_UP=new J(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yi=new J,Hi=new J,zl=new J,Wi=new J,Xs=new J,qs=new J,Lu=new J,Nl=new J,Fl=new J,Ol=new J,Bl=new mn,kl=new mn,Vl=new mn;class Kn{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yi.subVectors(e,t),s.cross(yi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yi.subVectors(s,t),Hi.subVectors(n,t),zl.subVectors(e,t);const o=yi.dot(yi),a=yi.dot(Hi),h=yi.dot(zl),u=Hi.dot(Hi),l=Hi.dot(zl),c=o*u-a*a;if(c===0)return r.set(0,0,0),null;const d=1/c,f=(u*h-a*l)*d,p=(o*l-a*h)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,s,r,o,a,h){return this.getBarycoord(e,t,n,s,Wi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Wi.x),h.addScaledVector(o,Wi.y),h.addScaledVector(a,Wi.z),h)}static getInterpolatedAttribute(e,t,n,s,r,o){return Bl.setScalar(0),kl.setScalar(0),Vl.setScalar(0),Bl.fromBufferAttribute(e,t),kl.fromBufferAttribute(e,n),Vl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Bl,r.x),o.addScaledVector(kl,r.y),o.addScaledVector(Vl,r.z),o}static isFrontFacing(e,t,n,s){return yi.subVectors(n,t),Hi.subVectors(e,t),yi.cross(Hi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),yi.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Kn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Kn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Kn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Kn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Kn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Xs.subVectors(s,n),qs.subVectors(r,n),Nl.subVectors(e,n);const h=Xs.dot(Nl),u=qs.dot(Nl);if(h<=0&&u<=0)return t.copy(n);Fl.subVectors(e,s);const l=Xs.dot(Fl),c=qs.dot(Fl);if(l>=0&&c<=l)return t.copy(s);const d=h*c-l*u;if(d<=0&&h>=0&&l<=0)return o=h/(h-l),t.copy(n).addScaledVector(Xs,o);Ol.subVectors(e,r);const f=Xs.dot(Ol),p=qs.dot(Ol);if(p>=0&&f<=p)return t.copy(r);const v=f*u-h*p;if(v<=0&&u>=0&&p<=0)return a=u/(u-p),t.copy(n).addScaledVector(qs,a);const x=l*p-f*c;if(x<=0&&c-l>=0&&f-p>=0)return Lu.subVectors(r,s),a=(c-l)/(c-l+(f-p)),t.copy(s).addScaledVector(Lu,a);const m=1/(x+v+d);return o=v*m,a=d*m,t.copy(n).addScaledVector(Xs,o).addScaledVector(qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},vo={h:0,s:0,l:0};function Gl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Rt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nn.workingColorSpace){return this.r=e,this.g=t,this.b=n,nn.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nn.workingColorSpace){if(e=jc(e,1),t=Zt(t,0,1),n=Zt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Gl(o,r,e+1/3),this.g=Gl(o,r,e),this.b=Gl(o,r,e-1/3)}return nn.colorSpaceToWorking(this,s),this}setStyle(e,t=un){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){const n=Mf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return nn.workingToColorSpace(Hn.copy(this),e),Math.round(Zt(Hn.r*255,0,255))*65536+Math.round(Zt(Hn.g*255,0,255))*256+Math.round(Zt(Hn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nn.workingColorSpace){nn.workingToColorSpace(Hn.copy(this),t);const n=Hn.r,s=Hn.g,r=Hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let h,u;const l=(a+o)/2;if(a===o)h=0,u=0;else{const c=o-a;switch(u=l<=.5?c/(o+a):c/(2-o-a),o){case n:h=(s-r)/c+(s<r?6:0);break;case s:h=(r-n)/c+2;break;case r:h=(n-s)/c+4;break}h/=6}return e.h=h,e.s=u,e.l=l,e}getRGB(e,t=nn.workingColorSpace){return nn.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=un){nn.workingToColorSpace(Hn.copy(this),e);const t=Hn.r,n=Hn.g,s=Hn.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(vo);const n=Vr(ss.h,vo.h,t),s=Vr(ss.s,vo.s,t),r=Vr(ss.l,vo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new Rt;Rt.NAMES=Mf;let Od=0;class Di extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=As,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sa,this.blendDst=ra,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(n.blending=this.blending),this.side!==Oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sa&&(n.blendSrc=this.blendSrc),this.blendDst!==ra&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const h=r[a];delete h.metadata,o.push(h)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Nn extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Cn=new J,_o=new Ye;let Bd=0;class Bn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xa,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix3(e),this.setXY(t,_o.x,_o.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix3(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array),s=pn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array),s=pn(s,this.array),r=pn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xa&&(e.usage=this.usage),e}}class Zc extends Bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Jc extends Bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ft extends Bn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let kd=0;const pi=new tn,Hl=new cn,js=new J,ri=new Pi,wr=new Pi,Ln=new J;class Kt extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mf(e)?Jc:Zc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,n){return pi.makeTranslation(e,t,n),this.applyMatrix4(pi),this}scale(e,t,n){return pi.makeScale(e,t,n),this.applyMatrix4(pi),this}lookAt(e){return Hl.lookAt(e),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ft(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Ln.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Ln)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const n=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];wr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ln.addVectors(ri.min,wr.min),ri.expandByPoint(Ln),Ln.addVectors(ri.max,wr.max),ri.expandByPoint(Ln)):(ri.expandByPoint(wr.min),ri.expandByPoint(wr.max))}ri.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ln.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ln));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],h=this.morphTargetsRelative;for(let u=0,l=a.count;u<l;u++)Ln.fromBufferAttribute(a,u),h&&(js.fromBufferAttribute(e,u),Ln.add(js)),s=Math.max(s,n.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],h=[];for(let z=0;z<n.count;z++)a[z]=new J,h[z]=new J;const u=new J,l=new J,c=new J,d=new Ye,f=new Ye,p=new Ye,v=new J,x=new J;function m(z,w,A){u.fromBufferAttribute(n,z),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,A),d.fromBufferAttribute(r,z),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,A),l.sub(u),c.sub(u),f.sub(d),p.sub(d);const Y=1/(f.x*p.y-p.x*f.y);isFinite(Y)&&(v.copy(l).multiplyScalar(p.y).addScaledVector(c,-f.y).multiplyScalar(Y),x.copy(c).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(Y),a[z].add(v),a[w].add(v),a[A].add(v),h[z].add(x),h[w].add(x),h[A].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let z=0,w=S.length;z<w;++z){const A=S[z],Y=A.start,ee=A.count;for(let se=Y,fe=Y+ee;se<fe;se+=3)m(e.getX(se+0),e.getX(se+1),e.getX(se+2))}const E=new J,y=new J,F=new J,I=new J;function q(z){F.fromBufferAttribute(s,z),I.copy(F);const w=a[z];E.copy(w),E.sub(F.multiplyScalar(F.dot(w))).normalize(),y.crossVectors(I,w);const Y=y.dot(h[z])<0?-1:1;o.setXYZW(z,E.x,E.y,E.z,Y)}for(let z=0,w=S.length;z<w;++z){const A=S[z],Y=A.start,ee=A.count;for(let se=Y,fe=Y+ee;se<fe;se+=3)q(e.getX(se+0)),q(e.getX(se+1)),q(e.getX(se+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new J,r=new J,o=new J,a=new J,h=new J,u=new J,l=new J,c=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),v=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,x),l.subVectors(o,r),c.subVectors(s,r),l.cross(c),a.fromBufferAttribute(n,p),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,x),a.add(l),h.add(l),u.add(l),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,h.x,h.y,h.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),l.subVectors(o,r),c.subVectors(s,r),l.cross(c),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ln.fromBufferAttribute(e,t),Ln.normalize(),e.setXYZ(t,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function e(a,h){const u=a.array,l=a.itemSize,c=a.normalized,d=new u.constructor(h.length*l);let f=0,p=0;for(let v=0,x=h.length;v<x;v++){a.isInterleavedBufferAttribute?f=h[v]*a.data.stride+a.offset:f=h[v]*l;for(let m=0;m<l;m++)d[p++]=u[f++]}return new Bn(d,l,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Kt,n=this.index.array,s=this.attributes;for(const a in s){const h=s[a],u=e(h,n);t.setAttribute(a,u)}const r=this.morphAttributes;for(const a in r){const h=[],u=r[a];for(let l=0,c=u.length;l<c;l++){const d=u[l],f=e(d,n);h.push(f)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,h=o.length;a<h;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const u in h)h[u]!==void 0&&(e[u]=h[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const u=n[h];e.data.attributes[h]=u.toJSON(e.data)}const s={};let r=!1;for(const h in this.morphAttributes){const u=this.morphAttributes[h],l=[];for(let c=0,d=u.length;c<d;c++){const f=u[c];l.push(f.toJSON(e.data))}l.length>0&&(s[h]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const u in s){const l=s[u];this.setAttribute(u,l.clone(t))}const r=e.morphAttributes;for(const u in r){const l=[],c=r[u];for(let d=0,f=c.length;d<f;d++)l.push(c[d].clone(t));this.morphAttributes[u]=l}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,l=o.length;u<l;u++){const c=o[u];this.addGroup(c.start,c.count,c.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Uu=new tn,vs=new no,Mo=new ps,zu=new J,So=new J,yo=new J,bo=new J,Wl=new J,Eo=new J,Nu=new J,To=new J;class Xe extends cn{constructor(e=new Kt,t=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Eo.set(0,0,0);for(let h=0,u=r.length;h<u;h++){const l=a[h],c=r[h];l!==0&&(Wl.fromBufferAttribute(c,e),o?Eo.addScaledVector(Wl,l):Eo.addScaledVector(Wl.sub(t),l))}t.add(Eo)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),vs.copy(e.ray).recast(e.near),!(Mo.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Mo,zu)===null||vs.origin.distanceToSquared(zu)>(e.far-e.near)**2))&&(Uu.copy(r).invert(),vs.copy(e.ray).applyMatrix4(Uu),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,c=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const x=d[p],m=o[x.materialIndex],S=Math.max(x.start,f.start),E=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let y=S,F=E;y<F;y+=3){const I=a.getX(y),q=a.getX(y+1),z=a.getX(y+2);s=wo(this,m,e,n,u,l,c,I,q,z),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let x=p,m=v;x<m;x+=3){const S=a.getX(x),E=a.getX(x+1),y=a.getX(x+2);s=wo(this,o,e,n,u,l,c,S,E,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const x=d[p],m=o[x.materialIndex],S=Math.max(x.start,f.start),E=Math.min(h.count,Math.min(x.start+x.count,f.start+f.count));for(let y=S,F=E;y<F;y+=3){const I=y,q=y+1,z=y+2;s=wo(this,m,e,n,u,l,c,I,q,z),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(h.count,f.start+f.count);for(let x=p,m=v;x<m;x+=3){const S=x,E=x+1,y=x+2;s=wo(this,o,e,n,u,l,c,S,E,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}}function Vd(i,e,t,n,s,r,o,a){let h;if(e.side===Fn?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,e.side===Oi,a),h===null)return null;To.copy(a),To.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(To);return u<t.near||u>t.far?null:{distance:u,point:To.clone(),object:i}}function wo(i,e,t,n,s,r,o,a,h,u){i.getVertexPosition(a,So),i.getVertexPosition(h,yo),i.getVertexPosition(u,bo);const l=Vd(i,e,t,n,So,yo,bo,Nu);if(l){const c=new J;Kn.getBarycoord(Nu,So,yo,bo,c),s&&(l.uv=Kn.getInterpolatedAttribute(s,a,h,u,c,new Ye)),r&&(l.uv1=Kn.getInterpolatedAttribute(r,a,h,u,c,new Ye)),o&&(l.normal=Kn.getInterpolatedAttribute(o,a,h,u,c,new J),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const d={a,b:h,c:u,normal:new J,materialIndex:0};Kn.getNormal(So,yo,bo,d.normal),l.face=d,l.barycoord=c}return l}class _i extends Kt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const h=[],u=[],l=[],c=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(c,2));function p(v,x,m,S,E,y,F,I,q,z,w){const A=y/q,Y=F/z,ee=y/2,se=F/2,fe=I/2,le=q+1,_e=z+1;let Be=0,pe=0;const Re=new J;for(let ze=0;ze<_e;ze++){const Je=ze*Y-se;for(let Ie=0;Ie<le;Ie++){const We=Ie*A-ee;Re[v]=We*S,Re[x]=Je*E,Re[m]=fe,u.push(Re.x,Re.y,Re.z),Re[v]=0,Re[x]=0,Re[m]=I>0?1:-1,l.push(Re.x,Re.y,Re.z),c.push(Ie/q),c.push(1-ze/z),Be+=1}}for(let ze=0;ze<z;ze++)for(let Je=0;Je<q;Je++){const Ie=d+Je+le*ze,We=d+Je+le*(ze+1),at=d+(Je+1)+le*(ze+1),De=d+(Je+1)+le*ze;h.push(Ie,We,De),h.push(We,at,De),pe+=6}a.addGroup(f,pe,w),f+=pe,d+=Be}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function pr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Yn(i){const e={};for(let t=0;t<i.length;t++){const n=pr(i[t]);for(const s in n)e[s]=n[s]}return e}function Gd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nn.workingColorSpace}const wi={clone:pr,merge:Yn};var Hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class En extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hd,this.fragmentShader=Wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=Gd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class $c extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const rs=new J,Fu=new Ye,Ou=new Ye;class ci extends $c{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=jr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jr*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,Fu,Ou),t.subVectors(Ou,Fu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(or*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const h=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*n/u,s*=o.width/h,n*=o.height/u}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ys=-90,Zs=1;class yf extends cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ci(Ys,Zs,e,t);s.layers=this.layers,this.add(s);const r=new ci(Ys,Zs,e,t);r.layers=this.layers,this.add(r);const o=new ci(Ys,Zs,e,t);o.layers=this.layers,this.add(o);const a=new ci(Ys,Zs,e,t);a.layers=this.layers,this.add(a);const h=new ci(Ys,Zs,e,t);h.layers=this.layers,this.add(h);const u=new ci(Ys,Zs,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,h]=t;for(const u of t)this.remove(u);if(e===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,h,u,l]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,l),e.setRenderTarget(c,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Kc extends On{constructor(e=[],t=Ps,n,s,r,o,a,h,u,l){super(e,t,n,s,r,o,a,h,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class bf extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Kc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _i(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:zn});r.uniforms.tEquirect.value=t;const o=new Xe(s,r),a=t.minFilter;return t.minFilter===Zi&&(t.minFilter=ui),new yf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Lt extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xd={type:"move"};class ea{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,h=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const v of e.hand.values()){const x=t.getJointPose(v,n),m=this._getHandJoint(u,v);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}const l=u.joints["index-finger-tip"],c=u.joints["thumb-tip"],d=l.position.distanceTo(c.position),f=.02,p=.005;u.inputState.pinching&&d>f+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=f-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xd)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class dl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Rt(e),this.density=t}clone(){return new dl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Qc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Rt(e),this.near=t,this.far=n}clone(){return new Qc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ef extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Tf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xa,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const jn=new J;class Zr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.applyMatrix4(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.applyNormalMatrix(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.transformDirection(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ti(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array),s=pn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array),s=pn(s,this.array),r=pn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Bn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Zr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class wf extends Di{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Js;const Ar=new J,$s=new J,Ks=new J,Qs=new Ye,Rr=new Ye,Af=new tn,Ao=new J,Cr=new J,Ro=new J,Bu=new Ye,Xl=new Ye,ku=new Ye;class qd extends cn{constructor(e=new wf){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new Kt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Tf(t,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new Zr(n,3,0,!1)),Js.setAttribute("uv",new Zr(n,2,3,!1))}this.geometry=Js,this.material=e,this.center=new Ye(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),Af.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-Ks.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Co(Ao.set(-.5,-.5,0),Ks,o,$s,s,r),Co(Cr.set(.5,-.5,0),Ks,o,$s,s,r),Co(Ro.set(.5,.5,0),Ks,o,$s,s,r),Bu.set(0,0),Xl.set(1,0),ku.set(1,1);let a=e.ray.intersectTriangle(Ao,Cr,Ro,!1,Ar);if(a===null&&(Co(Cr.set(-.5,.5,0),Ks,o,$s,s,r),Xl.set(0,1),a=e.ray.intersectTriangle(Ao,Ro,Cr,!1,Ar),a===null))return;const h=e.ray.origin.distanceTo(Ar);h<e.near||h>e.far||t.push({distance:h,point:Ar.clone(),uv:Kn.getInterpolation(Ar,Ao,Cr,Ro,Bu,Xl,ku,new Ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Co(i,e,t,n,s,r){Qs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Rr.x=r*Qs.x-s*Qs.y,Rr.y=s*Qs.x+r*Qs.y):Rr.copy(Qs),i.copy(e),i.x+=Rr.x,i.y+=Rr.y,i.applyMatrix4(Af)}class Mr extends On{constructor(e=null,t=1,n=1,s,r,o,a,h,u=Xn,l=Xn,c,d){super(null,o,a,h,u,l,s,r,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _c extends Bn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const er=new tn,Vu=new tn,Po=[],Gu=new Pi,jd=new tn,Pr=new Xe,Dr=new ps;class wn extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _c(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),Gu.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(Gu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),Dr.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),e.ray.intersectsSphere(Dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),Vu.multiplyMatrices(n,er),Pr.matrixWorld=Vu,Pr.raycast(e,Po);for(let o=0,a=Po.length;o<a;o++){const h=Po[o];h.instanceId=r,h.object=this,t.push(h)}Po.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _c(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mr(new Float32Array(s*this.count),s,this.count,al,gi));const r=this.morphTexture.source.data.data;let o=0;for(let u=0;u<n.length;u++)o+=n[u];const a=this.geometry.morphTargetsRelative?1:1-o,h=s*e;r[h]=a,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ql=new J,Yd=new J,Zd=new qt;class ls{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ql.subVectors(n,t).cross(Yd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ql),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Zd.getNormalMatrix(e),s=this.coplanarPoint(ql).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _s=new ps,Jd=new Ye(.5,.5),Do=new J;class pl{constructor(e=new ls,t=new ls,n=new ls,s=new ls,r=new ls,o=new ls){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ri,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],h=r[2],u=r[3],l=r[4],c=r[5],d=r[6],f=r[7],p=r[8],v=r[9],x=r[10],m=r[11],S=r[12],E=r[13],y=r[14],F=r[15];if(s[0].setComponents(u-o,f-l,m-p,F-S).normalize(),s[1].setComponents(u+o,f+l,m+p,F+S).normalize(),s[2].setComponents(u+a,f+c,m+v,F+E).normalize(),s[3].setComponents(u-a,f-c,m-v,F-E).normalize(),n)s[4].setComponents(h,d,x,y).normalize(),s[5].setComponents(u-h,f-d,m-x,F-y).normalize();else if(s[4].setComponents(u-h,f-d,m-x,F-y).normalize(),t===Ri)s[5].setComponents(u+h,f+d,m+x,F+y).normalize();else if(t===qr)s[5].setComponents(h,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);const t=Jd.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Do.x=s.normal.x>0?e.max.x:e.min.x,Do.y=s.normal.y>0?e.max.y:e.min.y,Do.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Us extends Di{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ja=new J,Ya=new J,Hu=new tn,Ir=new no,Io=new ps,jl=new J,Wu=new J;class Rf extends cn{constructor(e=new Kt,t=new Us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ja.fromBufferAttribute(t,s-1),Ya.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ja.distanceTo(Ya);e.setAttribute("lineDistance",new Ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;Hu.copy(s).invert(),Ir.copy(e.ray).applyMatrix4(Hu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,u=this.isLineSegments?2:1,l=n.index,d=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let v=f,x=p-1;v<x;v+=u){const m=l.getX(v),S=l.getX(v+1),E=Lo(this,e,Ir,h,m,S,v);E&&t.push(E)}if(this.isLineLoop){const v=l.getX(p-1),x=l.getX(f),m=Lo(this,e,Ir,h,v,x,p-1);m&&t.push(m)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=f,x=p-1;v<x;v+=u){const m=Lo(this,e,Ir,h,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){const v=Lo(this,e,Ir,h,p-1,f,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Lo(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(ja.fromBufferAttribute(a,s),Ya.fromBufferAttribute(a,r),t.distanceSqToSegment(ja,Ya,jl,Wu)>n)return;jl.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(jl);if(!(u<e.near||u>e.far))return{distance:u,point:Wu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Xu=new J,qu=new J;class mr extends Rf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Xu.fromBufferAttribute(t,s),qu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xu.distanceTo(qu);e.setAttribute("lineDistance",new Ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class eu extends Di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ju=new tn,Mc=new no,Uo=new ps,zo=new J;class Cf extends cn{constructor(e=new Kt,t=new eu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(s),Uo.radius+=r,e.ray.intersectsSphere(Uo)===!1)return;ju.copy(s).invert(),Mc.copy(e.ray).applyMatrix4(ju);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,u=n.index,c=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,v=f;p<v;p++){const x=u.getX(p);zo.fromBufferAttribute(c,x),Yu(zo,x,h,s,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,v=f;p<v;p++)zo.fromBufferAttribute(c,p),Yu(zo,p,h,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Yu(i,e,t,n,s,r,o){const a=Mc.distanceSqToPoint(i);if(a<t){const h=new J;Mc.closestPointToPoint(i,h),h.applyMatrix4(n);const u=s.ray.origin.distanceTo(h);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Un extends On{constructor(e,t,n,s,r,o,a,h,u){super(e,t,n,s,r,o,a,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ml extends On{constructor(e,t,n=hs,s,r,o,a=Xn,h=Xn,u,l=fr,c=1){if(l!==fr&&l!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:c};super(d,s,r,o,a,h,l,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class tu extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class nu extends Kt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],h=[],u=[],l=t/2,c=Math.PI/2*e,d=t,f=2*c+d,p=n*2+r,v=s+1,x=new J,m=new J;for(let S=0;S<=p;S++){let E=0,y=0,F=0,I=0;if(S<=n){const w=S/n,A=w*Math.PI/2;y=-l-e*Math.cos(A),F=e*Math.sin(A),I=-e*Math.cos(A),E=w*c}else if(S<=n+r){const w=(S-n)/r;y=-l+w*t,F=e,I=0,E=c+w*d}else{const w=(S-n-r)/n,A=w*Math.PI/2;y=l+e*Math.sin(A),F=e*Math.cos(A),I=e*Math.sin(A),E=c+d+w*c}const q=Math.max(0,Math.min(1,E/f));let z=0;S===0?z=.5/s:S===p&&(z=-.5/s);for(let w=0;w<=s;w++){const A=w/s,Y=A*Math.PI*2,ee=Math.sin(Y),se=Math.cos(Y);m.x=-F*se,m.y=y,m.z=F*ee,a.push(m.x,m.y,m.z),x.set(-F*se,I,F*ee),x.normalize(),h.push(x.x,x.y,x.z),u.push(A+z,q)}if(S>0){const w=(S-1)*v;for(let A=0;A<s;A++){const Y=w+A,ee=w+A+1,se=S*v+A,fe=S*v+A+1;o.push(Y,ee,se),o.push(ee,fe,se)}}}this.setIndex(o),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class lr extends Kt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],h=[],u=new J,l=new Ye;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let c=0,d=3;c<=t;c++,d+=3){const f=n+c/t*s;u.x=e*Math.cos(f),u.y=e*Math.sin(f),o.push(u.x,u.y,u.z),a.push(0,0,1),l.x=(o[d]/e+1)/2,l.y=(o[d+1]/e+1)/2,h.push(l.x,l.y)}for(let c=1;c<=t;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(a,3)),this.setAttribute("uv",new Ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class dn extends Kt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};const u=this;s=Math.floor(s),r=Math.floor(r);const l=[],c=[],d=[],f=[];let p=0;const v=[],x=n/2;let m=0;S(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(f,2));function S(){const y=new J,F=new J;let I=0;const q=(t-e)/n;for(let z=0;z<=r;z++){const w=[],A=z/r,Y=A*(t-e)+e;for(let ee=0;ee<=s;ee++){const se=ee/s,fe=se*h+a,le=Math.sin(fe),_e=Math.cos(fe);F.x=Y*le,F.y=-A*n+x,F.z=Y*_e,c.push(F.x,F.y,F.z),y.set(le,q,_e).normalize(),d.push(y.x,y.y,y.z),f.push(se,1-A),w.push(p++)}v.push(w)}for(let z=0;z<s;z++)for(let w=0;w<r;w++){const A=v[w][z],Y=v[w+1][z],ee=v[w+1][z+1],se=v[w][z+1];(e>0||w!==0)&&(l.push(A,Y,se),I+=3),(t>0||w!==r-1)&&(l.push(Y,ee,se),I+=3)}u.addGroup(m,I,0),m+=I}function E(y){const F=p,I=new Ye,q=new J;let z=0;const w=y===!0?e:t,A=y===!0?1:-1;for(let ee=1;ee<=s;ee++)c.push(0,x*A,0),d.push(0,A,0),f.push(.5,.5),p++;const Y=p;for(let ee=0;ee<=s;ee++){const fe=ee/s*h+a,le=Math.cos(fe),_e=Math.sin(fe);q.x=w*_e,q.y=x*A,q.z=w*le,c.push(q.x,q.y,q.z),d.push(0,A,0),I.x=le*.5+.5,I.y=_e*.5*A+.5,f.push(I.x,I.y),p++}for(let ee=0;ee<s;ee++){const se=F+ee,fe=Y+ee;y===!0?l.push(fe,fe+1,se):l.push(fe+1,fe,se),z+=3}u.addGroup(m,z,y===!0?1:2),m+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class cs extends dn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new cs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class io extends Kt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),u(n),l(),this.setAttribute("position",new Ft(r,3)),this.setAttribute("normal",new Ft(r.slice(),3)),this.setAttribute("uv",new Ft(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const E=new J,y=new J,F=new J;for(let I=0;I<t.length;I+=3)f(t[I+0],E),f(t[I+1],y),f(t[I+2],F),h(E,y,F,S)}function h(S,E,y,F){const I=F+1,q=[];for(let z=0;z<=I;z++){q[z]=[];const w=S.clone().lerp(y,z/I),A=E.clone().lerp(y,z/I),Y=I-z;for(let ee=0;ee<=Y;ee++)ee===0&&z===I?q[z][ee]=w:q[z][ee]=w.clone().lerp(A,ee/Y)}for(let z=0;z<I;z++)for(let w=0;w<2*(I-z)-1;w++){const A=Math.floor(w/2);w%2===0?(d(q[z][A+1]),d(q[z+1][A]),d(q[z][A])):(d(q[z][A+1]),d(q[z+1][A+1]),d(q[z+1][A]))}}function u(S){const E=new J;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(S),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function l(){const S=new J;for(let E=0;E<r.length;E+=3){S.x=r[E+0],S.y=r[E+1],S.z=r[E+2];const y=x(S)/2/Math.PI+.5,F=m(S)/Math.PI+.5;o.push(y,1-F)}p(),c()}function c(){for(let S=0;S<o.length;S+=6){const E=o[S+0],y=o[S+2],F=o[S+4],I=Math.max(E,y,F),q=Math.min(E,y,F);I>.9&&q<.1&&(E<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),F<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,E){const y=S*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function p(){const S=new J,E=new J,y=new J,F=new J,I=new Ye,q=new Ye,z=new Ye;for(let w=0,A=0;w<r.length;w+=9,A+=6){S.set(r[w+0],r[w+1],r[w+2]),E.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),I.set(o[A+0],o[A+1]),q.set(o[A+2],o[A+3]),z.set(o[A+4],o[A+5]),F.copy(S).add(E).add(y).divideScalar(3);const Y=x(F);v(I,A+0,S,Y),v(q,A+2,E,Y),v(z,A+4,y,Y)}}function v(S,E,y,F){F<0&&S.x===1&&(o[E]=S.x-1),y.x===0&&y.z===0&&(o[E]=F/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new io(e.vertices,e.indices,e.radius,e.details)}}const No=new J,Fo=new J,Yl=new J,Oo=new Kn;class $d extends Kt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(or*t),o=e.getIndex(),a=e.getAttribute("position"),h=o?o.count:a.count,u=[0,0,0],l=["a","b","c"],c=new Array(3),d={},f=[];for(let p=0;p<h;p+=3){o?(u[0]=o.getX(p),u[1]=o.getX(p+1),u[2]=o.getX(p+2)):(u[0]=p,u[1]=p+1,u[2]=p+2);const{a:v,b:x,c:m}=Oo;if(v.fromBufferAttribute(a,u[0]),x.fromBufferAttribute(a,u[1]),m.fromBufferAttribute(a,u[2]),Oo.getNormal(Yl),c[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,c[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,c[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(c[0]===c[1]||c[1]===c[2]||c[2]===c[0]))for(let S=0;S<3;S++){const E=(S+1)%3,y=c[S],F=c[E],I=Oo[l[S]],q=Oo[l[E]],z=`${y}_${F}`,w=`${F}_${y}`;w in d&&d[w]?(Yl.dot(d[w].normal)<=r&&(f.push(I.x,I.y,I.z),f.push(q.x,q.y,q.z)),d[w]=null):z in d||(d[z]={index0:u[S],index1:u[E],normal:Yl.clone()})}}for(const p in d)if(d[p]){const{index0:v,index1:x}=d[p];No.fromBufferAttribute(a,v),Fo.fromBufferAttribute(a,x),f.push(No.x,No.y,No.z),f.push(Fo.x,Fo.y,Fo.z)}this.setAttribute("position",new Ft(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Ii{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,h=r-1,u;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),u=n[s]-o,u<0)a=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);const l=n[s],d=n[s+1]-l,f=(o-l)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),h=t||(o.isVector2?new Ye:new J);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new J,s=[],r=[],o=[],a=new J,h=new tn;for(let f=0;f<=e;f++){const p=f/e;s[f]=this.getTangentAt(p,new J)}r[0]=new J,o[0]=new J;let u=Number.MAX_VALUE;const l=Math.abs(s[0].x),c=Math.abs(s[0].y),d=Math.abs(s[0].z);l<=u&&(u=l,n.set(1,0,0)),c<=u&&(u=c,n.set(0,1,0)),d<=u&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Zt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(h.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Zt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(h.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class gl extends Ii{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(e,t=new Ye){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let h=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const l=Math.cos(this.aRotation),c=Math.sin(this.aRotation),d=h-this.aX,f=u-this.aY;h=d*l-f*c+this.aX,u=d*c+f*l+this.aY}return n.set(h,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Pf extends gl{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function iu(){let i=0,e=0,t=0,n=0;function s(r,o,a,h){i=r,e=a,t=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,u){s(o,a,u*(a-r),u*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,u,l,c){let d=(o-r)/u-(a-r)/(u+l)+(a-o)/l,f=(a-o)/l-(h-o)/(l+c)+(h-a)/c;d*=l,f*=l,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Bo=new J,Zl=new iu,Jl=new iu,$l=new iu;class xl extends Ii{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new J){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let u,l;this.closed||a>0?u=s[(a-1)%r]:(Bo.subVectors(s[0],s[1]).add(s[0]),u=Bo);const c=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(Bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Bo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(u.distanceToSquared(c),f),v=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(l),f);v<1e-4&&(v=1),p<1e-4&&(p=v),x<1e-4&&(x=v),Zl.initNonuniformCatmullRom(u.x,c.x,d.x,l.x,p,v,x),Jl.initNonuniformCatmullRom(u.y,c.y,d.y,l.y,p,v,x),$l.initNonuniformCatmullRom(u.z,c.z,d.z,l.z,p,v,x)}else this.curveType==="catmullrom"&&(Zl.initCatmullRom(u.x,c.x,d.x,l.x,this.tension),Jl.initCatmullRom(u.y,c.y,d.y,l.y,this.tension),$l.initCatmullRom(u.z,c.z,d.z,l.z,this.tension));return n.set(Zl.calc(h),Jl.calc(h),$l.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new J().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Zu(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,h=i*a;return(2*t-2*n+r+o)*h+(-3*t+3*n-2*r-o)*a+r*i+t}function Kd(i,e){const t=1-i;return t*t*e}function Qd(i,e){return 2*(1-i)*i*e}function ep(i,e){return i*i*e}function Gr(i,e,t,n){return Kd(i,e)+Qd(i,t)+ep(i,n)}function tp(i,e){const t=1-i;return t*t*t*e}function np(i,e){const t=1-i;return 3*t*t*i*e}function ip(i,e){return 3*(1-i)*i*i*e}function sp(i,e){return i*i*i*e}function Hr(i,e,t,n,s){return tp(i,e)+np(i,t)+ip(i,n)+sp(i,s)}class su extends Ii{constructor(e=new Ye,t=new Ye,n=new Ye,s=new Ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ye){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hr(e,s.x,r.x,o.x,a.x),Hr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Df extends Ii{constructor(e=new J,t=new J,n=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new J){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hr(e,s.x,r.x,o.x,a.x),Hr(e,s.y,r.y,o.y,a.y),Hr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ru extends Ii{constructor(e=new Ye,t=new Ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ye){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class If extends Ii{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new J){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ou extends Ii{constructor(e=new Ye,t=new Ye,n=new Ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ye){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(e,s.x,r.x,o.x),Gr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class au extends Ii{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(e,s.x,r.x,o.x),Gr(e,s.y,r.y,o.y),Gr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lu extends Ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ye){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,h=s[o===0?o:o-1],u=s[o],l=s[o>s.length-2?s.length-1:o+1],c=s[o>s.length-3?s.length-1:o+2];return n.set(Zu(a,h.x,u.x,l.x,c.x),Zu(a,h.y,u.y,l.y,c.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ye().fromArray(s))}return this}}var Za=Object.freeze({__proto__:null,ArcCurve:Pf,CatmullRomCurve3:xl,CubicBezierCurve:su,CubicBezierCurve3:Df,EllipseCurve:gl,LineCurve:ru,LineCurve3:If,QuadraticBezierCurve:ou,QuadraticBezierCurve3:au,SplineCurve:lu});class Lf extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Za[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],h=a.getLength(),u=h===0?0:1-o/h;return a.getPointAt(u,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,h=o.getPoints(a);for(let u=0;u<h.length;u++){const l=h[u];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Za[s.type]().fromJSON(s))}return this}}class Ja extends Lf{constructor(e){super(),this.type="Path",this.currentPoint=new Ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new ru(this.currentPoint.clone(),new Ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new ou(this.currentPoint.clone(),new Ye(e,t),new Ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new su(this.currentPoint.clone(),new Ye(e,t),new Ye(n,s),new Ye(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new lu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+a,t+h,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,h){const u=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+u,t+l,n,s,r,o,a,h),this}absellipse(e,t,n,s,r,o,a,h){const u=new gl(e,t,n,s,r,o,a,h);if(this.curves.length>0){const c=u.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(u);const l=u.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ai extends Ja{constructor(e){super(e),this.uuid=Fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Ja().fromJSON(s))}return this}}function rp(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Uf(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,h,u;if(n&&(r=up(i,e,r,t)),i.length>80*t){a=1/0,h=1/0;let l=-1/0,c=-1/0;for(let d=t;d<s;d+=t){const f=i[d],p=i[d+1];f<a&&(a=f),p<h&&(h=p),f>l&&(l=f),p>c&&(c=p)}u=Math.max(l-a,c-h),u=u!==0?32767/u:0}return Jr(r,o,t,a,h,u,0),o}function Uf(i,e,t,n,s){let r;if(s===Sp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ju(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ju(o/n|0,i[o],i[o+1],r);return r&&gr(r,r.next)&&(Kr(r),r=r.next),r}function zs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(gr(t,t.next)||Sn(t.prev,t,t.next)===0)){if(Kr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Jr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&mp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const h=i.prev,u=i.next;if(r?ap(i,n,s,r):op(i)){e.push(h.i,i.i,u.i),Kr(i),i=u.next,a=u.next;continue}if(i=u,i===a){o?o===1?(i=lp(zs(i),e),Jr(i,e,t,n,s,r,2)):o===2&&cp(i,e,t,n,s,r):Jr(zs(i),e,t,n,s,r,1);break}}}function op(i){const e=i.prev,t=i,n=i.next;if(Sn(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,h=t.y,u=n.y,l=Math.min(s,r,o),c=Math.min(a,h,u),d=Math.max(s,r,o),f=Math.max(a,h,u);let p=n.next;for(;p!==e;){if(p.x>=l&&p.x<=d&&p.y>=c&&p.y<=f&&zr(s,a,r,h,o,u,p.x,p.y)&&Sn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ap(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Sn(s,r,o)>=0)return!1;const a=s.x,h=r.x,u=o.x,l=s.y,c=r.y,d=o.y,f=Math.min(a,h,u),p=Math.min(l,c,d),v=Math.max(a,h,u),x=Math.max(l,c,d),m=Sc(f,p,e,t,n),S=Sc(v,x,e,t,n);let E=i.prevZ,y=i.nextZ;for(;E&&E.z>=m&&y&&y.z<=S;){if(E.x>=f&&E.x<=v&&E.y>=p&&E.y<=x&&E!==s&&E!==o&&zr(a,l,h,c,u,d,E.x,E.y)&&Sn(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&zr(a,l,h,c,u,d,y.x,y.y)&&Sn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=v&&E.y>=p&&E.y<=x&&E!==s&&E!==o&&zr(a,l,h,c,u,d,E.x,E.y)&&Sn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=S;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&zr(a,l,h,c,u,d,y.x,y.y)&&Sn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function lp(i,e){let t=i;do{const n=t.prev,s=t.next.next;!gr(n,s)&&Nf(n,t,t.next,s)&&$r(n,s)&&$r(s,n)&&(e.push(n.i,t.i,s.i),Kr(t),Kr(t.next),t=i=s),t=t.next}while(t!==i);return zs(t)}function cp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vp(o,a)){let h=Ff(o,a);o=zs(o,o.next),h=zs(h,h.next),Jr(o,e,t,n,s,r,0),Jr(h,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function up(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,h=r<o-1?e[r+1]*n:i.length,u=Uf(i,a,h,n,!1);u===u.next&&(u.steiner=!0),s.push(xp(u))}s.sort(hp);for(let r=0;r<s.length;r++)t=fp(s[r],t);return t}function hp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function fp(i,e){const t=dp(i,e);if(!t)return e;const n=Ff(t,i);return zs(n,n.next),zs(t,t.next)}function dp(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(gr(i,t))return t;do{if(gr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const c=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(c<=n&&c>r&&(r=c,o=t.x<t.next.x?t:t.next,c===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,h=o.x,u=o.y;let l=1/0;t=o;do{if(n>=t.x&&t.x>=h&&n!==t.x&&zf(s<u?n:r,s,h,u,s<u?r:n,s,t.x,t.y)){const c=Math.abs(s-t.y)/(n-t.x);$r(t,i)&&(c<l||c===l&&(t.x>o.x||t.x===o.x&&pp(o,t)))&&(o=t,l=c)}t=t.next}while(t!==a);return o}function pp(i,e){return Sn(i.prev,i,e.prev)<0&&Sn(e.next,i,i.next)<0}function mp(i,e,t,n){let s=i;do s.z===0&&(s.z=Sc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gp(s)}function gp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let h=t;for(;a>0||h>0&&o;)a!==0&&(h===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Sc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function xp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function zf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function zr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&zf(i,e,t,n,s,r,o,a)}function vp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!_p(i,e)&&($r(i,e)&&$r(e,i)&&Mp(i,e)&&(Sn(i.prev,i,e.prev)||Sn(i,e.prev,e))||gr(i,e)&&Sn(i.prev,i,i.next)>0&&Sn(e.prev,e,e.next)>0)}function Sn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function gr(i,e){return i.x===e.x&&i.y===e.y}function Nf(i,e,t,n){const s=Vo(Sn(i,e,t)),r=Vo(Sn(i,e,n)),o=Vo(Sn(t,n,i)),a=Vo(Sn(t,n,e));return!!(s!==r&&o!==a||s===0&&ko(i,t,e)||r===0&&ko(i,n,e)||o===0&&ko(t,i,n)||a===0&&ko(t,e,n))}function ko(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Vo(i){return i>0?1:i<0?-1:0}function _p(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Nf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function $r(i,e){return Sn(i.prev,i,i.next)<0?Sn(i,e,i.next)>=0&&Sn(i,i.prev,e)>=0:Sn(i,e,i.prev)<0||Sn(i,i.next,e)<0}function Mp(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ff(i,e){const t=yc(i.i,i.x,i.y),n=yc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ju(i,e,t,n){const s=yc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class yp{static triangulate(e,t,n=2){return rp(e,t,n)}}class Ni{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Ni.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];$u(e),Ku(n,e);let o=e.length;t.forEach($u);for(let h=0;h<t.length;h++)s.push(o),o+=t[h].length,Ku(n,t[h]);const a=yp.triangulate(n,s);for(let h=0;h<a.length;h+=3)r.push(a.slice(h,h+3));return r}}function $u(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ku(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ji extends Kt{constructor(e=new Ai([new Ye(.5,.5),new Ye(-.5,.5),new Ye(-.5,-.5),new Ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,h=e.length;a<h;a++){const u=e[a];o(u)}this.setAttribute("position",new Ft(s,3)),this.setAttribute("uv",new Ft(r,2)),this.computeVertexNormals();function o(a){const h=[],u=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,c=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:bp;let E,y=!1,F,I,q,z;m&&(E=m.getSpacedPoints(l),y=!0,d=!1,F=m.computeFrenetFrames(l,!1),I=new J,q=new J,z=new J),d||(x=0,f=0,p=0,v=0);const w=a.extractPoints(u);let A=w.shape;const Y=w.holes;if(!Ni.isClockWise(A)){A=A.reverse();for(let Ne=0,be=Y.length;Ne<be;Ne++){const Ee=Y[Ne];Ni.isClockWise(Ee)&&(Y[Ne]=Ee.reverse())}}function se(Ne){const Ee=10000000000000001e-36;let Pe=Ne[0];for(let Fe=1;Fe<=Ne.length;Fe++){const Ge=Fe%Ne.length,Ke=Ne[Ge],yt=Ke.x-Pe.x,At=Ke.y-Pe.y,V=yt*yt+At*At,R=Math.max(Math.abs(Ke.x),Math.abs(Ke.y),Math.abs(Pe.x),Math.abs(Pe.y)),de=Ee*R*R;if(V<=de){Ne.splice(Ge,1),Fe--;continue}Pe=Ke}}se(A),Y.forEach(se);const fe=Y.length,le=A;for(let Ne=0;Ne<fe;Ne++){const be=Y[Ne];A=A.concat(be)}function _e(Ne,be,Ee){return be||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ne.clone().addScaledVector(be,Ee)}const Be=A.length;function pe(Ne,be,Ee){let Pe,Fe,Ge;const Ke=Ne.x-be.x,yt=Ne.y-be.y,At=Ee.x-Ne.x,V=Ee.y-Ne.y,R=Ke*Ke+yt*yt,de=Ke*V-yt*At;if(Math.abs(de)>Number.EPSILON){const H=Math.sqrt(R),ge=Math.sqrt(At*At+V*V),ne=be.x-yt/H,ke=be.y+Ke/H,b=Ee.x-V/ge,N=Ee.y+At/ge,W=((b-ne)*V-(N-ke)*At)/(Ke*V-yt*At);Pe=ne+Ke*W-Ne.x,Fe=ke+yt*W-Ne.y;const C=Pe*Pe+Fe*Fe;if(C<=2)return new Ye(Pe,Fe);Ge=Math.sqrt(C/2)}else{let H=!1;Ke>Number.EPSILON?At>Number.EPSILON&&(H=!0):Ke<-Number.EPSILON?At<-Number.EPSILON&&(H=!0):Math.sign(yt)===Math.sign(V)&&(H=!0),H?(Pe=-yt,Fe=Ke,Ge=Math.sqrt(R)):(Pe=Ke,Fe=yt,Ge=Math.sqrt(R/2))}return new Ye(Pe/Ge,Fe/Ge)}const Re=[];for(let Ne=0,be=le.length,Ee=be-1,Pe=Ne+1;Ne<be;Ne++,Ee++,Pe++)Ee===be&&(Ee=0),Pe===be&&(Pe=0),Re[Ne]=pe(le[Ne],le[Ee],le[Pe]);const ze=[];let Je,Ie=Re.concat();for(let Ne=0,be=fe;Ne<be;Ne++){const Ee=Y[Ne];Je=[];for(let Pe=0,Fe=Ee.length,Ge=Fe-1,Ke=Pe+1;Pe<Fe;Pe++,Ge++,Ke++)Ge===Fe&&(Ge=0),Ke===Fe&&(Ke=0),Je[Pe]=pe(Ee[Pe],Ee[Ge],Ee[Ke]);ze.push(Je),Ie=Ie.concat(Je)}let We;if(x===0)We=Ni.triangulateShape(le,Y);else{const Ne=[],be=[];for(let Ee=0;Ee<x;Ee++){const Pe=Ee/x,Fe=f*Math.cos(Pe*Math.PI/2),Ge=p*Math.sin(Pe*Math.PI/2)+v;for(let Ke=0,yt=le.length;Ke<yt;Ke++){const At=_e(le[Ke],Re[Ke],Ge);Se(At.x,At.y,-Fe),Pe===0&&Ne.push(At)}for(let Ke=0,yt=fe;Ke<yt;Ke++){const At=Y[Ke];Je=ze[Ke];const V=[];for(let R=0,de=At.length;R<de;R++){const H=_e(At[R],Je[R],Ge);Se(H.x,H.y,-Fe),Pe===0&&V.push(H)}Pe===0&&be.push(V)}}We=Ni.triangulateShape(Ne,be)}const at=We.length,De=p+v;for(let Ne=0;Ne<Be;Ne++){const be=d?_e(A[Ne],Ie[Ne],De):A[Ne];y?(q.copy(F.normals[0]).multiplyScalar(be.x),I.copy(F.binormals[0]).multiplyScalar(be.y),z.copy(E[0]).add(q).add(I),Se(z.x,z.y,z.z)):Se(be.x,be.y,0)}for(let Ne=1;Ne<=l;Ne++)for(let be=0;be<Be;be++){const Ee=d?_e(A[be],Ie[be],De):A[be];y?(q.copy(F.normals[Ne]).multiplyScalar(Ee.x),I.copy(F.binormals[Ne]).multiplyScalar(Ee.y),z.copy(E[Ne]).add(q).add(I),Se(z.x,z.y,z.z)):Se(Ee.x,Ee.y,c/l*Ne)}for(let Ne=x-1;Ne>=0;Ne--){const be=Ne/x,Ee=f*Math.cos(be*Math.PI/2),Pe=p*Math.sin(be*Math.PI/2)+v;for(let Fe=0,Ge=le.length;Fe<Ge;Fe++){const Ke=_e(le[Fe],Re[Fe],Pe);Se(Ke.x,Ke.y,c+Ee)}for(let Fe=0,Ge=Y.length;Fe<Ge;Fe++){const Ke=Y[Fe];Je=ze[Fe];for(let yt=0,At=Ke.length;yt<At;yt++){const V=_e(Ke[yt],Je[yt],Pe);y?Se(V.x,V.y+E[l-1].y,E[l-1].x+Ee):Se(V.x,V.y,c+Ee)}}}ce(),ue();function ce(){const Ne=s.length/3;if(d){let be=0,Ee=Be*be;for(let Pe=0;Pe<at;Pe++){const Fe=We[Pe];Ce(Fe[2]+Ee,Fe[1]+Ee,Fe[0]+Ee)}be=l+x*2,Ee=Be*be;for(let Pe=0;Pe<at;Pe++){const Fe=We[Pe];Ce(Fe[0]+Ee,Fe[1]+Ee,Fe[2]+Ee)}}else{for(let be=0;be<at;be++){const Ee=We[be];Ce(Ee[2],Ee[1],Ee[0])}for(let be=0;be<at;be++){const Ee=We[be];Ce(Ee[0]+Be*l,Ee[1]+Be*l,Ee[2]+Be*l)}}n.addGroup(Ne,s.length/3-Ne,0)}function ue(){const Ne=s.length/3;let be=0;Le(le,be),be+=le.length;for(let Ee=0,Pe=Y.length;Ee<Pe;Ee++){const Fe=Y[Ee];Le(Fe,be),be+=Fe.length}n.addGroup(Ne,s.length/3-Ne,1)}function Le(Ne,be){let Ee=Ne.length;for(;--Ee>=0;){const Pe=Ee;let Fe=Ee-1;Fe<0&&(Fe=Ne.length-1);for(let Ge=0,Ke=l+x*2;Ge<Ke;Ge++){const yt=Be*Ge,At=Be*(Ge+1),V=be+Pe+yt,R=be+Fe+yt,de=be+Fe+At,H=be+Pe+At;ut(V,R,de,H)}}}function Se(Ne,be,Ee){h.push(Ne),h.push(be),h.push(Ee)}function Ce(Ne,be,Ee){Dt(Ne),Dt(be),Dt(Ee);const Pe=s.length/3,Fe=S.generateTopUV(n,s,Pe-3,Pe-2,Pe-1);Z(Fe[0]),Z(Fe[1]),Z(Fe[2])}function ut(Ne,be,Ee,Pe){Dt(Ne),Dt(be),Dt(Pe),Dt(be),Dt(Ee),Dt(Pe);const Fe=s.length/3,Ge=S.generateSideWallUV(n,s,Fe-6,Fe-3,Fe-2,Fe-1);Z(Ge[0]),Z(Ge[1]),Z(Ge[3]),Z(Ge[1]),Z(Ge[2]),Z(Ge[3])}function Dt(Ne){s.push(h[Ne*3+0]),s.push(h[Ne*3+1]),s.push(h[Ne*3+2])}function Z(Ne){r.push(Ne.x),r.push(Ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ep(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Za[s.type]().fromJSON(s)),new Ji(n,e.options)}}const bp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],h=e[n*3+1],u=e[s*3],l=e[s*3+1];return[new Ye(r,o),new Ye(a,h),new Ye(u,l)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],h=e[t*3+2],u=e[n*3],l=e[n*3+1],c=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],v=e[r*3],x=e[r*3+1],m=e[r*3+2];return Math.abs(a-l)<Math.abs(o-u)?[new Ye(o,1-h),new Ye(u,1-c),new Ye(d,1-p),new Ye(v,1-m)]:[new Ye(a,1-h),new Ye(l,1-c),new Ye(f,1-p),new Ye(x,1-m)]}};function Ep(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class cr extends io{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new cr(e.radius,e.detail)}}class cu extends io{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new cu(e.radius,e.detail)}}class An extends Kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),h=Math.floor(s),u=a+1,l=h+1,c=e/a,d=t/h,f=[],p=[],v=[],x=[];for(let m=0;m<l;m++){const S=m*d-o;for(let E=0;E<u;E++){const y=E*c-r;p.push(y,-S,0),v.push(0,0,1),x.push(E/a),x.push(1-m/h)}}for(let m=0;m<h;m++)for(let S=0;S<a;S++){const E=S+u*m,y=S+u*(m+1),F=S+1+u*(m+1),I=S+1+u*m;f.push(E,y,I),f.push(y,F,I)}this.setIndex(f),this.setAttribute("position",new Ft(p,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.width,e.height,e.widthSegments,e.heightSegments)}}class xr extends Kt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],h=[],u=[],l=[];let c=e;const d=(t-e)/s,f=new J,p=new Ye;for(let v=0;v<=s;v++){for(let x=0;x<=n;x++){const m=r+x/n*o;f.x=c*Math.cos(m),f.y=c*Math.sin(m),h.push(f.x,f.y,f.z),u.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}c+=d}for(let v=0;v<s;v++){const x=v*(n+1);for(let m=0;m<n;m++){const S=m+x,E=S,y=S+n+1,F=S+n+2,I=S+1;a.push(E,y,I),a.push(y,F,I)}}this.setIndex(a),this.setAttribute("position",new Ft(h,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class so extends Kt{constructor(e=new Ai([new Ye(0,.5),new Ye(-.5,-.5),new Ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,h=0;if(Array.isArray(e)===!1)u(e);else for(let l=0;l<e.length;l++)u(e[l]),this.addGroup(a,h,l),a+=h,h=0;this.setIndex(n),this.setAttribute("position",new Ft(s,3)),this.setAttribute("normal",new Ft(r,3)),this.setAttribute("uv",new Ft(o,2));function u(l){const c=s.length/3,d=l.extractPoints(t);let f=d.shape;const p=d.holes;Ni.isClockWise(f)===!1&&(f=f.reverse());for(let x=0,m=p.length;x<m;x++){const S=p[x];Ni.isClockWise(S)===!0&&(p[x]=S.reverse())}const v=Ni.triangulateShape(f,p);for(let x=0,m=p.length;x<m;x++){const S=p[x];f=f.concat(S)}for(let x=0,m=f.length;x<m;x++){const S=f[x];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let x=0,m=v.length;x<m;x++){const S=v[x],E=S[0]+c,y=S[1]+c,F=S[2]+c;n.push(E,y,F),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Tp(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new so(n,e.curveSegments)}}function Tp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class li extends Kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const h=Math.min(o+a,Math.PI);let u=0;const l=[],c=new J,d=new J,f=[],p=[],v=[],x=[];for(let m=0;m<=n;m++){const S=[],E=m/n;let y=0;m===0&&o===0?y=.5/t:m===n&&h===Math.PI&&(y=-.5/t);for(let F=0;F<=t;F++){const I=F/t;c.x=-e*Math.cos(s+I*r)*Math.sin(o+E*a),c.y=e*Math.cos(o+E*a),c.z=e*Math.sin(s+I*r)*Math.sin(o+E*a),p.push(c.x,c.y,c.z),d.copy(c).normalize(),v.push(d.x,d.y,d.z),x.push(I+y,1-E),S.push(u++)}l.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){const E=l[m][S+1],y=l[m][S],F=l[m+1][S],I=l[m+1][S+1];(m!==0||o>0)&&f.push(E,y,I),(m!==n-1||h<Math.PI)&&f.push(y,F,I)}this.setIndex(f),this.setAttribute("position",new Ft(p,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Qr extends Kt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],h=[],u=[],l=new J,c=new J,d=new J;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){const v=p/s*r,x=f/n*Math.PI*2;c.x=(e+t*Math.cos(x))*Math.cos(v),c.y=(e+t*Math.cos(x))*Math.sin(v),c.z=t*Math.sin(x),a.push(c.x,c.y,c.z),l.x=e*Math.cos(v),l.y=e*Math.sin(v),d.subVectors(c,l).normalize(),h.push(d.x,d.y,d.z),u.push(p/s),u.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){const v=(s+1)*f+p-1,x=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,S=(s+1)*f+p;o.push(v,x,S),o.push(x,m,S)}this.setIndex(o),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ro extends Kt{constructor(e=new au(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new J,h=new J,u=new Ye;let l=new J;const c=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(f,2));function v(){for(let E=0;E<t;E++)x(E);x(r===!1?t:0),S(),m()}function x(E){l=e.getPointAt(E/t,l);const y=o.normals[E],F=o.binormals[E];for(let I=0;I<=s;I++){const q=I/s*Math.PI*2,z=Math.sin(q),w=-Math.cos(q);h.x=w*y.x+z*F.x,h.y=w*y.y+z*F.y,h.z=w*y.z+z*F.z,h.normalize(),d.push(h.x,h.y,h.z),a.x=l.x+n*h.x,a.y=l.y+n*h.y,a.z=l.z+n*h.z,c.push(a.x,a.y,a.z)}}function m(){for(let E=1;E<=t;E++)for(let y=1;y<=s;y++){const F=(s+1)*(E-1)+(y-1),I=(s+1)*E+(y-1),q=(s+1)*E+y,z=(s+1)*(E-1)+y;p.push(F,I,z),p.push(I,q,z)}}function S(){for(let E=0;E<=t;E++)for(let y=0;y<=s;y++)u.x=E/t,u.y=y/s,f.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ro(new Za[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Of extends En{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class fn extends Di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Zn extends fn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Bf extends Di{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class kf extends Di{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vf extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Gf extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class vl extends cn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class wp extends vl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Kl=new tn,Qu=new J,eh=new J;class Hf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pl,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new mn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Qu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qu),eh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(eh),t.updateMatrixWorld(),Kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const th=new tn,Lr=new J,Ql=new J;class Ap extends Hf{constructor(){super(new ci(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ye(4,2),this._viewportCount=6,this._viewports=[new mn(2,1,1,1),new mn(0,1,1,1),new mn(3,1,1,1),new mn(1,1,1,1),new mn(3,0,1,1),new mn(1,0,1,1)],this._cubeDirections=[new J(1,0,0),new J(-1,0,0),new J(0,0,1),new J(0,0,-1),new J(0,1,0),new J(0,-1,0)],this._cubeUps=[new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,0,1),new J(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Lr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Lr),Ql.copy(n.position),Ql.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ql),n.updateMatrixWorld(),s.makeTranslation(-Lr.x,-Lr.y,-Lr.z),th.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(th,n.coordinateSystem,n.reversedDepth)}}class oo extends vl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ap}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class _l extends $c{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,h=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=l*this.view.offsetY,h=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Rp extends Hf{constructor(){super(new _l(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cp extends vl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Rp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Wf extends ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Xf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const nh=new tn;class Pp{constructor(e,t,n=0,s=1/0){this.ray=new no(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new fl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nh),this}intersectObject(e,t=!0,n=[]){return bc(e,this,n,t),n.sort(ih),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)bc(e[s],this,n,t);return n.sort(ih),n}}function ih(i,e){return i.distance-e.distance}function bc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)bc(r[o],e,t,!0)}}class Dp{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Zt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ip extends mr{constructor(e=10,t=10,n=4473924,s=8947848){n=new Rt(n),s=new Rt(s);const r=t/2,o=e/t,a=e/2,h=[],u=[];for(let d=0,f=0,p=-a;d<=t;d++,p+=o){h.push(-a,0,p,a,0,p),h.push(p,0,-a,p,0,a);const v=d===r?n:s;v.toArray(u,f),f+=3,v.toArray(u,f),f+=3,v.toArray(u,f),f+=3,v.toArray(u,f),f+=3}const l=new Kt;l.setAttribute("position",new Ft(h,3)),l.setAttribute("color",new Ft(u,3));const c=new Us({vertexColors:!0,toneMapped:!1});super(l,c),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const Go=new Pi;class Lp extends mr{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Kt;r.setIndex(new Bn(n,1)),r.setAttribute("position",new Bn(s,3)),super(r,new Us({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Go.setFromObject(this.object),Go.isEmpty())return;const e=Go.min,t=Go.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Up extends ds{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function sh(i,e,t,n){const s=zp(n);switch(t){case Hc:return i*e;case al:return i*e/s.components*s.byteLength;case ll:return i*e/s.components*s.byteLength;case Xc:return i*e*2/s.components*s.byteLength;case cl:return i*e*2/s.components*s.byteLength;case Wc:return i*e*3/s.components*s.byteLength;case Qn:return i*e*4/s.components*s.byteLength;case ul:return i*e*4/s.components*s.byteLength;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Br:case kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case va:case Ma:return Math.max(i,16)*Math.max(e,8)/4;case xa:case _a:return Math.max(i,8)*Math.max(e,8)/2;case Sa:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case wa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Da:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case La:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Oa:case Ba:case ka:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Va:case Ga:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ha:case Wa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zp(i){switch(i){case xi:case Bc:return{byteLength:1,components:1};case hr:case kc:case hi:return{byteLength:2,components:1};case rl:case ol:return{byteLength:2,components:4};case hs:case sl:case gi:return{byteLength:4,components:1};case Vc:case Gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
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
#endif`,b0=`#ifdef USE_FOG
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
#endif`,bm=`#ifdef USE_SKINNING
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
}`,Yt={alphahash_fragment:Fp,alphahash_pars_fragment:Op,alphamap_fragment:Bp,alphamap_pars_fragment:kp,alphatest_fragment:Vp,alphatest_pars_fragment:Gp,aomap_fragment:Hp,aomap_pars_fragment:Wp,batching_pars_vertex:Xp,batching_vertex:qp,begin_vertex:jp,beginnormal_vertex:Yp,bsdfs:Zp,iridescence_fragment:Jp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:e0,clipping_planes_vertex:t0,color_fragment:n0,color_pars_fragment:i0,color_pars_vertex:s0,color_vertex:r0,common:o0,cube_uv_reflection_fragment:a0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:u0,emissivemap_fragment:h0,emissivemap_pars_fragment:f0,colorspace_fragment:d0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:x0,envmap_pars_vertex:v0,envmap_physical_pars_fragment:C0,envmap_vertex:_0,fog_vertex:M0,fog_pars_vertex:S0,fog_fragment:y0,fog_pars_fragment:b0,gradientmap_pars_fragment:E0,lightmap_pars_fragment:T0,lights_lambert_fragment:w0,lights_lambert_pars_fragment:A0,lights_pars_begin:R0,lights_toon_fragment:P0,lights_toon_pars_fragment:D0,lights_phong_fragment:I0,lights_phong_pars_fragment:L0,lights_physical_fragment:U0,lights_physical_pars_fragment:z0,lights_fragment_begin:N0,lights_fragment_maps:F0,lights_fragment_end:O0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:k0,logdepthbuf_pars_vertex:V0,logdepthbuf_vertex:G0,map_fragment:H0,map_pars_fragment:W0,map_particle_fragment:X0,map_particle_pars_fragment:q0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:Y0,morphinstance_vertex:Z0,morphcolor_vertex:J0,morphnormal_vertex:$0,morphtarget_pars_vertex:K0,morphtarget_vertex:Q0,normal_fragment_begin:em,normal_fragment_maps:tm,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:sm,normalmap_pars_fragment:rm,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:am,clearcoat_pars_fragment:lm,iridescence_pars_fragment:cm,opaque_fragment:um,packing:hm,premultiplied_alpha_fragment:fm,project_vertex:dm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:xm,shadowmap_pars_fragment:vm,shadowmap_pars_vertex:_m,shadowmap_vertex:Mm,shadowmask_pars_fragment:Sm,skinbase_vertex:ym,skinning_pars_vertex:bm,skinning_vertex:Em,skinnormal_vertex:Tm,specularmap_fragment:wm,specularmap_pars_fragment:Am,tonemapping_fragment:Rm,tonemapping_pars_fragment:Cm,transmission_fragment:Pm,transmission_pars_fragment:Dm,uv_pars_fragment:Im,uv_pars_vertex:Lm,uv_vertex:Um,worldpos_vertex:zm,background_vert:Nm,background_frag:Fm,backgroundCube_vert:Om,backgroundCube_frag:Bm,cube_vert:km,cube_frag:Vm,depth_vert:Gm,depth_frag:Hm,distanceRGBA_vert:Wm,distanceRGBA_frag:Xm,equirect_vert:qm,equirect_frag:jm,linedashed_vert:Ym,linedashed_frag:Zm,meshbasic_vert:Jm,meshbasic_frag:$m,meshlambert_vert:Km,meshlambert_frag:Qm,meshmatcap_vert:e1,meshmatcap_frag:t1,meshnormal_vert:n1,meshnormal_frag:i1,meshphong_vert:s1,meshphong_frag:r1,meshphysical_vert:o1,meshphysical_frag:a1,meshtoon_vert:l1,meshtoon_frag:c1,points_vert:u1,points_frag:h1,shadow_vert:f1,shadow_frag:d1,sprite_vert:p1,sprite_frag:m1},St={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Ei={basic:{uniforms:Yn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Yn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Yn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Yn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Yn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Yn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Yn([St.points,St.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Yn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Yn([St.common,St.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Yn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Yn([St.sprite,St.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Yn([St.common,St.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Yn([St.lights,St.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Ei.physical={uniforms:Yn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Ho={r:0,b:0,g:0},Ms=new vi,g1=new tn;function x1(i,e,t,n,s,r,o){const a=new Rt(0);let h=r===!0?0:1,u,l,c=null,d=0,f=null;function p(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?t:e).get(y)),y}function v(E){let y=!1;const F=p(E);F===null?m(a,h):F&&F.isColor&&(m(F,1),y=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(E,y){const F=p(y);F&&(F.isCubeTexture||F.mapping===eo)?(l===void 0&&(l=new Xe(new _i(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:pr(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(I,q,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Ms.copy(y.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),l.material.uniforms.envMap.value=F,l.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(g1.makeRotationFromEuler(Ms)),l.material.toneMapped=nn.getTransfer(F.colorSpace)!==hn,(c!==F||d!==F.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,c=F,d=F.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):F&&F.isTexture&&(u===void 0&&(u=new Xe(new An(2,2),new En({name:"BackgroundMaterial",uniforms:pr(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=F,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=nn.getTransfer(F.colorSpace)!==hn,F.matrixAutoUpdate===!0&&F.updateMatrix(),u.material.uniforms.uvTransform.value.copy(F.matrix),(c!==F||d!==F.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,c=F,d=F.version,f=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null))}function m(E,y){E.getRGB(Ho,Sf(i)),n.buffers.color.setClear(Ho.r,Ho.g,Ho.b,y,o)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,y=1){a.set(E),h=y,m(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(E){h=E,m(a,h)},render:v,addToRenderList:x,dispose:S}}function v1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(A,Y,ee,se,fe){let le=!1;const _e=c(se,ee,Y);r!==_e&&(r=_e,u(r.object)),le=f(A,se,ee,fe),le&&p(A,se,ee,fe),fe!==null&&e.update(fe,i.ELEMENT_ARRAY_BUFFER),(le||o)&&(o=!1,y(A,Y,ee,se),fe!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(fe).buffer))}function h(){return i.createVertexArray()}function u(A){return i.bindVertexArray(A)}function l(A){return i.deleteVertexArray(A)}function c(A,Y,ee){const se=ee.wireframe===!0;let fe=n[A.id];fe===void 0&&(fe={},n[A.id]=fe);let le=fe[Y.id];le===void 0&&(le={},fe[Y.id]=le);let _e=le[se];return _e===void 0&&(_e=d(h()),le[se]=_e),_e}function d(A){const Y=[],ee=[],se=[];for(let fe=0;fe<t;fe++)Y[fe]=0,ee[fe]=0,se[fe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:ee,attributeDivisors:se,object:A,attributes:{},index:null}}function f(A,Y,ee,se){const fe=r.attributes,le=Y.attributes;let _e=0;const Be=ee.getAttributes();for(const pe in Be)if(Be[pe].location>=0){const ze=fe[pe];let Je=le[pe];if(Je===void 0&&(pe==="instanceMatrix"&&A.instanceMatrix&&(Je=A.instanceMatrix),pe==="instanceColor"&&A.instanceColor&&(Je=A.instanceColor)),ze===void 0||ze.attribute!==Je||Je&&ze.data!==Je.data)return!0;_e++}return r.attributesNum!==_e||r.index!==se}function p(A,Y,ee,se){const fe={},le=Y.attributes;let _e=0;const Be=ee.getAttributes();for(const pe in Be)if(Be[pe].location>=0){let ze=le[pe];ze===void 0&&(pe==="instanceMatrix"&&A.instanceMatrix&&(ze=A.instanceMatrix),pe==="instanceColor"&&A.instanceColor&&(ze=A.instanceColor));const Je={};Je.attribute=ze,ze&&ze.data&&(Je.data=ze.data),fe[pe]=Je,_e++}r.attributes=fe,r.attributesNum=_e,r.index=se}function v(){const A=r.newAttributes;for(let Y=0,ee=A.length;Y<ee;Y++)A[Y]=0}function x(A){m(A,0)}function m(A,Y){const ee=r.newAttributes,se=r.enabledAttributes,fe=r.attributeDivisors;ee[A]=1,se[A]===0&&(i.enableVertexAttribArray(A),se[A]=1),fe[A]!==Y&&(i.vertexAttribDivisor(A,Y),fe[A]=Y)}function S(){const A=r.newAttributes,Y=r.enabledAttributes;for(let ee=0,se=Y.length;ee<se;ee++)Y[ee]!==A[ee]&&(i.disableVertexAttribArray(ee),Y[ee]=0)}function E(A,Y,ee,se,fe,le,_e){_e===!0?i.vertexAttribIPointer(A,Y,ee,fe,le):i.vertexAttribPointer(A,Y,ee,se,fe,le)}function y(A,Y,ee,se){v();const fe=se.attributes,le=ee.getAttributes(),_e=Y.defaultAttributeValues;for(const Be in le){const pe=le[Be];if(pe.location>=0){let Re=fe[Be];if(Re===void 0&&(Be==="instanceMatrix"&&A.instanceMatrix&&(Re=A.instanceMatrix),Be==="instanceColor"&&A.instanceColor&&(Re=A.instanceColor)),Re!==void 0){const ze=Re.normalized,Je=Re.itemSize,Ie=e.get(Re);if(Ie===void 0)continue;const We=Ie.buffer,at=Ie.type,De=Ie.bytesPerElement,ce=at===i.INT||at===i.UNSIGNED_INT||Re.gpuType===sl;if(Re.isInterleavedBufferAttribute){const ue=Re.data,Le=ue.stride,Se=Re.offset;if(ue.isInstancedInterleavedBuffer){for(let Ce=0;Ce<pe.locationSize;Ce++)m(pe.location+Ce,ue.meshPerAttribute);A.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ce=0;Ce<pe.locationSize;Ce++)x(pe.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,We);for(let Ce=0;Ce<pe.locationSize;Ce++)E(pe.location+Ce,Je/pe.locationSize,at,ze,Le*De,(Se+Je/pe.locationSize*Ce)*De,ce)}else{if(Re.isInstancedBufferAttribute){for(let ue=0;ue<pe.locationSize;ue++)m(pe.location+ue,Re.meshPerAttribute);A.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let ue=0;ue<pe.locationSize;ue++)x(pe.location+ue);i.bindBuffer(i.ARRAY_BUFFER,We);for(let ue=0;ue<pe.locationSize;ue++)E(pe.location+ue,Je/pe.locationSize,at,ze,Je*De,Je/pe.locationSize*ue*De,ce)}}else if(_e!==void 0){const ze=_e[Be];if(ze!==void 0)switch(ze.length){case 2:i.vertexAttrib2fv(pe.location,ze);break;case 3:i.vertexAttrib3fv(pe.location,ze);break;case 4:i.vertexAttrib4fv(pe.location,ze);break;default:i.vertexAttrib1fv(pe.location,ze)}}}}S()}function F(){z();for(const A in n){const Y=n[A];for(const ee in Y){const se=Y[ee];for(const fe in se)l(se[fe].object),delete se[fe];delete Y[ee]}delete n[A]}}function I(A){if(n[A.id]===void 0)return;const Y=n[A.id];for(const ee in Y){const se=Y[ee];for(const fe in se)l(se[fe].object),delete se[fe];delete Y[ee]}delete n[A.id]}function q(A){for(const Y in n){const ee=n[Y];if(ee[A.id]===void 0)continue;const se=ee[A.id];for(const fe in se)l(se[fe].object),delete se[fe];delete ee[A.id]}}function z(){w(),o=!0,r!==s&&(r=s,u(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:w,dispose:F,releaseStatesOfGeometry:I,releaseStatesOfProgram:q,initAttributes:v,enableAttribute:x,disableUnusedAttributes:S}}function _1(i,e,t){let n;function s(u){n=u}function r(u,l){i.drawArrays(n,u,l),t.update(l,n,1)}function o(u,l,c){c!==0&&(i.drawArraysInstanced(n,u,l,c),t.update(l,n,c))}function a(u,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,l,0,c);let f=0;for(let p=0;p<c;p++)f+=l[p];t.update(f,n,1)}function h(u,l,c,d){if(c===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<u.length;p++)o(u[p],l[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,l,0,d,0,c);let p=0;for(let v=0;v<c;v++)p+=l[v]*d[v];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function M1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const q=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(q){return!(q!==Qn&&n.convert(q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(q){const z=q===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(q!==xi&&n.convert(q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&q!==gi&&!z)}function h(q){if(q==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";q="mediump"}return q==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const l=h(u);l!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);const c=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=p>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:F,maxSamples:I}}function S1(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new ls,a=new qt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){const f=c.length!==0||d||n!==0||s;return s=d,n=c.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,d){t=l(c,d,0)},this.setState=function(c,d,f){const p=c.clippingPlanes,v=c.clipIntersection,x=c.clipShadows,m=i.get(c);if(!s||p===null||p.length===0||r&&!x)r?l(null):u();else{const S=r?0:n,E=S*4;let y=m.clippingState||null;h.value=y,y=l(p,d,E,f);for(let F=0;F!==E;++F)y[F]=t[F];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function u(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(c,d,f,p){const v=c!==null?c.length:0;let x=null;if(v!==0){if(x=h.value,p!==!0||x===null){const m=f+v*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<m)&&(x=new Float32Array(m));for(let E=0,y=f;E!==v;++E,y+=4)o.copy(c[E]).applyMatrix4(S,a),o.normal.toArray(x,y),x[y+3]=o.constant}h.value=x,h.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function y1(i){let e=new WeakMap;function t(o,a){return a===Wr?o.mapping=Ps:a===ma&&(o.mapping=Ds),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Wr||a===ma)if(e.has(o)){const h=e.get(o).texture;return t(h,o.mapping)}else{const h=o.image;if(h&&h.height>0){const u=new bf(h.height);return u.fromEquirectangularTexture(i,o),e.set(o,u),o.addEventListener("dispose",s),t(u.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const h=e.get(a);h!==void 0&&(e.delete(a),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const sr=4,rh=[.125,.215,.35,.446,.526,.582],Ts=20,ec=new _l,oh=new Rt;let tc=null,nc=0,ic=0,sc=!1;const Es=(1+Math.sqrt(5))/2,tr=1/Es,ah=[new J(-Es,tr,0),new J(Es,tr,0),new J(-tr,0,Es),new J(tr,0,Es),new J(0,Es,-tr),new J(0,Es,tr),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],b1=new J;class $a{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=b1}=r;tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,a),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tc,nc,ic),this._renderer.xr.enabled=sc,e.scissorTest=!1,Wo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ps||e.mapping===Ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:hi,format:Qn,colorSpace:fs,depthBuffer:!1},s=lh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lh(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E1(r)),this._blurMaterial=T1(r,e,t)}return s}_compileMaterial(e){const t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,ec)}_sceneToCubeUV(e,t,n,s,r){const h=new ci(90,1,t,n),u=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,f=c.toneMapping;c.getClearColor(oh),c.toneMapping=$i,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(s),c.clearDepth(),c.setRenderTarget(null));const v=new Nn({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),x=new Xe(new _i,v);let m=!1;const S=e.background;S?S.isColor&&(v.color.copy(S),e.background=null,m=!0):(v.color.copy(oh),m=!0);for(let E=0;E<6;E++){const y=E%3;y===0?(h.up.set(0,u[E],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+l[E],r.y,r.z)):y===1?(h.up.set(0,0,u[E]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+l[E],r.z)):(h.up.set(0,u[E],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+l[E]));const F=this._cubeSize;Wo(s,y*F,E>2?F:0,F,F),c.setRenderTarget(s),m&&c.render(x,h),c.render(e,h)}x.geometry.dispose(),x.material.dispose(),c.toneMapping=f,c.autoClear=d,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ps||e.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ch());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const h=this._cubeSize;Wo(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(o,ec)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ah[(s-r-1)%ah.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const h=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,c=new Xe(this._lodPlanes[s],u),d=u.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ts-1),v=r/p,x=isFinite(r)?1+Math.floor(l*v):Ts;x>Ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ts}`);const m=[];let S=0;for(let q=0;q<Ts;++q){const z=q/v,w=Math.exp(-z*z/2);m.push(w),q===0?S+=w:q<x&&(S+=2*w)}for(let q=0;q<m.length;q++)m[q]=m[q]/S;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:E}=this;d.dTheta.value=p,d.mipInt.value=E-n;const y=this._sizeLods[s],F=3*y*(s>E-sr?s-E+sr:0),I=4*(this._cubeSize-y);Wo(t,F,I,3*y,2*y),h.setRenderTarget(t),h.render(c,ec)}}function E1(i){const e=[],t=[],n=[];let s=i;const r=i-sr+1+rh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let h=1/a;o>i-sr?h=rh[o-i+sr-1]:o===0&&(h=0),n.push(h);const u=1/(a-2),l=-u,c=1+u,d=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,p=6,v=3,x=2,m=1,S=new Float32Array(v*p*f),E=new Float32Array(x*p*f),y=new Float32Array(m*p*f);for(let I=0;I<f;I++){const q=I%3*2/3-1,z=I>2?0:-1,w=[q,z,0,q+2/3,z,0,q+2/3,z+1,0,q,z,0,q+2/3,z+1,0,q,z+1,0];S.set(w,v*p*I),E.set(d,x*p*I);const A=[I,I,I,I,I,I];y.set(A,m*p*I)}const F=new Kt;F.setAttribute("position",new Bn(S,v)),F.setAttribute("uv",new Bn(E,x)),F.setAttribute("faceIndex",new Bn(y,m)),e.push(F),s>sr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function lh(i,e,t){const n=new Jn(i,e,t);return n.texture.mapping=eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function T1(i,e,t){const n=new Float32Array(Ts),s=new J(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uu(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function ch(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uu(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function uh(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function uu(){return`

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
	`}function w1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const h=a.mapping,u=h===Wr||h===ma,l=h===Ps||h===Ds;if(u||l){let c=e.get(a);const d=c!==void 0?c.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new $a(i)),c=u?t.fromEquirectangular(a,c):t.fromCubemap(a,c),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),c.texture;if(c!==void 0)return c.texture;{const f=a.image;return u&&f&&f.height>0||l&&f&&s(f)?(t===null&&(t=new $a(i)),c=u?t.fromEquirectangular(a):t.fromCubemap(a),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),a.addEventListener("dispose",r),c.texture):null}}}return a}function s(a){let h=0;const u=6;for(let l=0;l<u;l++)a[l]!==void 0&&h++;return h===u}function r(a){const h=a.target;h.removeEventListener("dispose",r);const u=e.get(h);u!==void 0&&(e.delete(h),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function A1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Yr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function R1(i,e,t,n){const s={},r=new WeakMap;function o(c){const d=c.target;d.index!==null&&e.remove(d.index);for(const p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(c,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function h(c){const d=c.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function u(c){const d=[],f=c.index,p=c.attributes.position;let v=0;if(f!==null){const S=f.array;v=f.version;for(let E=0,y=S.length;E<y;E+=3){const F=S[E+0],I=S[E+1],q=S[E+2];d.push(F,I,I,q,q,F)}}else if(p!==void 0){const S=p.array;v=p.version;for(let E=0,y=S.length/3-1;E<y;E+=3){const F=E+0,I=E+1,q=E+2;d.push(F,I,I,q,q,F)}}else return;const x=new(mf(d)?Jc:Zc)(d,1);x.version=v;const m=r.get(c);m&&e.remove(m),r.set(c,x)}function l(c){const d=r.get(c);if(d){const f=c.index;f!==null&&d.version<f.version&&u(c)}else u(c);return r.get(c)}return{get:a,update:h,getWireframeAttribute:l}}function C1(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function h(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function u(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*o,p),t.update(f,n,p))}function l(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let x=0;for(let m=0;m<p;m++)x+=f[m];t.update(x,n,1)}function c(d,f,p,v){if(p===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<d.length;m++)u(d[m]/o,f[m],v[m]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,p);let m=0;for(let S=0;S<p;S++)m+=f[S]*v[S];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=u,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function P1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function D1(i,e,t){const n=new WeakMap,s=new mn;function r(o,a,h){const u=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=l!==void 0?l.length:0;let d=n.get(a);if(d===void 0||d.count!==c){let w=function(){q.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let E=0;f===!0&&(E=1),p===!0&&(E=2),v===!0&&(E=3);let y=a.attributes.position.count*E,F=1;y>e.maxTextureSize&&(F=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const I=new Float32Array(y*F*4*c),q=new Yc(I,y,F,c);q.type=gi,q.needsUpdate=!0;const z=E*4;for(let A=0;A<c;A++){const Y=x[A],ee=m[A],se=S[A],fe=y*F*4*A;for(let le=0;le<Y.count;le++){const _e=le*z;f===!0&&(s.fromBufferAttribute(Y,le),I[fe+_e+0]=s.x,I[fe+_e+1]=s.y,I[fe+_e+2]=s.z,I[fe+_e+3]=0),p===!0&&(s.fromBufferAttribute(ee,le),I[fe+_e+4]=s.x,I[fe+_e+5]=s.y,I[fe+_e+6]=s.z,I[fe+_e+7]=0),v===!0&&(s.fromBufferAttribute(se,le),I[fe+_e+8]=s.x,I[fe+_e+9]=s.y,I[fe+_e+10]=s.z,I[fe+_e+11]=se.itemSize===4?s.w:1)}}d={count:c,texture:q,size:new Ye(y,F)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<u.length;v++)f+=u[v];const p=a.morphTargetsRelative?1:1-f;h.getUniforms().setValue(i,"morphTargetBaseInfluence",p),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function I1(i,e,t,n){let s=new WeakMap;function r(h){const u=n.render.frame,l=h.geometry,c=e.get(h,l);if(s.get(c)!==u&&(e.update(c),s.set(c,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==u&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,u))),h.isSkinnedMesh){const d=h.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return c}function o(){s=new WeakMap}function a(h){const u=h.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}const jf=new On,hh=new ml(1,1),Yf=new Yc,Zf=new _f,Jf=new Kc,fh=[],dh=[],ph=new Float32Array(16),mh=new Float32Array(9),gh=new Float32Array(4);function Sr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=fh[s];if(r===void 0&&(r=new Float32Array(s),fh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Dn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function In(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ml(i,e){let t=dh[e];t===void 0&&(t=new Int32Array(e),dh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function L1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function U1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;i.uniform2fv(this.addr,e),In(t,e)}}function z1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dn(t,e))return;i.uniform3fv(this.addr,e),In(t,e)}}function N1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;i.uniform4fv(this.addr,e),In(t,e)}}function F1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),In(t,e)}else{if(Dn(t,n))return;gh.set(n),i.uniformMatrix2fv(this.addr,!1,gh),In(t,n)}}function O1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),In(t,e)}else{if(Dn(t,n))return;mh.set(n),i.uniformMatrix3fv(this.addr,!1,mh),In(t,n)}}function B1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),In(t,e)}else{if(Dn(t,n))return;ph.set(n),i.uniformMatrix4fv(this.addr,!1,ph),In(t,n)}}function k1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function V1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;i.uniform2iv(this.addr,e),In(t,e)}}function G1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;i.uniform3iv(this.addr,e),In(t,e)}}function H1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;i.uniform4iv(this.addr,e),In(t,e)}}function W1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function X1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;i.uniform2uiv(this.addr,e),In(t,e)}}function q1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;i.uniform3uiv(this.addr,e),In(t,e)}}function j1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;i.uniform4uiv(this.addr,e),In(t,e)}}function Y1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hh.compareFunction=qc,r=hh):r=jf,t.setTexture2D(e||r,s)}function Z1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zf,s)}function J1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Jf,s)}function $1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Yf,s)}function K1(i){switch(i){case 5126:return L1;case 35664:return U1;case 35665:return z1;case 35666:return N1;case 35674:return F1;case 35675:return O1;case 35676:return B1;case 5124:case 35670:return k1;case 35667:case 35671:return V1;case 35668:case 35672:return G1;case 35669:case 35673:return H1;case 5125:return W1;case 36294:return X1;case 36295:return q1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return $1}}function Q1(i,e){i.uniform1fv(this.addr,e)}function eg(i,e){const t=Sr(e,this.size,2);i.uniform2fv(this.addr,t)}function tg(i,e){const t=Sr(e,this.size,3);i.uniform3fv(this.addr,t)}function ng(i,e){const t=Sr(e,this.size,4);i.uniform4fv(this.addr,t)}function ig(i,e){const t=Sr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sg(i,e){const t=Sr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rg(i,e){const t=Sr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function og(i,e){i.uniform1iv(this.addr,e)}function ag(i,e){i.uniform2iv(this.addr,e)}function lg(i,e){i.uniform3iv(this.addr,e)}function cg(i,e){i.uniform4iv(this.addr,e)}function ug(i,e){i.uniform1uiv(this.addr,e)}function hg(i,e){i.uniform2uiv(this.addr,e)}function fg(i,e){i.uniform3uiv(this.addr,e)}function dg(i,e){i.uniform4uiv(this.addr,e)}function pg(i,e,t){const n=this.cache,s=e.length,r=Ml(t,s);Dn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||jf,r[o])}function mg(i,e,t){const n=this.cache,s=e.length,r=Ml(t,s);Dn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Zf,r[o])}function gg(i,e,t){const n=this.cache,s=e.length,r=Ml(t,s);Dn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Jf,r[o])}function xg(i,e,t){const n=this.cache,s=e.length,r=Ml(t,s);Dn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Yf,r[o])}function vg(i){switch(i){case 5126:return Q1;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return og;case 35667:case 35671:return ag;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return ug;case 36294:return hg;case 36295:return fg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return xg}}class _g{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=K1(t.type)}}class Mg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vg(t.type)}}class Sg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const rc=/(\w+)(\])?(\[|\.)?/g;function xh(i,e){i.seq.push(e),i.map[e.id]=e}function yg(i,e,t){const n=i.name,s=n.length;for(rc.lastIndex=0;;){const r=rc.exec(n),o=rc.lastIndex;let a=r[1];const h=r[2]==="]",u=r[3];if(h&&(a=a|0),u===void 0||u==="["&&o+2===s){xh(t,u===void 0?new _g(a,i,e):new Mg(a,i,e));break}else{let c=t.map[a];c===void 0&&(c=new Sg(a),xh(t,c)),t=c}}}class ta{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);yg(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function vh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const bg=37297;let Eg=0;function Tg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const _h=new qt;function wg(i){nn._getMatrix(_h,nn.workingColorSpace,i);const e=`mat3( ${_h.elements.map(t=>t.toFixed(4))} )`;switch(nn.getTransfer(i)){case Xr:return[e,"LinearTransferOETF"];case hn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Tg(i.getShaderSource(e),a)}else return r}function Ag(i,e){const t=wg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rg(i,e){let t;switch(e){case Ic:t="Linear";break;case Lc:t="Reinhard";break;case Uc:t="Cineon";break;case il:t="ACESFilmic";break;case Nc:t="AgX";break;case Fc:t="Neutral";break;case zc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xo=new J;function Cg(){nn.getLuminanceCoefficients(Xo);const i=Xo.x.toFixed(4),e=Xo.y.toFixed(4),t=Xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function Dg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ig(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Nr(i){return i!==""}function Sh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ec(i){return i.replace(Lg,zg)}const Ug=new Map;function zg(i,e){let t=Yt[e];if(t===void 0){const n=Ug.get(e);if(n!==void 0)t=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ec(t)}const Ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(i){return i.replace(Ng,Fg)}function Fg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Og(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ui&&(e="SHADOWMAP_TYPE_VSM"),e}function Bg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ps:case Ds:e="ENVMAP_TYPE_CUBE";break;case eo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ds:e="ENVMAP_MODE_REFRACTION";break}return e}function Vg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nl:e="ENVMAP_BLENDING_MULTIPLY";break;case ef:e="ENVMAP_BLENDING_MIX";break;case tf:e="ENVMAP_BLENDING_ADD";break}return e}function Gg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Hg(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const h=Og(t),u=Bg(t),l=kg(t),c=Vg(t),d=Gg(t),f=Pg(t),p=Dg(r),v=s.createProgram();let x,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Nr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Nr).join(`
`),m.length>0&&(m+=`
`)):(x=[Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),m=[Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?Yt.tonemapping_pars_fragment:"",t.toneMapping!==$i?Rg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Ag("linearToOutputTexel",t.outputColorSpace),Cg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Nr).join(`
`)),o=Ec(o),o=Sh(o,t),o=yh(o,t),a=Ec(a),a=Sh(a,t),a=yh(a,t),o=bh(o),a=bh(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const E=S+x+o,y=S+m+a,F=vh(s,s.VERTEX_SHADER,E),I=vh(s,s.FRAGMENT_SHADER,y);s.attachShader(v,F),s.attachShader(v,I),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function q(Y){if(i.debug.checkShaderErrors){const ee=s.getProgramInfoLog(v)||"",se=s.getShaderInfoLog(F)||"",fe=s.getShaderInfoLog(I)||"",le=ee.trim(),_e=se.trim(),Be=fe.trim();let pe=!0,Re=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(pe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,F,I);else{const ze=Mh(s,F,"vertex"),Je=Mh(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+Y.name+`
Material Type: `+Y.type+`

Program Info Log: `+le+`
`+ze+`
`+Je)}else le!==""?console.warn("THREE.WebGLProgram: Program Info Log:",le):(_e===""||Be==="")&&(Re=!1);Re&&(Y.diagnostics={runnable:pe,programLog:le,vertexShader:{log:_e,prefix:x},fragmentShader:{log:Be,prefix:m}})}s.deleteShader(F),s.deleteShader(I),z=new ta(s,v),w=Ig(s,v)}let z;this.getUniforms=function(){return z===void 0&&q(this),z};let w;this.getAttributes=function(){return w===void 0&&q(this),w};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(v,bg)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Eg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=F,this.fragmentShader=I,this}let Wg=0;class Xg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new qg(e),t.set(e,n)),n}}class qg{constructor(e){this.id=Wg++,this.code=e,this.usedTimes=0}}function jg(i,e,t,n,s,r,o){const a=new fl,h=new Xg,u=new Set,l=[],c=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return u.add(w),w===0?"uv":`uv${w}`}function x(w,A,Y,ee,se){const fe=ee.fog,le=se.geometry,_e=w.isMeshStandardMaterial?ee.environment:null,Be=(w.isMeshStandardMaterial?t:e).get(w.envMap||_e),pe=Be&&Be.mapping===eo?Be.image.height:null,Re=p[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const ze=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Je=ze!==void 0?ze.length:0;let Ie=0;le.morphAttributes.position!==void 0&&(Ie=1),le.morphAttributes.normal!==void 0&&(Ie=2),le.morphAttributes.color!==void 0&&(Ie=3);let We,at,De,ce;if(Re){const Te=Ei[Re];We=Te.vertexShader,at=Te.fragmentShader}else We=w.vertexShader,at=w.fragmentShader,h.update(w),De=h.getVertexShaderID(w),ce=h.getFragmentShaderID(w);const ue=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),Se=se.isInstancedMesh===!0,Ce=se.isBatchedMesh===!0,ut=!!w.map,Dt=!!w.matcap,Z=!!Be,Ne=!!w.aoMap,be=!!w.lightMap,Ee=!!w.bumpMap,Pe=!!w.normalMap,Fe=!!w.displacementMap,Ge=!!w.emissiveMap,Ke=!!w.metalnessMap,yt=!!w.roughnessMap,At=w.anisotropy>0,V=w.clearcoat>0,R=w.dispersion>0,de=w.iridescence>0,H=w.sheen>0,ge=w.transmission>0,ne=At&&!!w.anisotropyMap,ke=V&&!!w.clearcoatMap,b=V&&!!w.clearcoatNormalMap,N=V&&!!w.clearcoatRoughnessMap,W=de&&!!w.iridescenceMap,C=de&&!!w.iridescenceThicknessMap,k=H&&!!w.sheenColorMap,ie=H&&!!w.sheenRoughnessMap,$=!!w.specularMap,ae=!!w.specularColorMap,g=!!w.specularIntensityMap,_=ge&&!!w.transmissionMap,T=ge&&!!w.thicknessMap,P=!!w.gradientMap,G=!!w.alphaMap,O=w.alphaTest>0,X=!!w.alphaHash,U=!!w.extensions;let te=$i;w.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(te=i.toneMapping);const ve={shaderID:Re,shaderType:w.type,shaderName:w.name,vertexShader:We,fragmentShader:at,defines:w.defines,customVertexShaderID:De,customFragmentShaderID:ce,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ce,batchingColor:Ce&&se._colorsTexture!==null,instancing:Se,instancingColor:Se&&se.instanceColor!==null,instancingMorph:Se&&se.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:fs,alphaToCoverage:!!w.alphaToCoverage,map:ut,matcap:Dt,envMap:Z,envMapMode:Z&&Be.mapping,envMapCubeUVHeight:pe,aoMap:Ne,lightMap:be,bumpMap:Ee,normalMap:Pe,displacementMap:d&&Fe,emissiveMap:Ge,normalMapObjectSpace:Pe&&w.normalMapType===of,normalMapTangentSpace:Pe&&w.normalMapType===to,metalnessMap:Ke,roughnessMap:yt,anisotropy:At,anisotropyMap:ne,clearcoat:V,clearcoatMap:ke,clearcoatNormalMap:b,clearcoatRoughnessMap:N,dispersion:R,iridescence:de,iridescenceMap:W,iridescenceThicknessMap:C,sheen:H,sheenColorMap:k,sheenRoughnessMap:ie,specularMap:$,specularColorMap:ae,specularIntensityMap:g,transmission:ge,transmissionMap:_,thicknessMap:T,gradientMap:P,opaque:w.transparent===!1&&w.blending===As&&w.alphaToCoverage===!1,alphaMap:G,alphaTest:O,alphaHash:X,combine:w.combine,mapUv:ut&&v(w.map.channel),aoMapUv:Ne&&v(w.aoMap.channel),lightMapUv:be&&v(w.lightMap.channel),bumpMapUv:Ee&&v(w.bumpMap.channel),normalMapUv:Pe&&v(w.normalMap.channel),displacementMapUv:Fe&&v(w.displacementMap.channel),emissiveMapUv:Ge&&v(w.emissiveMap.channel),metalnessMapUv:Ke&&v(w.metalnessMap.channel),roughnessMapUv:yt&&v(w.roughnessMap.channel),anisotropyMapUv:ne&&v(w.anisotropyMap.channel),clearcoatMapUv:ke&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:b&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:W&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:C&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:k&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:ie&&v(w.sheenRoughnessMap.channel),specularMapUv:$&&v(w.specularMap.channel),specularColorMapUv:ae&&v(w.specularColorMap.channel),specularIntensityMapUv:g&&v(w.specularIntensityMap.channel),transmissionMapUv:_&&v(w.transmissionMap.channel),thicknessMapUv:T&&v(w.thicknessMap.channel),alphaMapUv:G&&v(w.alphaMap.channel),vertexTangents:!!le.attributes.tangent&&(Pe||At),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,pointsUvs:se.isPoints===!0&&!!le.attributes.uv&&(ut||G),fog:!!fe,useFog:w.fog===!0,fogExp2:!!fe&&fe.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:Le,skinning:se.isSkinnedMesh===!0,morphTargets:le.morphAttributes.position!==void 0,morphNormals:le.morphAttributes.normal!==void 0,morphColors:le.morphAttributes.color!==void 0,morphTargetsCount:Je,morphTextureStride:Ie,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&Y.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:ut&&w.map.isVideoTexture===!0&&nn.getTransfer(w.map.colorSpace)===hn,decodeVideoTextureEmissive:Ge&&w.emissiveMap.isVideoTexture===!0&&nn.getTransfer(w.emissiveMap.colorSpace)===hn,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===on,flipSided:w.side===Fn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:U&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(U&&w.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ve.vertexUv1s=u.has(1),ve.vertexUv2s=u.has(2),ve.vertexUv3s=u.has(3),u.clear(),ve}function m(w){const A=[];if(w.shaderID?A.push(w.shaderID):(A.push(w.customVertexShaderID),A.push(w.customFragmentShaderID)),w.defines!==void 0)for(const Y in w.defines)A.push(Y),A.push(w.defines[Y]);return w.isRawShaderMaterial===!1&&(S(A,w),E(A,w),A.push(i.outputColorSpace)),A.push(w.customProgramCacheKey),A.join()}function S(w,A){w.push(A.precision),w.push(A.outputColorSpace),w.push(A.envMapMode),w.push(A.envMapCubeUVHeight),w.push(A.mapUv),w.push(A.alphaMapUv),w.push(A.lightMapUv),w.push(A.aoMapUv),w.push(A.bumpMapUv),w.push(A.normalMapUv),w.push(A.displacementMapUv),w.push(A.emissiveMapUv),w.push(A.metalnessMapUv),w.push(A.roughnessMapUv),w.push(A.anisotropyMapUv),w.push(A.clearcoatMapUv),w.push(A.clearcoatNormalMapUv),w.push(A.clearcoatRoughnessMapUv),w.push(A.iridescenceMapUv),w.push(A.iridescenceThicknessMapUv),w.push(A.sheenColorMapUv),w.push(A.sheenRoughnessMapUv),w.push(A.specularMapUv),w.push(A.specularColorMapUv),w.push(A.specularIntensityMapUv),w.push(A.transmissionMapUv),w.push(A.thicknessMapUv),w.push(A.combine),w.push(A.fogExp2),w.push(A.sizeAttenuation),w.push(A.morphTargetsCount),w.push(A.morphAttributeCount),w.push(A.numDirLights),w.push(A.numPointLights),w.push(A.numSpotLights),w.push(A.numSpotLightMaps),w.push(A.numHemiLights),w.push(A.numRectAreaLights),w.push(A.numDirLightShadows),w.push(A.numPointLightShadows),w.push(A.numSpotLightShadows),w.push(A.numSpotLightShadowsWithMaps),w.push(A.numLightProbes),w.push(A.shadowMapType),w.push(A.toneMapping),w.push(A.numClippingPlanes),w.push(A.numClipIntersection),w.push(A.depthPacking)}function E(w,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),A.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){const A=p[w.type];let Y;if(A){const ee=Ei[A];Y=wi.clone(ee.uniforms)}else Y=w.uniforms;return Y}function F(w,A){let Y;for(let ee=0,se=l.length;ee<se;ee++){const fe=l[ee];if(fe.cacheKey===A){Y=fe,++Y.usedTimes;break}}return Y===void 0&&(Y=new Hg(i,A,w,r),l.push(Y)),Y}function I(w){if(--w.usedTimes===0){const A=l.indexOf(w);l[A]=l[l.length-1],l.pop(),w.destroy()}}function q(w){h.remove(w)}function z(){h.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:y,acquireProgram:F,releaseProgram:I,releaseShaderCache:q,programs:l,dispose:z}}function Yg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Zg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Th(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(c,d,f,p,v,x){let m=i[e];return m===void 0?(m={id:c.id,object:c,geometry:d,material:f,groupOrder:p,renderOrder:c.renderOrder,z:v,group:x},i[e]=m):(m.id=c.id,m.object=c,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=c.renderOrder,m.z=v,m.group=x),e++,m}function a(c,d,f,p,v,x){const m=o(c,d,f,p,v,x);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function h(c,d,f,p,v,x){const m=o(c,d,f,p,v,x);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function u(c,d){t.length>1&&t.sort(c||Zg),n.length>1&&n.sort(d||Th),s.length>1&&s.sort(d||Th)}function l(){for(let c=e,d=i.length;c<d;c++){const f=i[c];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:l,sort:u}}function Jg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new wh,i.set(n,[o])):s>=r.length?(o=new wh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function $g(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new Rt};break;case"SpotLight":t={position:new J,direction:new J,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":t={color:new Rt,position:new J,halfWidth:new J,halfHeight:new J};break}return i[e.id]=t,t}}}function Kg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Qg=0;function e2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function t2(i){const e=new $g,t=Kg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new J);const s=new J,r=new tn,o=new tn;function a(u){let l=0,c=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,p=0,v=0,x=0,m=0,S=0,E=0,y=0,F=0,I=0,q=0;u.sort(e2);for(let w=0,A=u.length;w<A;w++){const Y=u[w],ee=Y.color,se=Y.intensity,fe=Y.distance,le=Y.shadow&&Y.shadow.map?Y.shadow.map.texture:null;if(Y.isAmbientLight)l+=ee.r*se,c+=ee.g*se,d+=ee.b*se;else if(Y.isLightProbe){for(let _e=0;_e<9;_e++)n.probe[_e].addScaledVector(Y.sh.coefficients[_e],se);q++}else if(Y.isDirectionalLight){const _e=e.get(Y);if(_e.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){const Be=Y.shadow,pe=t.get(Y);pe.shadowIntensity=Be.intensity,pe.shadowBias=Be.bias,pe.shadowNormalBias=Be.normalBias,pe.shadowRadius=Be.radius,pe.shadowMapSize=Be.mapSize,n.directionalShadow[f]=pe,n.directionalShadowMap[f]=le,n.directionalShadowMatrix[f]=Y.shadow.matrix,S++}n.directional[f]=_e,f++}else if(Y.isSpotLight){const _e=e.get(Y);_e.position.setFromMatrixPosition(Y.matrixWorld),_e.color.copy(ee).multiplyScalar(se),_e.distance=fe,_e.coneCos=Math.cos(Y.angle),_e.penumbraCos=Math.cos(Y.angle*(1-Y.penumbra)),_e.decay=Y.decay,n.spot[v]=_e;const Be=Y.shadow;if(Y.map&&(n.spotLightMap[F]=Y.map,F++,Be.updateMatrices(Y),Y.castShadow&&I++),n.spotLightMatrix[v]=Be.matrix,Y.castShadow){const pe=t.get(Y);pe.shadowIntensity=Be.intensity,pe.shadowBias=Be.bias,pe.shadowNormalBias=Be.normalBias,pe.shadowRadius=Be.radius,pe.shadowMapSize=Be.mapSize,n.spotShadow[v]=pe,n.spotShadowMap[v]=le,y++}v++}else if(Y.isRectAreaLight){const _e=e.get(Y);_e.color.copy(ee).multiplyScalar(se),_e.halfWidth.set(Y.width*.5,0,0),_e.halfHeight.set(0,Y.height*.5,0),n.rectArea[x]=_e,x++}else if(Y.isPointLight){const _e=e.get(Y);if(_e.color.copy(Y.color).multiplyScalar(Y.intensity),_e.distance=Y.distance,_e.decay=Y.decay,Y.castShadow){const Be=Y.shadow,pe=t.get(Y);pe.shadowIntensity=Be.intensity,pe.shadowBias=Be.bias,pe.shadowNormalBias=Be.normalBias,pe.shadowRadius=Be.radius,pe.shadowMapSize=Be.mapSize,pe.shadowCameraNear=Be.camera.near,pe.shadowCameraFar=Be.camera.far,n.pointShadow[p]=pe,n.pointShadowMap[p]=le,n.pointShadowMatrix[p]=Y.shadow.matrix,E++}n.point[p]=_e,p++}else if(Y.isHemisphereLight){const _e=e.get(Y);_e.skyColor.copy(Y.color).multiplyScalar(se),_e.groundColor.copy(Y.groundColor).multiplyScalar(se),n.hemi[m]=_e,m++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=d;const z=n.hash;(z.directionalLength!==f||z.pointLength!==p||z.spotLength!==v||z.rectAreaLength!==x||z.hemiLength!==m||z.numDirectionalShadows!==S||z.numPointShadows!==E||z.numSpotShadows!==y||z.numSpotMaps!==F||z.numLightProbes!==q)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=x,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=y+F-I,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=q,z.directionalLength=f,z.pointLength=p,z.spotLength=v,z.rectAreaLength=x,z.hemiLength=m,z.numDirectionalShadows=S,z.numPointShadows=E,z.numSpotShadows=y,z.numSpotMaps=F,z.numLightProbes=q,n.version=Qg++)}function h(u,l){let c=0,d=0,f=0,p=0,v=0;const x=l.matrixWorldInverse;for(let m=0,S=u.length;m<S;m++){const E=u[m];if(E.isDirectionalLight){const y=n.directional[c];y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),c++}else if(E.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),f++}else if(E.isRectAreaLight){const y=n.rectArea[p];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(E.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(E.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(x),d++}else if(E.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(x),v++}}}return{setup:a,setupView:h,state:n}}function Ah(i){const e=new t2(i),t=[],n=[];function s(l){u.camera=l,t.length=0,n.length=0}function r(l){t.push(l)}function o(l){n.push(l)}function a(){e.setup(t)}function h(l){e.setupView(t,l)}const u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function n2(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Ah(i),e.set(s,[a])):r>=o.length?(a=new Ah(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const i2=`void main() {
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
}`;function r2(i,e,t){let n=new pl;const s=new Ye,r=new Ye,o=new mn,a=new Vf({depthPacking:rf}),h=new Gf,u={},l=t.maxTextureSize,c={[Oi]:Fn,[Fn]:Oi,[on]:on},d=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:i2,fragmentShader:s2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Kt;p.setAttribute("position",new Bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Xe(p,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cc;let m=this.type;this.render=function(I,q,z){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||I.length===0)return;const w=i.getRenderTarget(),A=i.getActiveCubeFace(),Y=i.getActiveMipmapLevel(),ee=i.state;ee.setBlending(zn),ee.buffers.depth.getReversed()===!0?ee.buffers.color.setClear(0,0,0,0):ee.buffers.color.setClear(1,1,1,1),ee.buffers.depth.setTest(!0),ee.setScissorTest(!1);const se=m!==Ui&&this.type===Ui,fe=m===Ui&&this.type!==Ui;for(let le=0,_e=I.length;le<_e;le++){const Be=I[le],pe=Be.shadow;if(pe===void 0){console.warn("THREE.WebGLShadowMap:",Be,"has no shadow.");continue}if(pe.autoUpdate===!1&&pe.needsUpdate===!1)continue;s.copy(pe.mapSize);const Re=pe.getFrameExtents();if(s.multiply(Re),r.copy(pe.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/Re.x),s.x=r.x*Re.x,pe.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/Re.y),s.y=r.y*Re.y,pe.mapSize.y=r.y)),pe.map===null||se===!0||fe===!0){const Je=this.type!==Ui?{minFilter:Xn,magFilter:Xn}:{};pe.map!==null&&pe.map.dispose(),pe.map=new Jn(s.x,s.y,Je),pe.map.texture.name=Be.name+".shadowMap",pe.camera.updateProjectionMatrix()}i.setRenderTarget(pe.map),i.clear();const ze=pe.getViewportCount();for(let Je=0;Je<ze;Je++){const Ie=pe.getViewport(Je);o.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),ee.viewport(o),pe.updateMatrices(Be,Je),n=pe.getFrustum(),y(q,z,pe.camera,Be,this.type)}pe.isPointLightShadow!==!0&&this.type===Ui&&S(pe,z),pe.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(w,A,Y)};function S(I,q){const z=e.update(v);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Jn(s.x,s.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(q,null,z,d,v,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(q,null,z,f,v,null)}function E(I,q,z,w){let A=null;const Y=z.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(Y!==void 0)A=Y;else if(A=z.isPointLight===!0?h:a,i.localClippingEnabled&&q.clipShadows===!0&&Array.isArray(q.clippingPlanes)&&q.clippingPlanes.length!==0||q.displacementMap&&q.displacementScale!==0||q.alphaMap&&q.alphaTest>0||q.map&&q.alphaTest>0||q.alphaToCoverage===!0){const ee=A.uuid,se=q.uuid;let fe=u[ee];fe===void 0&&(fe={},u[ee]=fe);let le=fe[se];le===void 0&&(le=A.clone(),fe[se]=le,q.addEventListener("dispose",F)),A=le}if(A.visible=q.visible,A.wireframe=q.wireframe,w===Ui?A.side=q.shadowSide!==null?q.shadowSide:q.side:A.side=q.shadowSide!==null?q.shadowSide:c[q.side],A.alphaMap=q.alphaMap,A.alphaTest=q.alphaToCoverage===!0?.5:q.alphaTest,A.map=q.map,A.clipShadows=q.clipShadows,A.clippingPlanes=q.clippingPlanes,A.clipIntersection=q.clipIntersection,A.displacementMap=q.displacementMap,A.displacementScale=q.displacementScale,A.displacementBias=q.displacementBias,A.wireframeLinewidth=q.wireframeLinewidth,A.linewidth=q.linewidth,z.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const ee=i.properties.get(A);ee.light=z}return A}function y(I,q,z,w,A){if(I.visible===!1)return;if(I.layers.test(q.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&A===Ui)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,I.matrixWorld);const se=e.update(I),fe=I.material;if(Array.isArray(fe)){const le=se.groups;for(let _e=0,Be=le.length;_e<Be;_e++){const pe=le[_e],Re=fe[pe.materialIndex];if(Re&&Re.visible){const ze=E(I,Re,w,A);I.onBeforeShadow(i,I,q,z,se,ze,pe),i.renderBufferDirect(z,null,se,ze,I,pe),I.onAfterShadow(i,I,q,z,se,ze,pe)}}}else if(fe.visible){const le=E(I,fe,w,A);I.onBeforeShadow(i,I,q,z,se,le,null),i.renderBufferDirect(z,null,se,le,I,null),I.onAfterShadow(i,I,q,z,se,le,null)}}const ee=I.children;for(let se=0,fe=ee.length;se<fe;se++)y(ee[se],q,z,w,A)}function F(I){I.target.removeEventListener("dispose",F);for(const z in u){const w=u[z],A=I.target.uuid;A in w&&(w[A].dispose(),delete w[A])}}}const o2={[la]:ca,[ua]:da,[ha]:pa,[Cs]:fa,[ca]:la,[da]:ua,[pa]:ha,[fa]:Cs};function a2(i,e){function t(){let _=!1;const T=new mn;let P=null;const G=new mn(0,0,0,0);return{setMask:function(O){P!==O&&!_&&(i.colorMask(O,O,O,O),P=O)},setLocked:function(O){_=O},setClear:function(O,X,U,te,ve){ve===!0&&(O*=te,X*=te,U*=te),T.set(O,X,U,te),G.equals(T)===!1&&(i.clearColor(O,X,U,te),G.copy(T))},reset:function(){_=!1,P=null,G.set(-1,0,0,0)}}}function n(){let _=!1,T=!1,P=null,G=null,O=null;return{setReversed:function(X){if(T!==X){const U=e.get("EXT_clip_control");X?U.clipControlEXT(U.LOWER_LEFT_EXT,U.ZERO_TO_ONE_EXT):U.clipControlEXT(U.LOWER_LEFT_EXT,U.NEGATIVE_ONE_TO_ONE_EXT),T=X;const te=O;O=null,this.setClear(te)}},getReversed:function(){return T},setTest:function(X){X?ue(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(X){P!==X&&!_&&(i.depthMask(X),P=X)},setFunc:function(X){if(T&&(X=o2[X]),G!==X){switch(X){case la:i.depthFunc(i.NEVER);break;case ca:i.depthFunc(i.ALWAYS);break;case ua:i.depthFunc(i.LESS);break;case Cs:i.depthFunc(i.LEQUAL);break;case ha:i.depthFunc(i.EQUAL);break;case fa:i.depthFunc(i.GEQUAL);break;case da:i.depthFunc(i.GREATER);break;case pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}G=X}},setLocked:function(X){_=X},setClear:function(X){O!==X&&(T&&(X=1-X),i.clearDepth(X),O=X)},reset:function(){_=!1,P=null,G=null,O=null,T=!1}}}function s(){let _=!1,T=null,P=null,G=null,O=null,X=null,U=null,te=null,ve=null;return{setTest:function(Te){_||(Te?ue(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(Te){T!==Te&&!_&&(i.stencilMask(Te),T=Te)},setFunc:function(Te,Ve,rt){(P!==Te||G!==Ve||O!==rt)&&(i.stencilFunc(Te,Ve,rt),P=Te,G=Ve,O=rt)},setOp:function(Te,Ve,rt){(X!==Te||U!==Ve||te!==rt)&&(i.stencilOp(Te,Ve,rt),X=Te,U=Ve,te=rt)},setLocked:function(Te){_=Te},setClear:function(Te){ve!==Te&&(i.clearStencil(Te),ve=Te)},reset:function(){_=!1,T=null,P=null,G=null,O=null,X=null,U=null,te=null,ve=null}}}const r=new t,o=new n,a=new s,h=new WeakMap,u=new WeakMap;let l={},c={},d=new WeakMap,f=[],p=null,v=!1,x=null,m=null,S=null,E=null,y=null,F=null,I=null,q=new Rt(0,0,0),z=0,w=!1,A=null,Y=null,ee=null,se=null,fe=null;const le=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let _e=!1,Be=0;const pe=i.getParameter(i.VERSION);pe.indexOf("WebGL")!==-1?(Be=parseFloat(/^WebGL (\d)/.exec(pe)[1]),_e=Be>=1):pe.indexOf("OpenGL ES")!==-1&&(Be=parseFloat(/^OpenGL ES (\d)/.exec(pe)[1]),_e=Be>=2);let Re=null,ze={};const Je=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),We=new mn().fromArray(Je),at=new mn().fromArray(Ie);function De(_,T,P,G){const O=new Uint8Array(4),X=i.createTexture();i.bindTexture(_,X),i.texParameteri(_,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(_,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let U=0;U<P;U++)_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY?i.texImage3D(T,0,i.RGBA,1,1,G,0,i.RGBA,i.UNSIGNED_BYTE,O):i.texImage2D(T+U,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,O);return X}const ce={};ce[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(i.DEPTH_TEST),o.setFunc(Cs),Ee(!1),Pe(pc),ue(i.CULL_FACE),Ne(zn);function ue(_){l[_]!==!0&&(i.enable(_),l[_]=!0)}function Le(_){l[_]!==!1&&(i.disable(_),l[_]=!1)}function Se(_,T){return c[_]!==T?(i.bindFramebuffer(_,T),c[_]=T,_===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=T),_===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=T),!0):!1}function Ce(_,T){let P=f,G=!1;if(_){P=d.get(T),P===void 0&&(P=[],d.set(T,P));const O=_.textures;if(P.length!==O.length||P[0]!==i.COLOR_ATTACHMENT0){for(let X=0,U=O.length;X<U;X++)P[X]=i.COLOR_ATTACHMENT0+X;P.length=O.length,G=!0}}else P[0]!==i.BACK&&(P[0]=i.BACK,G=!0);G&&i.drawBuffers(P)}function ut(_){return p!==_?(i.useProgram(_),p=_,!0):!1}const Dt={[mi]:i.FUNC_ADD,[kh]:i.FUNC_SUBTRACT,[Vh]:i.FUNC_REVERSE_SUBTRACT};Dt[Gh]=i.MIN,Dt[Hh]=i.MAX;const Z={[ir]:i.ZERO,[Wh]:i.ONE,[Xh]:i.SRC_COLOR,[sa]:i.SRC_ALPHA,[Zh]:i.SRC_ALPHA_SATURATE,[aa]:i.DST_COLOR,[oa]:i.DST_ALPHA,[qh]:i.ONE_MINUS_SRC_COLOR,[ra]:i.ONE_MINUS_SRC_ALPHA,[Yh]:i.ONE_MINUS_DST_COLOR,[jh]:i.ONE_MINUS_DST_ALPHA,[Jh]:i.CONSTANT_COLOR,[$h]:i.ONE_MINUS_CONSTANT_COLOR,[Kh]:i.CONSTANT_ALPHA,[Qh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ne(_,T,P,G,O,X,U,te,ve,Te){if(_===zn){v===!0&&(Le(i.BLEND),v=!1);return}if(v===!1&&(ue(i.BLEND),v=!0),_!==Dc){if(_!==x||Te!==w){if((m!==mi||y!==mi)&&(i.blendEquation(i.FUNC_ADD),m=mi,y=mi),Te)switch(_){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ia:i.blendFunc(i.ONE,i.ONE);break;case mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",_);break}else switch(_){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ia:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",_);break}S=null,E=null,F=null,I=null,q.set(0,0,0),z=0,x=_,w=Te}return}O=O||T,X=X||P,U=U||G,(T!==m||O!==y)&&(i.blendEquationSeparate(Dt[T],Dt[O]),m=T,y=O),(P!==S||G!==E||X!==F||U!==I)&&(i.blendFuncSeparate(Z[P],Z[G],Z[X],Z[U]),S=P,E=G,F=X,I=U),(te.equals(q)===!1||ve!==z)&&(i.blendColor(te.r,te.g,te.b,ve),q.copy(te),z=ve),x=_,w=!1}function be(_,T){_.side===on?Le(i.CULL_FACE):ue(i.CULL_FACE);let P=_.side===Fn;T&&(P=!P),Ee(P),_.blending===As&&_.transparent===!1?Ne(zn):Ne(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),o.setFunc(_.depthFunc),o.setTest(_.depthTest),o.setMask(_.depthWrite),r.setMask(_.colorWrite);const G=_.stencilWrite;a.setTest(G),G&&(a.setMask(_.stencilWriteMask),a.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),a.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),Ge(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(_){A!==_&&(_?i.frontFace(i.CW):i.frontFace(i.CCW),A=_)}function Pe(_){_!==Oh?(ue(i.CULL_FACE),_!==Y&&(_===pc?i.cullFace(i.BACK):_===Bh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),Y=_}function Fe(_){_!==ee&&(_e&&i.lineWidth(_),ee=_)}function Ge(_,T,P){_?(ue(i.POLYGON_OFFSET_FILL),(se!==T||fe!==P)&&(i.polygonOffset(T,P),se=T,fe=P)):Le(i.POLYGON_OFFSET_FILL)}function Ke(_){_?ue(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function yt(_){_===void 0&&(_=i.TEXTURE0+le-1),Re!==_&&(i.activeTexture(_),Re=_)}function At(_,T,P){P===void 0&&(Re===null?P=i.TEXTURE0+le-1:P=Re);let G=ze[P];G===void 0&&(G={type:void 0,texture:void 0},ze[P]=G),(G.type!==_||G.texture!==T)&&(Re!==P&&(i.activeTexture(P),Re=P),i.bindTexture(_,T||ce[_]),G.type=_,G.texture=T)}function V(){const _=ze[Re];_!==void 0&&_.type!==void 0&&(i.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)}function R(){try{i.compressedTexImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function de(){try{i.compressedTexImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function H(){try{i.texSubImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function ge(){try{i.texSubImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function b(){try{i.texStorage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function N(){try{i.texStorage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function W(){try{i.texImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function C(){try{i.texImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function k(_){We.equals(_)===!1&&(i.scissor(_.x,_.y,_.z,_.w),We.copy(_))}function ie(_){at.equals(_)===!1&&(i.viewport(_.x,_.y,_.z,_.w),at.copy(_))}function $(_,T){let P=u.get(T);P===void 0&&(P=new WeakMap,u.set(T,P));let G=P.get(_);G===void 0&&(G=i.getUniformBlockIndex(T,_.name),P.set(_,G))}function ae(_,T){const G=u.get(T).get(_);h.get(T)!==G&&(i.uniformBlockBinding(T,G,_.__bindingPointIndex),h.set(T,G))}function g(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},Re=null,ze={},c={},d=new WeakMap,f=[],p=null,v=!1,x=null,m=null,S=null,E=null,y=null,F=null,I=null,q=new Rt(0,0,0),z=0,w=!1,A=null,Y=null,ee=null,se=null,fe=null,We.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:Le,bindFramebuffer:Se,drawBuffers:Ce,useProgram:ut,setBlending:Ne,setMaterial:be,setFlipSided:Ee,setCullFace:Pe,setLineWidth:Fe,setPolygonOffset:Ge,setScissorTest:Ke,activeTexture:yt,bindTexture:At,unbindTexture:V,compressedTexImage2D:R,compressedTexImage3D:de,texImage2D:W,texImage3D:C,updateUBOMapping:$,uniformBlockBinding:ae,texStorage2D:b,texStorage3D:N,texSubImage2D:H,texSubImage3D:ge,compressedTexSubImage2D:ne,compressedTexSubImage3D:ke,scissor:k,viewport:ie,reset:g}}function l2(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ye,l=new WeakMap;let c;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(V,R){return f?new OffscreenCanvas(V,R):qa("canvas")}function v(V,R,de){let H=1;const ge=At(V);if((ge.width>de||ge.height>de)&&(H=de/Math.max(ge.width,ge.height)),H<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){const ne=Math.floor(H*ge.width),ke=Math.floor(H*ge.height);c===void 0&&(c=p(ne,ke));const b=R?p(ne,ke):c;return b.width=ne,b.height=ke,b.getContext("2d").drawImage(V,0,0,ne,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+ne+"x"+ke+")."),b}else return"data"in V&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),V;return V}function x(V){return V.generateMipmaps}function m(V){i.generateMipmap(V)}function S(V){return V.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?i.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(V,R,de,H,ge=!1){if(V!==null){if(i[V]!==void 0)return i[V];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let ne=R;if(R===i.RED&&(de===i.FLOAT&&(ne=i.R32F),de===i.HALF_FLOAT&&(ne=i.R16F),de===i.UNSIGNED_BYTE&&(ne=i.R8)),R===i.RED_INTEGER&&(de===i.UNSIGNED_BYTE&&(ne=i.R8UI),de===i.UNSIGNED_SHORT&&(ne=i.R16UI),de===i.UNSIGNED_INT&&(ne=i.R32UI),de===i.BYTE&&(ne=i.R8I),de===i.SHORT&&(ne=i.R16I),de===i.INT&&(ne=i.R32I)),R===i.RG&&(de===i.FLOAT&&(ne=i.RG32F),de===i.HALF_FLOAT&&(ne=i.RG16F),de===i.UNSIGNED_BYTE&&(ne=i.RG8)),R===i.RG_INTEGER&&(de===i.UNSIGNED_BYTE&&(ne=i.RG8UI),de===i.UNSIGNED_SHORT&&(ne=i.RG16UI),de===i.UNSIGNED_INT&&(ne=i.RG32UI),de===i.BYTE&&(ne=i.RG8I),de===i.SHORT&&(ne=i.RG16I),de===i.INT&&(ne=i.RG32I)),R===i.RGB_INTEGER&&(de===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),de===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),de===i.UNSIGNED_INT&&(ne=i.RGB32UI),de===i.BYTE&&(ne=i.RGB8I),de===i.SHORT&&(ne=i.RGB16I),de===i.INT&&(ne=i.RGB32I)),R===i.RGBA_INTEGER&&(de===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),de===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),de===i.UNSIGNED_INT&&(ne=i.RGBA32UI),de===i.BYTE&&(ne=i.RGBA8I),de===i.SHORT&&(ne=i.RGBA16I),de===i.INT&&(ne=i.RGBA32I)),R===i.RGB&&(de===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),de===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),R===i.RGBA){const ke=ge?Xr:nn.getTransfer(H);de===i.FLOAT&&(ne=i.RGBA32F),de===i.HALF_FLOAT&&(ne=i.RGBA16F),de===i.UNSIGNED_BYTE&&(ne=ke===hn?i.SRGB8_ALPHA8:i.RGBA8),de===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),de===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function y(V,R){let de;return V?R===null||R===hs||R===Is?de=i.DEPTH24_STENCIL8:R===gi?de=i.DEPTH32F_STENCIL8:R===hr&&(de=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===hs||R===Is?de=i.DEPTH_COMPONENT24:R===gi?de=i.DEPTH_COMPONENT32F:R===hr&&(de=i.DEPTH_COMPONENT16),de}function F(V,R){return x(V)===!0||V.isFramebufferTexture&&V.minFilter!==Xn&&V.minFilter!==ui?Math.log2(Math.max(R.width,R.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?R.mipmaps.length:1}function I(V){const R=V.target;R.removeEventListener("dispose",I),z(R),R.isVideoTexture&&l.delete(R)}function q(V){const R=V.target;R.removeEventListener("dispose",q),A(R)}function z(V){const R=n.get(V);if(R.__webglInit===void 0)return;const de=V.source,H=d.get(de);if(H){const ge=H[R.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&w(V),Object.keys(H).length===0&&d.delete(de)}n.remove(V)}function w(V){const R=n.get(V);i.deleteTexture(R.__webglTexture);const de=V.source,H=d.get(de);delete H[R.__cacheKey],o.memory.textures--}function A(V){const R=n.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),n.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(R.__webglFramebuffer[H]))for(let ge=0;ge<R.__webglFramebuffer[H].length;ge++)i.deleteFramebuffer(R.__webglFramebuffer[H][ge]);else i.deleteFramebuffer(R.__webglFramebuffer[H]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[H])}else{if(Array.isArray(R.__webglFramebuffer))for(let H=0;H<R.__webglFramebuffer.length;H++)i.deleteFramebuffer(R.__webglFramebuffer[H]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let H=0;H<R.__webglColorRenderbuffer.length;H++)R.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[H]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const de=V.textures;for(let H=0,ge=de.length;H<ge;H++){const ne=n.get(de[H]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(de[H])}n.remove(V)}let Y=0;function ee(){Y=0}function se(){const V=Y;return V>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+V+" texture units while this GPU supports only "+s.maxTextures),Y+=1,V}function fe(V){const R=[];return R.push(V.wrapS),R.push(V.wrapT),R.push(V.wrapR||0),R.push(V.magFilter),R.push(V.minFilter),R.push(V.anisotropy),R.push(V.internalFormat),R.push(V.format),R.push(V.type),R.push(V.generateMipmaps),R.push(V.premultiplyAlpha),R.push(V.flipY),R.push(V.unpackAlignment),R.push(V.colorSpace),R.join()}function le(V,R){const de=n.get(V);if(V.isVideoTexture&&Ke(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&de.__version!==V.version){const H=V.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(de,V,R);return}}else V.isExternalTexture&&(de.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,de.__webglTexture,i.TEXTURE0+R)}function _e(V,R){const de=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&de.__version!==V.version){ce(de,V,R);return}t.bindTexture(i.TEXTURE_2D_ARRAY,de.__webglTexture,i.TEXTURE0+R)}function Be(V,R){const de=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&de.__version!==V.version){ce(de,V,R);return}t.bindTexture(i.TEXTURE_3D,de.__webglTexture,i.TEXTURE0+R)}function pe(V,R){const de=n.get(V);if(V.version>0&&de.__version!==V.version){ue(de,V,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture,i.TEXTURE0+R)}const Re={[Wn]:i.REPEAT,[us]:i.CLAMP_TO_EDGE,[ga]:i.MIRRORED_REPEAT},ze={[Xn]:i.NEAREST,[nf]:i.NEAREST_MIPMAP_NEAREST,[Ur]:i.NEAREST_MIPMAP_LINEAR,[ui]:i.LINEAR,[Qo]:i.LINEAR_MIPMAP_NEAREST,[Zi]:i.LINEAR_MIPMAP_LINEAR},Je={[af]:i.NEVER,[df]:i.ALWAYS,[lf]:i.LESS,[qc]:i.LEQUAL,[cf]:i.EQUAL,[ff]:i.GEQUAL,[uf]:i.GREATER,[hf]:i.NOTEQUAL};function Ie(V,R){if(R.type===gi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===ui||R.magFilter===Qo||R.magFilter===Ur||R.magFilter===Zi||R.minFilter===ui||R.minFilter===Qo||R.minFilter===Ur||R.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(V,i.TEXTURE_WRAP_S,Re[R.wrapS]),i.texParameteri(V,i.TEXTURE_WRAP_T,Re[R.wrapT]),(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)&&i.texParameteri(V,i.TEXTURE_WRAP_R,Re[R.wrapR]),i.texParameteri(V,i.TEXTURE_MAG_FILTER,ze[R.magFilter]),i.texParameteri(V,i.TEXTURE_MIN_FILTER,ze[R.minFilter]),R.compareFunction&&(i.texParameteri(V,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(V,i.TEXTURE_COMPARE_FUNC,Je[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Xn||R.minFilter!==Ur&&R.minFilter!==Zi||R.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const de=e.get("EXT_texture_filter_anisotropic");i.texParameterf(V,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function We(V,R){let de=!1;V.__webglInit===void 0&&(V.__webglInit=!0,R.addEventListener("dispose",I));const H=R.source;let ge=d.get(H);ge===void 0&&(ge={},d.set(H,ge));const ne=fe(R);if(ne!==V.__cacheKey){ge[ne]===void 0&&(ge[ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,de=!0),ge[ne].usedTimes++;const ke=ge[V.__cacheKey];ke!==void 0&&(ge[V.__cacheKey].usedTimes--,ke.usedTimes===0&&w(R)),V.__cacheKey=ne,V.__webglTexture=ge[ne].texture}return de}function at(V,R,de){return Math.floor(Math.floor(V/de)/R)}function De(V,R,de,H){const ne=V.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,de,H,R.data);else{ne.sort((C,k)=>C.start-k.start);let ke=0;for(let C=1;C<ne.length;C++){const k=ne[ke],ie=ne[C],$=k.start+k.count,ae=at(ie.start,R.width,4),g=at(k.start,R.width,4);ie.start<=$+1&&ae===g&&at(ie.start+ie.count-1,R.width,4)===ae?k.count=Math.max(k.count,ie.start+ie.count-k.start):(++ke,ne[ke]=ie)}ne.length=ke+1;const b=i.getParameter(i.UNPACK_ROW_LENGTH),N=i.getParameter(i.UNPACK_SKIP_PIXELS),W=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let C=0,k=ne.length;C<k;C++){const ie=ne[C],$=Math.floor(ie.start/4),ae=Math.ceil(ie.count/4),g=$%R.width,_=Math.floor($/R.width),T=ae,P=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,g),i.pixelStorei(i.UNPACK_SKIP_ROWS,_),t.texSubImage2D(i.TEXTURE_2D,0,g,_,T,P,de,H,R.data)}V.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,b),i.pixelStorei(i.UNPACK_SKIP_PIXELS,N),i.pixelStorei(i.UNPACK_SKIP_ROWS,W)}}function ce(V,R,de){let H=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(H=i.TEXTURE_3D);const ge=We(V,R),ne=R.source;t.bindTexture(H,V.__webglTexture,i.TEXTURE0+de);const ke=n.get(ne);if(ne.version!==ke.__version||ge===!0){t.activeTexture(i.TEXTURE0+de);const b=nn.getPrimaries(nn.workingColorSpace),N=R.colorSpace===Yi?null:nn.getPrimaries(R.colorSpace),W=R.colorSpace===Yi||b===N?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let C=v(R.image,!1,s.maxTextureSize);C=yt(R,C);const k=r.convert(R.format,R.colorSpace),ie=r.convert(R.type);let $=E(R.internalFormat,k,ie,R.colorSpace,R.isVideoTexture);Ie(H,R);let ae;const g=R.mipmaps,_=R.isVideoTexture!==!0,T=ke.__version===void 0||ge===!0,P=ne.dataReady,G=F(R,C);if(R.isDepthTexture)$=y(R.format===Ls,R.type),T&&(_?t.texStorage2D(i.TEXTURE_2D,1,$,C.width,C.height):t.texImage2D(i.TEXTURE_2D,0,$,C.width,C.height,0,k,ie,null));else if(R.isDataTexture)if(g.length>0){_&&T&&t.texStorage2D(i.TEXTURE_2D,G,$,g[0].width,g[0].height);for(let O=0,X=g.length;O<X;O++)ae=g[O],_?P&&t.texSubImage2D(i.TEXTURE_2D,O,0,0,ae.width,ae.height,k,ie,ae.data):t.texImage2D(i.TEXTURE_2D,O,$,ae.width,ae.height,0,k,ie,ae.data);R.generateMipmaps=!1}else _?(T&&t.texStorage2D(i.TEXTURE_2D,G,$,C.width,C.height),P&&De(R,C,k,ie)):t.texImage2D(i.TEXTURE_2D,0,$,C.width,C.height,0,k,ie,C.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){_&&T&&t.texStorage3D(i.TEXTURE_2D_ARRAY,G,$,g[0].width,g[0].height,C.depth);for(let O=0,X=g.length;O<X;O++)if(ae=g[O],R.format!==Qn)if(k!==null)if(_){if(P)if(R.layerUpdates.size>0){const U=sh(ae.width,ae.height,R.format,R.type);for(const te of R.layerUpdates){const ve=ae.data.subarray(te*U/ae.data.BYTES_PER_ELEMENT,(te+1)*U/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,te,ae.width,ae.height,1,k,ve)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,0,ae.width,ae.height,C.depth,k,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,O,$,ae.width,ae.height,C.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _?P&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,0,ae.width,ae.height,C.depth,k,ie,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,O,$,ae.width,ae.height,C.depth,0,k,ie,ae.data)}else{_&&T&&t.texStorage2D(i.TEXTURE_2D,G,$,g[0].width,g[0].height);for(let O=0,X=g.length;O<X;O++)ae=g[O],R.format!==Qn?k!==null?_?P&&t.compressedTexSubImage2D(i.TEXTURE_2D,O,0,0,ae.width,ae.height,k,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,O,$,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_?P&&t.texSubImage2D(i.TEXTURE_2D,O,0,0,ae.width,ae.height,k,ie,ae.data):t.texImage2D(i.TEXTURE_2D,O,$,ae.width,ae.height,0,k,ie,ae.data)}else if(R.isDataArrayTexture)if(_){if(T&&t.texStorage3D(i.TEXTURE_2D_ARRAY,G,$,C.width,C.height,C.depth),P)if(R.layerUpdates.size>0){const O=sh(C.width,C.height,R.format,R.type);for(const X of R.layerUpdates){const U=C.data.subarray(X*O/C.data.BYTES_PER_ELEMENT,(X+1)*O/C.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,X,C.width,C.height,1,k,ie,U)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,C.width,C.height,C.depth,k,ie,C.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$,C.width,C.height,C.depth,0,k,ie,C.data);else if(R.isData3DTexture)_?(T&&t.texStorage3D(i.TEXTURE_3D,G,$,C.width,C.height,C.depth),P&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,C.width,C.height,C.depth,k,ie,C.data)):t.texImage3D(i.TEXTURE_3D,0,$,C.width,C.height,C.depth,0,k,ie,C.data);else if(R.isFramebufferTexture){if(T)if(_)t.texStorage2D(i.TEXTURE_2D,G,$,C.width,C.height);else{let O=C.width,X=C.height;for(let U=0;U<G;U++)t.texImage2D(i.TEXTURE_2D,U,$,O,X,0,k,ie,null),O>>=1,X>>=1}}else if(g.length>0){if(_&&T){const O=At(g[0]);t.texStorage2D(i.TEXTURE_2D,G,$,O.width,O.height)}for(let O=0,X=g.length;O<X;O++)ae=g[O],_?P&&t.texSubImage2D(i.TEXTURE_2D,O,0,0,k,ie,ae):t.texImage2D(i.TEXTURE_2D,O,$,k,ie,ae);R.generateMipmaps=!1}else if(_){if(T){const O=At(C);t.texStorage2D(i.TEXTURE_2D,G,$,O.width,O.height)}P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,k,ie,C)}else t.texImage2D(i.TEXTURE_2D,0,$,k,ie,C);x(R)&&m(H),ke.__version=ne.version,R.onUpdate&&R.onUpdate(R)}V.__version=R.version}function ue(V,R,de){if(R.image.length!==6)return;const H=We(V,R),ge=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+de);const ne=n.get(ge);if(ge.version!==ne.__version||H===!0){t.activeTexture(i.TEXTURE0+de);const ke=nn.getPrimaries(nn.workingColorSpace),b=R.colorSpace===Yi?null:nn.getPrimaries(R.colorSpace),N=R.colorSpace===Yi||ke===b?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);const W=R.isCompressedTexture||R.image[0].isCompressedTexture,C=R.image[0]&&R.image[0].isDataTexture,k=[];for(let X=0;X<6;X++)!W&&!C?k[X]=v(R.image[X],!0,s.maxCubemapSize):k[X]=C?R.image[X].image:R.image[X],k[X]=yt(R,k[X]);const ie=k[0],$=r.convert(R.format,R.colorSpace),ae=r.convert(R.type),g=E(R.internalFormat,$,ae,R.colorSpace),_=R.isVideoTexture!==!0,T=ne.__version===void 0||H===!0,P=ge.dataReady;let G=F(R,ie);Ie(i.TEXTURE_CUBE_MAP,R);let O;if(W){_&&T&&t.texStorage2D(i.TEXTURE_CUBE_MAP,G,g,ie.width,ie.height);for(let X=0;X<6;X++){O=k[X].mipmaps;for(let U=0;U<O.length;U++){const te=O[U];R.format!==Qn?$!==null?_?P&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,U,0,0,te.width,te.height,$,te.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,U,g,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,U,0,0,te.width,te.height,$,ae,te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,U,g,te.width,te.height,0,$,ae,te.data)}}}else{if(O=R.mipmaps,_&&T){O.length>0&&G++;const X=At(k[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,G,g,X.width,X.height)}for(let X=0;X<6;X++)if(C){_?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,k[X].width,k[X].height,$,ae,k[X].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,g,k[X].width,k[X].height,0,$,ae,k[X].data);for(let U=0;U<O.length;U++){const ve=O[U].image[X].image;_?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,U+1,0,0,ve.width,ve.height,$,ae,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,U+1,g,ve.width,ve.height,0,$,ae,ve.data)}}else{_?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,$,ae,k[X]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,g,$,ae,k[X]);for(let U=0;U<O.length;U++){const te=O[U];_?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,U+1,0,0,$,ae,te.image[X]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,U+1,g,$,ae,te.image[X])}}}x(R)&&m(i.TEXTURE_CUBE_MAP),ne.__version=ge.version,R.onUpdate&&R.onUpdate(R)}V.__version=R.version}function Le(V,R,de,H,ge,ne){const ke=r.convert(de.format,de.colorSpace),b=r.convert(de.type),N=E(de.internalFormat,ke,b,de.colorSpace),W=n.get(R),C=n.get(de);if(C.__renderTarget=R,!W.__hasExternalTextures){const k=Math.max(1,R.width>>ne),ie=Math.max(1,R.height>>ne);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,ne,N,k,ie,R.depth,0,ke,b,null):t.texImage2D(ge,ne,N,k,ie,0,ke,b,null)}t.bindFramebuffer(i.FRAMEBUFFER,V),Ge(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,ge,C.__webglTexture,0,Fe(R)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,ge,C.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(V,R,de){if(i.bindRenderbuffer(i.RENDERBUFFER,V),R.depthBuffer){const H=R.depthTexture,ge=H&&H.isDepthTexture?H.type:null,ne=y(R.stencilBuffer,ge),ke=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,b=Fe(R);Ge(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,b,ne,R.width,R.height):de?i.renderbufferStorageMultisample(i.RENDERBUFFER,b,ne,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ne,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ke,i.RENDERBUFFER,V)}else{const H=R.textures;for(let ge=0;ge<H.length;ge++){const ne=H[ge],ke=r.convert(ne.format,ne.colorSpace),b=r.convert(ne.type),N=E(ne.internalFormat,ke,b,ne.colorSpace),W=Fe(R);de&&Ge(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,W,N,R.width,R.height):Ge(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,W,N,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,N,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(V,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,V),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const H=n.get(R.depthTexture);H.__renderTarget=R,(!H.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),le(R.depthTexture,0);const ge=H.__webglTexture,ne=Fe(R);if(R.depthTexture.format===fr)Ge(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0);else if(R.depthTexture.format===Ls)Ge(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function ut(V){const R=n.get(V),de=V.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==V.depthTexture){const H=V.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),H){const ge=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,H.removeEventListener("dispose",ge)};H.addEventListener("dispose",ge),R.__depthDisposeCallback=ge}R.__boundDepthTexture=H}if(V.depthTexture&&!R.__autoAllocateDepthBuffer){if(de)throw new Error("target.depthTexture not supported in Cube render targets");const H=V.texture.mipmaps;H&&H.length>0?Ce(R.__webglFramebuffer[0],V):Ce(R.__webglFramebuffer,V)}else if(de){R.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[H]),R.__webglDepthbuffer[H]===void 0)R.__webglDepthbuffer[H]=i.createRenderbuffer(),Se(R.__webglDepthbuffer[H],V,!1);else{const ge=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=R.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,ne)}}else{const H=V.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Se(R.__webglDepthbuffer,V,!1);else{const ge=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(V,R,de){const H=n.get(V);R!==void 0&&Le(H.__webglFramebuffer,V,V.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),de!==void 0&&ut(V)}function Z(V){const R=V.texture,de=n.get(V),H=n.get(R);V.addEventListener("dispose",q);const ge=V.textures,ne=V.isWebGLCubeRenderTarget===!0,ke=ge.length>1;if(ke||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=R.version,o.memory.textures++),ne){de.__webglFramebuffer=[];for(let b=0;b<6;b++)if(R.mipmaps&&R.mipmaps.length>0){de.__webglFramebuffer[b]=[];for(let N=0;N<R.mipmaps.length;N++)de.__webglFramebuffer[b][N]=i.createFramebuffer()}else de.__webglFramebuffer[b]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){de.__webglFramebuffer=[];for(let b=0;b<R.mipmaps.length;b++)de.__webglFramebuffer[b]=i.createFramebuffer()}else de.__webglFramebuffer=i.createFramebuffer();if(ke)for(let b=0,N=ge.length;b<N;b++){const W=n.get(ge[b]);W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture(),o.memory.textures++)}if(V.samples>0&&Ge(V)===!1){de.__webglMultisampledFramebuffer=i.createFramebuffer(),de.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer);for(let b=0;b<ge.length;b++){const N=ge[b];de.__webglColorRenderbuffer[b]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,de.__webglColorRenderbuffer[b]);const W=r.convert(N.format,N.colorSpace),C=r.convert(N.type),k=E(N.internalFormat,W,C,N.colorSpace,V.isXRRenderTarget===!0),ie=Fe(V);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,k,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+b,i.RENDERBUFFER,de.__webglColorRenderbuffer[b])}i.bindRenderbuffer(i.RENDERBUFFER,null),V.depthBuffer&&(de.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(de.__webglDepthRenderbuffer,V,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,R);for(let b=0;b<6;b++)if(R.mipmaps&&R.mipmaps.length>0)for(let N=0;N<R.mipmaps.length;N++)Le(de.__webglFramebuffer[b][N],V,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+b,N);else Le(de.__webglFramebuffer[b],V,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+b,0);x(R)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let b=0,N=ge.length;b<N;b++){const W=ge[b],C=n.get(W);let k=i.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(k=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,C.__webglTexture),Ie(k,W),Le(de.__webglFramebuffer,V,W,i.COLOR_ATTACHMENT0+b,k,0),x(W)&&m(k)}t.unbindTexture()}else{let b=i.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(b=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(b,H.__webglTexture),Ie(b,R),R.mipmaps&&R.mipmaps.length>0)for(let N=0;N<R.mipmaps.length;N++)Le(de.__webglFramebuffer[N],V,R,i.COLOR_ATTACHMENT0,b,N);else Le(de.__webglFramebuffer,V,R,i.COLOR_ATTACHMENT0,b,0);x(R)&&m(b),t.unbindTexture()}V.depthBuffer&&ut(V)}function Ne(V){const R=V.textures;for(let de=0,H=R.length;de<H;de++){const ge=R[de];if(x(ge)){const ne=S(V),ke=n.get(ge).__webglTexture;t.bindTexture(ne,ke),m(ne),t.unbindTexture()}}}const be=[],Ee=[];function Pe(V){if(V.samples>0){if(Ge(V)===!1){const R=V.textures,de=V.width,H=V.height;let ge=i.COLOR_BUFFER_BIT;const ne=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=n.get(V),b=R.length>1;if(b)for(let W=0;W<R.length;W++)t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);const N=V.texture.mipmaps;N&&N.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let W=0;W<R.length;W++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),b){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ke.__webglColorRenderbuffer[W]);const C=n.get(R[W]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,de,H,0,0,de,H,ge,i.NEAREST),h===!0&&(be.length=0,Ee.length=0,be.push(i.COLOR_ATTACHMENT0+W),V.depthBuffer&&V.resolveDepthBuffer===!1&&(be.push(ne),Ee.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),b)for(let W=0;W<R.length;W++){t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,ke.__webglColorRenderbuffer[W]);const C=n.get(R[W]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.resolveDepthBuffer===!1&&h){const R=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Fe(V){return Math.min(s.maxSamples,V.samples)}function Ge(V){const R=n.get(V);return V.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ke(V){const R=o.render.frame;l.get(V)!==R&&(l.set(V,R),V.update())}function yt(V,R){const de=V.colorSpace,H=V.format,ge=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||de!==fs&&de!==Yi&&(nn.getTransfer(de)===hn?(H!==Qn||ge!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",de)),R}function At(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(u.width=V.naturalWidth||V.width,u.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(u.width=V.displayWidth,u.height=V.displayHeight):(u.width=V.width,u.height=V.height),u}this.allocateTextureUnit=se,this.resetTextureUnits=ee,this.setTexture2D=le,this.setTexture2DArray=_e,this.setTexture3D=Be,this.setTextureCube=pe,this.rebindTextures=Dt,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=Ge}function $f(i,e){function t(n,s=Yi){let r;const o=nn.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bc)return i.BYTE;if(n===kc)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===hs)return i.UNSIGNED_INT;if(n===gi)return i.FLOAT;if(n===hi)return i.HALF_FLOAT;if(n===Hc)return i.ALPHA;if(n===Wc)return i.RGB;if(n===Qn)return i.RGBA;if(n===fr)return i.DEPTH_COMPONENT;if(n===Ls)return i.DEPTH_STENCIL;if(n===al)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===Xc)return i.RG;if(n===cl)return i.RG_INTEGER;if(n===ul)return i.RGBA_INTEGER;if(n===Fr||n===Or||n===Br||n===kr)if(o===hn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xa||n===va||n===_a||n===Ma)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sa||n===ya||n===ba)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sa||n===ya)return o===hn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ba)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ea||n===Ta||n===wa||n===Aa||n===Ra||n===Ca||n===Pa||n===Da||n===Ia||n===La||n===Ua||n===za||n===Na||n===Fa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ea)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ta)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wa)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Aa)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ra)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ca)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pa)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Da)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ia)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ua)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===za)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Na)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fa)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oa||n===Ba||n===ka)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Oa)return o===hn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ba)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Va||n===Ga||n===Ha||n===Wa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Va)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const c2=`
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

}`;class h2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new tu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new En({vertexShader:c2,fragmentShader:u2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class f2 extends ds{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",h=1,u=null,l=null,c=null,d=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",x=new h2,m={},S=t.getContextAttributes();let E=null,y=null;const F=[],I=[],q=new Ye;let z=null;const w=new ci;w.viewport=new mn;const A=new ci;A.viewport=new mn;const Y=[w,A],ee=new Wf;let se=null,fe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let ue=F[ce];return ue===void 0&&(ue=new ea,F[ce]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(ce){let ue=F[ce];return ue===void 0&&(ue=new ea,F[ce]=ue),ue.getGripSpace()},this.getHand=function(ce){let ue=F[ce];return ue===void 0&&(ue=new ea,F[ce]=ue),ue.getHandSpace()};function le(ce){const ue=I.indexOf(ce.inputSource);if(ue===-1)return;const Le=F[ue];Le!==void 0&&(Le.update(ce.inputSource,ce.frame,u||o),Le.dispatchEvent({type:ce.type,data:ce.inputSource}))}function _e(){s.removeEventListener("select",le),s.removeEventListener("selectstart",le),s.removeEventListener("selectend",le),s.removeEventListener("squeeze",le),s.removeEventListener("squeezestart",le),s.removeEventListener("squeezeend",le),s.removeEventListener("end",_e),s.removeEventListener("inputsourceschange",Be);for(let ce=0;ce<F.length;ce++){const ue=I[ce];ue!==null&&(I[ce]=null,F[ce].disconnect(ue))}se=null,fe=null,x.reset();for(const ce in m)delete m[ce];e.setRenderTarget(E),f=null,d=null,c=null,s=null,y=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(z),e.setSize(q.width,q.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){r=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){a=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(ce){u=ce},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return c===null&&v&&(c=new XRWebGLBinding(s,t)),c},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ce){if(s=ce,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",le),s.addEventListener("selectstart",le),s.addEventListener("selectend",le),s.addEventListener("squeeze",le),s.addEventListener("squeezestart",le),s.addEventListener("squeezeend",le),s.addEventListener("end",_e),s.addEventListener("inputsourceschange",Be),S.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(q),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,Se=null,Ce=null;S.depth&&(Ce=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=S.stencil?Ls:fr,Se=S.stencil?Is:hs);const ut={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};c=this.getBinding(),d=c.createProjectionLayer(ut),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Jn(d.textureWidth,d.textureHeight,{format:Qn,type:xi,depthTexture:new ml(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Le={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Jn(f.framebufferWidth,f.framebufferHeight,{format:Qn,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),u=null,o=await s.requestReferenceSpace(a),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Be(ce){for(let ue=0;ue<ce.removed.length;ue++){const Le=ce.removed[ue],Se=I.indexOf(Le);Se>=0&&(I[Se]=null,F[Se].disconnect(Le))}for(let ue=0;ue<ce.added.length;ue++){const Le=ce.added[ue];let Se=I.indexOf(Le);if(Se===-1){for(let ut=0;ut<F.length;ut++)if(ut>=I.length){I.push(Le),Se=ut;break}else if(I[ut]===null){I[ut]=Le,Se=ut;break}if(Se===-1)break}const Ce=F[Se];Ce&&Ce.connect(Le)}}const pe=new J,Re=new J;function ze(ce,ue,Le){pe.setFromMatrixPosition(ue.matrixWorld),Re.setFromMatrixPosition(Le.matrixWorld);const Se=pe.distanceTo(Re),Ce=ue.projectionMatrix.elements,ut=Le.projectionMatrix.elements,Dt=Ce[14]/(Ce[10]-1),Z=Ce[14]/(Ce[10]+1),Ne=(Ce[9]+1)/Ce[5],be=(Ce[9]-1)/Ce[5],Ee=(Ce[8]-1)/Ce[0],Pe=(ut[8]+1)/ut[0],Fe=Dt*Ee,Ge=Dt*Pe,Ke=Se/(-Ee+Pe),yt=Ke*-Ee;if(ue.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),ce.translateX(yt),ce.translateZ(Ke),ce.matrixWorld.compose(ce.position,ce.quaternion,ce.scale),ce.matrixWorldInverse.copy(ce.matrixWorld).invert(),Ce[10]===-1)ce.projectionMatrix.copy(ue.projectionMatrix),ce.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{const At=Dt+Ke,V=Z+Ke,R=Fe-yt,de=Ge+(Se-yt),H=Ne*Z/V*At,ge=be*Z/V*At;ce.projectionMatrix.makePerspective(R,de,H,ge,At,V),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert()}}function Je(ce,ue){ue===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(ue.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(s===null)return;let ue=ce.near,Le=ce.far;x.texture!==null&&(x.depthNear>0&&(ue=x.depthNear),x.depthFar>0&&(Le=x.depthFar)),ee.near=A.near=w.near=ue,ee.far=A.far=w.far=Le,(se!==ee.near||fe!==ee.far)&&(s.updateRenderState({depthNear:ee.near,depthFar:ee.far}),se=ee.near,fe=ee.far),ee.layers.mask=ce.layers.mask|6,w.layers.mask=ee.layers.mask&3,A.layers.mask=ee.layers.mask&5;const Se=ce.parent,Ce=ee.cameras;Je(ee,Se);for(let ut=0;ut<Ce.length;ut++)Je(Ce[ut],Se);Ce.length===2?ze(ee,w,A):ee.projectionMatrix.copy(w.projectionMatrix),Ie(ce,ee,Se)};function Ie(ce,ue,Le){Le===null?ce.matrix.copy(ue.matrixWorld):(ce.matrix.copy(Le.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(ue.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(ue.projectionMatrix),ce.projectionMatrixInverse.copy(ue.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=jr*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return ee},this.getFoveation=function(){if(!(d===null&&f===null))return h},this.setFoveation=function(ce){h=ce,d!==null&&(d.fixedFoveation=ce),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ce)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(ee)},this.getCameraTexture=function(ce){return m[ce]};let We=null;function at(ce,ue){if(l=ue.getViewerPose(u||o),p=ue,l!==null){const Le=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Se=!1;Le.length!==ee.cameras.length&&(ee.cameras.length=0,Se=!0);for(let Z=0;Z<Le.length;Z++){const Ne=Le[Z];let be=null;if(f!==null)be=f.getViewport(Ne);else{const Pe=c.getViewSubImage(d,Ne);be=Pe.viewport,Z===0&&(e.setRenderTargetTextures(y,Pe.colorTexture,Pe.depthStencilTexture),e.setRenderTarget(y))}let Ee=Y[Z];Ee===void 0&&(Ee=new ci,Ee.layers.enable(Z),Ee.viewport=new mn,Y[Z]=Ee),Ee.matrix.fromArray(Ne.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(Ne.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(be.x,be.y,be.width,be.height),Z===0&&(ee.matrix.copy(Ee.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale)),Se===!0&&ee.cameras.push(Ee)}const Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){c=n.getBinding();const Z=c.getDepthInformation(Le[0]);Z&&Z.isValid&&Z.texture&&x.init(Z,s.renderState)}if(Ce&&Ce.includes("camera-access")&&v){e.state.unbindTexture(),c=n.getBinding();for(let Z=0;Z<Le.length;Z++){const Ne=Le[Z].camera;if(Ne){let be=m[Ne];be||(be=new tu,m[Ne]=be);const Ee=c.getCameraImage(Ne);be.sourceTexture=Ee}}}}for(let Le=0;Le<F.length;Le++){const Se=I[Le],Ce=F[Le];Se!==null&&Ce!==void 0&&Ce.update(Se,ue,u||o)}We&&We(ce,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),p=null}const De=new qf;De.setAnimationLoop(at),this.setAnimationLoop=function(ce){We=ce},this.dispose=function(){}}}const Ss=new vi,d2=new tn;function p2(i,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,Sf(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,S,E,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),c(x,m)):m.isMeshPhongMaterial?(r(x,m),l(x,m)):m.isMeshStandardMaterial?(r(x,m),d(x,m),m.isMeshPhysicalMaterial&&f(x,m,y)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),v(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?h(x,m,S,E):m.isSpriteMaterial?u(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Fn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Fn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);const S=e.get(m),E=S.envMap,y=S.envMapRotation;E&&(x.envMap.value=E,Ss.copy(y),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),x.envMapRotation.value.setFromMatrix4(d2.makeRotationFromEuler(Ss)),x.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function h(x,m,S,E){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*S,x.scale.value=E*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function u(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function l(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function c(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function d(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function f(x,m,S){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Fn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function v(x,m){const S=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function m2(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(S,E){const y=E.program;n.uniformBlockBinding(S,y)}function u(S,E){let y=s[S.id];y===void 0&&(p(S),y=l(S),s[S.id]=y,S.addEventListener("dispose",x));const F=E.program;n.updateUBOMapping(S,F);const I=e.render.frame;r[S.id]!==I&&(d(S),r[S.id]=I)}function l(S){const E=c();S.__bindingPointIndex=E;const y=i.createBuffer(),F=S.__size,I=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,F,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,y),y}function c(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const E=s[S.id],y=S.uniforms,F=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let I=0,q=y.length;I<q;I++){const z=Array.isArray(y[I])?y[I]:[y[I]];for(let w=0,A=z.length;w<A;w++){const Y=z[w];if(f(Y,I,w,F)===!0){const ee=Y.__offset,se=Array.isArray(Y.value)?Y.value:[Y.value];let fe=0;for(let le=0;le<se.length;le++){const _e=se[le],Be=v(_e);typeof _e=="number"||typeof _e=="boolean"?(Y.__data[0]=_e,i.bufferSubData(i.UNIFORM_BUFFER,ee+fe,Y.__data)):_e.isMatrix3?(Y.__data[0]=_e.elements[0],Y.__data[1]=_e.elements[1],Y.__data[2]=_e.elements[2],Y.__data[3]=0,Y.__data[4]=_e.elements[3],Y.__data[5]=_e.elements[4],Y.__data[6]=_e.elements[5],Y.__data[7]=0,Y.__data[8]=_e.elements[6],Y.__data[9]=_e.elements[7],Y.__data[10]=_e.elements[8],Y.__data[11]=0):(_e.toArray(Y.__data,fe),fe+=Be.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,ee,Y.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,E,y,F){const I=S.value,q=E+"_"+y;if(F[q]===void 0)return typeof I=="number"||typeof I=="boolean"?F[q]=I:F[q]=I.clone(),!0;{const z=F[q];if(typeof I=="number"||typeof I=="boolean"){if(z!==I)return F[q]=I,!0}else if(z.equals(I)===!1)return z.copy(I),!0}return!1}function p(S){const E=S.uniforms;let y=0;const F=16;for(let q=0,z=E.length;q<z;q++){const w=Array.isArray(E[q])?E[q]:[E[q]];for(let A=0,Y=w.length;A<Y;A++){const ee=w[A],se=Array.isArray(ee.value)?ee.value:[ee.value];for(let fe=0,le=se.length;fe<le;fe++){const _e=se[fe],Be=v(_e),pe=y%F,Re=pe%Be.boundary,ze=pe+Re;y+=Re,ze!==0&&F-ze<Be.storage&&(y+=F-ze),ee.__data=new Float32Array(Be.storage/Float32Array.BYTES_PER_ELEMENT),ee.__offset=y,y+=Be.storage}}}const I=y%F;return I>0&&(y+=F-I),S.__size=y,S.__cache={},this}function v(S){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),E}function x(S){const E=S.target;E.removeEventListener("dispose",x);const y=o.indexOf(E.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(const S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:h,update:u,dispose:m}}class g2{constructor(e={}){const{canvas:t=gf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const p=new Uint32Array(4),v=new Int32Array(4);let x=null,m=null;const S=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let F=!1;this._outputColorSpace=un;let I=0,q=0,z=null,w=-1,A=null;const Y=new mn,ee=new mn;let se=null;const fe=new Rt(0);let le=0,_e=t.width,Be=t.height,pe=1,Re=null,ze=null;const Je=new mn(0,0,_e,Be),Ie=new mn(0,0,_e,Be);let We=!1;const at=new pl;let De=!1,ce=!1;const ue=new tn,Le=new J,Se=new mn,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function Dt(){return z===null?pe:1}let Z=n;function Ne(M,D){return t.getContext(M,D)}try{const M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",P,!1),t.addEventListener("webglcontextrestored",G,!1),t.addEventListener("webglcontextcreationerror",O,!1),Z===null){const D="webgl2";if(Z=Ne(D,M),Z===null)throw Ne(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let be,Ee,Pe,Fe,Ge,Ke,yt,At,V,R,de,H,ge,ne,ke,b,N,W,C,k,ie,$,ae,g;function _(){be=new A1(Z),be.init(),$=new $f(Z,be),Ee=new M1(Z,be,e,$),Pe=new a2(Z,be),Ee.reversedDepthBuffer&&d&&Pe.buffers.depth.setReversed(!0),Fe=new P1(Z),Ge=new Yg,Ke=new l2(Z,be,Pe,Ge,Ee,$,Fe),yt=new y1(y),At=new w1(y),V=new Np(Z),ae=new v1(Z,V),R=new R1(Z,V,Fe,ae),de=new I1(Z,R,V,Fe),C=new D1(Z,Ee,Ke),b=new S1(Ge),H=new jg(y,yt,At,be,Ee,ae,b),ge=new p2(y,Ge),ne=new Jg,ke=new n2(be),W=new x1(y,yt,At,Pe,de,f,h),N=new r2(y,de,Ee),g=new m2(Z,Fe,Ee,Pe),k=new _1(Z,be,Fe),ie=new C1(Z,be,Fe),Fe.programs=H.programs,y.capabilities=Ee,y.extensions=be,y.properties=Ge,y.renderLists=ne,y.shadowMap=N,y.state=Pe,y.info=Fe}_();const T=new f2(y,Z);this.xr=T,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const M=be.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=be.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(M){M!==void 0&&(pe=M,this.setSize(_e,Be,!1))},this.getSize=function(M){return M.set(_e,Be)},this.setSize=function(M,D,j=!0){if(T.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}_e=M,Be=D,t.width=Math.floor(M*pe),t.height=Math.floor(D*pe),j===!0&&(t.style.width=M+"px",t.style.height=D+"px"),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(_e*pe,Be*pe).floor()},this.setDrawingBufferSize=function(M,D,j){_e=M,Be=D,pe=j,t.width=Math.floor(M*j),t.height=Math.floor(D*j),this.setViewport(0,0,M,D)},this.getCurrentViewport=function(M){return M.copy(Y)},this.getViewport=function(M){return M.copy(Je)},this.setViewport=function(M,D,j,B){M.isVector4?Je.set(M.x,M.y,M.z,M.w):Je.set(M,D,j,B),Pe.viewport(Y.copy(Je).multiplyScalar(pe).round())},this.getScissor=function(M){return M.copy(Ie)},this.setScissor=function(M,D,j,B){M.isVector4?Ie.set(M.x,M.y,M.z,M.w):Ie.set(M,D,j,B),Pe.scissor(ee.copy(Ie).multiplyScalar(pe).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(M){Pe.setScissorTest(We=M)},this.setOpaqueSort=function(M){Re=M},this.setTransparentSort=function(M){ze=M},this.getClearColor=function(M){return M.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,j=!0){let B=0;if(M){let L=!1;if(z!==null){const re=z.texture.format;L=re===ul||re===cl||re===ll}if(L){const re=z.texture.type,Q=re===xi||re===hs||re===hr||re===Is||re===rl||re===ol,Me=W.getClearColor(),Oe=W.getClearAlpha(),He=Me.r,ot=Me.g,je=Me.b;Q?(p[0]=He,p[1]=ot,p[2]=je,p[3]=Oe,Z.clearBufferuiv(Z.COLOR,0,p)):(v[0]=He,v[1]=ot,v[2]=je,v[3]=Oe,Z.clearBufferiv(Z.COLOR,0,v))}else B|=Z.COLOR_BUFFER_BIT}D&&(B|=Z.DEPTH_BUFFER_BIT),j&&(B|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",P,!1),t.removeEventListener("webglcontextrestored",G,!1),t.removeEventListener("webglcontextcreationerror",O,!1),W.dispose(),ne.dispose(),ke.dispose(),Ge.dispose(),yt.dispose(),At.dispose(),de.dispose(),ae.dispose(),g.dispose(),H.dispose(),T.dispose(),T.removeEventListener("sessionstart",rt),T.removeEventListener("sessionend",Ot),vt.stop()};function P(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const M=Fe.autoReset,D=N.enabled,j=N.autoUpdate,B=N.needsUpdate,L=N.type;_(),Fe.autoReset=M,N.enabled=D,N.autoUpdate=j,N.needsUpdate=B,N.type=L}function O(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function X(M){const D=M.target;D.removeEventListener("dispose",X),U(D)}function U(M){te(M),Ge.remove(M)}function te(M){const D=Ge.get(M).programs;D!==void 0&&(D.forEach(function(j){H.releaseProgram(j)}),M.isShaderMaterial&&H.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,j,B,L,re){D===null&&(D=Ce);const Q=L.isMesh&&L.matrixWorld.determinant()<0,Me=bt(M,D,j,B,L);Pe.setMaterial(B,Q);let Oe=j.index,He=1;if(B.wireframe===!0){if(Oe=R.getWireframeAttribute(j),Oe===void 0)return;He=2}const ot=j.drawRange,je=j.attributes.position;let it=ot.start*He,pt=(ot.start+ot.count)*He;re!==null&&(it=Math.max(it,re.start*He),pt=Math.min(pt,(re.start+re.count)*He)),Oe!==null?(it=Math.max(it,0),pt=Math.min(pt,Oe.count)):je!=null&&(it=Math.max(it,0),pt=Math.min(pt,je.count));const tt=pt-it;if(tt<0||tt===1/0)return;ae.setup(L,B,Me,j,Oe);let zt,Tt=k;if(Oe!==null&&(zt=V.get(Oe),Tt=ie,Tt.setIndex(zt)),L.isMesh)B.wireframe===!0?(Pe.setLineWidth(B.wireframeLinewidth*Dt()),Tt.setMode(Z.LINES)):Tt.setMode(Z.TRIANGLES);else if(L.isLine){let mt=B.linewidth;mt===void 0&&(mt=1),Pe.setLineWidth(mt*Dt()),L.isLineSegments?Tt.setMode(Z.LINES):L.isLineLoop?Tt.setMode(Z.LINE_LOOP):Tt.setMode(Z.LINE_STRIP)}else L.isPoints?Tt.setMode(Z.POINTS):L.isSprite&&Tt.setMode(Z.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)Yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))Tt.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{const mt=L._multiDrawStarts,wt=L._multiDrawCounts,me=L._multiDrawCount,et=Oe?V.get(Oe).bytesPerElement:1,_t=Ge.get(B).currentProgram.getUniforms();for(let gt=0;gt<me;gt++)_t.setValue(Z,"_gl_DrawID",gt),Tt.render(mt[gt]/et,wt[gt])}else if(L.isInstancedMesh)Tt.renderInstances(it,tt,L.count);else if(j.isInstancedBufferGeometry){const mt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,wt=Math.min(j.instanceCount,mt);Tt.renderInstances(it,tt,wt)}else Tt.render(it,tt)};function ve(M,D,j){M.transparent===!0&&M.side===on&&M.forceSinglePass===!1?(M.side=Fn,M.needsUpdate=!0,Qe(M,D,j),M.side=Oi,M.needsUpdate=!0,Qe(M,D,j),M.side=on):Qe(M,D,j)}this.compile=function(M,D,j=null){j===null&&(j=M),m=ke.get(j),m.init(D),E.push(m),j.traverseVisible(function(L){L.isLight&&L.layers.test(D.layers)&&(m.pushLight(L),L.castShadow&&m.pushShadow(L))}),M!==j&&M.traverseVisible(function(L){L.isLight&&L.layers.test(D.layers)&&(m.pushLight(L),L.castShadow&&m.pushShadow(L))}),m.setupLights();const B=new Set;return M.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;const re=L.material;if(re)if(Array.isArray(re))for(let Q=0;Q<re.length;Q++){const Me=re[Q];ve(Me,j,L),B.add(Me)}else ve(re,j,L),B.add(re)}),m=E.pop(),B},this.compileAsync=function(M,D,j=null){const B=this.compile(M,D,j);return new Promise(L=>{function re(){if(B.forEach(function(Q){Ge.get(Q).currentProgram.isReady()&&B.delete(Q)}),B.size===0){L(M);return}setTimeout(re,10)}be.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Te=null;function Ve(M){Te&&Te(M)}function rt(){vt.stop()}function Ot(){vt.start()}const vt=new qf;vt.setAnimationLoop(Ve),typeof self<"u"&&vt.setContext(self),this.setAnimationLoop=function(M){Te=M,T.setAnimationLoop(M),M===null?vt.stop():vt.start()},T.addEventListener("sessionstart",rt),T.addEventListener("sessionend",Ot),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),T.enabled===!0&&T.isPresenting===!0&&(T.cameraAutoUpdate===!0&&T.updateCamera(D),D=T.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,D,z),m=ke.get(M,E.length),m.init(D),E.push(m),ue.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),at.setFromProjectionMatrix(ue,Ri,D.reversedDepth),ce=this.localClippingEnabled,De=b.init(this.clippingPlanes,ce),x=ne.get(M,S.length),x.init(),S.push(x),T.enabled===!0&&T.isPresenting===!0){const re=y.xr.getDepthSensingMesh();re!==null&&st(re,D,-1/0,y.sortObjects)}st(M,D,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(Re,ze),ut=T.enabled===!1||T.isPresenting===!1||T.hasDepthSensing()===!1,ut&&W.addToRenderList(x,M),this.info.render.frame++,De===!0&&b.beginShadows();const j=m.state.shadowsArray;N.render(j,M,D),De===!0&&b.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=x.opaque,L=x.transmissive;if(m.setupLights(),D.isArrayCamera){const re=D.cameras;if(L.length>0)for(let Q=0,Me=re.length;Q<Me;Q++){const Oe=re[Q];he(B,L,M,Oe)}ut&&W.render(M);for(let Q=0,Me=re.length;Q<Me;Q++){const Oe=re[Q];Ht(x,M,Oe,Oe.viewport)}}else L.length>0&&he(B,L,M,D),ut&&W.render(M),Ht(x,M,D);z!==null&&q===0&&(Ke.updateMultisampleRenderTarget(z),Ke.updateRenderTargetMipmap(z)),M.isScene===!0&&M.onAfterRender(y,M,D),ae.resetDefaultState(),w=-1,A=null,E.pop(),E.length>0?(m=E[E.length-1],De===!0&&b.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function st(M,D,j,B){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)j=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)m.pushLight(M),M.castShadow&&m.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||at.intersectsSprite(M)){B&&Se.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ue);const Q=de.update(M),Me=M.material;Me.visible&&x.push(M,Q,Me,j,Se.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||at.intersectsObject(M))){const Q=de.update(M),Me=M.material;if(B&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Se.copy(M.boundingSphere.center)):(Q.boundingSphere===null&&Q.computeBoundingSphere(),Se.copy(Q.boundingSphere.center)),Se.applyMatrix4(M.matrixWorld).applyMatrix4(ue)),Array.isArray(Me)){const Oe=Q.groups;for(let He=0,ot=Oe.length;He<ot;He++){const je=Oe[He],it=Me[je.materialIndex];it&&it.visible&&x.push(M,Q,it,j,Se.z,je)}}else Me.visible&&x.push(M,Q,Me,j,Se.z,null)}}const re=M.children;for(let Q=0,Me=re.length;Q<Me;Q++)st(re[Q],D,j,B)}function Ht(M,D,j,B){const L=M.opaque,re=M.transmissive,Q=M.transparent;m.setupLightsView(j),De===!0&&b.setGlobalState(y.clippingPlanes,j),B&&Pe.viewport(Y.copy(B)),L.length>0&&nt(L,D,j),re.length>0&&nt(re,D,j),Q.length>0&&nt(Q,D,j),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function he(M,D,j,B){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[B.id]===void 0&&(m.state.transmissionRenderTarget[B.id]=new Jn(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?hi:xi,minFilter:Zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nn.workingColorSpace}));const re=m.state.transmissionRenderTarget[B.id],Q=B.viewport||Y;re.setSize(Q.z*y.transmissionResolutionScale,Q.w*y.transmissionResolutionScale);const Me=y.getRenderTarget(),Oe=y.getActiveCubeFace(),He=y.getActiveMipmapLevel();y.setRenderTarget(re),y.getClearColor(fe),le=y.getClearAlpha(),le<1&&y.setClearColor(16777215,.5),y.clear(),ut&&W.render(j);const ot=y.toneMapping;y.toneMapping=$i;const je=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),m.setupLightsView(B),De===!0&&b.setGlobalState(y.clippingPlanes,B),nt(M,j,B),Ke.updateMultisampleRenderTarget(re),Ke.updateRenderTargetMipmap(re),be.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let pt=0,tt=D.length;pt<tt;pt++){const zt=D[pt],Tt=zt.object,mt=zt.geometry,wt=zt.material,me=zt.group;if(wt.side===on&&Tt.layers.test(B.layers)){const et=wt.side;wt.side=Fn,wt.needsUpdate=!0,ft(Tt,j,B,mt,wt,me),wt.side=et,wt.needsUpdate=!0,it=!0}}it===!0&&(Ke.updateMultisampleRenderTarget(re),Ke.updateRenderTargetMipmap(re))}y.setRenderTarget(Me,Oe,He),y.setClearColor(fe,le),je!==void 0&&(B.viewport=je),y.toneMapping=ot}function nt(M,D,j){const B=D.isScene===!0?D.overrideMaterial:null;for(let L=0,re=M.length;L<re;L++){const Q=M[L],Me=Q.object,Oe=Q.geometry,He=Q.group;let ot=Q.material;ot.allowOverride===!0&&B!==null&&(ot=B),Me.layers.test(j.layers)&&ft(Me,D,j,Oe,ot,He)}}function ft(M,D,j,B,L,re){M.onBeforeRender(y,D,j,B,L,re),M.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),L.onBeforeRender(y,D,j,B,M,re),L.transparent===!0&&L.side===on&&L.forceSinglePass===!1?(L.side=Fn,L.needsUpdate=!0,y.renderBufferDirect(j,D,B,L,M,re),L.side=Oi,L.needsUpdate=!0,y.renderBufferDirect(j,D,B,L,M,re),L.side=on):y.renderBufferDirect(j,D,B,L,M,re),M.onAfterRender(y,D,j,B,L,re)}function Qe(M,D,j){D.isScene!==!0&&(D=Ce);const B=Ge.get(M),L=m.state.lights,re=m.state.shadowsArray,Q=L.state.version,Me=H.getParameters(M,L.state,re,D,j),Oe=H.getProgramCacheKey(Me);let He=B.programs;B.environment=M.isMeshStandardMaterial?D.environment:null,B.fog=D.fog,B.envMap=(M.isMeshStandardMaterial?At:yt).get(M.envMap||B.environment),B.envMapRotation=B.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,He===void 0&&(M.addEventListener("dispose",X),He=new Map,B.programs=He);let ot=He.get(Oe);if(ot!==void 0){if(B.currentProgram===ot&&B.lightsStateVersion===Q)return Ze(M,Me),ot}else Me.uniforms=H.getUniforms(M),M.onBeforeCompile(Me,y),ot=H.acquireProgram(Me,Oe),He.set(Oe,ot),B.uniforms=Me.uniforms;const je=B.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(je.clippingPlanes=b.uniform),Ze(M,Me),B.needsLights=ye(M),B.lightsStateVersion=Q,B.needsLights&&(je.ambientLightColor.value=L.state.ambient,je.lightProbe.value=L.state.probe,je.directionalLights.value=L.state.directional,je.directionalLightShadows.value=L.state.directionalShadow,je.spotLights.value=L.state.spot,je.spotLightShadows.value=L.state.spotShadow,je.rectAreaLights.value=L.state.rectArea,je.ltc_1.value=L.state.rectAreaLTC1,je.ltc_2.value=L.state.rectAreaLTC2,je.pointLights.value=L.state.point,je.pointLightShadows.value=L.state.pointShadow,je.hemisphereLights.value=L.state.hemi,je.directionalShadowMap.value=L.state.directionalShadowMap,je.directionalShadowMatrix.value=L.state.directionalShadowMatrix,je.spotShadowMap.value=L.state.spotShadowMap,je.spotLightMatrix.value=L.state.spotLightMatrix,je.spotLightMap.value=L.state.spotLightMap,je.pointShadowMap.value=L.state.pointShadowMap,je.pointShadowMatrix.value=L.state.pointShadowMatrix),B.currentProgram=ot,B.uniformsList=null,ot}function ht(M){if(M.uniformsList===null){const D=M.currentProgram.getUniforms();M.uniformsList=ta.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function Ze(M,D){const j=Ge.get(M);j.outputColorSpace=D.outputColorSpace,j.batching=D.batching,j.batchingColor=D.batchingColor,j.instancing=D.instancing,j.instancingColor=D.instancingColor,j.instancingMorph=D.instancingMorph,j.skinning=D.skinning,j.morphTargets=D.morphTargets,j.morphNormals=D.morphNormals,j.morphColors=D.morphColors,j.morphTargetsCount=D.morphTargetsCount,j.numClippingPlanes=D.numClippingPlanes,j.numIntersection=D.numClipIntersection,j.vertexAlphas=D.vertexAlphas,j.vertexTangents=D.vertexTangents,j.toneMapping=D.toneMapping}function bt(M,D,j,B,L){D.isScene!==!0&&(D=Ce),Ke.resetTextureUnits();const re=D.fog,Q=B.isMeshStandardMaterial?D.environment:null,Me=z===null?y.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:fs,Oe=(B.isMeshStandardMaterial?At:yt).get(B.envMap||Q),He=B.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ot=!!j.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),je=!!j.morphAttributes.position,it=!!j.morphAttributes.normal,pt=!!j.morphAttributes.color;let tt=$i;B.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(tt=y.toneMapping);const zt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Tt=zt!==void 0?zt.length:0,mt=Ge.get(B),wt=m.state.lights;if(De===!0&&(ce===!0||M!==A)){const Xt=M===A&&B.id===w;b.setState(B,M,Xt)}let me=!1;B.version===mt.__version?(mt.needsLights&&mt.lightsStateVersion!==wt.state.version||mt.outputColorSpace!==Me||L.isBatchedMesh&&mt.batching===!1||!L.isBatchedMesh&&mt.batching===!0||L.isBatchedMesh&&mt.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&mt.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&mt.instancing===!1||!L.isInstancedMesh&&mt.instancing===!0||L.isSkinnedMesh&&mt.skinning===!1||!L.isSkinnedMesh&&mt.skinning===!0||L.isInstancedMesh&&mt.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&mt.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&mt.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&mt.instancingMorph===!1&&L.morphTexture!==null||mt.envMap!==Oe||B.fog===!0&&mt.fog!==re||mt.numClippingPlanes!==void 0&&(mt.numClippingPlanes!==b.numPlanes||mt.numIntersection!==b.numIntersection)||mt.vertexAlphas!==He||mt.vertexTangents!==ot||mt.morphTargets!==je||mt.morphNormals!==it||mt.morphColors!==pt||mt.toneMapping!==tt||mt.morphTargetsCount!==Tt)&&(me=!0):(me=!0,mt.__version=B.version);let et=mt.currentProgram;me===!0&&(et=Qe(B,D,L));let _t=!1,gt=!1,ct=!1;const Nt=et.getUniforms(),It=mt.uniforms;if(Pe.useProgram(et.program)&&(_t=!0,gt=!0,ct=!0),B.id!==w&&(w=B.id,gt=!0),_t||A!==M){Pe.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Nt.setValue(Z,"projectionMatrix",M.projectionMatrix),Nt.setValue(Z,"viewMatrix",M.matrixWorldInverse);const $t=Nt.map.cameraPosition;$t!==void 0&&$t.setValue(Z,Le.setFromMatrixPosition(M.matrixWorld)),Ee.logarithmicDepthBuffer&&Nt.setValue(Z,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Nt.setValue(Z,"isOrthographic",M.isOrthographicCamera===!0),A!==M&&(A=M,gt=!0,ct=!0)}if(L.isSkinnedMesh){Nt.setOptional(Z,L,"bindMatrix"),Nt.setOptional(Z,L,"bindMatrixInverse");const Xt=L.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),Nt.setValue(Z,"boneTexture",Xt.boneTexture,Ke))}L.isBatchedMesh&&(Nt.setOptional(Z,L,"batchingTexture"),Nt.setValue(Z,"batchingTexture",L._matricesTexture,Ke),Nt.setOptional(Z,L,"batchingIdTexture"),Nt.setValue(Z,"batchingIdTexture",L._indirectTexture,Ke),Nt.setOptional(Z,L,"batchingColorTexture"),L._colorsTexture!==null&&Nt.setValue(Z,"batchingColorTexture",L._colorsTexture,Ke));const Jt=j.morphAttributes;if((Jt.position!==void 0||Jt.normal!==void 0||Jt.color!==void 0)&&C.update(L,j,et),(gt||mt.receiveShadow!==L.receiveShadow)&&(mt.receiveShadow=L.receiveShadow,Nt.setValue(Z,"receiveShadow",L.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(It.envMap.value=Oe,It.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&D.environment!==null&&(It.envMapIntensity.value=D.environmentIntensity),gt&&(Nt.setValue(Z,"toneMappingExposure",y.toneMappingExposure),mt.needsLights&&$e(It,ct),re&&B.fog===!0&&ge.refreshFogUniforms(It,re),ge.refreshMaterialUniforms(It,B,pe,Be,m.state.transmissionRenderTarget[M.id]),ta.upload(Z,ht(mt),It,Ke)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(ta.upload(Z,ht(mt),It,Ke),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Nt.setValue(Z,"center",L.center),Nt.setValue(Z,"modelViewMatrix",L.modelViewMatrix),Nt.setValue(Z,"normalMatrix",L.normalMatrix),Nt.setValue(Z,"modelMatrix",L.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const Xt=B.uniformsGroups;for(let $t=0,Qt=Xt.length;$t<Qt;$t++){const an=Xt[$t];g.update(an,et),g.bind(an,et)}}return et}function $e(M,D){M.ambientLightColor.needsUpdate=D,M.lightProbe.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function ye(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(M,D,j){const B=Ge.get(M);B.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ge.get(M.texture).__webglTexture=D,Ge.get(M.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:j,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){const j=Ge.get(M);j.__webglFramebuffer=D,j.__useDefaultFramebuffer=D===void 0};const oe=Z.createFramebuffer();this.setRenderTarget=function(M,D=0,j=0){z=M,I=D,q=j;let B=!0,L=null,re=!1,Q=!1;if(M){const Oe=Ge.get(M);if(Oe.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(Z.FRAMEBUFFER,null),B=!1;else if(Oe.__webglFramebuffer===void 0)Ke.setupRenderTarget(M);else if(Oe.__hasExternalTextures)Ke.rebindTextures(M,Ge.get(M.texture).__webglTexture,Ge.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const je=M.depthTexture;if(Oe.__boundDepthTexture!==je){if(je!==null&&Ge.has(je)&&(M.width!==je.image.width||M.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(M)}}const He=M.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Q=!0);const ot=Ge.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ot[D])?L=ot[D][j]:L=ot[D],re=!0):M.samples>0&&Ke.useMultisampledRTT(M)===!1?L=Ge.get(M).__webglMultisampledFramebuffer:Array.isArray(ot)?L=ot[j]:L=ot,Y.copy(M.viewport),ee.copy(M.scissor),se=M.scissorTest}else Y.copy(Je).multiplyScalar(pe).floor(),ee.copy(Ie).multiplyScalar(pe).floor(),se=We;if(j!==0&&(L=oe),Pe.bindFramebuffer(Z.FRAMEBUFFER,L)&&B&&Pe.drawBuffers(M,L),Pe.viewport(Y),Pe.scissor(ee),Pe.setScissorTest(se),re){const Oe=Ge.get(M.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+D,Oe.__webglTexture,j)}else if(Q){const Oe=D;for(let He=0;He<M.textures.length;He++){const ot=Ge.get(M.textures[He]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+He,ot.__webglTexture,j,Oe)}}else if(M!==null&&j!==0){const Oe=Ge.get(M.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Oe.__webglTexture,j)}w=-1},this.readRenderTargetPixels=function(M,D,j,B,L,re,Q,Me=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Ge.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Q!==void 0&&(Oe=Oe[Q]),Oe){Pe.bindFramebuffer(Z.FRAMEBUFFER,Oe);try{const He=M.textures[Me],ot=He.format,je=He.type;if(!Ee.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-B&&j>=0&&j<=M.height-L&&(M.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Me),Z.readPixels(D,j,B,L,$.convert(ot),$.convert(je),re))}finally{const He=z!==null?Ge.get(z).__webglFramebuffer:null;Pe.bindFramebuffer(Z.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(M,D,j,B,L,re,Q,Me=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Ge.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Q!==void 0&&(Oe=Oe[Q]),Oe)if(D>=0&&D<=M.width-B&&j>=0&&j<=M.height-L){Pe.bindFramebuffer(Z.FRAMEBUFFER,Oe);const He=M.textures[Me],ot=He.format,je=He.type;if(!Ee.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,it),Z.bufferData(Z.PIXEL_PACK_BUFFER,re.byteLength,Z.STREAM_READ),M.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Me),Z.readPixels(D,j,B,L,$.convert(ot),$.convert(je),0);const pt=z!==null?Ge.get(z).__webglFramebuffer:null;Pe.bindFramebuffer(Z.FRAMEBUFFER,pt);const tt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Ad(Z,tt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,it),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,re),Z.deleteBuffer(it),Z.deleteSync(tt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,j=0){const B=Math.pow(2,-j),L=Math.floor(M.image.width*B),re=Math.floor(M.image.height*B),Q=D!==null?D.x:0,Me=D!==null?D.y:0;Ke.setTexture2D(M,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,j,0,0,Q,Me,L,re),Pe.unbindTexture()};const Ue=Z.createFramebuffer(),K=Z.createFramebuffer();this.copyTextureToTexture=function(M,D,j=null,B=null,L=0,re=null){re===null&&(L!==0?(Yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=L,L=0):re=0);let Q,Me,Oe,He,ot,je,it,pt,tt;const zt=M.isCompressedTexture?M.mipmaps[re]:M.image;if(j!==null)Q=j.max.x-j.min.x,Me=j.max.y-j.min.y,Oe=j.isBox3?j.max.z-j.min.z:1,He=j.min.x,ot=j.min.y,je=j.isBox3?j.min.z:0;else{const Jt=Math.pow(2,-L);Q=Math.floor(zt.width*Jt),Me=Math.floor(zt.height*Jt),M.isDataArrayTexture?Oe=zt.depth:M.isData3DTexture?Oe=Math.floor(zt.depth*Jt):Oe=1,He=0,ot=0,je=0}B!==null?(it=B.x,pt=B.y,tt=B.z):(it=0,pt=0,tt=0);const Tt=$.convert(D.format),mt=$.convert(D.type);let wt;D.isData3DTexture?(Ke.setTexture3D(D,0),wt=Z.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ke.setTexture2DArray(D,0),wt=Z.TEXTURE_2D_ARRAY):(Ke.setTexture2D(D,0),wt=Z.TEXTURE_2D),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,D.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,D.unpackAlignment);const me=Z.getParameter(Z.UNPACK_ROW_LENGTH),et=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),_t=Z.getParameter(Z.UNPACK_SKIP_PIXELS),gt=Z.getParameter(Z.UNPACK_SKIP_ROWS),ct=Z.getParameter(Z.UNPACK_SKIP_IMAGES);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,zt.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,zt.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,He),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,ot),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,je);const Nt=M.isDataArrayTexture||M.isData3DTexture,It=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){const Jt=Ge.get(M),Xt=Ge.get(D),$t=Ge.get(Jt.__renderTarget),Qt=Ge.get(Xt.__renderTarget);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,$t.__webglFramebuffer),Pe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let an=0;an<Oe;an++)Nt&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ge.get(M).__webglTexture,L,je+an),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ge.get(D).__webglTexture,re,tt+an)),Z.blitFramebuffer(He,ot,Q,Me,it,pt,Q,Me,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(L!==0||M.isRenderTargetTexture||Ge.has(M)){const Jt=Ge.get(M),Xt=Ge.get(D);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,Ue),Pe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,K);for(let $t=0;$t<Oe;$t++)Nt?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Jt.__webglTexture,L,je+$t):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Jt.__webglTexture,L),It?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Xt.__webglTexture,re,tt+$t):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Xt.__webglTexture,re),L!==0?Z.blitFramebuffer(He,ot,Q,Me,it,pt,Q,Me,Z.COLOR_BUFFER_BIT,Z.NEAREST):It?Z.copyTexSubImage3D(wt,re,it,pt,tt+$t,He,ot,Q,Me):Z.copyTexSubImage2D(wt,re,it,pt,He,ot,Q,Me);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else It?M.isDataTexture||M.isData3DTexture?Z.texSubImage3D(wt,re,it,pt,tt,Q,Me,Oe,Tt,mt,zt.data):D.isCompressedArrayTexture?Z.compressedTexSubImage3D(wt,re,it,pt,tt,Q,Me,Oe,Tt,zt.data):Z.texSubImage3D(wt,re,it,pt,tt,Q,Me,Oe,Tt,mt,zt):M.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,re,it,pt,Q,Me,Tt,mt,zt.data):M.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,re,it,pt,zt.width,zt.height,Tt,zt.data):Z.texSubImage2D(Z.TEXTURE_2D,re,it,pt,Q,Me,Tt,mt,zt);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,me),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,et),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,_t),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,gt),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,ct),re===0&&D.generateMipmaps&&Z.generateMipmap(wt),Pe.unbindTexture()},this.initRenderTarget=function(M){Ge.get(M).__webglFramebuffer===void 0&&Ke.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ke.setTextureCube(M,0):M.isData3DTexture?Ke.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ke.setTexture2DArray(M,0):Ke.setTexture2D(M,0),Pe.unbindTexture()},this.resetState=function(){I=0,q=0,z=null,Pe.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nn._getDrawingBufferColorSpace(e),t.unpackColorSpace=nn._getUnpackColorSpace()}}const x2=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:il,AddEquation:mi,AddOperation:tf,AdditiveBlending:ia,AgXToneMapping:Nc,AlphaFormat:Hc,AlwaysCompare:df,AlwaysDepth:ca,AlwaysStencilFunc:xc,ArcCurve:Pf,ArrayCamera:Wf,BackSide:Fn,BasicDepthPacking:sf,Box3:Pi,BoxGeometry:_i,BoxHelper:Lp,BufferAttribute:Bn,BufferGeometry:Kt,ByteType:Bc,Camera:$c,CanvasTexture:Un,CapsuleGeometry:nu,CatmullRomCurve3:xl,CineonToneMapping:Uc,CircleGeometry:lr,ClampToEdgeWrapping:us,Clock:Xf,Color:Rt,ColorManagement:nn,ConeGeometry:cs,ConstantAlphaFactor:Kh,ConstantColorFactor:Jh,Controls:Up,CubeCamera:yf,CubeReflectionMapping:Ps,CubeRefractionMapping:Ds,CubeTexture:Kc,CubeUVReflectionMapping:eo,CubicBezierCurve:su,CubicBezierCurve3:Df,CullFaceBack:pc,CullFaceFront:Bh,CullFaceNone:Oh,Curve:Ii,CurvePath:Lf,CustomBlending:Dc,CustomToneMapping:zc,CylinderGeometry:dn,Data3DTexture:_f,DataArrayTexture:Yc,DataTexture:Mr,DepthFormat:fr,DepthStencilFormat:Ls,DepthTexture:ml,DirectionalLight:Cp,DoubleSide:on,DstAlphaFactor:oa,DstColorFactor:aa,DynamicDrawUsage:pf,EdgesGeometry:$d,EllipseCurve:gl,EqualCompare:cf,EqualDepth:ha,EquirectangularReflectionMapping:Wr,EquirectangularRefractionMapping:ma,Euler:vi,EventDispatcher:ds,ExternalTexture:tu,ExtrudeGeometry:Ji,Float32BufferAttribute:Ft,FloatType:gi,Fog:Qc,FogExp2:dl,FrontSide:Oi,Frustum:pl,GLSL3:vc,GreaterCompare:uf,GreaterDepth:da,GreaterEqualCompare:ff,GreaterEqualDepth:fa,GridHelper:Ip,Group:Lt,HalfFloatType:hi,HemisphereLight:wp,IcosahedronGeometry:cr,ImageUtils:xf,InstancedBufferAttribute:_c,InstancedMesh:wn,IntType:sl,InterleavedBuffer:Tf,InterleavedBufferAttribute:Zr,KeepStencilOp:bs,Layers:fl,LessCompare:lf,LessDepth:ua,LessEqualCompare:qc,LessEqualDepth:Cs,Light:vl,Line:Rf,LineBasicMaterial:Us,LineCurve:ru,LineCurve3:If,LineSegments:mr,LinearFilter:ui,LinearMipmapLinearFilter:Zi,LinearMipmapNearestFilter:Qo,LinearSRGBColorSpace:fs,LinearToneMapping:Ic,LinearTransfer:Xr,MOUSE:cd,Material:Di,MathUtils:dr,Matrix3:qt,Matrix4:tn,MaxEquation:Hh,Mesh:Xe,MeshBasicMaterial:Nn,MeshDepthMaterial:Vf,MeshDistanceMaterial:Gf,MeshLambertMaterial:kf,MeshNormalMaterial:Bf,MeshPhysicalMaterial:Zn,MeshStandardMaterial:fn,MinEquation:Gh,MirroredRepeatWrapping:ga,MixOperation:ef,MultiplyBlending:gc,MultiplyOperation:nl,NearestFilter:Xn,NearestMipmapLinearFilter:Ur,NearestMipmapNearestFilter:nf,NeutralToneMapping:Fc,NeverCompare:af,NeverDepth:la,NoBlending:zn,NoColorSpace:Yi,NoToneMapping:$i,NormalBlending:As,NotEqualCompare:hf,NotEqualDepth:pa,Object3D:cn,ObjectSpaceNormalMap:of,OctahedronGeometry:cu,OneFactor:Wh,OneMinusConstantAlphaFactor:Qh,OneMinusConstantColorFactor:$h,OneMinusDstAlphaFactor:jh,OneMinusDstColorFactor:Yh,OneMinusSrcAlphaFactor:ra,OneMinusSrcColorFactor:qh,OrthographicCamera:_l,PCFShadowMap:Cc,PCFSoftShadowMap:Pc,PMREMGenerator:$a,Path:Ja,PerspectiveCamera:ci,Plane:ls,PlaneGeometry:An,PointLight:oo,Points:Cf,PointsMaterial:eu,PolyhedronGeometry:io,QuadraticBezierCurve:ou,QuadraticBezierCurve3:au,Quaternion:_r,RED_GREEN_RGTC2_Format:Ha,RED_RGTC1_Format:Va,REVISION:"180",RGBADepthPacking:rf,RGBAFormat:Qn,RGBAIntegerFormat:ul,RGBA_ASTC_10x10_Format:za,RGBA_ASTC_10x5_Format:Ia,RGBA_ASTC_10x6_Format:La,RGBA_ASTC_10x8_Format:Ua,RGBA_ASTC_12x10_Format:Na,RGBA_ASTC_12x12_Format:Fa,RGBA_ASTC_4x4_Format:Ea,RGBA_ASTC_5x4_Format:Ta,RGBA_ASTC_5x5_Format:wa,RGBA_ASTC_6x5_Format:Aa,RGBA_ASTC_6x6_Format:Ra,RGBA_ASTC_8x5_Format:Ca,RGBA_ASTC_8x6_Format:Pa,RGBA_ASTC_8x8_Format:Da,RGBA_BPTC_Format:Oa,RGBA_ETC2_EAC_Format:ba,RGBA_PVRTC_2BPPV1_Format:Ma,RGBA_PVRTC_4BPPV1_Format:_a,RGBA_S3TC_DXT1_Format:Or,RGBA_S3TC_DXT3_Format:Br,RGBA_S3TC_DXT5_Format:kr,RGBFormat:Wc,RGB_BPTC_SIGNED_Format:Ba,RGB_BPTC_UNSIGNED_Format:ka,RGB_ETC1_Format:Sa,RGB_ETC2_Format:ya,RGB_PVRTC_2BPPV1_Format:va,RGB_PVRTC_4BPPV1_Format:xa,RGB_S3TC_DXT1_Format:Fr,RGFormat:Xc,RGIntegerFormat:cl,RawShaderMaterial:Of,Ray:no,Raycaster:Pp,RedFormat:al,RedIntegerFormat:ll,ReinhardToneMapping:Lc,RenderTarget:vf,RepeatWrapping:Wn,ReverseSubtractEquation:Vh,RingGeometry:xr,SIGNED_RED_GREEN_RGTC2_Format:Wa,SIGNED_RED_RGTC1_Format:Ga,SRGBColorSpace:un,SRGBTransfer:hn,Scene:Ef,ShaderChunk:Yt,ShaderLib:Ei,ShaderMaterial:En,Shape:Ai,ShapeGeometry:so,ShapeUtils:Ni,ShortType:kc,Source:hl,Sphere:ps,SphereGeometry:li,Spherical:Dp,SplineCurve:lu,Sprite:qd,SpriteMaterial:wf,SrcAlphaFactor:sa,SrcAlphaSaturateFactor:Zh,SrcColorFactor:Xh,StaticDrawUsage:Xa,SubtractEquation:kh,SubtractiveBlending:mc,TOUCH:ud,TangentSpaceNormalMap:to,Texture:On,TorusGeometry:Qr,Triangle:Kn,TubeGeometry:ro,UVMapping:Oc,Uint16BufferAttribute:Zc,Uint32BufferAttribute:Jc,UniformsLib:St,UniformsUtils:wi,UnsignedByteType:xi,UnsignedInt101111Type:Gc,UnsignedInt248Type:Is,UnsignedInt5999Type:Vc,UnsignedIntType:hs,UnsignedShort4444Type:rl,UnsignedShort5551Type:ol,UnsignedShortType:hr,VSMShadowMap:Ui,Vector2:Ye,Vector3:J,Vector4:mn,WebGLCoordinateSystem:Ri,WebGLCubeRenderTarget:bf,WebGLRenderTarget:Jn,WebGLRenderer:g2,WebGLUtils:$f,WebGPUCoordinateSystem:qr,WebXRController:ea,ZeroFactor:ir,createCanvasElement:gf},Symbol.toStringTag,{value:"Module"})),Tc=56,wc=38,v2=3.8,_2=(i=Tc,e=wc)=>({x:i/Tc,z:e/wc});function M2(){const i=[],e=[],t=[],n=[],s=new Set,r=(u,l,c,d,f,p,v,x,m)=>Object.freeze({id:u,label:l,x0:c,x1:d,z0:f,z1:p,pcs:v,side:x,kind:m});for(let u=0;u<5;u++){let l=-13.7+5.8*u,c=-13.7+5.8*(u+1);i.push(r("N"+(u+1),"Aula "+(u+1),l,c,-14.5,-6.5,4,"upper","classroom"),r("S"+(u+1),"Aula "+(u+6),l,c,6.5,14.5,4,"lower","classroom"))}e.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function o(u,l,c,d,f){const p=[u,l,c,d,f].map(v=>typeof v=="number"?v.toFixed(6):v).join(":");s.has(p)||(s.add(p),t.push(Object.freeze({axis:u,x0:l,z0:c,x1:d,z1:f})))}for(const u of[...i,...e]){const{x0:l,x1:c,z0:d,z1:f,side:p}=u,v=(l+c)/2,x=p==="upper"?f:d,m=p==="upper"?d:f;o("z",l,m,c,m),o("x",l,d,l,f),o("x",c,d,c,f),o("z",l,x,v-.72,x),o("z",v+.72,x,c,x),n.push(Object.freeze({id:(u.kind==="bathroom"?"bano-":"aula-")+u.id,label:u.label,x:v,z:x,side:"z",roomSide:p,kind:u.kind}))}const a=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],h=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(e),walls:Object.freeze(t),doors:Object.freeze(n),stairs:Object.freeze(a.map(Object.freeze)),elevators:Object.freeze(h.map(Object.freeze))}}const yr=M2(),Kf=yr.rooms,S2=yr.bathrooms,y2=yr.walls,b2=yr.doors,E2=yr.stairs,hu=yr.elevators;hu[0];function T2(){const i=[],e=[],t=[],n=[],s=new Set;function r(f,p,v,x,m){const S=[f,p,v,x,m].join(":");s.has(S)||(s.add(S),n.push({axis:f,x0:p,z0:v,x1:x,z1:m}))}const o=Object.freeze({w:1.9,A:{x0:-10.2,x1:-8.3,zStart:-2.45},B:{z0:-6.4,z1:-4.5,xEnd:-13.3},C:{x0:-13.3,x1:-11.4},D:{z0:-10.2,z1:-8.3,xEnd:-19.8},back:-15.3,divider:-15.4,left:-21.2,right:-8}),a=o.D.z0,h=[{id:"S110",label:"Laboratorio 110",sign:"LAB. 110",x0:o.divider,x1:o.right,doorX:(o.C.x0+o.C.x1)/2,aforo:25},{id:"S210",label:"Salón 210",sign:"SALÓN 210",x0:o.left,x1:o.divider,doorX:-18,aforo:20}];for(const f of h)i.push({id:f.id,label:f.label,x0:f.x0,x1:f.x1,z0:o.back,z1:a,pcs:4,side:"upper",kind:"classroom",aforo:f.aforo}),r("z",f.x0,o.back,f.x1,o.back),r("x",f.x0,o.back,f.x0,a),r("x",f.x1,o.back,f.x1,a),r("z",f.x0,a,f.doorX-.72,a),r("z",f.doorX+.72,a,f.x1,a),t.push({id:"p1-"+f.id,label:f.label,sign:f.sign,aforo:f.aforo,x:f.doorX,z:a,side:"z",roomSide:"upper",kind:"classroom"});e.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),e.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const u=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],l=hu.map(f=>({...f}));return{rooms:i,bathrooms:e,doors:t,walls:n,stairs:u,elevators:l,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4},zigzag:o}}const ji=T2(),w2=(i=1)=>i===0?ji.rooms:Kf;function Ix(i=1,e=1,t=1){const n=[];for(const s of w2(t).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,o=(s.z0+s.z1)/2;for(const a of[-1.35,1.05])for(const h of t===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+h)*i,z:(o+a)*e,room:s.id})}return n}const dt=ji.atrium,oi=10.2;function Ci(i,e,t,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const o=new Un(r);return o.colorSpace=un,o.anisotropy=8,s&&(o.wrapS=o.wrapT=Wn,o.repeat.set(...s)),n?new Nn({map:o,toneMapped:!1,side:on}):new fn({map:o,roughness:.8,side:on})}function fu(i,e,t,n,s,r){let o=7;const a=()=>(o=o*16807%2147483647)/2147483647;for(let h=0;h<n;h++)i.fillStyle=s[h%s.length],i.fillRect(a()*e,a()*t,r*(.5+a()),r*(.5+a()))}function Xi(i,e){return Ci(256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),fu(t,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:e})}function oc(i,e,t){return Ci(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),fu(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let o=0;o<70;o++)n.fillStyle="#8b857b1a",n.fillRect(o*67%s,o*37%r,2,22+o%5*7);n.strokeStyle=e,n.lineWidth=2;for(let o=0;o<=2;o++)n.beginPath(),n.moveTo(o*128,0),n.lineTo(o*128,r),n.moveTo(0,o*128),n.lineTo(s,o*128),n.stroke()},{lit:!1,repeat:t})}function Qf(i,e,t,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r,a=e+n*Math.cos(o),h=t+n*Math.sin(o);r?i.lineTo(a,h):i.moveTo(a,h)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(e+n*.45,t-n*.34),i.lineTo(e-n*.3,t-n*.34),i.lineTo(e-n*.42,t-n*.05),i.lineTo(e+n*.42,t+n*.05),i.lineTo(e+n*.3,t+n*.34),i.lineTo(e-n*.45,t+n*.34),i.stroke()}function ws(i,e,t,n,s,r){e.forEach((o,a)=>i.fillText(o,t,n+a*s,r))}function Rh(i,e,t){const s=Math.round(512*t/e);return Ci(512,s,r=>{const o=i==="idiomas",a=s*.58;r.fillStyle=o?"#5aa9d6":"#17306f",r.fillRect(0,0,512,a),r.fillStyle="#f4f5f6",r.fillRect(0,a,512,s-a),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const h=s*.19;if(o){r.strokeRect(150,h-135,105,75),r.strokeRect(255,h-155,105,75);for(const u of[170,342])r.beginPath(),r.arc(u,h,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(u-55,h+135),r.lineTo(u-45,h+70),r.lineTo(u+45,h+70),r.lineTo(u+55,h+135),r.stroke()}else r.strokeRect(165,h-70,182,128),r.beginPath(),r.moveTo(165,h+20),r.lineTo(347,h+20),r.moveTo(256,h+58),r.lineTo(256,h+105),r.moveTo(205,h+108),r.lineTo(307,h+108),r.stroke();r.textAlign="center",r.textBaseline="middle",o?(r.font="900 76px Arial",r.fillStyle="#fff",ws(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",ws(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",ws(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",ws(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${o?60:52}px Arial`,ws(r,o?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,o?s*.675:s*.637,s*(o?.03:.027),420),Qf(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(o?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(o?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function bn(i,e,t,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:o=800}={}){const h=Math.max(64,Math.round(768*e/i));return Ci(768,h,u=>{u.fillStyle=n,u.fillRect(0,0,768,h),u.fillStyle=s,u.textAlign="center",u.textBaseline="middle";const l=h/t.length;u.font=`${o} ${Math.round(l*r)}px Arial`,t.forEach((c,d)=>u.fillText(c,768/2,l*(d+.53),744))})}function os(){return Ci(512,320,(i,e,t)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,e,t),i.fillStyle="#1b4a8c",i.fillRect(0,0,e,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let o=0;o<6;o++)i.fillRect(s+7,r+52+o*9,50+o*13%18,3)}})}function ac(i,e,t){return Ci(256,Math.round(256*e/i),(n,s,r)=>{n.fillStyle=t?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),Qf(n,52,r*.55,30,t?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=t?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function Ch(i,e){return Ci(256,Math.round(256*e/i),(t,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,o)=>{t.fillStyle=r,t.fillRect(0,o*s/6,n,s/6+1)}),t.fillStyle="#fff",t.fillRect(55,12,146,40),t.fillStyle="#10295c",t.textAlign="center",t.textBaseline="middle",t.font="800 24px Arial",t.fillText("SENATI",n/2,33),t.fillStyle="#fff",t.font="900 43px Arial",ws(t,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),t.fillStyle="#ffd23f",t.font="900 31px Arial",ws(t,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),t.fillStyle="#fff",t.fillRect(n/2-34,s*.79,68,68),t.fillStyle="#111";for(let r=0;r<30;r++)t.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function A2({parent:i,levelHeight:e,levels:t,X:n,Z:s,floorWallBoxes:r,put:o,mat:a}){const h=new Lt;h.name="Hall central SENATI · primer piso según fotos",i.add(h);const u=e*t;r[0];const l=(g,_,T,P,G,O,X)=>o(h,n(_-g),P-T,s(O-G),n((g+_)/2),(T+P)/2,s((G+O)/2),X,!1),c=(g,_,T,P,G)=>r[g].push({x0:n(_),x1:n(T),z0:s(P),z1:s(G)}),d=(g,_,T,P,G,O,X)=>{l(g,_,T,P,G,O,X),c(0,g,_,G,O)},f={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function p(g,_,T,P,G,O,X,U){const te=g[1]==="x"?s(1):n(1),ve=new Xe(new An(G*te,O),X);return ve.position.set(n(_),T,s(P)),ve.rotation.y=f[g],U&&(ve.name=U),h.add(ve),ve}const v=new Nn({color:16645360,toneMapped:!1}),x=a("#e9eae6",.88),m=a("#ece9df",.9),S=a("#1750a4",.62),E=a("#132e63",.7),y=a("#a5262a",.55,.2),F=a("#8f989e",.42,.5),I=a("#202429",.55,.25),q=a("#dfe3e4",.4,.3),z=a("#8c3a28",.65),w=a("#4a4f55",.8),A=new fn({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),Y=new fn({color:13622493,roughness:.7,emissive:3161150}),ee=new fn({color:15986650,roughness:.9,emissive:6972752}),se=Xi("#7d6c5c",[3,7]),fe=Xi("#8b7a69",[8,1]),le=Xi("#7f8b8d",[1,8]),_e=Xi("#aa9a83",[5,2]),Be=Xi("#8e8a82",[1,2]),pe=oc("#bcb9b1","#8f8c84",[28,18]);function Re(g,_,T,P,G,O){const X=new Xe(new An(n(_-g),s(P-T)),G);X.rotation.x=-Math.PI/2,X.position.set(n((g+_)/2),O,s((T+P)/2)),h.add(X)}Re(-21.43,23.8,-15,13.5,pe,.081),Re(-7.4,dt.x1,5.35,oi,oc("#ae9a80","#877560",[18,5]),.084);const ze=e-.09,Je=(g,_,T,P,G=m)=>d(g,_,0,ze,T,P,G),Ie=ji.zigzag;Je(-21.43,Ie.A.x0,-2.57,-2.45,_e),Je(Ie.A.x1,-7.65,-2.57,-2.45,_e),Je(-21.43,-16.06,.95,1.07,S),Je(-12.74,-7.65,.95,1.07,m),l(-12.74,-7.65,0,1.05,.935,.95,S);const We=.12,at=(g,_,T,P,G=m)=>Je(g,_,T,P,G);at(Ie.A.x0-We,Ie.A.x0,Ie.B.z1,-2.45),at(Ie.A.x1,Ie.A.x1+We,Ie.B.z0-We,-2.45),at(Ie.C.x0-We,Ie.A.x0,Ie.B.z1,Ie.B.z1+We),at(Ie.C.x1,Ie.A.x1,Ie.B.z0-We,Ie.B.z0),at(Ie.C.x0-We,Ie.C.x0,Ie.D.z1,Ie.B.z1),at(Ie.C.x1,Ie.C.x1+We,Ie.D.z0,Ie.B.z0),at(Ie.D.xEnd-We,Ie.C.x0,Ie.D.z1,Ie.D.z1+We),at(Ie.D.xEnd-We,Ie.D.xEnd,Ie.D.z0,Ie.D.z1+We);for(const g of ji.doors){const _=g.id==="p1-S110";p("+z",g.x,2.76,g.z+.075,1.15,.42,bn(1.15,.42,[g.sign||g.label.toUpperCase()]),"Rótulo "+g.label),p("+z",g.x-.95,1.9,g.z+.07,.34,.3,bn(.34,.3,["AFORO",String(g.aforo)],{bg:"#142a78",size:.32}),"Aforo "+g.label),_&&p("+z",g.x-.95,1.55,g.z+.07,.34,.18,bn(.34,.18,["ETI Lab. 110"],{bg:"#4a6fa8",size:.4}),"Placa ETI Laboratorio 110")}{const g=ji.doors[0].x,_=ji.doors[0].z;l(g-.76,g+.76,2.38,2.5,_-.07,_+.07,q);for(const T of[g-.76,g,g+.76])l(T-.035,T+.035,0,2.5,_-.07,_+.07,q)}{const _=Ie.D.z1;l(-16.2-.5,-16.2+.5,0,2.2,_-.035,_,a("#8d9195",.55,.2)),p("-z",-16.2+.2,1.55,_-.04,.3,.42,bn(.3,.42,["PROHIBIDO","EL INGRESO"],{bg:"#fff",fg:"#b01820",size:.3}),"Cartel prohibido"),p("-z",-16.2-.2,1.2,_-.04,.34,.28,bn(.34,.28,["AFORO","4"],{bg:"#142a78",size:.32}),"Aforo cuarto técnico")}{const g=Ie.D.xEnd,_=(Ie.D.z0+Ie.D.z1)/2;l(g+.005,g+.05,0,2.15,_-.45,_+.45,q),l(g+.045,g+.06,.1,2.08,_-.38,_+.38,Y)}p("-x",Ie.A.x1-.01,1.9,-3.6,.5,.7,bn(.5,.7,["+","CAMILLA"],{bg:"#17824a",size:.3}),"Señal de camilla"),p("+z",-15,2.76,Ie.D.z0+.075,.95,.28,bn(.95,.28,["► SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA"),p("+z",Ie.A.x1-.9,1.72,Ie.B.z0+.01,1.1,.8,os(),"Panel de avisos (zigzag)"),l(Ie.A.x0+.1,Ie.A.x0+.19,3,3.09,Ie.B.z1,-2.45,y),l(Ie.C.x0,Ie.A.x0,3,3.09,Ie.B.z1-.19,Ie.B.z1-.1,y),l(Ie.C.x0+.1,Ie.C.x0+.19,3,3.09,Ie.D.z1,Ie.B.z1,y),l(Ie.D.xEnd,Ie.C.x0,3,3.09,Ie.D.z1-.19,Ie.D.z1-.1,y);for(const[g,_]of[[.95,4.4],[5.6,9.8],[11,13.5]])Je(-16.06,-15.94,g,_);for(const[g,_]of[[1.07,6.4],[7.8,13.5]])Je(-12.86,-12.74,g,_);Je(-16.06,-12.74,13.5,13.62),p("-z",-14.4,1.75,13.485,1.5,1,os());for(const g of[4.4,9.8,6.4]){const _=g===6.4?-12.8:-16,T=g===6.4?1.4:1.2;l(_-.09,_+.09,2.5,ze,g,g+T,m);for(const P of[g,g+T])l(_-.1,_+.1,0,2.5,P-.045,P+.045,S)}p("-x",-12.875,2.85,7.1,1.35,.5,bn(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),l(-12.97,-12.89,.02,2.42,7.84,9.1,a("#b9c4c9",.5,.3)),Je(-12.86,-7.65,7.8,7.92),Je(-7.65,-7.4,4.6,7.92,se);for(const g of ji.stairs)for(const _ of[g.xMin-.08,g.xMax+.08])d(_-.05,_+.05,0,1.1,g.zTop,g.zBottom,a("#d5d9da",.8));const De=a("#f6f7f4",.3),ce=oc("#bcd3d6","#8fadb3",[4,4]);for(const g of ji.bathrooms){const _=g.id==="WC1",T=(g.z0+g.z1)/2;Re(g.x0,g.x1,g.z0,g.z1,ce,.086),Je(g.x0-.12,g.x0,g.z0,g.z1),Je(g.x0,-16.06,g.z0-.06,g.z0+.06),Je(g.x0,-16.06,g.z1-.06,g.z1+.06);for(const G of[g.z0+.65,g.z1-.65])d(g.x0+.2,g.x0+.85,.1,.52,G-.24,G+.24,De),l(g.x0+.05,g.x0+.24,.4,.95,G-.26,G+.26,De);d(g.x0,g.x0+1.6,0,2,T-.05,T+.05,a("#cdd7da",.7));for(const G of[-18.2,-17.1])d(G-.3,G+.3,.78,.92,g.z0+.06,g.z0+.5,De),p("+z",G,1.65,g.z0+.075,.62,.7,a("#9fc0cc",.12,.7));const P=_?5:10.4;p("+x",-15.925,2.76,P,1.3,.42,bn(1.3,.42,[_?"♂  HOMBRES":"♀  MUJERES"],{bg:_?"#1251a8":"#9b2c63"}),"SS. HH. "+(_?"Hombres":"Mujeres")),p("+x",-15.925,1.6,P-.92,.34,.5,bn(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[g,_,T]of[[-9.25,-1.7,"◄ LAB. 110 · SALÓN 210"],[-14.4,.2,"ESCALERAS · SS. HH. ►"]])p("-x",g,2.98,_,1.75,.34,bn(1.75,.34,[T]),T);l(-20.55,-20.3,2.78,ze,-2.45,.95,S),p("-x",-20.57,3.22,-.75,2.6,.72,bn(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),d(-19.4,-18.55,0,1.02,-2.45,-2.08,S),l(-19.42,-18.53,.5,.56,-2.1,-2.05,E);for(const g of[-17.5,-11.4])l(g-.52,g+.52,.02,2.42,-2.45,-2.4,q),l(g-.45,g+.45,.1,2.34,-2.4,-2.385,a("#b7c3c5",.6)),l(g+.26,g+.34,1.1,1.16,-2.385,-2.34,F);l(-16.72,-16.52,.55,1.18,-2.45,-2.28,y),d(-17.05,-16.55,0,ze,.62,.95,_e),p("-z",-18.15,1.72,.935,1.35,1.15,os()),p("-z",-20,1.65,.935,.72,1,bn(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),p("-z",-10.1,1.72,.92,1.7,1.1,os());for(const g of[-2.2,.65]){l(-21.2,-7.6,3.36,3.45,g,g+.09,y);for(let _=-20;_<-8;_+=2.4)l(_,_+.07,3.36,ze,g-.02,g+.11,y)}l(-21,-7.7,3.5,3.56,.2,.32,F);for(const g of[-19,-16.9,-14.4,-11.8,-9.4])l(g-.12,g+.12,3.59,3.63,-1.35,-.15,v);for(const g of[3,10])l(-15,-13.8,3.59,3.63,g-.1,g+.1,v);for(const[g,_]of[[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])l(g-.3,g+.3,3.59,3.63,_-.1,_+.1,v);const ue=dt.x0-.25;l(ue,dt.x0,0,u-.05,dt.z0,-2.45,se),l(ue,dt.x0,0,u-.05,.95,dt.z1,se),l(ue,dt.x0,3.12,u-.05,-2.45,.95,se),c(0,ue,dt.x0,dt.z0,-2.45),c(0,ue,dt.x0,.95,dt.z1),d(ue,dt.x0,0,ze,dt.z1,4.6,se),d(ue,dt.x0,0,ze,7.92,oi,se),d(ue,dt.x0,0,ze,-oi,dt.z0,se),d(dt.x0,-6.55,0,u-.7,1.35,3.85,le);for(const g of[6.4,19.4])p("+x",-6.53,g,2.6,.62,.46,bn(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");p("+x",dt.x0+.02,3.36,-.75,1.25,.36,bn(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const Le=(g,_,T,P,G,O)=>{d(g-.06,g,.12,P+.12,_-T/2,_+T/2,I),p("+x",g+.006,P/2+.12,_,T,P,G,O),c(0,g-.25,g+.06,_-T/2,_+T/2),l(g-.28,g+.14,.08,.13,_-T/2,_+T/2,F)};Le(-6.15,4.35,.86,2.15,ac(.86,2.15,!1),"Roll-up ETI SENATI"),Le(-6.15,3.18,.9,2.2,Ch(.9,2.2),"Roll-up Dale play 1"),Le(-6.15,2.16,.9,2.2,Ch(.9,2.2),"Roll-up Dale play 2"),p("+x",dt.x0+.02,1.72,5.75,1.3,1.05,os()),l(dt.x0,dt.x0+.015,1.1,2.35,1.02,1.34,v),p("+x",dt.x0+.02,2.65,1.16,.3,.34,bn(.3,.34,["S"],{bg:"#17824a",size:.75}));const Se=dt.x1,Ce=dt.x1+.28,ut=-.45,Dt=.85;l(Se,Ce,0,u-.05,dt.z0,ut,se),l(Se,Ce,0,u-.05,Dt,dt.z1,se),l(Se,Ce,2.55,u-.05,ut,Dt,se),c(0,Se,Ce,dt.z0,ut),c(0,Se,Ce,Dt,dt.z1);for(const g of[ut,Dt])l(Se-.035,Se+.1,0,2.55,g-.05,g+.05,q);for(const g of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])l(Se-.07,Se,g-.62,g+.62,-.31,.71,q),l(Se-.085,Se-.07,g-.52,g+.52,-.21,.61,ee),l(Se-.095,Se-.085,g-.52,g-.46,-.21,.61,F),l(Se-.1,Se-.09,g+.2,g+.46,.2,.52,v),l(Se-.05,Se,g+.9,g+1.04,-.36,.76,q);p("-x",Se-.09,11.25,-2.4,2.65,13.6,Rh("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),p("-x",Se-.09,10.85,2.8,2.65,13.4,Rh("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),l(Se-.26,Se-.12,3.25,3.38,-oi+.2,oi-.2,y);for(let g=-9;g<10;g+=1.65)l(Se-.2,Se,3.2,3.43,g,g+.08,y);const Z=bn(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});d(Se-.68,Se-.02,0,2.05,-3.55,-2.55,a("#b8161d",.5)),p("-x",Se-.69,1.08,-3.05,.88,1.82,Z,"Máquina Coca-Cola"),d(Se-.68,Se-.02,0,2.05,-2.45,-1.4,I),p("-x",Se-.69,1.12,-1.93,.92,1.7,bn(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),p("-x",Se-.015,1.7,-4.05,.85,1.05,os()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((g,_)=>{const T=1.14+_*.37;d(Se-.52,Se-.14,.08,.88,T,T+.31,a(g,.65)),l(Se-.54,Se-.13,.88,.95,T-.01,T+.32,w),p("-x",Se-.528,.52,T+.155,.19,.2,bn(.19,.2,["♻"],{bg:g,fg:_?"#fff":"#26603c",size:.9}))}),p("-x",Se-.02,1.2,1.87,1.55,.24,bn(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),d(Se-.55,Se-.1,0,1.45,2.68,3.14,a("#16806d",.6)),p("-x",Se-.56,1.16,2.91,.4,.45,bn(.4,.45,["♻"],{bg:"#5aa646",size:.8})),d(Se-.35,Se-.24,.08,2.05,3.22,3.86,I),p("-x",Se-.36,1.06,3.54,.64,1.96,ac(.64,1.96,!0),"Roll-up negro ETI"),p("-x",Se-.02,1.68,4.22,.68,1.55,os());function Ne(g){const _=g*oi,T=g>0?"-z":"+z";d(dt.x0,dt.x1,0,ze,Math.min(_,_+g*.14),Math.max(_,_+g*.14),m);const P=_-g*.025,G=(O,X,U,te,ve,Te=.05)=>l(O,X,U,te,Math.min(P,P-g*Te),Math.max(P,P-g*Te),ve);for(let O=dt.x0+.15,X=0;O<dt.x1-1.5;O+=1.55,X++)X%5===3?G(O+.12,O+1.43,0,2.38,ee,.02):(G(O+.06,O+1.49,.08,.98,a("#dfe3dd",.85),.02),G(O+.06,O+1.49,1.05,2.34,A,.025),G(O+.75,O+.79,1.02,2.36,q,.05)),G(O-.045,O+.045,0,2.45,S,.07),G(O,O+1.55,1,1.06,q,.055);G(dt.x0,dt.x1,2.42,2.72,S,.11),G(dt.x0,dt.x1,2.72,ze,x,.03);for(const O of[-5.2,1.1,7.4])p(T,O,1.72,_-g*.12,1.05,.72,os());for(const O of[-2.6,4.9]){const X=g*(oi-.58);for(let U=0;U<4;U++){const te=O+U*.55;l(te,te+.49,.43,.5,X-.24,X+.24,I),l(te,te+.49,.54,.98,X+g*.22-.035,X+g*.22+.035,I)}for(const U of[O+.1,O+2.06])l(U,U+.07,.08,.43,X-.2,X+.2,F);l(O,O+2.14,.34,.4,X-.04,X+.04,F),c(0,O,O+2.14,X-.28,X+.28)}for(const O of[-3.5,8.1]){const X=g*(oi-.4);d(O-.17,O+.17,0,.9,X-.17,X+.17,a("#5d3f2c",.7)),l(O-.15,O+.15,.92,1.34,X-.15,X+.15,new fn({color:7127272,transparent:!0,opacity:.7}))}for(const O of[-6.9,2.9])l(O,O+.2,.85,1.45,Math.min(P,P-g*.2),Math.max(P,P-g*.2),y);p(T,0,2.92,_-g*.16,.95,.28,bn(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}Ne(1),Ne(-1);for(const[g,_]of[[dt.z1,oi],[-oi,dt.z0]])d(Se,Ce,0,ze,g,_,se);d(-5.6,8.2,0,.43,4.82,5.34,E),l(-5.62,8.22,.43,.5,4.76,5.4,a("#1c2d52",.65)),l(-5.6,8.2,.1,.19,4.74,4.82,S);for(const[g,_]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])d(g-.06,g+.06,0,1.02,_-.06,_+.06,I);l(-5.9,-4.6,.91,.96,6.485,6.515,I),l(-4.615,-4.585,.91,.96,6.5,7.7,I),d(-6.75,-6.45,.1,1.7,6.3,6.9,F);for(let g=0;g<4;g++)l(-6.45,-6.43,.35+g*.34,.62+g*.34,6.35,6.85,S);const be=dt.x0,Ee=dt.x1,Pe=(be+Ee)/2,Fe=(g,_,T,P,G=0,O=.12,X=be,U=Ee)=>{const te=g*dt.z1,ve=te-g*G,Te=te+g*O;l(X,U,_,T,Math.min(ve,Te),Math.max(ve,Te),P)},Ge=[be+.2,Pe,Ee-.2];function Ke(g,_,T,P,G,O){Fe(g,_,T,O,.02,.03);const X=(Ee-be)/P;for(let U=0;U<=P;U++){const te=Math.min(Ee-.08,be+U*X);Fe(g,_,T,G,.09,0,te,te+.08)}for(const U of[_,T-.07])Fe(g,U,U+.07,G,.1,0)}function yt(g,_){Fe(g,_+.98,_+1.05,F,.07,0),Fe(g,_+.55,_+.59,F,.06,-.01);for(let T=be+.1;T<Ee;T+=1.15)Fe(g,_,_+1,F,.06,-.01,T,T+.045)}Fe(1,3.12,3.92,x,.1),Fe(1,2.94,3.05,y,.3,-.18);for(let g=be+.9;g<Ee;g+=2.5){Fe(1,2.98,3.2,y,.3,0,g,g+.07);const _=new Xe(new li(.15,12,8),v);_.position.set(n(g+.7),3.5,s(dt.z1-.2)),h.add(_)}Ke(1,3.95,4.28,14,q,Y),Fe(1,4.3,5.12,S,.34),yt(1,5.12),Fe(1,6.5,6.57,y,.05,0);for(let g=be+1.2;g<Ee;g+=2.8){const _=new Xe(new li(.14,10,8),a("#f3f4f2",.4));_.position.set(n(g),6.75,s(dt.z1-.1)),h.add(_)}Fe(1,6.9,7.62,S,.16),Fe(1,7.62,8.02,x,.12),Ke(1,8.05,9.25,12,q,Y),Fe(1,9.3,10.05,fe,.2),Fe(1,10.7,11.55,fe,.28),Ke(1,12.15,13.55,16,z,A);for(let g=be+.8;g<Ee;g+=2.35)Fe(1,12.55,13.15,x,.04,-.01,g,g+.48);Fe(1,13.6,14.4,fe,.22),Fe(1,14.9,15.75,fe,.34),yt(1,15.75),Fe(1,18.55,19.5,fe,.26),yt(1,19.5),Fe(1,22,22.65,fe,.2);for(let g=be+2;g<Ee;g+=3.6)Fe(1,18.3,18.38,v,0,.2,g,g+1.3);Fe(-1,3.15,3.98,x,.14);for(const g of[Pe-2.5,Pe+2.5])Fe(-1,3.4,3.68,v,.2,-.13,g,g+.34);Fe(-1,3.98,4.62,S,.3),Fe(-1,4.62,6.82,x,.2),Fe(-1,6.82,6.96,w,.34);for(let g=0;g<6;g++){const _=(Ee-be)/6,T=be+g*_+.26,P=T+_-.52;Fe(-1,5.1,6.28,Y,.225,-.2,T,P);for(const G of[T,(T+P)/2,P])Fe(-1,5.06,6.32,q,.25,-.2,G-.035,G+.035)}for(const g of[8.2,12,15.8,19.55])Fe(-1,g-.85,g+.12,fe,.22),Fe(-1,g+.75,g+.98,fe,.12),g===12||g===19.55?yt(-1,g+.12):Ke(-1,g+1.55,g+2.55,12,q,Y);Fe(-1,22.1,22.7,fe,.2);for(const g of[-1,1])for(const _ of Ge)Fe(g,7.95,u-.1,fe,.42,-.02,_-.19,_+.19);for(const g of Ge)Fe(1,5.12,7.95,S,.14,0,g-.17,g+.17);l(be,-3.1,2.62,3.14,dt.z0-1.7,dt.z0+.75,S),l(be,-3.12,3.14,4.92,dt.z0+.68,dt.z0+.72,A),l(-3.14,-3.12,3.14,4.92,dt.z0-.2,dt.z0+.72,A);for(let g=be+.1;g<=-3.1;g+=.7)l(g,g+.05,3.14,4.92,dt.z0+.7,dt.z0+.76,q);for(const g of[3.14,4.1,4.9])l(be,-3.09,g,g+.06,dt.z0+.7,dt.z0+.76,q);l(be,-3.05,4.96,5.08,dt.z0-.2,dt.z0+.82,x);for(const g of[-.9,6.1])d(g-.16,g+.16,0,ze,dt.z0-.2,dt.z0+.14,S),g>0&&d(g-.58,g-.16,0,ze,dt.z0-.2,dt.z0+.14,Be);for(const g of[-1,1]){for(let _=be+1.4;_<Ee;_+=2.3)l(_,_+.16,3.42,ze,Math.min(g*4.75,g*oi),Math.max(g*4.75,g*oi),Be);for(const _ of[6.4,8.3])l(be,Ee,3.5,ze,g*_-.08,g*_+.08,Be);for(let _=be+2.2;_<Ee-1;_+=4.6)for(const T of[5.7,9.1])l(_,_+1.35,3.37,3.42,g*T-.07,g*T+.07,v)}const At=new Nn({color:15332340,side:on,toneMapped:!1});l(be,Ee,u-.12,u-.09,-2.15,2.15,At);for(let g=be;g<=Ee;g+=2.325)l(g-.045,g+.045,u-.2,u-.12,-2.15,2.15,S);for(const g of[-2.15,0,2.15])l(be,Ee,u-.2,u-.12,g-.05,g+.05,F);for(const g of[-1,1]){l(be,Ee,u-.35,u-.08,Math.min(g*2.2,g*4.6),Math.max(g*2.2,g*4.6),fe);for(let _=be+1;_<Ee;_+=2.1)l(_,_+.18,u-.58,u-.35,Math.min(g*2.2,g*4.6),Math.max(g*2.2,g*4.6),fe)}for(let g=1;g<t;g++){for(const _ of[dt.z0,dt.z1])c(g,ue,Ce,_-.14,_+.14);c(g,ue,dt.x0,dt.z0,dt.z1),c(g,dt.x1,Ce,dt.z0,dt.z1)}h.userData.visualRevision="ATRIO-R3";const V=Xi("#796253",[4,8]),R=Xi("#6b5d50",[8,2]),de=Xi("#8d999a",[2,9]);V.roughness=.91,R.roughness=.88,de.roughness=.86;for(const g of[V,R,de])g.bumpMap=g.map,g.bumpScale=.025,g.userData.senatiAuthored=!0;const H=a("#0B3B8C",.46),ge=a("#d5d1c9",.75),ne=Xi("#79746c",[6,2]);ne.bumpMap=ne.map,ne.bumpScale=.018;const ke=new Zn({color:"#b8c7c8",roughness:.16,metalness:.04,transparent:!0,opacity:.55,depthWrite:!1,side:on,clearcoat:.45,ior:1.5,envMapIntensity:1.15}),b=Ci(512,512,(g,_,T)=>{g.fillStyle="#b9b2a6",g.fillRect(0,0,_,T);let P=923;const G=()=>(P=Math.imul(P,1664525)+1013904223>>>0)/4294967296;for(let O=0;O<220;O++){const X=G()*_,U=G()*T;g.strokeStyle=O%3?"#827b7045":"#f5efe366",g.lineWidth=.7+G()*2,g.beginPath(),g.moveTo(X,U),g.lineTo(X+G()*10-5,U+40+G()*120),g.stroke()}fu(g,_,T,3500,["#b1a99d35","#eae5da32","#71695b18"],2),g.strokeStyle="#827a70",g.lineWidth=2.2,g.strokeRect(0,0,_,T),g.beginPath(),g.moveTo(_/2,0),g.lineTo(_/2,T),g.stroke(),g.strokeStyle="#e0d9cb",g.lineWidth=1,g.strokeRect(2,2,_-4,T-4)},{lit:!1,repeat:[(dt.x1-dt.x0)/1.2,(dt.z1-dt.z0)/1.2]});b.roughness=.42,b.metalness=.02,b.envMapIntensity=.95,b.bumpMap=b.map,b.bumpScale=.012,b.userData.senatiAuthored=!0;const N=new Xe(new An(n(dt.x1-dt.x0),s(dt.z1-dt.z0)),b);N.name="Atrio · porcelanato pulido de referencia",N.rotation.x=-Math.PI/2,N.position.set(n((dt.x0+dt.x1)/2),.093,0),N.receiveShadow=!0,h.add(N);for(const g of h.children){if(!g.isMesh||g===N)continue;const _=g.position;g.geometry.parameters;const T=_.x/n(1),P=_.z/s(1);T<dt.x0-.4||T>dt.x1+.4||Math.abs(P)>oi+.25||(g.material===se&&_.y>3.15?g.material=V:g.material===fe&&_.y>7.5?g.material=R:g.material===le&&_.y>3?g.material=de:g.material===S&&_.y>3.8?g.material=H:g.material===x&&_.y>3.8?g.material=ge:g.material===A&&_.y>3.1?g.material=ke:g.material===Be&&_.y>3.35&&_.y<e&&(g.material=ne),[V,R,de,ne,H,ge].includes(g.material)&&(g.receiveShadow=!0,g.castShadow=g.material!==ge))}for(const[g,_,T,P,G]of[[dt.x0+3,u-4,0,220,22],[dt.x1-3,u-4,0,190,22],[dt.x0+2.7,3.15,0,55,9],[dt.x1-2.7,3.15,0,55,9]]){const O=new oo(16771795,P,G,2);O.position.set(n(g),_,s(T)),O.castShadow=!1,h.add(O)}const W=Ci(64,64,(g,_,T)=>{const P=g.createLinearGradient(0,0,0,T);P&&(P.addColorStop(0,"#30251f40"),P.addColorStop(1,"#30251f00"),g.fillStyle=P,g.fillRect(0,0,_,T))});W.transparent=!0,W.depthWrite=!1,W.side=on;for(const g of[-1,1]){const _=new Xe(new An(n(dt.x1-dt.x0),s(.8)),W);_.rotation.x=-Math.PI/2,_.rotation.z=g===1?0:Math.PI,_.position.set(n((dt.x0+dt.x1)/2),.096,s(g*(dt.z1-.4))),h.add(_)}for(const g of h.children)g.isMesh&&g.material===At&&(g.material=new Nn({color:16050648,side:on,toneMapped:!1}));const C=[];function k(g,_,T,P,G={}){return g.userData.hallAction={kind:_,title:T,body:P,...G},C.push(g),g}function ie(g){return Ci(512,1024,(_,T,P)=>{_.fillStyle=g?"#ae2026":"#15191d",_.fillRect(0,0,T,P),_.fillStyle="#edf2f5",_.fillRect(24,24,464,118),_.fillStyle=g?"#b21f26":"#1a2838",_.textAlign="center",_.font="900 52px Arial",_.fillText(g?"BEBIDAS":"SNACKS",256,100),_.fillStyle="#111c25",_.fillRect(32,158,350,620);const G=["#da3838","#3e92cf","#f2bb45","#6aae55","#e4e2d1","#a65aaa"];for(let O=0;O<4;O++){for(let X=0;X<3;X++){const U=46+X*110,te=180+O*148;_.fillStyle=G[(O*3+X)%6],_.fillRect(U,te,76,98),_.fillStyle="#ffffffbd",_.fillRect(U+10,te+32,56,24),_.fillStyle="#111a22",_.font="bold 18px Arial",_.fillText(String(O*3+X+1),U+38,te+88)}_.fillStyle="#89949a",_.fillRect(37,292+O*148,337,6)}_.fillStyle="#8496a22b",_.fillRect(32,158,350,620),_.fillStyle="#242c32",_.fillRect(395,198,91,230),_.fillStyle="#63d7a6",_.fillRect(407,215,67,48),_.fillStyle="#f0f3f4";for(let O=0;O<9;O++)_.fillRect(408+O%3*23,290+Math.floor(O/3)*24,16,16);_.fillStyle="#090e12",_.fillRect(88,831,335,115),_.fillStyle="#8a9499",_.fillRect(96,831,318,13),_.fillStyle="#eef2f3",_.font="bold 26px Arial",_.fillText("RECOGE AQUÍ",256,991)})}for(const g of h.children.slice())if(g.isMesh)if(g.name==="Máquina Coca-Cola"||g.name==="Máquina de snacks"){const _=g.name==="Máquina Coca-Cola",T=ie(_);g.material=new fn({map:T.map,emissiveMap:T.map,emissive:16777215,emissiveIntensity:.65,roughness:.34,metalness:.1,side:on}),g.name=_?"Máquina Coca-Cola":"Máquina de snacks";const P=new Xe(_?new dn(.055,.055,.18,10):new _i(.12,.16,.045),a(_?"#247bbc":"#e3ad34",.53));P.visible=!1,P.position.copy(g.position),P.position.x-=.12,P.position.y=.4,h.add(P);let G=0;k(g,"vending",_?"Comprar bebida":"Comprar snack","Elige un producto con créditos virtuales.",{machine:_?"drink":"snack",use:()=>{const O=++G;P.visible=!0;const X=performance.now();function U(te){if(O!==G)return;const ve=Math.min(1,(te-X)/420);P.position.y=.68-.35*ve,P.rotation.z=ve*.85,ve<1?requestAnimationFrame(U):setTimeout(()=>{O===G&&(P.visible=!1)},1200)}requestAnimationFrame(U)}})}else g.name==="Roll-up ETI SENATI"?k(g,"brochure","Tomar folleto ETI","Recoge o devuelve un folleto de orientación académica."):(g.name==="Roll-up Dale play 1"||g.name==="Roll-up Dale play 2")&&k(g,"activity","Reto tecnológico","Completa una pregunta sobre redes o programación.",{activity:g.name.endsWith("1")?"network":"code"});const $=Ci(256,512,(g,_,T)=>{g.clearRect(0,0,_,T),g.fillStyle="#285c39",g.fillRect(83,40,90,78),g.fillStyle="#548e49",g.fillRect(44,115,168,168),g.fillRect(18,131,42,167),g.fillRect(196,131,42,167),g.fillStyle="#273b3c",g.fillRect(73,280,46,165),g.fillRect(137,280,46,165),g.fillStyle="#b12329",g.fillRect(26,460,204,38)});$.transparent=!0,$.alphaTest=.4,$.depthWrite=!0;for(const g of[.85,1.46]){const _=p("+x",-6.1,1.03,g,.58,2.06,$,"Figura promocional del atrio");k(_,"activity","Reto de orientación","Pon a prueba lo que sabes del campus.",{activity:"orientation"})}const ae=p("+x",-6.41,1.35,6.6,.31,.4,ac(.31,.4,!1),"Folleto ETI manipulable");return k(ae,"brochure","Recoger folleto del exhibidor","Puedes recogerlo y devolverlo.",{use:g=>{ae.visible=!g}}),h.userData.hallActions=C,h}function R2(i,e){const{sx:t,sz:n,root:s,M:r,surface:o,box:a,rail:h,stairs:u,ramp:l,tree:c,planter:d,bench:f,collisions:p}=e,v=pe=>pe/t,x=pe=>pe/n,m=i.frontX+3.6*t,S=i.baseX,E=i.z0-1*n,y=i.z1+1*n,F=(pe,Re,ze,Je,Ie,We=0,at="brick")=>o(pe,v((Re+ze)/2),x((Je+Ie)/2),v(ze-Re),x(Ie-Je),We,at);F("Atrio posterior elevado V20",S,m,E,y);const I=3.4*n,q=3.6*n,z=3.6;u("Escalera posterior hacia estacionamiento",v(m+z/2),x(I),q,z,-1.15,0,Math.PI/2);const w=1.85,A=.38,Y=m+w/2+.18,ee=Y+w+A,se=Math.min(y-2.1,20*n),fe=se-8,le=(se+fe)/2;l("Rampa posterior superior",v(Y),x(le),w,se-fe,-.575,0,Math.PI),l("Rampa posterior inferior",v(ee),x(le),w,se-fe,-1.15,-.575,0),F("Descanso intermedio de rampas",Y-w/2-.06,ee+w/2+.06,fe-1.85,fe,-.575),F("Descanso superior de rampa",m,Y+w/2+.06,se,se+1.85),F("Descanso inferior hacia estacionamiento",ee-w/2-.08,ee+w/2+.08,se,se+1.85,-1.15);const _e=[[E,I-q/2-.12],[I+q/2+.12,se-.08],[se+1.93,y]];for(const[pe,Re]of _e)Re-pe<.25||(a(s,.24,.62,Re-pe,m-.12,.31,(pe+Re)/2,r.blue,!0),a(s,.28,.06,Re-pe,m-.12,.65,(pe+Re)/2,r.white),h(s,[m-.12,.68,pe],[m-.12,.68,Re]),a(s,.04,.045,Re-pe,m-.12,1.18,(pe+Re)/2,r.steel));function Be(pe,Re,ze){const Je=i.frontX+.2,Ie=m-1.2*t,We=Re*i.leftBlockZ/9.5,at=ze*i.leftBlockZ/9.5,De=.12;F(pe,Je+De,Ie-De,We+De,at-De,.025,"grass");for(const[ce,ue,Le,Se]of[[Je,Je+De,We,at],[Ie-De,Ie,We,at],[Je+De,Ie-De,We,We+De],[Je+De,Ie-De,at-De,at]]){const Ce=a(s,ue-ce,.1,Se-Le,(ce+ue)/2,.05,(Le+Se)/2,r.white,!0);Ce.name="Bordillo blanco · "+pe;const ut=a(s,ue-ce,.025,Se-Le,(ce+ue)/2,.0125,(Le+Se)/2,r.blue,!0);ut.name="Zócalo azul · "+pe}}Be("Césped superior frente al bloque blanco",7.1,11.9),Be("Césped superior al costado del portal",-1.65,.75);for(const pe of[E+2.05,y-2.05]){const Re=m-1.25*t;d(v(Re),x(pe),1.45,2.4,0),pe>0&&c(v(Re),x(pe),.02,!0,!1,3);const ze=pe>0?pe-3.1:pe+3.1;Math.abs(ze-I)>q/2+1.8&&f(v(m-1.45),x(ze),Math.PI/2)}return{edge:m,center:I,rHigh:se,rLow:fe,uX:Y,lX:ee}}const rr=(i,e,t)=>Math.max(e,Math.min(t,i));function C2({halfX:i=15,halfZ:e=7,goalHalf:t=1.65,duration:n=180}={}){const s={active:!1,team:0,score:[0,0],remaining:n,ball:{x:0,y:.13,z:0,vx:0,vy:0,vz:0},shots:0,passes:0,goals:0,finished:!1,cooldown:0,request:0};function r(){Object.assign(s.ball,{x:0,y:.13,z:0,vx:0,vy:0,vz:0}),s.cooldown=.75}function o(u=0){Object.assign(s,{active:!0,team:u===1?1:0,score:[0,0],remaining:n,shots:0,passes:0,goals:0,finished:!1,request:0}),r()}function a(u,l,c,d=.5,f=!1){const p=s.ball,v=Math.hypot(l,c);if(!s.active||s.finished||s.cooldown>0||!v||Math.hypot(u.x-p.x,u.z-p.z)>1.55||p.y>.65)return!1;const x=f?7:7+rr(d,0,1)*12;return p.vx=l/v*x,p.vz=c/v*x,p.vy=f?.35:1.5+d*1.1,s.cooldown=.28,u.human&&(f?s.passes++:s.shots++),!0}function h(u,l){if(!s.active||s.finished)return null;if(u=rr(u,0,.035),s.remaining=Math.max(0,s.remaining-u),s.cooldown=Math.max(0,s.cooldown-u),s.request=Math.max(0,s.request-u),!s.remaining)return s.finished=!0,"finish";const c=s.ball;if(l&&s.cooldown===0&&c.y<.35&&Math.hypot(c.vx,c.vz)<3.8&&Math.hypot(l.x-c.x,l.z-c.z)<.9){const f=rr(l.x+l.dx*.65,-i+.15,i-.15),p=rr(l.z+l.dz*.65,-e+.15,e-.15);c.vx+=(f-c.x)*u*35,c.vz+=(p-c.z)*u*35}c.vy-=9.81*u,c.y+=c.vy*u,c.y<.13&&(c.y=.13,c.vy=Math.abs(c.vy)>.7?-c.vy*.36:0),c.x+=c.vx*u,c.z+=c.vz*u;const d=Math.exp(-(c.y<.15?1.75:.22)*u);if(c.vx*=d,c.vz*=d,Math.abs(c.x)>=i&&Math.abs(c.z)<t&&c.y<1.65){const f=c.x>0?0:1;return s.score[f]++,f===s.team&&s.goals++,r(),"goal"}return Math.abs(c.x)>i&&(c.x=Math.sign(c.x)*i,c.vx*=-.62),Math.abs(c.z)>e&&(c.z=Math.sign(c.z)*e,c.vz*=-.62),null}return{state:s,start:o,kick:a,step:h,reset:r}}function P2(i,e,t,{halfX:n,halfZ:s,goalHalf:r,ground:o}){const a=C2({halfX:n,halfZ:s,goalHalf:r}),h=a.state,u=De=>new i.MeshStandardMaterial({color:De,roughness:.88}),l=u("#eeede5"),c=u("#242d34"),d=u("#b88f70"),f=[u("#2355a1"),u("#dddcd2")],p=new i.Mesh(new i.SphereGeometry(.13,16,12),l);p.name="Balón físico R22",p.castShadow=!0,e.add(p);const v=new i.InstancedMesh(new i.IcosahedronGeometry(.033,0),c,12),x=new i.Object3D;for(let De=0;De<12;De++){const ce=1-2*(De+.5)/12,ue=De*2.399963,Le=Math.sqrt(1-ce*ce);x.position.set(Math.cos(ue)*Le*.12,ce*.12,Math.sin(ue)*Le*.12),x.updateMatrix(),v.setMatrixAt(De,x.matrix)}v.instanceMatrix.needsUpdate=!0,p.add(v);const m=[],S=new i.BoxGeometry(1,1,1),E=new i.SphereGeometry(.15,10,8);function y(De,ce,ue,Le,Se,Ce,ut,Dt,Z){const Ne=new i.Mesh(ce,ue);Ne.position.set(Le,Se,Ce),Ne.scale.set(ut,Dt,Z),Ne.castShadow=!0,De.add(Ne)}for(let De=0;De<4;De++){const ce=De<2?0:1,ue=new i.Group;ue.name="Futbolista NPC "+(De+1),ue.userData.photoReference="CAFETERIA-R13",e.add(ue),y(ue,S,f[ce],0,1.05,0,.35,.53,.23),y(ue,E,d,0,1.48,0,1,1,1);const Le=[];for(const Se of[-1,1]){const Ce=new i.Group;Ce.position.set(Se*.1,.79,0),Ce.userData.photoReference="CAFETERIA-R13",ue.add(Ce),y(Ce,S,c,0,-.35,0,.16,.7,.16),Le.push(Ce),y(ue,S,d,Se*.24,1.02,0,.12,.42,.13)}m.push({g:ue,legs:Le,team:ce,x:(ce===0?-1:1)*n*.48,z:(De%2?1:-1)*s*.55})}let F,I=null,q=0,z=!1,w=0,A=null,Y="",ee=!1,se,fe,le=!0;function _e(De){try{fe??(fe=new(window.AudioContext||window.webkitAudioContext)),fe.resume().catch(()=>{});const ce=fe.createOscillator(),ue=fe.createGain(),Le=fe.currentTime;ce.type=De==="kick"?"triangle":"sine",ce.frequency.setValueAtTime(De==="kick"?120:De==="goal"?620:880,Le),ce.frequency.exponentialRampToValueAtTime(De==="kick"?55:430,Le+.18),ue.gain.setValueAtTime(.04,Le),ue.gain.exponentialRampToValueAtTime(.001,Le+.2),ce.connect(ue),ue.connect(fe.destination),ce.start(Le),ce.stop(Le+.21)}catch{}}const Be=De=>({x:De.x-t.x,z:De.z-t.z,dx:-Math.sin(De.yaw||0),dz:-Math.cos(De.yaw||0),human:!0}),pe=De=>!!De&&Math.abs(De.x-t.x)<n+.65&&Math.abs(De.z-t.z)<s+.65&&De.floor===0;function Re(){if(!F)return;F.hidden=!h.active;const De=Math.ceil(h.remaining);F.textContent="FÚTBOL LOCAL · "+(h.team===0?"AZUL":"BLANCO")+"   "+h.score[0]+" – "+h.score[1]+"   "+Math.floor(De/60)+":"+String(De%60).padStart(2,"0")+(le?`
`+(h.finished?"Partido terminado · E para salir":"Clic izq. disparar · clic der. cargar · Q pase · R pedir pase · Tab datos · E salir")+`
Tiros `+h.shots+" · Pases "+h.passes+" · Goles de equipo "+h.goals+(z?" · Potencia "+Math.round(Math.min(1,(performance.now()-w)/1e3)*100)+"%":"")+(Y?`
`+Y:""):"")}function ze(De,ce){a.start(De),I=null,q=0,Y="Partido contra NPC",se=ce,ee=!1,z=!1,F||(F=document.createElement("div"),F.setAttribute("role","status"),F.style.cssText="position:fixed;top:100px;left:50%;transform:translateX(-50%);max-width:80vw;white-space:pre-line;text-align:center;background:#10243bed;color:#fff;border:1px solid #426795;border-radius:10px;padding:9px 15px;font:600 12px/1.55 system-ui;pointer-events:none;z-index:9997",document.body.append(F)),_e("whistle"),Re()}function Je(){h.active=!1,z=!1,A=null,I=null,Re()}function Ie(De,ce=!0){if(!h.active||!A)return!1;const ue=De.toLowerCase();if(!["q","r","tab","e"].includes(ue))return!1;if(!ce)return!0;if(ue==="e")return Je(),!0;if(ue==="tab")return le=!le,Re(),!0;if(h.finished)return!0;const Le=Be(A);if(ue==="q"){const Se=m.filter(Ce=>Ce.team===h.team).sort((Ce,ut)=>Math.hypot(Ce.x-Le.x,Ce.z-Le.z)-Math.hypot(ut.x-Le.x,ut.z-Le.z))[0];a.kick(Le,Se.x-Le.x,Se.z-Le.z,.35,!0)&&_e("kick")}return ue==="r"&&(h.request=2,Y="Pase solicitado"),!0}function We(De,ce){if(!h.active||!A)return!1;if(De===2)return ce?(z=!0,w=performance.now()):z=!1,!0;if(De===0&&ce){const ue=Be(A),Le=z?Math.min(1,(performance.now()-w)/1e3):.48;return a.kick(ue,ue.dx,ue.dz,Le)&&(_e("kick"),Y="Disparo"),z=!1,!0}return!1}function at(De,ce){if(h.active&&!pe(ce)&&Je(),!h.active){p.position.set(t.x,o+.13,t.z);for(const Se of m)Se.g.position.set(t.x+Se.x,o,t.z+Se.z);return}A=ce;const ue=I===null?0:Math.min(.1,Math.max(0,(De-I)/1e3));I=De,q+=ue;const Le=Be(ce);for(;q>=1/60;){q-=1/60;const Se=a.step(1/60,Le);Se==="goal"&&(Y="¡Gol!",_e("goal")),Se==="finish"&&(Y="Partido finalizado",_e("whistle"),ee||(ee=!0,se==null||se(h.score[h.team]>h.score[1-h.team]?3:1)));for(const Ce of m){if(h.finished)continue;const ut=h.ball,Dt=Math.hypot(Ce.x-ut.x,Ce.z-ut.z);let Z=ut.x+(Ce.team===0?-.4:.4),Ne=ut.z+(Ce.z>0?.4:-.4);Dt>n*.7&&(Z=ut.x*.4+(Ce.team===0?-n*.3:n*.3),Ne=Ce.z>0?s*.45:-s*.45);const be=Z-Ce.x,Ee=Ne-Ce.z,Pe=Math.hypot(be,Ee)||1,Fe=Ce.team===h.team?1.85:2,Ge=Math.hypot(Ce.x-Le.x,Ce.z-Le.z);Ge>.6&&(Ce.x=rr(Ce.x+be/Pe*Fe/60,-n+.4,n-.4),Ce.z=rr(Ce.z+Ee/Pe*Fe/60,-s+.4,s-.4)),Ce.g.rotation.y=Math.atan2(be,Ee),Dt<.85&&Math.hypot(ut.vx,ut.vz)<2.2&&Ge>1&&(Ce.team===h.team&&h.request>0?(a.kick(Ce,Le.x-Ce.x,Le.z-Ce.z,.3,!0),h.request=0):(Ce.team!==h.team||Ge>2)&&a.kick(Ce,(Ce.team===0?n:-n)-Ce.x,-Ce.z,.65))}}p.position.set(t.x+h.ball.x,o+h.ball.y,t.z+h.ball.z),p.rotation.x+=h.ball.vz*ue/.13,p.rotation.z-=h.ball.vx*ue/.13;for(const Se of m)Se.g.position.set(t.x+Se.x,o,t.z+Se.z),Se.legs[0].rotation.x=h.finished?0:.35*Math.sin(De*.009),Se.legs[1].rotation.x=-Se.legs[0].rotation.x;Re()}return{sim:a,inside:pe,start:ze,leave:Je,input:Ie,pointer:We,update:at,get active(){return h.active}}}function Lx(i,e,t){const n=o=>{o.preventDefault(),o.stopImmediatePropagation()},s=o=>{var h;const a=i();!(a!=null&&a.active)||!e()||/INPUT|TEXTAREA|SELECT/.test(((h=o.target)==null?void 0:h.tagName)||"")||a.input(o.key,!o.repeat)&&n(o)},r=o=>{const a=i();a!=null&&a.active&&e()&&o.target===t&&document.pointerLockElement===t&&a.pointer(o.button,o.type==="pointerdown")&&n(o)};window.addEventListener("keydown",s,!0),window.addEventListener("pointerdown",r,!0),window.addEventListener("pointerup",r,!0),window.addEventListener("contextmenu",o=>{var a;(a=i())!=null&&a.active&&e()&&o.target===t&&o.preventDefault()},!0)}const D2=Object.freeze({start:63,end:116,anchorX:14,anchorZ:2.5,roadZ:-25.2,roadWidth:7.4,fieldX:86,fieldZ:-39,fieldLength:30,fieldWidth:14,ground:-1.15,gateX:74.5,gateWidth:2.4});function I2({root:i,X:e,Z:t,group:n,box:s,beam:r,surface:o,mat:a,board:h,collisions:u,leafGeo:l,boxGeo:c,M:d}){var $,ae;const f=D2,p=f.ground,v=n("Vía principal y campo deportivo R22");v.userData.photoReference="CAFETERIA-R13",v.userData.visualRevision="SPORTS-R22";const x=g=>e(f.anchorX-g),m=g=>t(f.anchorZ-g),S=(g,_,T,P,G,O,X)=>o(g,f.anchorX-_,f.anchorZ-T,P,G,O,X);v.userData.layoutRevision="SPORTS-STAIRS-R22.5";const E=a("#174a98",.94),y=a("#938a7d",.96),F=a("#d9dad3",.94),I=a("#303b3d",.88,.22),q=a("#dba440",.9),z=a("#a5a7a0",.96);a("#568448",.96);const w=a("#4b773e",.96),A=a("#796348",.97),Y=a("#375f38",.96),ee=a("#bd4b30",.92),se=a("#858e91",.5,.5);for(const g of[y,E,z,F])g.userData.senatiSurface="concrete";I.userData.senatiSurface="metal",A.userData.senatiSurface="bark";const fe=new cn;function le(g,_,T,P,G,O,X,U,te=!1,ve=v){const Te=s(ve,e(_),T,t(P),x(G),O,m(X),U,te);return Te.name=g,Te}function _e(g,_,T=.025,P=I,G=v){return r(G,[x(g[0]),g[1],m(g[2])],[x(_[0]),_[1],m(_[2])],T,P)}function Be(g,_,T,P=c,G=v){const O=new wn(P,T,_.length);O.name=g;for(let X=0;X<_.length;X++){const[U,te,ve,Te,Ve,rt,Ot=0]=_[X],vt=G===i.getObjectByName("Relieve distante vía lateral R21");fe.position.set(vt?e(U):x(U),te,vt?t(ve):m(ve)),fe.scale.set(Te,Ve,rt),fe.rotation.set(0,Ot,0),fe.updateMatrix(),O.setMatrixAt(X,fe.matrix)}return O.instanceMatrix.needsUpdate=!0,O.computeBoundingSphere(),O.castShadow=O.receiveShadow=!0,G.add(O),O}function pe(g,_,T,P,G={}){const O=new Lt;O.name=g,O.position.set(x(_),p,m(T)),O.userData.campusAction={kind:"info",title:g,body:P,range:1.6,priority:-2,...G},v.add(O)}S("Terreno de conexión R22",89.5,-31.75,53,50.5,p-.015,"road"),S("Prolongación vía principal R22",89.5,f.roadZ,53,7.4,p,"road"),S("Enlace desde escaleras azules R22.4",61.65,f.roadZ,2.7,1.65,p,"road"),S("Vereda campo R22",89.5,-30,53,2.2,p+.12,"concrete"),S("Vereda académica R22",93.5,-20.1,45,2,p+.12,"concrete"),S("Explanada de concreto junto al campo R22.5",66.8,-34.3,6.7,6.3,p+.12,"concrete"),S("Jardines académicos R22",93.5,-17.9,45,2.4,p+.12,"grass");const Re=[];for(let g=63;g<116;g+=2.5)for(const _ of[-28.9,-21.5])(_===-28.9||g>=71)&&Re.push([g+Math.min(2.5,116-g)/2,p+.06,_,e(Math.min(2.5,116-g)),.12,t(.14)]);Be("Bordillos amarillos R22",Re,q);for(let g=0;g<8;g++)le("Paso peatonal pintado R22",2.2,.008,.45,79,p+.025,-28.1+g*.83,F);for(let g=0;g<5;g++)le("Reparación discreta pavimento",.85,.009,.61,68+g*9,p+.024,-25.9+g%2*.65,z),le("Registro de drenaje R22",.53,.012,.38,69+g*9,p+.145,-29.75,I);const ze=n("Campo de fútbol SENATI R22");ze.userData.photoReference="CAFETERIA-R13",ze.userData.visualRevision="FOOTBALL-R22",S("Campo de fútbol · césped deportivo R22",86,-39,32,16,p+.035,"grass");const Je=[];for(let g=0;g<5;g++)Je.push([73.2+g*6.4,p+.05,-39,e(3.18),.009,t(15.8)]);Be("Franjas césped deportivo",Je,w,c,ze);function Ie(g,_,T,P){le("Línea blanca campo",T,.009,P,g,p+.066,_,F,!1,ze)}for(const g of[71,101])Ie(g,-39,.075,14);for(const g of[-46,-32])Ie(86,g,30,.075);Ie(86,-39,.075,14);const We=new Xe(new xr(1.85,1.92,48),F);We.rotation.x=-Math.PI/2,We.position.set(x(86),p+.072,m(-39)),We.scale.set(e(1),t(1),1),ze.add(We);for(const g of[-1,1]){const _=86+g*15,T=_+g*.85;Ie(_-g*3.2,-39,.075,6.1);for(const U of[-42.05,-35.95])Ie(_-g*1.6,U,3.2,.075);Ie(_-g*2.2,-39,.13,.13);const P=new Lt;P.name="Portería con red 3D",P.userData.photoReference="CAFETERIA-R13",ze.add(P);for(const U of[-40.65,-37.35])_e([_,p+.06,U],[_,p+1.71,U],.035,F,P),_e([_,p+1.71,U],[T,p+1.45,U],.025,F,P),_e([T,p+.06,U],[T,p+1.45,U],.025,F,P);_e([_,p+1.71,-40.65],[_,p+1.71,-37.35],.035,F,P);const G=[],O=(U,te)=>G.push(x(U[0]),U[1],m(U[2]),x(te[0]),te[1],m(te[2]));for(let U=0;U<=16;U++){const te=-40.65+U*3.3/16;O([_,p+1.71,te],[T,p+1.45,te]),O([T,p+1.45,te],[T,p+.06,te])}for(let U=0;U<8;U++){const te=p+.08+U*.195;O([T,te,-40.65],[T,te,-37.35]);for(const ve of[-40.65,-37.35])O([_,te,ve],[T,te,ve])}const X=new Kt;X.setAttribute("position",new Ft(G,3)),P.add(new mr(X,new Us({color:"#e4e3d9",transparent:!0,opacity:.85})))}function at(g,_){const T=Math.hypot(_[0]-g[0],_[1]-g[1]),P=(_[0]-g[0])/T,G=(_[1]-g[1])/T,O=Math.abs(P)>.5;le("Muro amarillo perimetral campo",O?T:.17,.58,O?.17:T,(g[0]+_[0])/2,p+.29,(g[1]+_[1])/2,q,!0,ze);const X=[],U=(Ve,rt,Ot,vt,st,Ht)=>X.push(x(Ve),rt,m(Ot),x(vt),st,m(Ht));for(let Ve=0;Ve<=Math.ceil(T/.19);Ve++){const rt=Math.min(T,Ve*.19),Ot=g[0]+P*rt,vt=g[1]+G*rt;U(Ot,p+.58,vt,Ot,p+3.55,vt)}for(let Ve=p+.58;Ve<=p+3.56;Ve+=.19)U(g[0],Ve,g[1],_[0],Ve,_[1]);const te=new Kt;te.setAttribute("position",new Ft(X,3));const ve=new mr(te,new Us({color:"#293436"}));ve.name="Malla metálica campo",ze.add(ve);const Te=[];for(let Ve=0;Ve<=Math.ceil(T/2.4);Ve++){const rt=Math.min(T,Ve*2.4);Te.push([g[0]+P*rt,p+1.8,g[1]+G*rt,.065,3.6,.065])}Be("Postes del cerramiento",Te,I,c,ze);for(const Ve of[p+.62,p+3.55])_e([g[0],Ve,g[1]],[_[0],Ve,_[1]],.026,I,ze)}const De=f.gateX-f.gateWidth/2,ce=f.gateX+f.gateWidth/2;at([70,-47],[102,-47]),at([70,-47],[70,-31]),at([102,-47],[102,-31]),at([70,-31],[De,-31]),at([ce,-31],[102,-31]);const ue=n("Portón deportivo abierto R22",x(De),p,m(-31));ue.userData.photoReference="CAFETERIA-R13";const Le=new Lt;Le.userData.photoReference="CAFETERIA-R13",ue.add(Le),Le.rotation.y=3*Math.PI/2;const Se=e(f.gateWidth);for(let g=0;g<=12;g++)s(Le,.035,2.65,.035,Se*g/12,1.325,0,I);for(const g of[.08,1.25,2.65])s(Le,Se,.06,.055,Se/2,g,0,I);const Ce={x0:x(De)-.06,x1:x(De)+.06,z0:m(-31),z1:m(-31)+Se},ut={x0:x(ce),x1:x(De),z0:m(-31)-.06,z1:m(-31)+.06};u.push(Ce);let Dt=Math.PI/2,Z=null,Ne=!1;function be(g,_){var G;const T=!_||_.floor!==0||Math.hypot(_.x-x(f.gateX),_.z-m(-31))<3.5||((G=_.peers)==null?void 0:G.some(O=>O.floor===0&&Math.hypot(O.x-x(f.gateX),O.z-m(-31))<3.5)),P=Z===null?.03:Math.min(.08,Math.max(0,(g-Z)/1e3));if(Z=g,Dt=dr.clamp(Dt+(T?1:-1)*P*4,0,Math.PI/2),Le.rotation.y=Math.PI+Dt,T&&Ne){const O=u.indexOf(ut);O>=0&&u.splice(O,1),Ne=!1}else!T&&Dt<.03&&!Ne&&(u.push(ut),Ne=!0)}ue.userData.updateGate=be,S("Acceso al campo deportivo R22",f.gateX,-30.8,2.3,1.6,p+.035,"concrete");const Ee=[];for(let g=0;g<13;g++){const _=70.4+g*2.45;Math.abs(_-f.gateX)<1.65||(Ee.push([_,p+.48,-29.4,1,1,1]),u.push({x0:x(_)-.09,x1:x(_)+.09,z0:m(-29.4)-.09,z1:m(-29.4)+.09}))}Be("Bolardos cilíndricos amarillos R22",Ee,q,new dn(.078,.095,.96,12)),pe("Jugar fútbol · E",f.gateX,-32.15,"Partido de tres minutos contra NPC. Elige equipo. El portón se abre automáticamente al acercarte.",{football:!0,range:2});const Pe=n("Punto de llegada campo R22.2",x(62.3),p,m(-25.2));Pe.userData.visualOnly=!0,Pe.userData.photoReference="CAFETERIA-R13";const Fe=n("Señal de acceso al campo R22.2",x(74.5),p,m(-28.2));Fe.userData.photoReference="CAFETERIA-R13",s(Fe,.08,1.65,.08,0,.825,0,I),h(Fe,`CAMPO DE FÚTBOL
↑ ACCESO`,2.15,.66,0,1.78,0,"#174a98");const Ge=n("Señal junto a escaleras azules R22.4",x(64.2),p,m(-28));Ge.userData.photoReference="CAFETERIA-R13",s(Ge,.075,1.55,.075,0,.775,0,I),h(Ge,"CAMPO DE FÚTBOL →",2.15,.46,0,1.67,0,"#174a98",Math.PI/2);const Ke=P2(x2,ze,{x:x(86),z:m(-39)},{halfX:e(15),halfZ:t(7),goalHalf:t(1.65),ground:p+.06});i.userData.football=Ke,S("Patio posterior talleres deportivos R22",86,-51.8,38,8.2,p,"road");for(let g=0;g<3;g++){const _=74+g*12,T=10.8,P=7,G=-53,O=3.9+g*.2,X=G+P/2,U=G-P/2,te=n("Taller industrial R22 "+(g+1));te.userData.photoReference="CAFETERIA-R13",le("Muro posterior taller",T,O,.22,_,p+O/2,U,y,!0,te);for(const rt of[-1,1])le("Muro lateral taller",.22,O,P,_+rt*T/2,p+O/2,G,y,!0,te),le("Paño frontal taller",T/2-1,O,.22,_+rt*(T/4+.5),p+O/2,X,F,!0,te),le("Columna azul taller",.23,O,.3,_+rt*(T/2-.15),p+O/2,X+.03,E,!0,te),le("Ventanal horizontal taller",T/2-1.5,1.02,.045,_+rt*(T/4+.5),p+2.63,X+.13,d.glass,!1,te);const ve=.27,Te=Math.tan(ve)*e(T/2);for(const rt of[-1,1]){const Ot=le("Cubierta metálica a dos aguas",T/2/Math.cos(ve)+.18,.12,P+.4,_+rt*T/4,p+O+Te/2,G,y,!1,te);Ot.rotation.z=rt*ve;for(let vt=0;vt<15;vt++){const st=le("Nervadura cubierta",T/2/Math.cos(ve),.025,.035,_+rt*T/4,p+O+Te/2+.075,G-P/2+vt*P/14,se,!1,te);st.rotation.z=rt*ve}}const Ve=new Ai;Ve.moveTo(-e(T/2),0),Ve.lineTo(e(T/2),0),Ve.lineTo(0,Te),Ve.closePath();for(const rt of[X,U]){const Ot=new Xe(new so(Ve),new fn({color:"#b9b1a2",roughness:.96,side:on}));Ot.position.set(x(_),p+O,m(rt)),Ot.name="Tímpano taller industrial",te.add(Ot)}le("Dintel superior taller",2.1,O-2.6,.26,_,p+(O+2.6)/2,X,E,!1,te),S("Recepción taller "+(g+1),_,G,T-.35,P-.35,p,"concrete");for(const rt of[-1,1]){le("Mesa de trabajo provisional",1.45,.12,.72,_+rt*2,p+.9,G+.5,z,!0,te);for(const Ot of[-.6,.6])for(const vt of[-.25,.25])le("Pata mesa taller",.055,.84,.055,_+rt*2+Ot,p+.42,G+.5+vt,I,!1,te);le("Armario técnico provisional",.8,1.8,.48,_+rt*3,p+.9,G-2.5,E,!0,te)}pe("Taller industrial "+(g+1),_,X-.8,"Área de formación técnica provisional. La distribución interior no está confirmada por las fotografías.")}const yt=n("Edificación académica azul y blanca R22");yt.userData.photoReference="CAFETERIA-R13",S("Acceso académico vía principal R22",100,-16.8,25,3.4,p+.12,"concrete");const At=-15,V=-6.5;le("Muro beige longitudinal R22",27,5.6,.26,91.5,p+2.8,At,y,!0,yt);for(const g of[107.2,113.8])le("Columna alta azul SENATI R22",.48,6.2,.7,g,p+3.1,At-.25,E,!0,yt);for(const g of[107.95,113.05])le("Paño blanco académico R22",1.5,3.2,.22,g,p+1.6,At,F,!0,yt),le("Vidrio académico R22",1.35,2.3,.055,g,p+1.5,At-.14,d.glass,!1,yt);le("Volumen superior acceso",7.3,2.25,8.5,110.5,p+4.35,(At+V)/2,F,!1,yt),le("Cubierta entrada académica",7.6,.22,8.7,110.5,p+5.6,(At+V)/2,E,!1,yt),le("Muro posterior recepción",7.3,3.25,.24,110.5,p+1.625,V,y,!0,yt);for(const g of[106.9,114.1])le("Muro lateral recepción",.23,3.25,8.4,g,p+1.625,(At+V)/2,y,!0,yt);S("Recepción académica R22",110.5,-10.75,7,8.1,p+.12,"tile"),h(yt,"SENATI",e(5.8),.72,x(110.5),p+3.7,m(At-.36),"#174a98",0).name="Letrero SENATI R22",h(yt,`SENATI
TECNOLOGÍA Y
FORMACIÓN`,e(1.75),3.2,x(88),p+2.5,m(At-.15),"#174a98",0).name="Banner institucional vía principal R22",pe("Información académica R22",110.5,-14,"Recepción académica recreada. Las aulas no visibles no se han modelado.");const R=i.getObjectByName("Relieve distante vía lateral R21");if(R){let G=function(U,te){const ve=(U-135)/92,Te=Math.sin(Math.PI*Math.min(1,Math.max(0,ve)));return Math.max(0,Te*(22+10*Math.sin(te*.035)+7*Math.cos(te*.061)+3*Math.sin(te*.115)))};for(const U of[...R.children])R.remove(U),($=U.geometry)==null||$.dispose(),(ae=U.material)==null||ae.dispose();R.position.set(0,-1.3,0);const g=[],_=[],T=18,P=60;for(let U=0;U<=T;U++)for(let te=0;te<=P;te++){const ve=135+U*92/T,Te=-130+te*260/P;if(g.push(e(ve),G(ve,Te),t(Te)),U<T&&te<P){const Ve=U*(P+1)+te;_.push(Ve,Ve+P+1,Ve+1,Ve+1,Ve+P+1,Ve+P+2)}}const O=new Kt;O.setAttribute("position",new Ft(g,3)),O.setIndex(_),O.computeVertexNormals(),R.add(new Xe(O,new fn({color:"#78828e",roughness:1,side:on})));const X=[];for(let U=0;U<480;U++){const te=145+U*47%540/10,ve=-73+U*73%1460/10,Te=.65+U%4*.24;X.push([te,G(te,ve)+Te/2-.18,ve,e(.8+U%3*.35),Te,t(.7+U%5*.16)])}for(let U=0;U<4;U++)Be("Viviendas lejanas instanciadas "+U,X.filter((te,ve)=>ve%4===U),[F,y,z,a("#b09b86",.96)][U],c,R)}const de=[];function H(g,_,T,P,G){const O=n(G?"Árbol florido vía R22":"Árbol ornamental vía R22",x(g),p+.12,m(_));O.userData.photoReference="CAFETERIA-R13",r(O,[0,0,0],[.24,T*.54,.1],.18,A),r(O,[.24,T*.54,.1],[.55,T*.86,0],.11,A);const X=new Lt;X.userData.photoReference="CAFETERIA-R13",O.add(X),de.push(X);const U=new wn(l,Y,94);for(let te=0;te<94;te++){const ve=te*2.399963,Te=P*Math.sqrt((te+.5)/94);fe.position.set(Math.cos(ve)*Te,T*.83+Math.sin(te*2.1)*.35,Math.sin(ve)*Te*.75),fe.scale.set(.25+te%5*.055,.14+te%3*.04,.31),fe.rotation.set(te*.23,ve,0),fe.updateMatrix(),U.setMatrixAt(te,fe.matrix)}U.instanceMatrix.needsUpdate=!0,U.computeBoundingSphere(),U.castShadow=!0,X.add(U);for(let te=0;te<9;te++){const ve=te*2.399963,Te=Math.cos(ve)*P,Ve=Math.sin(ve)*P*.75;r(O,[.2,T*.43,0],[Te*.77,T*.77,Ve*.77],.06,A);for(let rt=0;rt<3;rt++)r(O,[Te*.65,T*.71,Ve*.65],[Te*(.9+rt*.08)+.17,T*.83+rt*.1,Ve*(.9+rt*.08)],.018,A)}if(G){const te=new wn(l,ee,55);for(let ve=0;ve<55;ve++){const Te=ve*2.399963,Ve=P*.92*Math.sqrt((ve+.5)/55);fe.position.set(Math.cos(Te)*Ve,T*.86+Math.sin(ve)*.21,Math.sin(Te)*Ve*.72),fe.scale.set(.13,.09,.15),fe.updateMatrix(),te.setMatrixAt(ve,fe.matrix)}te.instanceMatrix.needsUpdate=!0,te.computeBoundingSphere(),X.add(te);for(let ve=0;ve<11;ve++){const Te=ve*2.4;r(O,[Math.cos(Te)*P*.7,T*.78,Math.sin(Te)*P*.53],[Math.cos(Te)*P*.73,T*.78-.46,Math.sin(Te)*P*.55],.027,A)}}u.push({x0:x(g)-.22,x1:x(g)+.22,z0:m(_)-.22,z1:m(_)+.22})}for(const[g,_]of[73,82,91,100,105].entries())H(_,-17.9,3.7+g%3*.45,1.2+g%2*.3,g%2===0);const ge=[];new _i(1,1,1);const ne=new li(.15,10,8),ke=a("#b58c6d",.91),b=a("#245394",.91);for(let g=0;g<5;g++){const _=n("Estudiante en circulación R22 "+(g+1),x(72+g*7),p+.12,m(g%2?-20.1:-30));_.userData.photoReference="CAFETERIA-R13",s(_,.34,.51,.22,0,1.08,0,g%3===0?F:b),s(_,.28,.37,.13,0,1.07,-.16,I);const T=new Xe(ne,ke);T.position.y=1.48,_.add(T);const P=[];for(const G of[-1,1]){const O=new Lt;O.userData.photoReference="CAFETERIA-R13",O.position.set(G*.1,.8,0),_.add(O),s(O,.16,.7,.17,0,-.35,0,I),s(O,.17,.1,.23,0,-.75,.04,I),P.push(O),s(_,.12,.42,.13,G*.24,1.02,0,ke)}ge.push({g:_,legs:P,x:72+g*7,z:g%2?-20.1:-30,phase:g*1.7})}const N=new fn({color:"#e6e3d9",roughness:.6,emissive:"#ffe4b5",emissiveIntensity:0}),W=[];for(const[g,_]of[67,77,88,99,110].entries()){const T=n("Alumbrado vía R22",x(_),p,m(-21.65));T.userData.photoReference="CAFETERIA-R13";const P=a(g===0?"#858e91":"#874438",.86,.2);r(T,[0,0,0],[0,5.1,0],.055,P);for(const O of g===0?[-1,1]:[-1]){const X=new xl([new J(0,4.75,0),new J(0,5.12,O*.18),new J(0,5.52,O*.85),new J(0,5.58,O*1.25)]);T.add(new Xe(new ro(X,12,.035,6,!1),P)),s(T,.24,.09,.36,0,5.55,O*1.3,I),s(T,.18,.024,.3,0,5.49,O*1.3,N)}const G=new oo("#ffe1b4",0,11,2);G.position.set(0,5.35,-1.1),T.add(G),W.push(G)}let C=null,k=-1/0;const ie=i.userData.tickCafeR16;return i.userData.tickCafeR16=(g,_)=>{var P,G,O;if(ie==null||ie(g,_),!C&&g-k>1e3){let X=i;for(;X.parent;)X=X.parent;C=X.getObjectByName("Cielo atmosférico · solo visual"),k=g}const T=((O=(G=(P=C==null?void 0:C.material)==null?void 0:P.uniforms)==null?void 0:G.night)==null?void 0:O.value)||0;N.emissiveIntensity=T*1.7;for(const X of W)X.intensity=T&&_&&Math.hypot(_.x-X.parent.position.x,_.z-X.parent.position.z)<13?T*35:0;for(let X=0;X<de.length;X++)de[X].rotation.z=.008*Math.sin(g*.0012+X);be(g,_);for(const X of ge){const U=g*55e-5+X.phase,te=x(X.x+1.35*Math.sin(U));if(!_||Math.hypot(_.x-te,_.z-X.g.position.z)>.75)X.g.position.x=te,X.g.rotation.y=Math.cos(U)>0?Math.PI/2:-Math.PI/2,X.legs[0].rotation.x=.28*Math.sin(g*.006+X.phase),X.legs[1].rotation.x=-X.legs[0].rotation.x;else for(const ve of X.legs)ve.rotation.x=0}Ke.update(g,_)},{zone:v,field:ze,game:Ke}}const Ux=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],we=(i,e=.83,t=0)=>new fn({color:i,roughness:e,metalness:t}),L2=dr.clamp;function zx(i,e){const t={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return t?Math.abs(Number(i.pos_x)-t.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2+t.frontOffset))<.03:!1}function Nx(i,e){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2-1.5))<.03}function as(i,e,t,n,s,r){const o=i/2,a=e/2,h=new Kt;h.setAttribute("position",new Ft([-o,r,-a,o,r,-a,o,s,a,-o,s,a,-o,n,-a,o,n,-a,o,t,a,-o,t,a],3)),h.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const u=h.toNonIndexed();return u.computeVertexNormals(),u}function U2(i,{width:e=56,depth:t=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:o}={}){var ne,ke;const a=new Lt;a.name="Exterior · recorrido del video 1–7",i.add(a);const h=e/56,u=t/38,l=b=>b*h,c=b=>b*u,d=[...r],f=[],p=[],v={blue:we(n),white:we("#ecece6"),concrete:we("#aaa79e"),stone:we("#6c706e"),yellow:we("#d6ad59"),steel:we("#adb7b9",.29,.75),black:we("#232e34"),red:we("#a53b34"),green:we("#78a349"),grass:we("#648c40"),foliage:we("#34633d"),leaf:we("#487a44"),trunk:we("#75634d"),glass:we("#253d42",.26,.3),orange:we("#ed783a"),bag:we("#40ac69"),violet:we("#a29dc4"),lilac:we("#c0badb")},x=new _i(1,1,1),m=new cr(1,1);function S(b,N,W,C,k,ie,$,ae,g=!1){const _=new Xe(x,ae);if(_.scale.set(N,W,C),_.position.set(k,ie,$),_.castShadow=W>.15,_.receiveShadow=!0,b.add(_),g){_.updateWorldMatrix(!0,!1);const T=new Pi().setFromObject(_);d.push({x0:T.min.x,x1:T.max.x,z0:T.min.z,z1:T.max.z})}return _}function E(b,N=0,W=0,C=0){const k=new Lt;return k.name=b,k.position.set(N,W,C),a.add(k),p.push(b),k}function y(b,N,W,C=.035,k=v.steel){const ie=new J(...N),$=new J(...W),ae=$.clone().sub(ie),g=new Xe(new dn(C,C,ae.length(),6),k);return g.position.copy(ie.add($).multiplyScalar(.5)),g.quaternion.setFromUnitVectors(new J(0,1,0),ae.normalize()),b.add(g),g}function F(b){const N=document.createElement("canvas");N.width=N.height=256;const W=N.getContext("2d");W.fillStyle=b==="asphalt"?"#26292c":b==="road"?"#a8a9a6":b==="brick"?"#8d9290":b==="grass"?"#6f9245":b==="tile"?"#bcbeb9":"#b5b4ad",W.fillRect(0,0,256,256);let C=78;const k=()=>(C=C*1664525+1013904223>>>0,C/4294967296);for(let $=0;$<2400;$++){const ae=k();W.fillStyle=`rgba(${ae>.5?"255,255,230":"40,48,30"},.09)`,W.fillRect(k()*256,k()*256,1+k()*3,1+k()*3)}if(W.strokeStyle=b==="brick"?"#616a68":"#92948e",W.lineWidth=1,b==="brick")for(let $=-32;$<288;$+=32)for(let ae=-64;ae<288;ae+=64)W.strokeRect(ae+($%64?32:0),$,64,32);else if(b==="tile")for(let $=0;$<4;$++)W.strokeRect($*64,0,64,256);else if(b==="road"){W.strokeStyle="#7f817e",W.lineWidth=2,W.strokeRect(0,0,256,256),W.lineWidth=1,W.strokeStyle="#8d8f8b";for(let $=0;$<3;$++){W.beginPath();let ae=k()*256,g=k()*256;W.moveTo(ae,g);for(let _=0;_<7;_++)ae+=(k()-.5)*60,g+=(k()-.2)*40,W.lineTo(ae,g);W.stroke()}}else b!=="grass"&&b!=="asphalt"&&W.strokeRect(0,0,256,256);const ie=new Un(N);return ie.colorSpace=un,ie.wrapS=ie.wrapT=Wn,b==="brick"&&(ie.center.set(.5,.5),ie.rotation=Math.PI/4),ie}const I={road:F("road"),asphalt:F("asphalt"),brick:F("brick"),concrete:F("concrete"),grass:F("grass"),tile:F("tile")},q=new Map;function z(b,N,W,C,k,ie=0,$="concrete"){N=l(N),W=c(W),C=l(C),k=c(k);const ae=`${$}:${C}:${k}`;if(!q.has(ae)){const _=I[$].clone(),T=$==="tile"?4:$==="brick"?2:$==="road"?6:4,P=$==="tile"?1.18:T;_.repeat.set(C/T,k/P),q.set(ae,new fn({map:_,roughness:.97}))}const g=S(a,C,.12,k,N,ie-.06+(f.length+1)*15e-5,W,q.get(ae));if(g.name=b,ie>-1.1){const _=ie-.1,T=S(a,C-.02,_+1.31,k-.02,N,(_-1.31)/2,W,v.concrete);T.name="Relleno · "+b}return f.push({x0:N-C/2,x1:N+C/2,z0:W-k/2,z1:W+k/2,y:ie}),g}function w(b,N,W,C,k,ie,$,ae="#1251cb",g=0){const _=document.createElement("canvas");_.width=1024,_.height=512;const T=_.getContext("2d");T.fillStyle=ae,T.fillRect(0,0,1024,512),T.fillStyle="#fff",T.textAlign="center",T.textBaseline="middle";const P=N.split(`
`);T.font=`bold ${P.length>3?49:68}px Arial`,P.forEach((X,U)=>T.fillText(X,512,256+(U-(P.length-1)/2)*86,970));const G=new Un(_);G.colorSpace=un;const O=new Xe(new An(W,C),new Nn({map:G,side:on}));return O.position.set(k,ie,$),O.rotation.y=g,b.add(O),O}function A(b,N,W){y(b,[N[0],N[1]+1,N[2]],[W[0],W[1]+1,W[2]]);const C=Math.ceil(Math.hypot(W[0]-N[0],W[2]-N[2])/1.8);for(let k=0;k<=C;k++){let ie=k/C;const $=N.map((ae,g)=>ae+(W[g]-ae)*ie);y(b,$,[$[0],$[1]+1,$[2]],.027)}}function Y(b,N,W,C,k,ie,$,ae=0,g=!1){const _=E(b,l(N),0,c(W));_.rotation.y=ae;const T=8;for(let P=0;P<T;P++){const G=($-ie)*(P+1)/T;S(_,C,G,k/T,0,ie+G/2,k/2-(P+.5)*k/T,g?v.yellow:v.stone),S(_,C,.022,.055,0,ie+G+.012,k/2-P*k/T-.04,v.steel)}for(const P of[-C/2+.16,0,C/2-.16])A(_,[P,ie,k/2],[P,$,-k/2]);f.push({x0:l(N)-C/2,x1:l(N)+C/2,z0:c(W)-k/2,z1:c(W)+k/2,stairs:!0,x:l(N),z:c(W),rot:ae,w:C,run:k,low:ie,high:$})}function ee(b,N,W,C,k,ie,$,ae=0,g){const _=E(b,l(N),0,c(W));_.rotation.y=ae;const T=new Xe(as(C,k,ie,$,g??ie-.13,g??$-.13),v.concrete);T.name="Superficie de la rampa",T.receiveShadow=!0,_.add(T);for(const P of[-1,1]){const G=P*C/2,O=new Xe(as(.16,k,ie+.69,$+.69,ie-.05,$-.05),P<0?v.blue:v.white);O.position.x=G,O.castShadow=O.receiveShadow=!0,_.add(O),A(_,[G,ie,k/2],[G,$,-k/2]),O.updateWorldMatrix(!0,!1);const X=new Pi().setFromObject(O);d.push({x0:X.min.x,x1:X.max.x,z0:X.min.z,z1:X.max.z})}if(g===void 0)for(let P=.18;P<k;P+=.18){const G=ie+($-ie)*P/k;S(_,C,.012,.018,0,G+.012,k/2-P,v.stone)}f.push({ramp:!0,x:l(N),z:c(W),rot:ae,w:C,run:k,low:ie,high:$})}function se(b,N,W=0,C=!1,k=!1,ie=C?6.3:4.1){b=l(b),N=c(N);const $=E(C?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",b,W,N),ae=ie,g=C?ae/6.3:1;if(y($,[0,0,0],[.13*g,ae,0],C?.21*g:.15,v.trunk),y($,[0,0,0],[.025*g,1.1*g,0],C?.22*g:.16,v.white),C)for(let _=0;_<9;_++){let T=_*Math.PI*2/9;const P=new Xe(m,v.leaf);P.scale.set(.46*g,.18*g,2.1*g),P.position.set(Math.sin(T)*1.2*g,ae-.25*g,Math.cos(T)*1.2*g),P.rotation.set(-.25,T,0),$.add(P)}else for(let _=0;_<5;_++){let T=_*2.4;y($,[.06,2.1,0],[Math.cos(T),ae-.5,Math.sin(T)],.055,v.trunk);const P=new Xe(m,_%2?v.foliage:v.leaf);if(P.scale.set(1.45,.9,1.35),P.position.set(Math.cos(T)*.65,ae-.2+_%2*.35,Math.sin(T)*.65),P.castShadow=!0,$.add(P),k){const G=new Xe(m,we("#bc684c"));G.scale.set(.9,.18,.7),G.position.copy(P.position).add(new J(0,.8,0)),$.add(G)}}return d.push({x0:b-.25,x1:b+.25,z0:N-.25,z1:N+.25}),$}function fe(b,N,W,C,k=0,ie=!1){const $=l(b),ae=c(N),g=l(W),_=c(C),T=E("Jardinera elevada · piedra y césped");if(S(T,g,.45,_,$,k-.22,ae,v.stone,!0),z("Césped",b,N,W-.16,C-.16,k+.02,"grass"),ie)for(let P=0;P<Math.ceil(W/.9);P++){const G=l(b-W/2+(P+.5)*W/Math.ceil(W/.9)),O=new Xe(m,v.foliage);O.scale.set(.75,.9,.72),O.position.set(G,k+.8,ae),T.add(O);for(let X=0;X<3;X++){const U=new Xe(m,X%2?v.violet:v.lilac);U.scale.set(.1,.08,.1),U.position.set(G+.35*Math.cos(P+X*2),k+1+X*.15,ae+.6),T.add(U)}}return T}function le(b,N,W=0){const C=E("Agave",l(b),W,c(N));for(let k=0;k<9;k++){const ie=k*2.4,$=new Xe(new cs(.11,.85,4),v.leaf);$.position.set(Math.cos(ie)*.22,.32,Math.sin(ie)*.22),$.rotation.set(Math.cos(ie)*.5,0,Math.sin(ie)*.5),C.add($)}}function _e(b,N,W=0,C=0){const k=E("Banca de granito oscuro",l(b),C,c(N));k.rotation.y=W,S(k,3.3,.16,.72,0,.47,0,v.black,!0);for(const ie of[-1.2,1.2])S(k,.24,.4,.62,ie,.2,0,v.stone)}function Be(b,N,W=!1){const C=E(W?"Farola doble":"Poste rojo con luminaria",l(b),-1.15,c(N));S(C,.3,.3,.3,0,.15,0,v.red),y(C,[0,0,0],[0,6,0],.065,W?v.steel:v.red);for(const k of W?[-1,1]:[1])y(C,[0,5.5,0],[k*.95,6.2,0],.045),S(C,.43,.09,.22,k*1,6.2,0,v.white)}function pe(b,N,W=-1.15){const C=E("Cono naranja",l(b),W,c(N));S(C,.45,.045,.45,0,.025,0,v.orange);const k=new Xe(new cs(.19,.67,10),v.orange);k.position.y=.36,C.add(k);const ie=new Xe(new dn(.1,.13,.11,10),v.white);ie.position.y=.4,C.add(ie)}function Re(b,N,W,C,k=0,ie=!1){const $=E(b,l(N),0,c(W));$.rotation.y=k;for(let ae=-C/2;ae<=C/2;ae+=ie?.2:.35)S($,.035,2.45,.035,ae,1.23,0,v.black);for(const ae of[.2,1.2,2.4])S($,C,.055,.065,0,ae,0,v.black);for(const ae of[-C/2,C/2])S($,.12,2.65,.12,ae,1.32,0,v.black);ie&&A($,[-C/2,0,0],[C/2,0,0])}function ze(b,N,W="#d9dfe0",C=0,k=!1,ie=!1){const $=E(k?"Camión de prácticas":ie?"Furgón estacionado":"Auto estacionado",l(b),-1.15,c(N));$.rotation.y=C;const ae=we(W,.4,.25);S($,1.85,.57,k?5.8:4.1,0,.68,0,ae,!0),S($,1.67,ie?1.55:.82,k?1.7:ie?3.4:2.25,0,ie?1.7:1.28,k?1.85:-.1,ae),S($,1.52,.52,.035,0,ie?1.95:1.48,k?2.72:ie?1.72:1.04,v.glass);for(const g of[-1,1]){S($,.03,.49,k?1.38:1.9,g*.85,1.45,k?1.85:-.1,v.glass);for(const _ of[-1.36,1.36]){const T=new Xe(new dn(.35,.35,.18,12),v.black);T.rotation.z=Math.PI/2,T.position.set(g*.91,.36,_),$.add(T)}S($,.39,.15,.04,g*.55,.75,k?2.93:2.07,v.white)}if(k){S($,1.88,.16,4,0,1.02,-.9,v.stone);for(const g of[-2.7,-.9,.8])S($,1.85,.43,.07,0,1.3,g,v.white)}}z("Suelo general",4,0,144,112,-1.3),z("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),z("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),z("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const Je=s?s.westX/h:-29;z("Plaza de las zonas de seguridad 3 y 4",(Je-49)/2,0,Je+49,46,0),z("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),o||z("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),z("Vereda junto a talleres",0,-30.1,88,2.2,-.96),z("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),z("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const Ie=-34.4,We=E("Acceso 2 · muro azul y escalinata"),at=E("Vía lateral y jardines R21");at.userData.photoReference="CAFETERIA-R13",at.userData.visualRevision="SIDE-ROAD-R21";const De={wallStart:-17.45,wallEnd:23.5,wallZ:21.2,walkZ:22.2,walkWidth:1.45,walkY:-.96};{const b=we("#16417d",.89),N=we("#a39f94",.96),W=we("#c8a34c",.93),C=we("#525858",.97),k=we("#a3abad",.42,.6);b.userData.senatiSurface="concrete",N.userData.senatiSurface="concrete",k.userData.senatiSurface="metal";const{wallStart:ie,wallEnd:$,wallZ:ae,walkY:g}=De,_=S(We,l($-ie),1.9,c(.29),l((ie+$)/2),-.2,c(ae),b,!0);_.name="Muro azul longitudinal junto a pirámide";const T=S(We,l($-ie),.065,c(.35),l((ie+$)/2),.785,c(ae),b);T.name="Coronación del muro azul";const P=document.createElement("canvas");P.width=P.height=256;const G=P.getContext("2d");G.fillStyle="#5d6563",G.fillRect(0,0,256,256);for(let te=-2;te<18;te++)for(let ve=-2;ve<18;ve++){const Te=((te-ve)%4+4)%4;if(Te!==0&&Te!==3)continue;const Ve=129+(te*17+ve*31+1e3)%22;G.fillStyle="rgb("+Ve+","+(Ve+3)+","+(Ve+1)+")",G.fillRect(te*16+1,ve*16+1,(Te===0?32:16)-2,(Te===0?16:32)-2)}const O=new Un(P);O.colorSpace=un,O.wrapS=O.wrapT=Wn,O.repeat.set(l($-ie)/1.7,c(De.walkWidth)/1.7),O.rotation=Math.PI/4;const X=z("Vereda adoquinada de la pista",(ie+$)/2,De.walkZ,$-ie,De.walkWidth,g,"brick");X.material=new fn({map:O,roughness:.96}),X.material.userData.senatiSurface="concrete";for(let te=ie;te<$;te+=2.4){const ve=Math.min(2.4,$-te),Te=S(at,l(ve),.18,c(.13),l(te+ve/2),-1.055,c(De.walkZ+De.walkWidth/2),Math.round((te-ie)/2.4)%4===0?W:N);Te.name="Bordillo lateral de concreto"}for(const te of[-13.4,-3.5,6.1,15.7]){const ve=S(at,.48,.012,.43,l(te),g+.012,c(22.13),C);ve.name="Registro técnico vereda R21";for(let Te=0;Te<6;Te++)S(at,.018,.01,.37,l(te)+(Te-2.5)*.066,g+.022,c(22.13),k)}const U=E("Seto recortado junto al muro azul");U.userData.photoReference="CAFETERIA-R13";for(const[te,ve]of[[-2.2,3.1],[8.9,2.2],[19.2,3],[29,3]]){const Te=S(U,l(ve),.42,c(.55),l(te),-.78,c(33.05),v.foliage,!0);Te.name="Seto bajo jardín académico"}for(const te of[-2,10,22,33])se(te/h,33.2/u,-.96,!1,!1,5.4);for(const te of[4,16,28]){const ve=E("Palma cica",te,-.96,34.4);for(let Te=0;Te<10;Te++){const Ve=Te*Math.PI*2/10,rt=new Xe(new cs(.09,1.5,4),v.leaf);rt.position.set(Math.cos(Ve)*.5,.8,Math.sin(Ve)*.5),rt.rotation.set(Math.sin(Ve)*1,0,Math.cos(Ve)*1),ve.add(rt)}S(ve,.14,.8,.14,0,.4,0,v.trunk)}}o||z("Terraza trasera",32.3/h,0,3.9/h,59/u,0,"concrete"),S(a,l(87),.18,.16,0,-1.08,c(31.6),v.yellow);for(const b of[-28.2,-22.55])S(a,l(89),.16,.14,0,-1.08,c(b),v.yellow);const ce=E("Patio de circulación y corredores R20");ce.userData.photoReference="CAFETERIA-R13",ce.userData.visualRevision="CIRCULATION-R20";{let T=function($e,ye,oe,Ue,K,M,D,j,B=!1){const L=S(ce,l(ye),oe,c(Ue),l(K),M,c(D),j,B);return L.name=$e,L},P=function($e,ye,oe=.035,Ue=$){return y(ce,[l($e[0]),$e[1],c($e[2])],[l(ye[0]),ye[1],c(ye[2])],oe,Ue)},G=function($e,ye,oe,Ue){const K=new Lt;K.name=$e,K.position.set(l(ye),-1.15,c(oe)),K.userData.campusAction={kind:"info",title:$e,body:Ue,range:1.5,priority:-2},ce.add(K)},ve=function($e,ye,oe,Ue){const K=E($e,l(ye),0,c(24.8));K.userData.photoReference="CAFETERIA-R13",K.userData.circulationR20=!0;const M=l(oe),D=c(te),j=(U-X)/O;for(let B=0;B<O;B++){const L=(B+1)*j,re=S(K,M,L,D/O,0,X+L/2,D/2-(B+.5)*D/O,C);re.name="Peldaño R20 "+(B+1);const Q=S(K,M,.012,.025,0,X+L+.006,D/2-B*D/O-.021,$);Q.name="Nariz de peldaño"}f.push({stairs:!0,stepCount:O,x:l(ye),z:c(24.8),rot:0,w:M,run:D,low:X,high:U});for(const B of[-1,1]){const L=B*(M/2+.07),re=l(ye)+L,Q=Ue?.82:.12,Me=new Xe(as(Ue?.24:.14,D,X+Q,U+Q,-1.3,-1.3),Ue?we("#153a74",.94):C);Me.name="Protección lateral inclinada R20",Me.position.x=L,Me.castShadow=Me.receiveShadow=!0,K.add(Me),A(K,[L,X,D/2],[L,U,-D/2]),Ue&&(y(K,[L,X+Q,D/2],[L,U+Q,-D/2],.045,$),y(K,[L-B*.145,X+.65,D/2],[L-B*.145,U+.65,-D/2],.035,$)),d.push({x0:re-(Ue?.12:.075),x1:re+(Ue?.12:.075),z0:c(23),z1:c(26.6)})}return K},ft=function($e,ye,oe,Ue,K,M){const D=E($e,l(ye),Te,c(oe));D.userData.photoReference="CAFETERIA-R13",y(D,[0,0,0],[.22,Ue*.58,.1],.16,g),y(D,[.22,Ue*.58,.1],[.65,Ue*.88,.12],.105,g);const j=new Lt;j.position.set(.3,Ue*.7,0),j.userData.photoReference="CAFETERIA-R13",D.add(j),Ht.push(j);for(let L=0;L<7;L++){const re=L*2.399963,Q=Math.cos(re),Me=Math.sin(re);y(D,[.18,Ue*.43,0],[Q*K*.72,Ue*.84,Me*K*.58],.045,g)}const B=new wn(m,_,78);B.name="Follaje irregular R20";for(let L=0;L<78;L++){const re=L*2.399963,Q=K*Math.sqrt((L+.5)/78);he.position.set(Math.cos(re)*Q,Ue*.16+Math.sin(L*1.9)*.38,Math.sin(re)*Q*.77);const Me=.27+L%5*.065;he.scale.set(Me*1.6,Me*.72,Me*1.25),he.rotation.set(L*.22,re,0),he.updateMatrix(),B.setMatrixAt(L,he.matrix)}B.instanceMatrix.needsUpdate=!0,B.computeBoundingSphere(),B.castShadow=!0,j.add(B);{const L=new wn(m,nt,33);for(let re=0;re<33;re++){const Q=re*2.399963,Me=K*.9*Math.sqrt((re+.5)/33);he.position.set(Math.cos(Q)*Me,Ue*.16+.42+Math.sin(re)*.19,Math.sin(Q)*Me*.7),he.scale.set(.18,.13,.2),he.updateMatrix(),L.setMatrixAt(re,he.matrix)}L.instanceMatrix.needsUpdate=!0,L.computeBoundingSphere(),j.add(L)}return d.push({x0:l(ye)-.24,x1:l(ye)+.24,z0:c(oe)-.24,z1:c(oe)+.24}),D};const b=we("#12468e",.94),N=we("#16365d",.91),W=we("#cbc7ba",.96),C=we("#a29e94",.95);we("#87393e",.92);const k=we("#263238",.89),ie=we("#d1a249",.88),$=we("#b3b9b9",.37,.65),ae=we("#79674e",.97),g=we("#736047",.96),_=we("#3e6237",.96);for(const $e of[b,W,C])$e.userData.senatiSurface="concrete";$.userData.senatiSurface="metal",z("Corredor inferior R20 · pavimento",-39.3,32.65,19.4,12.1,-1.15,"road"),z("Descanso inferior derecho R20",-47.05,27.35,3.8,1.5,-1.15,"road");const O=8,X=-1.15,U=0,te=3.6;ve("Escalinata amarilla del inicio",Ie,5.8,!0),ve("Escalera central del patio R20",-40.9,3.6,!1),ve("Escalera junto a Administración R20",-46.3,2.5,!1);for(const[$e,ye]of[[-49,-47.72],[-44.88,-42.84],[-38.96,-37.44],[-31.34,-30.3]]){T("Borde macizo del patio superior",ye-$e,.18,.18,($e+ye)/2,.09,23,b,!0),P([$e,.94,23],[ye,.94,23],.035);for(const oe of[$e,ye])P([oe,.08,23],[oe,.94,23],.028)}const Te=-1.15,Ve=2.12,rt=32.1,Ot=37.75;T("Losa superior terraza R20",19.4,.24,5.9,-39.3,Ve-.12,34.95,C),T("Viga azul longitudinal continua",19.5,.48,.33,-39.3,Ve-.34,rt,b);for(const $e of[-48.85,-44.5,-40.2,-35.9,-31.65,-29.7])T("Columna azul corredor inferior",.24,Ve-Te-.3,.26,$e,(Ve+Te-.3)/2,rt,b,!0);for(const[$e,ye]of[[-43.25,-40.85],[-39.55,-37.35],[-36.05,-33.85],[-32.55,-29.65]]){const oe=($e+ye)/2,Ue=ye-$e;T("Muro modular de bloques claros",Ue,2.26,.24,oe,Te+1.13,35.7,v.white,!0),T("Franja inferior azul oscuro",Ue,.62,.07,oe,Te+.31,35.55,N);for(let M=Te+.72,D=0;M<Te+2.2;M+=.2,D++){T("Junta horizontal de bloques",Ue,.012,.012,oe,M,35.5,C);for(let j=$e+.18+D%2*.2;j<ye-.08;j+=.4)T("Junta vertical de ladrillo",.012,.19,.012,j,M+.095,35.5,C)}T("Ventana horizontal bajo cubierta",Ue,.36,.065,oe,1.43,35.52,k);const K=w(ce,`INFORMACIÓN
AVISOS`,l(Math.min(1.3,Ue-.2)),.6,l(oe),Te+1.48,c(35.48),"#813e43");K.name="Panel informativo corredor R20"}for(const $e of[-40.2,-36.7,-33.2])T("Dintel de acceso modular",1.24,.38,.24,$e,1.3,35.7,N),T("Marco lateral de acceso",.09,2.18,.12,$e-.57,Te+1.09,35.56,k),T("Marco lateral de acceso",.09,2.18,.12,$e+.57,Te+1.09,35.56,k),T("Hoja azul de puerta académica abierta",.075,2.08,.98,$e+.53,Te+1.04,36.23,N,!0);T("Límite posterior del pabellón",13.9,2.95,.24,-36.55,Te+1.475,Ot,W,!0);for(const $e of[-48.9,-44.6])for(const ye of[34.9,37.55])T("Columna del pasadizo abierto derecho",.15,2.92,.16,$e,Te+1.46,ye,k,!0);for(const $e of[-46.65,-42,-37.7,-33.4])T("Luminaria bajo corredor",.72,.045,.18,$e,1.84,33.25,v.white);for(const $e of[32.03,37.87]){for(let ye=-48.9;ye<=-29.65;ye+=1.6)P([ye,Ve,$e],[ye,Ve+1.03,$e],.027);for(const ye of[.26,.57,1.02])P([-48.9,Ve+ye,$e],[-29.65,Ve+ye,$e],.028)}for(const $e of[-48.9]){for(const ye of[32.03,34,36,37.87])P([$e,Ve,ye],[$e,Ve+1.03,ye],.027);for(const ye of[.26,.57,1.02])P([$e,Ve+ye,32.03],[$e,Ve+ye,37.87],.028)}T("Caseta técnica blanca de terraza",3.25,1.35,1.95,-39.5,Ve+.675,36.25,W),T("Cubierta de caseta técnica",3.45,.12,2.12,-39.5,Ve+1.41,36.25,k);for(const $e of[-40.2,-38.8])T("Conducto de ventilación",.24,.68,.24,$e,Ve+1.67,36.25,$);const vt=new dn(.065,.079,.73,12),st=[-47.85,-44.2,-42.85,-38.8,-37.6,-35.7,-33.9,-31.8,-30.2];for(const $e of st){const ye=new Xe(vt,ie);ye.name="Bolardo amarillo R20",ye.position.set(l($e),Te+.365,c(30.45)),ye.castShadow=!0,ce.add(ye),d.push({x0:l($e)-.08,x1:l($e)+.08,z0:c(30.45)-.08,z1:c(30.45)+.08})}const Ht=[],he=new cn,nt=we("#bd542d",.93);for(const[$e,ye,oe,Ue]of[[-37.8,30.95,1.05,.85]])T("Jardinera inferior de concreto",oe,.22,Ue,$e,Te+.11,ye,W,!0),T("Tierra jardinera inferior",oe-.14,.025,Ue-.14,$e,Te+.23,ye,ae);ft("Árbol florido de circulación R20",-37.8,30.95,4.1,2.2);for(const[$e,ye,oe,Ue]of[[-43.3,21.9,1.35,.8],[-44.7,22.4,.85,.85],[-42,20.7,1.1,.65]])T("Reparación de pavimento patio superior",oe,.012,Ue,$e,.017,ye,C);T("Marco de registro técnico R20",.74,.012,.56,-43.3,.024,21.9,k),T("Tapa de registro técnico R20",.66,.012,.48,-43.3,.032,21.9,W),G("Panel de circulación académica",-41,34.6,"Corredor inferior del campus. Las conexiones de la terraza superior se mantienen pendientes de referencia fotográfica."),G("Información de seguridad del desnivel",-45,31.35,"Utiliza las escaleras y pasamanos. Los bolardos separan las áreas de circulación.");const Qe=E("NPC corredor inferior R20",l(-39),Te,c(33.55));Qe.userData.photoReference="CAFETERIA-R13";const ht=we("#ba9073",.9);S(Qe,.38,.51,.23,0,1.09,0,b);const Ze=new Xe(new li(.16,12,8),ht);Ze.position.y=1.5,Qe.add(Ze);const bt=[];for(const $e of[-1,1]){const ye=new Lt;ye.position.set($e*.105,.85,0),ye.userData.photoReference="CAFETERIA-R13",Qe.add(ye),S(ye,.16,.72,.18,0,-.36,0,k),S(ye,.18,.1,.24,0,-.76,.04,k),bt.push(ye),S(Qe,.12,.43,.13,$e*.25,1.07,0,ht)}ce.userData.animate=$e=>{const ye=$e*.001;Qe.position.x=l(-39+2.2*Math.sin(ye*.36)),Qe.rotation.y=Math.cos(ye*.36)>0?Math.PI/2:-Math.PI/2,bt[0].rotation.x=.32*Math.sin(ye*6),bt[1].rotation.x=-bt[0].rotation.x;for(let oe=0;oe<Ht.length;oe++)Ht[oe].rotation.z=.015*Math.sin(ye*1.2+oe)}}for(let b=0;b<8;b++)S(a,l(.45),.012,c(4.8),l(Ie+b*.75-2.625),-1.135,c(29),v.white);for(const b of[-8,14])for(let N=0;N<8;N++){const W=S(at,l(2.6),.008,c(.43),l(b),-1.138,c(24.25+N*.83),v.white);W.name="Paso peatonal lateral R21"}const ue=-29,Le=-18.8,Se=24.35;ee("Rampa junto al acceso 2",(ue+Le)/2,Se,c(2.2),l(Le-ue),-1.15,0,Math.PI/2,-1.27),z("Descanso inferior de la rampa frontal",Le+.9,Se,1.8,2.2,-1.15),S(We,l(2.3),1.03,c(3.25),l(ue-1.15),-.635,c(23.825),v.concrete),z("Descanso superior de la rampa frontal",ue-1.15,23.825,2.3,3.25,0,"brick"),S(We,l(2.3),.69,.16,l(ue-1.15),.345,c(25.45),v.blue,!0);for(const b of[8,-8]){const N=E("Zona de seguridad circular",l(-39),.022,c(b)),W=new Xe(new lr(4.3,64),we("#83b3a2"));W.rotation.x=-Math.PI/2,N.add(W);const C=new Xe(new xr(4.25,4.36,64),v.yellow);C.rotation.x=-Math.PI/2,C.position.y=.005,N.add(C);const k=w(N,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");k.rotation.x=-Math.PI/2}for(const b of[12,-13]){const N=fe(-30.1,b,3.4,5.8,0);le(-30.5,b-1),le(-29.4,b+1),se(-30,b,0),_e(-32.9,b,Math.PI/2),w(N,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,l(-28.25),2,c(b),"#147faa",-Math.PI/2)}if(s){const{westX:b,blueX:N,recessStart:W,recessEnd:C,blueStart:k,doorX:ie,doorZ:$,halfWidth:ae}=s,g=l(-31.8),_=ie-g;z("Atrio de concreto de la entrada",(g+ie)/(2*h),(W+C)/(2*u),_/h,(C-W)/u,0,"concrete");const T=l(3.6);z("Losetas grises bajo el pórtico",(ie-T/2)/h,$/u,T/h,(2*ae+.36)/u,0,"tile");const P=E("Borde amarillo y rejilla frente al acceso");S(P,.065,.016,c(2.55),ie-l(2.5),.016,$,v.yellow);const G=b-l(1.6);S(P,.58,.018,2*ae+.17,G,.014,$,v.stone);for(let rt=0;rt<9;rt++)S(P,.021,.008,2*ae+.11,G-.25+rt*.062,.026,$,v.black);const O=.18,X=b-l(2.6),U=$-ae-.55,te=k-.05,ve=(rt,Ot,vt,st,Ht)=>z(rt,(Ot+vt)/(2*h),(st+Ht)/(2*u),(vt-Ot)/h,(Ht-st)/u,O,"concrete");ve("Vereda elevada izquierda",X,b,-c(19),U),ve("Vereda elevada derecha",X,b,te,c(19)),ve("Vereda elevada bajo el pórtico",b,N,te,C);for(const[rt,Ot]of[[-c(19),U],[te,c(19)]])S(a,.18,O+.012,Ot-rt,X+.07,(O+.012)/2,(rt+Ot)/2,v.yellow);for(const rt of[U,te])S(a,b-X,.02,.12,(b+X)/2,O+.008,rt,v.yellow);const Te=(N-l(.75))/h,Ve=(k+(C-k)*.57)/u;fe(Te,Ve,1.1,2.3,O),se(Te,Ve,O,!0,!1,2.68),le(Te-.2,Ve+.72,O);for(const rt of[.34,.82])_e((b-l(.75))/h,(k+(C-k)*rt)/u,Math.PI/2,O)}{let U=function(xe,Ae,lt,Mt,Ct,Pt,Ut,Gt,xn=!1){const Mn=S(b,l(Ae),lt,c(Mt),l(Ct),Pt,c(Ut),Gt,xn);return Mn.name=xe,Mn},te=function(xe,Ae,lt,Mt,Ct,Pt){const Ut=Mt-lt,Gt=Pt-Ct,xn=(lt+Mt)/2,Mn=(Ct+Pt)/2;U(xe,.028,Gt,Ut,Ae,Mn,xn,P,!0);for(const Tn of[lt,Mt])U("Montante de mampara",.075,Gt+.06,.065,Ae+.018,Mn,Tn,ie);for(const Tn of[Ct,Pt])U("Marco horizontal",.075,.065,Ut,Ae+.018,Tn,xn,ie);U("Travesaño negro superior",.06,.048,Ut,Ae+.026,Pt-.56,xn,ie);for(const Tn of[1.1,1.29])U("Franja ámbar del vidrio",.014,.064,Ut-.1,Ae+.029,Tn,xn,ae)},tt=function(xe,Ae,lt,Mt,Ct){const Pt=new Lt;return Pt.name=xe,Pt.position.set(l(Ae),lt,c(Mt)),Pt.userData.campusAction=Ct,b.add(Pt),Pt},me=function(xe,Ae,lt,Mt){const Ct=new wn(Ae,lt,Mt.length);Ct.name=xe;for(let Pt=0;Pt<Mt.length;Pt++){const[Ut,Gt,xn,Mn,Tn,xt]=Mt[Pt];wt.position.set(l(Ut),Gt,c(xn)),wt.scale.set(l(Mn),Tn,c(xt)),wt.rotation.set(0,0,0),wt.updateMatrix(),Ct.setMatrixAt(Pt,wt.matrix)}return Ct.instanceMatrix.needsUpdate=!0,Ct.computeBoundingSphere(),Ct.castShadow=Ct.receiveShadow=!0,b.add(Ct),Ct},Qt=function(xe,Ae,lt,Mt,Ct,Pt){const Ut=new Xe(Ae,lt);return Ut.name=xe,Ut.position.set(l(Mt),Ct,c(Pt)),Ut.castShadow=Ut.receiveShadow=!0,b.add(Ut),Ut},an=function(xe,Ae,lt=!1){U("Mesa rectangular de cafetería",.72,.065,1.12,xe,.76,Ae,lt?T:C);for(const Pt of[-.27,.27])for(const Ut of[-.46,.46])U("Pata metálica de mesa",.045,.72,.045,xe+Pt,.36,Ae+Ut,ie);const Mt=l(-52+xe),Ct=c(3+Ae);d.push({x0:Mt-.46,x1:Mt+.46,z0:Ct-.46,z1:Ct+.46});for(const Pt of[-1,1]){U("Asiento de silla",.38,.09,.38,xe+.74*Pt,.45,Ae,T),tt("Asiento cafetería",xe+.74*Pt,0,Ae,{kind:"bench",title:"Sentarse · silla de cafetería",seatTop:.495,yaw:Pt>0?Math.PI/2:-Math.PI/2,range:1.2,priority:-1}),U("Respaldo de silla",.065,.37,.39,xe+.93*Pt,.68,Ae,T);for(const Ut of[-.14,.14])for(const Gt of[-.14,.14])U("Pata de silla",.032,.43,.032,xe+.74*Pt+Ut,.22,Ae+Gt,ie)}},qn=function(xe,Ae,lt,Mt,Ct){U(xe,Mt,.36,Ct,Ae,.23,lt,_,!0),U("Base rojiza de banca",Mt+.025,.08,Ct+.025,Ae,.04,lt,g),U("Coronación rojiza de banca",Mt+.09,.075,Ct+.09,Ae,.4125,lt,g)};const b=E("Cafetería y caseta técnica",l(-52),0,c(3));b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="CAFE-R18",b.userData.interiorRevision="CAFE-INTERIOR-R24";const N=we("#123b79",.96),W=we("#103366",.92),C=we("#898276",.96),k=we("#b7b7ac",.87),ie=we("#242b30",.43,.52),$=we("#bfc4c5",.3,.72),ae=we("#ce8d36",.57),g=we("#843f36",.8),_=we("#a39c90",.96),T=we("#bda078",.82);T.name="Madera cafetería",T.userData.senatiSurface="wood";const P=new Zn({color:"#a9c1bf",metalness:0,roughness:.21,transparent:!0,opacity:.24,depthWrite:!1,side:on,envMapIntensity:.8,clearcoat:.25});P.userData.senatiAuthored=!0;const G=we("#eeebe0",.9),O=we("#535753",.88),X=new fn({color:"#f0e5c7",emissive:"#fff0c8",emissiveIntensity:.65,roughness:.7});C.userData.senatiSurface="concrete",N.userData.senatiSurface="concrete",ie.userData.senatiSurface="metal",_.userData.senatiSurface="concrete",z("Cafetería · piso y paso lateral",-52,3,7.6,12.2,0,"road"),z("Cafetería · terraza de concreto",-50.5,-5.65,10.1,6.5,0,"tile"),z("Salida posterior pasadizo R17",-55.05,7.55,1.75,2.3,0,"road"),z("Conexión posterior al patio R17",-54.8,9.18,1.95,1.05,0,"road"),U("Muro superior rugoso del edificio lateral",5.9,2.75,.34,-.55,6.5,5.68,C),U("Canto superior del edificio lateral",5.9,.25,.62,-.55,7.94,5.62,C);for(const xe of[-2.95,-.85,1.25,2.35])U("Pilar estructural izquierdo",.24,2.65,.48,xe,6.47,5.42,C),U("Viga estructural izquierda",1.72,.2,.36,xe+.62,5.44,5.4,C);for(const xe of[-1.9,.2,1.85])U("Vano oscuro retranqueado nivel superior",1.32,1.54,.055,xe,6.55,5.48,O);U("Techo bajo continuo del pasadizo",5.75,.16,2.25,-.38,2.8,4.39,k);for(const xe of[-2.25,-.65,.95])U("Luz del pasadizo",.28,.035,.46,xe,2.7,4.36,X);const ve=we("#a7282b",.78,.15);for(const xe of[1.75,2.15]){y(b,[l(xe),.1,c(5.31)],[l(xe),2.68,c(5.31)],.055,ve);for(const Ae of[.55,1.75,2.45])U("Abrazadera contra incendios",.15,.085,.12,xe,Ae,5.31,ve)}U("Gabinete rojo pasadizo",.48,.83,.19,1.25,1.15,5.3,ve),U("Visor gabinete pasadizo",.31,.55,.025,1.25,1.15,5.19,P);const Te=w(b,`INFORMACIÓN
SEGURIDAD`,l(1),.68,l(.05),1.85,c(5.36),"#245184",Math.PI);Te.name="Panel de avisos del pasadizo",U("Muro posterior de cafetería",.18,3.15,8.1,-2.4,1.575,-.95,O,!0),U("Muro lateral derecho azul",4.75,3.15,.18,0,1.575,-5.03,N,!0),U("Muro lateral del salón hacia pasillo",4.75,3.15,.18,0,1.575,3.12,W,!0),U("Muro alto del corredor izquierdo",5,5.15,.3,-.05,2.575,5.65,C,!0),U("Zócalo azul del corredor",5.05,1.05,.34,-.05,.525,5.46,N);for(const xe of[-1.65,-.1,1.45]){U("Ventana lateral del corredor",1.25,1.34,.06,xe,1.83,5.44,P);for(const Ae of[xe-.625,xe+.625])U("Marco lateral del corredor",.065,1.44,.085,Ae,1.83,5.39,ie);for(const Ae of[1.16,2.5])U("Marco horizontal lateral",1.28,.065,.085,xe,Ae,5.39,ie)}for(const[xe,[Ae,lt]]of[[-4.88,-3.72],[-3.67,-2.46],[-1.8,-.36],[-.31,1.13]].entries())te("Mampara cafetería "+(xe+1),2.42,Ae,lt,.09,2.77);U("Jamba azul central",.34,2.91,.66,2.44,1.455,-2.13,N,!0),U("Inserto beige vertical de columna",.035,1.58,.29,2.635,1.25,-2.13,C),U("Jamba azul derecha",.27,2.91,.32,2.44,1.455,-5.02,N,!0),U("Jamba azul izquierda del acceso",.28,2.91,.24,2.44,1.455,3.11,N,!0);const Ve=[];for(const xe of[-1,1]){const Ae=new Lt;Ae.name="Puerta corredera de acceso "+xe,Ae.userData.photoReference="CAFETERIA-R13",b.add(Ae);const lt=2.04+xe*.43;S(Ae,l(.045),2.5,c(.83),0,1.28,0,P);for(const Mt of[-.415,.415])S(Ae,l(.085),2.59,c(.048),0,1.29,c(Mt),ie);for(const Mt of[.035,2.54])S(Ae,l(.085),.065,c(.86),0,Mt,0,ie);for(const Mt of[1.1,1.29])S(Ae,l(.052),.058,c(.77),0,Mt,0,ae);S(Ae,l(.12),.38,.045,l(.04),1.22,c(-xe*.31),$),Ae.position.set(l(2.32),0,c(lt+xe*.83)),Ve.push({g:Ae,z:lt,side:xe})}const rt={x0:l(-49.73),x1:l(-49.63),z0:c(4.18),z1:c(5.96)};let Ot=1,vt=null,st=!1;b.userData.updateDoors=(xe,Ae)=>{var Ct;const lt=!Ae||(Ae.floor===void 0||Ae.floor===0)&&Math.hypot((Ae.x-l(-49.68))/h,(Ae.z-c(5.04))/u)<2.05||!!((Ct=Ae==null?void 0:Ae.peers)!=null&&Ct.some(Pt=>Pt.floor===0&&Math.hypot((Pt.x-l(-49.68))/h,(Pt.z-c(5.04))/u)<2.05)),Mt=vt===null?.03:Math.max(0,Math.min(.08,(xe-vt)/1e3));vt=xe,Ot=dr.clamp(Ot+(lt?1:-1)*Mt*2.7,0,1);for(const{g:Pt,z:Ut,side:Gt}of Ve)Pt.position.z=c(Ut+Gt*.83*Ot);if(lt&&st){const Pt=d.indexOf(rt);Pt>=0&&d.splice(Pt,1),st=!1}else!lt&&Ot<.03&&!st&&(d.push(rt),st=!0)},U("Carril superior puertas",.14,.075,3.24,2.31,2.67,2.04,ie),U("Dintel de acceso",.16,.12,1.68,2.46,2.8,2.06,ie),U("Umbral sin desnivel",.48,.024,1.55,2.43,.012,2.01,$),U("Marquesina azul frontal",.68,.78,10.55,2.69,3.1,.19,N),U("Techo y volado de cafetería",5.83,.2,10.66,.04,3.43,.19,W),U("Sofito claro del volado",.94,.12,10.46,2.5,2.71,.19,k),U("Remate superior azul",.73,.075,10.59,2.69,3.53,.19,W);for(const xe of[-4.77,4.72])U("Luminaria exterior de marquesina",.19,.29,.38,3.09,3.23,xe,C),U("Difusor luminaria exterior",.05,.2,.29,3.2,3.22,xe,X);for(const xe of[-4.15,-2.1,.15,2.12,4.35])U("Luminaria bajo marquesina",.32,.035,.48,2.53,2.63,xe,X);const Ht=document.createElement("canvas");Ht.width=2048,Ht.height=192;const he=Ht.getContext("2d");he.clearRect(0,0,2048,192),he.textAlign="center",he.textBaseline="middle",he.font="700 126px Arial",he.lineJoin="round",he.lineWidth=8,he.strokeStyle="#102346",he.fillStyle="#e6e2d5",he.strokeText("CAFETERÍA",760,100,900),he.fillText("CAFETERÍA",760,96,900);const nt=1300,ft=96,Qe=69;he.beginPath();for(let xe=0;xe<6;xe++){const Ae=xe*Math.PI/3,lt=nt+Qe*Math.cos(Ae),Mt=ft+Qe*Math.sin(Ae);xe?he.lineTo(lt,Mt):he.moveTo(lt,Mt)}he.closePath(),he.fill(),he.strokeStyle="#17396d",he.lineWidth=14,he.lineCap="square",he.beginPath(),he.moveTo(nt+Qe*.45,ft-Qe*.34),he.lineTo(nt-Qe*.3,ft-Qe*.34),he.lineTo(nt-Qe*.42,ft-Qe*.05),he.lineTo(nt+Qe*.42,ft+Qe*.05),he.lineTo(nt+Qe*.3,ft+Qe*.34),he.lineTo(nt-Qe*.45,ft+Qe*.34),he.stroke(),he.font="700 108px Arial",he.fillStyle="#e6e2d5",he.strokeStyle="#102346",he.lineWidth=7,he.strokeText("SENATI",1660,100,620),he.fillText("SENATI",1660,96,620);const ht=new Un(Ht);ht.colorSpace=un;const Ze=new Xe(new An(c(10.2),.64),new fn({map:ht,transparent:!0,depthWrite:!1,alphaTest:.08,roughness:.56,metalness:.35}));Ze.name="Letrero CAFETERÍA · isotipo · SENATI",Ze.position.set(l(3.043),3.1,c(.19)),Ze.rotation.y=Math.PI/2,b.add(Ze);const bt=document.createElement("canvas");bt.width=512,bt.height=48;const $e=bt.getContext("2d");$e.drawImage(Ht,0,0,512,48);const ye=(ne=$e.getImageData(0,0,512,48))==null?void 0:ne.data;if(ye){let Pt=function(Ut,Gt,xn,Mn){const Tn=[Ut,Gt,0],xt=[xn,Mn,0],Bt=[xn,Mn,-Mt],Vt=[Ut,Gt,-Mt];xe.push(...Tn,...xt,...Bt,...Tn,...Bt,...Vt)};const xe=[],Ae=c(10.2)/512,lt=.64/48,Mt=l(.055),Ct=(Ut,Gt)=>Ut>=0&&Ut<512&&Gt>=0&&Gt<48&&ye[(Gt*512+Ut)*4+3]>110;for(let Ut=0;Ut<48;Ut++)for(let Gt=0;Gt<512;Gt++)if(Ct(Gt,Ut)){const xn=Gt*Ae-c(10.2)/2,Mn=xn+Ae,Tn=.32-Ut*lt,xt=Tn-lt;Ct(Gt-1,Ut)||Pt(xn,xt,xn,Tn),Ct(Gt+1,Ut)||Pt(Mn,Tn,Mn,xt),Ct(Gt,Ut-1)||Pt(xn,Tn,Mn,Tn),Ct(Gt,Ut+1)||Pt(Mn,xt,xn,xt)}if(xe.length){const Ut=new Kt;Ut.setAttribute("position",new Ft(xe,3)),Ut.computeVertexNormals();const Gt=new Xe(Ut,new fn({color:"#c7c5bb",roughness:.65,side:on}));Gt.name="Relieve tridimensional de letras cafetería",Gt.position.copy(Ze.position),Gt.position.x+=Mt,Gt.rotation.y=Math.PI/2,Gt.castShadow=!0,b.add(Gt),Ze.position.x+=Mt+.002}}for(const xe of[-3.15,-.05]){const Ae=U("Cubierta inclinada posterior",4.25,.12,3.2,-.62,4.02,xe,W);Ae.rotation.x=.27;const lt=new Ai;lt.moveTo(-c(1.55),0),lt.lineTo(c(1.55),0),lt.lineTo(c(1.55),.84),lt.closePath();const Mt=new Xe(new Ji(lt,{depth:l(.1),bevelEnabled:!1}),C);Mt.rotation.y=Math.PI/2,Mt.position.set(l(1.48),3.48,c(xe)),b.add(Mt),Mt.name="Tímpano metálico de cubierta";for(let Pt=0;Pt<15;Pt++){const Ut=-1.45+Pt*.2,Gt=(1.55-Ut)*.27;U("Nervadura de tímpano",.035,Gt,.038,1.59,3.48+Gt/2,xe+Ut,ie)}const Ct=U("Remate azul de cubierta",.14,.13,3.25,1.57,4.02,xe,N);Ct.rotation.x=.27}const oe={barX:-.56,barZ:-2,barLength:3.52,stoolX:.14,stoolZ:[-3.33,-2.67,-2.01,-1.35,-.69],caseX:1.82,caseZ:-3.6};b.userData.interiorDimensions=oe;const Ue=we("#625b56",.94),K=we("#d0cfca",.86),M=we("#202020",.25,.1),D=we("#a5a5a0",.73),j=we("#c5a476",.67),B=we("#aeb6b7",.36,.63),L=we("#303331",.71,.28),re=we("#a53235",.72),Q=new fn({color:"#f3f4ef",emissive:"#ffffff",emissiveIntensity:1.4,roughness:.55}),Me=new Zn({color:"#a8bdc3",roughness:.15,transparent:!0,opacity:.25,depthWrite:!1,side:on,clearcoat:.45});M.userData.senatiAuthored=!0,Me.userData.senatiAuthored=!0,B.userData.senatiSurface="metal",j.userData.senatiSurface="wood",U("Revestimiento interior posterior",.035,2.9,8,-2.292,1.45,-.95,Ue);for(const xe of[-4.925,3.015])U("Revestimiento interior lateral",4.58,2.9,.035,.03,1.45,xe,Ue);U("Cielo raso blanco cafetería",4.63,.09,8,.01,2.98,-.95,K);const Oe=document.createElement("canvas");Oe.width=Oe.height=256;const He=Oe.getContext("2d");He.fillStyle="#bebdb5",He.fillRect(0,0,256,256),He.strokeStyle="#8d8c85",He.lineWidth=2,He.strokeRect(1,1,254,254);for(let xe=0;xe<90;xe++)He.fillStyle=xe%2?"rgba(255,255,255,.045)":"rgba(50,45,40,.025)",He.fillRect(xe*37%256,xe*71%256,4,3);const ot=new Un(Oe);ot.colorSpace=un,ot.wrapS=ot.wrapT=Wn,ot.repeat.set(l(4.6)/.6,c(7.96)/.6);const je=new Zn({map:ot,roughness:.3,metalness:.03,clearcoat:.45,clearcoatRoughness:.35,bumpMap:ot,bumpScale:.003});je.userData.senatiAuthored=!0;const it=new Xe(new An(l(4.6),c(7.96)),je);it.name="Cerámica pulida interior R24",it.rotation.x=-Math.PI/2,it.position.set(l(.01),.025,c(-.95)),it.receiveShadow=!0,b.add(it),U("Mostrador de atención",.62,1.04,oe.barLength,oe.barX,.52,oe.barZ,D,!0),U("Encimera negra principal",.74,.1,oe.barLength+.1,oe.barX,1.09,oe.barZ,M),U("Retorno angular de barra",.56,1.04,.6,-1.15,.52,-3.46,D,!0),U("Encimera negra retorno",.56,.1,.72,-1.15,1.09,-3.46,M),U("Zócalo negro barra",.64,.09,oe.barLength,oe.barX,.045,oe.barZ,L),U("Columna estructural interior R24",.36,2.94,.4,-1.35,1.47,-.43,Ue,!0),U("Revestimiento claro columna",.385,1.1,.425,-1.35,.55,-.43,D);const pt=new Xe(new dn(.075,.075,.39,14),re);pt.name="Extintor interior",pt.position.set(l(-1.1),.78,c(-.43)),b.add(pt),U("Cabezal extintor",.1,.065,.11,-1.1,1,-.43,L),w(b,"EXTINTOR",c(.3),.2,l(-1.15),1.45,c(-.43),"#a53235",Math.PI/2).name="Señal extintor interior",w(b,"SALIDA",c(.58),.22,l(2.29),2.73,c(2.04),"#376b4a",-Math.PI/2).name="Señal SALIDA interior R24";for(const xe of[-1.4,.9])for(const Ae of[-3.85,-1.65,.65,2.25]){U("Luminaria rectangular de techo",.55,.08,.36,xe,2.89,Ae,B);for(const lt of[-.1,.1])U("Difusor blanco de techo",.44,.035,.12,xe,2.832,Ae+lt,Q)}for(const xe of[-2.7,.9]){const Ae=new oo("#fff5df",4.5,4.6,2);Ae.position.set(l(.1),2.72,c(xe)),Ae.name="Luz interior cafetería R24",b.add(Ae)}tt("Avisos del pasadizo",.25,0,4.85,{kind:"info",title:"Información del pasadizo",body:"Avisos de cafetería y seguridad. Consulta los canales oficiales.",range:1.05,priority:-2}),tt("Atención cafetería",.74,0,-.19,{kind:"vending",machine:"cafe",title:"Menú de cafetería",range:1.25,priority:-3});const zt=[],Tt=[],mt=[],wt=new cn;for(const xe of oe.stoolZ){const Ae=oe.stoolX;for(const lt of[-.16,.16])for(const Mt of[-.17,.17])Tt.push([Ae+lt,.375,xe+Mt,.028,.75,.028]);for(const lt of[-.17,.17])Tt.push([Ae,.29,xe+lt,.34,.028,.028]);for(const lt of[-.16,.16])Tt.push([Ae+lt,.29,xe,.028,.028,.36]);for(const lt of[-.17,.17])Tt.push([Ae+.19,.91,xe+lt,.032,.4,.032]);zt.push([Ae,.78,xe,.42,.075,.43]);for(const lt of[-.165,.165])mt.push([Ae+.205,1.065,xe+lt,.042,.27,.085]);for(const lt of[.947,1.023,1.099,1.175])mt.push([Ae+.205,lt,xe,.042,.044,.27]);tt("Taburete alto R24 "+xe,Ae,0,xe,{kind:"bench",title:"Sentarse · taburete de cafetería",seatTop:.8175,yaw:Math.PI/2,range:.92,priority:0}),d.push({x0:l(-52+Ae-.205),x1:l(-52+Ae+.205),z0:c(3+xe-.205),z1:c(3+xe+.205)})}me("Taburetes R24 · tubos y reposapiés",x,L,Tt),me("Taburetes R24 · asientos",new dn(.5,.5,1,20),j,zt),me("Taburetes R24 · respaldos ranurados",x,j,mt);const et=[[],[],[],[]],_t=[we("#a74a35",.73),we("#c2ba87",.75),we("#75945d",.74),we("#a8c4d1",.58)];for(const[xe,Ae]of[-4.36,-3.03,-1.72].entries()){U("Refrigerador vertical R24 "+xe,.48,1.99,1.13,-2.015,.995,Ae,L,!0),U("Interior refrigerador",.1,1.65,1,-1.76,1.04,Ae,B),d.push({x0:l(-54.255),x1:l(-53.44),z0:c(3+Ae-.565),z1:c(3+Ae+.565)}),U("Puerta acristalada refrigerador",.025,1.64,1.02,-1.47,1.04,Ae,Me);for(const lt of[-.51,.51])U("Marco vertical refrigerador",.065,1.74,.045,-1.45,1.04,Ae+lt,L);U("Franja superior refrigerador",.08,.24,1.11,-1.47,1.88,Ae,xe===0?re:L);for(let lt=0;lt<4;lt++){const Mt=.36+lt*.38;U("Estante refrigerador",.32,.035,.98,-1.63,Mt,Ae,B);for(let Ct=0;Ct<6;Ct++)et[(lt+Ct+xe)%4].push([-1.6,Mt+.13,Ae-.4+Ct*.16,.095,.22,.095])}for(let lt=0;lt<4;lt++)U("Rejilla inferior refrigerador",.032,.018,.84,-1.47,.07+lt*.035,Ae,B);U("Tira LED refrigerador",.035,.025,.87,-1.55,1.77,Ae,Q)}const gt=oe.caseX,ct=oe.caseZ;U("Vitrina refrigerada principal · base",.77,.44,1.88,gt,.22,ct,B,!0),U("Zócalo vitrina principal",.72,.1,1.82,gt,.055,ct,L),U("Fondo vitrina principal",.055,.74,1.84,gt+.34,.81,ct,B);const Nt=[[-.37,.46],[-.37,.86],[-.34,1],[-.27,1.12],[-.13,1.21],[.04,1.25],[.35,1.25]],It=[],Jt=[];for(let xe=0;xe<Nt.length;xe++){const[Ae,lt]=Nt[xe];if(It.push(l(gt+Ae),lt,c(ct-.91),l(gt+Ae),lt,c(ct+.91)),xe){const Mt=xe*2;Jt.push(Mt-2,Mt-1,Mt,Mt-1,Mt+1,Mt)}}const Xt=new Kt;Xt.setAttribute("position",new Ft(It,3)),Xt.setIndex(Jt),Xt.computeVertexNormals();const $t=new Xe(Xt,Me);$t.name="Cristal curvo real vitrina R24",b.add($t);for(const xe of[ct-.91,ct+.91]){const Ae=new Ai;for(const[Mt,[Ct,Pt]]of Nt.entries())Mt?Ae.lineTo(l(Ct),Pt-.46):Ae.moveTo(l(Ct),Pt-.46);Ae.lineTo(l(.35),0),Ae.closePath();const lt=new Xe(new so(Ae),Me);lt.position.set(l(gt),.46,c(xe)),lt.name="Lateral transparente vitrina",b.add(lt);for(let Mt=1;Mt<Nt.length;Mt++){const[Ct,Pt]=[Nt[Mt-1],Nt[Mt]];y(b,[l(gt+Ct[0]),Ct[1],c(xe)],[l(gt+Pt[0]),Pt[1],c(xe)],.018,L)}}for(const xe of[.55,.86]){U("Estante vitrina curva",.61,.035,1.72,gt,xe,ct,B);for(let Ae=0;Ae<7;Ae++)et[Ae%4].push([gt,xe+.08,ct-.69+Ae*.23,.18,.12,.13])}for(let xe=0;xe<5;xe++)U("Ventilación vitrina refrigerada",.025,.018,1.56,gt-.39,.08+xe*.043,ct,L);U("Iluminación interna vitrina",.045,.035,1.6,gt+.15,1.19,ct,Q),tt("Consultar vitrina refrigerada R24",1.03,0,-2.75,{kind:"vending",machine:"cafe",title:"Vitrina · menú virtual",range:.8,priority:-2}),U("Vitrina secundaria base",.44,.085,.7,oe.barX,1.18,-2.8,B);for(const xe of[-3.14,-2.46])U("Lateral vitrina secundaria",.44,.36,.025,oe.barX,1.4,xe,Me);U("Frente vitrina secundaria",.025,.36,.68,oe.barX+.22,1.4,-2.8,Me),U("Tapa vitrina secundaria",.44,.025,.7,oe.barX,1.59,-2.8,Me);for(let xe=0;xe<4;xe++)et[xe].push([oe.barX,1.26,-3.05+xe*.15,.22,.1,.12]);for(let xe=0;xe<4;xe++)me("Productos instanciados R24 "+xe,new dn(.5,.5,1,10),_t[xe],et[xe]);for(const xe of[-1.9,-1.45]){const Ae=new Xe(new dn(.055,.045,.095,14),K);Ae.name="Taza sobre barra",Ae.position.set(l(oe.barX),1.188,c(xe)),b.add(Ae),U("Plato sobre barra",.16,.018,.16,oe.barX,1.15,xe,K)}U("Caja de atención",.3,.13,.31,oe.barX,1.205,-.72,L),U("Pantalla caja",.06,.24,.25,oe.barX-.1,1.36,-.72,B);for(const xe of[-3.5,-2.1,-.85])w(b,"MENÚ VIRTUAL",c(.78),.28,l(-2.27),2.48,c(xe),"#393937",Math.PI/2).name="Menú sobre refrigeradores R24";for(const[xe,Ae,lt]of[[1.55,"drink","#245b9f"],[.78,"snack","#56626a"]]){U("Expendedora "+Ae,.56,1.75,.66,-1.95,.875,xe,we(lt,.82),!0),U("Vidrio expendedora "+Ae,.035,.94,.52,-1.64,1.15,xe,P);for(let Mt=0;Mt<3;Mt++)for(let Ct=0;Ct<3;Ct++)U("Producto en vitrina",.075,.15,.1,-1.68,.82+Mt*.28,xe-.17+Ct*.17,[ae,G,N][(Mt+Ct)%3]);U("Bandeja de entrega",.045,.2,.43,-1.63,.31,xe,ie),tt("Comprar en expendedora "+Ae,-1.3,0,xe,{kind:"vending",machine:Ae,title:Ae==="drink"?"Expendedora de bebidas":"Expendedora de snacks",range:1.1,priority:-2})}new dn(.51,.51,.1,16),new dn(.045,.045,.75,10);const vn=we("#804e43",.94);vn.userData.senatiSurface="concrete",U("Pavimento rojizo de descanso",1.3,.035,3.3,4.05,.018,-6.45,vn),U("Pavimento rojizo de descanso · segundo tramo",2.1,.035,3.4,4.45,.018,-9.52,vn),qn("Murete frontal de terraza · piedra",4.95,-6.45,.55,3.3),qn("Giro angular de banca",5.35,-8.1,1.35,.55),qn("Banca continua derecha",5.75,-9.52,.55,2.84),qn("Retorno lateral del murete",3.48,-10.95,4.54,.55);for(const xe of[-5.25,-6.3,-7.35])tt("Banca arquitectónica R17",4.95,0,xe,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});for(const xe of[-8.85,-9.85])tt("Banca arquitectónica R17",5.75,0,xe,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});tt("Banca arquitectónica R17",3.15,0,-10.95,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:Math.PI,range:1.2}),U("Base azul bajo baranda del ventanal",.37,.26,3.5,3.48,.13,-2.25,N,!0);for(const xe of[-.58,-1.7,-2.8,-3.9])U("Poste acero inoxidable",.045,.69,.045,3.48,.605,xe,$);U("Pasamanos de acero inoxidable",.07,.06,3.5,3.48,.97,-2.25,$);for(const xe of[.18,2.68])for(const Ae of[-6.6,-9.2])an(xe,Ae,!0);for(const[xe,Ae,lt]of[[1.43,-7.9,3.2],[-.55,-8,2.2]]){U("Mástil de sombrilla",.055,2.35,.055,xe,1.175,Ae,ie);const Mt=[-lt/2,0,-lt/2,lt/2,0,-lt/2,lt/2,0,lt/2,-lt/2,0,lt/2,0,.4,0],Ct=new Kt;Ct.setAttribute("position",new Ft(Mt,3)),Ct.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]),Ct.computeVertexNormals();const Pt=new Xe(Ct,new fn({color:"#e7e2d1",roughness:.96,side:on}));Pt.name="Sombrilla cuadrangular crema",Pt.position.set(l(xe),2.35,c(Ae)),Pt.castShadow=!0,b.add(Pt);for(const Ut of[-1,1])for(const Gt of[-1,1])y(b,[l(xe),2.48,c(Ae)],[l(xe+Ut*lt/2),2.35,c(Ae+Gt*lt/2)],.018,ie);Qt("Remate superior de sombrilla",new li(.05,8,6),G,xe,2.8,Ae)}U("Jardinera rectangular integrada",.8,.025,1.1,6.1,.016,-5.05,we("#77664d",.96));const fi=new wn(m,v.leaf,22),di=new cn;for(let xe=0;xe<22;xe++)di.position.set(l(6.1+(xe%4-1.5)*.16),.11+xe%3*.04,c(-5.5+Math.floor(xe/4)*.18)),di.scale.set(.12,.13,.12),di.updateMatrix(),fi.setMatrixAt(xe,di.matrix);fi.instanceMatrix.needsUpdate=!0,b.add(fi);for(const[xe,Ae,lt]of[[3.1,4.15,.66],[5.1,3.8,.62]])U("Marco de registro técnico",lt,.016,.58,xe,.009,Ae,ie),U("Tapa de registro técnico",lt-.06,.018,.52,xe,.017,Ae,C);U("Jardinera pequeña de la terraza",.65,.32,.93,3.62,.16,-5.25,g,!0);for(let xe=0;xe<6;xe++){const Ae=new Xe(m,v.leaf);Ae.name="Vegetación de jardinera cafetería",Ae.position.set(l(3.62+(xe%2-.5)*.24),.45+xe%3*.035,c(-5.58+xe*.13)),Ae.scale.set(.16,.22,.13),b.add(Ae)}for(const xe of[-4.82,-4.29])U("Papelera azul frente a cafetería",.37,.66,.38,3.03,.33,xe,N,!0)}{let g=function(vt,st,Ht,he,nt,ft,Qe,ht,Ze=!1){const bt=S(b,l(st),Ht,c(he),l(nt),ft,c(Qe),ht,Ze);return bt.name=vt,bt},Ve=function(vt,st,Ht,he,nt,ft,Qe,ht="center"){const Ze=document.createElement("canvas");Ze.width=2048,Ze.height=Math.round(2048*he/Ht);const bt=Ze.getContext("2d");bt.clearRect(0,0,Ze.width,Ze.height),bt.font="900 "+Math.round(Ze.height*Qe)+"px Arial",bt.textAlign=ht,bt.textBaseline="middle";const $e=ht==="left"?42:Ze.width/2,ye=Ze.height/st.length;for(const[K,M]of st.entries()){const D=ye*(K+.5);bt.fillStyle="#142741",bt.fillText(M,$e+13,D+17,Ze.width-85),bt.fillStyle="#a7a393",bt.fillText(M,$e+6,D+8,Ze.width-85),bt.fillStyle="#eee8d6",bt.fillText(M,$e,D,Ze.width-85)}const oe=new Un(Ze);oe.colorSpace=un;const Ue=new Xe(new An(c(Ht),he),new Nn({map:oe,transparent:!0,alphaTest:.08,depthWrite:!1}));Ue.name=vt,Ue.rotation.y=Math.PI/2,Ue.position.set(l(.43),ft,c(nt)),b.add(Ue)};const b=E("Escuela de Administración Industrial",l(-47.2),0,c(15.8));b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="ADMIN-R14";const N=we("#00469b",.88),W=we("#103478",.84);we("#8d8273",.94);const C=we("#9fa7a9",.38,.65),k=we("#e7e2cf",.54,.12),ie=we("#b31d29",.52,.15),$=we("#20242a",.67),ae=we("#557d9b",.61,.15);z("Administración · vereda local",-50,15.8,8.8,12.2,0,"road");const _=[[-5.5,0],[5.5,0],[4.28,5.4],[4.15,6.18],[-4.62,6.18],[-4.72,5.78],[-5.36,5.42]],T=new Ai;_.forEach(([vt,st],Ht)=>Ht?T.lineTo(c(vt),st):T.moveTo(c(vt),st)),T.closePath();const P=new Ji(T,{depth:l(.42),bevelEnabled:!1}),G=new Xe(P,N);G.name="Muro azul principal trapezoidal",G.rotation.y=Math.PI/2,G.castShadow=G.receiveShadow=!0,b.add(G),d.push({x0:l(-47.2),x1:l(-46.78),z0:c(10.3),z1:c(21.3)}),g("Zócalo azul inferior",.44,.12,10.85,.2,.06,0,W);const O=new Ai;for(let vt=0;vt<6;vt++){const st=vt*Math.PI/3,Ht=c(.57*Math.cos(st)),he=.57*Math.sin(st);vt?O.lineTo(Ht,he):O.moveTo(Ht,he)}O.closePath();const X=new Xe(new Ji(O,{depth:.075,bevelEnabled:!1}),k);X.name="Isotipo SENATI en relieve",X.rotation.y=Math.PI/2,X.position.set(l(.425),4.96,c(3.04)),X.castShadow=!0,b.add(X);const U=document.createElement("canvas");U.width=U.height=256;const te=U.getContext("2d");te.clearRect(0,0,256,256),te.strokeStyle="#123478",te.lineWidth=22,te.lineCap="square",te.lineJoin="miter",te.beginPath();for(const[vt,[st,Ht]]of[[190,76],[87,76],[65,117],[181,137],[159,180],[66,180]].entries())vt?te.lineTo(st,Ht):te.moveTo(st,Ht);te.stroke();const ve=new Un(U);ve.colorSpace=un;const Te=new Xe(new An(c(1.1),1.1),new Nn({map:ve,transparent:!0,alphaTest:.08,depthWrite:!1}));Te.name="Marca azul del isotipo",Te.rotation.y=Math.PI/2,Te.position.set(l(.425)+.079,4.96,c(3.04)),b.add(Te),Ve("Texto SENATI",["SENATI"],3.1,.67,3.04,3.92,.81),Ve("Texto Escuela de Administración Industrial",["Escuela de","Administración","Industrial"],5.55,2,-1.3,4.68,.29,"left"),g("Hueco oscuro bajo toldo",.045,.56,2.52,.435,2.15,1.9,$);for(const vt of[.95,1.9,2.85])g("Marco de ventana bajo toldo",.065,.59,.055,.46,2.15,vt,W);const rt=g("Toldo azul inclinado",.75,.14,2.73,.82,2.48,1.9,ae);rt.rotation.z=-.17;for(const vt of[.65,1.9,3.15])y(b,[l(.45),1.77,c(vt)],[l(1.16),2.42,c(vt)],.055,W);g("Gabinete rojo de extintor",.25,.87,.5,.55,1.15,-3.72,ie),g("Hueco negro del gabinete",.025,.67,.35,.687,1.15,-3.72,$);const Ot=new Xe(new dn(.09,.09,.47,12),ie);Ot.name="Extintor de la escuela",Ot.position.set(l(.7),1.12,c(-3.72)),b.add(Ot),g("Etiqueta del extintor",.03,.16,.14,.79,1.19,-3.72,k),g("Visor transparente del gabinete",.018,.68,.36,.81,1.15,-3.72,new Zn({color:"#c9d7df",roughness:.27,transparent:!0,opacity:.18,depthWrite:!1}));for(const vt of[-3.72,-4.15])g("Placa de seguridad",.03,.3,.22,.45,2.13,vt,k);g("Placa eléctrica lateral",.035,.37,.34,.45,2.34,4.32,C),g("Murete azul hacia cafetería",.43,.79,1.62,.2,.395,-6.28,N,!0),g("Remate del murete",.47,.06,1.66,.2,.82,-6.28,W);for(const vt of[.95,2.25,3.5])y(b,[l(vt),0,c(5.82)],[l(vt),.94,c(5.82)],.036,C);y(b,[l(.95),.94,c(5.82)],[l(3.5),.94,c(5.82)],.044,C);for(const vt of[2.3,-1.9])y(b,[l(-.12),6.16,c(vt)],[l(-.12),6.96,c(vt)],.035,C),g("Foco sobre fachada",.27,.18,.36,.02,6.98,vt,$),g("Difusor de foco",.025,.12,.27,.17,6.97,vt,k)}{let G=function(ye,oe,Ue,K,M,D,j,B,L=!1){const[re,Q]=P(M,j),Me=S(b,l(oe),Ue,c(K),re,D,Q,B,L);return Me.name=ye,Me},O=function(ye,oe,Ue=.035,K=ae){const[M,D]=P(ye[0],ye[2]),[j,B]=P(oe[0],oe[2]);return y(b,[M,ye[1],D],[j,oe[1],B],Ue,K)},X=function(ye,oe,Ue,K,M,D,j,B="#245583",L=Math.PI){const[re,Q]=P(M,j),Me=w(b,oe,c(Ue),K,re,D,Q,B,L);return Me.name=ye,Me},U=function(ye,oe,Ue,K,M,D){G(ye+" marco",M,D+.09,.065,oe,K,Ue,C),G(ye+" vidrio",M-.08,D,.025,oe,K,Ue-.048,T);for(let j=-M/2+.2;j<M/2;j+=.43)G("Montante ventana alta",.034,D,.035,oe+j,K,Ue-.068,C)},nt=function(ye,oe,Ue){for(let K=0;K<9;K++){const M=Ue+(K+1)*rt;G(ye+" · peldaño "+(K+1),Te,M,Ve,ve,M/2,oe+(K+.5)*Ve,ie),G("Nariz de peldaño",Te,.026,.045,ve,M+.009,oe+K*Ve+.025,$)}f.push({stairs:!0,x:l(ve),z:c(oe+9*Ve/2),rot:Math.PI,w:l(Te),run:c(9*Ve),low:Ue,high:Ue+9*rt})},ft=function(ye,oe,Ue,K){G(ye,Te,K,Ue-oe,ve,K/2,(oe+Ue)/2,W),f.push({x0:l(ve-Te/2),x1:l(ve+Te/2),z0:c(oe),z1:c(Ue),y:K})};const b=E("Patio interior junto a cafetería",l(-51.35),0,c(15.4));b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="PATIO-R15";const N=we("#888078",.96),W=we("#b8b4aa",.93),C=we("#343a3c",.84),k=we("#00469b",.88),ie=we("#e6ac25",.81),$=we("#783d33",.81),ae=we("#aab2b6",.36,.65),g=we("#e5e1d5",.84);we("#776752",.98);const _=we("#4b773e",.94);N.userData.senatiSurface="concrete",W.userData.senatiSurface="concrete";const T=new Zn({color:"#607b83",roughness:.26,metalness:0,transparent:!0,opacity:.65,depthWrite:!1}),P=(ye,oe)=>[l(ye+51.35),c(oe-15.4)];z("Patio R15 · pavimento de concreto",-51.6,15.35,8,11.6,0,"road"),z("Acceso al patio R15",-51.35,9.65,5.9,2.2,0,"road"),G("Muro alto derecho de concreto",.25,5.8,10.9,-55.43,2.9,15.6,N,!0),G("Revestimiento interior del muro azul",.08,5.55,10.3,-47.29,2.775,15.75,N),G("Muro posterior izquierdo",3.48,5.68,.25,-49.08,2.84,21.08,N,!0),G("Muro posterior derecho",2.84,5.68,.25,-54,2.84,21.08,N,!0),G("Dintel posterior",1.76,3.16,.25,-51.72,4.1,21.08,N),z("Umbral posterior del patio",-51.72,21.61,1.7,1.24,0,"tile"),G("Fondo del acceso inferior",1.76,2.62,.16,-51.72,1.31,22.18,C,!0);for(const ye of[-52.56,-50.88])G("Lateral del vano posterior",.13,2.55,1.12,ye,1.275,21.65,k,!0);G("Marco superior acceso azul",1.82,.11,.18,-51.72,2.5,20.9,k),G("Losa superior y voladizo posterior",8.14,.24,2.55,-51.38,5.66,19.97,W),G("Canto superior de concreto",8.17,.47,.22,-51.38,5.82,18.7,N),G("Columna central blanca",.29,5.54,.29,-50.15,2.77,18.8,g,!0),G("Columna lateral del pórtico",.28,5.54,.28,-54.8,2.77,18.8,N,!0);for(const ye of[-53.9,-51.5,-49.15])G("Luminaria bajo losa",.35,.025,.2,ye,5.525,19.45,g);U("Ventanal horizontal superior",-51.35,20.91,5.03,7.55,.47),U("Ventanal inferior izquierdo",-49.1,20.91,2.2,3.15,.33),U("Ventanal inferior derecho",-54.05,20.91,2.2,2.65,.33),G("Vierteaguas rojizo superior",7.7,.075,.12,-51.36,4.73,20.79,$);const te=se(-48.62,10.65,.6,!1,!0,6.15);te.name="Árbol central del patio R15";for(let ye=0;ye<7;ye++){const oe=new Xe(m,_);oe.name="Follaje bajo del árbol",oe.scale.set(.52,.38,.52),oe.position.set(l(-48.62)+Math.cos(ye*2.4)*.62,3.95+ye%3*.28,c(10.65)+Math.sin(ye*2.4)*.52),oe.castShadow=!0,a.add(oe)}const ve=-54.22,Te=1.55,Ve=.29,rt=.17,Ot=11.15,vt=Ot+9*Ve,st=vt+1.12,Ht=st+9*Ve,he=18*rt;nt("Tramo inferior",Ot,0),ft("Descanso intermedio",vt,st,9*rt),nt("Tramo superior",st,9*rt),ft("Descanso superior",Ht,19.35,he);const Qe=ve+Te/2+.11,ht=.82,Ze=[[Ot,0],[vt,9*rt],[st,9*rt],[Ht,he],[19.35,he]];for(let ye=0;ye<Ze.length-1;ye++){const[oe,Ue]=Ze[ye],[K,M]=Ze[ye+1],D=new Xe(as(l(.2),c(K-oe),M+ht,Ue+ht,0,0),k);D.name="Parapeto azul escalonado";const[j,B]=P(Qe,(oe+K)/2);D.position.set(j,0,B),D.castShadow=D.receiveShadow=!0,b.add(D),O([Qe,Ue+ht,oe],[Qe,M+ht,K],.063,$),d.push({x0:l(Qe-.1),x1:l(Qe+.1),z0:c(oe),z1:c(K)})}const bt=-55.14;for(let ye=0;ye<Ze.length-1;ye++){const[oe,Ue]=Ze[ye],[K,M]=Ze[ye+1];O([bt,Ue+1,oe],[bt,M+1,K],.035),O([bt,Ue+.78,oe],[bt,Ue+1,oe],.027)}G("Protección final del descanso superior",Te,.96,.12,ve,he+.48,19.38,k,!0),G("Remate de la protección superior",Te,.075,.17,ve,he+1,19.38,$),G("Puerta superior cerrada",1.03,2.15,.12,-54.2,4.15,20.85,C),G("Marco superior azul",1.15,.1,.14,-54.2,5.25,20.82,k),G("Banco murete izquierdo",.57,.46,5.15,-47.87,.23,17,N,!0),G("Coronación rojiza del banco",.63,.085,5.18,-47.87,.505,17,$),G("Banco de fondo",2.75,.46,.6,-49.16,.23,20.44,N,!0),G("Asiento de fondo",2.79,.085,.64,-49.16,.505,20.44,$),G("Marco de comunicados",1.64,1.02,.08,-49.4,1.52,20.75,g),X("Cartelera COMUNICADOS",`COMUNICADOS
HORARIOS · AVISOS`,1.48,.88,-49.4,1.52,20.69,"#31577d");for(let ye=0;ye<6;ye++)G("Hoja de comunicado",.17,.18,.012,-49.98+ye*.21,1.31,20.676,g);G("Tablero azul bajo escalera",.075,1.18,1.63,-53.22,1.5,15.12,k);for(let ye=0;ye<8;ye++)G("Aviso en tablero azul",.02,.31,.24,-53.17,1.28+Math.floor(ye/4)*.44,14.53+ye%4*.37,g);const $e=["#2459af","#deded7","#9fa4a5","#785343","#353a3d"];for(let ye=0;ye<5;ye++){const oe=12.9+ye*.46,Ue=we($e[ye],.72);G("Contenedor reciclaje "+(ye+1),.43,.73,.4,-52.77,.365,oe,Ue,!0),G("Tapa contenedor",.46,.12,.43,-52.77,.79,oe,Ue),G("Etiqueta reciclaje",.016,.21,.23,-52.54,.45,oe,g)}X("Señal de salida del patio","SALIDA",.65,.34,-54.85,3.7,20.69,"#2c8054");for(const ye of[12.1,18.1])G("Canaleta de pavimento",4.1,.008,.038,-50.6,.012,ye,C)}{let P=function(K,M,D,j,B,L,re,Q,Me=!1){const Oe=S(b,l(M),D,c(j),l(B),L,c(re),Q,Me);return Oe.name=K,Oe},G=function(K,M,D,j){const B=new Lt;return B.name=K,B.position.set(l(M),0,c(D)),B.userData.campusAction=j,b.add(B),B},rt=function(K,M,D,j,B,L=!1){const re=new wn(Te,B,M);re.name=L?"Flores anaranjadas":"Follaje irregular instanciado";for(let Q=0;Q<M;Q++){const Me=Q*2.399963,Oe=j*Math.sqrt((Q+.5)/M);ve.position.set(D[0]+Math.cos(Me)*Oe,D[1]+Math.sin(Q*3.1)*j*.42,D[2]+Math.sin(Me)*Oe);const He=(L?.09:.31)*(1+Q%5*.12);ve.scale.set(He*1.4,He,He*1.15),ve.rotation.set(Q*.13,Me,Q*.07),ve.updateMatrix(),re.setMatrixAt(Q,ve.matrix)}return re.instanceMatrix.needsUpdate=!0,re.castShadow=!L,re.receiveShadow=!0,re.computeBoundingSphere(),K.add(re),re},Ot=function(K,M,D){const j=new Lt;j.name="Palmera de hojas tridimensionales",j.position.set(l(K),.53,c(M)),b.add(j);const B=new Xe(new dn(.16,.25,D,10,10),T);B.position.y=D/2,B.castShadow=!0,j.add(B);const L=new wn(new Qr(.19,.025,4,10),T,Math.floor(D/.32));for(let Q=0;Q<L.count;Q++)ve.position.set(0,.25+Q*.32,0),ve.rotation.set(Math.PI/2,0,0),ve.scale.setScalar(1.12-Q/L.count*.27),ve.updateMatrix(),L.setMatrixAt(Q,ve.matrix);L.instanceMatrix.needsUpdate=!0,j.add(L);const re=new Lt;re.position.y=D,j.add(re),te.push(re);for(let Q=0;Q<12;Q++){const Me=Q*Math.PI/6,Oe=1.55+Q%3*.24,He=[],ot=[];for(let pt=0;pt<=8;pt++){const tt=pt/8,zt=Oe*tt,Tt=.65*Math.sin(Math.PI*tt)-.75*tt*tt,mt=.27*Math.sin(Math.PI*tt)+.018;for(const wt of[-1,0,1])He.push(Math.cos(Me)*zt+Math.sin(Me)*wt*mt,Tt+(wt===0?.065:0),Math.sin(Me)*zt-Math.cos(Me)*wt*mt);if(pt<8){const wt=pt*3;ot.push(wt,wt+3,wt+1,wt+1,wt+3,wt+4,wt+1,wt+4,wt+2,wt+2,wt+4,wt+5)}}const je=new Kt;je.setAttribute("position",new Ft(He,3)),je.setIndex(ot),je.computeVertexNormals();const it=new Xe(je,new fn({color:Q%3===0?"#657942":"#3f6b35",roughness:.94,side:on}));it.castShadow=!0,re.add(it)}},ye=function(K,M,D,j){const B=new Lt;B.name=K,B.position.set(l(M),0,c(D)),B.rotation.y=j,b.add(B),S(B,.39,.52,.24,0,1.12,0,Ze);const L=new Xe(new li(.17,12,8),ht);L.position.y=1.52,B.add(L);const re=new Xe(new li(.172,12,8,0,Math.PI*2,0,Math.PI*.52),$e);re.position.y=1.55,B.add(re);const Q=[];for(const Me of[-1,1]){const Oe=new Lt;Oe.position.set(Me*.25,1.34,0),B.add(Oe),S(Oe,.12,.43,.13,0,-.21,0,ht);const He=new Lt;He.position.set(Me*.105,.86,0),B.add(He),S(He,.17,.72,.19,0,-.36,0,bt),S(He,.18,.11,.25,0,-.75,.03,ie),Q.push(Oe,He)}return B.traverse(Me=>{Me.isGroup&&(Me.userData.photoReference="CAFETERIA-R13")}),{g:B,limbs:Q}};const b=E("Plaza cafetería · reconstrucción R16");b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="PLAZA-R16";const N=we("#00469b",.89),W=we("#898276",.97),C=we("#783e35",.83),k=we("#777f83",.83,.35),ie=we("#252a2e",.68,.35),$=we("#b52630",.64,.25),ae=we("#d2aa4d",.88),g=we("#71654d",.96),_=we("#496b37",.94),T=we("#71604d",.98);W.userData.senatiSurface="concrete",N.userData.senatiSurface="concrete",k.userData.senatiSurface="metal",T.userData.senatiSurface="bark",P("Remate de cubierta del pasaje",1.05,.18,2.24,-55.1,2.81,7.55,k);const O=new Ai;O.moveTo(c(0),0),O.lineTo(c(2.1),0),O.lineTo(c(2.1),.7),O.lineTo(0,2.42),O.closePath();const X=new Xe(new Ji(O,{depth:l(.12),bevelEnabled:!1}),N);X.name="Zócalo azul diagonal junto a cafetería",X.rotation.y=Math.PI/2,X.position.set(l(-54.36),0,c(11.12)),b.add(X),P("Jardinera azul frontal",.88,.58,1.52,-48.62,.29,10.65,N,!0),P("Tierra jardinera azul",.68,.035,1.32,-48.62,.6,10.65,g);const U=a.getObjectByName("Árbol central del patio R15"),te=[],ve=new cn,Te=new cr(1,1),Ve=we("#bc683f",.88);if(U){const K=new Lt;K.name="Copa natural R16",U.add(K),rt(K,62,[0,5.55,0],1.65,_),rt(K,26,[0,6.15,.12],1.55,Ve,!0),te.push(K),U.traverse(M=>{M.isMesh&&M.material===v.trunk&&(M.material=T)})}P("Jardinera de palmeras",3.3,.48,4,-49.15,.24,-10.72,W,!0),P("Tierra de jardinera de palmeras",3.07,.055,3.75,-49.15,.505,-10.72,g),P("Borde de jardinera de palmeras",.14,.09,4,-47.45,.52,-10.72,C),Ot(-49.9,-11.6,7.8),Ot(-48.7,-9.55,6.65),rt(b,42,[l(-48.55),2.1,c(-10.8)],.89,_),P("Edificio azul posterior terraza",1.35,4.55,6,-55.965,2.275,-6.55,N,!0),P("Zócalo beige edificio posterior",.36,1.15,6,-55.42,.575,-6.55,W),P("Remate superior edificio posterior",.65,.2,6.15,-55.36,4.59,-6.55,N);for(const K of[-8.45,-6.85,-5.25])P("Marco negro ventana posterior",.09,.9,.88,-55.24,3.25,K,ie),P("Cristal ventana posterior",.035,.76,.72,-55.18,3.25,K,v.glass),P("Montante ventana posterior",.06,.78,.04,-55.15,3.25,K,ie);for(let K=0;K<14;K++){const M=-9.4+K*.43;y(b,[l(-55.37),4.69,c(M)],[l(-55.37),5.05,c(M+.21)],.014,k),y(b,[l(-55.37),5.05,c(M+.21)],[l(-55.37),4.69,c(M+.43)],.014,k)}const vt=new Lt;vt.name="Árbol denso extremo derecho R17",vt.position.set(l(-49.55),.53,c(-12.1)),vt.userData.photoReference="CAFETERIA-R13",b.add(vt),y(vt,[0,0,0],[.14,4.5,.08],.17,T);for(let K=0;K<7;K++){const M=K*2.4,D=Math.cos(M),j=Math.sin(M);y(vt,[.1,2+K*.27,0],[D*1.1,4.4+K*.2,j*.85],.065,T),rt(vt,23,[D*.85,4.5+K*.2,j*.7],.75,_)}const st=new Lt;st.name="Árbol posterior de ramas finas",st.position.set(l(-54.4),0,c(-8.7)),st.userData.photoReference="CAFETERIA-R13",b.add(st),y(st,[0,0,0],[.18,3.75,0],.1,T);for(let K=0;K<11;K++){const M=K*2.399963,D=Math.cos(M),j=Math.sin(M),B=2.15+K*.12;y(st,[.1,B,0],[D*.95,B+1.2,j*.82],.035,T);for(let L=0;L<3;L++)y(st,[D*.67,B+.82,j*.57],[D*(1.1+L*.12)+j*.24,B+1.25+L*.15,j*(1+L*.08)-D*.24],.015,T)}z("Plataforma industrial junto a cafetería",-53.48,-14.65,4.8,11,0,"road"),P("Cerramiento posterior industrial",.2,3.4,10.6,-55.15,1.7,-14.75,W,!0);const Ht=P("Cubierta industrial inclinada",3.25,.15,10.7,-53.57,4.04,-14.75,k);Ht.rotation.z=.09;for(const K of[-19.8,-16.45,-13.1,-9.75])P("Columna metálica industrial",.17,3.8,.17,-52.05,1.9,K,ie,!0),P("Viga transversal industrial",3.14,.16,.17,-53.5,3.76,K,ie);P("Viga longitudinal industrial",.18,.27,10.55,-52.05,3.74,-14.75,ie);const he=new wn(x,k,18);he.name="Nervaduras de cerramiento metálico";for(let K=0;K<18;K++)ve.position.set(l(-49)+2.78,1.4,c(-15)-1.25+K*.147),ve.scale.set(.065,2.57,.035),ve.rotation.set(0,0,0),ve.updateMatrix(),he.setMatrixAt(K,ve.matrix);he.instanceMatrix.needsUpdate=!0,he.receiveShadow=!0,b.add(he);const nt=w(b,`SEGURIDAD INDUSTRIAL
USAR EPP
ACCESO AUTORIZADO`,.94,.72,l(-49)+2.83,2.32,c(-15),"#345c80",Math.PI/2);nt.name="Cartel de seguridad industrial",G("Información de seguridad industrial",-45.65,-15,{kind:"info",title:"Seguridad industrial",body:"En los talleres, utiliza el equipo de protección indicado y sigue las instrucciones del responsable. Simulación educativa.",range:1.4,priority:-2}),P("Banca de descanso industrial",.55,.45,2.5,-45.7,.225,-17.2,W,!0),P("Asiento banca industrial",.58,.08,2.53,-45.7,.49,-17.2,C);for(const K of[-17.95,-17.2,-16.45])G("Asiento descanso industrial",-45.7,K,{kind:"bench",title:"Sentarse · banca exterior",seatTop:.53,yaw:-Math.PI/2,range:1.35});z("Vereda elevada cafetería R16",-44.9,-.5,1,8.7,.13,"road");for(const[K,M]of[[-3.65,2.2],[2.7,2.25]])P("Bordillo amarillo de vereda",.12,.13,M,-44.38,.065,K,ae);const ft=new Lt;ft.name="Hidrante rojo cafetería",ft.position.set(l(-44.75),0,c(4.1)),b.add(ft);for(const[K,M,D,j]of[[.23,.25,.12,.06],[.12,.14,.95,.59],[.18,.15,.16,1.12]]){const B=new Xe(new dn(K,M,D,16),$);B.position.y=j,B.castShadow=!0,ft.add(B)}for(const K of[-1,1]){const M=new Xe(new dn(.1,.1,.18,12),$);M.rotation.z=Math.PI/2,M.position.set(K*.19,.82,0),ft.add(M)}d.push({x0:l(-44.75)-.24,x1:l(-44.75)+.24,z0:c(4.1)-.24,z1:c(4.1)+.24}),G("Hidrante · información",-44.2,4.1,{kind:"info",title:"Hidrante contra incendios",body:"Equipo de emergencia. No manipular sin autorización y capacitación.",range:1.25});for(const K of a.children.filter(M=>M.name==="Zona de seguridad circular")){const M=K.children.find(B=>{var L;return((L=B.geometry)==null?void 0:L.type)==="CircleGeometry"}),D=K.children.find(B=>{var L;return((L=B.geometry)==null?void 0:L.type)==="RingGeometry"});M&&(M.material=we("#679b89",.94)),D&&(D.material=ae);const j=K.children.find(B=>{var L;return((L=B.geometry)==null?void 0:L.type)==="PlaneGeometry"});if(j){K.remove(j),j.geometry.dispose(),(ke=j.material.map)==null||ke.dispose(),j.material.dispose();const B=document.createElement("canvas");B.width=1024,B.height=512;const L=B.getContext("2d");L.clearRect(0,0,1024,512),L.fillStyle="#f0f0e8",L.textAlign="center",L.textBaseline="middle",L.font="bold 156px Arial",L.fillText("ZONA",512,156,940),L.fillText("SEGURA",512,345,940);const re=new Un(B);re.colorSpace=un;const Q=new Xe(new An(5.45,2.72),new Nn({map:re,transparent:!0,alphaTest:.1,depthWrite:!1}));Q.name="Pintura ZONA SEGURA",Q.position.y=.012,Q.rotation.x=-Math.PI/2,Q.rotateZ(Math.PI/2),K.add(Q)}}for(let K=0;K<5;K++)G("Reciclaje "+K,-52.25,12.9+K*.46,{kind:"recycle",title:"Separar residuos",range:1,priority:-2});G("Panel de comunicados",-49.4,19.45,{kind:"info",title:"Comunicados de Administración Industrial",body:"Consulta los avisos y horarios en los canales oficiales de tu escuela. Panel de simulación.",range:1.35,priority:-2});for(const K of[15.5,17,18.5])G("Banco patio",-47.87,K,{kind:"bench",title:"Sentarse · banco del patio",seatTop:.55,yaw:Math.PI/2,range:1.4});const Qe=E("Relieve lejano de Lima R16",l(-187),-1.3,0);Qe.userData.visualOnly=!0;for(let K=0;K<2;K++){const M=[],D=[];for(let re=0;re<=90;re++){const Q=-160+re*320/90,Me=12+5*Math.sin(re*.17+K)+2.5*Math.cos(re*.34)+1.4*Math.sin(re*.69);if(M.push(-K*26,0,c(Q),-K*26-l(6+5*Math.sin(re*.45)),Math.max(4,Me+K*6),c(Q)),re<90){const Oe=re*2;D.push(Oe,Oe+1,Oe+2,Oe+1,Oe+3,Oe+2)}}const B=new Kt;B.setAttribute("position",new Ft(M,3)),B.setIndex(D),B.computeVertexNormals();const L=new Xe(B,new fn({color:K?"#a6a8ae":"#92969e",roughness:1,side:on}));Qe.add(L)}const ht=we("#ba8e6b",.85),Ze=we("#145395",.87),bt=we("#26323d",.89),$e=we("#3a3029",.94),oe=ye("NPC atención de cafetería",-53.1,.82,Math.PI/2),Ue=ye("NPC estudiante del patio",-45.3,.1,0);a.userData.tickCafeR16=(K,M)=>{var L,re,Q;(Q=(L=a.getObjectByName("Cafetería y caseta técnica"))==null?void 0:(re=L.userData).updateDoors)==null||Q.call(re,K,M);const D=K*.001;for(let Me=0;Me<te.length;Me++)te[Me].rotation.z=.022*Math.sin(D*1.15+Me),te[Me].rotation.x=.013*Math.cos(D*.92+Me);oe.limbs[0].rotation.x=-.2-.18*Math.sin(D*2),oe.limbs[2].rotation.x=-.22-.14*Math.cos(D*2.2);const j=D*.42;Ue.g.position.z=c(.4+1.65*Math.sin(j)),Ue.g.rotation.y=Math.cos(j)>0?0:Math.PI;const B=.45*Math.sin(D*7);Ue.limbs[0].rotation.x=B,Ue.limbs[1].rotation.x=-B,Ue.limbs[2].rotation.x=-B,Ue.limbs[3].rotation.x=B}}const Ce=E("Caseta con puertas grises y avisos",l(-28.7),0,c(16.2));S(Ce,4.3,2.8,3.1,0,1.4,0,v.white),S(Ce,4.5,.16,3.3,0,2.9,0,v.white);for(const b of[-.8,.8])S(Ce,.04,2.25,1.3,-2.17,1.16,b,v.stone),w(Ce,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,b,"#9b7625",-Math.PI/2);const ut=E("ETI y patio de circulación R19");ut.userData.photoReference="CAFETERIA-R13",ut.userData.visualRevision="ETI-R19",ut.userData.accessRevision="ETI-ACCESS-R19.3";{let P=function(me,et,_t,gt,ct,Nt,It,Jt,Xt=!1){const $t=S(ut,l(et),_t,c(gt),l(ct),Nt,c(It),Jt,Xt);return $t.name=me,$t},G=function(me,et,_t,gt){const ct=new Lt;return ct.name=me,ct.position.set(l(et),0,c(_t)),ct.userData.campusAction={kind:"info",title:me,body:gt,range:1.45,priority:-2},ut.add(ct),ct},O=function(me,et,_t,gt=ut){const ct=new wn(x,_t,et.length);ct.name=me;for(let Nt=0;Nt<et.length;Nt++){const[It,Jt,Xt,$t,Qt,an]=et[Nt];T.position.set(l(It),Jt,c(Xt)),T.scale.set(l($t),Qt,c(an)),T.rotation.set(0,0,0),T.updateMatrix(),ct.setMatrixAt(Nt,T.matrix)}return ct.instanceMatrix.needsUpdate=!0,ct.computeBoundingSphere(),ct.castShadow=ct.receiveShadow=!0,gt.add(ct),ct},U=function(me,et){const _t=new Lt;_t.name=et,_t.userData.photoReference="CAFETERIA-R13",X.add(_t),S(_t,l(5.5),2.65,c(2.7),0,me+1.325,0,b,me===0);for(const gt of[-1.37,1.37]){const ct=[];for(let Nt=0;Nt<28;Nt++)ct.push([-2.61+Nt*.193,me+1.33,gt,.055,2.39,.085]);O("Corrugado longitudinal de acero",ct,b,_t)}for(const gt of[-2.77,2.77])for(const ct of[-1.31,1.31])S(_t,l(.12),2.69,c(.13),l(gt),me+1.325,c(ct),N);for(const gt of[-1.37,1.37])for(const ct of[.09,2.55])S(_t,l(5.6),.15,c(.12),0,me+ct,c(gt),N);for(const gt of[-.67,.67]){S(_t,l(.06),2.35,c(1.23),l(2.78),me+1.33,c(gt),b);for(const ct of[.28,2.35])S(_t,l(.1),.16,c(.21),l(2.83),me+ct,c(gt),N);for(const ct of[-.36,.36])S(_t,l(.09),2.09,c(.045),l(2.85),me+1.32,c(gt+ct),v.steel);S(_t,l(.12),.07,c(.28),l(2.91),me+1.14,c(gt),N)}for(const gt of[-2.55,2.55])for(const ct of[-1.15,1.15])S(_t,l(.35),.15,c(.35),l(gt),me+.075,c(ct),N);return _t},ve=function(me,et,_t,gt,ct,Nt,It,Jt,Xt=!1){const $t=S(te,l(et),_t,c(gt),l(ct),Nt,c(It),Jt,Xt);return $t.name=me,$t},bt=function(me,et){const _t=[];for(let gt=0;gt<=et+.001;gt+=.25)_t.push([gt,1.2,0,.035,2.38,.035]);for(let gt=.15;gt<2.4;gt+=.27)_t.push([et/2,gt,0,et,.028,.035]);O("Malla negra cuadriculada",_t,N,me),S(me,l(et),.075,.065,l(et/2),2.43,0,N),S(me,l(et),.075,.065,l(et/2),.08,0,N)},Q=function(me,et,_t,gt,ct,Nt=0){const It=E(me,l(et),Nt,c(_t));It.userData.photoReference="CAFETERIA-R13";const Jt=we(gt,.65,.18),Xt=new dn(.36,.36,.19,16);S(It,1.9,.28,ct,0,.62,0,N,!0),S(It,1.83,1.5,1.55,0,1.49,-ct/2+.79,Jt),S(It,1.56,.62,.035,0,1.79,-ct/2-.002,v.glass);for(const Qt of[-1,1]){S(It,.035,.57,1.05,Qt*.926,1.8,-ct/2+.78,v.glass);for(const an of[-ct/2+.82,ct/2-.92]){const vn=new Xe(Xt,$);vn.rotation.z=Math.PI/2,vn.position.set(Qt*.94,.36,an),It.add(vn);const qn=new Xe(new dn(.17,.17,.205,12),b);qn.rotation.z=Math.PI/2,qn.position.copy(vn.position),It.add(qn)}S(It,.31,.18,.05,Qt*.66,.69,ct/2+.02,ie)}const $t=ct-1.64;S(It,1.9,.15,$t,0,.91,.76,Jt);for(const Qt of[-1,1])for(let an=0;an<5;an++)S(It,.045,.055,$t,Qt*.92,1.2+an*.32,.76,Jt);for(const Qt of[-1,1])for(const an of[-.7,.75,ct/2-.1])S(It,.065,1.72,.065,Qt*.93,1.75,an,b);for(let Qt=0;Qt<6;Qt++)S(It,1.88,.06,.065,0,1.12+Qt*.29,ct/2-.055,Jt);for(const Qt of[-.93,0,.93])S(It,.065,1.74,.07,Qt,1.74,ct/2-.07,b);return S(It,1.98,.12,.14,0,.48,ct/2+.09,N),It};const b=we("#737d80",.84,.34),N=we("#292f34",.82,.25),W=we("#d9d9d3",.94),C=we("#16447b",.9),k=we("#898276",.96),ie=we("#a32d38",.83),$=we("#292b2c",.96),ae=we("#a98054",.96),g=we("#3f6136",.95),_=we("#d2aa4d",.92);for(const me of[W,k,C])me.userData.senatiSurface="concrete";b.userData.senatiSurface="metal";const T=new cn,X=E("Contenedor gris de apoyo",l(-49),0,c(-15));X.userData.photoReference="CAFETERIA-R13",U(0,"Contenedor inferior R19"),U(2.65,"Contenedor superior R19");const te=E("Escuela de Tecnologías de la Información",l(-46.3),0,c(-23.5));te.userData.photoReference="CAFETERIA-R13",te.userData.visualRevision="ETI-R19",z("Planta baja ETI y acceso",-46.3,-23.5,5.7,9.5,0,"road"),z("Galería peatonal y estacionamiento ETI",-43.25,-23.85,2.5,8.6,0,"road"),ve("Muro frontal ETI soporte del banner",5.65,6.18,.25,0,3.09,4.62,C,!0),ve("Muro posterior ETI",5.65,6.18,.24,0,3.09,-4.62,W,!0),ve("Muro izquierdo ETI",.25,6.18,9.05,-2.72,3.09,0,W,!0),ve("Losa entre niveles ETI",5.67,.23,9.32,0,3.1,0,W),ve("Fachada superior blanca ETI",.2,2.84,9.25,2.73,4.63,0,W);for(const[me,et]of[[-3.25,2.65],[1.95,5.05]])ve("Muro retranqueado planta inferior",.2,2.88,et,1.95,1.44,me,k,!0);for(const me of[-4.42,0,4.39])ve("Pilar inferior ETI",.25,3,.25,2.65,1.5,me,W,!0);ve("Dintel acceso ETI",.3,.4,1.48,1.95,2.68,-1.25,C);const Te=new Zn({color:"#526c76",roughness:.27,transparent:!0,opacity:.75,depthWrite:!1});for(let me=0;me<7;me++){const et=-3.75+me*1.25;ve("Marco ventana superior ETI "+(me+1),.065,1.55,1.12,2.86,4.73,et,N),ve("Vidrio ventana superior ETI",.035,1.4,.96,2.905,4.73,et,Te),ve("Montante ventana ETI",.06,1.42,.05,2.94,4.73,et,N)}ve("Jardinera longitudinal ETI",.57,.4,8.85,2.96,3.61,0,W),ve("Tierra de jardinera ETI",.43,.045,8.7,2.99,3.83,0,ae);const Ve=new wn(m,g,60);Ve.name="Vegetación jardinera segundo nivel";for(let me=0;me<60;me++)T.position.set(l(2.98)+(me%2-.5)*.13,3.95+me%3*.05,c(-4.22+me*.143)),T.scale.set(.17,.22,.15),T.rotation.set(me*.27,me*.41,0),T.updateMatrix(),Ve.setMatrixAt(me,T.matrix);Ve.instanceMatrix.needsUpdate=!0,Ve.computeBoundingSphere(),te.add(Ve);const rt=ve("Cubierta metálica inclinada ETI",6.12,.17,9.78,0,6.29,0,C);rt.rotation.z=-.065;const Ot=ve("Alero sobresaliente ETI",6.16,.16,.35,0,6.29,4.84,N);Ot.rotation.z=-.065;const vt=document.createElement("canvas");vt.width=1024,vt.height=1280;const st=vt.getContext("2d");st.fillStyle="#071c3b",st.fillRect(0,0,1024,1280),st.fillStyle="#092a56",st.fillRect(0,0,1024,800);for(let me=0;me<9;me++){const et=32+me*113;st.fillStyle=me%2?"#123d6c":"#0a2449",st.fillRect(et,45,86,650);for(let _t=0;_t<19;_t++)st.fillStyle=(_t+me)%4===0?"#45b8ed":"#1a5589",st.fillRect(et+8,70+_t*30,65,4),st.fillStyle="#7ed0f4",st.fillRect(et+13,75+_t*30,5,5)}st.fillStyle="#e5edf5",st.textAlign="left",st.font="bold 58px Arial",st.fillText("ETI",735,90,230),st.font="bold 44px Arial",st.fillText("SENATI",735,145,255),st.beginPath();for(let me=0;me<6;me++){const et=me*Math.PI/3,_t=678+38*Math.cos(et),gt=91+38*Math.sin(et);me?st.lineTo(_t,gt):st.moveTo(_t,gt)}st.closePath(),st.fill(),st.strokeStyle="#12355c",st.lineWidth=8,st.beginPath(),st.moveTo(695,76),st.lineTo(667,76),st.lineTo(660,90),st.lineTo(695,96),st.lineTo(688,108),st.lineTo(662,108),st.stroke(),st.fillStyle="#06152b",st.fillRect(0,520,1024,285),st.fillStyle="#f2f4f4",st.font="bold 62px Arial";for(const[me,et]of["ESCUELA DE","TECNOLOGÍAS DE","LA INFORMACIÓN"].entries())st.fillText(et,50,598+me*72,930);st.fillStyle="#07529a",st.fillRect(0,805,1024,305),st.fillStyle="#93b9d8";for(let me=0;me<10;me++)for(let et=0;et<2;et++)st.fillRect(54+et*492,844+me*22,250+me*71%150,3);st.fillStyle="#e7e9e6",st.fillRect(0,1110,1024,170),st.fillStyle="#8d9ca9";for(let me=0;me<5;me++)st.fillRect(70+me*192,1180,85,8);const Ht=new Un(vt);Ht.colorSpace=un;const he=new Xe(new An(l(5.4),5.94),new Nn({map:Ht}));he.name="Banner institucional ETI R19",he.position.set(0,3.1,c(4.76)),te.add(he),G("Información Escuela de Tecnologías de la Información",-43,-19.1,"Escuela de Tecnologías de la Información (ETI) · SENATI. Consulta la oferta académica vigente en los canales oficiales. El banner reproduce únicamente el texto identificable en la referencia."),G("Acceso planta baja ETI",-43,-24.75,"Acceso al espacio de recepción recreado. Las aulas superiores no se modelan sin fotografías adicionales.");const nt={x:-39,z:-25,w:5.5,run:4,low:-1.15,high:0},ft=E("Rampa continua de acceso industrial R19.3",l(nt.x),0,c(nt.z));ft.userData.photoReference="CAFETERIA-R13",ft.userData.accessRevision="ETI-ACCESS-R19.3",ft.rotation.y=Math.PI;const Qe=l(nt.w),ht=c(nt.run),Ze=new Xe(as(Qe,ht,nt.low,nt.high,-1.3,-1.3),k);Ze.name="Pavimento transitable de acceso ETI",Ze.receiveShadow=!0,ft.add(Ze),f.push({ramp:!0,x:l(nt.x),z:c(nt.z),rot:Math.PI,w:Qe,run:ht,low:nt.low,high:nt.high});for(const me of[-1,1]){const et=me*(Qe/2+.07),_t=new Xe(as(.14,ht,nt.low+.16,nt.high+.16,-1.3,-1.3),k);_t.name="Bordillo lateral rampa ETI",_t.position.x=et,_t.receiveShadow=!0,ft.add(_t),A(ft,[et,nt.low,ht/2],[et,nt.high,-ht/2]);const gt=l(nt.x)-et;d.push({x0:gt-.075,x1:gt+.075,z0:c(-27),z1:c(-23)})}const $e=E("Reja junto a los contenedores",l(-43.55),0,c(-20.5));$e.userData.photoReference="CAFETERIA-R13",bt($e,1.35),S($e,l(1.35),.1,c(.1),l(.675),.08,0,N,!0);for(const me of[-42.05,-35.95])P("Columna de portón central",.16,2.65,.16,me,1.325,-20.5,N,!0);const ye=E("Portón abierto de paso al taller",l(-42.05),0,c(-20.5)),oe=E("Portón abierto de paso al taller",l(-35.95),0,c(-20.5));for(const me of[ye,oe])me.userData.photoReference="CAFETERIA-R13",bt(me,2.85);ye.rotation.y=Math.PI/2,oe.rotation.y=Math.PI/2;for(const me of[-42.05,-35.95])d.push({x0:l(me)-.05,x1:l(me)+.05,z0:c(-23.35),z1:c(-20.5)});G("Portón de acceso industrial",-41,-19.4,"Portón mantenido abierto para el recorrido. Circula por la zona central y respeta la señalización. En el campus real, el acceso a talleres depende del personal autorizado.");const Ue=E("Zona de seguridad ETI R19",l(-43),.023,c(-17));Ue.userData.photoReference="CAFETERIA-R13";const K=new Xe(new lr(Math.min(l(1.13),c(1.13)),48),we("#679b89",.94));K.rotation.x=-Math.PI/2,Ue.add(K);const M=Math.min(l(1.13),c(1.13)),D=new Xe(new xr(M-.08,M+.025,48),_);D.rotation.x=-Math.PI/2,D.position.y=.003,Ue.add(D);const j=document.createElement("canvas");j.width=512,j.height=256;const B=j.getContext("2d");B.clearRect(0,0,512,256),B.font="bold 80px Arial",B.textAlign="center",B.textBaseline="middle",B.fillStyle="#f4f2e8",B.fillText("ZONA",256,79,480),B.fillText("SEGURA",256,176,480);const L=new Un(j);L.colorSpace=un;const re=new Xe(new An(M*1.65,M*.85),new Nn({map:L,transparent:!0,alphaTest:.1,depthWrite:!1}));re.rotation.x=-Math.PI/2,re.rotation.z=Math.PI,re.position.y=.007,Ue.add(re),Q("Camión blanco de carga con rejillas",-34.1,-18.1,"#d4d3cb",5.5),Q("Vehículo azul detrás del portón",-43,-26.65,"#315674",2.65);const Me=E("Carretilla de carga R19",l(-32.4),0,c(-18.2));Me.userData.photoReference="CAFETERIA-R13",S(Me,.82,.095,1.15,0,.19,0,N,!0);for(const me of[-1,1])for(const et of[-.43,.43]){const _t=new Xe(new dn(.11,.11,.08,10),$);_t.rotation.z=Math.PI/2,_t.position.set(me*.35,.11,et),Me.add(_t)}y(Me,[.34,.24,.5],[.34,1.05,.5],.032,b),y(Me,[-.34,.24,.5],[-.34,1.05,.5],.032,b),y(Me,[-.34,1.05,.5],[.34,1.05,.5],.032,b);for(let me=0;me<3;me++)for(let et=0;et<2;et++)S(Me,.35,.32,.52,(et-.5)*.37,.4+me*.32,-.04,ae),S(Me,.045,.012,.52,(et-.5)*.37,.565+me*.32,-.04,k);G("Zona de carga y descarga",-35.65,-16.3,"Zona de carga recreada. Mantén libre el carril central y evita el área de maniobra. Vehículos estacionados de ambientación, no conducibles."),z("Vereda de carga ETI R19",-31.8,-18.65,1.65,7.15,.12,"brick");for(const me of[-15.45,-21.6])P("Bordillo amarillo vereda ETI",.12,.12,1.2,-32.67,.06,me,_);const Oe=[];for(let me=0;me<18;me++)Oe.push([-32.65,.017,-14.4+me*.08,.38,.02,.035]);O("Rejilla de drenaje ETI",Oe,N);const He=a.children.find(me=>me.name==="Árbol de tronco blanqueado"&&Math.abs(me.position.x-l(-30))<.2&&Math.abs(me.position.z-c(-13))<.2);if(He){const me=new Lt;me.name="Copa irregular ETI",me.userData.photoReference="CAFETERIA-R13",He.add(me);const et=new wn(m,g,85);for(let _t=0;_t<85;_t++){const gt=_t*2.399963,ct=1.6*Math.sqrt((_t+.5)/85);T.position.set(Math.cos(gt)*ct,4+Math.sin(_t*2.1)*.72,Math.sin(gt)*ct),T.scale.set(.31+_t%4*.055,.29,.36),T.rotation.set(_t*.18,gt,0),T.updateMatrix(),et.setMatrixAt(_t,T.matrix)}et.instanceMatrix.needsUpdate=!0,et.computeBoundingSphere(),et.castShadow=!0,me.add(et),He.userData.etiCrown=me}const ot=se(-30,-14.8,.02,!0,!1,7.2);ot.name="Palmera alta junto a ETI R19",ot.userData.photoReference="CAFETERIA-R13";const je=E("Farola doble patio ETI",l(-36),0,c(-22));je.userData.photoReference="CAFETERIA-R13",y(je,[0,0,0],[0,5.7,0],.055,b);for(const me of[-1,1])y(je,[0,5.3,0],[me*.95,5.85,0],.038,b),S(je,.3,.085,.16,me*.95,5.85,0,W);for(let me=0;me<3;me++)y(ut,[l(-50),5.8+me*.45,c(-24.5)],[l(-28),5.6+me*.45,c(-24.5)],.009,N);const it=E("NPC mantenimiento ETI R19",l(-35.35),0,c(-15.65));it.userData.photoReference="CAFETERIA-R13";const pt=we("#e56d22",.89),tt=we("#aa795b",.9),zt=we("#e9d99a",.85);S(it,.39,.52,.24,0,1.08,0,pt),S(it,.41,.075,.25,0,1.04,0,zt);for(const me of[-.11,.11])S(it,.065,.49,.252,me,1.08,0,zt);const Tt=new Xe(new li(.16,12,8),tt);Tt.position.y=1.49,it.add(Tt);const mt=[];for(const me of[-1,1]){const et=new Lt;et.userData.photoReference="CAFETERIA-R13",et.position.set(me*.105,.83,0),it.add(et),S(et,.17,.7,.18,0,-.35,0,N),S(et,.18,.11,.25,0,-.75,.04,$),mt.push(et),S(it,.13,.44,.14,me*.27,1.08,0,tt)}const wt=a.userData.tickCafeR16;a.userData.tickCafeR16=(me,et)=>{wt==null||wt(me,et);const _t=me*.001;it.position.z=c(-15.1+.65*Math.sin(_t*.7)),it.rotation.y=Math.cos(_t*.7)>0?0:Math.PI,mt[0].rotation.x=.28*Math.sin(_t*6),mt[1].rotation.x=-mt[0].rotation.x,He!=null&&He.userData.etiCrown&&(He.userData.etiCrown.rotation.z=.012*Math.sin(_t*1.1))}}const Dt=E("Taller longitudinal de vidrio y portones azules",0,-1.15,c(-37));S(Dt,l(83),.9,c(11),0,.45,0,v.white,!0),S(Dt,l(83),4.9,c(10.5),0,3.35,0,v.glass),S(Dt,l(85),.45,c(12),0,6,0,v.stone);for(let b=-40;b<=40;b+=4)S(Dt,.1,5.2,.13,l(b),3.1,c(5.3),v.black);for(const b of[-31,-20,12,27]){S(Dt,6,4.7,.14,l(b),3,c(5.35),v.blue);for(let N=.9;N<5.3;N+=.14)S(Dt,5.94,.019,.04,l(b),N,c(5.44),v.black);w(Dt,"TALLER",2.6,.45,l(b),5.6,c(5.45))}for(const b of[-32,-5,31])ze(b,-26.2,"#e5e7df",Math.PI/2,!0),pe(b-3,-23.4),pe(b+3,-23.4);Re("Vallado móvil naranja",-35.5,-26,1.8,Math.PI/2);{const b=a.getObjectByName("Vallado móvil naranja");b.position.y=-1.15,d.push({x0:l(-35.5)-.07,x1:l(-35.5)+.07,z0:c(-26)-.9,z1:c(-26)+.9})}for(const b of[-35.25,-34.85,-34.45,-34.05])pe(b,-27.85);for(const[b,N]of[[-8,0],[0,4],[6.6,11]])fe((b+N)/2,34.2,N-b,3.4,-1);for(const b of[-5,2,9])se(b,34.2,-1,b===2,b===-5),le(b+3.2,34.2,-.95);const Z=E("Gabinete rojo e hidrante",l(17),-1.15,c(-28.1));S(Z,.7,1.45,.28,0,1,0,v.red,!0),w(Z,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const b of[-.26,.26])S(Z,.05,.35,.06,b,.18,0,v.red);y(a,[l(24),0,c(-18.8)],[l(24),3,c(-18.8)],.075,v.red),y(a,[l(24),.4,c(-18.8)],[l(25),.4,c(-18.8)],.075,v.red);for(const b of[-28.1]){S(a,l(82),.02,.2,0,-1.132,c(b),v.black);for(let N=-40;N<=40;N+=1)S(a,.05,.025,.23,l(N),-1.12,c(b),v.steel)}for(const b of[-25,-8,10,26,40])for(const N of[-25.3,26.4])S(a,.75,.012,.75,l(b),-1.132,c(N),v.stone);for(let b=0;b<10;b++){const N=-27+b*5.8;S(a,7,.012,.08,l(49),-1.135,c(N),v.white),ze(49,N+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][b%4],-Math.PI/2,!1,b===4)}for(let b=0;b<7;b++)S(a,5,.012,.45,l(39),-1.13,c(-17+b*.8),v.white);for(let b=0;b<12;b++){const N=S(a,4,.012,.08,l(38),-1.13,c(3+b*1.2),v.yellow);N.rotation.y=-.6}for(const b of[-8,10]){const N=E("Zona de seguridad del estacionamiento",l(42),-1.13,c(b)),W=new Xe(new lr(3.3,48),we("#83b3a2"));W.rotation.x=-Math.PI/2,N.add(W);const C=w(N,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");C.rotation.x=-Math.PI/2}const Ne=o?R2(o,{sx:h,sz:u,root:a,M:v,surface:z,box:S,rail:A,stairs:Y,ramp:ee,tree:se,planter:fe,bench:_e,collisions:d}):null;if(!o){Y("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),Y("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),ee("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),ee("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),z("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),z("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),z("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),fe(36,-15.5,4,6,0),se(36,-17,0,!0),se(36,-14,0,!1,!0);for(const N of[-8,-3])_e(35.4,N,Math.PI/2);const b=E("Monolito rojizo con pedestal azul",l(36),0,c(-1));S(b,.9,.45,.9,0,.22,0,v.blue,!0),S(b,.65,2.05,.65,0,1.47,0,we("#bc7259"));for(let N=0;N<4;N++){const W=new Xe(new Qr(.17,.025,5,12),v.trunk);W.position.set(0,.82+N*.43,.333),b.add(W)}}const be=E("Toldo azul del jardín exterior",l(37),-1.15,c(39));S(be,15,.12,6,0,3,0,we("#478e9f"));for(const b of[-7,0,7])for(const N of[-2.8,2.8])y(be,[b,0,N],[b,3,N],.055,v.black),S(be,.4,.25,.4,b,.12,N,v.yellow);for(const b of[16,24,33])se(b,34,-1,!1);for(const b of[17,23,30])le(b,34,-.95);const Ee=E("Mantenimiento de jardines · bolsas y carretilla");for(let b=0;b<13;b++){const N=new Xe(m,v.bag);N.scale.set(.35+b%3*.05,.32,.3),N.position.set(l(15+b*1.38),-.65,c(32.4+b%2*2.7)),Ee.add(N);const W=new Xe(new cs(.1,.15,5),v.bag);W.position.copy(N.position).add(new J(0,.35,0)),Ee.add(W)}const Pe=E("Carretilla de jardinería",l(17),-1.05,c(29));S(Pe,1.3,.15,.85,0,.35,0,v.trunk);for(const b of[-.5,.5]){y(Pe,[b,.1,0],[b,1,-.7],.028,v.black);const N=new Xe(new dn(.16,.16,.08,10),v.black);N.rotation.z=Math.PI/2,N.position.set(b,.16,.3),Pe.add(N)}for(let b=0;b<3;b++)S(Pe,.25,.4,.25,-.4+b*.38,.64,0,[v.red,v.yellow,v.green][b]);for(const b of[-25,-7,15,31])Be(b,-28);Be(42,-20,!0),Be(-44,22,!0);for(const b of[-14,12]){const N=E("Papelera exterior",l(-32),0,c(b));S(N,.48,.82,.48,0,.41,0,v.black)}const Fe=E("Señal de salida y punto de reunión",l(37),-1.15,c(-25));y(Fe,[0,0,0],[0,3,0],.045),w(Fe,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const Ge=E("Pabellón colindante blanco y rojo",0,-1.15,c(-53));Ge.userData.photoReference="CAFETERIA-R13";{const b=we("#d2d3d1",.87,.16),N=we("#51595c",.9),W=we("#a63039",.87),C=we("#303b42",.9);b.userData.senatiSurface="metal",S(Ge,l(100),8.6,c(5),0,4.3,0,b),S(Ge,l(100.2),.55,c(5.2),0,8.52,0,N);const k=new wn(x,N,29),ie=new cn;for(let $=0;$<29;$++)ie.position.set(0,.4+$*.28,c(2.525)),ie.scale.set(l(100),.025,.04),ie.updateMatrix(),k.setMatrixAt($,ie.matrix);k.instanceMatrix.needsUpdate=!0,Ge.add(k);for(let $=0;$<24;$++){const ae=-46+$*4,g=3.8+$*7%5*.82;S(Ge,l(2.8),.92,.045,l(ae),g,c(2.57),$%4===3?N:W)}for(let $=-46;$<49;$+=8)S(Ge,l(4.4),2.75,.055,l($),1.5,c(2.58),C),S(Ge,l(4.65),.15,.12,l($),2.94,c(2.64),N)}const Ke=E("Pabellón colindante del inicio");Ke.userData.photoReference="CAFETERIA-R13",Ke.userData.visualRevision="ACADEMIC-R21";{let P=function(oe,Ue,K,M,D,j,B,L,re,Q=!1){const Me=S(oe,l(K),M,c(D),l(j),B,c(L),re,Q);return Me.name=Ue,Me},O=function(oe,Ue,K,M,D,j,B){const L=new Lt;L.name=oe,L.userData.photoReference="CAFETERIA-R13",Ke.add(L);const re=(Ue+K)/2,Q=K-Ue,Me=D-M;z(oe+" · suelo de recepción",re,M+.8,Q,1.6,G,"tile"),P(L,"Muro posterior académico",Q,6.15,.25,re,2.35,D,j,!0),P(L,"Muro lateral académico",.23,6.15,Me,Ue,2.35,(M+D)/2,j,!0),P(L,"Muro lateral académico",.23,6.15,Me,K,2.35,(M+D)/2,j,!0),P(L,"Límite posterior de recepción",Q,2.7,.22,re,G+1.35,M+1.6,C,!0);for(const[it,pt]of[[Ue,B-.74],[B+.74,K]]){const tt=pt-it;P(L,"Paño inferior académico",tt,2.68,.24,(it+pt)/2,G+1.34,M,j,!0),P(L,"Zócalo oscuro",tt,.34,.055,(it+pt)/2,G+.17,M-.15,ie)}P(L,"Dintel entrada académica",1.48,.36,.25,B,G+2.51,M,W);for(const it of[B-.72,B+.72])P(L,"Marco entrada académica",.09,2.3,.1,it,G+1.15,M-.12,k);P(L,"Franja azul entre niveles",Q+.06,.29,.31,re,2.08,M-.045,W),P(L,"Volumen superior académico",Q,2.86,Me,re,3.77,(M+D)/2,j);const Oe=P(L,"Cubierta metálica inclinada académica",Q+.38,.16,Me+.55,re,5.35,(M+D)/2,ie);Oe.rotation.x=.028,P(L,"Alero oscuro frontal",Q+.4,.16,.43,re,5.47,M-.14,C);function He(it,pt,tt,zt){P(L,"Marco ventana académica",tt+.1,zt+.1,.08,it,pt,M-.15,k),P(L,"Vidrio oscuro académico",tt,zt,.035,it,pt,M-.207,v.glass);for(const Tt of[-tt/4,tt/4])P(L,"Montante de ventana",.05,zt,.055,it+Tt,pt,M-.24,k)}if(j===b)for(let it=Ue+1.8;it<K-1;it+=3)He(it,3.75,2.55,1.26),Math.abs(it-B)>2.2&&He(it,.84,2.55,1.28);else{He(Ue+2.15,3.14,1.65,3.28),P(L,"Sección vertical azul de edificio beige",.94,4.8,.3,Ue+.7,1.68,M-.04,W);for(let pt=Ue+4.25;pt<K-1.2;pt+=2.9)Math.abs(pt-B)>2.1&&He(pt,.85,2.48,1.25);const it=P(L,"Marquesina metálica corrugada",Q-3,.11,1,re+.85,1.77,M-.54,k);it.rotation.x=-.12;for(let pt=Ue+2;pt<K-.2;pt+=.25){const tt=P(L,"Nervadura marquesina",.04,.045,1.02,pt,1.83,M-.54,C);tt.rotation.x=-.12}}z(oe+" · descanso de acceso",B,M-.13,1.8,.56,G,"tile");const ot=M-.41-36.8;ee("Rampa de acceso · "+oe,B,36.8+ot/2,l(1.65),c(ot),-.96,G,Math.PI,-1.28);const je=new Lt;return je.name="Información · "+oe,je.position.set(l(B),G,c(M+.4)),je.userData.campusAction={kind:"info",title:oe,body:"Acceso de recepción recreado a partir de fotografías. Las aulas no visibles no se han reconstruido.",range:1.25,priority:-2},L.add(je),L},Ot=function(oe,Ue,K){const M=new Lt;M.name="Cactus columnar",M.position.set(l(oe),.15,c(Ue)),M.userData.photoReference="CAFETERIA-R13",X.add(M);const D=new dn(.067,.088,K,9),j=new Xe(D,g);j.position.y=K/2,j.castShadow=!0,M.add(j);for(const B of[-1,1]){const L=K*(B<0?.38:.58),re=B*.16;y(M,[0,L,0],[re,L+.04,0],.048,g),y(M,[re,L+.04,0],[re,L+.33,0],.048,g)}};const b=we("#e1e2dc",.94),N=we("#91877a",.96),W=we("#16447e",.9),C=we("#303b3f",.87),k=we("#788589",.65,.35),ie=we("#383e41",.92),$=we("#8a7c63",.96),ae=we("#496b3f",.94),g=we("#4b785b",.93),_=we("#cba64f",.92),T=we("#b3ada0",.97);for(const oe of[b,N,W,T])oe.userData.senatiSurface="concrete";k.userData.senatiSurface="metal";const G=-.72;{let mt=function(xt,Bt,Vt,sn,yn,Pn,ti=!1){const kn=ti?He:je,$n=(Rn,qe,kt,Wt,jt,ln,rn=!1,_n=0)=>{if(!(kt-qe<.001||jt-Wt<.001))return ti?Q(Rn,.23,jt-Wt,kt-qe,kn+_n,(Wt+jt)/2,(qe+kt)/2,ln,rn):Q(Rn,kt-qe,jt-Wt,.23,(qe+kt)/2,(Wt+jt)/2,kn+_n,ln,rn)};$n("Antepecho blanco médico",yn[0][0],Pn,xt,Vt,K,!ti&&xt<0),$n("Dintel blanco médico",yn[0][0],Pn,sn,Bt,K,!1);for(let Rn=0;Rn<yn.length;Rn++){const[qe,kt]=yn[Rn];Rn>0&&$n("Pilar blanco entre ventanas",yn[Rn-1][1],qe,Vt,sn,K,xt<0);const Wt=(jt,ln,rn,_n,Vn,ni=0)=>$n("Marco / cristal Servicio Médico",jt,ln,rn,_n,Vn,!1,ni);Wt(qe,kt,Vt,Vt+.055,D,-.035),Wt(qe,kt,sn-.055,sn,D,-.035);for(const jt of[qe,kt,(qe+kt)/2,qe+(kt-qe)*.25,qe+(kt-qe)*.75])Wt(jt-.027,jt+.027,Vt,sn,D,-.035);Wt(qe,kt,sn-.25,sn-.2,D,-.035),Wt(qe+.035,kt-.035,Vt+.05,sn-.05,j,.025),xt<0&&!ti&&Q("Colisión de ventanal médico",kt-qe,.04,.18,(qe+kt)/2,tt-.03,je,K,!0)}$n("Pilar extremo blanco",yn.at(-1)[1],Pn,Vt,sn,K,xt<0)},It=function(xt,Bt,Vt,sn,yn,Pn){var kt,Wt;const ti=document.createElement("canvas");ti.width=160,ti.height=40;const gn=ti.getContext("2d");gn.clearRect(0,0,160,40),gn.fillStyle="#fff",gn.font="bold 27px Arial",gn.textAlign="center",gn.textBaseline="middle",gn.fillText(xt,80,20,154);const kn=(Wt=(kt=gn.getImageData)==null?void 0:kt.call(gn,0,0,160,40))==null?void 0:Wt.data;if(!kn){const jt=S(oe,l(Bt),Vt,.022,l(sn),yn,c(Pn),D);jt.name=xt;return}const $n=[];for(let jt=0;jt<40;jt++){let ln=-1;for(let rn=0;rn<=160;rn++){const _n=rn<160&&kn[(jt*160+rn)*4+3]>125;_n&&ln<0&&(ln=rn),!_n&&ln>=0&&($n.push([ln,rn,jt]),ln=-1)}}if(!$n.length)return;const Rn=new wn(x,D,$n.length),qe=new cn;Rn.name="Letras metálicas 3D · "+xt;for(let jt=0;jt<$n.length;jt++){const[ln,rn,_n]=$n[jt];qe.position.set(l(sn+(80-(ln+rn)/2)*Bt/160),yn+(20-_n-.5)*Vt/40,c(Pn)),qe.scale.set(l((rn-ln)*Bt/160),Vt/40,.035),qe.updateMatrix(),Rn.setMatrixAt(jt,qe.matrix)}Rn.instanceMatrix.needsUpdate=!0,Rn.computeBoundingSphere(),Rn.castShadow=!0,oe.add(Rn)};const oe=new Lt;oe.name="Edificio académico blanco R21",oe.userData.photoReference="CAFETERIA-R13",oe.userData.visualRevision="MEDICAL-R23",Ke.add(oe);const Ue={left:-26.2,right:-8,front:32.12,back:49.8,passX:-28,passW:3.1,low:-1.15,landing:-.65,roof:2.12};oe.userData.dimensions=Ue;const K=we("#e4e4df",.94),M=we("#173766",.93),D=we("#b9baba",.48,.57),j=new Zn({color:"#798b90",roughness:.35,metalness:.08,transparent:!0,opacity:.7}),B=we("#9f3036",.88,.15),L=we("#b6b6ae",.88),re=we("#527a3b",.95);K.userData.senatiSurface="concrete",M.userData.senatiSurface="concrete",D.userData.senatiSurface="metal";const Q=(xt,Bt,Vt,sn,yn,Pn,ti,gn,kn=!1)=>P(oe,xt,Bt,Vt,sn,yn,Pn,ti,gn,kn),Me=(xt,Bt,Vt=.025,sn=D)=>y(oe,[l(xt[0]),xt[1],c(xt[2])],[l(Bt[0]),Bt[1],c(Bt[2])],Vt,sn),Oe=(xt,Bt,Vt,sn,yn)=>{const Pn=new Lt;return Pn.name=xt,Pn.position.set(l(Bt),Vt,c(sn)),Pn.userData.campusAction=yn,oe.add(Pn),Pn},{left:He,right:ot,front:je,back:it,low:pt,landing:tt,roof:zt}=Ue,Tt=(He+ot)/2,wt=-9.25,me=[[-25.45,-23],[-22.65,-20.2],[-19.85,-17.4],[-17.05,-14.6],[-14.25,-11.8]];Q("Muro azul institucional médico",.78,2.78,.28,-25.85,tt+1.39,je-.045,W,!0),mt(tt,2.02,.42,1.42,me,-10.95),Q("Pilar junto a puerta secundaria",.55,2.65,.25,-10.67,tt+1.325,je,K,!0),Q("Pilar extremo acceso secundario",.42,2.65,.25,-8.18,tt+1.325,je,K,!0),Q("Dintel puerta secundaria",2.05,.38,.25,wt,tt+2.46,je,K);for(const xt of[wt-.85,wt+.85])Q("Marco puerta secundaria",.075,2.25,.1,xt,tt+1.125,je-.13,D);Q("Zócalo negro médico",15.1,.2,.1,-18.65,tt+.1,je-.18,ie),Q("Franja azul entre niveles médico",ot-He+.12,.3,.46,Tt,2.08,je-.14,W),mt(2.23,5.28,3.04,4.6,[[-26.08,-23.35],[-22.98,-20.25],[-19.88,-17.15],[-16.78,-14.05],[-13.68,-10.95],[-10.58,-8.12]],ot),Q("Losa entre niveles",ot-He,.18,it-je,Tt,2.18,(it+je)/2,K),Q("Muro lateral este médico",.23,5.94,it-je,ot,(5.28+tt)/2,(it+je)/2,K,!0),Q("Muro posterior médico",ot-He,5.94,.24,Tt,(5.28+tt)/2,it,K,!0);for(const[xt,Bt]of[[je,34.45],[35.95,it]])Q("Muro lateral médico con vano real",.24,2.68,Bt-xt,He,tt+1.34,(xt+Bt)/2,K,!0);Q("Dintel puerta lateral Servicio Médico",.24,.45,1.5,He,tt+2.44,35.2,K);for(const xt of[34.45,35.95])Q("Marco puerta lateral médico",.09,2.2,.07,He-.12,tt+1.1,xt,D);mt(2.23,5.28,3.1,4.55,[[32.24,34.6],[35,37.5],[38,40.6]],it,!0);const _t=Q("Cubierta metálica azul Servicio Médico",ot-He+.45,.15,it-je+.48,Tt,5.34,(it+je)/2,M);_t.rotation.x=.012,Q("Alero superior oscuro médico",ot-He+.45,.13,.35,Tt,5.34,je-.2,M),Q("Volumen técnico posterior médico",5.8,1.04,4.2,-17.9,5.66,46.7,K),Q("Cubierta técnica posterior médico",6.02,.13,4.45,-17.9,6.24,46.7,M),Q("Aire acondicionado exterior médico",.82,.56,.29,-19.65,1.73,je-.22,K);const gt=new Xe(new dn(.2,.2,.035,20),C);gt.rotation.x=Math.PI/2,gt.position.set(l(-19.65),1.73,c(je-.39)),oe.add(gt);const ct=a.getObjectByName("Isotipo SENATI en relieve"),Nt=a.getObjectByName("Marca azul del isotipo");for(const[xt,Bt]of[[ct,je-.21],[Nt,je-.255]])if(xt){const Vt=xt.clone();Vt.name="Isotipo SENATI Servicio Médico",Vt.rotation.set(0,Math.PI,0),Vt.scale.set(.4,.4,.4),Vt.position.set(l(-25.85),1.72,c(Bt)),oe.add(Vt)}It("SENATI",.64,.21,-25.85,1.31,je-.23),It("Servicio",.7,.23,-25.85,.86,je-.23),It("Médico",.65,.23,-25.85,.6,je-.23);const Jt=-29.55,Xt=-26.33,$t=Xt-Jt,Qt=(Jt+Xt)/2;Q("Losa de unión terraza existente",$t,.24,5.9,Qt,zt-.12,34.95,L),Q("Viga azul continua del pasadizo",$t,.48,.33,Qt,zt-.34,32.1,W),Q("Muro blanco lateral del pasadizo",.22,2.45,7.55,Jt,tt+1.225,36.15,K,!0),Q("Zócalo oscuro del pasadizo",.07,.16,7.55,Jt+.14,tt+.08,36.15,ie);for(const xt of[33.4,35.4,37])Q("Luminaria interior Servicio Médico",.72,.045,.18,Qt,1.85,xt,K);for(const xt of[32.03,37.87]){for(const Bt of[.26,.57,1.02])Me([-29.65,zt+Bt,xt],[He,zt+Bt,xt]);for(const Bt of[-28.9,-27.5,He])Me([Bt,zt,xt],[Bt,zt+1.03,xt])}z("Pasadizo cubierto Servicio Médico R23",Qt,36.1,$t-.24,8.82,tt,"tile");const an=E("Escalera Servicio Médico R23",l(Qt),0,c(31.05));an.userData.photoReference="CAFETERIA-R13",an.rotation.y=Math.PI;const vn=c(1.3),qn=l(2.75),fi=(tt-pt)/3;for(let xt=0;xt<3;xt++){const Bt=(xt+1)*fi,Vt=S(an,qn,Bt,vn/3,0,pt+Bt/2,vn/2-(xt+.5)*vn/3,L);Vt.name="Peldaño médico "+(xt+1);const sn=S(an,qn,.095,.024,0,pt+Bt-.047,vn/2-xt*vn/3-.008,_);sn.name="Contrahuella ocre médico"}f.push({stairs:!0,stepCount:3,x:l(Qt),z:c(31.05),rot:Math.PI,w:qn,run:vn,low:pt,high:tt});for(const xt of[-1,1]){const Bt=xt*(qn/2+.1),Vt=new Xe(as(.18,vn,pt+.56,tt+.56,pt-.08,pt-.08),W);Vt.name="Murete azul macizo Servicio Médico",Vt.position.x=Bt,Vt.castShadow=Vt.receiveShadow=!0,an.add(Vt);const sn=l(Qt)-Bt;d.push({x0:sn-.09,x1:sn+.09,z0:c(30.4),z1:c(31.7)})}z("Camino adoquinado Servicio Médico R23",Qt,29.92,2.8,.96,pt,"brick");const di=new Xe(as(l(2.6),c(1.9),pt,tt,pt-.12,pt-.12),L);di.name="Rampa posterior del pasadizo R23",di.position.set(l(Qt),0,c(41.45)),oe.add(di),f.push({ramp:!0,x:l(Qt),z:c(41.45),rot:0,w:l(2.6),run:c(1.9),low:pt,high:tt});const xe=-9.25;z("Acceso alternativo médico",xe,29,1.75,2.8,pt,"concrete"),ee("Rampa de acceso · Edificio académico blanco R21",xe,30.7,l(1.55),c(2.2),pt,tt,Math.PI,-1.28),z("Descanso entrada alternativa médica",xe,32,1.68,.44,tt,"tile"),z("Interior provisional Servicio Médico",Tt,37.2,ot-He-.35,10.15,tt,"tile"),z("Umbral lateral Servicio Médico",He,35.2,.9,1.46,tt,"tile"),Q("Tabique consultorio provisional",.16,2.65,3,-19.9,tt+1.325,37.9,K,!0),Q("Tabique posterior recepción médica",ot-He-.35,2.65,.2,Tt,tt+1.325,42,K,!0),Q("Mostrador médico",1.55,1.02,.55,-23.1,tt+.51,37.75,W,!0),Q("Cubierta mostrador",1.65,.08,.68,-23.1,tt+1.06,37.75,K),Q("Camilla provisional",.75,.68,1.88,-17.7,tt+.34,38.6,D,!0),Q("Colchón camilla",.78,.15,1.9,-17.7,tt+.755,38.6,K),Q("Escritorio consultorio",1.3,.76,.64,-15.6,tt+.38,39.3,L,!0),Q("Armario médico",.8,1.85,.42,-13.5,tt+.925,41.65,K,!0);for(const xt of[-24.7,-23.9,-23.1]){Q("Asiento de sala de espera",.48,.11,.49,xt,tt+.45,33.1,M,!0),Q("Respaldo sala de espera",.48,.48,.08,xt,tt+.72,32.87,M);for(const Bt of[-.17,.17])Q("Pata asiento",.055,.4,.055,xt+Bt,tt+.2,33.1,D);Oe("Asiento médico "+xt,xt,tt,33.1,{kind:"chair",title:"Sentarse · Servicio Médico",seatTop:tt+.5,yaw:0,range:1.4,priority:1})}const Ae=new Lt;Ae.name="NPC atención Servicio Médico",Ae.userData.photoReference="CAFETERIA-R13",Ae.position.set(l(-23.1),tt,c(38.35)),oe.add(Ae),S(Ae,.38,.55,.23,0,1.1,0,K);const lt=new Xe(new li(.15,12,8),we("#b68e71",.9));lt.position.y=1.51,Ae.add(lt);for(const xt of[-1,1])S(Ae,.15,.74,.18,xt*.1,.4,0,M),S(Ae,.12,.47,.14,xt*.26,1.06,0,K);Oe("Información Servicio Médico",-23.1,tt,37,{kind:"info",title:"Servicio Médico · orientación",body:"Recepción virtual. En una emergencia real, avisa al personal del campus o a los servicios de emergencia. El interior es una propuesta del videojuego.",range:1.6,priority:2}),Oe("Edificio académico blanco R21",xe,tt,32.5,{kind:"info",title:"Edificio académico blanco R21",body:"Servicio Médico · acceso alternativo y recepción virtual.",range:1.25,priority:-2});for(const[xt,Bt]of[[-25.9,-10.5],[-32.15,-30]]){z("Jardín Servicio Médico R23",(xt+Bt)/2,31.2,Bt-xt,1.16,-1,"grass");for(const Vt of[xt,Bt])Q("Bordillo jardín médico",.085,.15,1.2,Vt,-1.075,31.2,_);for(let Vt=xt+.15;Vt<Bt;Vt+=1.45)Q("Poste blanco jardín médico",.037,.44,.037,Vt,-.78,30.62,K);Me([xt+.12,-.66,30.62],[Bt-.12,-.66,30.62],.009,K),Me([xt+.12,-.82,30.62],[Bt-.12,-.82,30.62],.009,K)}const Mt=E("Árbol cónico Servicio Médico R23",l(-20.3),-1,c(31.22));Mt.userData.photoReference="CAFETERIA-R13",y(Mt,[0,0,0],[0,4.25,0],.095,v.trunk);const Ct=new wn(m,re,125),Pt=new cn;for(let xt=0;xt<125;xt++){const Bt=(xt+.5)/125,Vt=xt*2.399963,sn=(.62*(1-Bt)+.09)*(.35+.65*(xt*19%31)/31);Pt.position.set(Math.cos(Vt)*sn,.35+Bt*3.85,Math.sin(Vt)*sn);const yn=.24*(1-Bt)+.08;Pt.scale.set(yn*1.4,yn*1.55,yn*1.25),Pt.rotation.set(0,Vt,xt*.11),Pt.updateMatrix(),Ct.setMatrixAt(xt,Pt.matrix)}Ct.instanceMatrix.needsUpdate=!0,Ct.computeBoundingSphere(),Ct.castShadow=!0,Mt.add(Ct),d.push({x0:l(-20.3)-.12,x1:l(-20.3)+.12,z0:c(31.22)-.12,z1:c(31.22)+.12});const Ut=-31.3,Gt=31.35;Q("Base gabinete contra incendios médico",.88,.19,.67,Ut,-.99,Gt,L,!0),Q("Gabinete rojo Servicio Médico",.79,.96,.24,Ut,-.13,Gt,B,!0);for(const xt of[Ut-.33,Ut+.33])Q("Soporte gabinete rojo",.065,.54,.065,xt,-.625,Gt,B);Me([Ut-.52,-.91,Gt],[Ut-.52,.7,Gt],.04,B),Me([Ut-.63,.65,Gt],[Ut-.41,.65,Gt],.046,B),Oe("Gabinete médico información",Ut,-1.15,Gt-.55,{kind:"info",title:"Gabinete contra incendios",body:"Equipo de protección. No manipular sin capacitación ni autorización.",range:1.4});const xn=-30.4,Mn=30;for(const xt of[xn-.34,xn+.34])Q("Soporte panel orientación",.045,1.4,.045,xt,-.45,Mn,D);Q("Panel orientación médico",.74,1,.07,xn,-.24,Mn,K,!0),Q("Cubierta blanca panel orientación",.9,.075,.23,xn,.3,Mn,K);const Tn=w(oe,`SENATI
ORIENTACIÓN
↑ SERVICIO MÉDICO`,l(.7),.9,l(xn),-.24,c(Mn-.05),"#174a98",Math.PI);Tn.name="Panel institucional de orientación R23",Oe("Panel mapa Servicio Médico",xn,-1.15,Mn-.55,{kind:"info",title:"Orientación · Servicio Médico",body:"Estás junto al corredor inferior y la vía lateral. Servicio Médico: sube las tres gradas. Corredor académico: continúa a la derecha. Consulta el minimapa del campus.",range:1.55,priority:1})}O("Edificio académico beige R21",-6.8,18,39.7,49.8,N,5.3),z("Vereda longitudinal académica R21",4.9,36.15,26.6,1.3,-.96,"brick");for(const oe of[5.3])z("Senda de acceso a edificio R21",oe,33.65,1.72,3.7,-.96,"concrete");const X=E("Jardín árido junto a la pirámide R21");X.userData.photoReference="CAFETERIA-R13";const U=-27.55,te=21,ve=2.65,Te=1.25;P(X,"Jardinera árida de piedra",ve,.12,Te,U,.06,te,T,!0),P(X,"Tierra jardín árido",ve-.12,.025,Te-.12,U,.127,te,$);for(const oe of[te-Te/2,te+Te/2])P(X,"Borde amarillo jardín árido",ve,.15,.1,U,.075,oe,_);for(const oe of[U-ve/2,U+ve/2])P(X,"Borde amarillo jardín árido",.1,.15,Te,oe,.075,te,_);const Ve=new cn,rt=new wn(new cr(1,0),T,170);rt.name="Piedras ornamentales instanciadas";for(let oe=0;oe<170;oe++){const Ue=U-ve*.45+ve*.9*(oe*71%173)/173,K=te-Te*.4+Te*.8*(oe*43%179)/179;Ve.position.set(l(Ue),.16,c(K)),Ve.scale.set(.035+oe%4*.013,.025+oe%3*.008,.04+oe%5*.009),Ve.rotation.set(oe*.42,oe*.87,0),Ve.updateMatrix(),rt.setMatrixAt(oe,Ve.matrix)}rt.instanceMatrix.needsUpdate=!0,rt.computeBoundingSphere(),X.add(rt),Ot(U-.8,te+.12,1.22),Ot(U+.18,te-.3,1.55),Ot(U+.94,te+.16,1.03);for(const[oe,Ue]of[[U-.3,te+.28],[U+.55,te+.27]]){const K=new Lt;K.name="Agave jardín árido",K.position.set(l(oe),.15,c(Ue)),K.userData.photoReference="CAFETERIA-R13",X.add(K);for(let M=0;M<9;M++){const D=M*2.399963,j=[-.06,0,0,.06,0,0,.065,.22,.23,0,.6,.43,-.065,.22,.23],B=new Kt;B.setAttribute("position",new Ft(j,3)),B.setIndex([0,1,2,0,2,4,4,2,3]),B.computeVertexNormals();const L=new Xe(B,new fn({color:"#3f6654",roughness:.93,side:on}));L.rotation.y=D,K.add(L)}}const vt=new Xe(new dn(.18,.13,.27,12),b);vt.position.set(l(U-.18),.28,c(te-.32)),X.add(vt);const st=new fn({color:"#dfddd0",roughness:.58,emissive:"#ffdeaa",emissiveIntensity:0});for(const oe of[-15,-3,9,21,31]){const Ue=oe===31?31.85:23.03,K=oe===31?-1.15:-.96,M=E("Poste rojo con luminaria",l(oe),K,c(Ue));M.userData.photoReference="CAFETERIA-R13";const D=we("#874438",.89,.12),j=new xl([new J(0,0,0),new J(0,4,0),new J(0,4.85,.16),new J(0,5.35,.85),new J(0,5.48,1.3)]),B=new Xe(new ro(j,22,.047,7,!1),D);B.castShadow=!0,M.add(B),S(M,.24,.14,.24,0,.07,0,k),S(M,.2,.105,.38,0,5.45,1.34,ie),S(M,.16,.025,.29,0,5.39,1.34,st)}const Ht=[];for(const oe of[-26,-12,2]){const K=a.children.filter(j=>/Árbol de tronco blanqueado|Palmera de tronco blanqueado/.test(j.name)).find(j=>Math.abs(j.position.x-l(oe))<.1&&Math.abs(j.position.z-c(34.2))<.1);if(!K||K.name.includes("Palmera"))continue;const M=new Lt;M.userData.photoReference="CAFETERIA-R13",M.position.y=4,K.add(M),Ht.push(M);const D=new wn(m,ae,42);for(let j=0;j<42;j++){const B=j*2.399963,L=1.45*Math.sqrt((j+.5)/42);Ve.position.set(Math.cos(B)*L,.15+Math.sin(j*2.1)*.33,Math.sin(B)*L),Ve.scale.set(.44,.22,.38),Ve.rotation.set(j*.1,B,0),Ve.updateMatrix(),D.setMatrixAt(j,Ve.matrix)}D.instanceMatrix.needsUpdate=!0,D.computeBoundingSphere(),D.castShadow=!0,M.add(D)}for(const[oe,Ue]of[[7.4,34.2]]){const K=E("Árbol cónico académico R21",l(oe),-1,c(Ue));K.userData.photoReference="CAFETERIA-R13",y(K,[0,0,0],[0,3.9,0],.1,v.trunk);for(let M=0;M<6;M++){const D=new Xe(new cs(.67-M*.078,1.1,9),ae);D.position.y=1.1+M*.54,D.castShadow=!0,K.add(D)}}const he=E("Relieve distante vía lateral R21",l(195),-1.3,0);he.userData.visualOnly=!0;const nt=[],ft=[];for(let oe=0;oe<=72;oe++){const Ue=-100+oe*200/72,K=11+4.8*Math.sin(oe*.16)+2.4*Math.cos(oe*.35)+1.1*Math.sin(oe*.81);if(nt.push(0,0,c(Ue),l(6+2*Math.sin(oe*.3)),Math.max(4,K),c(Ue)),oe<72){const M=oe*2;ft.push(M,M+1,M+2,M+1,M+3,M+2)}}const Qe=new Kt;Qe.setAttribute("position",new Ft(nt,3)),Qe.setIndex(ft),Qe.computeVertexNormals(),he.add(new Xe(Qe,new fn({color:"#96979a",roughness:1,side:on})));const ht=E("NPC vía académica R21",l(-4.5),-.96,c(36.15));ht.userData.photoReference="CAFETERIA-R13",S(ht,.38,.52,.24,0,1.1,0,W);const Ze=new Xe(new li(.16,12,8),we("#b98b6e",.9));Ze.position.y=1.51,ht.add(Ze);const bt=[];for(const oe of[-1,1]){const Ue=new Lt;Ue.userData.photoReference="CAFETERIA-R13",Ue.position.set(oe*.105,.85,0),ht.add(Ue),S(Ue,.17,.7,.19,0,-.35,0,C),S(Ue,.18,.11,.25,0,-.75,.03,ie),bt.push(Ue)}let $e=null,ye=-1/0;at.userData.animate=oe=>{var K,M,D;const Ue=oe*.001;if(!$e&&oe-ye>1e3){let j=a;for(;j.parent;)j=j.parent;$e=j.getObjectByName("Cielo atmosférico · solo visual"),ye=oe}st.emissiveIntensity=(((D=(M=(K=$e==null?void 0:$e.material)==null?void 0:K.uniforms)==null?void 0:M.night)==null?void 0:D.value)||0)*1.8,ht.position.x=l(-4.5+2.3*Math.sin(Ue*.38)),ht.rotation.y=Math.cos(Ue*.38)>0?Math.PI/2:-Math.PI/2,bt[0].rotation.x=.29*Math.sin(Ue*6),bt[1].rotation.x=-bt[0].rotation.x;for(let j=0;j<Ht.length;j++)Ht[j].rotation.z=.013*Math.sin(Ue*1.1+j)}}{const b=a.userData.tickCafeR16;a.userData.tickCafeR16=(N,W)=>{var C,k;b==null||b(N,W),(k=(C=ce.userData).animate)==null||k.call(C,N)}}{const b=a.userData.tickCafeR16;a.userData.tickCafeR16=(N,W)=>{var C,k;b==null||b(N,W),(k=(C=at.userData).animate)==null||k.call(C,N)}}I2({root:a,X:l,Z:c,group:E,box:S,beam:y,surface:z,mat:we,board:w,collisions:d,leafGeo:m,boxGeo:x,M:v});const yt={left:l(-102),right:l(65),back:c(-44),front:c(59.5)},At=[{n:1,x:l(Ie),z:c(29),time:"00:00"},{n:2,x:l(Ie),z:c(21),time:"00:24"},{n:3,x:l(-39),z:c(8),time:"00:51"},{n:4,x:l(-39),z:c(-8),time:"01:12"},{n:5,x:l(0),z:c(-25),time:"02:03"},{n:6,x:l(42),z:c(-21),time:"03:18"},{n:7,x:l(33),z:c(29),time:"04:54"}];function V(b,N,W){const C=N-b.x,k=W-b.z;return{x:Math.cos(b.rot)*C-Math.sin(b.rot)*k,z:Math.sin(b.rot)*C+Math.cos(b.rot)*k}}function R(b,N){for(const C of f.filter(k=>k.ramp||k.stairs)){const k=V(C,b,N);if(Math.abs(k.x)<=C.w/2+.025&&Math.abs(k.z)<=C.run/2+.025){const ie=L2((C.run/2-k.z)/C.run,0,1);return C.low+(C.high-C.low)*(C.stepCount?Math.max(0,Math.min(C.stepCount,Math.ceil(ie*C.stepCount-1e-8)))/C.stepCount:ie)}}let W=-1.15;for(const C of f)C.ramp||C.stairs||b>=C.x0&&b<=C.x1&&N>=C.z0&&N<=C.z1&&(W=Math.max(W,C.y));return W}function de(b,N,W=.18){const{x:C,z:k}=N;if(C<yt.left+W||C>yt.right-W||k<yt.back+W||k>yt.front-W)return!1;const ie=C>=l(-56)+W&&C<=l(65)-W&&k>=c(-44)+W&&k<=c(43)-W,$=C<=l(-49)+W&&C>=l(-102)+W&&k>=c(9)+W&&k<=c(59.5)-W;return!ie&&!$||d.some(ae=>C>ae.x0-W&&C<ae.x1+W&&k>ae.z0-W&&k<ae.z1+W)?!1:Math.abs(R(C,k)-R(b.x,b.z))<=.3}const H=new Map;a.updateWorldMatrix(!0,!0);const ge=a.matrixWorld.clone().invert();a.traverse(b=>{var W;if(!b.isMesh||!b.geometry.parameters||b.material.map||Array.isArray(b.material)||((W=b.parent)==null?void 0:W.userData.photoReference)==="CAFETERIA-R13")return;const N=JSON.stringify(b.geometry.parameters)+"/"+b.geometry.type+"/"+b.material.uuid;H.has(N)||H.set(N,[]),H.get(N).push(b)});for(const b of H.values()){if(b.length<3)continue;const N=b[0],W=new wn(N.geometry,N.material,b.length);W.name="Mobiliario exterior repetido",W.castShadow=b.some(C=>C.castShadow),W.receiveShadow=!0,b.forEach((C,k)=>{W.setMatrixAt(k,ge.clone().multiply(C.matrixWorld)),C.removeFromParent()}),W.instanceMatrix.needsUpdate=!0,a.add(W)}return{root:a,bounds:yt,route:At,collisions:d,heightAt:R,canWalk:de,inventory:p,rearAtrium:Ne}}const Qi=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1,reflections:!1,particles:0,post:!1,ao:!1,bloom:!1,msaa:0}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:2048,enabled:!0,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:23e5,bump:!0,reflections:!0,particles:100,post:!1,ao:!1,bloom:!1,msaa:2}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:3072,enabled:!0,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:36e5,bump:!0,reflections:!0,particles:180,post:!0,ao:!0,bloom:!1,msaa:2}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0,reflections:!0,particles:320,post:!0,ao:!0,bloom:!0,msaa:4})});function du(i,e="alto"){return Object.hasOwn(Qi,i)?i:Object.hasOwn(Qi,e)?e:"alto"}function z2(i,e,t,n,s=1){return Math.max(.55,Math.min(e,i.dpr,Math.sqrt(i.pixels/Math.max(1,t*n)))*Math.max(.65,Math.min(1,s)))}function N2(i,e){return e<48?Math.max(.65,i-.1):e<54?Math.max(.65,i-.05):e>=59?Math.min(1,i+.025):i}const Ka=Object.freeze({day:{sky:13889023,ground:11314074,hemi:1.48,sun:2.28,fill:.36,sunColor:16774630,environment:1.18},sunset:{sky:15841680,ground:9269353,hemi:1.15,sun:1.68,fill:.4,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1582915,ground:5464445,hemi:.75,sun:.24,fill:.42,sunColor:10863862,environment:.32}}),F2=Object.freeze(["shadows","reflections","particles","post","ao","bloom"]);function pu(i={}){const e={};for(const t of F2)typeof(i==null?void 0:i[t])=="boolean"&&(e[t]=i[t]);return typeof(i==null?void 0:i.resolution)=="number"&&Number.isFinite(i.resolution)&&(e.resolution=Math.max(.65,Math.min(1,i.resolution))),typeof(i==null?void 0:i.cycle)=="number"&&Number.isFinite(i.cycle)&&(e.cycle=Math.max(60,Math.min(1800,i.cycle))),e}function ao(i,e={}){const t=Qi[du(i)],n=pu(e);return{shadows:n.shadows??t.enabled,reflections:n.reflections??t.reflections,particles:n.particles===!1?0:n.particles===!0?Math.max(100,t.particles):t.particles,post:n.post??t.post,ao:n.ao??t.ao,bloom:n.bloom??t.bloom,resolution:n.resolution??1,cycle:n.cycle??360}}function O2(i={}){return{exposure:Math.max(.65,Math.min(1.65,Number.isFinite(i.exposure)?i.exposure:1)),fov:Math.max(32,Math.min(85,Number.isFinite(i.fov)?i.fov:55)),hideParticles:i.hideParticles===!0}}const Ph=360;function B2(i,e=Ph){e=Math.max(60,Number(e)||Ph);const t=(i%e+e)%e/e*4,n=Math.floor(t),s=t-n,r=["day","sunset","night","sunset"];return{from:r[n],to:r[(n+1)%4],mix:s*s*(3-2*s)}}const Dh={rain:["#60788d","#adbfce","#c0cbd3"],day:["#4b9cec","#d3edff","#f4f9ff"],sunset:["#7967ab","#f3bb83","#ffe0b3"],night:["#111c43","#263f66","#667c9b"]};function Ac(i){return{...Ka[i]||Ka.day,hemiColor:i==="night"?11192056:11917055,palette:Dh[i]||Dh.day,night:i==="night"?1:0,cloudAmount:i==="rain"?.96:i==="night"?.27:.69}}function ed(i,e,t){const n=(o,a)=>o+(a-o)*t,s=(o,a)=>new Rt(o).lerp(new Rt(a),t),r={};for(const o of["hemi","sun","fill","environment","night","cloudAmount"])r[o]=n(i[o],e[o]);for(const o of["sky","ground","hemiColor","sunColor"])r[o]=s(i[o],e[o]);return r.palette=i.palette.map((o,a)=>s(o,e.palette[a])),r}function Qa(i,e,t){var h,u;const{scene:n,hemi:s,sun:r,fill:o}=i;e.currentClimate=t,(h=n.background)!=null&&h.isColor?n.background.set(t.sky):n.background=new Rt(t.sky),(u=n.fog)==null||u.color.copy(n.background);const a=e.preview?0:e.interiorBlend||0;if(s&&(s.intensity=t.hemi+(Math.max(.95,t.hemi)-t.hemi)*a,s.groundColor.set(t.ground),s.color.set(t.hemiColor)),r&&(r.color.set(t.sunColor),r.intensity=t.sun),o&&(o.intensity=t.fill+.16*a),n.environmentIntensity=e.environmentBase*t.environment,e.sky){e.sky.visible=!e.preview;const l=e.sky.material.uniforms;for(const[c,d]of["zenith","horizon","cloud"].entries())l[d].value.set(t.palette[c]);l.night.value=t.night,l.cloudAmount.value=t.cloudAmount}}function k2(i,e,t){var o;const{from:n,to:s,mix:r}=B2(t,(o=e.features)==null?void 0:o.cycle);Qa(i,e,ed(Ac(n),Ac(s),r))}function V2(i=320){const e=new Kt,t=new Float32Array(i*6),n=[];let s=71;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296);for(let h=0;h<i;h++)n.push([(r()-.5)*24,r()*12,(r()-.5)*24,7+r()*4]);e.setAttribute("position",new Bn(t,3).setUsage(pf)),e.setDrawRange(0,i*2);const o=new Us({color:12049407,transparent:!0,opacity:.28,depthWrite:!1}),a=new mr(e,o);return a.name="Lluvia visual de sesión",a.frustumCulled=!1,a.visible=!1,a.userData.visualOnly=!0,{mesh:a,update(h,u,l=i){a.position.set(u.x,u.y-3,u.z);const c=Math.min(i,l);e.setDrawRange(0,c*2);for(let d=0;d<c;d++){const f=n[d];f[1]-=f[3]*Math.min(.05,Math.max(0,h)),f[1]<0&&(f[1]+=12);const p=d*6;t.set([f[0],f[1],f[2],f[0]+.055,f[1]+.36,f[2]+.035],p)}e.attributes.position.needsUpdate=!0},dispose(){a.removeFromParent(),e.dispose(),o.dispose()}}}function G2(i=64){const e=new Kt,t=new Float32Array(i*3);for(let r=0;r<i;r++){const o=r*2.399963,a=4+r%17*.78;t.set([Math.cos(o)*a,r%11*.6,Math.sin(o)*a],r*3)}e.setAttribute("position",new Bn(t,3));const n=new eu({color:16769968,size:.045,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0}),s=new Cf(e,n);return s.name="Partículas ambientales · solo visual",s.userData.visualOnly=!0,s.frustumCulled=!1,s.visible=!1,{mesh:s,update(r,o,a){s.position.set(o.x,o.y-3+Math.sin(r*4e-4)*.4,o.z),s.rotation.y=r*35e-6,e.setDrawRange(0,Math.min(i,a))}}}function H2(){const i=new En({uniforms:{zenith:{value:new Rt("#4b9cec")},horizon:{value:new Rt("#d3edff")},cloud:{value:new Rt("#f4f9ff")},time:{value:0},night:{value:0},cloudAmount:{value:.7}},vertexShader:`varying vec3 vDirection;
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
   }`,side:Fn,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),e=new Xe(new _i(1,1,1),i);return e.name="Cielo atmosférico · solo visual",e.scale.setScalar(450),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.visualRevision="R6.1-CAMPUS",e}function W2(i,e){const t=Math.max(6,Math.min(180,Number(e)||56));return i?{left:-t,right:t,top:t,bottom:-t,near:.2,far:35}:{left:-t,right:t,top:t*.83,bottom:-t*.83,near:1,far:t*3.6}}class X2 extends Ef{constructor(){super();const e=new _i;e.deleteAttribute("uv");const t=new fn({side:Fn}),n=new fn,s=new oo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Xe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new wn(e,n,6),a=new cn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const h=new Xe(e,nr(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const u=new Xe(e,nr(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const l=new Xe(e,nr(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);const c=new Xe(e,nr(43));c.position.set(-.462,8.89,14.52),c.scale.set(4.38,5.441,.088),this.add(c);const d=new Xe(e,nr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const f=new Xe(e,nr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function nr(i){return new kf({color:0,emissive:16777215,emissiveIntensity:i})}const na=new J(Math.cos(48*Math.PI/180)*Math.sin(46*Math.PI/180),Math.sin(48*Math.PI/180),Math.cos(48*Math.PI/180)*Math.cos(46*Math.PI/180)).normalize();let qi=null;function q2(){if(qi)return qi;const i=512,e=256,t=new Float32Array(i*e*4);for(let n=0;n<e;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,o=(n+.5)/e,a=Math.PI*o,h=(r-.5)*2*Math.PI,u=Math.cos(a),l=Math.sin(a)*Math.cos(h),c=Math.sin(a)*Math.sin(h),d=Math.exp(-Math.abs(u)*5),f=Math.max(0,l*na.x+u*na.y+c*na.z),p=24*Math.pow(f,1800)+1.7*Math.pow(f,48),v=(n*i+s)*4,x=u>0;t.set([(x?.32+.42*d:.19)+p,(x?.57+.26*d:.17)+p*.89,(x?.98+.04*d:.14)+p*.73,1],v)}return qi=new Mr(t,i,e,Qn,gi),qi.mapping=Wr,qi.colorSpace=fs,qi.minFilter=qi.magFilter=ui,qi.needsUpdate=!0,qi}function j2(i,e=!1){const t=new $a(i);let n;try{return e?(n=new X2,t.fromScene(n,.05)):t.fromEquirectangular(q2())}finally{n==null||n.dispose(),t.dispose()}}function td(i,e,t,n=!1){var s;if(!e.sky){const r=H2();i.add(r),e.sky=r}e.sky.visible=!n,n||(i.fog||(i.fog=new dl(13623541,.0028)),i.fog.isFogExp2&&(i.fog.density=t==="rain"?.005:t==="night"?.0032:.0016),i.fog.color.copy((s=i.background)!=null&&s.isColor?i.background:new Rt(13889023)))}function Y2(i,e,t){if(!i)return;e?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(na).multiplyScalar(Math.max(65,t*1.65)),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,W2(e,t)),n.updateProjectionMatrix(),i.shadow.bias=-3e-4,i.shadow.normalBias=.028,i.shadow.radius=2.5,i.shadow.needsUpdate=!0}const Rs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ns{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Z2=new _l(-1,1,1,-1,0,1);class J2 extends Kt{constructor(){super(),this.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ft([0,2,0,0,2,0],2))}}const $2=new J2;class Sl{constructor(e){this._mesh=new Xe($2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Z2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class K2 extends Ns{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof En?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=wi.clone(e.uniforms),this.material=new En({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Sl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ih extends Ns{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Q2 extends Ns{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ex{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ye);this._width=n.width,this._height=n.height,t=new Jn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new K2(Rs),this.copyPass.material.blending=zn,this.clock=new Xf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ih!==void 0&&(o instanceof Ih?n=!0:o instanceof Q2&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ye);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class tx extends Ns{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Rt}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const qo={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ye},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new tn},cameraProjectionMatrixInverse:{value:new tn},cameraWorldMatrix:{value:new tn},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new J(-1,-1,-1)},sceneBoxMax:{value:new J(1,1,1)}},vertexShader:`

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
		}`};function nx(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=ix(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=t[o],h=2*Math.PI*a/n,u=new J(Math.cos(h),Math.sin(h),0).normalize();s[o*4]=(u.x*.5+.5)*255,s[o*4+1]=(u.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new Mr(s,e,e);return r.wrapS=Wn,r.wrapT=Wn,r.needsUpdate=!0,r}function ix(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}const Yo={defines:{SAMPLES:16,SAMPLE_VECTORS:nd(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ye},cameraProjectionMatrixInverse:{value:new tn},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function nd(i,e,t){const n=sx(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function sx(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new J(Math.cos(r),Math.sin(r),o))}return n}class rx{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,h=Math.floor(e+a),u=Math.floor(t+a),l=(3-Math.sqrt(3))/6,c=(h+u)*l,d=h-c,f=u-c,p=e-d,v=t-f;let x,m;p>v?(x=1,m=0):(x=0,m=1);const S=p-x+l,E=v-m+l,y=p-1+2*l,F=v-1+2*l,I=h&255,q=u&255,z=this.perm[I+this.perm[q]]%12,w=this.perm[I+x+this.perm[q+m]]%12,A=this.perm[I+1+this.perm[q+1]]%12;let Y=.5-p*p-v*v;Y<0?n=0:(Y*=Y,n=Y*Y*this._dot(this.grad3[z],p,v));let ee=.5-S*S-E*E;ee<0?s=0:(ee*=ee,s=ee*ee*this._dot(this.grad3[w],S,E));let se=.5-y*y-F*F;return se<0?r=0:(se*=se,r=se*se*this._dot(this.grad3[A],y,F)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a;const u=(e+t+n)*.3333333333333333,l=Math.floor(e+u),c=Math.floor(t+u),d=Math.floor(n+u),f=1/6,p=(l+c+d)*f,v=l-p,x=c-p,m=d-p,S=e-v,E=t-x,y=n-m;let F,I,q,z,w,A;S>=E?E>=y?(F=1,I=0,q=0,z=1,w=1,A=0):S>=y?(F=1,I=0,q=0,z=1,w=0,A=1):(F=0,I=0,q=1,z=1,w=0,A=1):E<y?(F=0,I=0,q=1,z=0,w=1,A=1):S<y?(F=0,I=1,q=0,z=0,w=1,A=1):(F=0,I=1,q=0,z=1,w=1,A=0);const Y=S-F+f,ee=E-I+f,se=y-q+f,fe=S-z+2*f,le=E-w+2*f,_e=y-A+2*f,Be=S-1+3*f,pe=E-1+3*f,Re=y-1+3*f,ze=l&255,Je=c&255,Ie=d&255,We=this.perm[ze+this.perm[Je+this.perm[Ie]]]%12,at=this.perm[ze+F+this.perm[Je+I+this.perm[Ie+q]]]%12,De=this.perm[ze+z+this.perm[Je+w+this.perm[Ie+A]]]%12,ce=this.perm[ze+1+this.perm[Je+1+this.perm[Ie+1]]]%12;let ue=.6-S*S-E*E-y*y;ue<0?s=0:(ue*=ue,s=ue*ue*this._dot3(this.grad3[We],S,E,y));let Le=.6-Y*Y-ee*ee-se*se;Le<0?r=0:(Le*=Le,r=Le*Le*this._dot3(this.grad3[at],Y,ee,se));let Se=.6-fe*fe-le*le-_e*_e;Se<0?o=0:(Se*=Se,o=Se*Se*this._dot3(this.grad3[De],fe,le,_e));let Ce=.6-Be*Be-pe*pe-Re*Re;return Ce<0?a=0:(Ce*=Ce,a=Ce*Ce*this._dot3(this.grad3[ce],Be,pe,Re)),32*(s+r+o+a)}noise4d(e,t,n,s){const r=this.grad4,o=this.simplex,a=this.perm,h=(Math.sqrt(5)-1)/4,u=(5-Math.sqrt(5))/20;let l,c,d,f,p;const v=(e+t+n+s)*h,x=Math.floor(e+v),m=Math.floor(t+v),S=Math.floor(n+v),E=Math.floor(s+v),y=(x+m+S+E)*u,F=x-y,I=m-y,q=S-y,z=E-y,w=e-F,A=t-I,Y=n-q,ee=s-z,se=w>A?32:0,fe=w>Y?16:0,le=A>Y?8:0,_e=w>ee?4:0,Be=A>ee?2:0,pe=Y>ee?1:0,Re=se+fe+le+_e+Be+pe,ze=o[Re][0]>=3?1:0,Je=o[Re][1]>=3?1:0,Ie=o[Re][2]>=3?1:0,We=o[Re][3]>=3?1:0,at=o[Re][0]>=2?1:0,De=o[Re][1]>=2?1:0,ce=o[Re][2]>=2?1:0,ue=o[Re][3]>=2?1:0,Le=o[Re][0]>=1?1:0,Se=o[Re][1]>=1?1:0,Ce=o[Re][2]>=1?1:0,ut=o[Re][3]>=1?1:0,Dt=w-ze+u,Z=A-Je+u,Ne=Y-Ie+u,be=ee-We+u,Ee=w-at+2*u,Pe=A-De+2*u,Fe=Y-ce+2*u,Ge=ee-ue+2*u,Ke=w-Le+3*u,yt=A-Se+3*u,At=Y-Ce+3*u,V=ee-ut+3*u,R=w-1+4*u,de=A-1+4*u,H=Y-1+4*u,ge=ee-1+4*u,ne=x&255,ke=m&255,b=S&255,N=E&255,W=a[ne+a[ke+a[b+a[N]]]]%32,C=a[ne+ze+a[ke+Je+a[b+Ie+a[N+We]]]]%32,k=a[ne+at+a[ke+De+a[b+ce+a[N+ue]]]]%32,ie=a[ne+Le+a[ke+Se+a[b+Ce+a[N+ut]]]]%32,$=a[ne+1+a[ke+1+a[b+1+a[N+1]]]]%32;let ae=.6-w*w-A*A-Y*Y-ee*ee;ae<0?l=0:(ae*=ae,l=ae*ae*this._dot4(r[W],w,A,Y,ee));let g=.6-Dt*Dt-Z*Z-Ne*Ne-be*be;g<0?c=0:(g*=g,c=g*g*this._dot4(r[C],Dt,Z,Ne,be));let _=.6-Ee*Ee-Pe*Pe-Fe*Fe-Ge*Ge;_<0?d=0:(_*=_,d=_*_*this._dot4(r[k],Ee,Pe,Fe,Ge));let T=.6-Ke*Ke-yt*yt-At*At-V*V;T<0?f=0:(T*=T,f=T*T*this._dot4(r[ie],Ke,yt,At,V));let P=.6-R*R-de*de-H*H-ge*ge;return P<0?p=0:(P*=P,p=P*P*this._dot4(r[$],R,de,H,ge)),27*(l+c+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class bi extends Ns{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=nx(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Jn(this.width,this.height,{type:hi}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new En({defines:Object.assign({},qo.defines),uniforms:wi.clone(qo.uniforms),vertexShader:qo.vertexShader,fragmentShader:qo.fragmentShader,blending:zn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Bf,this.normalMaterial.blending=zn,this.pdMaterial=new En({defines:Object.assign({},Yo.defines),uniforms:wi.clone(Yo.uniforms),vertexShader:Yo.vertexShader,fragmentShader:Yo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new En({defines:Object.assign({},jo.defines),uniforms:wi.clone(jo.uniforms),vertexShader:jo.vertexShader,fragmentShader:jo.fragmentShader,blending:zn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new En({uniforms:wi.clone(Rs.uniforms),vertexShader:Rs.vertexShader,fragmentShader:Rs.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:aa,blendDst:ir,blendEquation:mi,blendSrcAlpha:oa,blendDstAlpha:ir,blendEquationAlpha:mi}),this.blendMaterial=new En({uniforms:wi.clone(lc.uniforms),vertexShader:lc.vertexShader,fragmentShader:lc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Dc,blendSrc:aa,blendDst:ir,blendEquation:mi,blendSrcAlpha:oa,blendDstAlpha:ir,blendEquationAlpha:mi}),this._fsQuad=new Sl(null),this._originalClearColor=new Rt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new ml,this.depthTexture.format=Ls,this.depthTexture.type=Is,this.normalRenderTarget=new Jn(this.width,this.height,{minFilter:Xn,magFilter:Xn,type:hi,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=nd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case bi.OUTPUT.Off:break;case bi.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=zn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case bi.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=zn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case bi.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=zn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case bi.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case bi.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=zn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case bi.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=zn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new rx,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){const h=o,u=a;s[(o*e+a)*4]=(t.noise(h,u)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(h+e,u)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(h,u+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(h+e,u+e)*.5+.5)*255}const r=new Mr(s,e,e,Qn,xi);return r.wrapS=Wn,r.wrapT=Wn,r.needsUpdate=!0,r}}bi.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const ox={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Rt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class vr extends Ns{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ye(e.x,e.y):new Ye(256,256),this.clearColor=new Rt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Jn(r,o,{type:hi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const c=new Jn(r,o,{type:hi});c.texture.name="UnrealBloomPass.h"+l,c.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(c);const d=new Jn(r,o,{type:hi});d.texture.name="UnrealBloomPass.v"+l,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=ox;this.highPassUniforms=wi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new En({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const h=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(h[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new Ye(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=wi.clone(Rs.uniforms),this.blendMaterial=new En({uniforms:this.copyUniforms,vertexShader:Rs.vertexShader,fragmentShader:Rs.fragmentShader,blending:ia,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Rt,this._oldClearAlpha=1,this._basic=new Nn,this._fsQuad=new Sl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ye(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this._fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[h].uniforms.direction.value=vr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=vr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[h];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new En({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ye(.5,.5)},direction:{value:new Ye(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new En({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}vr.BlurDirectionX=new Ye(1,0);vr.BlurDirectionY=new Ye(0,1);const Zo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class ax extends Ns{constructor(){super(),this.uniforms=wi.clone(Zo.uniforms),this.material=new Of({name:Zo.name,uniforms:this.uniforms,vertexShader:Zo.vertexShader,fragmentShader:Zo.fragmentShader}),this._fsQuad=new Sl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},nn.getTransfer(this._outputColorSpace)===hn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ic?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Lc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Uc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===il?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===zc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class lx{constructor(e,t,n){const s=e.getSize(new Ye),r=new Jn(Math.max(1,s.x),Math.max(1,s.y),{type:hi,depthBuffer:!0,samples:Math.min(4,e.capabilities.maxSamples||0)});this.composer=new ex(e,r),this.renderPass=new tx(t,n),this.ao=new bi(t,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=bi.OUTPUT.Default,this.ao.blendIntensity=.4,this.ao.updateGtaoMaterial({radius:.46,distanceExponent:1.35,thickness:.23,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new vr(s,.1,.28,1.15),this.output=new ax;for(const o of[this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(o);this.size=new Ye,this.ratio=0}render(e,t,n,{ao:s=!0,bloom:r=!0,msaa:o=2,aoScale:a=.5}={}){const h=e.getSize(new Ye),u=e.getPixelRatio(),l=Math.min(o,e.capabilities.maxSamples||0);this.composer.renderTarget1.samples!==l&&(this.composer.renderTarget1.samples=l,this.composer.renderTarget2.samples=l,this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.ratio=0),(!h.equals(this.size)||this.ratio!==u||this.aoScale!==a)&&(this.aoScale=a,this.size.copy(h),this.ratio=u,this.composer.setPixelRatio(u),this.composer.setSize(h.x,h.y),this.ao.setSize(Math.max(1,Math.floor(h.x*u*a)),Math.max(1,Math.floor(h.y*u*a)))),this.renderPass.scene=t,this.renderPass.camera=n,this.ao.scene=t,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const c=[],d=this.ao.render;this.ao.render=function(...f){t.traverseVisible(p=>{var v,x;p.isMesh&&(p.name==="Cielo atmosférico · solo visual"||(Array.isArray(p.material)?p.material.some(m=>m.transparent||m.alphaTest>0):(v=p.material)!=null&&v.transparent||((x=p.material)==null?void 0:x.alphaTest)>0)||p.userData.visualOnly)&&(c.push(p),p.visible=!1)});try{return d.apply(this,f)}finally{for(const p of c)p.visible=!0;c.length=0}};try{this.composer.render()}finally{this.ao.render=d}}dispose(){var e;for(const t of[this.renderPass,this.ao,this.bloom,this.output])(e=t.dispose)==null||e.call(t);this.composer.dispose()}}const cc=new Map;function Jo(i,e){let t=Math.imul(i+61,374761393)+Math.imul(e+97,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function ai(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=i-n,o=e-s;r=r*r*(3-2*r),o=o*o*(3-2*o);const a=d=>(d%t+t)%t,h=Jo(a(n),a(s)),u=Jo(a(n+1),a(s)),l=Jo(a(n),a(s+1)),c=Jo(a(n+1),a(s+1));return(h+(u-h)*r)*(1-o)+(l+(c-l)*r)*o}function cx(i,e,t){if(i==="tile"){const n=Math.min(e%.25,.25-e%.25,t%.25,.25-t%.25);return Math.min(1,n/.009)*.8+ai(e*16,t*16,16)*.025}return i==="asphalt"?.5+.16*(ai(e*128,t*128,128)-.5)+.12*(ai(e*64,t*64,64)-.5):i==="bark"?.5+.15*Math.sin(e*2*Math.PI*18+ai(e*8,t*8,8)*2)+.12*ai(e*64,t*8,8):i==="wood"?.5+.12*Math.sin(t*2*Math.PI*18+ai(e*8,t*8,8)*1.7)+.04*ai(e*32,t*32,32):i==="metal"?.5+.045*ai(e*64,t*64,64)+.026*Math.sin(t*2*Math.PI*64):i==="plastic"?.5+.025*ai(e*32,t*32,32):i==="fabric"?.5+.08*Math.sin(e*2*Math.PI*48)*Math.sin(t*2*Math.PI*48)+.05*ai(e*16,t*16,16):.5+.2*(ai(e*8,t*8,8)-.5)+.13*(ai(e*32,t*32,32)-.5)+.06*(ai(e*128,t*128,128)-.5)}function uc(i,e,t){const n=new Mr(i,e,e);return n.wrapS=n.wrapT=Wn,n.repeat.set(t,t),n.magFilter=ui,n.minFilter=Zi,n.generateMipmaps=!0,n.needsUpdate=!0,n}function id(i){if(cc.has(i))return cc.get(i);const e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(e*e*4),r=new Uint8Array(e*e*4);for(let u=0;u<e;u++)for(let l=0;l<e;l++)t[u*e+l]=cx(i,l/e,u/e);const o=(u,l)=>t[(l+e)%e*e+(u+e)%e];for(let u=0;u<e;u++)for(let l=0;l<e;l++){const c=(u*e+l)*4,d=(o(l+1,u)-o(l-1,u))*2,f=(o(l,u+1)-o(l,u-1))*2,p=Math.hypot(d,f,1);n.set([Math.round(127.5*(1-d/p)),Math.round(127.5*(1-f/p)),Math.round(127.5*(1+1/p)),255],c);const v=Math.round(dr.clamp((i==="tile"?.62:i==="wood"?.66:i==="metal"?.4:i==="plastic"?.52:i==="fabric"?.9:i==="asphalt"?.78:.85)+(o(l,u)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([v,v,v,255],c);const x=Math.round(255*(.76+.24*dr.clamp(o(l,u),0,1)));r.set([x,x,x,255],c)}const a=i==="tile"?5:i==="fabric"?1:3,h={normal:uc(n,e,a),rough:uc(s,e,a),ao:uc(r,e,a)};return cc.set(i,h),h}function ux(i){var t,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(t=i.userData)!=null&&t.senatiAuthored)return null;if(["fabric","wood","metal","plastic","concrete","tile","asphalt","bark"].includes((n=i.userData)==null?void 0:n.senatiSurface))return i.userData.senatiSurface;if(i.metalness>=.45&&!i.map)return"metal";if(!i.map&&/madera|wood/i.test(i.name))return"wood";if(!i.map&&/pl[aá]stico|plastic/i.test(i.name))return"plastic";const e=i.map;return e?((s=e.image)==null?void 0:s.width)===128&&e.image.height===128&&e.repeat.x===3&&e.repeat.y===3&&i.roughness>=.85?"concrete":((r=e.image)==null?void 0:r.width)===256&&e.image.height===256&&e.repeat.x===5&&e.repeat.y===5?"tile":null:null}function hx(i,e,t,n){const s=t?id(e):null,r=s&&!n.normalMap?s.normal:n.normalMap,o=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===o||(i.normalMap=r,i.roughnessMap=o,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(e==="concrete"?.28:e==="tile"?.18:e==="metal"?.08:e==="plastic"?.07:e==="wood"?.16:.2),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const ur=new Map,hc=new Map;function fx(i,e=3,t=3){const n=i+":"+e+":"+t;if(hc.has(n))return hc.get(n);const s=id(i),r=a=>{const h=a.clone();return h.repeat.set(e,t),h.needsUpdate=!0,h},o={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return hc.set(n,o),o}function dx(i,e,t=3,n=3){const s=fx(e,t,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.75,i.normalScale.setScalar(e==="asphalt"?.45:e==="concrete"?.23:e==="bark"?.3:.18),i.roughness=1,i.metalness=0,i.userData.senatiSurface=e,i.userData.senatiAuthored=!0,i}function px(i="#0047BA"){return new Zn({color:i,metalness:.35,roughness:.32,clearcoat:.4,clearcoatRoughness:.22})}function mx(){if(ur.has("office"))return ur.get("office");const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#111820",e.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)e.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",e.fillRect(s*32+4,n*42+4,24,13),e.fillStyle="#202831",e.fillRect(s*32+6,n*42+21,20,17);const t=new Un(i);return t.colorSpace=un,t.wrapS=t.wrapT=Wn,ur.set("office",t),t}function gx({color:i="#1e2d38",opacity:e=1,office:t=!0}={}){return new Zn({color:i,roughness:.2,metalness:.05,ior:1.46,reflectivity:.55,clearcoat:.48,clearcoatRoughness:.16,envMapIntensity:1.05,transparent:e<1,opacity:e,depthWrite:e===1,side:e<1?on:Oi,emissive:t?13030627:0,emissiveMap:t?mx():null,emissiveIntensity:t?.12:0})}function xx(i){const e="paint:"+i;return ur.has(e)||ur.set(e,new Zn({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),ur.get(e)}const Lh=new WeakMap,fc=new WeakMap;function vx(i){var n;if(fc.has(i))return fc.get(i);let e=i,t=!1;for(;e;){if((n=e.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){t=!0;break}e=e.parent}return fc.set(i,t),t}function _x(i,e){var u,l,c,d,f;if(!(e!=null&&e.isMeshStandardMaterial)&&!(e!=null&&e.isMeshBasicMaterial)||(u=e.userData)!=null&&u.senatiV20RenderMaterial||(l=e.userData)!=null&&l.senatiAuthored||e.transparent&&e.opacity<=.21)return null;const t=i.name||"",n=(c=e.color)==null?void 0:c.getHexString(),s=e.map;let r=i,o=!1,a=!1,h=!1;for(;r;){const p=r.name||"";o||(o=p.startsWith("Fachada larga")),a||(a=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(p)),h||(h=/^(Árbol de tronco|Palmera de tronco)/.test(p)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(t)?"letters":/^Luz de vestíbulo$/.test(t)?"lamp":/^Texto posterior completo$/.test(t)?"sign":/Mampara posterior| · ventana \d+$/.test(t)||o&&["2d434d","455860","5b727b","27333a"].includes(n)||e.isMeshPhysicalMaterial&&e.transparent&&e.opacity>.21&&!s?"glass":e.isMeshStandardMaterial&&((d=s==null?void 0:s.image)==null?void 0:d.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&e.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(t)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(t)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(t)?"tile":"concrete":((f=s==null?void 0:s.image)==null?void 0:f.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&e.roughness>=.8?"tile":h&&n==="75634d"?"bark":h&&["34633d","487a44","78a349","648c40"].includes(n)?"foliage":!s&&["253d42","2d434d","455860","5b727b","27333a"].includes(n)?"glass":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(t)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":a&&!s&&e.metalness===.25&&e.roughness===.4?"paint":null}function Mx(i,e){var s;let t=Lh.get(i);if(t||(t=new Map,Lh.set(i,t)),t.has(e))return t.get(e);let n;if(["concrete","tile","asphalt","bark"].includes(e)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(dx(n,e,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),e==="concrete"&&(n.normalScale.setScalar(.16),n.aoMapIntensity=.38),e==="tile"&&(n.normalScale.setScalar(.18),n.aoMapIntensity=.42),i.map&&i.map.rotation)for(const o of["normalMap","roughnessMap","aoMap"]){const a=n[o].clone();a.rotation=i.map.rotation,a.center.copy(i.map.center),a.offset.copy(i.map.offset),a.needsUpdate=!0,n[o]=a}}else e==="glass"?(n=gx({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity,n.roughness=.23,n.envMapIntensity=1.12,n.clearcoat=.4,n.clearcoatRoughness=.18):e==="panel"?n=px(i.color.clone()):e==="paint"?n=xx(i.color.getHexString().replace(/^/,"#")).clone():e==="foliage"?(n=i.clone(),n.roughness=.82,n.metalness=0,n.emissive.copy(i.color),n.emissiveIntensity=.075):e==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(e==="letters"||e==="lamp"||e==="sign")&&(n=new fn({color:i.color.clone(),map:i.map||null,roughness:e==="letters"?.25:.55,metalness:0,emissive:e==="lamp"?16768936:14412542,emissiveIntensity:e==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},t.set(e,n),n):i}function Sx(i){if(!i.isMesh||Array.isArray(i.material)||!vx(i))return;const e=i.material,t=_x(i,e);t&&(i.material=Mx(e,t))}const sd="senati3d.calidad-grafica",rd="senati3d.resolucion-adaptativa",dc=new WeakMap,yl="senati3d.visual-fase1";function Rc(){try{return pu(JSON.parse(mu(yl,"{}")))}catch{return{}}}function Uh(i){return{...ei(i).features}}function zh(i,e,t){const n=ei(i);return n.overrides=pu({...n.overrides,[e]:t}),n.features=ao(n.key,n.overrides),lo(yl,JSON.stringify(n.overrides)),n.context&&gu(n.context,n.key,{persist:!1}),{...n.features}}function yx(i){const e=ei(i);return e.overrides={},lo(yl,"{}"),e.context&&gu(e.context,e.key,{persist:!1}),{...e.features}}function Fx(i,e=null){ei(i).photo=e?O2(e):null}function Ox(i,e){ei(i).interior=e}function bx({mobile:i=!1}={}){return i?"equilibrado":"alto"}function mu(i,e){try{return localStorage.getItem(i)??e}catch{return e}}function lo(i,e){try{localStorage.setItem(i,e)}catch{}}function od(){var i;return du(mu(sd,bx({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function ad(){return mu(rd,"true")==="true"}function ld(){return Rc().ao??ao(od()).ao}function Ex(i,e){const t=ei(i);t.overrides={...t.overrides,ao:!!e,...e?{post:!0}:{}},t.features=ao(t.key,t.overrides),t.postFailed=!1,lo(yl,JSON.stringify(t.overrides))}function ei(i){return dc.has(i)||dc.set(i,{key:"alto",adaptive:1,auto:ad(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,overrides:Rc(),features:ao("alto",Rc()),contact:ld(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),dc.get(i)}function el(i,e){const t=i.getSize(new Ye),n=z2(Qi[e.key],window.devicePixelRatio||1,t.x,t.y,e.auto?e.adaptive:1)*e.features.resolution,s=Math.max(.55,n);Math.abs(s-i.getPixelRatio())>.015&&i.setPixelRatio(s),e.lastDpr=s}function Tx(i,e,t){const n=e.preview?"preview":"campus";if(e.environments??(e.environments={}),!e.environments[n])try{e.environments[n]=j2(i,e.preview)}catch(s){console.warn("IBL no disponible",s)}e.environment=e.environments[n]??null}function wx(i,e,t){const n=Qi[e.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,o=new Set;t.traverseVisible(a=>{var h;if(!(!a.isMesh||!a.material)){Sx(a);for(const u of Array.isArray(a.material)?a.material:[a.material]){if(!u||r.has(u))continue;r.add(u);const l=ux(u);let c=e.materialState.get(u);if((h=u.userData)!=null&&h.senatiAuthored){c||(c={authored:!0,normalMap:u.normalMap,roughnessMap:u.roughnessMap,aoMap:u.aoMap,roughness:u.roughness},e.materialState.set(u,c));const d=n.bump?c.normalMap:null,f=n.bump?c.roughnessMap:null,p=n.bump?c.aoMap:null;(u.normalMap!==d||u.roughnessMap!==f||u.aoMap!==p)&&(u.normalMap=d,u.roughnessMap=f,u.aoMap=p,u.roughness=n.bump?c.roughness:.85,u.needsUpdate=!0)}l&&!c&&(c={kind:l,normalMap:u.normalMap,roughnessMap:u.roughnessMap,normalScale:u.normalScale.clone(),roughness:u.roughness},e.materialState.set(u,c)),c&&!c.authored&&hx(u,c.kind,n.bump,c);for(const d of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const f=u[d];if(!f||f.isRenderTargetTexture||o.has(f))continue;o.add(f);const p=Math.min(s,n.anisotropy);f.anisotropy!==p&&(f.anisotropy=p,f.needsUpdate=!0)}}}})}function Bx(i,e="day"){const{renderer:t,scene:n}=i,s=ei(t),r=Object.hasOwn(Ka,e)?e:"day";s.climate=r,s.autoClimate=e==="auto",s.climateContext=i,s.cycleStart=performance.now(),s.lastClimate=-1/0,td(n,s,r,s.preview),s.environmentBase=Qi[s.key].environment;const o=Ac(r);s.currentClimate&&!s.preview&&!s.autoClimate?s.climateTransition={from:s.currentClimate,to:o,start:performance.now()}:(s.climateTransition=null,Qa(i,s,o)),t.shadowMap.needsUpdate=!0}function gu(i,e,{persist:t=!0}={}){var l,c,d;const{renderer:n,sun:s,scene:r,shadowRadius:o=54}=i,a=du(e),h=Qi[a],u=ei(n);if(u.context=i,u.key=a,u.adaptive=1,u.lastScan=-1/0,u.preview=o<10,u.features=ao(a,u.overrides),u.postFailed=!1,n.outputColorSpace=un,n.toneMapping=il,n.toneMappingExposure=h.exposure,n.shadowMap.enabled=u.features.shadows,n.shadowMap.type=Pc,n.shadowMap.autoUpdate=!1,s){s.castShadow=u.features.shadows;const f=n.capabilities.maxTextureSize||4096,p=Math.max(512,Math.min(h.shadow,f));(s.shadow.mapSize.x!==p||s.shadow.mapSize.y!==p)&&((l=s.shadow.map)==null||l.dispose(),s.shadow.map=null,s.shadow.mapSize.set(p,p)),Y2(s,u.preview,o),s.shadow.needsUpdate=!0}u.features.reflections&&Tx(n,u),r.environment=u.features.reflections?((c=u.environment)==null?void 0:c.texture)??null:null,td(r,u,u.climate,u.preview),u.environmentBase=h.environment,r.environmentIntensity=h.environment*(((d=u.currentClimate)==null?void 0:d.environment)??Ka[u.climate].environment),el(n,u),n.shadowMap.needsUpdate=!0,t&&lo(sd,a);for(const f of u.controlSync||[])f();return a}function Ax(i,e){const t=ei(i);t.auto=!!e,t.adaptive=1,lo(rd,String(t.auto)),el(i,t)}function kx(i,e,t){const n=ei(i);n.weatherOutside=t,n.weatherScene=e}function Vx(i,e,t){var p,v,x,m,S,E,y;const n=ei(i),s=performance.now(),r=Qi[n.key],o=Math.min(.05,Math.max(0,(s-(n.lastWeatherFrame??s))/1e3));if(n.lastWeatherFrame=s,(p=n.sky)!=null&&p.visible&&n.sky.material.uniforms.time&&(n.sky.material.uniforms.time.value=s/1e3),n.climateContext){const F=!n.preview&&((v=n.interior)==null?void 0:v.call(n))===!0?1:0;if(n.interiorBlend=(n.interiorBlend||0)+(F-(n.interiorBlend||0))*Math.min(1,o*3),s-n.lastClimate>=80){if(n.autoClimate&&!n.preview)k2(n.climateContext,n,(s-n.cycleStart)/1e3);else if(n.climateTransition){const I=Math.min(1,(s-n.climateTransition.start)/1400);Qa(n.climateContext,n,ed(n.climateTransition.from,n.climateTransition.to,I*I*(3-2*I))),I===1&&(n.climateTransition=null)}else n.interior&&n.currentClimate&&Math.abs((n.lastInteriorBlend??-1)-n.interiorBlend)>.005&&(Qa(n.climateContext,n,n.currentClimate),n.lastInteriorBlend=n.interiorBlend);n.lastClimate=s}}const a=n.climate==="rain"&&!n.autoClimate&&!n.preview&&n.weatherScene===e&&((x=n.weatherOutside)==null?void 0:x.call(n))&&n.features.particles>0&&!((m=n.photo)!=null&&m.hideParticles);a&&!n.rain&&(n.rain=V2(),e.add(n.rain.mesh)),n.rain&&(n.rain.mesh.visible=!!a,a&&n.rain.update(o,t.position,n.features.particles));const h=!a&&!n.preview&&n.weatherScene===e&&((S=n.weatherOutside)==null?void 0:S.call(n))&&n.features.particles>0&&!((E=n.photo)!=null&&E.hideParticles);if(h&&!n.motes&&(n.motes=G2(),e.add(n.motes.mesh)),n.motes&&(n.motes.mesh.visible=!!h,h&&n.motes.update(s,t.position,Math.ceil(n.features.particles/5))),n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=N2(n.adaptive,n.fps),el(i,n)),n.stats)){const F=i.getDrawingBufferSize(new Ye);n.stats.textContent=n.fps+" FPS · "+F.x+" × "+F.y+" px · escala "+Math.round(n.adaptive*100)+"%"}s-n.lastScan>=3500&&(wx(i,n,e),el(i,n),n.lastScan=s);const u=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%u===0&&(i.shadowMap.needsUpdate=!0);const l=n.features.post&&(n.features.ao||n.features.bloom)&&!n.postFailed&&!n.preview&&n.adaptive>=.79&&t.isPerspectiveCamera,c=i.toneMappingExposure,d=t.fov;n.photo&&(i.toneMappingExposure=n.photo.exposure,t.isPerspectiveCamera&&(t.fov=n.photo.fov,t.updateProjectionMatrix()));let f=!1;try{if(l)try{n.post||(n.post=new lx(i,e,t)),n.post.render(i,e,t,{ao:n.features.ao,bloom:n.features.bloom,msaa:r.msaa,aoScale:n.key==="ultra"?.7:.5}),f=n.features.ao}catch(F){n.postFailed=!0,(y=n.post)==null||y.dispose(),n.post=null,console.warn("Oclusión desactivada:",F),i.setRenderTarget(null),i.render(e,t)}else i.render(e,t)}finally{n.photo&&(i.toneMappingExposure=c,t.isPerspectiveCamera&&(t.fov=d,t.updateProjectionMatrix()))}return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:f,quality:n.key,features:{...n.features},calls:i.info.render.calls,triangles:i.info.render.triangles}}function Gx({container:i,renderer:e,sun:t,scene:n,shadowRadius:s=54,onChange:r}){const o={renderer:e,sun:t,scene:n,shadowRadius:s};let a=od();const h=document.createElement("label");h.className="graphics-quality-control",h.htmlFor="senati-graphics-quality";const u=document.createElement("span");u.className="graphics-quality-title",u.textContent="Calidad visual · FASE 1";const l=document.createElement("select");l.id="senati-graphics-quality",l.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[S,E]of Object.entries(Qi)){const y=document.createElement("option");y.value=S,y.textContent=E.label,l.append(y)}const c=document.createElement("small");c.className="graphics-quality-caption",c.textContent="Iluminación estilizada, PBR, reflejos y calidad configurable en vivo.";const d=document.createElement("label");d.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const f=document.createElement("input");f.type="checkbox",f.checked=ad(),d.append(f,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const p=document.createElement("label");p.style.cssText=d.style.cssText;const v=document.createElement("input");v.type="checkbox",v.checked=ld(),v.id="senati-contact-visual",p.append(v,document.createTextNode("Oclusión ambiental · GTAO"));const x=document.createElement("small");x.className="graphics-quality-caption",x.textContent="Midiendo FPS · objetivo 60",ei(e).stats=x,h.append(u,l,c,x),i&&(i.append(h,d,p),Cx(i,e,{excludeAO:!0})),v.addEventListener("change",()=>Ex(e,v.checked));const m=S=>(a=gu(o,S),l.value=a,v.checked=ei(e).features.ao,r&&r(a),a);return l.addEventListener("change",()=>m(l.value)),f.addEventListener("change",()=>Ax(e,f.checked)),m(a),{select:l,apply:m,get value(){return a}}}let $o=null;function Rx(){if(typeof document>"u")return null;if($o)return $o;const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");if(!e)return null;e.fillStyle="#e8edf3",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)e.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",e.fillRect(s+2,n+2,60,60),e.fillStyle="rgba(255,255,255,0.17)",e.fillRect(s+3,n+3,58,2);e.strokeStyle="rgba(74,97,123,.19)",e.lineWidth=2;for(let n=0;n<=256;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();const t=new Un(i);return t.colorSpace=un,t.wrapS=t.wrapT=Wn,t.repeat.set(5,5),t.anisotropy=8,$o=t,$o}function Cx(i,e,{excludeAO:t=!1}={}){var h;const n=document.createElement("details");n.className="graphics-quality-control";const s=document.createElement("summary");s.textContent="Ajustes gráficos avanzados",n.append(s);const r=[];for(const[u,l]of[["shadows","Sombras dinámicas"],["reflections","Reflejos ambientales"],["particles","Partículas y lluvia"],["post","Posprocesamiento"],["ao","Oclusión ambiental"],["bloom","Brillo suave"]]){if(u==="ao"&&t)continue;const c=document.createElement("label"),d=document.createElement("input");c.style.cssText="display:flex;gap:7px;align-items:center;font-size:11px",d.type="checkbox",d.onchange=()=>zh(e,u,d.checked),c.append(d,document.createTextNode(l)),n.append(c),r.push(()=>{d.checked=!!Uh(e)[u]})}for(const[u,l,c,d,f]of[["resolution","Escala manual",.65,1,.05],["cycle","Duración ciclo (s)",60,1800,60]]){const p=document.createElement("label"),v=document.createElement("input"),x=document.createElement("small");p.textContent=l,v.type="range",v.min=c,v.max=d,v.step=f,v.oninput=()=>{x.textContent=v.value},v.onchange=()=>zh(e,u,Number(v.value)),p.append(v,x),n.append(p),r.push(()=>{v.value=Uh(e)[u],x.textContent=v.value})}const o=document.createElement("button");o.type="button",o.textContent="Restaurar valores del perfil",o.onclick=()=>{yx(e),a()},n.append(o);const a=()=>r.forEach(u=>u());return((h=ei(e)).controlSync??(h.controlSync=[])).push(a),n.addEventListener("toggle",a),n.addEventListener("focusin",a),i.append(n),a(),n}const en=(i,e=.77,t=0)=>new fn({color:i,roughness:e,metalness:t});function Et(i,e,t,n,s,r,o,a,h=!0){const u=new Xe(new _i(Math.max(.005,e),Math.max(.005,t),Math.max(.005,n)),a);return u.position.set(s,r,o),u.castShadow=h,u.receiveShadow=!0,i.add(u),u}function zi(i,e,t,n,s){const r=new J(...e),o=new J(...t),a=o.clone().sub(r),h=new Xe(new dn(n*.87,n,a.length(),10),s);return h.position.copy(r).add(o).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new J(0,1,0),a.normalize()),h.castShadow=!0,i.add(h),h}function ys(i,e,t,n,s,r){const o=new Ai;s.forEach(([u,l],c)=>c?o.lineTo(-u,l):o.moveTo(-u,l)),o.closePath();const a=new Ji(o,{depth:n-t,bevelEnabled:!1});a.rotateY(Math.PI/2),a.translate(t,0,0);const h=new Xe(a,r);return h.name=e,h.castShadow=h.receiveShadow=!0,i.add(h),h}function tl(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,o],a)=>a?i.lineTo(r,o):i.moveTo(r,o)),i.closePath(),i.fill(),i.restore()}function Nh(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#f0efec",e.fillRect(0,0,128,128);let t=812;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let r=0;r<2100;r++)e.fillStyle=r%3===0?"#ffffff60":"#60564c23",e.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new Un(i);return s.colorSpace=un,s.wrapS=s.wrapT=Wn,s.repeat.set(3,3),s}function Ko(i,{width:e,height:t,x:n,y:s,z:r,rotation:o=0,color:a,lines:h=[]}){const u=document.createElement("canvas");u.width=1600,u.height=Math.min(1600,Math.max(140,Math.round(1600*t/e)));const l=u.getContext("2d"),c=u.width,d=u.height;if(a&&(l.fillStyle=a,l.fillRect(0,0,c,d)),l.textBaseline="middle",h.length){const x=d*.135;tl(l,c*.14,d*.16,x),l.fillStyle="white",l.font=`800 ${x}px Arial`,l.textAlign="left",l.fillText("SENATI",c*.23,d*.16,c*.68),l.font=`600 ${d*.087}px Arial`,h.forEach((m,S)=>l.fillText(m,c*.095,d*(.35+.109*S),c*.83))}else tl(l,c*.25,d*.5,d*.7),l.fillStyle="white",l.font=`900 ${d*.92}px Arial`,l.textAlign="center",l.fillText("SENATI",c*.56,d*.51,c*.61);const f=new Un(u);f.colorSpace=un;const p=new Nn({map:f,transparent:!a,depthWrite:!!a}),v=new Xe(new An(e,t),p);return v.position.set(n,s,r),v.rotation.y=o,i.add(v),v}function Px({shell:i,envelope:e,structure:t,roof:n,width:s,depth:r,levelHeight:o,levels:a,front:h,back:u,walkBounds:l,facadeColor:c,signColor:d}){const f=he=>he*s/56,p=he=>he*r/38,v=o*a,x=s*(27.8/34),m=f(1.15),S=m-x/2,E=m+x/2,y=en(c,.91),F=en(new Rt(c).lerp(new Rt("#d5d0c7"),.3),.87);y.map=F.map=Nh();const I=en("#242c2e",.94),q=en("#a8aba9",.56,.25),z=en("#d4d9da",.4,.38),w=en("#e5e7e7",.74),A=en(d,.65),Y=en(new Rt(d).multiplyScalar(.64),.7),ee=["#2d434d","#455860","#5b727b","#27333a"].map(he=>en(he,.29,.13)),se=new Zn({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:on}),fe=new fn({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),le=[],_e=p(6.2),Be=_e/a,pe=.6,Re=(he,nt)=>(he>0?h:u)+he*(p(.14)+_e*(1-nt/v)),ze=(he,nt)=>Re(he,nt*o)-he*Be*.4,Je=(he,nt)=>ze(he,nt)+he*.45,Ie=he=>E-he*pe;Et(e,x,.48,r-2.4,m,-.18,0,F);for(const he of[1,-1]){const nt=new Lt;nt.name=he>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add(nt);const ft=15;for(let K=0;K<a;K++){const M=K*o,D=ze(he,K),j=Ie(K),B=j-S,L=(S+j)/2,re=B/ft,Q=M+o*.52,Me=o*.42;Et(nt,B,o,.5,L,M+o/2,D-he*.25,I),Et(nt,B,o*.3,.34,L,M+o*.15,D+he*.13,F),Et(nt,B,o*.26,.62,L,M+o*.87,D+he*.14,y);for(let Oe=0;Oe<ft;Oe++){const He=S+re*(Oe+.5),ot=ee[(K*3+Oe*7+(he>0?0:2))%ee.length];Et(nt,re-.085,Me,.05,He,Q,D+he*.03,ot,!1),Et(nt,.045,Me,.11,He+re/2-.025,Q,D+he*.07,q,!1),Et(nt,re-.04,.055,.11,He,Q+Me*.26,D+he*.07,q,!1),(Oe+K)%3===0&&Et(nt,.038,Me*.74,.085,He,Q-Me*.11,D+he*.065,q,!1);for(const je of[.33,.66])Et(nt,.03,Me,.05,He-re/2+re*je,Q,D+he*.06,I,!1)}for(const Oe of[Q-Me/2,Q+Me/2])Et(nt,B,.075,.2,L,Oe,D+he*.06,q,!1);for(let Oe=0;Oe<=5;Oe++){const He=S+B*Oe/5,ot=D+he*.27,je=D+he*.3;ys(t,"Contrafuerte escalonado",He-f(.38),He+f(.38),[[ot-.48,M],[ot+.48,M],[je+.25,M+o*.74],[je-.25,M+o*.74]],y)}for(const[Oe,He]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(He!==K)continue;const ot=S+re*(Oe+.5),je=M+o*.3+.25;Et(nt,.88,.49,.36,ot,je,D+he*.11,w);const it=new Xe(new dn(.17,.17,.024,14),I);it.rotation.x=Math.PI/2,it.position.set(ot-.13,je,D+he*.3),nt.add(it);for(let pt=0;pt<4;pt++)Et(nt,.19,.018,.026,ot+.22,je-.12+.08*pt,D+he*.3,q,!1)}}const Qe=ze(he,a-1)+he*.1,ht=Ie(a-1),Ze=(ht-S)*.97,bt=(S+ht)/2,$e=Math.min(5.6,o*1.45),ye=v+$e/2+.17;Et(i,Ze,$e,.28,bt,ye,Qe,A),Ko(i,{width:Ze-.16,height:$e-.14,x:bt,y:ye,z:Qe+he*.151,rotation:he>0?0:Math.PI,color:d});for(let K=0;K<10;K++){const M=bt+(K/9-.5)*Ze*.94;Et(i,.09,.27,.13,M,v+.14,Qe,I),zi(i,[M,v+.08,Qe-he*1.2],[M,ye+.18,Qe-he*.15],.028,I)}const oe=en("#7d848a",.62,.3);for(const K of[bt-Ze/2+.08,bt+Ze/2-.08]){const M=Qe-he*p(3.6),D=Qe-he*.16;ys(i,"Armazón lateral del letrero",K-.05,K+.05,[[M,v+.2],[D,v+.2],[D,ye+$e/2]],oe);for(const j of[.33,.66])zi(i,[K,v+.2,M+(D-M)*j],[K,v+.2+($e+.1)*j,M+(D-M)*j],.055,I)}const Ue=Je(he,0)+he*.3;le.push({x0:S,x1:E,z0:Math.min(he>0?h:u,Ue),z1:Math.max(he>0?h:u,Ue)})}const We=l.left,at=Math.min(We-f(4),S-f(.12)),De=p(-3.25),ce=p(10.6),ue=ce-De,Le=(De+ce)/2,Se=p(-.75),Ce=Math.min(1.32,ue*.113),ut=Math.min(3.2,o*.67),Dt=o*1.29,Z=Dt-.29,Ne=Ce*2+Math.min(.85,ue*.067),be=Se-Ne/2,Ee=Se+Ne/2,Pe=Re(-1,0),Fe=Re(1,0),Ge=en(new Rt(c).multiplyScalar(.79),.94);Ge.map=y.map,Ge.color.set(c).multiplyScalar(.92);const Ke=en(new Rt(d).multiplyScalar(.58),.72),yt=[[Pe,0],[De,0],[De,v+.21],[Math.min(De-p(2),Re(-1,v)-p(.16)),v+.21]],At=[[ce,0],[Fe,0],[Math.max(ce+p(1.8),Re(1,v-o*.82)+p(.16)),v-o*.82],[ce,v-o*.82]];ys(e,"Muro lateral de concreto junto a la entrada",at,We+.1,yt,Ge),ys(e,"Volumen inclinado a la derecha de la entrada",at,We+.1,At,Ge),le.push({x0:at,x1:We,z0:Pe,z1:De},{x0:at,x1:We,z0:ce,z1:Fe});const V=new Lt;V.name="Entrada principal · plaza lateral",V.position.set(We,0,Se),V.rotation.y=-Math.PI/2,i.add(V);const R=new Lt;R.name="Puerta principal de vidrio de dos hojas",V.add(R);const de=[];for(const he of[-1,1]){const nt=new Lt;nt.name=he<0?"Hoja izquierda":"Hoja derecha",nt.position.x=he*Ce,R.add(nt),de.push(nt);const ft=-he*(Ce-.027)/2,Qe=Ce-.035;Et(nt,Qe-.075,ut-.11,.043,ft,ut/2,0,se,!1);for(const Ze of[-1,1])Et(nt,.047,ut,.071,ft+Ze*Qe/2,ut/2,0,z,!1);for(const Ze of[.035,ut-.025])Et(nt,Qe,.054,.071,ft,Ze,0,z,!1);Et(nt,Qe-.087,.29,.015,ft,1.08,.027,fe,!1);const ht=-he*(Ce-.16);zi(nt,[ht,.93,.075],[ht,1.3,.075],.018,z);for(const Ze of[.96,1.27])Et(nt,.028,.025,.063,ht,Ze,.05,z,!1)}function H(){de[0].rotation.y=-Math.PI*.49,de[1].rotation.y=Math.PI*.49}H();const ge=Ne/2-Ce;for(const he of[-1,1])Et(R,ge-.035,ut,.049,he*(Ce+ge/2),ut/2,0,se,!1),Et(R,.063,Z,.094,he*Ne/2,Z/2,0,z,!1),Et(R,.061,ut,.097,he*(Ce+.04),ut/2,0,z,!1);const ne=Z-ut;Et(R,Ne,ne,.06,0,ut+ne/2,0,se,!1);for(let he=1;he<4;he++)Et(R,.052,ne,.1,-Ne/2+Ne*he/4,ut+ne/2,.01,z,!1);for(let he=0;he<=3;he++)Et(R,Ne,.055,.1,0,ut+ne*he/3,.01,z,!1);const ke=Math.min(.53,ne*.29);Et(R,2*Ce,ke,.075,0,ut+ke/2+.09,.058,Y);{const he=2*Ce-.045,nt=ke-.03,ft=Ko(R,{width:he,height:nt,x:0,y:ut+ke/2+.09,z:.099,color:d}),Qe=ft.material.map.image,ht=Qe.getContext("2d"),Ze=Qe.width,bt=Ze*nt/he;ht.save(),ht.scale(1,Qe.height/bt),ht.fillStyle=d,ht.fillRect(0,0,Ze,bt),tl(ht,Ze*.17,bt*.5,bt*.68),ht.fillStyle="#fff",ht.textAlign="left",ht.textBaseline="middle",ht.font=`800 ${bt*.62}px Arial`,ht.fillText("SENATI",Ze*.34,bt*.53,Ze*.58),ht.restore(),ft.material.map.needsUpdate=!0}const b=Ee+.045,N=ce-b,W=b+N*.5,C=Math.min(1.05,N*.085),k=Dt-.22,ie=k*.6,$=new Lt;$.name="Muro azul y directorio de escuelas",i.add($);const ae=We-Math.min(f(2.3),We-at-1),g=We+.1-ae,_=ae+g/2;Et($,g,k,W-C/2-b,_,k/2,(b+W-C/2)/2,Ke),Et($,g,k,ce-W-C/2,_,k/2,(ce+W+C/2)/2,Ke),Et($,g,ie,C,_,ie/2,W,Ke),Et($,.09,k-ie,C,ae+.55,(ie+k)/2,W,I),le.push({x0:ae,x1:We,z0:b,z1:ce}),Et($,.28,k,be-De,We-.04,k/2,(be+De)/2,y);const T=(W-C/2-b)*.91;Ko($,{width:T,height:k*.69,x:ae-.014,y:k*.6,z:b+T*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const P=We-at,G=new Lt;G.name="Vuelos, barandas y paños azules del lateral",e.add(G);const O=[Dt,o*1.72,o*3.52];for(const he of O){if(he>=v-.55||he===Dt)continue;if(he>o*2.5){const Ze=P-.9;Et(G,Ze,.3,ue,We+.1-Ze/2,he,Le,Ge),Et(G,Ze,.055,ue,We+.1-Ze/2,he-.18,Le,Ke);continue}const nt=Dt-.22,ft=he-.2,Qe=at+.3;Et(G,We+.1-Qe,ft-nt,ue,(We+.1+Qe)/2,(ft+nt)/2,Le,y),Et(G,We+.1-Qe,.07,ue,(We+.1+Qe)/2,nt-.03,Le,w);const ht=Qe+.08;for(const Ze of[ft+.32,ft+.55])zi(G,[ht,Ze,De+.12],[ht,Ze,ce-.12],.024,z);for(let Ze=0;Ze<=16;Ze++){const bt=De+.12+(ue-.24)*Ze/16;zi(G,[ht,ft,bt],[ht,ft+.58,bt],.027,z)}}const X=o*1.72-.2,U=Math.min(v-.55,o*3.52-.33);if(U>X){const he=U-X,nt=(U+X)/2,ft=W-C/2-b,Qe=ce-(W+C/2);Et(G,.3,he,ft,We-.22,nt,b+ft/2,Ke),Et(G,.3,he,Qe,We-.22,nt,ce-Qe/2,Ke),Et(G,.09,he,C,We+.03,nt,W,I);const ht=b-De,Ze=en(new Rt(c).multiplyScalar(.4),.95);Et(G,.12,he,ht,We+.05,nt,De+ht/2,Ze);const bt=Math.min(1.3,P-.4),$e=4,ye=M=>De+ht*M/$e,oe=M=>X+he*M/$e,Ue=[[De,X],[b,X]];for(let M=$e-1;M>=0;M--)Ue.push([ye(M+1),oe(M+1)],[ye(M),oe(M+1)]);ys(G,"Escalera de concreto pegada a la pared sobre la puerta",We+.1-bt,We+.1,Ue,en(new Rt(c).multiplyScalar(.5),.95));const K=en(new Rt(c).lerp(new Rt("#e4e0d8"),.35),.97);K.map=y.map;for(let M=1;M<=$e;M++){const D=(ye(M)+ye(M-1))/2,j=ht/$e;Et(G,bt+.22,.1,j+.08,We+.1-(bt+.22)/2,oe(M)+.05,D,K,!1),Et(G,.1,.26,j,We+.1-bt-.12,oe(M)-.1,D,en(new Rt(c).multiplyScalar(.62),.95),!1),Et(G,.05,he/$e-.3,j-.04,We+.1-bt-.1,oe(M)-.28-(he/$e-.3)/2,D,w,!1)}}Et(G,.24,v-U,ue,We+.06,(v+U)/2,Le,y);for(const he of[o*3.98,o*4.62]){if(he>=v-.65)continue;const nt=12,ft=ue/nt,Qe=o*.3;for(let ht=0;ht<nt;ht++){const Ze=De+(ht+.5)*ft;Et(G,.085,Qe,ft-.05,We-.25,he,Ze,ee[ht%ee.length],!1),Et(G,.12,Qe,.055,We-.29,he,Ze+ft/2,w,!1)}for(const ht of[-1,1])Et(G,.14,.08,ue,We-.3,he+ht*Qe/2,Le,w,!1)}te();function te(){const he=new Lt;he.name="Fachada SENATI · volúmenes de la referencia",i.add(he);const nt=en("#d9dcda",.78),ft=en("#b4b8b6",.85),Qe=We-at,ht=o*1.02,Ze=v-ht/2+.4,bt=Qe+1.35,$e=We-bt/2+.1;Et(he,bt,ht,ue*.97,$e,Ze,Le,nt);for(let Q=1;Q<12;Q++)Et(he,.025,ht-.12,.05,$e-bt/2-.012,Ze,Le+ue*.97*(Q/12-.5),ft,!1);const ye=v-o*.82;ys(he,"Cierre superior del paño derecho",We+.9,We+1.25,[[ce,ye-.1],[Re(1,ye),ye-.1],[Re(1,v),v+.2],[ce,v+.2]],y);const oe=Math.min(p(3.5),ue*.27),Ue=v+o*.86,K=We+.8,M=at-1.45,D=Ge.clone();D.color.multiplyScalar(1.08),Et(he,K-M,Ue+1.35,oe,(K+M)/2,(Ue-1.35)/2,ce+oe/2-.12,D),le.push({x0:M,x1:at,z0:ce-.12,z1:ce+oe-.12});for(let Q=0;Q<6;Q++){const Me=De-p(2.6)+Q*(ue+p(1.6))/6;zi(he,[at+.35,v,Me],[at+.35,v+1.55,Me],.03,z),Et(he,.22,.24,.3,at+.28,v+1.6,Me,w)}const j=Math.min(p(2.7),ue*.2),B=o*1.18,L=.55,re=(Q,Me,Oe,He,ot,je,it,pt)=>{const tt=Ko(he,{width:Me,height:Oe,x:He,y:ot,z:je,rotation:it,color:pt}),zt=tt.material.map.image,Tt=zt.getContext("2d"),mt=zt.width,wt=mt*Oe/Me;Tt.save(),Tt.scale(1,zt.height/wt),Tt.fillStyle=pt,Tt.fillRect(0,0,mt,wt),tl(Tt,mt*.22,wt*.075,mt*.17),Tt.fillStyle="#fff",Tt.textAlign="left",Tt.textBaseline="middle",Tt.font=`800 ${mt*.14}px Arial`,Tt.fillText("SENATI",mt*.35,wt*.075,mt*.55),Tt.textAlign="center",Tt.font=`800 ${mt*.13}px Arial`,Q.forEach((gt,ct)=>Tt.fillText(gt,mt*.5,wt*(.18+.095*ct),mt*.9)),Tt.fillStyle="#35b8e8",Tt.fillRect(mt*.08,wt*.43,mt*.84,wt*.012);for(let gt=0;gt<7;gt++)Tt.fillRect(mt*.12,wt*(.5+.06*gt),mt*(.76-.07*(gt%3)),wt*.009);Tt.restore(),tt.material.map.needsUpdate=!0,tt.name="Banderola · "+Q.join(" ");const me={x:Math.sin(it),z:Math.cos(it)},et={x:Math.cos(it),z:-Math.sin(it)},_t=Et(he,Me+.1,Oe+.1,.12,He-me.x*.07,ot,je-me.z*.07,z);_t.rotation.y=it;for(const gt of[-.32,.32])for(const ct of[-.3,.3]){const Nt=He+et.x*Me*ct,It=je+et.z*Me*ct;zi(he,[Nt-me.x*.12,ot+Oe*gt,It-me.z*.12],[Nt-me.x*L,ot+Oe*gt,It-me.z*L],.035,z)}};re(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],j,B,at-L,B/2+.62,De-j/2-p(.35),-Math.PI/2,"#0b3f9c"),re(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,Qe*.8),B*.9,at+(We-at)*.42,B*.45+.62,De+L,0,"#0a6f9e")}const ve=1.35,Te=-.012,Ve=Re(-1,0)-.86,rt=Re(1,0)+.86,Ot=(he,nt,ft,Qe,ht,Ze,bt=Te)=>{const $e=Et(i,ft-nt,ve+bt,ht-Qe,(nt+ft)/2,(bt-ve)/2,(Qe+ht)/2,Ze);$e.name=he};Ot("Relleno de la base",We,E+.3,Ve+.2,rt-.2,y,-.4),Ot("Base del paño izquierdo",at+.02,We,Ve+.2,De,y),Ot("Base del paño derecho",at+.02,We,ce,rt-.2,y);for(const[he,nt]of[[Ve-.08,Ve+.22],[rt-.22,rt+.08]])Ot("Muro azul de la base",at,E+.55,he,nt,A,.1);Ot("Muro azul del extremo",E+.25,E+.55,Ve+.22,rt-.22,A,.1);for(let he=0;he<a;he++){const nt=ze(-1,he)-.2,ft=ze(1,he)+.2,Qe=Ie(he);Et(e,.43,o,ft-nt,Qe+.115,he*o+o/2,(nt+ft)/2,y),Et(e,.9,o*.26,ft-nt+.5,Qe+.1,he*o+o*.87,(nt+ft)/2,y)}const vt=(()=>{const he=new Lt;he.name="Posterior V17 · volúmenes y portal abierto",e.add(he);const nt=E,ft=qe=>nt+f(qe),Qe=p,ht=v,Ze=o,bt=en("#eaeae4",.78),$e=en("#f3f4f0",.66),ye=en("#BFA78F",.91),oe=en("#8A7B6E",.96),Ue=Nh();ye.map=oe.map=Ue,ye.bumpMap=oe.bumpMap=Ue,ye.bumpScale=.045,oe.bumpScale=.035;const K=en("#0047AB",.62),M=en("#162631",.26,.23),D=en("#17467A",.21,.2),j=new Zn({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:on}),B=(qe,kt,Wt,jt,ln,rn,_n,Vn,ni=!0)=>{const Li=Et(he,Wt-kt,ln-jt,_n-rn,(kt+Wt)/2,(jt+ln)/2,(rn+_n)/2,Vn,ni);return Li.name=qe,Li},L=(qe,kt,Wt,jt,ln,rn,_n,Vn)=>{const ni=B(qe,kt,Wt,jt,ln,rn,_n,Vn);return ln>1&&le.push({x0:kt,x1:Wt,z0:rn,z1:_n}),ni},re=ft(10),Q=re-4,Me=Q-.24,Oe=re-.7,He=Oe-1.35,ot=re+3.2,je=Qe(-14.6);for(const qe of[1,-1]){const kt=qe>0?Qe(14.65):je,Wt=Re(qe,0),jt=Re(qe,ht),ln=qe>0?He-.18:Q;ys(he,qe>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",ft(-4.1),ln,[[kt,0],[Wt,0],[jt,ht+.12],[kt,ht+.12]],ye),le.push({x0:ft(-4.1),x1:ln,z0:Math.min(kt,Wt),z1:Math.max(kt,Wt)})}L("Aleta azul SENATI",ft(-.2),He,0,ht+2.85,Qe(12.7),Qe(15.05),K);function it({name:qe,x0:kt,x1:Wt,y0:jt,y1:ln,z0:rn,z1:_n,winY0:Vn,winY1:ni,count:Li,gap:ms,material:ii,glass:Fs=M}){const Bi=Wt-.24,xu=(_n-rn)/Li;B(qe+" · fondo",kt,Bi,jt,ln,rn,_n,ii),B(qe+" · antepecho",Bi,Wt,jt,Vn,rn,_n,ii),B(qe+" · dintel",Bi,Wt,ni,ln,rn,_n,ii);for(let co=0;co<Li;co++){const El=rn+co*xu,vu=El+xu,_u=El+ms/2,Mu=vu-ms/2;B(qe+" · machón",Bi,Wt,Vn,ni,El,_u,ii),B(qe+" · ventana "+(co+1),Bi+.025,Bi+.065,Vn+.035,ni-.035,_u+.035,Mu-.035,Fs,!1),B(qe+" · machón",Bi,Wt,Vn,ni,Mu,vu,ii)}}const pt=Qe(6.9),tt=Qe(12.2);for(let qe=0;qe<2;qe++)it({name:"Bloque blanco inferior N"+(qe+1),x0:ft(.05),x1:Oe,y0:qe*Ze,y1:(qe+1)*Ze,z0:pt,z1:tt,winY0:qe*Ze+Ze*.3,winY1:qe*Ze+Ze*.72,count:1,gap:(tt-pt)*.58,material:bt});le.push({x0:ft(.05),x1:Oe,z0:pt,z1:tt});const zt=Qe(.65),Tt=Qe(12.55),mt=ht-.13,wt=ht-Ze*1.85;it({name:"Voladizo superior blanco",x0:ft(-.85),x1:ot,y0:wt,y1:mt,z0:zt,z1:Tt,winY0:wt+Ze*.47,winY1:wt+Ze*.88,count:7,gap:(Tt-zt)/7*.48,material:bt}),B("Sofito del gran voladizo blanco",re,ot-.015,wt-.1,wt-.008,zt,Tt,$e),B("Paño oscuro bajo voladizo blanco",ft(.1),He-.28,2*Ze,wt-.11,pt,tt,M);for(const qe of[2*Ze+.11,2*Ze+.61])B("Baranda de bloque blanco",Oe-.1,Oe-.055,qe,qe+.045,pt,tt,z,!1);for(let qe=pt+.12;qe<tt;qe+=.9)B("Poste de baranda de bloque blanco",Oe-.12,Oe-.045,2*Ze,2*Ze+.66,qe,qe+.045,z,!1);for(let qe=1;qe<7;qe++)B("Junta de revestimiento blanco",ot+.002,ot+.008,wt+Ze*.91,mt-.08,zt+(Tt-zt)*qe/7-.009,zt+(Tt-zt)*qe/7+.009,$e,!1);const me=Qe(-9.65),et=Qe(-1.1),_t=(me+et)/2,gt=et-me,ct=Math.min(Ze*2-.18,ht*.45),Nt=re+.55,It=Nt-3.5,Jt=ft(.65),Xt=p(.56),$t=Qe(-10.65),Qt=Qe(.6);L("Jamba estructural posterior derecha",ft(-.25),re,0,ct,$t,me-Xt,ye),L("Jamba estructural posterior izquierda",ft(-.25),re,0,ct,et+Xt,Qt,ye);for(const[qe,kt,Wt]of[["derecha",me-Xt,me],["izquierda",et,et+Xt]])L("Marco blanco lateral "+qe,Jt,Nt,0,ct+.38,kt,Wt,$e);B("Gran marquesina de concreto",It-.65,Nt+.22,ct,ct+.55,me-Xt,et+Xt,ye),B("Sofito blanco del portal",It-.65,Nt+.2,ct-.065,ct-.008,me-Xt,et+Xt,$e,!1),B("Cielo raso del portal",Jt,It-.65,ct-.09,ct,me,et,bt),B("Pavimento del vestíbulo",Jt,Nt+.22,-.09,.035,me-Xt,et+Xt,bt,!1);const an=[.035,Math.min(2.5,ct*.32),ct*.53,ct*.765,ct-.025],vn=gt/4;for(let qe=0;qe<4;qe++)for(let kt=0;kt<4;kt++){const Wt=me+kt*vn,jt=Wt+vn,ln=an[qe]+.055,rn=an[qe+1]-.055,_n=B("Mampara posterior "+(qe+1)+"×"+(kt+1),It-.035,It+.015,ln,rn,Wt+.055,jt-.055,qe===0?j:qe===1&&kt%2===0?D:kt===1?M:D,!1);qe===0&&[1,2].includes(kt)&&(_n.name+=" · hoja corrediza")}for(let qe=0;qe<=4;qe++)B("Montante aluminio",It+.025,It+.13,an[0],ct,me+vn*qe-.045,me+vn*qe+.045,z,!1);for(const qe of an)B("Travesaño aluminio",It+.025,It+.13,qe-.035,qe+.035,me,et,z,!1);for(const qe of[_t-.22,_t+.22])B("Tirador de puerta",It+.15,It+.22,.92,1.52,qe-.027,qe+.027,z,!1);B("Carril de puertas corredizas",It-.12,It+.2,an[1]-.045,an[1]+.045,me+vn,et-vn,z,!1),B("Fondo del vestíbulo posterior",Jt,Jt+.2,0,ct-.09,me,et,en("#364954",.85),!1);const qn=new Nn({color:"#fff4d9"});for(const qe of[_t-vn,_t,_t+vn])B("Luz de vestíbulo",Jt+.55,It-.8,ct-.15,ct-.11,qe-.12,qe+.12,qn,!1);const fi=ct+.55,di=Math.max(fi+.9,ht-Ze*1.72);B("Cuerpo beige del logotipo SENATI",ft(-.3),re,fi,di,$t,Qt,ye),B("Remate vertical del cuerpo central",ft(-.3),re,di,ht,$t,Qt,ye);const xe=Qe(-14.6),Ae=$t;L("Zócalo del ala posterior derecha",ft(-.3),Q,0,Ze,xe,Ae,ye);for(let qe=1;qe<a;qe++){const kt=qe*Ze,Wt=(qe+1)*Ze,jt=Me-qe*.1;it({name:"Concreto escalonado alto "+qe,x0:ft(-.3),x1:jt,y0:kt,y1:Wt,z0:xe,z1:Ae,winY0:kt+Ze*.27,winY1:kt+Ze*.66,count:2,gap:(Ae-xe)*.07,material:ye,glass:qe===a-2?D:M}),B("Fascia de concreto "+qe,jt,Q,Wt-.21,Wt,xe,Ae,oe)}for(let qe=fi+Ze;qe<ht-.2;qe+=Ze)B("Junta horizontal de concreto",re+.003,re+.009,qe,qe+.023,$t+.05,Qt-.05,oe,!1);function lt(qe,kt,Wt,jt,ln,rn,_n=[]){const Vn=new Ai;kt.forEach(([ms,ii],Fs)=>Fs?Vn.lineTo(ms*ln,ii*rn):Vn.moveTo(ms*ln,ii*rn)),Vn.closePath();for(const ms of _n){const ii=new Ja;ms.forEach(([Fs,bl],Bi)=>Bi?ii.lineTo(Fs*ln,bl*rn):ii.moveTo(Fs*ln,bl*rn)),ii.closePath(),Vn.holes.push(ii)}const ni=new Ji(Vn,{depth:.1,bevelEnabled:!1});ni.rotateY(Math.PI/2);const Li=new Xe(ni,$e);Li.position.set(re+.035,jt,Wt),Li.name=qe,Li.castShadow=!0,he.add(Li)}const Mt=di-fi,Ct=fi+Mt*.7,Pt=Math.min(p(2.7),Mt*.56),Ut=Mt*.44;lt("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],_t,Ct,Pt,Ut);const xn={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},Mn=Math.min(p(6.8),gt*.83),Tn=Mn/7.1,xt=Math.min(Ze*.45,Mt*.27);[..."SENATI"].forEach((qe,kt)=>lt("Letra "+qe,xn[qe].map(([Wt,jt])=>[Wt-.5,jt-.5]),_t+(2.5-kt)*Tn*1.18,fi+Mt*.245,Tn,xt,qe==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const Bt=Qe(-15.1),Vt=Qe(12.25),sn=Math.min(2.65,Ze*.73),yn=ht+.4+sn/2,Pn=re+.35,ti=Vt-Bt;B("Cartel azul posterior completo",Pn-.22,Pn,yn-sn/2,yn+sn/2,Bt,Vt,K);const gn=document.createElement("canvas");gn.width=3072,gn.height=Math.round(gn.width*sn/ti);const kn=gn.getContext("2d");kn.fillStyle="#0047AB",kn.fillRect(0,0,gn.width,gn.height),kn.fillStyle="#fff",kn.font=`700 ${Math.floor(gn.height*.38)}px Arial`,kn.textBaseline="middle",kn.textAlign="center",kn.fillText("Excelencia en",gn.width/2,gn.height*.28,gn.width*.93),kn.fillText("Formación Tecnológica",gn.width/2,gn.height*.72,gn.width*.93);const $n=new Un(gn);$n.colorSpace=un;const Rn=new Xe(new An(ti-.06,sn-.06),new Nn({map:$n}));Rn.name="Texto posterior completo",Rn.rotation.y=Math.PI/2,Rn.position.set(Pn+.018,yn,(Bt+Vt)/2),he.add(Rn);for(const qe of[Bt+.3,Vt-.3,(Bt+Vt)/2])zi(he,[ft(.7),ht+.18,qe],[Pn-.23,yn-sn*.34,qe],.09,q);return le.push({x0:ft(-.25),x1:It+.03,z0:me,z1:et}),{baseX:ft(-.35),frontX:Math.max(Nt+.22,Oe,re),lowFace:Oe,logoFace:re,cantFace:ot,wingFace:Q,blueFace:He,doorX:It,doorZ:_t,doorZ0:me,doorZ1:et,z0:Re(-1,0),z1:Re(1,0),leftBlockZ:Qe(9.5)}})(),st=We-.06,Ht=E+1.35;return Et(n,Ht-st,.45,ze(1,a-1)-ze(-1,a-1)+1,(st+Ht)/2,v+.15,(ze(1,a-1)+ze(-1,a-1))/2,F),{entry:{side:"left",x:We,z:Se,halfWidth:Ce,frontZ:h,approach:{x:at-f(6.6),z:Se,yaw:-Math.PI/2}},entranceLayout:{westX:at,blueX:ae,recessStart:De,recessEnd:ce,blueStart:b,doorX:We,doorZ:Se,halfWidth:Ce},rightBoundary:E+.7,obstacles:le,rear:vt,setDoorOpen:H}}function Fh({shell:i,envelope:e,roof:t,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const o of[i,e])o.traverse(a=>{a.isMesh&&a.userData.originalMaterial&&(a.material=s==="transparente"?a.userData.ghostMaterial:a.userData.originalMaterial)});i.visible=s!=="estructura",e.visible=s!=="estructura",n.visible=s!=="exterior",t.visible=!!r&&s!=="estructura"}function Dx(i,e,t){const n=r=>({...r,x0:e(r.x0),x1:e(r.x1),z0:t(r.z0),z1:t(r.z1)}),s=r=>({...r,x:e(r.x),xMin:e(r.xMin),xMax:e(r.xMax),zTop:t(r.zTop),zBottom:t(r.zBottom),...r.accessZ===void 0?{}:{z:t(r.z),accessZ:t(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:e(r.x),z:t(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function Hx(i,{width:e=Tc,depth:t=wc,levelHeight:n=v2,levels:s=6,mode:r="exterior",roofVisible:o=!1,facadeColor:a="#988e83",signColor:h="#1251cb"}={}){const u=new Lt;u.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(u);const{x:l,z:c}=_2(e,t);u.scale.set(1,1,1);const d=H=>H*l,f=H=>H*c,p=Dx(ji,d,f),v=Kf.map(H=>({...H,x0:d(H.x0),x1:d(H.x1),z0:f(H.z0),z1:f(H.z1)})),x=b2.map(H=>({...H,x:d(H.x),z:f(H.z)})),m=y2.map(H=>({axis:H.axis,x0:d(H.x0),x1:d(H.x1),z0:f(H.z0),z1:f(H.z1)})),S=E2.map(H=>({...H,x:d(H.x),xMin:d(H.xMin),xMax:d(H.xMax),zTop:f(H.zTop),zBottom:f(H.zBottom)})),E=hu.map(H=>({...H,x:d(H.x),xMin:d(H.xMin),xMax:d(H.xMax),z:f(H.z),zTop:f(H.zTop),zBottom:f(H.zBottom),accessZ:f(H.accessZ)})),y=E[0],F=S2.map(H=>({...H,x0:d(H.x0),x1:d(H.x1),z0:f(H.z0),z1:f(H.z1)})),I=new Lt;I.name="Fachada",u.add(I);const q=new Lt;q.name="Soportes inclinados visibles",u.add(q);const z=new Lt;z.name="Muros envolventes",u.add(z);const w=new Lt;w.name="Losas esquemáticas (no verificadas)",u.add(w);const A=new Lt;A.name="Azotea",u.add(A);const Y=new Lt;Y.name="Acceso y entorno referencial",u.add(Y);const ee=en(h,.48),se=new Zn({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:on}),fe=n*s,le={left:d(-13.02*56/34),right:d(14.48*56/34),back:f(-8.7*38/20),front:f(8.7*38/20)},_e=Math.max(t/2-2.2,le.front+.2),Be=Math.min(-t/2+1.16,le.back-.2),pe=Px({shell:I,envelope:z,structure:q,roof:A,width:e,depth:t,levelHeight:n,levels:s,front:_e,back:Be,walkBounds:le,facadeColor:a,signColor:h}),Re=new fn({color:16777215,roughness:.82,map:Rx()}),ze=en(5268851,.58,.26),Je=en(15001835,.63),Ie=en(15921386,.88),We=en(16317179,.43),at=en(9727050,.77);en(4685223,.73);const De=en(5465979,.34,.62),ce=new Lt;ce.name="Dos escaleras · comunicación vertical",w.add(ce);const ue=new Lt;ue.name="Ascensor didáctico · cabina y puertas",w.add(ue);const Le=[],Se=Array.from({length:s},()=>[]),Ce=.12,ut=n-.17,Dt=[...S.map(H=>({x0:H.xMin,x1:H.xMax,z0:H.zTop,z1:H.zBottom})),...E.map(H=>({x0:H.xMin,x1:H.xMax,z0:H.zTop,z1:H.zBottom}))];function Z(H,ge){const ne=p.atrium,ke={x0:ne.x0,x1:ne.x1,z0:ne.z0,z1:ne.z1},b=ge?[...Dt,ke,...Math.abs(H-n)<.001?p.stairs.map(C=>({x0:C.xMin,x1:C.xMax,z0:C.zTop,z1:C.zBottom})):[]]:[],N=[le.left,le.right,...ge?b.flatMap(C=>[C.x0,C.x1]):[]].sort((C,k)=>C-k),W=[le.back,le.front,...ge?b.flatMap(C=>[C.z0,C.z1]):[]].sort((C,k)=>C-k);for(let C=0;C<N.length-1;C++)for(let k=0;k<W.length-1;k++){const ie=N[C],$=N[C+1],ae=W[k],g=W[k+1],_=(ie+$)/2,T=(ae+g)/2;ge&&b.some(P=>_>P.x0&&_<P.x1&&T>P.z0&&T<P.z1)||$-ie<.01||g-ae<.01||Et(w,$-ie,.15,g-ae,_,H,(ae+g)/2,Re,!1)}}const Ne=(H,ge,ne,ke,b,N=ut)=>{ke-ne>.04&&Et(H,Ce,N,ke-ne,ge,b+N/2,(ne+ke)/2,Ie,!1)},be=(H,ge,ne,ke,b,N=ut)=>{ke-ne>.04&&Et(H,ke-ne,N,Ce,(ne+ke)/2,b+N/2,ge,Ie,!1)};function Ee(H,ge="#24527a"){const ne=document.createElement("canvas");ne.width=1024,ne.height=192;const ke=ne.getContext("2d");ke.fillStyle=ge,ke.fillRect(0,0,ne.width,ne.height),ke.fillStyle="#fff",ke.textAlign="center",ke.textBaseline="middle",ke.font="bold 79px Arial",ke.fillText(H,512,96,996);const b=new Un(ne);return b.colorSpace=un,new Nn({map:b,side:on})}function Pe(H,ge,ne,ke,b=2.7,N="#24527a",W=.06){const C=new Xe(new An(b,.36),Ee(ge,N));C.rotation.x=-Math.PI/2,C.position.set(ne,W,ke),H.add(C)}function Fe(H,ge,ne,ke){const b=.72*l,N=2*b-.04,W=new Lt;W.position.set(ge.x-b+.02,ke,ge.z),H.add(W),Et(W,N,2.4,.052,N/2,1.22,0,ge.kind==="bathroom"?Ie:se,!1),Et(W,.04,2.4,.07,N-.02,1.22,0,De,!1),Le.push({floor:ne,id:ge.id,label:ge.label,x:ge.x,z:ge.z,side:"z",pivot:W,rotation:(ge.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:b}),be(H,ge.z,ge.x-b,ge.x+b,ke+2.44,Math.max(.05,ut-2.44))}function Ge(H,ge,ne,ke,b,N){const W=N("#506573",.58,.26);function C(k,ie,$,ae){b(H,k,1.05,ie,$,ke+.6,ae,W,!1),ne.push({x0:$-k/2,x1:$+k/2,z0:ae-ie/2,z1:ae+ie/2})}for(const k of ge){for(const ie of[k.xMin-.07,k.xMax+.07])C(.1,k.zBottom-k.zTop,ie,(k.zTop+k.zBottom)/2);C(k.xMax-k.xMin+.2,.1,k.x,k.zBottom+.07)}}function Ke(H,ge,ne,ke,b,N,W,C,k){const ie=C("#f7f8f4",.34),$=C("#b8d7db",.67),ae=C("#e0e7e8",.81),g=C("#7a8994",.45,.35);function _(T,P,G,O,X,U,te){W(H,T,P,G,O,b+X,U,te,!1),ke.push({x0:O-T/2,x1:O+T/2,z0:U-G/2,z1:U+G/2})}for(const T of ge){const P=(T.x0+T.x1)/2,G=(T.z0+T.z1)/2,O=T.x1-T.x0,X=T.z1-T.z0,U=T.side==="upper"?-1:1,te=U<0?T.z0:T.z1;W(H,O-.16,.018,X-.16,P,b+.09,G,$,!1),k(H,T.label,P,G,Math.min(O-.3,3.2),"#17677b",b+.113);const ve=te-U*.83;for(const Te of[-O*.24,O*.24]){const Ve=P+Te;_(.48,.39,.66,Ve,.25,ve,ie),_(.48,.44,.22,Ve,.65,ve+U*.25,ie),W(H,.44,.045,.46,Ve,b+.48,ve-U*.05,ie,!1)}_(.1,2.02,Math.min(2,X*.27),P,1.02,te-U*Math.min(1,X*.135),ae);for(const Te of[G-.55,G+.55]){const Ve=T.x0+.43;_(.64,.1,.78,Ve,.82,Te,ie),_(.28,.65,.26,Ve,.41,Te,ie),W(H,.045,.19,.045,Ve-.16,b+.96,Te,g,!1)}W(H,.035,.8,1.65,T.x0+.07,b+1.49,G,g,!1)}for(const T of ne){for(const P of[T.xMin-.075,T.xMax+.075])_(.12,N-.17,T.zBottom-T.zTop,P,(N-.17)/2,(T.zTop+T.zBottom)/2,ae);k(H,T.name,T.x,T.zBottom+.85,3.25,"#20684b",b+.101),k(H,"ESCALERA / SALIDA",T.x,T.zTop-.85,3.1,"#20684b",b+.101)}}for(let H=0;H<s;H++){const ge=H*n;Z(ge,H!==0);const ne=new Lt;ne.name=`Planta ${H+1} · salas, pasillos, dos escaleras y ascensor`,w.add(ne);const ke=H===0?p.rooms:v,b=H===0?p.bathrooms:F,N=H===0?p.stairs:S,W=H===0?p.elevators:E;for(const C of H===0?p.walls:m)C.axis==="z"?be(ne,C.z0,C.x0,C.x1,ge):Ne(ne,C.x0,C.z0,C.z1,ge),Se[H].push({x0:Math.min(C.x0,C.x1)-.11,x1:Math.max(C.x0,C.x1)+.11,z0:Math.min(C.z0,C.z1)-.11,z1:Math.max(C.z0,C.z1)+.11});for(const C of W)Se[H].push({x0:C.xMin-.12,x1:C.xMin+.12,z0:C.zTop-.12,z1:C.zBottom+.12},{x0:C.xMax-.12,x1:C.xMax+.12,z0:C.zTop-.12,z1:C.zBottom+.12},{x0:C.xMin-.12,x1:C.xMax+.12,z0:C.zTop-.12,z1:C.zTop+.12},{x0:C.xMin-.12,x1:C.xMax+.12,z0:C.zBottom-.12,z1:C.zBottom+.12});for(const C of H===0?p.doors:x)Fe(ne,C,H,ge);H!==0&&Ke(ne,b,N,Se[H],ge,n,Et,en,Pe);for(const C of ke){const k=(C.x0+C.x1)/2,ie=(C.z0+C.z1)/2;if(H!==0&&Pe(ne,`${H+1} · ${C.label}`,k,ie,Math.min(2.8,C.x1-C.x0-.2),"#2e5680",ge+.09),C.pcs){const $=k+(C.side==="lower"?-1.7*l:0),ae=C.z0+.75;Et(ne,Math.min(1.6,C.x1-C.x0-.22),.8,.07,$,ge+1.69,C.z0+.18,We,!1),Et(ne,1.05,.08,.56,$,ge+.78,ae,at);for(const g of[-.44,.44])Et(ne,.07,.74,.45,$+g,ge+.39,ae,at,!1);Se[H].push({x0:$-.525,x1:$+.525,z0:ae-.28,z1:ae+.28})}}H!==0&&Pe(ne,"GALERÍA · PISO "+(H+1),0,f(5.55),4.1,"#246a61",ge+.092),H===1&&Ge(ne,p.stairs,Se[H],ge,Et,en);for(const C of W){Pe(ne,C.id.toUpperCase(),C.x,C.accessZ+.2,1.85,"#126f7a",ge+.075);const k=new Xe(new An(1.65,.4),Ee(C.id.toUpperCase()+" · "+(H+1),"#125b71"));k.position.set(C.x,ge+2.9,C.zBottom+.08),ne.add(k)}}A2({parent:w,levelHeight:n,levels:s,X:d,Z:f,floorWallBoxes:Se,put:Et,mat:en});for(const[H,ge,ne]of[...p.stairs.map(ke=>[ke,0,Math.min(1,s-1)]),...S.map(ke=>[ke,1,s-1])]){const b=(H.zBottom-H.zTop)/21;for(let N=ge;N<ne;N++)for(let W=0;W<21;W++){const C=(W+1)*n/21,k=H.zBottom-(W+.5)*b;if(Et(ce,H.xMax-H.xMin-.16,.13,b+.02,H.x,N*n+C-.06,k,Je,!1),W%4===0)for(const ie of[H.xMin+.1,H.xMax-.1])zi(ce,[ie,N*n+C+.06,k],[ie,N*n+C+1.03,k],.019,ze)}for(let N=ge;N<ne;N++)for(const W of[H.xMin+.1,H.xMax-.1])zi(ce,[W,N*n+1.11,H.zBottom],[W,(N+1)*n+1.11,H.zTop],.03,ze)}for(const[H,ge,ne]of[...p.elevators.map(ke=>[ke,0,1]),...E.map(ke=>[ke,1,s])]){if(ne<=ge)continue;const ke=(ne-ge)*n,b=(ge+ne)*n/2;for(const N of[H.xMin,H.xMax])Et(ue,.11,ke,H.zBottom-H.zTop,N,b,(H.zBottom+H.zTop)/2,De,!1);Et(ue,H.xMax-H.xMin,ke,.11,H.x,b,H.zTop,De,!1);for(let N=ge;N<ne;N++){const W=N*n;for(const C of[H.x-.5,H.x+.5])Et(ue,.96,2.48,.07,C,W+1.28,H.zBottom,se,!1);Et(ue,H.xMax-H.xMin,.12,.08,H.x,W+2.57,H.zBottom,De,!1),Et(ue,.14,.38,.1,H.xMax+.12,W+1.35,H.zBottom+.22,ee,!1)}}function yt(H,ge,ne){const ke=Le.find(b=>b.floor===H&&b.id===ge);return ke?(ke.open=!!ne,ke.pivot.rotation.y=ke.open?ke.rotation:0,!0):!1}const At=S,V=y,R={left:d(-8.7*56/34),right:d(8.45*56/34),back:f(-3.15*38/20),front:f(2.3*38/20)},de=U2(Y,{width:e,depth:t*1.14,signColor:h,entrance:pe.entranceLayout,buildingObstacles:pe.obstacles,rear:pe.rear});for(const H of[I,z])H.traverse(ge=>{if(ge.isMesh&&ge.material){if(ge.position.y>fe+.45)return;ge.userData.originalMaterial=ge.material;const ne=ge.material.clone();ne.transparent=!0,ne.opacity=.2,ne.depthWrite=!1,ge.userData.ghostMaterial=ne}});return Fh({shell:I,envelope:z,roof:A,interior:w,mode:r,roofVisible:o}),{root:u,roof:A,shell:I,envelope:z,interior:w,structure:q,environment:Y,campus:de,footprint:{left:le.left,right:pe.rightBoundary,back:Be,front:_e},classroomDoors:Le,setClassroomDoorOpen:yt,classroomBounds:R,scaleX:l,scaleZ:c,width:e,depth:t,setDoorOpen:pe.setDoorOpen,entry:pe.entry,stairs:At[1],staircases:At,elevator:V,elevators:E,rooms:v,bathrooms:F,ground:p,roomsByFloor:H=>H===0?p.rooms:v,stairsByFloor:H=>H===0?p.stairs:H===1?[...p.stairs,...S]:S,elevatorsByFloor:H=>H===0?p.elevators:E,firstFloorWalls:Se[0],floorWallBoxes:Se,firstFloorIsEV52:!0,walkBounds:{left:le.left,right:le.right,back:le.back,front:le.front},setMode(H,ge){Fh({shell:I,envelope:z,roof:A,interior:w,mode:H,roofVisible:ge})}}}export{_2 as $,il as A,Pi as B,Rt as C,Cp as D,$d as E,Qc as F,Lt as G,wp as H,_i as I,Us as J,li as K,Ic as L,Zn as M,Ai as N,Ji as O,ci as P,oo as Q,Pp as R,Ef as S,Qr as T,Un as U,J as V,g2 as W,Nn as X,wn as Y,cn as Z,Wn as _,Pc as a,Ix as a0,w2 as a1,dn as a2,ro as a3,xl as a4,cs as a5,nu as a6,x2 as a7,kx as a8,Ux as a9,Rf as aa,qd as ab,wf as ac,ji as ad,Kf as ae,gu as af,Ox as ag,ad as ah,ld as ai,od as aj,Uh as ak,Lx as al,Cx as am,Ax as an,Ex as ao,Fx as ap,cu as aq,Up as ar,cd as as,ud as at,_r as au,Dp as av,no as aw,vi as ax,un as b,ls as c,on as d,dr as e,v2 as f,wc as g,Tc as h,Ye as i,zx as j,Nx as k,Xf as l,Gx as m,fn as n,Xe as o,Lp as p,Bx as q,Vx as r,Kt as s,Bn as t,Cf as u,eu as v,An as w,Ip as x,Hx as y,mr as z};
