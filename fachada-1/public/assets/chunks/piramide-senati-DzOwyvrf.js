/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ld={ROTATE:0,DOLLY:1,PAN:2},ud={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Oh=0,pl=1,Bh=2,Cl=1,Pl=2,Ii=3,Ni=0,Un=1,rn=2,Ln=0,ws=1,ia=2,ml=3,gl=4,Dl=5,hi=100,kh=101,Vh=102,Gh=103,Hh=104,ir=200,Wh=201,Xh=202,qh=203,sa=204,ra=205,oa=206,jh=207,aa=208,Yh=209,Zh=210,Jh=211,$h=212,Kh=213,Qh=214,ca=0,la=1,ua=2,Rs=3,ha=4,fa=5,da=6,pa=7,nc=0,ef=1,tf=2,Zi=0,Il=1,Ll=2,zl=3,ic=4,Ul=5,Nl=6,Fl=7,Ol=300,Cs=301,Ps=302,Wr=303,ma=304,eo=306,Vn=1e3,cs=1001,ga=1002,Gn=1003,nf=1004,zr=1005,ai=1006,Qo=1007,ji=1008,di=1009,Bl=1010,kl=1011,hr=1012,sc=1013,ls=1014,fi=1015,ci=1016,rc=1017,oc=1018,Ds=1020,Vl=35902,Gl=35899,Hl=1021,Wl=1022,$n=1023,fr=1026,Is=1027,ac=1028,cc=1029,Xl=1030,lc=1031,uc=1033,Fr=33776,Or=33777,Br=33778,kr=33779,xa=35840,va=35841,_a=35842,Ma=35843,Sa=36196,ya=37492,Ea=37496,ba=37808,Ta=37809,wa=37810,Aa=37811,Ra=37812,Ca=37813,Pa=37814,Da=37815,Ia=37816,La=37817,za=37818,Ua=37819,Na=37820,Fa=37821,Oa=36492,Ba=36494,ka=36495,Va=36283,Ga=36284,Ha=36285,Wa=36286,sf=3200,rf=3201,to=0,of=1,qi="",an="srgb",us="srgb-linear",Xr="linear",cn="srgb",ys=7680,xl=519,af=512,cf=513,lf=514,ql=515,uf=516,hf=517,ff=518,df=519,Xa=35044,pf=35048,vl="300 es",bi=2e3,qr=2001;class hs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Su=1234567;const or=Math.PI/180,jr=180/Math.PI;function Ui(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function Jt(i,e,t){return Math.max(e,Math.min(t,i))}function jl(i,e){return(i%e+e)%e}function hd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function fd(i,e,t){return i!==e?(t-i)/(e-i):0}function Vr(i,e,t){return(1-t)*i+t*e}function dd(i,e,t,n){return Vr(i,e,1-Math.exp(-t*n))}function pd(i,e=1){return e-Math.abs(jl(i,e*2)-e)}function md(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function gd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function vd(i,e){return i+Math.random()*(e-i)}function _d(i){return i*(.5-Math.random())}function Md(i){i!==void 0&&(Su=i);let e=Su+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sd(i){return i*or}function yd(i){return i*jr}function Ed(i){return(i&i-1)===0&&i!==0}function bd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Td(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wd(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),h=o(t/2),u=r((e+n)/2),c=o((e+n)/2),l=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*c,h*l,h*f,a*u);break;case"YZY":i.set(h*f,a*c,h*l,a*u);break;case"ZXZ":i.set(h*l,h*f,a*c,a*u);break;case"XZX":i.set(a*c,h*p,h*d,a*u);break;case"YXY":i.set(h*d,a*c,h*p,a*u);break;case"ZYZ":i.set(h*p,h*d,a*c,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Si(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function hn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const dr={DEG2RAD:or,RAD2DEG:jr,generateUUID:Ui,clamp:Jt,euclideanModulo:jl,mapLinear:hd,inverseLerp:fd,lerp:Vr,damp:dd,pingpong:pd,smoothstep:md,smootherstep:gd,randInt:xd,randFloat:vd,randFloatSpread:_d,seededRandom:Md,degToRad:Sd,radToDeg:yd,isPowerOfTwo:Ed,ceilPowerOfTwo:bd,floorPowerOfTwo:Td,setQuaternionFromProperEuler:wd,normalize:hn,denormalize:Si};class Ze{constructor(e=0,t=0){Ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Jt(this.x,e.x,t.x),this.y=Jt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Jt(this.x,e,t),this.y=Jt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _r{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let h=n[s+0],u=n[s+1],c=n[s+2],l=n[s+3];const f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(a===0){e[t+0]=h,e[t+1]=u,e[t+2]=c,e[t+3]=l;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=_;return}if(l!==_||h!==f||u!==d||c!==p){let v=1-a;const m=h*f+u*d+c*p+l*_,S=m>=0?1:-1,E=1-m*m;if(E>Number.EPSILON){const F=Math.sqrt(E),z=Math.atan2(F,m*S);v=Math.sin(v*z)/F,a=Math.sin(a*z)/F}const y=a*S;if(h=h*v+f*y,u=u*v+d*y,c=c*v+p*y,l=l*v+_*y,v===1-a){const F=1/Math.sqrt(h*h+u*u+c*c+l*l);h*=F,u*=F,c*=F,l*=F}}e[t]=h,e[t+1]=u,e[t+2]=c,e[t+3]=l}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],h=n[s+1],u=n[s+2],c=n[s+3],l=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+c*l+h*d-u*f,e[t+1]=h*p+c*f+u*l-a*d,e[t+2]=u*p+c*d+a*f-h*l,e[t+3]=c*p-a*l-h*f-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,h=Math.sin,u=a(n/2),c=a(s/2),l=a(r/2),f=h(n/2),d=h(s/2),p=h(r/2);switch(o){case"XYZ":this._x=f*c*l+u*d*p,this._y=u*d*l-f*c*p,this._z=u*c*p+f*d*l,this._w=u*c*l-f*d*p;break;case"YXZ":this._x=f*c*l+u*d*p,this._y=u*d*l-f*c*p,this._z=u*c*p-f*d*l,this._w=u*c*l+f*d*p;break;case"ZXY":this._x=f*c*l-u*d*p,this._y=u*d*l+f*c*p,this._z=u*c*p+f*d*l,this._w=u*c*l-f*d*p;break;case"ZYX":this._x=f*c*l-u*d*p,this._y=u*d*l+f*c*p,this._z=u*c*p-f*d*l,this._w=u*c*l+f*d*p;break;case"YZX":this._x=f*c*l+u*d*p,this._y=u*d*l+f*c*p,this._z=u*c*p-f*d*l,this._w=u*c*l-f*d*p;break;case"XZY":this._x=f*c*l-u*d*p,this._y=u*d*l-f*c*p,this._z=u*c*p+f*d*l,this._w=u*c*l+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],h=t[9],u=t[2],c=t[6],l=t[10],f=n+a+l;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-h)*d,this._y=(r-u)*d,this._z=(o-s)*d}else if(n>a&&n>l){const d=2*Math.sqrt(1+n-a-l);this._w=(c-h)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+u)/d}else if(a>l){const d=2*Math.sqrt(1+a-n-l);this._w=(r-u)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(h+c)/d}else{const d=2*Math.sqrt(1+l-n-a);this._w=(o-s)/d,this._x=(r+u)/d,this._y=(h+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,h=t._y,u=t._z,c=t._w;return this._x=n*c+o*a+s*u-r*h,this._y=s*c+o*h+r*a-n*u,this._z=r*c+o*u+n*h-s*a,this._w=o*c-n*a-s*h-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const h=1-a*a;if(h<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const u=Math.sqrt(h),c=Math.atan2(u,a),l=Math.sin((1-t)*c)/u,f=Math.sin(t*c)/u;return this._w=o*l+this._w*f,this._x=n*l+this._x*f,this._y=s*l+this._y*f,this._z=r*l+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${constructor(e=0,t=0,n=0){$.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,h=e.w,u=2*(o*s-a*n),c=2*(a*t-r*s),l=2*(r*n-o*t);return this.x=t+h*u+o*l-a*c,this.y=n+h*c+a*u-r*l,this.z=s+h*l+r*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Jt(this.x,e.x,t.x),this.y=Jt(this.y,e.y,t.y),this.z=Jt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Jt(this.x,e,t),this.y=Jt(this.y,e,t),this.z=Jt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,h=t.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tc.copy(this).projectOnVector(e),this.sub(Tc)}reflect(e){return this.sub(Tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Tc=new $,yu=new _r;class Yt{constructor(e,t,n,s,r,o,a,h,u){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,u)}set(e,t,n,s,r,o,a,h,u){const c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=r,c[5]=h,c[6]=n,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],h=n[6],u=n[1],c=n[4],l=n[7],f=n[2],d=n[5],p=n[8],_=s[0],v=s[3],m=s[6],S=s[1],E=s[4],y=s[7],F=s[2],z=s[5],X=s[8];return r[0]=o*_+a*S+h*F,r[3]=o*v+a*E+h*z,r[6]=o*m+a*y+h*X,r[1]=u*_+c*S+l*F,r[4]=u*v+c*E+l*z,r[7]=u*m+c*y+l*X,r[2]=f*_+d*S+p*F,r[5]=f*v+d*E+p*z,r[8]=f*m+d*y+p*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-n*r*c+n*a*h+s*r*u-s*o*h}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],c=e[8],l=c*o-a*u,f=a*h-c*r,d=u*r-o*h,p=t*l+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=l*_,e[1]=(s*u-c*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(c*t-s*h)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*h-u*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*o+u*a)+o+e,-s*u,s*h,-s*(-u*o+h*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(wc.makeScale(e,t)),this}rotate(e){return this.premultiply(wc.makeRotation(-e)),this}translate(e,t){return this.premultiply(wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wc=new Yt;function mf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gf(){const i=qa("canvas");return i.style.display="block",i}const Eu={};function Yr(i){i in Eu||(Eu[i]=!0,console.warn(i))}function Ad(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const bu=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tu=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rd(){const i={enabled:!0,workingColorSpace:us,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===cn&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===cn&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[us]:{primaries:e,whitePoint:n,transfer:Xr,toXYZ:bu,fromXYZ:Tu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:n,transfer:cn,toXYZ:bu,fromXYZ:Tu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}const sn=Rd();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Os;class xf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Os===void 0&&(Os=qa("canvas")),Os.width=e.width,Os.height=e.height;const s=Os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Cd=0;class hc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ac(s[o].image)):r.push(Ac(s[o]))}else r=Ac(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pd=0;const Rc=new $;class Nn extends hs{constructor(e=Nn.DEFAULT_IMAGE,t=Nn.DEFAULT_MAPPING,n=cs,s=cs,r=ai,o=ji,a=$n,h=di,u=Nn.DEFAULT_ANISOTROPY,c=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Ui(),this.name="",this.source=new hc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rc).x}get height(){return this.source.getSize(Rc).y}get depth(){return this.source.getSize(Rc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ol)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vn:e.x=e.x-Math.floor(e.x);break;case cs:e.x=e.x<0?0:1;break;case ga:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vn:e.y=e.y-Math.floor(e.y);break;case cs:e.y=e.y<0?0:1;break;case ga:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Ol;Nn.DEFAULT_ANISOTROPY=1;class fn{constructor(e=0,t=0,n=0,s=1){fn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const h=e.elements,u=h[0],c=h[4],l=h[8],f=h[1],d=h[5],p=h[9],_=h[2],v=h[6],m=h[10];if(Math.abs(c-f)<.01&&Math.abs(l-_)<.01&&Math.abs(p-v)<.01){if(Math.abs(c+f)<.1&&Math.abs(l+_)<.1&&Math.abs(p+v)<.1&&Math.abs(u+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(u+1)/2,y=(d+1)/2,F=(m+1)/2,z=(c+f)/4,X=(l+_)/4,U=(p+v)/4;return E>y&&E>F?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=z/n,r=X/n):y>F?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=z/s,r=U/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=X/r,s=U/r),this.set(n,s,r,t),this}let S=Math.sqrt((v-p)*(v-p)+(l-_)*(l-_)+(f-c)*(f-c));return Math.abs(S)<.001&&(S=1),this.x=(v-p)/S,this.y=(l-_)/S,this.z=(f-c)/S,this.w=Math.acos((u+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Jt(this.x,e.x,t.x),this.y=Jt(this.y,e.y,t.y),this.z=Jt(this.z,e.z,t.z),this.w=Jt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Jt(this.x,e,t),this.y=Jt(this.y,e,t),this.z=Jt(this.z,e,t),this.w=Jt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vf extends hs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new fn(0,0,e,t),this.scissorTest=!1,this.viewport=new fn(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Nn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new hc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yn extends vf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Yl extends Nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _f extends Nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wi{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(e.matrixWorld),this.union(uo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),ho.subVectors(this.max,Er),Bs.subVectors(e.a,Er),ks.subVectors(e.b,Er),Vs.subVectors(e.c,Er),Ki.subVectors(ks,Bs),Qi.subVectors(Vs,ks),ms.subVectors(Bs,Vs);let t=[0,-Ki.z,Ki.y,0,-Qi.z,Qi.y,0,-ms.z,ms.y,Ki.z,0,-Ki.x,Qi.z,0,-Qi.x,ms.z,0,-ms.x,-Ki.y,Ki.x,0,-Qi.y,Qi.x,0,-ms.y,ms.x,0];return!Cc(t,Bs,ks,Vs,ho)||(t=[1,0,0,0,1,0,0,0,1],!Cc(t,Bs,ks,Vs,ho))?!1:(fo.crossVectors(Ki,Qi),t=[fo.x,fo.y,fo.z],Cc(t,Bs,ks,Vs,ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Oi=[new $,new $,new $,new $,new $,new $,new $,new $],gi=new $,uo=new wi,Bs=new $,ks=new $,Vs=new $,Ki=new $,Qi=new $,ms=new $,Er=new $,ho=new $,fo=new $,gs=new $;function Cc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gs.fromArray(i,r);const a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),h=e.dot(gs),u=t.dot(gs),c=n.dot(gs);if(Math.max(-Math.max(h,u,c),Math.min(h,u,c))>a)return!1}return!0}const Dd=new wi,br=new $,Pc=new $;class fs{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Dd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);const t=br.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(br,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(Pc)),this.expandByPoint(br.copy(e.center).sub(Pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Bi=new $,Dc=new $,po=new $,es=new $,Ic=new $,mo=new $,Lc=new $;class no{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Dc.copy(e).add(t).multiplyScalar(.5),po.copy(t).sub(e).normalize(),es.copy(this.origin).sub(Dc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(po),a=es.dot(this.direction),h=-es.dot(po),u=es.lengthSq(),c=Math.abs(1-o*o);let l,f,d,p;if(c>0)if(l=o*h-a,f=o*a-h,p=r*c,l>=0)if(f>=-p)if(f<=p){const _=1/c;l*=_,f*=_,d=l*(l+o*f+2*a)+f*(o*l+f+2*h)+u}else f=r,l=Math.max(0,-(o*f+a)),d=-l*l+f*(f+2*h)+u;else f=-r,l=Math.max(0,-(o*f+a)),d=-l*l+f*(f+2*h)+u;else f<=-p?(l=Math.max(0,-(-o*r+a)),f=l>0?-r:Math.min(Math.max(-r,-h),r),d=-l*l+f*(f+2*h)+u):f<=p?(l=0,f=Math.min(Math.max(-r,-h),r),d=f*(f+2*h)+u):(l=Math.max(0,-(o*r+a)),f=l>0?r:Math.min(Math.max(-r,-h),r),d=-l*l+f*(f+2*h)+u);else f=o>0?-r:r,l=Math.max(0,-(o*f+a)),d=-l*l+f*(f+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,l),s&&s.copy(Dc).addScaledVector(po,f),d}intersectSphere(e,t){Bi.subVectors(e.center,this.origin);const n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,h;const u=1/this.direction.x,c=1/this.direction.y,l=1/this.direction.z,f=this.origin;return u>=0?(n=(e.min.x-f.x)*u,s=(e.max.x-f.x)*u):(n=(e.max.x-f.x)*u,s=(e.min.x-f.x)*u),c>=0?(r=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(r=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),l>=0?(a=(e.min.z-f.z)*l,h=(e.max.z-f.z)*l):(a=(e.max.z-f.z)*l,h=(e.min.z-f.z)*l),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,s,r){Ic.subVectors(t,e),mo.subVectors(n,e),Lc.crossVectors(Ic,mo);let o=this.direction.dot(Lc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;es.subVectors(this.origin,e);const h=a*this.direction.dot(mo.crossVectors(es,mo));if(h<0)return null;const u=a*this.direction.dot(Ic.cross(es));if(u<0||h+u>o)return null;const c=-a*es.dot(Lc);return c<0?null:this.at(c/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nn{constructor(e,t,n,s,r,o,a,h,u,c,l,f,d,p,_,v){nn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,u,c,l,f,d,p,_,v)}set(e,t,n,s,r,o,a,h,u,c,l,f,d,p,_,v){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=h,m[2]=u,m[6]=c,m[10]=l,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nn().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Gs.setFromMatrixColumn(e,0).length(),r=1/Gs.setFromMatrixColumn(e,1).length(),o=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),u=Math.sin(s),c=Math.cos(r),l=Math.sin(r);if(e.order==="XYZ"){const f=o*c,d=o*l,p=a*c,_=a*l;t[0]=h*c,t[4]=-h*l,t[8]=u,t[1]=d+p*u,t[5]=f-_*u,t[9]=-a*h,t[2]=_-f*u,t[6]=p+d*u,t[10]=o*h}else if(e.order==="YXZ"){const f=h*c,d=h*l,p=u*c,_=u*l;t[0]=f+_*a,t[4]=p*a-d,t[8]=o*u,t[1]=o*l,t[5]=o*c,t[9]=-a,t[2]=d*a-p,t[6]=_+f*a,t[10]=o*h}else if(e.order==="ZXY"){const f=h*c,d=h*l,p=u*c,_=u*l;t[0]=f-_*a,t[4]=-o*l,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*c,t[9]=_-f*a,t[2]=-o*u,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){const f=o*c,d=o*l,p=a*c,_=a*l;t[0]=h*c,t[4]=p*u-d,t[8]=f*u+_,t[1]=h*l,t[5]=_*u+f,t[9]=d*u-p,t[2]=-u,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){const f=o*h,d=o*u,p=a*h,_=a*u;t[0]=h*c,t[4]=_-f*l,t[8]=p*l+d,t[1]=l,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=d*l+p,t[10]=f-_*l}else if(e.order==="XZY"){const f=o*h,d=o*u,p=a*h,_=a*u;t[0]=h*c,t[4]=-l,t[8]=u*c,t[1]=f*l+_,t[5]=o*c,t[9]=d*l-p,t[2]=p*l-d,t[6]=a*c,t[10]=_*l+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Id,e,Ld)}lookAt(e,t,n){const s=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),ts.crossVectors(n,ti),ts.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),ts.crossVectors(n,ti)),ts.normalize(),go.crossVectors(ti,ts),s[0]=ts.x,s[4]=go.x,s[8]=ti.x,s[1]=ts.y,s[5]=go.y,s[9]=ti.y,s[2]=ts.z,s[6]=go.z,s[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],h=n[8],u=n[12],c=n[1],l=n[5],f=n[9],d=n[13],p=n[2],_=n[6],v=n[10],m=n[14],S=n[3],E=n[7],y=n[11],F=n[15],z=s[0],X=s[4],U=s[8],T=s[12],w=s[1],j=s[5],te=s[9],re=s[13],ue=s[2],ae=s[6],xe=s[10],Ve=s[14],fe=s[3],Pe=s[7],Fe=s[11],Ke=s[15];return r[0]=o*z+a*w+h*ue+u*fe,r[4]=o*X+a*j+h*ae+u*Pe,r[8]=o*U+a*te+h*xe+u*Fe,r[12]=o*T+a*re+h*Ve+u*Ke,r[1]=c*z+l*w+f*ue+d*fe,r[5]=c*X+l*j+f*ae+d*Pe,r[9]=c*U+l*te+f*xe+d*Fe,r[13]=c*T+l*re+f*Ve+d*Ke,r[2]=p*z+_*w+v*ue+m*fe,r[6]=p*X+_*j+v*ae+m*Pe,r[10]=p*U+_*te+v*xe+m*Fe,r[14]=p*T+_*re+v*Ve+m*Ke,r[3]=S*z+E*w+y*ue+F*fe,r[7]=S*X+E*j+y*ae+F*Pe,r[11]=S*U+E*te+y*xe+F*Fe,r[15]=S*T+E*re+y*Ve+F*Ke,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],h=e[9],u=e[13],c=e[2],l=e[6],f=e[10],d=e[14],p=e[3],_=e[7],v=e[11],m=e[15];return p*(+r*h*l-s*u*l-r*a*f+n*u*f+s*a*d-n*h*d)+_*(+t*h*d-t*u*f+r*o*f-s*o*d+s*u*c-r*h*c)+v*(+t*u*l-t*a*d-r*o*l+n*o*d+r*a*c-n*u*c)+m*(-s*a*c-t*h*l+t*a*f+s*o*l-n*o*f+n*h*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],c=e[8],l=e[9],f=e[10],d=e[11],p=e[12],_=e[13],v=e[14],m=e[15],S=l*v*u-_*f*u+_*h*d-a*v*d-l*h*m+a*f*m,E=p*f*u-c*v*u-p*h*d+o*v*d+c*h*m-o*f*m,y=c*_*u-p*l*u+p*a*d-o*_*d-c*a*m+o*l*m,F=p*l*h-c*_*h-p*a*f+o*_*f+c*a*v-o*l*v,z=t*S+n*E+s*y+r*F;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/z;return e[0]=S*X,e[1]=(_*f*r-l*v*r-_*s*d+n*v*d+l*s*m-n*f*m)*X,e[2]=(a*v*r-_*h*r+_*s*u-n*v*u-a*s*m+n*h*m)*X,e[3]=(l*h*r-a*f*r-l*s*u+n*f*u+a*s*d-n*h*d)*X,e[4]=E*X,e[5]=(c*v*r-p*f*r+p*s*d-t*v*d-c*s*m+t*f*m)*X,e[6]=(p*h*r-o*v*r-p*s*u+t*v*u+o*s*m-t*h*m)*X,e[7]=(o*f*r-c*h*r+c*s*u-t*f*u-o*s*d+t*h*d)*X,e[8]=y*X,e[9]=(p*l*r-c*_*r-p*n*d+t*_*d+c*n*m-t*l*m)*X,e[10]=(o*_*r-p*a*r+p*n*u-t*_*u-o*n*m+t*a*m)*X,e[11]=(c*a*r-o*l*r-c*n*u+t*l*u+o*n*d-t*a*d)*X,e[12]=F*X,e[13]=(c*_*s-p*l*s+p*n*f-t*_*f-c*n*v+t*l*v)*X,e[14]=(p*a*s-o*_*s-p*n*h+t*_*h+o*n*v-t*a*v)*X,e[15]=(o*l*s-c*a*s+c*n*h-t*l*h-o*n*f+t*a*f)*X,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,h=e.z,u=r*o,c=r*a;return this.set(u*o+n,u*a-s*h,u*h+s*a,0,u*a+s*h,c*a+n,c*h-s*o,0,u*h-s*a,c*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,h=t._w,u=r+r,c=o+o,l=a+a,f=r*u,d=r*c,p=r*l,_=o*c,v=o*l,m=a*l,S=h*u,E=h*c,y=h*l,F=n.x,z=n.y,X=n.z;return s[0]=(1-(_+m))*F,s[1]=(d+y)*F,s[2]=(p-E)*F,s[3]=0,s[4]=(d-y)*z,s[5]=(1-(f+m))*z,s[6]=(v+S)*z,s[7]=0,s[8]=(p+E)*X,s[9]=(v-S)*X,s[10]=(1-(f+_))*X,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Gs.set(s[0],s[1],s[2]).length();const o=Gs.set(s[4],s[5],s[6]).length(),a=Gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],xi.copy(this);const u=1/r,c=1/o,l=1/a;return xi.elements[0]*=u,xi.elements[1]*=u,xi.elements[2]*=u,xi.elements[4]*=c,xi.elements[5]*=c,xi.elements[6]*=c,xi.elements[8]*=l,xi.elements[9]*=l,xi.elements[10]*=l,t.setFromRotationMatrix(xi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=bi,h=!1){const u=this.elements,c=2*r/(t-e),l=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let p,_;if(h)p=r/(o-r),_=o*r/(o-r);else if(a===bi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===qr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=l,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=bi,h=!1){const u=this.elements,c=2/(t-e),l=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let p,_;if(h)p=1/(o-r),_=o/(o-r);else if(a===bi)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===qr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=l,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=p,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Gs=new $,xi=new nn,Id=new $(0,0,0),Ld=new $(1,1,1),ts=new $,go=new $,ti=new $,wu=new nn,Au=new _r;class pi{constructor(e=0,t=0,n=0,s=pi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],h=s[1],u=s[5],c=s[9],l=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-l,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Au.setFromEuler(this),this.setFromQuaternion(Au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pi.DEFAULT_ORDER="XYZ";class fc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let zd=0;const Ru=new $,Hs=new _r,ki=new nn,xo=new $,Tr=new $,Ud=new $,Nd=new _r,Cu=new $(1,0,0),Pu=new $(0,1,0),Du=new $(0,0,1),Iu={type:"added"},Fd={type:"removed"},Ws={type:"childadded",child:null},zc={type:"childremoved",child:null};class on extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const e=new $,t=new pi,n=new _r,s=new $(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nn},normalMatrix:{value:new Yt}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(Cu,e)}rotateY(e){return this.rotateOnAxis(Pu,e)}rotateZ(e){return this.rotateOnAxis(Du,e)}translateOnAxis(e,t){return Ru.copy(e).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cu,e)}translateY(e){return this.translateOnAxis(Pu,e)}translateZ(e){return this.translateOnAxis(Du,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xo.copy(e):xo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Tr,xo,this.up):ki.lookAt(xo,Tr,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(ki),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Iu),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fd),zc.child=e,this.dispatchEvent(zc),zc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Iu),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,Ud),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Nd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const h=a.shapes;if(Array.isArray(h))for(let u=0,c=h.length;u<c;u++){const l=h[u];r(e.shapes,l)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let h=0,u=this.material.length;h<u;h++)a.push(r(e.materials,this.material[h]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const h=this.animations[a];s.animations.push(r(e.animations,h))}}if(t){const a=o(e.geometries),h=o(e.materials),u=o(e.textures),c=o(e.images),l=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),c.length>0&&(n.images=c),l.length>0&&(n.shapes=l),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const h=[];for(const u in a){const c=a[u];delete c.metadata,h.push(c)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}on.DEFAULT_UP=new $(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vi=new $,Vi=new $,Uc=new $,Gi=new $,Xs=new $,qs=new $,Lu=new $,Nc=new $,Fc=new $,Oc=new $,Bc=new fn,kc=new fn,Vc=new fn;class Jn{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),vi.subVectors(e,t),s.cross(vi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){vi.subVectors(s,t),Vi.subVectors(n,t),Uc.subVectors(e,t);const o=vi.dot(vi),a=vi.dot(Vi),h=vi.dot(Uc),u=Vi.dot(Vi),c=Vi.dot(Uc),l=o*u-a*a;if(l===0)return r.set(0,0,0),null;const f=1/l,d=(u*h-a*c)*f,p=(o*c-a*h)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,n,s,r,o,a,h){return this.getBarycoord(e,t,n,s,Gi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Gi.x),h.addScaledVector(o,Gi.y),h.addScaledVector(a,Gi.z),h)}static getInterpolatedAttribute(e,t,n,s,r,o){return Bc.setScalar(0),kc.setScalar(0),Vc.setScalar(0),Bc.fromBufferAttribute(e,t),kc.fromBufferAttribute(e,n),Vc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Bc,r.x),o.addScaledVector(kc,r.y),o.addScaledVector(Vc,r.z),o}static isFrontFacing(e,t,n,s){return vi.subVectors(n,t),Vi.subVectors(e,t),vi.cross(Vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),vi.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Jn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Jn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Jn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Jn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Jn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Xs.subVectors(s,n),qs.subVectors(r,n),Nc.subVectors(e,n);const h=Xs.dot(Nc),u=qs.dot(Nc);if(h<=0&&u<=0)return t.copy(n);Fc.subVectors(e,s);const c=Xs.dot(Fc),l=qs.dot(Fc);if(c>=0&&l<=c)return t.copy(s);const f=h*l-c*u;if(f<=0&&h>=0&&c<=0)return o=h/(h-c),t.copy(n).addScaledVector(Xs,o);Oc.subVectors(e,r);const d=Xs.dot(Oc),p=qs.dot(Oc);if(p>=0&&d<=p)return t.copy(r);const _=d*u-h*p;if(_<=0&&u>=0&&p<=0)return a=u/(u-p),t.copy(n).addScaledVector(qs,a);const v=c*p-d*l;if(v<=0&&l-c>=0&&d-p>=0)return Lu.subVectors(r,s),a=(l-c)/(l-c+(d-p)),t.copy(s).addScaledVector(Lu,a);const m=1/(v+_+f);return o=_*m,a=f*m,t.copy(n).addScaledVector(Xs,o).addScaledVector(qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},vo={h:0,s:0,l:0};function Gc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class zt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,sn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=sn.workingColorSpace){return this.r=e,this.g=t,this.b=n,sn.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=sn.workingColorSpace){if(e=jl(e,1),t=Jt(t,0,1),n=Jt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Gc(o,r,e+1/3),this.g=Gc(o,r,e),this.b=Gc(o,r,e-1/3)}return sn.colorSpaceToWorking(this,s),this}setStyle(e,t=an){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){const n=Mf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return sn.workingToColorSpace(kn.copy(this),e),Math.round(Jt(kn.r*255,0,255))*65536+Math.round(Jt(kn.g*255,0,255))*256+Math.round(Jt(kn.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=sn.workingColorSpace){sn.workingToColorSpace(kn.copy(this),t);const n=kn.r,s=kn.g,r=kn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let h,u;const c=(a+o)/2;if(a===o)h=0,u=0;else{const l=o-a;switch(u=c<=.5?l/(o+a):l/(2-o-a),o){case n:h=(s-r)/l+(s<r?6:0);break;case s:h=(r-n)/l+2;break;case r:h=(n-s)/l+4;break}h/=6}return e.h=h,e.s=u,e.l=c,e}getRGB(e,t=sn.workingColorSpace){return sn.workingToColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=an){sn.workingToColorSpace(kn.copy(this),e);const t=kn.r,n=kn.g,s=kn.b;return e!==an?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ns),this.setHSL(ns.h+e,ns.s+t,ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ns),e.getHSL(vo);const n=Vr(ns.h,vo.h,t),s=Vr(ns.s,vo.s,t),r=Vr(ns.l,vo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new zt;zt.NAMES=Mf;let Od=0;class Ai extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Ui(),this.name="",this.type="Material",this.blending=ws,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sa,this.blendDst=ra,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sa&&(n.blendSrc=this.blendSrc),this.blendDst!==ra&&(n.blendDst=this.blendDst),this.blendEquation!==hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const h=r[a];delete h.metadata,o.push(h)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class zn extends Ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bn=new $,_o=new Ze;let Bd=0;class Fn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xa,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix3(e),this.setXY(t,_o.x,_o.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=hn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Si(t,this.array)),t}setX(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Si(t,this.array)),t}setY(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Si(t,this.array)),t}setW(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),n=hn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),n=hn(n,this.array),s=hn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),n=hn(n,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xa&&(e.usage=this.usage),e}}class Zl extends Fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Jl extends Fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class kt extends Fn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let kd=0;const ui=new nn,Hc=new on,js=new $,ni=new wi,wr=new wi,Dn=new $;class Kt extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mf(e)?Jl:Zl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,n){return ui.makeTranslation(e,t,n),this.applyMatrix4(ui),this}scale(e,t,n){return ui.makeScale(e,t,n),this.applyMatrix4(ui),this}lookAt(e){return Hc.lookAt(e),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const n=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];wr.setFromBufferAttribute(a),this.morphTargetsRelative?(Dn.addVectors(ni.min,wr.min),ni.expandByPoint(Dn),Dn.addVectors(ni.max,wr.max),ni.expandByPoint(Dn)):(ni.expandByPoint(wr.min),ni.expandByPoint(wr.max))}ni.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Dn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],h=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)Dn.fromBufferAttribute(a,u),h&&(js.fromBufferAttribute(e,u),Dn.add(js)),s=Math.max(s,n.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],h=[];for(let U=0;U<n.count;U++)a[U]=new $,h[U]=new $;const u=new $,c=new $,l=new $,f=new Ze,d=new Ze,p=new Ze,_=new $,v=new $;function m(U,T,w){u.fromBufferAttribute(n,U),c.fromBufferAttribute(n,T),l.fromBufferAttribute(n,w),f.fromBufferAttribute(r,U),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,w),c.sub(u),l.sub(u),d.sub(f),p.sub(f);const j=1/(d.x*p.y-p.x*d.y);isFinite(j)&&(_.copy(c).multiplyScalar(p.y).addScaledVector(l,-d.y).multiplyScalar(j),v.copy(l).multiplyScalar(d.x).addScaledVector(c,-p.x).multiplyScalar(j),a[U].add(_),a[T].add(_),a[w].add(_),h[U].add(v),h[T].add(v),h[w].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let U=0,T=S.length;U<T;++U){const w=S[U],j=w.start,te=w.count;for(let re=j,ue=j+te;re<ue;re+=3)m(e.getX(re+0),e.getX(re+1),e.getX(re+2))}const E=new $,y=new $,F=new $,z=new $;function X(U){F.fromBufferAttribute(s,U),z.copy(F);const T=a[U];E.copy(T),E.sub(F.multiplyScalar(F.dot(T))).normalize(),y.crossVectors(z,T);const j=y.dot(h[U])<0?-1:1;o.setXYZW(U,E.x,E.y,E.z,j)}for(let U=0,T=S.length;U<T;++U){const w=S[U],j=w.start,te=w.count;for(let re=j,ue=j+te;re<ue;re+=3)X(e.getX(re+0)),X(e.getX(re+1)),X(e.getX(re+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new $,r=new $,o=new $,a=new $,h=new $,u=new $,c=new $,l=new $;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),_=e.getX(f+1),v=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,v),c.subVectors(o,r),l.subVectors(s,r),c.cross(l),a.fromBufferAttribute(n,p),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,v),a.add(c),h.add(c),u.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,h.x,h.y,h.z),n.setXYZ(v,u.x,u.y,u.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),c.subVectors(o,r),l.subVectors(s,r),c.cross(l),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dn.fromBufferAttribute(e,t),Dn.normalize(),e.setXYZ(t,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function e(a,h){const u=a.array,c=a.itemSize,l=a.normalized,f=new u.constructor(h.length*c);let d=0,p=0;for(let _=0,v=h.length;_<v;_++){a.isInterleavedBufferAttribute?d=h[_]*a.data.stride+a.offset:d=h[_]*c;for(let m=0;m<c;m++)f[p++]=u[d++]}return new Fn(f,c,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Kt,n=this.index.array,s=this.attributes;for(const a in s){const h=s[a],u=e(h,n);t.setAttribute(a,u)}const r=this.morphAttributes;for(const a in r){const h=[],u=r[a];for(let c=0,l=u.length;c<l;c++){const f=u[c],d=e(f,n);h.push(d)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,h=o.length;a<h;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const u in h)h[u]!==void 0&&(e[u]=h[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const u=n[h];e.data.attributes[h]=u.toJSON(e.data)}const s={};let r=!1;for(const h in this.morphAttributes){const u=this.morphAttributes[h],c=[];for(let l=0,f=u.length;l<f;l++){const d=u[l];c.push(d.toJSON(e.data))}c.length>0&&(s[h]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const u in s){const c=s[u];this.setAttribute(u,c.clone(t))}const r=e.morphAttributes;for(const u in r){const c=[],l=r[u];for(let f=0,d=l.length;f<d;f++)c.push(l[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const l=o[u];this.addGroup(l.start,l.count,l.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zu=new nn,xs=new no,Mo=new fs,Uu=new $,So=new $,yo=new $,Eo=new $,Wc=new $,bo=new $,Nu=new $,To=new $;class je extends on{constructor(e=new Kt,t=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){bo.set(0,0,0);for(let h=0,u=r.length;h<u;h++){const c=a[h],l=r[h];c!==0&&(Wc.fromBufferAttribute(l,e),o?bo.addScaledVector(Wc,c):bo.addScaledVector(Wc.sub(t),c))}t.add(bo)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),xs.copy(e.ray).recast(e.near),!(Mo.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Mo,Uu)===null||xs.origin.distanceToSquared(Uu)>(e.far-e.near)**2))&&(zu.copy(r).invert(),xs.copy(e.ray).applyMatrix4(zu),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,l=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const v=f[p],m=o[v.materialIndex],S=Math.max(v.start,d.start),E=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let y=S,F=E;y<F;y+=3){const z=a.getX(y),X=a.getX(y+1),U=a.getX(y+2);s=wo(this,m,e,n,u,c,l,z,X,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let v=p,m=_;v<m;v+=3){const S=a.getX(v),E=a.getX(v+1),y=a.getX(v+2);s=wo(this,o,e,n,u,c,l,S,E,y),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const v=f[p],m=o[v.materialIndex],S=Math.max(v.start,d.start),E=Math.min(h.count,Math.min(v.start+v.count,d.start+d.count));for(let y=S,F=E;y<F;y+=3){const z=y,X=y+1,U=y+2;s=wo(this,m,e,n,u,c,l,z,X,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(h.count,d.start+d.count);for(let v=p,m=_;v<m;v+=3){const S=v,E=v+1,y=v+2;s=wo(this,o,e,n,u,c,l,S,E,y),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}}function Vd(i,e,t,n,s,r,o,a){let h;if(e.side===Un?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,e.side===Ni,a),h===null)return null;To.copy(a),To.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(To);return u<t.near||u>t.far?null:{distance:u,point:To.clone(),object:i}}function wo(i,e,t,n,s,r,o,a,h,u){i.getVertexPosition(a,So),i.getVertexPosition(h,yo),i.getVertexPosition(u,Eo);const c=Vd(i,e,t,n,So,yo,Eo,Nu);if(c){const l=new $;Jn.getBarycoord(Nu,So,yo,Eo,l),s&&(c.uv=Jn.getInterpolatedAttribute(s,a,h,u,l,new Ze)),r&&(c.uv1=Jn.getInterpolatedAttribute(r,a,h,u,l,new Ze)),o&&(c.normal=Jn.getInterpolatedAttribute(o,a,h,u,l,new $),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:h,c:u,normal:new $,materialIndex:0};Jn.getNormal(So,yo,Eo,f.normal),c.face=f,c.barycoord=l}return c}class mi extends Kt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const h=[],u=[],c=[],l=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(l,2));function p(_,v,m,S,E,y,F,z,X,U,T){const w=y/X,j=F/U,te=y/2,re=F/2,ue=z/2,ae=X+1,xe=U+1;let Ve=0,fe=0;const Pe=new $;for(let Fe=0;Fe<xe;Fe++){const Ke=Fe*j-re;for(let Ue=0;Ue<ae;Ue++){const qe=Ue*w-te;Pe[_]=qe*S,Pe[v]=Ke*E,Pe[m]=ue,u.push(Pe.x,Pe.y,Pe.z),Pe[_]=0,Pe[v]=0,Pe[m]=z>0?1:-1,c.push(Pe.x,Pe.y,Pe.z),l.push(Ue/X),l.push(1-Fe/U),Ve+=1}}for(let Fe=0;Fe<U;Fe++)for(let Ke=0;Ke<X;Ke++){const Ue=f+Ke+ae*Fe,qe=f+Ke+ae*(Fe+1),ct=f+(Ke+1)+ae*(Fe+1),ze=f+(Ke+1)+ae*Fe;h.push(Ue,qe,ze),h.push(qe,ct,ze),fe+=6}a.addGroup(d,fe,T),d+=fe,f+=Ve}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function pr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function qn(i){const e={};for(let t=0;t<i.length;t++){const n=pr(i[t]);for(const s in n)e[s]=n[s]}return e}function Gd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:sn.workingColorSpace}const yi={clone:pr,merge:qn};var Hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends Ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hd,this.fragmentShader=Wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=Gd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class $l extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const is=new $,Fu=new Ze,Ou=new Ze;class oi extends $l{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=jr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jr*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,Fu,Ou),t.subVectors(Ou,Fu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(or*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const h=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*n/u,s*=o.width/h,n*=o.height/u}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ys=-90,Zs=1;class yf extends on{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new oi(Ys,Zs,e,t);s.layers=this.layers,this.add(s);const r=new oi(Ys,Zs,e,t);r.layers=this.layers,this.add(r);const o=new oi(Ys,Zs,e,t);o.layers=this.layers,this.add(o);const a=new oi(Ys,Zs,e,t);a.layers=this.layers,this.add(a);const h=new oi(Ys,Zs,e,t);h.layers=this.layers,this.add(h);const u=new oi(Ys,Zs,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,h]=t;for(const u of t)this.remove(u);if(e===bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,h,u,c]=this.children,l=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,c),e.setRenderTarget(l,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Kl extends Nn{constructor(e=[],t=Cs,n,s,r,o,a,h,u,c){super(e,t,n,s,r,o,a,h,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ef extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Kl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mi(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:Ln});r.uniforms.tEquirect.value=t;const o=new je(s,r),a=t.minFilter;return t.minFilter===ji&&(t.minFilter=ai),new yf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Ft extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xd={type:"move"};class ea{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,h=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const _ of e.hand.values()){const v=t.getJointPose(_,n),m=this._getHandJoint(u,_);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}const c=u.joints["index-finger-tip"],l=u.joints["thumb-tip"],f=c.position.distanceTo(l.position),d=.02,p=.005;u.inputState.pinching&&f>d+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=d-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xd)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class dc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(e),this.density=t}clone(){return new dc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ql{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(e),this.near=t,this.far=n}clone(){return new Ql(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class bf extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Tf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xa,this.updateRanges=[],this.version=0,this.uuid=Ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xn=new $;class Zr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyMatrix4(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyNormalMatrix(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.transformDirection(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=hn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=hn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=hn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=hn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=hn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Si(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=hn(t,this.array),n=hn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=hn(t,this.array),n=hn(n,this.array),s=hn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=hn(t,this.array),n=hn(n,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Zr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class wf extends Ai{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Js;const Ar=new $,$s=new $,Ks=new $,Qs=new Ze,Rr=new Ze,Af=new nn,Ao=new $,Cr=new $,Ro=new $,Bu=new Ze,Xc=new Ze,ku=new Ze;class qd extends on{constructor(e=new wf){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new Kt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Tf(t,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new Zr(n,3,0,!1)),Js.setAttribute("uv",new Zr(n,2,3,!1))}this.geometry=Js,this.material=e,this.center=new Ze(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),Af.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-Ks.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Co(Ao.set(-.5,-.5,0),Ks,o,$s,s,r),Co(Cr.set(.5,-.5,0),Ks,o,$s,s,r),Co(Ro.set(.5,.5,0),Ks,o,$s,s,r),Bu.set(0,0),Xc.set(1,0),ku.set(1,1);let a=e.ray.intersectTriangle(Ao,Cr,Ro,!1,Ar);if(a===null&&(Co(Cr.set(-.5,.5,0),Ks,o,$s,s,r),Xc.set(0,1),a=e.ray.intersectTriangle(Ao,Ro,Cr,!1,Ar),a===null))return;const h=e.ray.origin.distanceTo(Ar);h<e.near||h>e.far||t.push({distance:h,point:Ar.clone(),uv:Jn.getInterpolation(Ar,Ao,Cr,Ro,Bu,Xc,ku,new Ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Co(i,e,t,n,s,r){Qs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Rr.x=r*Qs.x-s*Qs.y,Rr.y=s*Qs.x+r*Qs.y):Rr.copy(Qs),i.copy(e),i.x+=Rr.x,i.y+=Rr.y,i.applyMatrix4(Af)}class Mr extends Nn{constructor(e=null,t=1,n=1,s,r,o,a,h,u=Gn,c=Gn,l,f){super(null,o,a,h,u,c,s,r,l,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _l extends Fn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const er=new nn,Vu=new nn,Po=[],Gu=new wi,jd=new nn,Pr=new je,Dr=new fs;class Sn extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _l(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),Gu.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(Gu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),Dr.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),e.ray.intersectsSphere(Dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),Vu.multiplyMatrices(n,er),Pr.matrixWorld=Vu,Pr.raycast(e,Po);for(let o=0,a=Po.length;o<a;o++){const h=Po[o];h.instanceId=r,h.object=this,t.push(h)}Po.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _l(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mr(new Float32Array(s*this.count),s,this.count,ac,fi));const r=this.morphTexture.source.data.data;let o=0;for(let u=0;u<n.length;u++)o+=n[u];const a=this.geometry.morphTargetsRelative?1:1-o,h=s*e;r[h]=a,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const qc=new $,Yd=new $,Zd=new Yt;class os{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=qc.subVectors(n,t).cross(Yd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(qc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Zd.getNormalMatrix(e),s=this.coplanarPoint(qc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vs=new fs,Jd=new Ze(.5,.5),Do=new $;class pc{constructor(e=new os,t=new os,n=new os,s=new os,r=new os,o=new os){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bi,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],h=r[2],u=r[3],c=r[4],l=r[5],f=r[6],d=r[7],p=r[8],_=r[9],v=r[10],m=r[11],S=r[12],E=r[13],y=r[14],F=r[15];if(s[0].setComponents(u-o,d-c,m-p,F-S).normalize(),s[1].setComponents(u+o,d+c,m+p,F+S).normalize(),s[2].setComponents(u+a,d+l,m+_,F+E).normalize(),s[3].setComponents(u-a,d-l,m-_,F-E).normalize(),n)s[4].setComponents(h,f,v,y).normalize(),s[5].setComponents(u-h,d-f,m-v,F-y).normalize();else if(s[4].setComponents(u-h,d-f,m-v,F-y).normalize(),t===bi)s[5].setComponents(u+h,d+f,m+v,F+y).normalize();else if(t===qr)s[5].setComponents(h,f,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);const t=Jd.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Do.x=s.normal.x>0?e.max.x:e.min.x,Do.y=s.normal.y>0?e.max.y:e.min.y,Do.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ls extends Ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ja=new $,Ya=new $,Hu=new nn,Ir=new no,Io=new fs,jc=new $,Wu=new $;class Rf extends on{constructor(e=new Kt,t=new Ls){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ja.fromBufferAttribute(t,s-1),Ya.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ja.distanceTo(Ya);e.setAttribute("lineDistance",new kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;Hu.copy(s).invert(),Ir.copy(e.ray).applyMatrix4(Hu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,u=this.isLineSegments?2:1,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let _=d,v=p-1;_<v;_+=u){const m=c.getX(_),S=c.getX(_+1),E=Lo(this,e,Ir,h,m,S,_);E&&t.push(E)}if(this.isLineLoop){const _=c.getX(p-1),v=c.getX(d),m=Lo(this,e,Ir,h,_,v,p-1);m&&t.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,v=p-1;_<v;_+=u){const m=Lo(this,e,Ir,h,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=Lo(this,e,Ir,h,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Lo(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(ja.fromBufferAttribute(a,s),Ya.fromBufferAttribute(a,r),t.distanceSqToSegment(ja,Ya,jc,Wu)>n)return;jc.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(jc);if(!(u<e.near||u>e.far))return{distance:u,point:Wu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Xu=new $,qu=new $;class mr extends Rf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Xu.fromBufferAttribute(t,s),qu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xu.distanceTo(qu);e.setAttribute("lineDistance",new kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class eu extends Ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ju=new nn,Ml=new no,zo=new fs,Uo=new $;class Cf extends on{constructor(e=new Kt,t=new eu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(s),zo.radius+=r,e.ray.intersectsSphere(zo)===!1)return;ju.copy(s).invert(),Ml.copy(e.ray).applyMatrix4(ju);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,u=n.index,l=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,_=d;p<_;p++){const v=u.getX(p);Uo.fromBufferAttribute(l,v),Yu(Uo,v,h,s,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,_=d;p<_;p++)Uo.fromBufferAttribute(l,p),Yu(Uo,p,h,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Yu(i,e,t,n,s,r,o){const a=Ml.distanceSqToPoint(i);if(a<t){const h=new $;Ml.closestPointToPoint(i,h),h.applyMatrix4(n);const u=s.ray.origin.distanceTo(h);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class In extends Nn{constructor(e,t,n,s,r,o,a,h,u){super(e,t,n,s,r,o,a,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mc extends Nn{constructor(e,t,n=ls,s,r,o,a=Gn,h=Gn,u,c=fr,l=1){if(c!==fr&&c!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:l};super(f,s,r,o,a,h,c,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class tu extends Nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class nu extends Kt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],h=[],u=[],c=t/2,l=Math.PI/2*e,f=t,d=2*l+f,p=n*2+r,_=s+1,v=new $,m=new $;for(let S=0;S<=p;S++){let E=0,y=0,F=0,z=0;if(S<=n){const T=S/n,w=T*Math.PI/2;y=-c-e*Math.cos(w),F=e*Math.sin(w),z=-e*Math.cos(w),E=T*l}else if(S<=n+r){const T=(S-n)/r;y=-c+T*t,F=e,z=0,E=l+T*f}else{const T=(S-n-r)/n,w=T*Math.PI/2;y=c+e*Math.sin(w),F=e*Math.cos(w),z=e*Math.sin(w),E=l+f+T*l}const X=Math.max(0,Math.min(1,E/d));let U=0;S===0?U=.5/s:S===p&&(U=-.5/s);for(let T=0;T<=s;T++){const w=T/s,j=w*Math.PI*2,te=Math.sin(j),re=Math.cos(j);m.x=-F*re,m.y=y,m.z=F*te,a.push(m.x,m.y,m.z),v.set(-F*re,z,F*te),v.normalize(),h.push(v.x,v.y,v.z),u.push(w+U,X)}if(S>0){const T=(S-1)*_;for(let w=0;w<s;w++){const j=T+w,te=T+w+1,re=S*_+w,ue=S*_+w+1;o.push(j,te,re),o.push(te,ue,re)}}}this.setIndex(o),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class cr extends Kt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],h=[],u=new $,c=new Ze;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let l=0,f=3;l<=t;l++,f+=3){const d=n+l/t*s;u.x=e*Math.cos(d),u.y=e*Math.sin(d),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[f]/e+1)/2,c.y=(o[f+1]/e+1)/2,h.push(c.x,c.y)}for(let l=1;l<=t;l++)r.push(l,l+1,0);this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class un extends Kt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};const u=this;s=Math.floor(s),r=Math.floor(r);const c=[],l=[],f=[],d=[];let p=0;const _=[],v=n/2;let m=0;S(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(c),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(d,2));function S(){const y=new $,F=new $;let z=0;const X=(t-e)/n;for(let U=0;U<=r;U++){const T=[],w=U/r,j=w*(t-e)+e;for(let te=0;te<=s;te++){const re=te/s,ue=re*h+a,ae=Math.sin(ue),xe=Math.cos(ue);F.x=j*ae,F.y=-w*n+v,F.z=j*xe,l.push(F.x,F.y,F.z),y.set(ae,X,xe).normalize(),f.push(y.x,y.y,y.z),d.push(re,1-w),T.push(p++)}_.push(T)}for(let U=0;U<s;U++)for(let T=0;T<r;T++){const w=_[T][U],j=_[T+1][U],te=_[T+1][U+1],re=_[T][U+1];(e>0||T!==0)&&(c.push(w,j,re),z+=3),(t>0||T!==r-1)&&(c.push(j,te,re),z+=3)}u.addGroup(m,z,0),m+=z}function E(y){const F=p,z=new Ze,X=new $;let U=0;const T=y===!0?e:t,w=y===!0?1:-1;for(let te=1;te<=s;te++)l.push(0,v*w,0),f.push(0,w,0),d.push(.5,.5),p++;const j=p;for(let te=0;te<=s;te++){const ue=te/s*h+a,ae=Math.cos(ue),xe=Math.sin(ue);X.x=T*xe,X.y=v*w,X.z=T*ae,l.push(X.x,X.y,X.z),f.push(0,w,0),z.x=ae*.5+.5,z.y=xe*.5*w+.5,d.push(z.x,z.y),p++}for(let te=0;te<s;te++){const re=F+te,ue=j+te;y===!0?c.push(ue,ue+1,re):c.push(ue+1,ue,re),U+=3}u.addGroup(m,U,y===!0?1:2),m+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new un(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class as extends un{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new as(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class io extends Kt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),u(n),c(),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(r.slice(),3)),this.setAttribute("uv",new kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const E=new $,y=new $,F=new $;for(let z=0;z<t.length;z+=3)d(t[z+0],E),d(t[z+1],y),d(t[z+2],F),h(E,y,F,S)}function h(S,E,y,F){const z=F+1,X=[];for(let U=0;U<=z;U++){X[U]=[];const T=S.clone().lerp(y,U/z),w=E.clone().lerp(y,U/z),j=z-U;for(let te=0;te<=j;te++)te===0&&U===z?X[U][te]=T:X[U][te]=T.clone().lerp(w,te/j)}for(let U=0;U<z;U++)for(let T=0;T<2*(z-U)-1;T++){const w=Math.floor(T/2);T%2===0?(f(X[U][w+1]),f(X[U+1][w]),f(X[U][w])):(f(X[U][w+1]),f(X[U+1][w+1]),f(X[U+1][w]))}}function u(S){const E=new $;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(S),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function c(){const S=new $;for(let E=0;E<r.length;E+=3){S.x=r[E+0],S.y=r[E+1],S.z=r[E+2];const y=v(S)/2/Math.PI+.5,F=m(S)/Math.PI+.5;o.push(y,1-F)}p(),l()}function l(){for(let S=0;S<o.length;S+=6){const E=o[S+0],y=o[S+2],F=o[S+4],z=Math.max(E,y,F),X=Math.min(E,y,F);z>.9&&X<.1&&(E<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),F<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,E){const y=S*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function p(){const S=new $,E=new $,y=new $,F=new $,z=new Ze,X=new Ze,U=new Ze;for(let T=0,w=0;T<r.length;T+=9,w+=6){S.set(r[T+0],r[T+1],r[T+2]),E.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),z.set(o[w+0],o[w+1]),X.set(o[w+2],o[w+3]),U.set(o[w+4],o[w+5]),F.copy(S).add(E).add(y).divideScalar(3);const j=v(F);_(z,w+0,S,j),_(X,w+2,E,j),_(U,w+4,y,j)}}function _(S,E,y,F){F<0&&S.x===1&&(o[E]=S.x-1),y.x===0&&y.z===0&&(o[E]=F/2/Math.PI+.5)}function v(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new io(e.vertices,e.indices,e.radius,e.details)}}const No=new $,Fo=new $,Yc=new $,Oo=new Jn;class $d extends Kt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(or*t),o=e.getIndex(),a=e.getAttribute("position"),h=o?o.count:a.count,u=[0,0,0],c=["a","b","c"],l=new Array(3),f={},d=[];for(let p=0;p<h;p+=3){o?(u[0]=o.getX(p),u[1]=o.getX(p+1),u[2]=o.getX(p+2)):(u[0]=p,u[1]=p+1,u[2]=p+2);const{a:_,b:v,c:m}=Oo;if(_.fromBufferAttribute(a,u[0]),v.fromBufferAttribute(a,u[1]),m.fromBufferAttribute(a,u[2]),Oo.getNormal(Yc),l[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,l[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,l[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(l[0]===l[1]||l[1]===l[2]||l[2]===l[0]))for(let S=0;S<3;S++){const E=(S+1)%3,y=l[S],F=l[E],z=Oo[c[S]],X=Oo[c[E]],U=`${y}_${F}`,T=`${F}_${y}`;T in f&&f[T]?(Yc.dot(f[T].normal)<=r&&(d.push(z.x,z.y,z.z),d.push(X.x,X.y,X.z)),f[T]=null):U in f||(f[U]={index0:u[S],index1:u[E],normal:Yc.clone()})}}for(const p in f)if(f[p]){const{index0:_,index1:v}=f[p];No.fromBufferAttribute(a,_),Fo.fromBufferAttribute(a,v),d.push(No.x,No.y,No.z),d.push(Fo.x,Fo.y,Fo.z)}this.setAttribute("position",new kt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Ri{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,h=r-1,u;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),u=n[s]-o,u<0)a=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);const c=n[s],f=n[s+1]-c,d=(o-c)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),h=t||(o.isVector2?new Ze:new $);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new $,s=[],r=[],o=[],a=new $,h=new nn;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new $)}r[0]=new $,o[0]=new $;let u=Number.MAX_VALUE;const c=Math.abs(s[0].x),l=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=u&&(u=c,n.set(1,0,0)),l<=u&&(u=l,n.set(0,1,0)),f<=u&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Jt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(h.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class gc extends Ri{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(e,t=new Ze){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let h=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),l=Math.sin(this.aRotation),f=h-this.aX,d=u-this.aY;h=f*c-d*l+this.aX,u=f*l+d*c+this.aY}return n.set(h,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Pf extends gc{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function iu(){let i=0,e=0,t=0,n=0;function s(r,o,a,h){i=r,e=a,t=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,u){s(o,a,u*(a-r),u*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,u,c,l){let f=(o-r)/u-(a-r)/(u+c)+(a-o)/c,d=(a-o)/c-(h-o)/(c+l)+(h-a)/l;f*=c,d*=c,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Bo=new $,Zc=new iu,Jc=new iu,$c=new iu;class xc extends Ri{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new $){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let u,c;this.closed||a>0?u=s[(a-1)%r]:(Bo.subVectors(s[0],s[1]).add(s[0]),u=Bo);const l=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(Bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Bo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(u.distanceToSquared(l),d),_=Math.pow(l.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(c),d);_<1e-4&&(_=1),p<1e-4&&(p=_),v<1e-4&&(v=_),Zc.initNonuniformCatmullRom(u.x,l.x,f.x,c.x,p,_,v),Jc.initNonuniformCatmullRom(u.y,l.y,f.y,c.y,p,_,v),$c.initNonuniformCatmullRom(u.z,l.z,f.z,c.z,p,_,v)}else this.curveType==="catmullrom"&&(Zc.initCatmullRom(u.x,l.x,f.x,c.x,this.tension),Jc.initCatmullRom(u.y,l.y,f.y,c.y,this.tension),$c.initCatmullRom(u.z,l.z,f.z,c.z,this.tension));return n.set(Zc.calc(h),Jc.calc(h),$c.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new $().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Zu(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,h=i*a;return(2*t-2*n+r+o)*h+(-3*t+3*n-2*r-o)*a+r*i+t}function Kd(i,e){const t=1-i;return t*t*e}function Qd(i,e){return 2*(1-i)*i*e}function ep(i,e){return i*i*e}function Gr(i,e,t,n){return Kd(i,e)+Qd(i,t)+ep(i,n)}function tp(i,e){const t=1-i;return t*t*t*e}function np(i,e){const t=1-i;return 3*t*t*i*e}function ip(i,e){return 3*(1-i)*i*i*e}function sp(i,e){return i*i*i*e}function Hr(i,e,t,n,s){return tp(i,e)+np(i,t)+ip(i,n)+sp(i,s)}class su extends Ri{constructor(e=new Ze,t=new Ze,n=new Ze,s=new Ze){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ze){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hr(e,s.x,r.x,o.x,a.x),Hr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Df extends Ri{constructor(e=new $,t=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new $){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hr(e,s.x,r.x,o.x,a.x),Hr(e,s.y,r.y,o.y,a.y),Hr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ru extends Ri{constructor(e=new Ze,t=new Ze){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ze){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ze){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class If extends Ri{constructor(e=new $,t=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new $){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ou extends Ri{constructor(e=new Ze,t=new Ze,n=new Ze){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ze){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(e,s.x,r.x,o.x),Gr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class au extends Ri{constructor(e=new $,t=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(e,s.x,r.x,o.x),Gr(e,s.y,r.y,o.y),Gr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cu extends Ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ze){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,h=s[o===0?o:o-1],u=s[o],c=s[o>s.length-2?s.length-1:o+1],l=s[o>s.length-3?s.length-1:o+2];return n.set(Zu(a,h.x,u.x,c.x,l.x),Zu(a,h.y,u.y,c.y,l.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ze().fromArray(s))}return this}}var Za=Object.freeze({__proto__:null,ArcCurve:Pf,CatmullRomCurve3:xc,CubicBezierCurve:su,CubicBezierCurve3:Df,EllipseCurve:gc,LineCurve:ru,LineCurve3:If,QuadraticBezierCurve:ou,QuadraticBezierCurve3:au,SplineCurve:cu});class Lf extends Ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Za[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],h=a.getLength(),u=h===0?0:1-o/h;return a.getPointAt(u,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,h=o.getPoints(a);for(let u=0;u<h.length;u++){const c=h[u];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Za[s.type]().fromJSON(s))}return this}}class Ja extends Lf{constructor(e){super(),this.type="Path",this.currentPoint=new Ze,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new ru(this.currentPoint.clone(),new Ze(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new ou(this.currentPoint.clone(),new Ze(e,t),new Ze(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new su(this.currentPoint.clone(),new Ze(e,t),new Ze(n,s),new Ze(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new cu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+a,t+h,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,h){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,n,s,r,o,a,h),this}absellipse(e,t,n,s,r,o,a,h){const u=new gc(e,t,n,s,r,o,a,h);if(this.curves.length>0){const l=u.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ei extends Ja{constructor(e){super(e),this.uuid=Ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Ja().fromJSON(s))}return this}}function rp(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=zf(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,h,u;if(n&&(r=up(i,e,r,t)),i.length>80*t){a=1/0,h=1/0;let c=-1/0,l=-1/0;for(let f=t;f<s;f+=t){const d=i[f],p=i[f+1];d<a&&(a=d),p<h&&(h=p),d>c&&(c=d),p>l&&(l=p)}u=Math.max(c-a,l-h),u=u!==0?32767/u:0}return Jr(r,o,t,a,h,u,0),o}function zf(i,e,t,n,s){let r;if(s===Sp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ju(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ju(o/n|0,i[o],i[o+1],r);return r&&gr(r,r.next)&&(Kr(r),r=r.next),r}function zs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(gr(t,t.next)||gn(t.prev,t,t.next)===0)){if(Kr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Jr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&mp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const h=i.prev,u=i.next;if(r?ap(i,n,s,r):op(i)){e.push(h.i,i.i,u.i),Kr(i),i=u.next,a=u.next;continue}if(i=u,i===a){o?o===1?(i=cp(zs(i),e),Jr(i,e,t,n,s,r,2)):o===2&&lp(i,e,t,n,s,r):Jr(zs(i),e,t,n,s,r,1);break}}}function op(i){const e=i.prev,t=i,n=i.next;if(gn(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,h=t.y,u=n.y,c=Math.min(s,r,o),l=Math.min(a,h,u),f=Math.max(s,r,o),d=Math.max(a,h,u);let p=n.next;for(;p!==e;){if(p.x>=c&&p.x<=f&&p.y>=l&&p.y<=d&&Ur(s,a,r,h,o,u,p.x,p.y)&&gn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ap(i,e,t,n){const s=i.prev,r=i,o=i.next;if(gn(s,r,o)>=0)return!1;const a=s.x,h=r.x,u=o.x,c=s.y,l=r.y,f=o.y,d=Math.min(a,h,u),p=Math.min(c,l,f),_=Math.max(a,h,u),v=Math.max(c,l,f),m=Sl(d,p,e,t,n),S=Sl(_,v,e,t,n);let E=i.prevZ,y=i.nextZ;for(;E&&E.z>=m&&y&&y.z<=S;){if(E.x>=d&&E.x<=_&&E.y>=p&&E.y<=v&&E!==s&&E!==o&&Ur(a,c,h,l,u,f,E.x,E.y)&&gn(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=d&&y.x<=_&&y.y>=p&&y.y<=v&&y!==s&&y!==o&&Ur(a,c,h,l,u,f,y.x,y.y)&&gn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=m;){if(E.x>=d&&E.x<=_&&E.y>=p&&E.y<=v&&E!==s&&E!==o&&Ur(a,c,h,l,u,f,E.x,E.y)&&gn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=v&&y!==s&&y!==o&&Ur(a,c,h,l,u,f,y.x,y.y)&&gn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function cp(i,e){let t=i;do{const n=t.prev,s=t.next.next;!gr(n,s)&&Nf(n,t,t.next,s)&&$r(n,s)&&$r(s,n)&&(e.push(n.i,t.i,s.i),Kr(t),Kr(t.next),t=i=s),t=t.next}while(t!==i);return zs(t)}function lp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vp(o,a)){let h=Ff(o,a);o=zs(o,o.next),h=zs(h,h.next),Jr(o,e,t,n,s,r,0),Jr(h,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function up(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,h=r<o-1?e[r+1]*n:i.length,u=zf(i,a,h,n,!1);u===u.next&&(u.steiner=!0),s.push(xp(u))}s.sort(hp);for(let r=0;r<s.length;r++)t=fp(s[r],t);return t}function hp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function fp(i,e){const t=dp(i,e);if(!t)return e;const n=Ff(t,i);return zs(n,n.next),zs(t,t.next)}function dp(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(gr(i,t))return t;do{if(gr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const l=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(l<=n&&l>r&&(r=l,o=t.x<t.next.x?t:t.next,l===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,h=o.x,u=o.y;let c=1/0;t=o;do{if(n>=t.x&&t.x>=h&&n!==t.x&&Uf(s<u?n:r,s,h,u,s<u?r:n,s,t.x,t.y)){const l=Math.abs(s-t.y)/(n-t.x);$r(t,i)&&(l<c||l===c&&(t.x>o.x||t.x===o.x&&pp(o,t)))&&(o=t,c=l)}t=t.next}while(t!==a);return o}function pp(i,e){return gn(i.prev,i,e.prev)<0&&gn(e.next,i,i.next)<0}function mp(i,e,t,n){let s=i;do s.z===0&&(s.z=Sl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gp(s)}function gp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let h=t;for(;a>0||h>0&&o;)a!==0&&(h===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Sl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function xp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Uf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Ur(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Uf(i,e,t,n,s,r,o,a)}function vp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!_p(i,e)&&($r(i,e)&&$r(e,i)&&Mp(i,e)&&(gn(i.prev,i,e.prev)||gn(i,e.prev,e))||gr(i,e)&&gn(i.prev,i,i.next)>0&&gn(e.prev,e,e.next)>0)}function gn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function gr(i,e){return i.x===e.x&&i.y===e.y}function Nf(i,e,t,n){const s=Vo(gn(i,e,t)),r=Vo(gn(i,e,n)),o=Vo(gn(t,n,i)),a=Vo(gn(t,n,e));return!!(s!==r&&o!==a||s===0&&ko(i,t,e)||r===0&&ko(i,n,e)||o===0&&ko(t,i,n)||a===0&&ko(t,e,n))}function ko(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Vo(i){return i>0?1:i<0?-1:0}function _p(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Nf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function $r(i,e){return gn(i.prev,i,i.next)<0?gn(i,e,i.next)>=0&&gn(i,i.prev,e)>=0:gn(i,e,i.prev)<0||gn(i,i.next,e)<0}function Mp(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ff(i,e){const t=yl(i.i,i.x,i.y),n=yl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ju(i,e,t,n){const s=yl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class yp{static triangulate(e,t,n=2){return rp(e,t,n)}}class zi{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return zi.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];$u(e),Ku(n,e);let o=e.length;t.forEach($u);for(let h=0;h<t.length;h++)s.push(o),o+=t[h].length,Ku(n,t[h]);const a=yp.triangulate(n,s);for(let h=0;h<a.length;h+=3)r.push(a.slice(h,h+3));return r}}function $u(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ku(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Yi extends Kt{constructor(e=new Ei([new Ze(.5,.5),new Ze(-.5,.5),new Ze(-.5,-.5),new Ze(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,h=e.length;a<h;a++){const u=e[a];o(u)}this.setAttribute("position",new kt(s,3)),this.setAttribute("uv",new kt(r,2)),this.computeVertexNormals();function o(a){const h=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,l=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Ep;let E,y=!1,F,z,X,U;m&&(E=m.getSpacedPoints(c),y=!0,f=!1,F=m.computeFrenetFrames(c,!1),z=new $,X=new $,U=new $),f||(v=0,d=0,p=0,_=0);const T=a.extractPoints(u);let w=T.shape;const j=T.holes;if(!zi.isClockWise(w)){w=w.reverse();for(let Oe=0,Ee=j.length;Oe<Ee;Oe++){const Ae=j[Oe];zi.isClockWise(Ae)&&(j[Oe]=Ae.reverse())}}function re(Oe){const Ae=10000000000000001e-36;let Ie=Oe[0];for(let Be=1;Be<=Oe.length;Be++){const We=Be%Oe.length,Qe=Oe[We],At=Qe.x-Ie.x,Dt=Qe.y-Ie.y,V=At*At+Dt*Dt,A=Math.max(Math.abs(Qe.x),Math.abs(Qe.y),Math.abs(Ie.x),Math.abs(Ie.y)),he=Ae*A*A;if(V<=he){Oe.splice(We,1),Be--;continue}Ie=Qe}}re(w),j.forEach(re);const ue=j.length,ae=w;for(let Oe=0;Oe<ue;Oe++){const Ee=j[Oe];w=w.concat(Ee)}function xe(Oe,Ee,Ae){return Ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),Oe.clone().addScaledVector(Ee,Ae)}const Ve=w.length;function fe(Oe,Ee,Ae){let Ie,Be,We;const Qe=Oe.x-Ee.x,At=Oe.y-Ee.y,Dt=Ae.x-Oe.x,V=Ae.y-Oe.y,A=Qe*Qe+At*At,he=Qe*V-At*Dt;if(Math.abs(he)>Number.EPSILON){const G=Math.sqrt(A),pe=Math.sqrt(Dt*Dt+V*V),ne=Ee.x-At/G,Ge=Ee.y+Qe/G,Se=Ae.x-V/pe,b=Ae.y+Dt/pe,O=((Se-ne)*V-(b-Ge)*Dt)/(Qe*V-At*Dt);Ie=ne+Qe*O-Oe.x,Be=Ge+At*O-Oe.y;const R=Ie*Ie+Be*Be;if(R<=2)return new Ze(Ie,Be);We=Math.sqrt(R/2)}else{let G=!1;Qe>Number.EPSILON?Dt>Number.EPSILON&&(G=!0):Qe<-Number.EPSILON?Dt<-Number.EPSILON&&(G=!0):Math.sign(At)===Math.sign(V)&&(G=!0),G?(Ie=-At,Be=Qe,We=Math.sqrt(A)):(Ie=Qe,Be=At,We=Math.sqrt(A/2))}return new Ze(Ie/We,Be/We)}const Pe=[];for(let Oe=0,Ee=ae.length,Ae=Ee-1,Ie=Oe+1;Oe<Ee;Oe++,Ae++,Ie++)Ae===Ee&&(Ae=0),Ie===Ee&&(Ie=0),Pe[Oe]=fe(ae[Oe],ae[Ae],ae[Ie]);const Fe=[];let Ke,Ue=Pe.concat();for(let Oe=0,Ee=ue;Oe<Ee;Oe++){const Ae=j[Oe];Ke=[];for(let Ie=0,Be=Ae.length,We=Be-1,Qe=Ie+1;Ie<Be;Ie++,We++,Qe++)We===Be&&(We=0),Qe===Be&&(Qe=0),Ke[Ie]=fe(Ae[Ie],Ae[We],Ae[Qe]);Fe.push(Ke),Ue=Ue.concat(Ke)}let qe;if(v===0)qe=zi.triangulateShape(ae,j);else{const Oe=[],Ee=[];for(let Ae=0;Ae<v;Ae++){const Ie=Ae/v,Be=d*Math.cos(Ie*Math.PI/2),We=p*Math.sin(Ie*Math.PI/2)+_;for(let Qe=0,At=ae.length;Qe<At;Qe++){const Dt=xe(ae[Qe],Pe[Qe],We);_e(Dt.x,Dt.y,-Be),Ie===0&&Oe.push(Dt)}for(let Qe=0,At=ue;Qe<At;Qe++){const Dt=j[Qe];Ke=Fe[Qe];const V=[];for(let A=0,he=Dt.length;A<he;A++){const G=xe(Dt[A],Ke[A],We);_e(G.x,G.y,-Be),Ie===0&&V.push(G)}Ie===0&&Ee.push(V)}}qe=zi.triangulateShape(Oe,Ee)}const ct=qe.length,ze=p+_;for(let Oe=0;Oe<Ve;Oe++){const Ee=f?xe(w[Oe],Ue[Oe],ze):w[Oe];y?(X.copy(F.normals[0]).multiplyScalar(Ee.x),z.copy(F.binormals[0]).multiplyScalar(Ee.y),U.copy(E[0]).add(X).add(z),_e(U.x,U.y,U.z)):_e(Ee.x,Ee.y,0)}for(let Oe=1;Oe<=c;Oe++)for(let Ee=0;Ee<Ve;Ee++){const Ae=f?xe(w[Ee],Ue[Ee],ze):w[Ee];y?(X.copy(F.normals[Oe]).multiplyScalar(Ae.x),z.copy(F.binormals[Oe]).multiplyScalar(Ae.y),U.copy(E[Oe]).add(X).add(z),_e(U.x,U.y,U.z)):_e(Ae.x,Ae.y,l/c*Oe)}for(let Oe=v-1;Oe>=0;Oe--){const Ee=Oe/v,Ae=d*Math.cos(Ee*Math.PI/2),Ie=p*Math.sin(Ee*Math.PI/2)+_;for(let Be=0,We=ae.length;Be<We;Be++){const Qe=xe(ae[Be],Pe[Be],Ie);_e(Qe.x,Qe.y,l+Ae)}for(let Be=0,We=j.length;Be<We;Be++){const Qe=j[Be];Ke=Fe[Be];for(let At=0,Dt=Qe.length;At<Dt;At++){const V=xe(Qe[At],Ke[At],Ie);y?_e(V.x,V.y+E[c-1].y,E[c-1].x+Ae):_e(V.x,V.y,l+Ae)}}}ce(),le();function ce(){const Oe=s.length/3;if(f){let Ee=0,Ae=Ve*Ee;for(let Ie=0;Ie<ct;Ie++){const Be=qe[Ie];De(Be[2]+Ae,Be[1]+Ae,Be[0]+Ae)}Ee=c+v*2,Ae=Ve*Ee;for(let Ie=0;Ie<ct;Ie++){const Be=qe[Ie];De(Be[0]+Ae,Be[1]+Ae,Be[2]+Ae)}}else{for(let Ee=0;Ee<ct;Ee++){const Ae=qe[Ee];De(Ae[2],Ae[1],Ae[0])}for(let Ee=0;Ee<ct;Ee++){const Ae=qe[Ee];De(Ae[0]+Ve*c,Ae[1]+Ve*c,Ae[2]+Ve*c)}}n.addGroup(Oe,s.length/3-Oe,0)}function le(){const Oe=s.length/3;let Ee=0;Ne(ae,Ee),Ee+=ae.length;for(let Ae=0,Ie=j.length;Ae<Ie;Ae++){const Be=j[Ae];Ne(Be,Ee),Ee+=Be.length}n.addGroup(Oe,s.length/3-Oe,1)}function Ne(Oe,Ee){let Ae=Oe.length;for(;--Ae>=0;){const Ie=Ae;let Be=Ae-1;Be<0&&(Be=Oe.length-1);for(let We=0,Qe=c+v*2;We<Qe;We++){const At=Ve*We,Dt=Ve*(We+1),V=Ee+Ie+At,A=Ee+Be+At,he=Ee+Be+Dt,G=Ee+Ie+Dt;mt(V,A,he,G)}}}function _e(Oe,Ee,Ae){h.push(Oe),h.push(Ee),h.push(Ae)}function De(Oe,Ee,Ae){Nt(Oe),Nt(Ee),Nt(Ae);const Ie=s.length/3,Be=S.generateTopUV(n,s,Ie-3,Ie-2,Ie-1);J(Be[0]),J(Be[1]),J(Be[2])}function mt(Oe,Ee,Ae,Ie){Nt(Oe),Nt(Ee),Nt(Ie),Nt(Ee),Nt(Ae),Nt(Ie);const Be=s.length/3,We=S.generateSideWallUV(n,s,Be-6,Be-3,Be-2,Be-1);J(We[0]),J(We[1]),J(We[3]),J(We[1]),J(We[2]),J(We[3])}function Nt(Oe){s.push(h[Oe*3+0]),s.push(h[Oe*3+1]),s.push(h[Oe*3+2])}function J(Oe){r.push(Oe.x),r.push(Oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return bp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Za[s.type]().fromJSON(s)),new Yi(n,e.options)}}const Ep={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],h=e[n*3+1],u=e[s*3],c=e[s*3+1];return[new Ze(r,o),new Ze(a,h),new Ze(u,c)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],h=e[t*3+2],u=e[n*3],c=e[n*3+1],l=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],v=e[r*3+1],m=e[r*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new Ze(o,1-h),new Ze(u,1-l),new Ze(f,1-p),new Ze(_,1-m)]:[new Ze(a,1-h),new Ze(c,1-l),new Ze(d,1-p),new Ze(v,1-m)]}};function bp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class lr extends io{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new lr(e.radius,e.detail)}}class lu extends io{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new lu(e.radius,e.detail)}}class yn extends Kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),h=Math.floor(s),u=a+1,c=h+1,l=e/a,f=t/h,d=[],p=[],_=[],v=[];for(let m=0;m<c;m++){const S=m*f-o;for(let E=0;E<u;E++){const y=E*l-r;p.push(y,-S,0),_.push(0,0,1),v.push(E/a),v.push(1-m/h)}}for(let m=0;m<h;m++)for(let S=0;S<a;S++){const E=S+u*m,y=S+u*(m+1),F=S+1+u*(m+1),z=S+1+u*m;d.push(E,y,z),d.push(y,F,z)}this.setIndex(d),this.setAttribute("position",new kt(p,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yn(e.width,e.height,e.widthSegments,e.heightSegments)}}class xr extends Kt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],h=[],u=[],c=[];let l=e;const f=(t-e)/s,d=new $,p=new Ze;for(let _=0;_<=s;_++){for(let v=0;v<=n;v++){const m=r+v/n*o;d.x=l*Math.cos(m),d.y=l*Math.sin(m),h.push(d.x,d.y,d.z),u.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,c.push(p.x,p.y)}l+=f}for(let _=0;_<s;_++){const v=_*(n+1);for(let m=0;m<n;m++){const S=m+v,E=S,y=S+n+1,F=S+n+2,z=S+1;a.push(E,y,z),a.push(y,F,z)}}this.setIndex(a),this.setAttribute("position",new kt(h,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class so extends Kt{constructor(e=new Ei([new Ze(0,.5),new Ze(-.5,-.5),new Ze(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,h=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(a,h,c),a+=h,h=0;this.setIndex(n),this.setAttribute("position",new kt(s,3)),this.setAttribute("normal",new kt(r,3)),this.setAttribute("uv",new kt(o,2));function u(c){const l=s.length/3,f=c.extractPoints(t);let d=f.shape;const p=f.holes;zi.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,m=p.length;v<m;v++){const S=p[v];zi.isClockWise(S)===!0&&(p[v]=S.reverse())}const _=zi.triangulateShape(d,p);for(let v=0,m=p.length;v<m;v++){const S=p[v];d=d.concat(S)}for(let v=0,m=d.length;v<m;v++){const S=d[v];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let v=0,m=_.length;v<m;v++){const S=_[v],E=S[0]+l,y=S[1]+l,F=S[2]+l;n.push(E,y,F),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Tp(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new so(n,e.curveSegments)}}function Tp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class ri extends Kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const h=Math.min(o+a,Math.PI);let u=0;const c=[],l=new $,f=new $,d=[],p=[],_=[],v=[];for(let m=0;m<=n;m++){const S=[],E=m/n;let y=0;m===0&&o===0?y=.5/t:m===n&&h===Math.PI&&(y=-.5/t);for(let F=0;F<=t;F++){const z=F/t;l.x=-e*Math.cos(s+z*r)*Math.sin(o+E*a),l.y=e*Math.cos(o+E*a),l.z=e*Math.sin(s+z*r)*Math.sin(o+E*a),p.push(l.x,l.y,l.z),f.copy(l).normalize(),_.push(f.x,f.y,f.z),v.push(z+y,1-E),S.push(u++)}c.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){const E=c[m][S+1],y=c[m][S],F=c[m+1][S],z=c[m+1][S+1];(m!==0||o>0)&&d.push(E,y,z),(m!==n-1||h<Math.PI)&&d.push(y,F,z)}this.setIndex(d),this.setAttribute("position",new kt(p,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ri(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Qr extends Kt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],h=[],u=[],c=new $,l=new $,f=new $;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const _=p/s*r,v=d/n*Math.PI*2;l.x=(e+t*Math.cos(v))*Math.cos(_),l.y=(e+t*Math.cos(v))*Math.sin(_),l.z=t*Math.sin(v),a.push(l.x,l.y,l.z),c.x=e*Math.cos(_),c.y=e*Math.sin(_),f.subVectors(l,c).normalize(),h.push(f.x,f.y,f.z),u.push(p/s),u.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const _=(s+1)*d+p-1,v=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,S=(s+1)*d+p;o.push(_,v,S),o.push(v,m,S)}this.setIndex(o),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ro extends Kt{constructor(e=new au(new $(-1,-1,0),new $(-1,1,0),new $(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new $,h=new $,u=new Ze;let c=new $;const l=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(d,2));function _(){for(let E=0;E<t;E++)v(E);v(r===!1?t:0),S(),m()}function v(E){c=e.getPointAt(E/t,c);const y=o.normals[E],F=o.binormals[E];for(let z=0;z<=s;z++){const X=z/s*Math.PI*2,U=Math.sin(X),T=-Math.cos(X);h.x=T*y.x+U*F.x,h.y=T*y.y+U*F.y,h.z=T*y.z+U*F.z,h.normalize(),f.push(h.x,h.y,h.z),a.x=c.x+n*h.x,a.y=c.y+n*h.y,a.z=c.z+n*h.z,l.push(a.x,a.y,a.z)}}function m(){for(let E=1;E<=t;E++)for(let y=1;y<=s;y++){const F=(s+1)*(E-1)+(y-1),z=(s+1)*E+(y-1),X=(s+1)*E+y,U=(s+1)*(E-1)+y;p.push(F,z,U),p.push(z,X,U)}}function S(){for(let E=0;E<=t;E++)for(let y=0;y<=s;y++)u.x=E/t,u.y=y/s,d.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ro(new Za[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Of extends _n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ln extends Ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jn extends ln{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Bf extends Ai{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class kf extends Ai{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vf extends Ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Gf extends Ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class vc extends on{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class wp extends vc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Kc=new nn,Qu=new $,eh=new $;class Hf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pc,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new fn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Qu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qu),eh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(eh),t.updateMatrixWorld(),Kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const th=new nn,Lr=new $,Qc=new $;class Ap extends Hf{constructor(){super(new oi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new fn(2,1,1,1),new fn(0,1,1,1),new fn(3,1,1,1),new fn(1,1,1,1),new fn(3,0,1,1),new fn(1,0,1,1)],this._cubeDirections=[new $(1,0,0),new $(-1,0,0),new $(0,0,1),new $(0,0,-1),new $(0,1,0),new $(0,-1,0)],this._cubeUps=[new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,0,1),new $(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Lr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Lr),Qc.copy(n.position),Qc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Qc),n.updateMatrixWorld(),s.makeTranslation(-Lr.x,-Lr.y,-Lr.z),th.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(th,n.coordinateSystem,n.reversedDepth)}}class oo extends vc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ap}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class _c extends $l{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,h=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=c*this.view.offsetY,h=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Rp extends Hf{constructor(){super(new _c(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cp extends vc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new Rp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Wf extends oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Xf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const nh=new nn;class Pp{constructor(e,t,n=0,s=1/0){this.ray=new no(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new fc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nh),this}intersectObject(e,t=!0,n=[]){return El(e,this,n,t),n.sort(ih),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)El(e[s],this,n,t);return n.sort(ih),n}}function ih(i,e){return i.distance-e.distance}function El(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)El(r[o],e,t,!0)}}class Dp{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Jt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ip extends mr{constructor(e=10,t=10,n=4473924,s=8947848){n=new zt(n),s=new zt(s);const r=t/2,o=e/t,a=e/2,h=[],u=[];for(let f=0,d=0,p=-a;f<=t;f++,p+=o){h.push(-a,0,p,a,0,p),h.push(p,0,-a,p,0,a);const _=f===r?n:s;_.toArray(u,d),d+=3,_.toArray(u,d),d+=3,_.toArray(u,d),d+=3,_.toArray(u,d),d+=3}const c=new Kt;c.setAttribute("position",new kt(h,3)),c.setAttribute("color",new kt(u,3));const l=new Ls({vertexColors:!0,toneMapped:!1});super(c,l),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const Go=new wi;class Lp extends mr{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Kt;r.setIndex(new Fn(n,1)),r.setAttribute("position",new Fn(s,3)),super(r,new Ls({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Go.setFromObject(this.object),Go.isEmpty())return;const e=Go.min,t=Go.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class zp extends hs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function sh(i,e,t,n){const s=Up(n);switch(t){case Hl:return i*e;case ac:return i*e/s.components*s.byteLength;case cc:return i*e/s.components*s.byteLength;case Xl:return i*e*2/s.components*s.byteLength;case lc:return i*e*2/s.components*s.byteLength;case Wl:return i*e*3/s.components*s.byteLength;case $n:return i*e*4/s.components*s.byteLength;case uc:return i*e*4/s.components*s.byteLength;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Br:case kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case va:case Ma:return Math.max(i,16)*Math.max(e,8)/4;case xa:case _a:return Math.max(i,8)*Math.max(e,8)/2;case Sa:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case wa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Da:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case La:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case za:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Oa:case Ba:case ka:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Va:case Ga:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ha:case Wa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Up(i){switch(i){case di:case Bl:return{byteLength:1,components:1};case hr:case kl:case ci:return{byteLength:2,components:1};case rc:case oc:return{byteLength:2,components:4};case ls:case sc:case fi:return{byteLength:4,components:1};case Vl:case Gl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Np(i){const e=new WeakMap;function t(a,h){const u=a.array,c=a.usage,l=u.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,u,c),a.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:l}}function n(a,h,u){const c=h.array,l=h.updateRanges;if(i.bindBuffer(u,a),l.length===0)i.bufferSubData(u,0,c);else{l.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<l.length;d++){const p=l[f],_=l[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,l[f]=_)}l.length=f+1;for(let d=0,p=l.length;d<p;d++){const _=l[d];i.bufferSubData(u,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const h=e.get(a);h&&(i.deleteBuffer(h.buffer),e.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,h));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,h),u.version=a.version}}return{get:s,remove:r,update:o}}var Fp=`#ifdef USE_ALPHAHASH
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
#endif`,c0=`vec3 transformedNormal = objectNormal;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z0=`PhysicalMaterial material;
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
#endif`,cm=`#ifdef USE_CLEARCOATMAP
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
}`,c1=`#define TOON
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
}`,Zt={alphahash_fragment:Fp,alphahash_pars_fragment:Op,alphamap_fragment:Bp,alphamap_pars_fragment:kp,alphatest_fragment:Vp,alphatest_pars_fragment:Gp,aomap_fragment:Hp,aomap_pars_fragment:Wp,batching_pars_vertex:Xp,batching_vertex:qp,begin_vertex:jp,beginnormal_vertex:Yp,bsdfs:Zp,iridescence_fragment:Jp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:e0,clipping_planes_vertex:t0,color_fragment:n0,color_pars_fragment:i0,color_pars_vertex:s0,color_vertex:r0,common:o0,cube_uv_reflection_fragment:a0,defaultnormal_vertex:c0,displacementmap_pars_vertex:l0,displacementmap_vertex:u0,emissivemap_fragment:h0,emissivemap_pars_fragment:f0,colorspace_fragment:d0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:x0,envmap_pars_vertex:v0,envmap_physical_pars_fragment:C0,envmap_vertex:_0,fog_vertex:M0,fog_pars_vertex:S0,fog_fragment:y0,fog_pars_fragment:E0,gradientmap_pars_fragment:b0,lightmap_pars_fragment:T0,lights_lambert_fragment:w0,lights_lambert_pars_fragment:A0,lights_pars_begin:R0,lights_toon_fragment:P0,lights_toon_pars_fragment:D0,lights_phong_fragment:I0,lights_phong_pars_fragment:L0,lights_physical_fragment:z0,lights_physical_pars_fragment:U0,lights_fragment_begin:N0,lights_fragment_maps:F0,lights_fragment_end:O0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:k0,logdepthbuf_pars_vertex:V0,logdepthbuf_vertex:G0,map_fragment:H0,map_pars_fragment:W0,map_particle_fragment:X0,map_particle_pars_fragment:q0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:Y0,morphinstance_vertex:Z0,morphcolor_vertex:J0,morphnormal_vertex:$0,morphtarget_pars_vertex:K0,morphtarget_vertex:Q0,normal_fragment_begin:em,normal_fragment_maps:tm,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:sm,normalmap_pars_fragment:rm,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:am,clearcoat_pars_fragment:cm,iridescence_pars_fragment:lm,opaque_fragment:um,packing:hm,premultiplied_alpha_fragment:fm,project_vertex:dm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:xm,shadowmap_pars_fragment:vm,shadowmap_pars_vertex:_m,shadowmap_vertex:Mm,shadowmask_pars_fragment:Sm,skinbase_vertex:ym,skinning_pars_vertex:Em,skinning_vertex:bm,skinnormal_vertex:Tm,specularmap_fragment:wm,specularmap_pars_fragment:Am,tonemapping_fragment:Rm,tonemapping_pars_fragment:Cm,transmission_fragment:Pm,transmission_pars_fragment:Dm,uv_pars_fragment:Im,uv_pars_vertex:Lm,uv_vertex:zm,worldpos_vertex:Um,background_vert:Nm,background_frag:Fm,backgroundCube_vert:Om,backgroundCube_frag:Bm,cube_vert:km,cube_frag:Vm,depth_vert:Gm,depth_frag:Hm,distanceRGBA_vert:Wm,distanceRGBA_frag:Xm,equirect_vert:qm,equirect_frag:jm,linedashed_vert:Ym,linedashed_frag:Zm,meshbasic_vert:Jm,meshbasic_frag:$m,meshlambert_vert:Km,meshlambert_frag:Qm,meshmatcap_vert:e1,meshmatcap_frag:t1,meshnormal_vert:n1,meshnormal_frag:i1,meshphong_vert:s1,meshphong_frag:r1,meshphysical_vert:o1,meshphysical_frag:a1,meshtoon_vert:c1,meshtoon_frag:l1,points_vert:u1,points_frag:h1,shadow_vert:f1,shadow_frag:d1,sprite_vert:p1,sprite_frag:m1},Tt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Mi={basic:{uniforms:qn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:qn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:qn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:qn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:qn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:qn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:qn([Tt.points,Tt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:qn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:qn([Tt.common,Tt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:qn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:qn([Tt.sprite,Tt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:qn([Tt.common,Tt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:qn([Tt.lights,Tt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Mi.physical={uniforms:qn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Ho={r:0,b:0,g:0},_s=new pi,g1=new nn;function x1(i,e,t,n,s,r,o){const a=new zt(0);let h=r===!0?0:1,u,c,l=null,f=0,d=null;function p(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?t:e).get(y)),y}function _(E){let y=!1;const F=p(E);F===null?m(a,h):F&&F.isColor&&(m(F,1),y=!0);const z=i.xr.getEnvironmentBlendMode();z==="additive"?n.buffers.color.setClear(0,0,0,1,o):z==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,y){const F=p(y);F&&(F.isCubeTexture||F.mapping===eo)?(c===void 0&&(c=new je(new mi(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:pr(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(z,X,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),_s.copy(y.backgroundRotation),_s.x*=-1,_s.y*=-1,_s.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),c.material.uniforms.envMap.value=F,c.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(g1.makeRotationFromEuler(_s)),c.material.toneMapped=sn.getTransfer(F.colorSpace)!==cn,(l!==F||f!==F.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,l=F,f=F.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):F&&F.isTexture&&(u===void 0&&(u=new je(new yn(2,2),new _n({name:"BackgroundMaterial",uniforms:pr(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=F,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=sn.getTransfer(F.colorSpace)!==cn,F.matrixAutoUpdate===!0&&F.updateMatrix(),u.material.uniforms.uvTransform.value.copy(F.matrix),(l!==F||f!==F.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,l=F,f=F.version,d=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null))}function m(E,y){E.getRGB(Ho,Sf(i)),n.buffers.color.setClear(Ho.r,Ho.g,Ho.b,y,o)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,y=1){a.set(E),h=y,m(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(E){h=E,m(a,h)},render:_,addToRenderList:v,dispose:S}}function v1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(w,j,te,re,ue){let ae=!1;const xe=l(re,te,j);r!==xe&&(r=xe,u(r.object)),ae=d(w,re,te,ue),ae&&p(w,re,te,ue),ue!==null&&e.update(ue,i.ELEMENT_ARRAY_BUFFER),(ae||o)&&(o=!1,y(w,j,te,re),ue!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ue).buffer))}function h(){return i.createVertexArray()}function u(w){return i.bindVertexArray(w)}function c(w){return i.deleteVertexArray(w)}function l(w,j,te){const re=te.wireframe===!0;let ue=n[w.id];ue===void 0&&(ue={},n[w.id]=ue);let ae=ue[j.id];ae===void 0&&(ae={},ue[j.id]=ae);let xe=ae[re];return xe===void 0&&(xe=f(h()),ae[re]=xe),xe}function f(w){const j=[],te=[],re=[];for(let ue=0;ue<t;ue++)j[ue]=0,te[ue]=0,re[ue]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:te,attributeDivisors:re,object:w,attributes:{},index:null}}function d(w,j,te,re){const ue=r.attributes,ae=j.attributes;let xe=0;const Ve=te.getAttributes();for(const fe in Ve)if(Ve[fe].location>=0){const Fe=ue[fe];let Ke=ae[fe];if(Ke===void 0&&(fe==="instanceMatrix"&&w.instanceMatrix&&(Ke=w.instanceMatrix),fe==="instanceColor"&&w.instanceColor&&(Ke=w.instanceColor)),Fe===void 0||Fe.attribute!==Ke||Ke&&Fe.data!==Ke.data)return!0;xe++}return r.attributesNum!==xe||r.index!==re}function p(w,j,te,re){const ue={},ae=j.attributes;let xe=0;const Ve=te.getAttributes();for(const fe in Ve)if(Ve[fe].location>=0){let Fe=ae[fe];Fe===void 0&&(fe==="instanceMatrix"&&w.instanceMatrix&&(Fe=w.instanceMatrix),fe==="instanceColor"&&w.instanceColor&&(Fe=w.instanceColor));const Ke={};Ke.attribute=Fe,Fe&&Fe.data&&(Ke.data=Fe.data),ue[fe]=Ke,xe++}r.attributes=ue,r.attributesNum=xe,r.index=re}function _(){const w=r.newAttributes;for(let j=0,te=w.length;j<te;j++)w[j]=0}function v(w){m(w,0)}function m(w,j){const te=r.newAttributes,re=r.enabledAttributes,ue=r.attributeDivisors;te[w]=1,re[w]===0&&(i.enableVertexAttribArray(w),re[w]=1),ue[w]!==j&&(i.vertexAttribDivisor(w,j),ue[w]=j)}function S(){const w=r.newAttributes,j=r.enabledAttributes;for(let te=0,re=j.length;te<re;te++)j[te]!==w[te]&&(i.disableVertexAttribArray(te),j[te]=0)}function E(w,j,te,re,ue,ae,xe){xe===!0?i.vertexAttribIPointer(w,j,te,ue,ae):i.vertexAttribPointer(w,j,te,re,ue,ae)}function y(w,j,te,re){_();const ue=re.attributes,ae=te.getAttributes(),xe=j.defaultAttributeValues;for(const Ve in ae){const fe=ae[Ve];if(fe.location>=0){let Pe=ue[Ve];if(Pe===void 0&&(Ve==="instanceMatrix"&&w.instanceMatrix&&(Pe=w.instanceMatrix),Ve==="instanceColor"&&w.instanceColor&&(Pe=w.instanceColor)),Pe!==void 0){const Fe=Pe.normalized,Ke=Pe.itemSize,Ue=e.get(Pe);if(Ue===void 0)continue;const qe=Ue.buffer,ct=Ue.type,ze=Ue.bytesPerElement,ce=ct===i.INT||ct===i.UNSIGNED_INT||Pe.gpuType===sc;if(Pe.isInterleavedBufferAttribute){const le=Pe.data,Ne=le.stride,_e=Pe.offset;if(le.isInstancedInterleavedBuffer){for(let De=0;De<fe.locationSize;De++)m(fe.location+De,le.meshPerAttribute);w.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let De=0;De<fe.locationSize;De++)v(fe.location+De);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let De=0;De<fe.locationSize;De++)E(fe.location+De,Ke/fe.locationSize,ct,Fe,Ne*ze,(_e+Ke/fe.locationSize*De)*ze,ce)}else{if(Pe.isInstancedBufferAttribute){for(let le=0;le<fe.locationSize;le++)m(fe.location+le,Pe.meshPerAttribute);w.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let le=0;le<fe.locationSize;le++)v(fe.location+le);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let le=0;le<fe.locationSize;le++)E(fe.location+le,Ke/fe.locationSize,ct,Fe,Ke*ze,Ke/fe.locationSize*le*ze,ce)}}else if(xe!==void 0){const Fe=xe[Ve];if(Fe!==void 0)switch(Fe.length){case 2:i.vertexAttrib2fv(fe.location,Fe);break;case 3:i.vertexAttrib3fv(fe.location,Fe);break;case 4:i.vertexAttrib4fv(fe.location,Fe);break;default:i.vertexAttrib1fv(fe.location,Fe)}}}}S()}function F(){U();for(const w in n){const j=n[w];for(const te in j){const re=j[te];for(const ue in re)c(re[ue].object),delete re[ue];delete j[te]}delete n[w]}}function z(w){if(n[w.id]===void 0)return;const j=n[w.id];for(const te in j){const re=j[te];for(const ue in re)c(re[ue].object),delete re[ue];delete j[te]}delete n[w.id]}function X(w){for(const j in n){const te=n[j];if(te[w.id]===void 0)continue;const re=te[w.id];for(const ue in re)c(re[ue].object),delete re[ue];delete te[w.id]}}function U(){T(),o=!0,r!==s&&(r=s,u(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:T,dispose:F,releaseStatesOfGeometry:z,releaseStatesOfProgram:X,initAttributes:_,enableAttribute:v,disableUnusedAttributes:S}}function _1(i,e,t){let n;function s(u){n=u}function r(u,c){i.drawArrays(n,u,c),t.update(c,n,1)}function o(u,c,l){l!==0&&(i.drawArraysInstanced(n,u,c,l),t.update(c,n,l))}function a(u,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,c,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p];t.update(d,n,1)}function h(u,c,l,f){if(l===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<u.length;p++)o(u[p],c[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,u,0,c,0,f,0,l);let p=0;for(let _=0;_<l;_++)p+=c[_]*f[_];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function M1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const X=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(X.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(X){return!(X!==$n&&n.convert(X)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(X){const U=X===ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(X!==di&&n.convert(X)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&X!==fi&&!U)}function h(X){if(X==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";X="mediump"}return X==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=h(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const l=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=p>0,z=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:l,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:F,maxSamples:z}}function S1(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new os,a=new Yt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(l,f){const d=l.length!==0||f||n!==0||s;return s=f,n=l.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,f){t=c(l,f,0)},this.setState=function(l,f,d){const p=l.clippingPlanes,_=l.clipIntersection,v=l.clipShadows,m=i.get(l);if(!s||p===null||p.length===0||r&&!v)r?c(null):u();else{const S=r?0:n,E=S*4;let y=m.clippingState||null;h.value=y,y=c(p,f,E,d);for(let F=0;F!==E;++F)y[F]=t[F];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function u(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(l,f,d,p){const _=l!==null?l.length:0;let v=null;if(_!==0){if(v=h.value,p!==!0||v===null){const m=d+_*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(v===null||v.length<m)&&(v=new Float32Array(m));for(let E=0,y=d;E!==_;++E,y+=4)o.copy(l[E]).applyMatrix4(S,a),o.normal.toArray(v,y),v[y+3]=o.constant}h.value=v,h.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}function y1(i){let e=new WeakMap;function t(o,a){return a===Wr?o.mapping=Cs:a===ma&&(o.mapping=Ps),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Wr||a===ma)if(e.has(o)){const h=e.get(o).texture;return t(h,o.mapping)}else{const h=o.image;if(h&&h.height>0){const u=new Ef(h.height);return u.fromEquirectangularTexture(i,o),e.set(o,u),o.addEventListener("dispose",s),t(u.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const h=e.get(a);h!==void 0&&(e.delete(a),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const sr=4,rh=[.125,.215,.35,.446,.526,.582],bs=20,el=new _c,oh=new zt;let tl=null,nl=0,il=0,sl=!1;const Es=(1+Math.sqrt(5))/2,tr=1/Es,ah=[new $(-Es,tr,0),new $(Es,tr,0),new $(-tr,0,Es),new $(tr,0,Es),new $(0,Es,-tr),new $(0,Es,tr),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],E1=new $;class $a{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=E1}=r;tl=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,a),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tl,nl,il),this._renderer.xr.enabled=sl,e.scissorTest=!1,Wo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Cs||e.mapping===Ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tl=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:ci,format:$n,colorSpace:us,depthBuffer:!1},s=ch(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ch(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b1(r)),this._blurMaterial=T1(r,e,t)}return s}_compileMaterial(e){const t=new je(this._lodPlanes[0],e);this._renderer.compile(t,el)}_sceneToCubeUV(e,t,n,s,r){const h=new oi(90,1,t,n),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,f=l.autoClear,d=l.toneMapping;l.getClearColor(oh),l.toneMapping=Zi,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(s),l.clearDepth(),l.setRenderTarget(null));const _=new zn({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1}),v=new je(new mi,_);let m=!1;const S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,m=!0):(_.color.copy(oh),m=!0);for(let E=0;E<6;E++){const y=E%3;y===0?(h.up.set(0,u[E],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+c[E],r.y,r.z)):y===1?(h.up.set(0,0,u[E]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+c[E],r.z)):(h.up.set(0,u[E],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+c[E]));const F=this._cubeSize;Wo(s,y*F,E>2?F:0,F,F),l.setRenderTarget(s),m&&l.render(v,h),l.render(e,h)}v.geometry.dispose(),v.material.dispose(),l.toneMapping=d,l.autoClear=f,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Cs||e.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const h=this._cubeSize;Wo(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(o,el)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ah[(s-r-1)%ah.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const h=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,l=new je(this._lodPlanes[s],u),f=u.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*bs-1),_=r/p,v=isFinite(r)?1+Math.floor(c*_):bs;v>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${bs}`);const m=[];let S=0;for(let X=0;X<bs;++X){const U=X/_,T=Math.exp(-U*U/2);m.push(T),X===0?S+=T:X<v&&(S+=2*T)}for(let X=0;X<m.length;X++)m[X]=m[X]/S;f.envMap.value=e.texture,f.samples.value=v,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:E}=this;f.dTheta.value=p,f.mipInt.value=E-n;const y=this._sizeLods[s],F=3*y*(s>E-sr?s-E+sr:0),z=4*(this._cubeSize-y);Wo(t,F,z,3*y,2*y),h.setRenderTarget(t),h.render(l,el)}}function b1(i){const e=[],t=[],n=[];let s=i;const r=i-sr+1+rh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let h=1/a;o>i-sr?h=rh[o-i+sr-1]:o===0&&(h=0),n.push(h);const u=1/(a-2),c=-u,l=1+u,f=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,p=6,_=3,v=2,m=1,S=new Float32Array(_*p*d),E=new Float32Array(v*p*d),y=new Float32Array(m*p*d);for(let z=0;z<d;z++){const X=z%3*2/3-1,U=z>2?0:-1,T=[X,U,0,X+2/3,U,0,X+2/3,U+1,0,X,U,0,X+2/3,U+1,0,X,U+1,0];S.set(T,_*p*z),E.set(f,v*p*z);const w=[z,z,z,z,z,z];y.set(w,m*p*z)}const F=new Kt;F.setAttribute("position",new Fn(S,_)),F.setAttribute("uv",new Fn(E,v)),F.setAttribute("faceIndex",new Fn(y,m)),e.push(F),s>sr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ch(i,e,t){const n=new Yn(i,e,t);return n.texture.mapping=eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function T1(i,e,t){const n=new Float32Array(bs),s=new $(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uu(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function lh(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uu(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function uh(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function uu(){return`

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
	`}function w1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const h=a.mapping,u=h===Wr||h===ma,c=h===Cs||h===Ps;if(u||c){let l=e.get(a);const f=l!==void 0?l.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new $a(i)),l=u?t.fromEquirectangular(a,l):t.fromCubemap(a,l),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),l.texture;if(l!==void 0)return l.texture;{const d=a.image;return u&&d&&d.height>0||c&&d&&s(d)?(t===null&&(t=new $a(i)),l=u?t.fromEquirectangular(a):t.fromCubemap(a),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),a.addEventListener("dispose",r),l.texture):null}}}return a}function s(a){let h=0;const u=6;for(let c=0;c<u;c++)a[c]!==void 0&&h++;return h===u}function r(a){const h=a.target;h.removeEventListener("dispose",r);const u=e.get(h);u!==void 0&&(e.delete(h),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function A1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Yr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function R1(i,e,t,n){const s={},r=new WeakMap;function o(l){const f=l.target;f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(l,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function h(l){const f=l.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function u(l){const f=[],d=l.index,p=l.attributes.position;let _=0;if(d!==null){const S=d.array;_=d.version;for(let E=0,y=S.length;E<y;E+=3){const F=S[E+0],z=S[E+1],X=S[E+2];f.push(F,z,z,X,X,F)}}else if(p!==void 0){const S=p.array;_=p.version;for(let E=0,y=S.length/3-1;E<y;E+=3){const F=E+0,z=E+1,X=E+2;f.push(F,z,z,X,X,F)}}else return;const v=new(mf(f)?Jl:Zl)(f,1);v.version=_;const m=r.get(l);m&&e.remove(m),r.set(l,v)}function c(l){const f=r.get(l);if(f){const d=l.index;d!==null&&f.version<d.version&&u(l)}else u(l);return r.get(l)}return{get:a,update:h,getWireframeAttribute:c}}function C1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function h(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function u(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function c(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let v=0;for(let m=0;m<p;m++)v+=d[m];t.update(v,n,1)}function l(f,d,p,_){if(p===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<f.length;m++)u(f[m]/o,d[m],_[m]);else{v.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,p);let m=0;for(let S=0;S<p;S++)m+=d[S]*_[S];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=l}function P1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function D1(i,e,t){const n=new WeakMap,s=new fn;function r(o,a,h){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,l=c!==void 0?c.length:0;let f=n.get(a);if(f===void 0||f.count!==l){let T=function(){X.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let E=0;d===!0&&(E=1),p===!0&&(E=2),_===!0&&(E=3);let y=a.attributes.position.count*E,F=1;y>e.maxTextureSize&&(F=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const z=new Float32Array(y*F*4*l),X=new Yl(z,y,F,l);X.type=fi,X.needsUpdate=!0;const U=E*4;for(let w=0;w<l;w++){const j=v[w],te=m[w],re=S[w],ue=y*F*4*w;for(let ae=0;ae<j.count;ae++){const xe=ae*U;d===!0&&(s.fromBufferAttribute(j,ae),z[ue+xe+0]=s.x,z[ue+xe+1]=s.y,z[ue+xe+2]=s.z,z[ue+xe+3]=0),p===!0&&(s.fromBufferAttribute(te,ae),z[ue+xe+4]=s.x,z[ue+xe+5]=s.y,z[ue+xe+6]=s.z,z[ue+xe+7]=0),_===!0&&(s.fromBufferAttribute(re,ae),z[ue+xe+8]=s.x,z[ue+xe+9]=s.y,z[ue+xe+10]=s.z,z[ue+xe+11]=re.itemSize===4?s.w:1)}}f={count:l,texture:X,size:new Ze(y,F)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<u.length;_++)d+=u[_];const p=a.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",p),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function I1(i,e,t,n){let s=new WeakMap;function r(h){const u=n.render.frame,c=h.geometry,l=e.get(h,c);if(s.get(l)!==u&&(e.update(l),s.set(l,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==u&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,u))),h.isSkinnedMesh){const f=h.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return l}function o(){s=new WeakMap}function a(h){const u=h.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}const jf=new Nn,hh=new mc(1,1),Yf=new Yl,Zf=new _f,Jf=new Kl,fh=[],dh=[],ph=new Float32Array(16),mh=new Float32Array(9),gh=new Float32Array(4);function Sr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=fh[s];if(r===void 0&&(r=new Float32Array(s),fh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function An(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Mc(i,e){let t=dh[e];t===void 0&&(t=new Int32Array(e),dh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function L1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function z1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2fv(this.addr,e),Rn(t,e)}}function U1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(An(t,e))return;i.uniform3fv(this.addr,e),Rn(t,e)}}function N1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4fv(this.addr,e),Rn(t,e)}}function F1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rn(t,e)}else{if(An(t,n))return;gh.set(n),i.uniformMatrix2fv(this.addr,!1,gh),Rn(t,n)}}function O1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rn(t,e)}else{if(An(t,n))return;mh.set(n),i.uniformMatrix3fv(this.addr,!1,mh),Rn(t,n)}}function B1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rn(t,e)}else{if(An(t,n))return;ph.set(n),i.uniformMatrix4fv(this.addr,!1,ph),Rn(t,n)}}function k1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function V1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2iv(this.addr,e),Rn(t,e)}}function G1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;i.uniform3iv(this.addr,e),Rn(t,e)}}function H1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4iv(this.addr,e),Rn(t,e)}}function W1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function X1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2uiv(this.addr,e),Rn(t,e)}}function q1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;i.uniform3uiv(this.addr,e),Rn(t,e)}}function j1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4uiv(this.addr,e),Rn(t,e)}}function Y1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hh.compareFunction=ql,r=hh):r=jf,t.setTexture2D(e||r,s)}function Z1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zf,s)}function J1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Jf,s)}function $1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Yf,s)}function K1(i){switch(i){case 5126:return L1;case 35664:return z1;case 35665:return U1;case 35666:return N1;case 35674:return F1;case 35675:return O1;case 35676:return B1;case 5124:case 35670:return k1;case 35667:case 35671:return V1;case 35668:case 35672:return G1;case 35669:case 35673:return H1;case 5125:return W1;case 36294:return X1;case 36295:return q1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return $1}}function Q1(i,e){i.uniform1fv(this.addr,e)}function eg(i,e){const t=Sr(e,this.size,2);i.uniform2fv(this.addr,t)}function tg(i,e){const t=Sr(e,this.size,3);i.uniform3fv(this.addr,t)}function ng(i,e){const t=Sr(e,this.size,4);i.uniform4fv(this.addr,t)}function ig(i,e){const t=Sr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sg(i,e){const t=Sr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rg(i,e){const t=Sr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function og(i,e){i.uniform1iv(this.addr,e)}function ag(i,e){i.uniform2iv(this.addr,e)}function cg(i,e){i.uniform3iv(this.addr,e)}function lg(i,e){i.uniform4iv(this.addr,e)}function ug(i,e){i.uniform1uiv(this.addr,e)}function hg(i,e){i.uniform2uiv(this.addr,e)}function fg(i,e){i.uniform3uiv(this.addr,e)}function dg(i,e){i.uniform4uiv(this.addr,e)}function pg(i,e,t){const n=this.cache,s=e.length,r=Mc(t,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||jf,r[o])}function mg(i,e,t){const n=this.cache,s=e.length,r=Mc(t,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Zf,r[o])}function gg(i,e,t){const n=this.cache,s=e.length,r=Mc(t,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Jf,r[o])}function xg(i,e,t){const n=this.cache,s=e.length,r=Mc(t,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Yf,r[o])}function vg(i){switch(i){case 5126:return Q1;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return og;case 35667:case 35671:return ag;case 35668:case 35672:return cg;case 35669:case 35673:return lg;case 5125:return ug;case 36294:return hg;case 36295:return fg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return xg}}class _g{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=K1(t.type)}}class Mg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vg(t.type)}}class Sg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const rl=/(\w+)(\])?(\[|\.)?/g;function xh(i,e){i.seq.push(e),i.map[e.id]=e}function yg(i,e,t){const n=i.name,s=n.length;for(rl.lastIndex=0;;){const r=rl.exec(n),o=rl.lastIndex;let a=r[1];const h=r[2]==="]",u=r[3];if(h&&(a=a|0),u===void 0||u==="["&&o+2===s){xh(t,u===void 0?new _g(a,i,e):new Mg(a,i,e));break}else{let l=t.map[a];l===void 0&&(l=new Sg(a),xh(t,l)),t=l}}}class ta{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);yg(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function vh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Eg=37297;let bg=0;function Tg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const _h=new Yt;function wg(i){sn._getMatrix(_h,sn.workingColorSpace,i);const e=`mat3( ${_h.elements.map(t=>t.toFixed(4))} )`;switch(sn.getTransfer(i)){case Xr:return[e,"LinearTransferOETF"];case cn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Tg(i.getShaderSource(e),a)}else return r}function Ag(i,e){const t=wg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rg(i,e){let t;switch(e){case Il:t="Linear";break;case Ll:t="Reinhard";break;case zl:t="Cineon";break;case ic:t="ACESFilmic";break;case Nl:t="AgX";break;case Fl:t="Neutral";break;case Ul:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xo=new $;function Cg(){sn.getLuminanceCoefficients(Xo);const i=Xo.x.toFixed(4),e=Xo.y.toFixed(4),t=Xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function Dg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ig(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Nr(i){return i!==""}function Sh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(i){return i.replace(Lg,Ug)}const zg=new Map;function Ug(i,e){let t=Zt[e];if(t===void 0){const n=zg.get(e);if(n!==void 0)t=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return bl(t)}const Ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eh(i){return i.replace(Ng,Fg)}function Fg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Og(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function Bg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Cs:case Ps:e="ENVMAP_TYPE_CUBE";break;case eo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ps:e="ENVMAP_MODE_REFRACTION";break}return e}function Vg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nc:e="ENVMAP_BLENDING_MULTIPLY";break;case ef:e="ENVMAP_BLENDING_MIX";break;case tf:e="ENVMAP_BLENDING_ADD";break}return e}function Gg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Hg(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const h=Og(t),u=Bg(t),c=kg(t),l=Vg(t),f=Gg(t),d=Pg(t),p=Dg(r),_=s.createProgram();let v,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Nr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Nr).join(`
`),m.length>0&&(m+=`
`)):(v=[bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),m=[bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?Zt.tonemapping_pars_fragment:"",t.toneMapping!==Zi?Rg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Ag("linearToOutputTexel",t.outputColorSpace),Cg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Nr).join(`
`)),o=bl(o),o=Sh(o,t),o=yh(o,t),a=bl(a),a=Sh(a,t),a=yh(a,t),o=Eh(o),a=Eh(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const E=S+v+o,y=S+m+a,F=vh(s,s.VERTEX_SHADER,E),z=vh(s,s.FRAGMENT_SHADER,y);s.attachShader(_,F),s.attachShader(_,z),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function X(j){if(i.debug.checkShaderErrors){const te=s.getProgramInfoLog(_)||"",re=s.getShaderInfoLog(F)||"",ue=s.getShaderInfoLog(z)||"",ae=te.trim(),xe=re.trim(),Ve=ue.trim();let fe=!0,Pe=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(fe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,F,z);else{const Fe=Mh(s,F,"vertex"),Ke=Mh(s,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+ae+`
`+Fe+`
`+Ke)}else ae!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ae):(xe===""||Ve==="")&&(Pe=!1);Pe&&(j.diagnostics={runnable:fe,programLog:ae,vertexShader:{log:xe,prefix:v},fragmentShader:{log:Ve,prefix:m}})}s.deleteShader(F),s.deleteShader(z),U=new ta(s,_),T=Ig(s,_)}let U;this.getUniforms=function(){return U===void 0&&X(this),U};let T;this.getAttributes=function(){return T===void 0&&X(this),T};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,Eg)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=F,this.fragmentShader=z,this}let Wg=0;class Xg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new qg(e),t.set(e,n)),n}}class qg{constructor(e){this.id=Wg++,this.code=e,this.usedTimes=0}}function jg(i,e,t,n,s,r,o){const a=new fc,h=new Xg,u=new Set,c=[],l=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return u.add(T),T===0?"uv":`uv${T}`}function v(T,w,j,te,re){const ue=te.fog,ae=re.geometry,xe=T.isMeshStandardMaterial?te.environment:null,Ve=(T.isMeshStandardMaterial?t:e).get(T.envMap||xe),fe=Ve&&Ve.mapping===eo?Ve.image.height:null,Pe=p[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));const Fe=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Ke=Fe!==void 0?Fe.length:0;let Ue=0;ae.morphAttributes.position!==void 0&&(Ue=1),ae.morphAttributes.normal!==void 0&&(Ue=2),ae.morphAttributes.color!==void 0&&(Ue=3);let qe,ct,ze,ce;if(Pe){const Me=Mi[Pe];qe=Me.vertexShader,ct=Me.fragmentShader}else qe=T.vertexShader,ct=T.fragmentShader,h.update(T),ze=h.getVertexShaderID(T),ce=h.getFragmentShaderID(T);const le=i.getRenderTarget(),Ne=i.state.buffers.depth.getReversed(),_e=re.isInstancedMesh===!0,De=re.isBatchedMesh===!0,mt=!!T.map,Nt=!!T.matcap,J=!!Ve,Oe=!!T.aoMap,Ee=!!T.lightMap,Ae=!!T.bumpMap,Ie=!!T.normalMap,Be=!!T.displacementMap,We=!!T.emissiveMap,Qe=!!T.metalnessMap,At=!!T.roughnessMap,Dt=T.anisotropy>0,V=T.clearcoat>0,A=T.dispersion>0,he=T.iridescence>0,G=T.sheen>0,pe=T.transmission>0,ne=Dt&&!!T.anisotropyMap,Ge=V&&!!T.clearcoatMap,Se=V&&!!T.clearcoatNormalMap,b=V&&!!T.clearcoatRoughnessMap,O=he&&!!T.iridescenceMap,R=he&&!!T.iridescenceThicknessMap,B=G&&!!T.sheenColorMap,Z=G&&!!T.sheenRoughnessMap,ee=!!T.specularMap,K=!!T.specularColorMap,g=!!T.specularIntensityMap,x=pe&&!!T.transmissionMap,C=pe&&!!T.thicknessMap,D=!!T.gradientMap,N=!!T.alphaMap,I=T.alphaTest>0,H=!!T.alphaHash,Q=!!T.extensions;let q=Zi;T.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(q=i.toneMapping);const ve={shaderID:Pe,shaderType:T.type,shaderName:T.name,vertexShader:qe,fragmentShader:ct,defines:T.defines,customVertexShaderID:ze,customFragmentShaderID:ce,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:De,batchingColor:De&&re._colorsTexture!==null,instancing:_e,instancingColor:_e&&re.instanceColor!==null,instancingMorph:_e&&re.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:us,alphaToCoverage:!!T.alphaToCoverage,map:mt,matcap:Nt,envMap:J,envMapMode:J&&Ve.mapping,envMapCubeUVHeight:fe,aoMap:Oe,lightMap:Ee,bumpMap:Ae,normalMap:Ie,displacementMap:f&&Be,emissiveMap:We,normalMapObjectSpace:Ie&&T.normalMapType===of,normalMapTangentSpace:Ie&&T.normalMapType===to,metalnessMap:Qe,roughnessMap:At,anisotropy:Dt,anisotropyMap:ne,clearcoat:V,clearcoatMap:Ge,clearcoatNormalMap:Se,clearcoatRoughnessMap:b,dispersion:A,iridescence:he,iridescenceMap:O,iridescenceThicknessMap:R,sheen:G,sheenColorMap:B,sheenRoughnessMap:Z,specularMap:ee,specularColorMap:K,specularIntensityMap:g,transmission:pe,transmissionMap:x,thicknessMap:C,gradientMap:D,opaque:T.transparent===!1&&T.blending===ws&&T.alphaToCoverage===!1,alphaMap:N,alphaTest:I,alphaHash:H,combine:T.combine,mapUv:mt&&_(T.map.channel),aoMapUv:Oe&&_(T.aoMap.channel),lightMapUv:Ee&&_(T.lightMap.channel),bumpMapUv:Ae&&_(T.bumpMap.channel),normalMapUv:Ie&&_(T.normalMap.channel),displacementMapUv:Be&&_(T.displacementMap.channel),emissiveMapUv:We&&_(T.emissiveMap.channel),metalnessMapUv:Qe&&_(T.metalnessMap.channel),roughnessMapUv:At&&_(T.roughnessMap.channel),anisotropyMapUv:ne&&_(T.anisotropyMap.channel),clearcoatMapUv:Ge&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:Se&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:b&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:O&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:R&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:B&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Z&&_(T.sheenRoughnessMap.channel),specularMapUv:ee&&_(T.specularMap.channel),specularColorMapUv:K&&_(T.specularColorMap.channel),specularIntensityMapUv:g&&_(T.specularIntensityMap.channel),transmissionMapUv:x&&_(T.transmissionMap.channel),thicknessMapUv:C&&_(T.thicknessMap.channel),alphaMapUv:N&&_(T.alphaMap.channel),vertexTangents:!!ae.attributes.tangent&&(Ie||Dt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pointsUvs:re.isPoints===!0&&!!ae.attributes.uv&&(mt||N),fog:!!ue,useFog:T.fog===!0,fogExp2:!!ue&&ue.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:Ne,skinning:re.isSkinnedMesh===!0,morphTargets:ae.morphAttributes.position!==void 0,morphNormals:ae.morphAttributes.normal!==void 0,morphColors:ae.morphAttributes.color!==void 0,morphTargetsCount:Ke,morphTextureStride:Ue,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&j.length>0,shadowMapType:i.shadowMap.type,toneMapping:q,decodeVideoTexture:mt&&T.map.isVideoTexture===!0&&sn.getTransfer(T.map.colorSpace)===cn,decodeVideoTextureEmissive:We&&T.emissiveMap.isVideoTexture===!0&&sn.getTransfer(T.emissiveMap.colorSpace)===cn,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===rn,flipSided:T.side===Un,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Q&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Q&&T.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return ve.vertexUv1s=u.has(1),ve.vertexUv2s=u.has(2),ve.vertexUv3s=u.has(3),u.clear(),ve}function m(T){const w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(const j in T.defines)w.push(j),w.push(T.defines[j]);return T.isRawShaderMaterial===!1&&(S(w,T),E(w,T),w.push(i.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function S(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function E(T,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){const w=p[T.type];let j;if(w){const te=Mi[w];j=yi.clone(te.uniforms)}else j=T.uniforms;return j}function F(T,w){let j;for(let te=0,re=c.length;te<re;te++){const ue=c[te];if(ue.cacheKey===w){j=ue,++j.usedTimes;break}}return j===void 0&&(j=new Hg(i,w,T,r),c.push(j)),j}function z(T){if(--T.usedTimes===0){const w=c.indexOf(T);c[w]=c[c.length-1],c.pop(),T.destroy()}}function X(T){h.remove(T)}function U(){h.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:y,acquireProgram:F,releaseProgram:z,releaseShaderCache:X,programs:c,dispose:U}}function Yg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Zg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Th(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(l,f,d,p,_,v){let m=i[e];return m===void 0?(m={id:l.id,object:l,geometry:f,material:d,groupOrder:p,renderOrder:l.renderOrder,z:_,group:v},i[e]=m):(m.id=l.id,m.object=l,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=l.renderOrder,m.z=_,m.group=v),e++,m}function a(l,f,d,p,_,v){const m=o(l,f,d,p,_,v);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function h(l,f,d,p,_,v){const m=o(l,f,d,p,_,v);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function u(l,f){t.length>1&&t.sort(l||Zg),n.length>1&&n.sort(f||Th),s.length>1&&s.sort(f||Th)}function c(){for(let l=e,f=i.length;l<f;l++){const d=i[l];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:c,sort:u}}function Jg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new wh,i.set(n,[o])):s>=r.length?(o=new wh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function $g(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new zt};break;case"SpotLight":t={position:new $,direction:new $,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new zt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":t={color:new zt,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function Kg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Qg=0;function e2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function t2(i){const e=new $g,t=Kg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new $);const s=new $,r=new nn,o=new nn;function a(u){let c=0,l=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,p=0,_=0,v=0,m=0,S=0,E=0,y=0,F=0,z=0,X=0;u.sort(e2);for(let T=0,w=u.length;T<w;T++){const j=u[T],te=j.color,re=j.intensity,ue=j.distance,ae=j.shadow&&j.shadow.map?j.shadow.map.texture:null;if(j.isAmbientLight)c+=te.r*re,l+=te.g*re,f+=te.b*re;else if(j.isLightProbe){for(let xe=0;xe<9;xe++)n.probe[xe].addScaledVector(j.sh.coefficients[xe],re);X++}else if(j.isDirectionalLight){const xe=e.get(j);if(xe.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){const Ve=j.shadow,fe=t.get(j);fe.shadowIntensity=Ve.intensity,fe.shadowBias=Ve.bias,fe.shadowNormalBias=Ve.normalBias,fe.shadowRadius=Ve.radius,fe.shadowMapSize=Ve.mapSize,n.directionalShadow[d]=fe,n.directionalShadowMap[d]=ae,n.directionalShadowMatrix[d]=j.shadow.matrix,S++}n.directional[d]=xe,d++}else if(j.isSpotLight){const xe=e.get(j);xe.position.setFromMatrixPosition(j.matrixWorld),xe.color.copy(te).multiplyScalar(re),xe.distance=ue,xe.coneCos=Math.cos(j.angle),xe.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),xe.decay=j.decay,n.spot[_]=xe;const Ve=j.shadow;if(j.map&&(n.spotLightMap[F]=j.map,F++,Ve.updateMatrices(j),j.castShadow&&z++),n.spotLightMatrix[_]=Ve.matrix,j.castShadow){const fe=t.get(j);fe.shadowIntensity=Ve.intensity,fe.shadowBias=Ve.bias,fe.shadowNormalBias=Ve.normalBias,fe.shadowRadius=Ve.radius,fe.shadowMapSize=Ve.mapSize,n.spotShadow[_]=fe,n.spotShadowMap[_]=ae,y++}_++}else if(j.isRectAreaLight){const xe=e.get(j);xe.color.copy(te).multiplyScalar(re),xe.halfWidth.set(j.width*.5,0,0),xe.halfHeight.set(0,j.height*.5,0),n.rectArea[v]=xe,v++}else if(j.isPointLight){const xe=e.get(j);if(xe.color.copy(j.color).multiplyScalar(j.intensity),xe.distance=j.distance,xe.decay=j.decay,j.castShadow){const Ve=j.shadow,fe=t.get(j);fe.shadowIntensity=Ve.intensity,fe.shadowBias=Ve.bias,fe.shadowNormalBias=Ve.normalBias,fe.shadowRadius=Ve.radius,fe.shadowMapSize=Ve.mapSize,fe.shadowCameraNear=Ve.camera.near,fe.shadowCameraFar=Ve.camera.far,n.pointShadow[p]=fe,n.pointShadowMap[p]=ae,n.pointShadowMatrix[p]=j.shadow.matrix,E++}n.point[p]=xe,p++}else if(j.isHemisphereLight){const xe=e.get(j);xe.skyColor.copy(j.color).multiplyScalar(re),xe.groundColor.copy(j.groundColor).multiplyScalar(re),n.hemi[m]=xe,m++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=l,n.ambient[2]=f;const U=n.hash;(U.directionalLength!==d||U.pointLength!==p||U.spotLength!==_||U.rectAreaLength!==v||U.hemiLength!==m||U.numDirectionalShadows!==S||U.numPointShadows!==E||U.numSpotShadows!==y||U.numSpotMaps!==F||U.numLightProbes!==X)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=v,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=y+F-z,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=X,U.directionalLength=d,U.pointLength=p,U.spotLength=_,U.rectAreaLength=v,U.hemiLength=m,U.numDirectionalShadows=S,U.numPointShadows=E,U.numSpotShadows=y,U.numSpotMaps=F,U.numLightProbes=X,n.version=Qg++)}function h(u,c){let l=0,f=0,d=0,p=0,_=0;const v=c.matrixWorldInverse;for(let m=0,S=u.length;m<S;m++){const E=u[m];if(E.isDirectionalLight){const y=n.directional[l];y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),l++}else if(E.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),d++}else if(E.isRectAreaLight){const y=n.rectArea[p];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(v),o.identity(),r.copy(E.matrixWorld),r.premultiply(v),o.extractRotation(r),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(E.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(v),f++}else if(E.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(v),_++}}}return{setup:a,setupView:h,state:n}}function Ah(i){const e=new t2(i),t=[],n=[];function s(c){u.camera=c,t.length=0,n.length=0}function r(c){t.push(c)}function o(c){n.push(c)}function a(){e.setup(t)}function h(c){e.setupView(t,c)}const u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function n2(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Ah(i),e.set(s,[a])):r>=o.length?(a=new Ah(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const i2=`void main() {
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
}`;function r2(i,e,t){let n=new pc;const s=new Ze,r=new Ze,o=new fn,a=new Vf({depthPacking:rf}),h=new Gf,u={},c=t.maxTextureSize,l={[Ni]:Un,[Un]:Ni,[rn]:rn},f=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:i2,fragmentShader:s2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Kt;p.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new je(p,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cl;let m=this.type;this.render=function(z,X,U){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||z.length===0)return;const T=i.getRenderTarget(),w=i.getActiveCubeFace(),j=i.getActiveMipmapLevel(),te=i.state;te.setBlending(Ln),te.buffers.depth.getReversed()===!0?te.buffers.color.setClear(0,0,0,0):te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);const re=m!==Ii&&this.type===Ii,ue=m===Ii&&this.type!==Ii;for(let ae=0,xe=z.length;ae<xe;ae++){const Ve=z[ae],fe=Ve.shadow;if(fe===void 0){console.warn("THREE.WebGLShadowMap:",Ve,"has no shadow.");continue}if(fe.autoUpdate===!1&&fe.needsUpdate===!1)continue;s.copy(fe.mapSize);const Pe=fe.getFrameExtents();if(s.multiply(Pe),r.copy(fe.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/Pe.x),s.x=r.x*Pe.x,fe.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/Pe.y),s.y=r.y*Pe.y,fe.mapSize.y=r.y)),fe.map===null||re===!0||ue===!0){const Ke=this.type!==Ii?{minFilter:Gn,magFilter:Gn}:{};fe.map!==null&&fe.map.dispose(),fe.map=new Yn(s.x,s.y,Ke),fe.map.texture.name=Ve.name+".shadowMap",fe.camera.updateProjectionMatrix()}i.setRenderTarget(fe.map),i.clear();const Fe=fe.getViewportCount();for(let Ke=0;Ke<Fe;Ke++){const Ue=fe.getViewport(Ke);o.set(r.x*Ue.x,r.y*Ue.y,r.x*Ue.z,r.y*Ue.w),te.viewport(o),fe.updateMatrices(Ve,Ke),n=fe.getFrustum(),y(X,U,fe.camera,Ve,this.type)}fe.isPointLightShadow!==!0&&this.type===Ii&&S(fe,U),fe.needsUpdate=!1}m=this.type,v.needsUpdate=!1,i.setRenderTarget(T,w,j)};function S(z,X){const U=e.update(_);f.defines.VSM_SAMPLES!==z.blurSamples&&(f.defines.VSM_SAMPLES=z.blurSamples,d.defines.VSM_SAMPLES=z.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new Yn(s.x,s.y)),f.uniforms.shadow_pass.value=z.map.texture,f.uniforms.resolution.value=z.mapSize,f.uniforms.radius.value=z.radius,i.setRenderTarget(z.mapPass),i.clear(),i.renderBufferDirect(X,null,U,f,_,null),d.uniforms.shadow_pass.value=z.mapPass.texture,d.uniforms.resolution.value=z.mapSize,d.uniforms.radius.value=z.radius,i.setRenderTarget(z.map),i.clear(),i.renderBufferDirect(X,null,U,d,_,null)}function E(z,X,U,T){let w=null;const j=U.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(j!==void 0)w=j;else if(w=U.isPointLight===!0?h:a,i.localClippingEnabled&&X.clipShadows===!0&&Array.isArray(X.clippingPlanes)&&X.clippingPlanes.length!==0||X.displacementMap&&X.displacementScale!==0||X.alphaMap&&X.alphaTest>0||X.map&&X.alphaTest>0||X.alphaToCoverage===!0){const te=w.uuid,re=X.uuid;let ue=u[te];ue===void 0&&(ue={},u[te]=ue);let ae=ue[re];ae===void 0&&(ae=w.clone(),ue[re]=ae,X.addEventListener("dispose",F)),w=ae}if(w.visible=X.visible,w.wireframe=X.wireframe,T===Ii?w.side=X.shadowSide!==null?X.shadowSide:X.side:w.side=X.shadowSide!==null?X.shadowSide:l[X.side],w.alphaMap=X.alphaMap,w.alphaTest=X.alphaToCoverage===!0?.5:X.alphaTest,w.map=X.map,w.clipShadows=X.clipShadows,w.clippingPlanes=X.clippingPlanes,w.clipIntersection=X.clipIntersection,w.displacementMap=X.displacementMap,w.displacementScale=X.displacementScale,w.displacementBias=X.displacementBias,w.wireframeLinewidth=X.wireframeLinewidth,w.linewidth=X.linewidth,U.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const te=i.properties.get(w);te.light=U}return w}function y(z,X,U,T,w){if(z.visible===!1)return;if(z.layers.test(X.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&w===Ii)&&(!z.frustumCulled||n.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,z.matrixWorld);const re=e.update(z),ue=z.material;if(Array.isArray(ue)){const ae=re.groups;for(let xe=0,Ve=ae.length;xe<Ve;xe++){const fe=ae[xe],Pe=ue[fe.materialIndex];if(Pe&&Pe.visible){const Fe=E(z,Pe,T,w);z.onBeforeShadow(i,z,X,U,re,Fe,fe),i.renderBufferDirect(U,null,re,Fe,z,fe),z.onAfterShadow(i,z,X,U,re,Fe,fe)}}}else if(ue.visible){const ae=E(z,ue,T,w);z.onBeforeShadow(i,z,X,U,re,ae,null),i.renderBufferDirect(U,null,re,ae,z,null),z.onAfterShadow(i,z,X,U,re,ae,null)}}const te=z.children;for(let re=0,ue=te.length;re<ue;re++)y(te[re],X,U,T,w)}function F(z){z.target.removeEventListener("dispose",F);for(const U in u){const T=u[U],w=z.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}const o2={[ca]:la,[ua]:da,[ha]:pa,[Rs]:fa,[la]:ca,[da]:ua,[pa]:ha,[fa]:Rs};function a2(i,e){function t(){let x=!1;const C=new fn;let D=null;const N=new fn(0,0,0,0);return{setMask:function(I){D!==I&&!x&&(i.colorMask(I,I,I,I),D=I)},setLocked:function(I){x=I},setClear:function(I,H,Q,q,ve){ve===!0&&(I*=q,H*=q,Q*=q),C.set(I,H,Q,q),N.equals(C)===!1&&(i.clearColor(I,H,Q,q),N.copy(C))},reset:function(){x=!1,D=null,N.set(-1,0,0,0)}}}function n(){let x=!1,C=!1,D=null,N=null,I=null;return{setReversed:function(H){if(C!==H){const Q=e.get("EXT_clip_control");H?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),C=H;const q=I;I=null,this.setClear(q)}},getReversed:function(){return C},setTest:function(H){H?le(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(H){D!==H&&!x&&(i.depthMask(H),D=H)},setFunc:function(H){if(C&&(H=o2[H]),N!==H){switch(H){case ca:i.depthFunc(i.NEVER);break;case la:i.depthFunc(i.ALWAYS);break;case ua:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case ha:i.depthFunc(i.EQUAL);break;case fa:i.depthFunc(i.GEQUAL);break;case da:i.depthFunc(i.GREATER);break;case pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}N=H}},setLocked:function(H){x=H},setClear:function(H){I!==H&&(C&&(H=1-H),i.clearDepth(H),I=H)},reset:function(){x=!1,D=null,N=null,I=null,C=!1}}}function s(){let x=!1,C=null,D=null,N=null,I=null,H=null,Q=null,q=null,ve=null;return{setTest:function(Me){x||(Me?le(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(Me){C!==Me&&!x&&(i.stencilMask(Me),C=Me)},setFunc:function(Me,ke,He){(D!==Me||N!==ke||I!==He)&&(i.stencilFunc(Me,ke,He),D=Me,N=ke,I=He)},setOp:function(Me,ke,He){(H!==Me||Q!==ke||q!==He)&&(i.stencilOp(Me,ke,He),H=Me,Q=ke,q=He)},setLocked:function(Me){x=Me},setClear:function(Me){ve!==Me&&(i.clearStencil(Me),ve=Me)},reset:function(){x=!1,C=null,D=null,N=null,I=null,H=null,Q=null,q=null,ve=null}}}const r=new t,o=new n,a=new s,h=new WeakMap,u=new WeakMap;let c={},l={},f=new WeakMap,d=[],p=null,_=!1,v=null,m=null,S=null,E=null,y=null,F=null,z=null,X=new zt(0,0,0),U=0,T=!1,w=null,j=null,te=null,re=null,ue=null;const ae=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let xe=!1,Ve=0;const fe=i.getParameter(i.VERSION);fe.indexOf("WebGL")!==-1?(Ve=parseFloat(/^WebGL (\d)/.exec(fe)[1]),xe=Ve>=1):fe.indexOf("OpenGL ES")!==-1&&(Ve=parseFloat(/^OpenGL ES (\d)/.exec(fe)[1]),xe=Ve>=2);let Pe=null,Fe={};const Ke=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),qe=new fn().fromArray(Ke),ct=new fn().fromArray(Ue);function ze(x,C,D,N){const I=new Uint8Array(4),H=i.createTexture();i.bindTexture(x,H),i.texParameteri(x,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(x,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Q=0;Q<D;Q++)x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY?i.texImage3D(C,0,i.RGBA,1,1,N,0,i.RGBA,i.UNSIGNED_BYTE,I):i.texImage2D(C+Q,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,I);return H}const ce={};ce[i.TEXTURE_2D]=ze(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(i.DEPTH_TEST),o.setFunc(Rs),Ae(!1),Ie(pl),le(i.CULL_FACE),Oe(Ln);function le(x){c[x]!==!0&&(i.enable(x),c[x]=!0)}function Ne(x){c[x]!==!1&&(i.disable(x),c[x]=!1)}function _e(x,C){return l[x]!==C?(i.bindFramebuffer(x,C),l[x]=C,x===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=C),x===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=C),!0):!1}function De(x,C){let D=d,N=!1;if(x){D=f.get(C),D===void 0&&(D=[],f.set(C,D));const I=x.textures;if(D.length!==I.length||D[0]!==i.COLOR_ATTACHMENT0){for(let H=0,Q=I.length;H<Q;H++)D[H]=i.COLOR_ATTACHMENT0+H;D.length=I.length,N=!0}}else D[0]!==i.BACK&&(D[0]=i.BACK,N=!0);N&&i.drawBuffers(D)}function mt(x){return p!==x?(i.useProgram(x),p=x,!0):!1}const Nt={[hi]:i.FUNC_ADD,[kh]:i.FUNC_SUBTRACT,[Vh]:i.FUNC_REVERSE_SUBTRACT};Nt[Gh]=i.MIN,Nt[Hh]=i.MAX;const J={[ir]:i.ZERO,[Wh]:i.ONE,[Xh]:i.SRC_COLOR,[sa]:i.SRC_ALPHA,[Zh]:i.SRC_ALPHA_SATURATE,[aa]:i.DST_COLOR,[oa]:i.DST_ALPHA,[qh]:i.ONE_MINUS_SRC_COLOR,[ra]:i.ONE_MINUS_SRC_ALPHA,[Yh]:i.ONE_MINUS_DST_COLOR,[jh]:i.ONE_MINUS_DST_ALPHA,[Jh]:i.CONSTANT_COLOR,[$h]:i.ONE_MINUS_CONSTANT_COLOR,[Kh]:i.CONSTANT_ALPHA,[Qh]:i.ONE_MINUS_CONSTANT_ALPHA};function Oe(x,C,D,N,I,H,Q,q,ve,Me){if(x===Ln){_===!0&&(Ne(i.BLEND),_=!1);return}if(_===!1&&(le(i.BLEND),_=!0),x!==Dl){if(x!==v||Me!==T){if((m!==hi||y!==hi)&&(i.blendEquation(i.FUNC_ADD),m=hi,y=hi),Me)switch(x){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ia:i.blendFunc(i.ONE,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",x);break}else switch(x){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ia:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ml:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",x);break}S=null,E=null,F=null,z=null,X.set(0,0,0),U=0,v=x,T=Me}return}I=I||C,H=H||D,Q=Q||N,(C!==m||I!==y)&&(i.blendEquationSeparate(Nt[C],Nt[I]),m=C,y=I),(D!==S||N!==E||H!==F||Q!==z)&&(i.blendFuncSeparate(J[D],J[N],J[H],J[Q]),S=D,E=N,F=H,z=Q),(q.equals(X)===!1||ve!==U)&&(i.blendColor(q.r,q.g,q.b,ve),X.copy(q),U=ve),v=x,T=!1}function Ee(x,C){x.side===rn?Ne(i.CULL_FACE):le(i.CULL_FACE);let D=x.side===Un;C&&(D=!D),Ae(D),x.blending===ws&&x.transparent===!1?Oe(Ln):Oe(x.blending,x.blendEquation,x.blendSrc,x.blendDst,x.blendEquationAlpha,x.blendSrcAlpha,x.blendDstAlpha,x.blendColor,x.blendAlpha,x.premultipliedAlpha),o.setFunc(x.depthFunc),o.setTest(x.depthTest),o.setMask(x.depthWrite),r.setMask(x.colorWrite);const N=x.stencilWrite;a.setTest(N),N&&(a.setMask(x.stencilWriteMask),a.setFunc(x.stencilFunc,x.stencilRef,x.stencilFuncMask),a.setOp(x.stencilFail,x.stencilZFail,x.stencilZPass)),We(x.polygonOffset,x.polygonOffsetFactor,x.polygonOffsetUnits),x.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(x){w!==x&&(x?i.frontFace(i.CW):i.frontFace(i.CCW),w=x)}function Ie(x){x!==Oh?(le(i.CULL_FACE),x!==j&&(x===pl?i.cullFace(i.BACK):x===Bh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),j=x}function Be(x){x!==te&&(xe&&i.lineWidth(x),te=x)}function We(x,C,D){x?(le(i.POLYGON_OFFSET_FILL),(re!==C||ue!==D)&&(i.polygonOffset(C,D),re=C,ue=D)):Ne(i.POLYGON_OFFSET_FILL)}function Qe(x){x?le(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function At(x){x===void 0&&(x=i.TEXTURE0+ae-1),Pe!==x&&(i.activeTexture(x),Pe=x)}function Dt(x,C,D){D===void 0&&(Pe===null?D=i.TEXTURE0+ae-1:D=Pe);let N=Fe[D];N===void 0&&(N={type:void 0,texture:void 0},Fe[D]=N),(N.type!==x||N.texture!==C)&&(Pe!==D&&(i.activeTexture(D),Pe=D),i.bindTexture(x,C||ce[x]),N.type=x,N.texture=C)}function V(){const x=Fe[Pe];x!==void 0&&x.type!==void 0&&(i.bindTexture(x.type,null),x.type=void 0,x.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function he(){try{i.compressedTexImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function G(){try{i.texSubImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function pe(){try{i.texSubImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function Se(){try{i.texStorage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function b(){try{i.texStorage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function O(){try{i.texImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function R(){try{i.texImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function B(x){qe.equals(x)===!1&&(i.scissor(x.x,x.y,x.z,x.w),qe.copy(x))}function Z(x){ct.equals(x)===!1&&(i.viewport(x.x,x.y,x.z,x.w),ct.copy(x))}function ee(x,C){let D=u.get(C);D===void 0&&(D=new WeakMap,u.set(C,D));let N=D.get(x);N===void 0&&(N=i.getUniformBlockIndex(C,x.name),D.set(x,N))}function K(x,C){const N=u.get(C).get(x);h.get(C)!==N&&(i.uniformBlockBinding(C,N,x.__bindingPointIndex),h.set(C,N))}function g(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},Pe=null,Fe={},l={},f=new WeakMap,d=[],p=null,_=!1,v=null,m=null,S=null,E=null,y=null,F=null,z=null,X=new zt(0,0,0),U=0,T=!1,w=null,j=null,te=null,re=null,ue=null,qe.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:Ne,bindFramebuffer:_e,drawBuffers:De,useProgram:mt,setBlending:Oe,setMaterial:Ee,setFlipSided:Ae,setCullFace:Ie,setLineWidth:Be,setPolygonOffset:We,setScissorTest:Qe,activeTexture:At,bindTexture:Dt,unbindTexture:V,compressedTexImage2D:A,compressedTexImage3D:he,texImage2D:O,texImage3D:R,updateUBOMapping:ee,uniformBlockBinding:K,texStorage2D:Se,texStorage3D:b,texSubImage2D:G,texSubImage3D:pe,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ge,scissor:B,viewport:Z,reset:g}}function c2(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ze,c=new WeakMap;let l;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(V,A){return d?new OffscreenCanvas(V,A):qa("canvas")}function _(V,A,he){let G=1;const pe=Dt(V);if((pe.width>he||pe.height>he)&&(G=he/Math.max(pe.width,pe.height)),G<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){const ne=Math.floor(G*pe.width),Ge=Math.floor(G*pe.height);l===void 0&&(l=p(ne,Ge));const Se=A?p(ne,Ge):l;return Se.width=ne,Se.height=Ge,Se.getContext("2d").drawImage(V,0,0,ne,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+ne+"x"+Ge+")."),Se}else return"data"in V&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),V;return V}function v(V){return V.generateMipmaps}function m(V){i.generateMipmap(V)}function S(V){return V.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?i.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(V,A,he,G,pe=!1){if(V!==null){if(i[V]!==void 0)return i[V];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let ne=A;if(A===i.RED&&(he===i.FLOAT&&(ne=i.R32F),he===i.HALF_FLOAT&&(ne=i.R16F),he===i.UNSIGNED_BYTE&&(ne=i.R8)),A===i.RED_INTEGER&&(he===i.UNSIGNED_BYTE&&(ne=i.R8UI),he===i.UNSIGNED_SHORT&&(ne=i.R16UI),he===i.UNSIGNED_INT&&(ne=i.R32UI),he===i.BYTE&&(ne=i.R8I),he===i.SHORT&&(ne=i.R16I),he===i.INT&&(ne=i.R32I)),A===i.RG&&(he===i.FLOAT&&(ne=i.RG32F),he===i.HALF_FLOAT&&(ne=i.RG16F),he===i.UNSIGNED_BYTE&&(ne=i.RG8)),A===i.RG_INTEGER&&(he===i.UNSIGNED_BYTE&&(ne=i.RG8UI),he===i.UNSIGNED_SHORT&&(ne=i.RG16UI),he===i.UNSIGNED_INT&&(ne=i.RG32UI),he===i.BYTE&&(ne=i.RG8I),he===i.SHORT&&(ne=i.RG16I),he===i.INT&&(ne=i.RG32I)),A===i.RGB_INTEGER&&(he===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),he===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),he===i.UNSIGNED_INT&&(ne=i.RGB32UI),he===i.BYTE&&(ne=i.RGB8I),he===i.SHORT&&(ne=i.RGB16I),he===i.INT&&(ne=i.RGB32I)),A===i.RGBA_INTEGER&&(he===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),he===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),he===i.UNSIGNED_INT&&(ne=i.RGBA32UI),he===i.BYTE&&(ne=i.RGBA8I),he===i.SHORT&&(ne=i.RGBA16I),he===i.INT&&(ne=i.RGBA32I)),A===i.RGB&&(he===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),he===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),A===i.RGBA){const Ge=pe?Xr:sn.getTransfer(G);he===i.FLOAT&&(ne=i.RGBA32F),he===i.HALF_FLOAT&&(ne=i.RGBA16F),he===i.UNSIGNED_BYTE&&(ne=Ge===cn?i.SRGB8_ALPHA8:i.RGBA8),he===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),he===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function y(V,A){let he;return V?A===null||A===ls||A===Ds?he=i.DEPTH24_STENCIL8:A===fi?he=i.DEPTH32F_STENCIL8:A===hr&&(he=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ls||A===Ds?he=i.DEPTH_COMPONENT24:A===fi?he=i.DEPTH_COMPONENT32F:A===hr&&(he=i.DEPTH_COMPONENT16),he}function F(V,A){return v(V)===!0||V.isFramebufferTexture&&V.minFilter!==Gn&&V.minFilter!==ai?Math.log2(Math.max(A.width,A.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?A.mipmaps.length:1}function z(V){const A=V.target;A.removeEventListener("dispose",z),U(A),A.isVideoTexture&&c.delete(A)}function X(V){const A=V.target;A.removeEventListener("dispose",X),w(A)}function U(V){const A=n.get(V);if(A.__webglInit===void 0)return;const he=V.source,G=f.get(he);if(G){const pe=G[A.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&T(V),Object.keys(G).length===0&&f.delete(he)}n.remove(V)}function T(V){const A=n.get(V);i.deleteTexture(A.__webglTexture);const he=V.source,G=f.get(he);delete G[A.__cacheKey],o.memory.textures--}function w(V){const A=n.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),n.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(A.__webglFramebuffer[G]))for(let pe=0;pe<A.__webglFramebuffer[G].length;pe++)i.deleteFramebuffer(A.__webglFramebuffer[G][pe]);else i.deleteFramebuffer(A.__webglFramebuffer[G]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[G])}else{if(Array.isArray(A.__webglFramebuffer))for(let G=0;G<A.__webglFramebuffer.length;G++)i.deleteFramebuffer(A.__webglFramebuffer[G]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let G=0;G<A.__webglColorRenderbuffer.length;G++)A.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[G]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const he=V.textures;for(let G=0,pe=he.length;G<pe;G++){const ne=n.get(he[G]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(he[G])}n.remove(V)}let j=0;function te(){j=0}function re(){const V=j;return V>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+V+" texture units while this GPU supports only "+s.maxTextures),j+=1,V}function ue(V){const A=[];return A.push(V.wrapS),A.push(V.wrapT),A.push(V.wrapR||0),A.push(V.magFilter),A.push(V.minFilter),A.push(V.anisotropy),A.push(V.internalFormat),A.push(V.format),A.push(V.type),A.push(V.generateMipmaps),A.push(V.premultiplyAlpha),A.push(V.flipY),A.push(V.unpackAlignment),A.push(V.colorSpace),A.join()}function ae(V,A){const he=n.get(V);if(V.isVideoTexture&&Qe(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&he.__version!==V.version){const G=V.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(he,V,A);return}}else V.isExternalTexture&&(he.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,he.__webglTexture,i.TEXTURE0+A)}function xe(V,A){const he=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&he.__version!==V.version){ce(he,V,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,he.__webglTexture,i.TEXTURE0+A)}function Ve(V,A){const he=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&he.__version!==V.version){ce(he,V,A);return}t.bindTexture(i.TEXTURE_3D,he.__webglTexture,i.TEXTURE0+A)}function fe(V,A){const he=n.get(V);if(V.version>0&&he.__version!==V.version){le(he,V,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture,i.TEXTURE0+A)}const Pe={[Vn]:i.REPEAT,[cs]:i.CLAMP_TO_EDGE,[ga]:i.MIRRORED_REPEAT},Fe={[Gn]:i.NEAREST,[nf]:i.NEAREST_MIPMAP_NEAREST,[zr]:i.NEAREST_MIPMAP_LINEAR,[ai]:i.LINEAR,[Qo]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},Ke={[af]:i.NEVER,[df]:i.ALWAYS,[cf]:i.LESS,[ql]:i.LEQUAL,[lf]:i.EQUAL,[ff]:i.GEQUAL,[uf]:i.GREATER,[hf]:i.NOTEQUAL};function Ue(V,A){if(A.type===fi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===ai||A.magFilter===Qo||A.magFilter===zr||A.magFilter===ji||A.minFilter===ai||A.minFilter===Qo||A.minFilter===zr||A.minFilter===ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(V,i.TEXTURE_WRAP_S,Pe[A.wrapS]),i.texParameteri(V,i.TEXTURE_WRAP_T,Pe[A.wrapT]),(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)&&i.texParameteri(V,i.TEXTURE_WRAP_R,Pe[A.wrapR]),i.texParameteri(V,i.TEXTURE_MAG_FILTER,Fe[A.magFilter]),i.texParameteri(V,i.TEXTURE_MIN_FILTER,Fe[A.minFilter]),A.compareFunction&&(i.texParameteri(V,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(V,i.TEXTURE_COMPARE_FUNC,Ke[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Gn||A.minFilter!==zr&&A.minFilter!==ji||A.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const he=e.get("EXT_texture_filter_anisotropic");i.texParameterf(V,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function qe(V,A){let he=!1;V.__webglInit===void 0&&(V.__webglInit=!0,A.addEventListener("dispose",z));const G=A.source;let pe=f.get(G);pe===void 0&&(pe={},f.set(G,pe));const ne=ue(A);if(ne!==V.__cacheKey){pe[ne]===void 0&&(pe[ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,he=!0),pe[ne].usedTimes++;const Ge=pe[V.__cacheKey];Ge!==void 0&&(pe[V.__cacheKey].usedTimes--,Ge.usedTimes===0&&T(A)),V.__cacheKey=ne,V.__webglTexture=pe[ne].texture}return he}function ct(V,A,he){return Math.floor(Math.floor(V/he)/A)}function ze(V,A,he,G){const ne=V.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,he,G,A.data);else{ne.sort((R,B)=>R.start-B.start);let Ge=0;for(let R=1;R<ne.length;R++){const B=ne[Ge],Z=ne[R],ee=B.start+B.count,K=ct(Z.start,A.width,4),g=ct(B.start,A.width,4);Z.start<=ee+1&&K===g&&ct(Z.start+Z.count-1,A.width,4)===K?B.count=Math.max(B.count,Z.start+Z.count-B.start):(++Ge,ne[Ge]=Z)}ne.length=Ge+1;const Se=i.getParameter(i.UNPACK_ROW_LENGTH),b=i.getParameter(i.UNPACK_SKIP_PIXELS),O=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let R=0,B=ne.length;R<B;R++){const Z=ne[R],ee=Math.floor(Z.start/4),K=Math.ceil(Z.count/4),g=ee%A.width,x=Math.floor(ee/A.width),C=K,D=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,g),i.pixelStorei(i.UNPACK_SKIP_ROWS,x),t.texSubImage2D(i.TEXTURE_2D,0,g,x,C,D,he,G,A.data)}V.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,b),i.pixelStorei(i.UNPACK_SKIP_ROWS,O)}}function ce(V,A,he){let G=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(G=i.TEXTURE_3D);const pe=qe(V,A),ne=A.source;t.bindTexture(G,V.__webglTexture,i.TEXTURE0+he);const Ge=n.get(ne);if(ne.version!==Ge.__version||pe===!0){t.activeTexture(i.TEXTURE0+he);const Se=sn.getPrimaries(sn.workingColorSpace),b=A.colorSpace===qi?null:sn.getPrimaries(A.colorSpace),O=A.colorSpace===qi||Se===b?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let R=_(A.image,!1,s.maxTextureSize);R=At(A,R);const B=r.convert(A.format,A.colorSpace),Z=r.convert(A.type);let ee=E(A.internalFormat,B,Z,A.colorSpace,A.isVideoTexture);Ue(G,A);let K;const g=A.mipmaps,x=A.isVideoTexture!==!0,C=Ge.__version===void 0||pe===!0,D=ne.dataReady,N=F(A,R);if(A.isDepthTexture)ee=y(A.format===Is,A.type),C&&(x?t.texStorage2D(i.TEXTURE_2D,1,ee,R.width,R.height):t.texImage2D(i.TEXTURE_2D,0,ee,R.width,R.height,0,B,Z,null));else if(A.isDataTexture)if(g.length>0){x&&C&&t.texStorage2D(i.TEXTURE_2D,N,ee,g[0].width,g[0].height);for(let I=0,H=g.length;I<H;I++)K=g[I],x?D&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,K.width,K.height,B,Z,K.data):t.texImage2D(i.TEXTURE_2D,I,ee,K.width,K.height,0,B,Z,K.data);A.generateMipmaps=!1}else x?(C&&t.texStorage2D(i.TEXTURE_2D,N,ee,R.width,R.height),D&&ze(A,R,B,Z)):t.texImage2D(i.TEXTURE_2D,0,ee,R.width,R.height,0,B,Z,R.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){x&&C&&t.texStorage3D(i.TEXTURE_2D_ARRAY,N,ee,g[0].width,g[0].height,R.depth);for(let I=0,H=g.length;I<H;I++)if(K=g[I],A.format!==$n)if(B!==null)if(x){if(D)if(A.layerUpdates.size>0){const Q=sh(K.width,K.height,A.format,A.type);for(const q of A.layerUpdates){const ve=K.data.subarray(q*Q/K.data.BYTES_PER_ELEMENT,(q+1)*Q/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,q,K.width,K.height,1,B,ve)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,0,K.width,K.height,R.depth,B,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,I,ee,K.width,K.height,R.depth,0,K.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else x?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,0,K.width,K.height,R.depth,B,Z,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,I,ee,K.width,K.height,R.depth,0,B,Z,K.data)}else{x&&C&&t.texStorage2D(i.TEXTURE_2D,N,ee,g[0].width,g[0].height);for(let I=0,H=g.length;I<H;I++)K=g[I],A.format!==$n?B!==null?x?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,I,0,0,K.width,K.height,B,K.data):t.compressedTexImage2D(i.TEXTURE_2D,I,ee,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):x?D&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,K.width,K.height,B,Z,K.data):t.texImage2D(i.TEXTURE_2D,I,ee,K.width,K.height,0,B,Z,K.data)}else if(A.isDataArrayTexture)if(x){if(C&&t.texStorage3D(i.TEXTURE_2D_ARRAY,N,ee,R.width,R.height,R.depth),D)if(A.layerUpdates.size>0){const I=sh(R.width,R.height,A.format,A.type);for(const H of A.layerUpdates){const Q=R.data.subarray(H*I/R.data.BYTES_PER_ELEMENT,(H+1)*I/R.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,H,R.width,R.height,1,B,Z,Q)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,R.width,R.height,R.depth,B,Z,R.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,R.width,R.height,R.depth,0,B,Z,R.data);else if(A.isData3DTexture)x?(C&&t.texStorage3D(i.TEXTURE_3D,N,ee,R.width,R.height,R.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,R.width,R.height,R.depth,B,Z,R.data)):t.texImage3D(i.TEXTURE_3D,0,ee,R.width,R.height,R.depth,0,B,Z,R.data);else if(A.isFramebufferTexture){if(C)if(x)t.texStorage2D(i.TEXTURE_2D,N,ee,R.width,R.height);else{let I=R.width,H=R.height;for(let Q=0;Q<N;Q++)t.texImage2D(i.TEXTURE_2D,Q,ee,I,H,0,B,Z,null),I>>=1,H>>=1}}else if(g.length>0){if(x&&C){const I=Dt(g[0]);t.texStorage2D(i.TEXTURE_2D,N,ee,I.width,I.height)}for(let I=0,H=g.length;I<H;I++)K=g[I],x?D&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,B,Z,K):t.texImage2D(i.TEXTURE_2D,I,ee,B,Z,K);A.generateMipmaps=!1}else if(x){if(C){const I=Dt(R);t.texStorage2D(i.TEXTURE_2D,N,ee,I.width,I.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,B,Z,R)}else t.texImage2D(i.TEXTURE_2D,0,ee,B,Z,R);v(A)&&m(G),Ge.__version=ne.version,A.onUpdate&&A.onUpdate(A)}V.__version=A.version}function le(V,A,he){if(A.image.length!==6)return;const G=qe(V,A),pe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+he);const ne=n.get(pe);if(pe.version!==ne.__version||G===!0){t.activeTexture(i.TEXTURE0+he);const Ge=sn.getPrimaries(sn.workingColorSpace),Se=A.colorSpace===qi?null:sn.getPrimaries(A.colorSpace),b=A.colorSpace===qi||Ge===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,b);const O=A.isCompressedTexture||A.image[0].isCompressedTexture,R=A.image[0]&&A.image[0].isDataTexture,B=[];for(let H=0;H<6;H++)!O&&!R?B[H]=_(A.image[H],!0,s.maxCubemapSize):B[H]=R?A.image[H].image:A.image[H],B[H]=At(A,B[H]);const Z=B[0],ee=r.convert(A.format,A.colorSpace),K=r.convert(A.type),g=E(A.internalFormat,ee,K,A.colorSpace),x=A.isVideoTexture!==!0,C=ne.__version===void 0||G===!0,D=pe.dataReady;let N=F(A,Z);Ue(i.TEXTURE_CUBE_MAP,A);let I;if(O){x&&C&&t.texStorage2D(i.TEXTURE_CUBE_MAP,N,g,Z.width,Z.height);for(let H=0;H<6;H++){I=B[H].mipmaps;for(let Q=0;Q<I.length;Q++){const q=I[Q];A.format!==$n?ee!==null?x?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Q,0,0,q.width,q.height,ee,q.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Q,g,q.width,q.height,0,q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):x?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Q,0,0,q.width,q.height,ee,K,q.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Q,g,q.width,q.height,0,ee,K,q.data)}}}else{if(I=A.mipmaps,x&&C){I.length>0&&N++;const H=Dt(B[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,N,g,H.width,H.height)}for(let H=0;H<6;H++)if(R){x?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,B[H].width,B[H].height,ee,K,B[H].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,g,B[H].width,B[H].height,0,ee,K,B[H].data);for(let Q=0;Q<I.length;Q++){const ve=I[Q].image[H].image;x?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Q+1,0,0,ve.width,ve.height,ee,K,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Q+1,g,ve.width,ve.height,0,ee,K,ve.data)}}else{x?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,ee,K,B[H]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,g,ee,K,B[H]);for(let Q=0;Q<I.length;Q++){const q=I[Q];x?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Q+1,0,0,ee,K,q.image[H]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Q+1,g,ee,K,q.image[H])}}}v(A)&&m(i.TEXTURE_CUBE_MAP),ne.__version=pe.version,A.onUpdate&&A.onUpdate(A)}V.__version=A.version}function Ne(V,A,he,G,pe,ne){const Ge=r.convert(he.format,he.colorSpace),Se=r.convert(he.type),b=E(he.internalFormat,Ge,Se,he.colorSpace),O=n.get(A),R=n.get(he);if(R.__renderTarget=A,!O.__hasExternalTextures){const B=Math.max(1,A.width>>ne),Z=Math.max(1,A.height>>ne);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,ne,b,B,Z,A.depth,0,Ge,Se,null):t.texImage2D(pe,ne,b,B,Z,0,Ge,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,V),We(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,pe,R.__webglTexture,0,Be(A)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,pe,R.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(V,A,he){if(i.bindRenderbuffer(i.RENDERBUFFER,V),A.depthBuffer){const G=A.depthTexture,pe=G&&G.isDepthTexture?G.type:null,ne=y(A.stencilBuffer,pe),Ge=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=Be(A);We(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,ne,A.width,A.height):he?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,ne,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ne,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ge,i.RENDERBUFFER,V)}else{const G=A.textures;for(let pe=0;pe<G.length;pe++){const ne=G[pe],Ge=r.convert(ne.format,ne.colorSpace),Se=r.convert(ne.type),b=E(ne.internalFormat,Ge,Se,ne.colorSpace),O=Be(A);he&&We(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,O,b,A.width,A.height):We(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O,b,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,b,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(V,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,V),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const G=n.get(A.depthTexture);G.__renderTarget=A,(!G.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ae(A.depthTexture,0);const pe=G.__webglTexture,ne=Be(A);if(A.depthTexture.format===fr)We(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0);else if(A.depthTexture.format===Is)We(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function mt(V){const A=n.get(V),he=V.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==V.depthTexture){const G=V.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),G){const pe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,G.removeEventListener("dispose",pe)};G.addEventListener("dispose",pe),A.__depthDisposeCallback=pe}A.__boundDepthTexture=G}if(V.depthTexture&&!A.__autoAllocateDepthBuffer){if(he)throw new Error("target.depthTexture not supported in Cube render targets");const G=V.texture.mipmaps;G&&G.length>0?De(A.__webglFramebuffer[0],V):De(A.__webglFramebuffer,V)}else if(he){A.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[G]),A.__webglDepthbuffer[G]===void 0)A.__webglDepthbuffer[G]=i.createRenderbuffer(),_e(A.__webglDepthbuffer[G],V,!1);else{const pe=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=A.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,ne)}}else{const G=V.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),_e(A.__webglDepthbuffer,V,!1);else{const pe=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(V,A,he){const G=n.get(V);A!==void 0&&Ne(G.__webglFramebuffer,V,V.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),he!==void 0&&mt(V)}function J(V){const A=V.texture,he=n.get(V),G=n.get(A);V.addEventListener("dispose",X);const pe=V.textures,ne=V.isWebGLCubeRenderTarget===!0,Ge=pe.length>1;if(Ge||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=A.version,o.memory.textures++),ne){he.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(A.mipmaps&&A.mipmaps.length>0){he.__webglFramebuffer[Se]=[];for(let b=0;b<A.mipmaps.length;b++)he.__webglFramebuffer[Se][b]=i.createFramebuffer()}else he.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){he.__webglFramebuffer=[];for(let Se=0;Se<A.mipmaps.length;Se++)he.__webglFramebuffer[Se]=i.createFramebuffer()}else he.__webglFramebuffer=i.createFramebuffer();if(Ge)for(let Se=0,b=pe.length;Se<b;Se++){const O=n.get(pe[Se]);O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture(),o.memory.textures++)}if(V.samples>0&&We(V)===!1){he.__webglMultisampledFramebuffer=i.createFramebuffer(),he.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer);for(let Se=0;Se<pe.length;Se++){const b=pe[Se];he.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,he.__webglColorRenderbuffer[Se]);const O=r.convert(b.format,b.colorSpace),R=r.convert(b.type),B=E(b.internalFormat,O,R,b.colorSpace,V.isXRRenderTarget===!0),Z=Be(V);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,B,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,he.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),V.depthBuffer&&(he.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(he.__webglDepthRenderbuffer,V,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,A);for(let Se=0;Se<6;Se++)if(A.mipmaps&&A.mipmaps.length>0)for(let b=0;b<A.mipmaps.length;b++)Ne(he.__webglFramebuffer[Se][b],V,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,b);else Ne(he.__webglFramebuffer[Se],V,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);v(A)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let Se=0,b=pe.length;Se<b;Se++){const O=pe[Se],R=n.get(O);let B=i.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(B=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,R.__webglTexture),Ue(B,O),Ne(he.__webglFramebuffer,V,O,i.COLOR_ATTACHMENT0+Se,B,0),v(O)&&m(B)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Se=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,G.__webglTexture),Ue(Se,A),A.mipmaps&&A.mipmaps.length>0)for(let b=0;b<A.mipmaps.length;b++)Ne(he.__webglFramebuffer[b],V,A,i.COLOR_ATTACHMENT0,Se,b);else Ne(he.__webglFramebuffer,V,A,i.COLOR_ATTACHMENT0,Se,0);v(A)&&m(Se),t.unbindTexture()}V.depthBuffer&&mt(V)}function Oe(V){const A=V.textures;for(let he=0,G=A.length;he<G;he++){const pe=A[he];if(v(pe)){const ne=S(V),Ge=n.get(pe).__webglTexture;t.bindTexture(ne,Ge),m(ne),t.unbindTexture()}}}const Ee=[],Ae=[];function Ie(V){if(V.samples>0){if(We(V)===!1){const A=V.textures,he=V.width,G=V.height;let pe=i.COLOR_BUFFER_BIT;const ne=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=n.get(V),Se=A.length>1;if(Se)for(let O=0;O<A.length;O++)t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer);const b=V.texture.mipmaps;b&&b.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let O=0;O<A.length;O++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[O]);const R=n.get(A[O]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,he,G,0,0,he,G,pe,i.NEAREST),h===!0&&(Ee.length=0,Ae.length=0,Ee.push(i.COLOR_ATTACHMENT0+O),V.depthBuffer&&V.resolveDepthBuffer===!1&&(Ee.push(ne),Ae.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ae)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let O=0;O<A.length;O++){t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[O]);const R=n.get(A[O]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.TEXTURE_2D,R,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.resolveDepthBuffer===!1&&h){const A=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Be(V){return Math.min(s.maxSamples,V.samples)}function We(V){const A=n.get(V);return V.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Qe(V){const A=o.render.frame;c.get(V)!==A&&(c.set(V,A),V.update())}function At(V,A){const he=V.colorSpace,G=V.format,pe=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||he!==us&&he!==qi&&(sn.getTransfer(he)===cn?(G!==$n||pe!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",he)),A}function Dt(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(u.width=V.naturalWidth||V.width,u.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(u.width=V.displayWidth,u.height=V.displayHeight):(u.width=V.width,u.height=V.height),u}this.allocateTextureUnit=re,this.resetTextureUnits=te,this.setTexture2D=ae,this.setTexture2DArray=xe,this.setTexture3D=Ve,this.setTextureCube=fe,this.rebindTextures=Nt,this.setupRenderTarget=J,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=We}function $f(i,e){function t(n,s=qi){let r;const o=sn.getTransfer(s);if(n===di)return i.UNSIGNED_BYTE;if(n===rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bl)return i.BYTE;if(n===kl)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===sc)return i.INT;if(n===ls)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===ci)return i.HALF_FLOAT;if(n===Hl)return i.ALPHA;if(n===Wl)return i.RGB;if(n===$n)return i.RGBA;if(n===fr)return i.DEPTH_COMPONENT;if(n===Is)return i.DEPTH_STENCIL;if(n===ac)return i.RED;if(n===cc)return i.RED_INTEGER;if(n===Xl)return i.RG;if(n===lc)return i.RG_INTEGER;if(n===uc)return i.RGBA_INTEGER;if(n===Fr||n===Or||n===Br||n===kr)if(o===cn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xa||n===va||n===_a||n===Ma)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sa||n===ya||n===Ea)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sa||n===ya)return o===cn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ea)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ba||n===Ta||n===wa||n===Aa||n===Ra||n===Ca||n===Pa||n===Da||n===Ia||n===La||n===za||n===Ua||n===Na||n===Fa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ba)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ta)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wa)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Aa)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ra)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ca)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pa)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Da)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ia)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===za)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ua)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Na)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fa)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oa||n===Ba||n===ka)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Oa)return o===cn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ba)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Va||n===Ga||n===Ha||n===Wa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Va)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const l2=`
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

}`;class h2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new tu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new _n({vertexShader:l2,fragmentShader:u2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class f2 extends hs{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",h=1,u=null,c=null,l=null,f=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",v=new h2,m={},S=t.getContextAttributes();let E=null,y=null;const F=[],z=[],X=new Ze;let U=null;const T=new oi;T.viewport=new fn;const w=new oi;w.viewport=new fn;const j=[T,w],te=new Wf;let re=null,ue=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let le=F[ce];return le===void 0&&(le=new ea,F[ce]=le),le.getTargetRaySpace()},this.getControllerGrip=function(ce){let le=F[ce];return le===void 0&&(le=new ea,F[ce]=le),le.getGripSpace()},this.getHand=function(ce){let le=F[ce];return le===void 0&&(le=new ea,F[ce]=le),le.getHandSpace()};function ae(ce){const le=z.indexOf(ce.inputSource);if(le===-1)return;const Ne=F[le];Ne!==void 0&&(Ne.update(ce.inputSource,ce.frame,u||o),Ne.dispatchEvent({type:ce.type,data:ce.inputSource}))}function xe(){s.removeEventListener("select",ae),s.removeEventListener("selectstart",ae),s.removeEventListener("selectend",ae),s.removeEventListener("squeeze",ae),s.removeEventListener("squeezestart",ae),s.removeEventListener("squeezeend",ae),s.removeEventListener("end",xe),s.removeEventListener("inputsourceschange",Ve);for(let ce=0;ce<F.length;ce++){const le=z[ce];le!==null&&(z[ce]=null,F[ce].disconnect(le))}re=null,ue=null,v.reset();for(const ce in m)delete m[ce];e.setRenderTarget(E),d=null,f=null,l=null,s=null,y=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(X.width,X.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){r=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){a=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(ce){u=ce},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return l===null&&_&&(l=new XRWebGLBinding(s,t)),l},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ce){if(s=ce,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",ae),s.addEventListener("selectstart",ae),s.addEventListener("selectend",ae),s.addEventListener("squeeze",ae),s.addEventListener("squeezestart",ae),s.addEventListener("squeezeend",ae),s.addEventListener("end",xe),s.addEventListener("inputsourceschange",Ve),S.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(X),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,_e=null,De=null;S.depth&&(De=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=S.stencil?Is:fr,_e=S.stencil?Ds:ls);const mt={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};l=this.getBinding(),f=l.createProjectionLayer(mt),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Yn(f.textureWidth,f.textureHeight,{format:$n,type:di,depthTexture:new mc(f.textureWidth,f.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Ne={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ne),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Yn(d.framebufferWidth,d.framebufferHeight,{format:$n,type:di,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),u=null,o=await s.requestReferenceSpace(a),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Ve(ce){for(let le=0;le<ce.removed.length;le++){const Ne=ce.removed[le],_e=z.indexOf(Ne);_e>=0&&(z[_e]=null,F[_e].disconnect(Ne))}for(let le=0;le<ce.added.length;le++){const Ne=ce.added[le];let _e=z.indexOf(Ne);if(_e===-1){for(let mt=0;mt<F.length;mt++)if(mt>=z.length){z.push(Ne),_e=mt;break}else if(z[mt]===null){z[mt]=Ne,_e=mt;break}if(_e===-1)break}const De=F[_e];De&&De.connect(Ne)}}const fe=new $,Pe=new $;function Fe(ce,le,Ne){fe.setFromMatrixPosition(le.matrixWorld),Pe.setFromMatrixPosition(Ne.matrixWorld);const _e=fe.distanceTo(Pe),De=le.projectionMatrix.elements,mt=Ne.projectionMatrix.elements,Nt=De[14]/(De[10]-1),J=De[14]/(De[10]+1),Oe=(De[9]+1)/De[5],Ee=(De[9]-1)/De[5],Ae=(De[8]-1)/De[0],Ie=(mt[8]+1)/mt[0],Be=Nt*Ae,We=Nt*Ie,Qe=_e/(-Ae+Ie),At=Qe*-Ae;if(le.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),ce.translateX(At),ce.translateZ(Qe),ce.matrixWorld.compose(ce.position,ce.quaternion,ce.scale),ce.matrixWorldInverse.copy(ce.matrixWorld).invert(),De[10]===-1)ce.projectionMatrix.copy(le.projectionMatrix),ce.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{const Dt=Nt+Qe,V=J+Qe,A=Be-At,he=We+(_e-At),G=Oe*J/V*Dt,pe=Ee*J/V*Dt;ce.projectionMatrix.makePerspective(A,he,G,pe,Dt,V),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert()}}function Ke(ce,le){le===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(le.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(s===null)return;let le=ce.near,Ne=ce.far;v.texture!==null&&(v.depthNear>0&&(le=v.depthNear),v.depthFar>0&&(Ne=v.depthFar)),te.near=w.near=T.near=le,te.far=w.far=T.far=Ne,(re!==te.near||ue!==te.far)&&(s.updateRenderState({depthNear:te.near,depthFar:te.far}),re=te.near,ue=te.far),te.layers.mask=ce.layers.mask|6,T.layers.mask=te.layers.mask&3,w.layers.mask=te.layers.mask&5;const _e=ce.parent,De=te.cameras;Ke(te,_e);for(let mt=0;mt<De.length;mt++)Ke(De[mt],_e);De.length===2?Fe(te,T,w):te.projectionMatrix.copy(T.projectionMatrix),Ue(ce,te,_e)};function Ue(ce,le,Ne){Ne===null?ce.matrix.copy(le.matrixWorld):(ce.matrix.copy(Ne.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(le.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(le.projectionMatrix),ce.projectionMatrixInverse.copy(le.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=jr*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return te},this.getFoveation=function(){if(!(f===null&&d===null))return h},this.setFoveation=function(ce){h=ce,f!==null&&(f.fixedFoveation=ce),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ce)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(te)},this.getCameraTexture=function(ce){return m[ce]};let qe=null;function ct(ce,le){if(c=le.getViewerPose(u||o),p=le,c!==null){const Ne=c.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let _e=!1;Ne.length!==te.cameras.length&&(te.cameras.length=0,_e=!0);for(let J=0;J<Ne.length;J++){const Oe=Ne[J];let Ee=null;if(d!==null)Ee=d.getViewport(Oe);else{const Ie=l.getViewSubImage(f,Oe);Ee=Ie.viewport,J===0&&(e.setRenderTargetTextures(y,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(y))}let Ae=j[J];Ae===void 0&&(Ae=new oi,Ae.layers.enable(J),Ae.viewport=new fn,j[J]=Ae),Ae.matrix.fromArray(Oe.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Oe.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),J===0&&(te.matrix.copy(Ae.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale)),_e===!0&&te.cameras.push(Ae)}const De=s.enabledFeatures;if(De&&De.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){l=n.getBinding();const J=l.getDepthInformation(Ne[0]);J&&J.isValid&&J.texture&&v.init(J,s.renderState)}if(De&&De.includes("camera-access")&&_){e.state.unbindTexture(),l=n.getBinding();for(let J=0;J<Ne.length;J++){const Oe=Ne[J].camera;if(Oe){let Ee=m[Oe];Ee||(Ee=new tu,m[Oe]=Ee);const Ae=l.getCameraImage(Oe);Ee.sourceTexture=Ae}}}}for(let Ne=0;Ne<F.length;Ne++){const _e=z[Ne],De=F[Ne];_e!==null&&De!==void 0&&De.update(_e,le,u||o)}qe&&qe(ce,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),p=null}const ze=new qf;ze.setAnimationLoop(ct),this.setAnimationLoop=function(ce){qe=ce},this.dispose=function(){}}}const Ms=new pi,d2=new nn;function p2(i,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function n(v,m){m.color.getRGB(v.fogColor.value,Sf(i)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,S,E,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),l(v,m)):m.isMeshPhongMaterial?(r(v,m),c(v,m)):m.isMeshStandardMaterial?(r(v,m),f(v,m),m.isMeshPhysicalMaterial&&d(v,m,y)):m.isMeshMatcapMaterial?(r(v,m),p(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),_(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(o(v,m),m.isLineDashedMaterial&&a(v,m)):m.isPointsMaterial?h(v,m,S,E):m.isSpriteMaterial?u(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===Un&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===Un&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);const S=e.get(m),E=S.envMap,y=S.envMapRotation;E&&(v.envMap.value=E,Ms.copy(y),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),v.envMapRotation.value.setFromMatrix4(d2.makeRotationFromEuler(Ms)),v.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function o(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function a(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function h(v,m,S,E){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*S,v.scale.value=E*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function u(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function l(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function f(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function d(v,m,S){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Un&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=S.texture,v.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function p(v,m){m.matcap&&(v.matcap.value=m.matcap)}function _(v,m){const S=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(S.matrixWorld),v.nearDistance.value=S.shadow.camera.near,v.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function m2(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(S,E){const y=E.program;n.uniformBlockBinding(S,y)}function u(S,E){let y=s[S.id];y===void 0&&(p(S),y=c(S),s[S.id]=y,S.addEventListener("dispose",v));const F=E.program;n.updateUBOMapping(S,F);const z=e.render.frame;r[S.id]!==z&&(f(S),r[S.id]=z)}function c(S){const E=l();S.__bindingPointIndex=E;const y=i.createBuffer(),F=S.__size,z=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,F,z),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,y),y}function l(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const E=s[S.id],y=S.uniforms,F=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let z=0,X=y.length;z<X;z++){const U=Array.isArray(y[z])?y[z]:[y[z]];for(let T=0,w=U.length;T<w;T++){const j=U[T];if(d(j,z,T,F)===!0){const te=j.__offset,re=Array.isArray(j.value)?j.value:[j.value];let ue=0;for(let ae=0;ae<re.length;ae++){const xe=re[ae],Ve=_(xe);typeof xe=="number"||typeof xe=="boolean"?(j.__data[0]=xe,i.bufferSubData(i.UNIFORM_BUFFER,te+ue,j.__data)):xe.isMatrix3?(j.__data[0]=xe.elements[0],j.__data[1]=xe.elements[1],j.__data[2]=xe.elements[2],j.__data[3]=0,j.__data[4]=xe.elements[3],j.__data[5]=xe.elements[4],j.__data[6]=xe.elements[5],j.__data[7]=0,j.__data[8]=xe.elements[6],j.__data[9]=xe.elements[7],j.__data[10]=xe.elements[8],j.__data[11]=0):(xe.toArray(j.__data,ue),ue+=Ve.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,te,j.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,E,y,F){const z=S.value,X=E+"_"+y;if(F[X]===void 0)return typeof z=="number"||typeof z=="boolean"?F[X]=z:F[X]=z.clone(),!0;{const U=F[X];if(typeof z=="number"||typeof z=="boolean"){if(U!==z)return F[X]=z,!0}else if(U.equals(z)===!1)return U.copy(z),!0}return!1}function p(S){const E=S.uniforms;let y=0;const F=16;for(let X=0,U=E.length;X<U;X++){const T=Array.isArray(E[X])?E[X]:[E[X]];for(let w=0,j=T.length;w<j;w++){const te=T[w],re=Array.isArray(te.value)?te.value:[te.value];for(let ue=0,ae=re.length;ue<ae;ue++){const xe=re[ue],Ve=_(xe),fe=y%F,Pe=fe%Ve.boundary,Fe=fe+Pe;y+=Pe,Fe!==0&&F-Fe<Ve.storage&&(y+=F-Fe),te.__data=new Float32Array(Ve.storage/Float32Array.BYTES_PER_ELEMENT),te.__offset=y,y+=Ve.storage}}}const z=y%F;return z>0&&(y+=F-z),S.__size=y,S.__cache={},this}function _(S){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),E}function v(S){const E=S.target;E.removeEventListener("dispose",v);const y=o.indexOf(E.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(const S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:h,update:u,dispose:m}}class g2{constructor(e={}){const{canvas:t=gf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),_=new Int32Array(4);let v=null,m=null;const S=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let F=!1;this._outputColorSpace=an;let z=0,X=0,U=null,T=-1,w=null;const j=new fn,te=new fn;let re=null;const ue=new zt(0);let ae=0,xe=t.width,Ve=t.height,fe=1,Pe=null,Fe=null;const Ke=new fn(0,0,xe,Ve),Ue=new fn(0,0,xe,Ve);let qe=!1;const ct=new pc;let ze=!1,ce=!1;const le=new nn,Ne=new $,_e=new fn,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function Nt(){return U===null?fe:1}let J=n;function Oe(M,P){return t.getContext(M,P)}try{const M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",D,!1),t.addEventListener("webglcontextrestored",N,!1),t.addEventListener("webglcontextcreationerror",I,!1),J===null){const P="webgl2";if(J=Oe(P,M),J===null)throw Oe(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Ee,Ae,Ie,Be,We,Qe,At,Dt,V,A,he,G,pe,ne,Ge,Se,b,O,R,B,Z,ee,K,g;function x(){Ee=new A1(J),Ee.init(),ee=new $f(J,Ee),Ae=new M1(J,Ee,e,ee),Ie=new a2(J,Ee),Ae.reversedDepthBuffer&&f&&Ie.buffers.depth.setReversed(!0),Be=new P1(J),We=new Yg,Qe=new c2(J,Ee,Ie,We,Ae,ee,Be),At=new y1(y),Dt=new w1(y),V=new Np(J),K=new v1(J,V),A=new R1(J,V,Be,K),he=new I1(J,A,V,Be),R=new D1(J,Ae,Qe),Se=new S1(We),G=new jg(y,At,Dt,Ee,Ae,K,Se),pe=new p2(y,We),ne=new Jg,Ge=new n2(Ee),O=new x1(y,At,Dt,Ie,he,d,h),b=new r2(y,he,Ae),g=new m2(J,Be,Ae,Ie),B=new _1(J,Ee,Be),Z=new C1(J,Ee,Be),Be.programs=G.programs,y.capabilities=Ae,y.extensions=Ee,y.properties=We,y.renderLists=ne,y.shadowMap=b,y.state=Ie,y.info=Be}x();const C=new f2(y,J);this.xr=C,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){const M=Ee.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Ee.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(M){M!==void 0&&(fe=M,this.setSize(xe,Ve,!1))},this.getSize=function(M){return M.set(xe,Ve)},this.setSize=function(M,P,W=!0){if(C.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}xe=M,Ve=P,t.width=Math.floor(M*fe),t.height=Math.floor(P*fe),W===!0&&(t.style.width=M+"px",t.style.height=P+"px"),this.setViewport(0,0,M,P)},this.getDrawingBufferSize=function(M){return M.set(xe*fe,Ve*fe).floor()},this.setDrawingBufferSize=function(M,P,W){xe=M,Ve=P,fe=W,t.width=Math.floor(M*W),t.height=Math.floor(P*W),this.setViewport(0,0,M,P)},this.getCurrentViewport=function(M){return M.copy(j)},this.getViewport=function(M){return M.copy(Ke)},this.setViewport=function(M,P,W,k){M.isVector4?Ke.set(M.x,M.y,M.z,M.w):Ke.set(M,P,W,k),Ie.viewport(j.copy(Ke).multiplyScalar(fe).round())},this.getScissor=function(M){return M.copy(Ue)},this.setScissor=function(M,P,W,k){M.isVector4?Ue.set(M.x,M.y,M.z,M.w):Ue.set(M,P,W,k),Ie.scissor(te.copy(Ue).multiplyScalar(fe).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(M){Ie.setScissorTest(qe=M)},this.setOpaqueSort=function(M){Pe=M},this.setTransparentSort=function(M){Fe=M},this.getClearColor=function(M){return M.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(M=!0,P=!0,W=!0){let k=0;if(M){let L=!1;if(U!==null){const Y=U.texture.format;L=Y===uc||Y===lc||Y===cc}if(L){const Y=U.texture.type,de=Y===di||Y===ls||Y===hr||Y===Ds||Y===rc||Y===oc,ie=O.getClearColor(),ge=O.getClearAlpha(),it=ie.r,Ye=ie.g,lt=ie.b;de?(p[0]=it,p[1]=Ye,p[2]=lt,p[3]=ge,J.clearBufferuiv(J.COLOR,0,p)):(_[0]=it,_[1]=Ye,_[2]=lt,_[3]=ge,J.clearBufferiv(J.COLOR,0,_))}else k|=J.COLOR_BUFFER_BIT}P&&(k|=J.DEPTH_BUFFER_BIT),W&&(k|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",D,!1),t.removeEventListener("webglcontextrestored",N,!1),t.removeEventListener("webglcontextcreationerror",I,!1),O.dispose(),ne.dispose(),Ge.dispose(),We.dispose(),At.dispose(),Dt.dispose(),he.dispose(),K.dispose(),g.dispose(),G.dispose(),C.dispose(),C.removeEventListener("sessionstart",He),C.removeEventListener("sessionend",Rt),Ht.stop()};function D(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const M=Be.autoReset,P=b.enabled,W=b.autoUpdate,k=b.needsUpdate,L=b.type;x(),Be.autoReset=M,b.enabled=P,b.autoUpdate=W,b.needsUpdate=k,b.type=L}function I(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function H(M){const P=M.target;P.removeEventListener("dispose",H),Q(P)}function Q(M){q(M),We.remove(M)}function q(M){const P=We.get(M).programs;P!==void 0&&(P.forEach(function(W){G.releaseProgram(W)}),M.isShaderMaterial&&G.releaseShaderCache(M))}this.renderBufferDirect=function(M,P,W,k,L,Y){P===null&&(P=De);const de=L.isMesh&&L.matrixWorld.determinant()<0,ie=bt(M,P,W,k,L);Ie.setMaterial(k,de);let ge=W.index,it=1;if(k.wireframe===!0){if(ge=A.getWireframeAttribute(W),ge===void 0)return;it=2}const Ye=W.drawRange,lt=W.attributes.position;let ot=Ye.start*it,ut=(Ye.start+Ye.count)*it;Y!==null&&(ot=Math.max(ot,Y.start*it),ut=Math.min(ut,(Y.start+Y.count)*it)),ge!==null?(ot=Math.max(ot,0),ut=Math.min(ut,ge.count)):lt!=null&&(ot=Math.max(ot,0),ut=Math.min(ut,lt.count));const Mt=ut-ot;if(Mt<0||Mt===1/0)return;K.setup(L,k,ie,W,ge);let st,Pt=B;if(ge!==null&&(st=V.get(ge),Pt=Z,Pt.setIndex(st)),L.isMesh)k.wireframe===!0?(Ie.setLineWidth(k.wireframeLinewidth*Nt()),Pt.setMode(J.LINES)):Pt.setMode(J.TRIANGLES);else if(L.isLine){let ht=k.linewidth;ht===void 0&&(ht=1),Ie.setLineWidth(ht*Nt()),L.isLineSegments?Pt.setMode(J.LINES):L.isLineLoop?Pt.setMode(J.LINE_LOOP):Pt.setMode(J.LINE_STRIP)}else L.isPoints?Pt.setMode(J.POINTS):L.isSprite&&Pt.setMode(J.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)Yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pt.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))Pt.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{const ht=L._multiDrawStarts,It=L._multiDrawCounts,xt=L._multiDrawCount,Te=ge?V.get(ge).bytesPerElement:1,pt=We.get(k).currentProgram.getUniforms();for(let rt=0;rt<xt;rt++)pt.setValue(J,"_gl_DrawID",rt),Pt.render(ht[rt]/Te,It[rt])}else if(L.isInstancedMesh)Pt.renderInstances(ot,Mt,L.count);else if(W.isInstancedBufferGeometry){const ht=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,It=Math.min(W.instanceCount,ht);Pt.renderInstances(ot,Mt,It)}else Pt.render(ot,Mt)};function ve(M,P,W){M.transparent===!0&&M.side===rn&&M.forceSinglePass===!1?(M.side=Un,M.needsUpdate=!0,dt(M,P,W),M.side=Ni,M.needsUpdate=!0,dt(M,P,W),M.side=rn):dt(M,P,W)}this.compile=function(M,P,W=null){W===null&&(W=M),m=Ge.get(W),m.init(P),E.push(m),W.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(m.pushLight(L),L.castShadow&&m.pushShadow(L))}),M!==W&&M.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(m.pushLight(L),L.castShadow&&m.pushShadow(L))}),m.setupLights();const k=new Set;return M.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;const Y=L.material;if(Y)if(Array.isArray(Y))for(let de=0;de<Y.length;de++){const ie=Y[de];ve(ie,W,L),k.add(ie)}else ve(Y,W,L),k.add(Y)}),m=E.pop(),k},this.compileAsync=function(M,P,W=null){const k=this.compile(M,P,W);return new Promise(L=>{function Y(){if(k.forEach(function(de){We.get(de).currentProgram.isReady()&&k.delete(de)}),k.size===0){L(M);return}setTimeout(Y,10)}Ee.get("KHR_parallel_shader_compile")!==null?Y():setTimeout(Y,10)})};let Me=null;function ke(M){Me&&Me(M)}function He(){Ht.stop()}function Rt(){Ht.start()}const Ht=new qf;Ht.setAnimationLoop(ke),typeof self<"u"&&Ht.setContext(self),this.setAnimationLoop=function(M){Me=M,C.setAnimationLoop(M),M===null?Ht.stop():Ht.start()},C.addEventListener("sessionstart",He),C.addEventListener("sessionend",Rt),this.render=function(M,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),C.enabled===!0&&C.isPresenting===!0&&(C.cameraAutoUpdate===!0&&C.updateCamera(P),P=C.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,P,U),m=Ge.get(M,E.length),m.init(P),E.push(m),le.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),ct.setFromProjectionMatrix(le,bi,P.reversedDepth),ce=this.localClippingEnabled,ze=Se.init(this.clippingPlanes,ce),v=ne.get(M,S.length),v.init(),S.push(v),C.enabled===!0&&C.isPresenting===!0){const Y=y.xr.getDepthSensingMesh();Y!==null&&Lt(Y,P,-1/0,y.sortObjects)}Lt(M,P,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(Pe,Fe),mt=C.enabled===!1||C.isPresenting===!1||C.hasDepthSensing()===!1,mt&&O.addToRenderList(v,M),this.info.render.frame++,ze===!0&&Se.beginShadows();const W=m.state.shadowsArray;b.render(W,M,P),ze===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=v.opaque,L=v.transmissive;if(m.setupLights(),P.isArrayCamera){const Y=P.cameras;if(L.length>0)for(let de=0,ie=Y.length;de<ie;de++){const ge=Y[de];ye(k,L,M,ge)}mt&&O.render(M);for(let de=0,ie=Y.length;de<ie;de++){const ge=Y[de];gt(v,M,ge,ge.viewport)}}else L.length>0&&ye(k,L,M,P),mt&&O.render(M),gt(v,M,P);U!==null&&X===0&&(Qe.updateMultisampleRenderTarget(U),Qe.updateRenderTargetMipmap(U)),M.isScene===!0&&M.onAfterRender(y,M,P),K.resetDefaultState(),T=-1,w=null,E.pop(),E.length>0?(m=E[E.length-1],ze===!0&&Se.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?v=S[S.length-1]:v=null};function Lt(M,P,W,k){if(M.visible===!1)return;if(M.layers.test(P.layers)){if(M.isGroup)W=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(P);else if(M.isLight)m.pushLight(M),M.castShadow&&m.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||ct.intersectsSprite(M)){k&&_e.setFromMatrixPosition(M.matrixWorld).applyMatrix4(le);const de=he.update(M),ie=M.material;ie.visible&&v.push(M,de,ie,W,_e.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||ct.intersectsObject(M))){const de=he.update(M),ie=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),_e.copy(M.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),_e.copy(de.boundingSphere.center)),_e.applyMatrix4(M.matrixWorld).applyMatrix4(le)),Array.isArray(ie)){const ge=de.groups;for(let it=0,Ye=ge.length;it<Ye;it++){const lt=ge[it],ot=ie[lt.materialIndex];ot&&ot.visible&&v.push(M,de,ot,W,_e.z,lt)}}else ie.visible&&v.push(M,de,ie,W,_e.z,null)}}const Y=M.children;for(let de=0,ie=Y.length;de<ie;de++)Lt(Y[de],P,W,k)}function gt(M,P,W,k){const L=M.opaque,Y=M.transmissive,de=M.transparent;m.setupLightsView(W),ze===!0&&Se.setGlobalState(y.clippingPlanes,W),k&&Ie.viewport(j.copy(k)),L.length>0&&et(L,P,W),Y.length>0&&et(Y,P,W),de.length>0&&et(de,P,W),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function ye(M,P,W,k){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[k.id]===void 0&&(m.state.transmissionRenderTarget[k.id]=new Yn(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?ci:di,minFilter:ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:sn.workingColorSpace}));const Y=m.state.transmissionRenderTarget[k.id],de=k.viewport||j;Y.setSize(de.z*y.transmissionResolutionScale,de.w*y.transmissionResolutionScale);const ie=y.getRenderTarget(),ge=y.getActiveCubeFace(),it=y.getActiveMipmapLevel();y.setRenderTarget(Y),y.getClearColor(ue),ae=y.getClearAlpha(),ae<1&&y.setClearColor(16777215,.5),y.clear(),mt&&O.render(W);const Ye=y.toneMapping;y.toneMapping=Zi;const lt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),m.setupLightsView(k),ze===!0&&Se.setGlobalState(y.clippingPlanes,k),et(M,W,k),Qe.updateMultisampleRenderTarget(Y),Qe.updateRenderTargetMipmap(Y),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let ut=0,Mt=P.length;ut<Mt;ut++){const st=P[ut],Pt=st.object,ht=st.geometry,It=st.material,xt=st.group;if(It.side===rn&&Pt.layers.test(k.layers)){const Te=It.side;It.side=Un,It.needsUpdate=!0,ft(Pt,W,k,ht,It,xt),It.side=Te,It.needsUpdate=!0,ot=!0}}ot===!0&&(Qe.updateMultisampleRenderTarget(Y),Qe.updateRenderTargetMipmap(Y))}y.setRenderTarget(ie,ge,it),y.setClearColor(ue,ae),lt!==void 0&&(k.viewport=lt),y.toneMapping=Ye}function et(M,P,W){const k=P.isScene===!0?P.overrideMaterial:null;for(let L=0,Y=M.length;L<Y;L++){const de=M[L],ie=de.object,ge=de.geometry,it=de.group;let Ye=de.material;Ye.allowOverride===!0&&k!==null&&(Ye=k),ie.layers.test(W.layers)&&ft(ie,P,W,ge,Ye,it)}}function ft(M,P,W,k,L,Y){M.onBeforeRender(y,P,W,k,L,Y),M.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),L.onBeforeRender(y,P,W,k,M,Y),L.transparent===!0&&L.side===rn&&L.forceSinglePass===!1?(L.side=Un,L.needsUpdate=!0,y.renderBufferDirect(W,P,k,L,M,Y),L.side=Ni,L.needsUpdate=!0,y.renderBufferDirect(W,P,k,L,M,Y),L.side=rn):y.renderBufferDirect(W,P,k,L,M,Y),M.onAfterRender(y,P,W,k,L,Y)}function dt(M,P,W){P.isScene!==!0&&(P=De);const k=We.get(M),L=m.state.lights,Y=m.state.shadowsArray,de=L.state.version,ie=G.getParameters(M,L.state,Y,P,W),ge=G.getProgramCacheKey(ie);let it=k.programs;k.environment=M.isMeshStandardMaterial?P.environment:null,k.fog=P.fog,k.envMap=(M.isMeshStandardMaterial?Dt:At).get(M.envMap||k.environment),k.envMapRotation=k.environment!==null&&M.envMap===null?P.environmentRotation:M.envMapRotation,it===void 0&&(M.addEventListener("dispose",H),it=new Map,k.programs=it);let Ye=it.get(ge);if(Ye!==void 0){if(k.currentProgram===Ye&&k.lightsStateVersion===de)return tt(M,ie),Ye}else ie.uniforms=G.getUniforms(M),M.onBeforeCompile(ie,y),Ye=G.acquireProgram(ie,ge),it.set(ge,Ye),k.uniforms=ie.uniforms;const lt=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(lt.clippingPlanes=Se.uniform),tt(M,ie),k.needsLights=$e(M),k.lightsStateVersion=de,k.needsLights&&(lt.ambientLightColor.value=L.state.ambient,lt.lightProbe.value=L.state.probe,lt.directionalLights.value=L.state.directional,lt.directionalLightShadows.value=L.state.directionalShadow,lt.spotLights.value=L.state.spot,lt.spotLightShadows.value=L.state.spotShadow,lt.rectAreaLights.value=L.state.rectArea,lt.ltc_1.value=L.state.rectAreaLTC1,lt.ltc_2.value=L.state.rectAreaLTC2,lt.pointLights.value=L.state.point,lt.pointLightShadows.value=L.state.pointShadow,lt.hemisphereLights.value=L.state.hemi,lt.directionalShadowMap.value=L.state.directionalShadowMap,lt.directionalShadowMatrix.value=L.state.directionalShadowMatrix,lt.spotShadowMap.value=L.state.spotShadowMap,lt.spotLightMatrix.value=L.state.spotLightMatrix,lt.spotLightMap.value=L.state.spotLightMap,lt.pointShadowMap.value=L.state.pointShadowMap,lt.pointShadowMatrix.value=L.state.pointShadowMatrix),k.currentProgram=Ye,k.uniformsList=null,Ye}function Xe(M){if(M.uniformsList===null){const P=M.currentProgram.getUniforms();M.uniformsList=ta.seqWithValue(P.seq,M.uniforms)}return M.uniformsList}function tt(M,P){const W=We.get(M);W.outputColorSpace=P.outputColorSpace,W.batching=P.batching,W.batchingColor=P.batchingColor,W.instancing=P.instancing,W.instancingColor=P.instancingColor,W.instancingMorph=P.instancingMorph,W.skinning=P.skinning,W.morphTargets=P.morphTargets,W.morphNormals=P.morphNormals,W.morphColors=P.morphColors,W.morphTargetsCount=P.morphTargetsCount,W.numClippingPlanes=P.numClippingPlanes,W.numIntersection=P.numClipIntersection,W.vertexAlphas=P.vertexAlphas,W.vertexTangents=P.vertexTangents,W.toneMapping=P.toneMapping}function bt(M,P,W,k,L){P.isScene!==!0&&(P=De),Qe.resetTextureUnits();const Y=P.fog,de=k.isMeshStandardMaterial?P.environment:null,ie=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:us,ge=(k.isMeshStandardMaterial?Dt:At).get(k.envMap||de),it=k.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ye=!!W.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),lt=!!W.morphAttributes.position,ot=!!W.morphAttributes.normal,ut=!!W.morphAttributes.color;let Mt=Zi;k.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Mt=y.toneMapping);const st=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Pt=st!==void 0?st.length:0,ht=We.get(k),It=m.state.lights;if(ze===!0&&(ce===!0||M!==w)){const jt=M===w&&k.id===T;Se.setState(k,M,jt)}let xt=!1;k.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==It.state.version||ht.outputColorSpace!==ie||L.isBatchedMesh&&ht.batching===!1||!L.isBatchedMesh&&ht.batching===!0||L.isBatchedMesh&&ht.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&ht.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&ht.instancing===!1||!L.isInstancedMesh&&ht.instancing===!0||L.isSkinnedMesh&&ht.skinning===!1||!L.isSkinnedMesh&&ht.skinning===!0||L.isInstancedMesh&&ht.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&ht.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&ht.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&ht.instancingMorph===!1&&L.morphTexture!==null||ht.envMap!==ge||k.fog===!0&&ht.fog!==Y||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==Se.numPlanes||ht.numIntersection!==Se.numIntersection)||ht.vertexAlphas!==it||ht.vertexTangents!==Ye||ht.morphTargets!==lt||ht.morphNormals!==ot||ht.morphColors!==ut||ht.toneMapping!==Mt||ht.morphTargetsCount!==Pt)&&(xt=!0):(xt=!0,ht.__version=k.version);let Te=ht.currentProgram;xt===!0&&(Te=dt(k,P,L));let pt=!1,rt=!1,yt=!1;const _t=Te.getUniforms(),Bt=ht.uniforms;if(Ie.useProgram(Te.program)&&(pt=!0,rt=!0,yt=!0),k.id!==T&&(T=k.id,rt=!0),pt||w!==M){Ie.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),_t.setValue(J,"projectionMatrix",M.projectionMatrix),_t.setValue(J,"viewMatrix",M.matrixWorldInverse);const Qt=_t.map.cameraPosition;Qt!==void 0&&Qt.setValue(J,Ne.setFromMatrixPosition(M.matrixWorld)),Ae.logarithmicDepthBuffer&&_t.setValue(J,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&_t.setValue(J,"isOrthographic",M.isOrthographicCamera===!0),w!==M&&(w=M,rt=!0,yt=!0)}if(L.isSkinnedMesh){_t.setOptional(J,L,"bindMatrix"),_t.setOptional(J,L,"bindMatrixInverse");const jt=L.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),_t.setValue(J,"boneTexture",jt.boneTexture,Qe))}L.isBatchedMesh&&(_t.setOptional(J,L,"batchingTexture"),_t.setValue(J,"batchingTexture",L._matricesTexture,Qe),_t.setOptional(J,L,"batchingIdTexture"),_t.setValue(J,"batchingIdTexture",L._indirectTexture,Qe),_t.setOptional(J,L,"batchingColorTexture"),L._colorsTexture!==null&&_t.setValue(J,"batchingColorTexture",L._colorsTexture,Qe));const Wt=W.morphAttributes;if((Wt.position!==void 0||Wt.normal!==void 0||Wt.color!==void 0)&&R.update(L,W,Te),(rt||ht.receiveShadow!==L.receiveShadow)&&(ht.receiveShadow=L.receiveShadow,_t.setValue(J,"receiveShadow",L.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Bt.envMap.value=ge,Bt.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&P.environment!==null&&(Bt.envMapIntensity.value=P.environmentIntensity),rt&&(_t.setValue(J,"toneMappingExposure",y.toneMappingExposure),ht.needsLights&&wt(Bt,yt),Y&&k.fog===!0&&pe.refreshFogUniforms(Bt,Y),pe.refreshMaterialUniforms(Bt,k,fe,Ve,m.state.transmissionRenderTarget[M.id]),ta.upload(J,Xe(ht),Bt,Qe)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(ta.upload(J,Xe(ht),Bt,Qe),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&_t.setValue(J,"center",L.center),_t.setValue(J,"modelViewMatrix",L.modelViewMatrix),_t.setValue(J,"normalMatrix",L.normalMatrix),_t.setValue(J,"modelMatrix",L.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const jt=k.uniformsGroups;for(let Qt=0,dn=jt.length;Qt<dn;Qt++){const qt=jt[Qt];g.update(qt,Te),g.bind(qt,Te)}}return Te}function wt(M,P){M.ambientLightColor.needsUpdate=P,M.lightProbe.needsUpdate=P,M.directionalLights.needsUpdate=P,M.directionalLightShadows.needsUpdate=P,M.pointLights.needsUpdate=P,M.pointLightShadows.needsUpdate=P,M.spotLights.needsUpdate=P,M.spotLightShadows.needsUpdate=P,M.rectAreaLights.needsUpdate=P,M.hemisphereLights.needsUpdate=P}function $e(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(M,P,W){const k=We.get(M);k.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),We.get(M.texture).__webglTexture=P,We.get(M.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:W,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,P){const W=We.get(M);W.__webglFramebuffer=P,W.__useDefaultFramebuffer=P===void 0};const be=J.createFramebuffer();this.setRenderTarget=function(M,P=0,W=0){U=M,z=P,X=W;let k=!0,L=null,Y=!1,de=!1;if(M){const ge=We.get(M);if(ge.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(J.FRAMEBUFFER,null),k=!1;else if(ge.__webglFramebuffer===void 0)Qe.setupRenderTarget(M);else if(ge.__hasExternalTextures)Qe.rebindTextures(M,We.get(M.texture).__webglTexture,We.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const lt=M.depthTexture;if(ge.__boundDepthTexture!==lt){if(lt!==null&&We.has(lt)&&(M.width!==lt.image.width||M.height!==lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(M)}}const it=M.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(de=!0);const Ye=We.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ye[P])?L=Ye[P][W]:L=Ye[P],Y=!0):M.samples>0&&Qe.useMultisampledRTT(M)===!1?L=We.get(M).__webglMultisampledFramebuffer:Array.isArray(Ye)?L=Ye[W]:L=Ye,j.copy(M.viewport),te.copy(M.scissor),re=M.scissorTest}else j.copy(Ke).multiplyScalar(fe).floor(),te.copy(Ue).multiplyScalar(fe).floor(),re=qe;if(W!==0&&(L=be),Ie.bindFramebuffer(J.FRAMEBUFFER,L)&&k&&Ie.drawBuffers(M,L),Ie.viewport(j),Ie.scissor(te),Ie.setScissorTest(re),Y){const ge=We.get(M.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+P,ge.__webglTexture,W)}else if(de){const ge=P;for(let it=0;it<M.textures.length;it++){const Ye=We.get(M.textures[it]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+it,Ye.__webglTexture,W,ge)}}else if(M!==null&&W!==0){const ge=We.get(M.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,ge.__webglTexture,W)}T=-1},this.readRenderTargetPixels=function(M,P,W,k,L,Y,de,ie=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=We.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&de!==void 0&&(ge=ge[de]),ge){Ie.bindFramebuffer(J.FRAMEBUFFER,ge);try{const it=M.textures[ie],Ye=it.format,lt=it.type;if(!Ae.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ae.textureTypeReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=M.width-k&&W>=0&&W<=M.height-L&&(M.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+ie),J.readPixels(P,W,k,L,ee.convert(Ye),ee.convert(lt),Y))}finally{const it=U!==null?We.get(U).__webglFramebuffer:null;Ie.bindFramebuffer(J.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(M,P,W,k,L,Y,de,ie=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=We.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&de!==void 0&&(ge=ge[de]),ge)if(P>=0&&P<=M.width-k&&W>=0&&W<=M.height-L){Ie.bindFramebuffer(J.FRAMEBUFFER,ge);const it=M.textures[ie],Ye=it.format,lt=it.type;if(!Ae.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ae.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,ot),J.bufferData(J.PIXEL_PACK_BUFFER,Y.byteLength,J.STREAM_READ),M.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+ie),J.readPixels(P,W,k,L,ee.convert(Ye),ee.convert(lt),0);const ut=U!==null?We.get(U).__webglFramebuffer:null;Ie.bindFramebuffer(J.FRAMEBUFFER,ut);const Mt=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await Ad(J,Mt,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,ot),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Y),J.deleteBuffer(ot),J.deleteSync(Mt),Y}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,P=null,W=0){const k=Math.pow(2,-W),L=Math.floor(M.image.width*k),Y=Math.floor(M.image.height*k),de=P!==null?P.x:0,ie=P!==null?P.y:0;Qe.setTexture2D(M,0),J.copyTexSubImage2D(J.TEXTURE_2D,W,0,0,de,ie,L,Y),Ie.unbindTexture()};const me=J.createFramebuffer(),Re=J.createFramebuffer();this.copyTextureToTexture=function(M,P,W=null,k=null,L=0,Y=null){Y===null&&(L!==0?(Yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Y=L,L=0):Y=0);let de,ie,ge,it,Ye,lt,ot,ut,Mt;const st=M.isCompressedTexture?M.mipmaps[Y]:M.image;if(W!==null)de=W.max.x-W.min.x,ie=W.max.y-W.min.y,ge=W.isBox3?W.max.z-W.min.z:1,it=W.min.x,Ye=W.min.y,lt=W.isBox3?W.min.z:0;else{const Wt=Math.pow(2,-L);de=Math.floor(st.width*Wt),ie=Math.floor(st.height*Wt),M.isDataArrayTexture?ge=st.depth:M.isData3DTexture?ge=Math.floor(st.depth*Wt):ge=1,it=0,Ye=0,lt=0}k!==null?(ot=k.x,ut=k.y,Mt=k.z):(ot=0,ut=0,Mt=0);const Pt=ee.convert(P.format),ht=ee.convert(P.type);let It;P.isData3DTexture?(Qe.setTexture3D(P,0),It=J.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Qe.setTexture2DArray(P,0),It=J.TEXTURE_2D_ARRAY):(Qe.setTexture2D(P,0),It=J.TEXTURE_2D),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,P.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,P.unpackAlignment);const xt=J.getParameter(J.UNPACK_ROW_LENGTH),Te=J.getParameter(J.UNPACK_IMAGE_HEIGHT),pt=J.getParameter(J.UNPACK_SKIP_PIXELS),rt=J.getParameter(J.UNPACK_SKIP_ROWS),yt=J.getParameter(J.UNPACK_SKIP_IMAGES);J.pixelStorei(J.UNPACK_ROW_LENGTH,st.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,st.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,it),J.pixelStorei(J.UNPACK_SKIP_ROWS,Ye),J.pixelStorei(J.UNPACK_SKIP_IMAGES,lt);const _t=M.isDataArrayTexture||M.isData3DTexture,Bt=P.isDataArrayTexture||P.isData3DTexture;if(M.isDepthTexture){const Wt=We.get(M),jt=We.get(P),Qt=We.get(Wt.__renderTarget),dn=We.get(jt.__renderTarget);Ie.bindFramebuffer(J.READ_FRAMEBUFFER,Qt.__webglFramebuffer),Ie.bindFramebuffer(J.DRAW_FRAMEBUFFER,dn.__webglFramebuffer);for(let qt=0;qt<ge;qt++)_t&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,We.get(M).__webglTexture,L,lt+qt),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,We.get(P).__webglTexture,Y,Mt+qt)),J.blitFramebuffer(it,Ye,de,ie,ot,ut,de,ie,J.DEPTH_BUFFER_BIT,J.NEAREST);Ie.bindFramebuffer(J.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(L!==0||M.isRenderTargetTexture||We.has(M)){const Wt=We.get(M),jt=We.get(P);Ie.bindFramebuffer(J.READ_FRAMEBUFFER,me),Ie.bindFramebuffer(J.DRAW_FRAMEBUFFER,Re);for(let Qt=0;Qt<ge;Qt++)_t?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Wt.__webglTexture,L,lt+Qt):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Wt.__webglTexture,L),Bt?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,jt.__webglTexture,Y,Mt+Qt):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,jt.__webglTexture,Y),L!==0?J.blitFramebuffer(it,Ye,de,ie,ot,ut,de,ie,J.COLOR_BUFFER_BIT,J.NEAREST):Bt?J.copyTexSubImage3D(It,Y,ot,ut,Mt+Qt,it,Ye,de,ie):J.copyTexSubImage2D(It,Y,ot,ut,it,Ye,de,ie);Ie.bindFramebuffer(J.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Bt?M.isDataTexture||M.isData3DTexture?J.texSubImage3D(It,Y,ot,ut,Mt,de,ie,ge,Pt,ht,st.data):P.isCompressedArrayTexture?J.compressedTexSubImage3D(It,Y,ot,ut,Mt,de,ie,ge,Pt,st.data):J.texSubImage3D(It,Y,ot,ut,Mt,de,ie,ge,Pt,ht,st):M.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Y,ot,ut,de,ie,Pt,ht,st.data):M.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Y,ot,ut,st.width,st.height,Pt,st.data):J.texSubImage2D(J.TEXTURE_2D,Y,ot,ut,de,ie,Pt,ht,st);J.pixelStorei(J.UNPACK_ROW_LENGTH,xt),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Te),J.pixelStorei(J.UNPACK_SKIP_PIXELS,pt),J.pixelStorei(J.UNPACK_SKIP_ROWS,rt),J.pixelStorei(J.UNPACK_SKIP_IMAGES,yt),Y===0&&P.generateMipmaps&&J.generateMipmap(It),Ie.unbindTexture()},this.initRenderTarget=function(M){We.get(M).__webglFramebuffer===void 0&&Qe.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Qe.setTextureCube(M,0):M.isData3DTexture?Qe.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Qe.setTexture2DArray(M,0):Qe.setTexture2D(M,0),Ie.unbindTexture()},this.resetState=function(){z=0,X=0,U=null,Ie.reset(),K.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=sn._getDrawingBufferColorSpace(e),t.unpackColorSpace=sn._getUnpackColorSpace()}}const x2=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:ic,AddEquation:hi,AddOperation:tf,AdditiveBlending:ia,AgXToneMapping:Nl,AlphaFormat:Hl,AlwaysCompare:df,AlwaysDepth:la,AlwaysStencilFunc:xl,ArcCurve:Pf,ArrayCamera:Wf,BackSide:Un,BasicDepthPacking:sf,Box3:wi,BoxGeometry:mi,BoxHelper:Lp,BufferAttribute:Fn,BufferGeometry:Kt,ByteType:Bl,Camera:$l,CanvasTexture:In,CapsuleGeometry:nu,CatmullRomCurve3:xc,CineonToneMapping:zl,CircleGeometry:cr,ClampToEdgeWrapping:cs,Clock:Xf,Color:zt,ColorManagement:sn,ConeGeometry:as,ConstantAlphaFactor:Kh,ConstantColorFactor:Jh,Controls:zp,CubeCamera:yf,CubeReflectionMapping:Cs,CubeRefractionMapping:Ps,CubeTexture:Kl,CubeUVReflectionMapping:eo,CubicBezierCurve:su,CubicBezierCurve3:Df,CullFaceBack:pl,CullFaceFront:Bh,CullFaceNone:Oh,Curve:Ri,CurvePath:Lf,CustomBlending:Dl,CustomToneMapping:Ul,CylinderGeometry:un,Data3DTexture:_f,DataArrayTexture:Yl,DataTexture:Mr,DepthFormat:fr,DepthStencilFormat:Is,DepthTexture:mc,DirectionalLight:Cp,DoubleSide:rn,DstAlphaFactor:oa,DstColorFactor:aa,DynamicDrawUsage:pf,EdgesGeometry:$d,EllipseCurve:gc,EqualCompare:lf,EqualDepth:ha,EquirectangularReflectionMapping:Wr,EquirectangularRefractionMapping:ma,Euler:pi,EventDispatcher:hs,ExternalTexture:tu,ExtrudeGeometry:Yi,Float32BufferAttribute:kt,FloatType:fi,Fog:Ql,FogExp2:dc,FrontSide:Ni,Frustum:pc,GLSL3:vl,GreaterCompare:uf,GreaterDepth:da,GreaterEqualCompare:ff,GreaterEqualDepth:fa,GridHelper:Ip,Group:Ft,HalfFloatType:ci,HemisphereLight:wp,IcosahedronGeometry:lr,ImageUtils:xf,InstancedBufferAttribute:_l,InstancedMesh:Sn,IntType:sc,InterleavedBuffer:Tf,InterleavedBufferAttribute:Zr,KeepStencilOp:ys,Layers:fc,LessCompare:cf,LessDepth:ua,LessEqualCompare:ql,LessEqualDepth:Rs,Light:vc,Line:Rf,LineBasicMaterial:Ls,LineCurve:ru,LineCurve3:If,LineSegments:mr,LinearFilter:ai,LinearMipmapLinearFilter:ji,LinearMipmapNearestFilter:Qo,LinearSRGBColorSpace:us,LinearToneMapping:Il,LinearTransfer:Xr,MOUSE:ld,Material:Ai,MathUtils:dr,Matrix3:Yt,Matrix4:nn,MaxEquation:Hh,Mesh:je,MeshBasicMaterial:zn,MeshDepthMaterial:Vf,MeshDistanceMaterial:Gf,MeshLambertMaterial:kf,MeshNormalMaterial:Bf,MeshPhysicalMaterial:jn,MeshStandardMaterial:ln,MinEquation:Gh,MirroredRepeatWrapping:ga,MixOperation:ef,MultiplyBlending:gl,MultiplyOperation:nc,NearestFilter:Gn,NearestMipmapLinearFilter:zr,NearestMipmapNearestFilter:nf,NeutralToneMapping:Fl,NeverCompare:af,NeverDepth:ca,NoBlending:Ln,NoColorSpace:qi,NoToneMapping:Zi,NormalBlending:ws,NotEqualCompare:hf,NotEqualDepth:pa,Object3D:on,ObjectSpaceNormalMap:of,OctahedronGeometry:lu,OneFactor:Wh,OneMinusConstantAlphaFactor:Qh,OneMinusConstantColorFactor:$h,OneMinusDstAlphaFactor:jh,OneMinusDstColorFactor:Yh,OneMinusSrcAlphaFactor:ra,OneMinusSrcColorFactor:qh,OrthographicCamera:_c,PCFShadowMap:Cl,PCFSoftShadowMap:Pl,PMREMGenerator:$a,Path:Ja,PerspectiveCamera:oi,Plane:os,PlaneGeometry:yn,PointLight:oo,Points:Cf,PointsMaterial:eu,PolyhedronGeometry:io,QuadraticBezierCurve:ou,QuadraticBezierCurve3:au,Quaternion:_r,RED_GREEN_RGTC2_Format:Ha,RED_RGTC1_Format:Va,REVISION:"180",RGBADepthPacking:rf,RGBAFormat:$n,RGBAIntegerFormat:uc,RGBA_ASTC_10x10_Format:Ua,RGBA_ASTC_10x5_Format:Ia,RGBA_ASTC_10x6_Format:La,RGBA_ASTC_10x8_Format:za,RGBA_ASTC_12x10_Format:Na,RGBA_ASTC_12x12_Format:Fa,RGBA_ASTC_4x4_Format:ba,RGBA_ASTC_5x4_Format:Ta,RGBA_ASTC_5x5_Format:wa,RGBA_ASTC_6x5_Format:Aa,RGBA_ASTC_6x6_Format:Ra,RGBA_ASTC_8x5_Format:Ca,RGBA_ASTC_8x6_Format:Pa,RGBA_ASTC_8x8_Format:Da,RGBA_BPTC_Format:Oa,RGBA_ETC2_EAC_Format:Ea,RGBA_PVRTC_2BPPV1_Format:Ma,RGBA_PVRTC_4BPPV1_Format:_a,RGBA_S3TC_DXT1_Format:Or,RGBA_S3TC_DXT3_Format:Br,RGBA_S3TC_DXT5_Format:kr,RGBFormat:Wl,RGB_BPTC_SIGNED_Format:Ba,RGB_BPTC_UNSIGNED_Format:ka,RGB_ETC1_Format:Sa,RGB_ETC2_Format:ya,RGB_PVRTC_2BPPV1_Format:va,RGB_PVRTC_4BPPV1_Format:xa,RGB_S3TC_DXT1_Format:Fr,RGFormat:Xl,RGIntegerFormat:lc,RawShaderMaterial:Of,Ray:no,Raycaster:Pp,RedFormat:ac,RedIntegerFormat:cc,ReinhardToneMapping:Ll,RenderTarget:vf,RepeatWrapping:Vn,ReverseSubtractEquation:Vh,RingGeometry:xr,SIGNED_RED_GREEN_RGTC2_Format:Wa,SIGNED_RED_RGTC1_Format:Ga,SRGBColorSpace:an,SRGBTransfer:cn,Scene:bf,ShaderChunk:Zt,ShaderLib:Mi,ShaderMaterial:_n,Shape:Ei,ShapeGeometry:so,ShapeUtils:zi,ShortType:kl,Source:hc,Sphere:fs,SphereGeometry:ri,Spherical:Dp,SplineCurve:cu,Sprite:qd,SpriteMaterial:wf,SrcAlphaFactor:sa,SrcAlphaSaturateFactor:Zh,SrcColorFactor:Xh,StaticDrawUsage:Xa,SubtractEquation:kh,SubtractiveBlending:ml,TOUCH:ud,TangentSpaceNormalMap:to,Texture:Nn,TorusGeometry:Qr,Triangle:Jn,TubeGeometry:ro,UVMapping:Ol,Uint16BufferAttribute:Zl,Uint32BufferAttribute:Jl,UniformsLib:Tt,UniformsUtils:yi,UnsignedByteType:di,UnsignedInt101111Type:Gl,UnsignedInt248Type:Ds,UnsignedInt5999Type:Vl,UnsignedIntType:ls,UnsignedShort4444Type:rc,UnsignedShort5551Type:oc,UnsignedShortType:hr,VSMShadowMap:Ii,Vector2:Ze,Vector3:$,Vector4:fn,WebGLCoordinateSystem:bi,WebGLCubeRenderTarget:Ef,WebGLRenderTarget:Yn,WebGLRenderer:g2,WebGLUtils:$f,WebGPUCoordinateSystem:qr,WebXRController:ea,ZeroFactor:ir,createCanvasElement:gf},Symbol.toStringTag,{value:"Module"})),Tl=56,wl=38,v2=3.8,_2=(i=Tl,e=wl)=>({x:i/Tl,z:e/wl});function M2(){const i=[],e=[],t=[],n=[],s=new Set,r=(u,c,l,f,d,p,_,v,m)=>Object.freeze({id:u,label:c,x0:l,x1:f,z0:d,z1:p,pcs:_,side:v,kind:m});for(let u=0;u<5;u++){let c=-13.7+5.8*u,l=-13.7+5.8*(u+1);i.push(r("N"+(u+1),"Aula "+(u+1),c,l,-14.5,-6.5,4,"upper","classroom"),r("S"+(u+1),"Aula "+(u+6),c,l,6.5,14.5,4,"lower","classroom"))}e.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function o(u,c,l,f,d){const p=[u,c,l,f,d].map(_=>typeof _=="number"?_.toFixed(6):_).join(":");s.has(p)||(s.add(p),t.push(Object.freeze({axis:u,x0:c,z0:l,x1:f,z1:d})))}for(const u of[...i,...e]){const{x0:c,x1:l,z0:f,z1:d,side:p}=u,_=(c+l)/2,v=p==="upper"?d:f,m=p==="upper"?f:d;o("z",c,m,l,m),o("x",c,f,c,d),o("x",l,f,l,d),o("z",c,v,_-.72,v),o("z",_+.72,v,l,v),n.push(Object.freeze({id:(u.kind==="bathroom"?"bano-":"aula-")+u.id,label:u.label,x:_,z:v,side:"z",roomSide:p,kind:u.kind}))}const a=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],h=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(e),walls:Object.freeze(t),doors:Object.freeze(n),stairs:Object.freeze(a.map(Object.freeze)),elevators:Object.freeze(h.map(Object.freeze))}}const yr=M2(),Kf=yr.rooms,S2=yr.bathrooms,y2=yr.walls,E2=yr.doors,b2=yr.stairs,hu=yr.elevators;hu[0];function T2(){const i=[],e=[],t=[],n=[],s=new Set;function r(d,p,_,v,m){const S=[d,p,_,v,m].join(":");s.has(S)||(s.add(S),n.push({axis:d,x0:p,z0:_,x1:v,z1:m}))}const o=Object.freeze({w:1.9,A:{x0:-10.2,x1:-8.3,zStart:-2.45},B:{z0:-6.4,z1:-4.5,xEnd:-13.3},C:{x0:-13.3,x1:-11.4},D:{z0:-10.2,z1:-8.3,xEnd:-19.8},back:-15.3,divider:-15.4,left:-21.2,right:-8}),a=o.D.z0,h=[{id:"S110",label:"Laboratorio 110",sign:"LAB. 110",x0:o.divider,x1:o.right,doorX:(o.C.x0+o.C.x1)/2,aforo:25},{id:"S210",label:"Salón 210",sign:"SALÓN 210",x0:o.left,x1:o.divider,doorX:-18,aforo:20}];for(const d of h)i.push({id:d.id,label:d.label,x0:d.x0,x1:d.x1,z0:o.back,z1:a,pcs:4,side:"upper",kind:"classroom",aforo:d.aforo}),r("z",d.x0,o.back,d.x1,o.back),r("x",d.x0,o.back,d.x0,a),r("x",d.x1,o.back,d.x1,a),r("z",d.x0,a,d.doorX-.72,a),r("z",d.doorX+.72,a,d.x1,a),t.push({id:"p1-"+d.id,label:d.label,sign:d.sign,aforo:d.aforo,x:d.doorX,z:a,side:"z",roomSide:"upper",kind:"classroom"});e.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),e.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const u=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],c=hu.map(d=>({...d}));return{rooms:i,bathrooms:e,doors:t,walls:n,stairs:u,elevators:c,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4},zigzag:o}}const Xi=T2(),w2=(i=1)=>i===0?Xi.rooms:Kf;function Ix(i=1,e=1,t=1){const n=[];for(const s of w2(t).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,o=(s.z0+s.z1)/2;for(const a of[-1.35,1.05])for(const h of t===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+h)*i,z:(o+a)*e,room:s.id})}return n}const vt=Xi.atrium,ii=10.2;function Ti(i,e,t,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const o=new In(r);return o.colorSpace=an,o.anisotropy=8,s&&(o.wrapS=o.wrapT=Vn,o.repeat.set(...s)),n?new zn({map:o,toneMapped:!1,side:rn}):new ln({map:o,roughness:.8,side:rn})}function fu(i,e,t,n,s,r){let o=7;const a=()=>(o=o*16807%2147483647)/2147483647;for(let h=0;h<n;h++)i.fillStyle=s[h%s.length],i.fillRect(a()*e,a()*t,r*(.5+a()),r*(.5+a()))}function Hi(i,e){return Ti(256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),fu(t,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:e})}function ol(i,e,t){return Ti(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),fu(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let o=0;o<70;o++)n.fillStyle="#8b857b1a",n.fillRect(o*67%s,o*37%r,2,22+o%5*7);n.strokeStyle=e,n.lineWidth=2;for(let o=0;o<=2;o++)n.beginPath(),n.moveTo(o*128,0),n.lineTo(o*128,r),n.moveTo(0,o*128),n.lineTo(s,o*128),n.stroke()},{lit:!1,repeat:t})}function Qf(i,e,t,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r,a=e+n*Math.cos(o),h=t+n*Math.sin(o);r?i.lineTo(a,h):i.moveTo(a,h)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(e+n*.45,t-n*.34),i.lineTo(e-n*.3,t-n*.34),i.lineTo(e-n*.42,t-n*.05),i.lineTo(e+n*.42,t+n*.05),i.lineTo(e+n*.3,t+n*.34),i.lineTo(e-n*.45,t+n*.34),i.stroke()}function Ts(i,e,t,n,s,r){e.forEach((o,a)=>i.fillText(o,t,n+a*s,r))}function Rh(i,e,t){const s=Math.round(512*t/e);return Ti(512,s,r=>{const o=i==="idiomas",a=s*.58;r.fillStyle=o?"#5aa9d6":"#17306f",r.fillRect(0,0,512,a),r.fillStyle="#f4f5f6",r.fillRect(0,a,512,s-a),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const h=s*.19;if(o){r.strokeRect(150,h-135,105,75),r.strokeRect(255,h-155,105,75);for(const u of[170,342])r.beginPath(),r.arc(u,h,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(u-55,h+135),r.lineTo(u-45,h+70),r.lineTo(u+45,h+70),r.lineTo(u+55,h+135),r.stroke()}else r.strokeRect(165,h-70,182,128),r.beginPath(),r.moveTo(165,h+20),r.lineTo(347,h+20),r.moveTo(256,h+58),r.lineTo(256,h+105),r.moveTo(205,h+108),r.lineTo(307,h+108),r.stroke();r.textAlign="center",r.textBaseline="middle",o?(r.font="900 76px Arial",r.fillStyle="#fff",Ts(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",Ts(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",Ts(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",Ts(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${o?60:52}px Arial`,Ts(r,o?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,o?s*.675:s*.637,s*(o?.03:.027),420),Qf(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(o?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(o?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function vn(i,e,t,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:o=800}={}){const h=Math.max(64,Math.round(768*e/i));return Ti(768,h,u=>{u.fillStyle=n,u.fillRect(0,0,768,h),u.fillStyle=s,u.textAlign="center",u.textBaseline="middle";const c=h/t.length;u.font=`${o} ${Math.round(c*r)}px Arial`,t.forEach((l,f)=>u.fillText(l,768/2,c*(f+.53),744))})}function ss(){return Ti(512,320,(i,e,t)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,e,t),i.fillStyle="#1b4a8c",i.fillRect(0,0,e,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let o=0;o<6;o++)i.fillRect(s+7,r+52+o*9,50+o*13%18,3)}})}function al(i,e,t){return Ti(256,Math.round(256*e/i),(n,s,r)=>{n.fillStyle=t?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),Qf(n,52,r*.55,30,t?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=t?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function Ch(i,e){return Ti(256,Math.round(256*e/i),(t,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,o)=>{t.fillStyle=r,t.fillRect(0,o*s/6,n,s/6+1)}),t.fillStyle="#fff",t.fillRect(55,12,146,40),t.fillStyle="#10295c",t.textAlign="center",t.textBaseline="middle",t.font="800 24px Arial",t.fillText("SENATI",n/2,33),t.fillStyle="#fff",t.font="900 43px Arial",Ts(t,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),t.fillStyle="#ffd23f",t.font="900 31px Arial",Ts(t,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),t.fillStyle="#fff",t.fillRect(n/2-34,s*.79,68,68),t.fillStyle="#111";for(let r=0;r<30;r++)t.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function A2({parent:i,levelHeight:e,levels:t,X:n,Z:s,floorWallBoxes:r,put:o,mat:a}){const h=new Ft;h.name="Hall central SENATI · primer piso según fotos",i.add(h);const u=e*t;r[0];const c=(g,x,C,D,N,I,H)=>o(h,n(x-g),D-C,s(I-N),n((g+x)/2),(C+D)/2,s((N+I)/2),H,!1),l=(g,x,C,D,N)=>r[g].push({x0:n(x),x1:n(C),z0:s(D),z1:s(N)}),f=(g,x,C,D,N,I,H)=>{c(g,x,C,D,N,I,H),l(0,g,x,N,I)},d={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function p(g,x,C,D,N,I,H,Q){const q=g[1]==="x"?s(1):n(1),ve=new je(new yn(N*q,I),H);return ve.position.set(n(x),C,s(D)),ve.rotation.y=d[g],Q&&(ve.name=Q),h.add(ve),ve}const _=new zn({color:16645360,toneMapped:!1}),v=a("#e9eae6",.88),m=a("#ece9df",.9),S=a("#1750a4",.62),E=a("#132e63",.7),y=a("#a5262a",.55,.2),F=a("#8f989e",.42,.5),z=a("#202429",.55,.25),X=a("#dfe3e4",.4,.3),U=a("#8c3a28",.65),T=a("#4a4f55",.8),w=new ln({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),j=new ln({color:13622493,roughness:.7,emissive:3161150}),te=new ln({color:15986650,roughness:.9,emissive:6972752}),re=Hi("#7d6c5c",[3,7]),ue=Hi("#8b7a69",[8,1]),ae=Hi("#7f8b8d",[1,8]),xe=Hi("#aa9a83",[5,2]),Ve=Hi("#8e8a82",[1,2]),fe=ol("#bcb9b1","#8f8c84",[28,18]);function Pe(g,x,C,D,N,I){const H=new je(new yn(n(x-g),s(D-C)),N);H.rotation.x=-Math.PI/2,H.position.set(n((g+x)/2),I,s((C+D)/2)),h.add(H)}Pe(-21.43,23.8,-15,13.5,fe,.081),Pe(-7.4,vt.x1,5.35,ii,ol("#ae9a80","#877560",[18,5]),.084);const Fe=e-.09,Ke=(g,x,C,D,N=m)=>f(g,x,0,Fe,C,D,N),Ue=Xi.zigzag;Ke(-21.43,Ue.A.x0,-2.57,-2.45,xe),Ke(Ue.A.x1,-7.65,-2.57,-2.45,xe),Ke(-21.43,-16.06,.95,1.07,S),Ke(-12.74,-7.65,.95,1.07,m),c(-12.74,-7.65,0,1.05,.935,.95,S);const qe=.12,ct=(g,x,C,D,N=m)=>Ke(g,x,C,D,N);ct(Ue.A.x0-qe,Ue.A.x0,Ue.B.z1,-2.45),ct(Ue.A.x1,Ue.A.x1+qe,Ue.B.z0-qe,-2.45),ct(Ue.C.x0-qe,Ue.A.x0,Ue.B.z1,Ue.B.z1+qe),ct(Ue.C.x1,Ue.A.x1,Ue.B.z0-qe,Ue.B.z0),ct(Ue.C.x0-qe,Ue.C.x0,Ue.D.z1,Ue.B.z1),ct(Ue.C.x1,Ue.C.x1+qe,Ue.D.z0,Ue.B.z0),ct(Ue.D.xEnd-qe,Ue.C.x0,Ue.D.z1,Ue.D.z1+qe),ct(Ue.D.xEnd-qe,Ue.D.xEnd,Ue.D.z0,Ue.D.z1+qe);for(const g of Xi.doors){const x=g.id==="p1-S110";p("+z",g.x,2.76,g.z+.075,1.15,.42,vn(1.15,.42,[g.sign||g.label.toUpperCase()]),"Rótulo "+g.label),p("+z",g.x-.95,1.9,g.z+.07,.34,.3,vn(.34,.3,["AFORO",String(g.aforo)],{bg:"#142a78",size:.32}),"Aforo "+g.label),x&&p("+z",g.x-.95,1.55,g.z+.07,.34,.18,vn(.34,.18,["ETI Lab. 110"],{bg:"#4a6fa8",size:.4}),"Placa ETI Laboratorio 110")}{const g=Xi.doors[0].x,x=Xi.doors[0].z;c(g-.76,g+.76,2.38,2.5,x-.07,x+.07,X);for(const C of[g-.76,g,g+.76])c(C-.035,C+.035,0,2.5,x-.07,x+.07,X)}{const x=Ue.D.z1;c(-16.2-.5,-16.2+.5,0,2.2,x-.035,x,a("#8d9195",.55,.2)),p("-z",-16.2+.2,1.55,x-.04,.3,.42,vn(.3,.42,["PROHIBIDO","EL INGRESO"],{bg:"#fff",fg:"#b01820",size:.3}),"Cartel prohibido"),p("-z",-16.2-.2,1.2,x-.04,.34,.28,vn(.34,.28,["AFORO","4"],{bg:"#142a78",size:.32}),"Aforo cuarto técnico")}{const g=Ue.D.xEnd,x=(Ue.D.z0+Ue.D.z1)/2;c(g+.005,g+.05,0,2.15,x-.45,x+.45,X),c(g+.045,g+.06,.1,2.08,x-.38,x+.38,j)}p("-x",Ue.A.x1-.01,1.9,-3.6,.5,.7,vn(.5,.7,["+","CAMILLA"],{bg:"#17824a",size:.3}),"Señal de camilla"),p("+z",-15,2.76,Ue.D.z0+.075,.95,.28,vn(.95,.28,["► SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA"),p("+z",Ue.A.x1-.9,1.72,Ue.B.z0+.01,1.1,.8,ss(),"Panel de avisos (zigzag)"),c(Ue.A.x0+.1,Ue.A.x0+.19,3,3.09,Ue.B.z1,-2.45,y),c(Ue.C.x0,Ue.A.x0,3,3.09,Ue.B.z1-.19,Ue.B.z1-.1,y),c(Ue.C.x0+.1,Ue.C.x0+.19,3,3.09,Ue.D.z1,Ue.B.z1,y),c(Ue.D.xEnd,Ue.C.x0,3,3.09,Ue.D.z1-.19,Ue.D.z1-.1,y);for(const[g,x]of[[.95,4.4],[5.6,9.8],[11,13.5]])Ke(-16.06,-15.94,g,x);for(const[g,x]of[[1.07,6.4],[7.8,13.5]])Ke(-12.86,-12.74,g,x);Ke(-16.06,-12.74,13.5,13.62),p("-z",-14.4,1.75,13.485,1.5,1,ss());for(const g of[4.4,9.8,6.4]){const x=g===6.4?-12.8:-16,C=g===6.4?1.4:1.2;c(x-.09,x+.09,2.5,Fe,g,g+C,m);for(const D of[g,g+C])c(x-.1,x+.1,0,2.5,D-.045,D+.045,S)}p("-x",-12.875,2.85,7.1,1.35,.5,vn(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),c(-12.97,-12.89,.02,2.42,7.84,9.1,a("#b9c4c9",.5,.3)),Ke(-12.86,-7.65,7.8,7.92),Ke(-7.65,-7.4,4.6,7.92,re);for(const g of Xi.stairs)for(const x of[g.xMin-.08,g.xMax+.08])f(x-.05,x+.05,0,1.1,g.zTop,g.zBottom,a("#d5d9da",.8));const ze=a("#f6f7f4",.3),ce=ol("#bcd3d6","#8fadb3",[4,4]);for(const g of Xi.bathrooms){const x=g.id==="WC1",C=(g.z0+g.z1)/2;Pe(g.x0,g.x1,g.z0,g.z1,ce,.086),Ke(g.x0-.12,g.x0,g.z0,g.z1),Ke(g.x0,-16.06,g.z0-.06,g.z0+.06),Ke(g.x0,-16.06,g.z1-.06,g.z1+.06);for(const N of[g.z0+.65,g.z1-.65])f(g.x0+.2,g.x0+.85,.1,.52,N-.24,N+.24,ze),c(g.x0+.05,g.x0+.24,.4,.95,N-.26,N+.26,ze);f(g.x0,g.x0+1.6,0,2,C-.05,C+.05,a("#cdd7da",.7));for(const N of[-18.2,-17.1])f(N-.3,N+.3,.78,.92,g.z0+.06,g.z0+.5,ze),p("+z",N,1.65,g.z0+.075,.62,.7,a("#9fc0cc",.12,.7));const D=x?5:10.4;p("+x",-15.925,2.76,D,1.3,.42,vn(1.3,.42,[x?"♂  HOMBRES":"♀  MUJERES"],{bg:x?"#1251a8":"#9b2c63"}),"SS. HH. "+(x?"Hombres":"Mujeres")),p("+x",-15.925,1.6,D-.92,.34,.5,vn(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[g,x,C]of[[-9.25,-1.7,"◄ LAB. 110 · SALÓN 210"],[-14.4,.2,"ESCALERAS · SS. HH. ►"]])p("-x",g,2.98,x,1.75,.34,vn(1.75,.34,[C]),C);c(-20.55,-20.3,2.78,Fe,-2.45,.95,S),p("-x",-20.57,3.22,-.75,2.6,.72,vn(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),f(-19.4,-18.55,0,1.02,-2.45,-2.08,S),c(-19.42,-18.53,.5,.56,-2.1,-2.05,E);for(const g of[-17.5,-11.4])c(g-.52,g+.52,.02,2.42,-2.45,-2.4,X),c(g-.45,g+.45,.1,2.34,-2.4,-2.385,a("#b7c3c5",.6)),c(g+.26,g+.34,1.1,1.16,-2.385,-2.34,F);c(-16.72,-16.52,.55,1.18,-2.45,-2.28,y),f(-17.05,-16.55,0,Fe,.62,.95,xe),p("-z",-18.15,1.72,.935,1.35,1.15,ss()),p("-z",-20,1.65,.935,.72,1,vn(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),p("-z",-10.1,1.72,.92,1.7,1.1,ss());for(const g of[-2.2,.65]){c(-21.2,-7.6,3.36,3.45,g,g+.09,y);for(let x=-20;x<-8;x+=2.4)c(x,x+.07,3.36,Fe,g-.02,g+.11,y)}c(-21,-7.7,3.5,3.56,.2,.32,F);for(const g of[-19,-16.9,-14.4,-11.8,-9.4])c(g-.12,g+.12,3.59,3.63,-1.35,-.15,_);for(const g of[3,10])c(-15,-13.8,3.59,3.63,g-.1,g+.1,_);for(const[g,x]of[[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])c(g-.3,g+.3,3.59,3.63,x-.1,x+.1,_);const le=vt.x0-.25;c(le,vt.x0,0,u-.05,vt.z0,-2.45,re),c(le,vt.x0,0,u-.05,.95,vt.z1,re),c(le,vt.x0,3.12,u-.05,-2.45,.95,re),l(0,le,vt.x0,vt.z0,-2.45),l(0,le,vt.x0,.95,vt.z1),f(le,vt.x0,0,Fe,vt.z1,4.6,re),f(le,vt.x0,0,Fe,7.92,ii,re),f(le,vt.x0,0,Fe,-ii,vt.z0,re),f(vt.x0,-6.55,0,u-.7,1.35,3.85,ae);for(const g of[6.4,19.4])p("+x",-6.53,g,2.6,.62,.46,vn(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");p("+x",vt.x0+.02,3.36,-.75,1.25,.36,vn(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const Ne=(g,x,C,D,N,I)=>{f(g-.06,g,.12,D+.12,x-C/2,x+C/2,z),p("+x",g+.006,D/2+.12,x,C,D,N,I),l(0,g-.25,g+.06,x-C/2,x+C/2),c(g-.28,g+.14,.08,.13,x-C/2,x+C/2,F)};Ne(-6.15,4.35,.86,2.15,al(.86,2.15,!1),"Roll-up ETI SENATI"),Ne(-6.15,3.18,.9,2.2,Ch(.9,2.2),"Roll-up Dale play 1"),Ne(-6.15,2.16,.9,2.2,Ch(.9,2.2),"Roll-up Dale play 2"),p("+x",vt.x0+.02,1.72,5.75,1.3,1.05,ss()),c(vt.x0,vt.x0+.015,1.1,2.35,1.02,1.34,_),p("+x",vt.x0+.02,2.65,1.16,.3,.34,vn(.3,.34,["S"],{bg:"#17824a",size:.75}));const _e=vt.x1,De=vt.x1+.28,mt=-.45,Nt=.85;c(_e,De,0,u-.05,vt.z0,mt,re),c(_e,De,0,u-.05,Nt,vt.z1,re),c(_e,De,2.55,u-.05,mt,Nt,re),l(0,_e,De,vt.z0,mt),l(0,_e,De,Nt,vt.z1);for(const g of[mt,Nt])c(_e-.035,_e+.1,0,2.55,g-.05,g+.05,X);for(const g of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])c(_e-.07,_e,g-.62,g+.62,-.31,.71,X),c(_e-.085,_e-.07,g-.52,g+.52,-.21,.61,te),c(_e-.095,_e-.085,g-.52,g-.46,-.21,.61,F),c(_e-.1,_e-.09,g+.2,g+.46,.2,.52,_),c(_e-.05,_e,g+.9,g+1.04,-.36,.76,X);p("-x",_e-.09,11.25,-2.4,2.65,13.6,Rh("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),p("-x",_e-.09,10.85,2.8,2.65,13.4,Rh("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),c(_e-.26,_e-.12,3.25,3.38,-ii+.2,ii-.2,y);for(let g=-9;g<10;g+=1.65)c(_e-.2,_e,3.2,3.43,g,g+.08,y);const J=vn(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});f(_e-.68,_e-.02,0,2.05,-3.55,-2.55,a("#b8161d",.5)),p("-x",_e-.69,1.08,-3.05,.88,1.82,J,"Máquina Coca-Cola"),f(_e-.68,_e-.02,0,2.05,-2.45,-1.4,z),p("-x",_e-.69,1.12,-1.93,.92,1.7,vn(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),p("-x",_e-.015,1.7,-4.05,.85,1.05,ss()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((g,x)=>{const C=1.14+x*.37;f(_e-.52,_e-.14,.08,.88,C,C+.31,a(g,.65)),c(_e-.54,_e-.13,.88,.95,C-.01,C+.32,T),p("-x",_e-.528,.52,C+.155,.19,.2,vn(.19,.2,["♻"],{bg:g,fg:x?"#fff":"#26603c",size:.9}))}),p("-x",_e-.02,1.2,1.87,1.55,.24,vn(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),f(_e-.55,_e-.1,0,1.45,2.68,3.14,a("#16806d",.6)),p("-x",_e-.56,1.16,2.91,.4,.45,vn(.4,.45,["♻"],{bg:"#5aa646",size:.8})),f(_e-.35,_e-.24,.08,2.05,3.22,3.86,z),p("-x",_e-.36,1.06,3.54,.64,1.96,al(.64,1.96,!0),"Roll-up negro ETI"),p("-x",_e-.02,1.68,4.22,.68,1.55,ss());function Oe(g){const x=g*ii,C=g>0?"-z":"+z";f(vt.x0,vt.x1,0,Fe,Math.min(x,x+g*.14),Math.max(x,x+g*.14),m);const D=x-g*.025,N=(I,H,Q,q,ve,Me=.05)=>c(I,H,Q,q,Math.min(D,D-g*Me),Math.max(D,D-g*Me),ve);for(let I=vt.x0+.15,H=0;I<vt.x1-1.5;I+=1.55,H++)H%5===3?N(I+.12,I+1.43,0,2.38,te,.02):(N(I+.06,I+1.49,.08,.98,a("#dfe3dd",.85),.02),N(I+.06,I+1.49,1.05,2.34,w,.025),N(I+.75,I+.79,1.02,2.36,X,.05)),N(I-.045,I+.045,0,2.45,S,.07),N(I,I+1.55,1,1.06,X,.055);N(vt.x0,vt.x1,2.42,2.72,S,.11),N(vt.x0,vt.x1,2.72,Fe,v,.03);for(const I of[-5.2,1.1,7.4])p(C,I,1.72,x-g*.12,1.05,.72,ss());for(const I of[-2.6,4.9]){const H=g*(ii-.58);for(let Q=0;Q<4;Q++){const q=I+Q*.55;c(q,q+.49,.43,.5,H-.24,H+.24,z),c(q,q+.49,.54,.98,H+g*.22-.035,H+g*.22+.035,z)}for(const Q of[I+.1,I+2.06])c(Q,Q+.07,.08,.43,H-.2,H+.2,F);c(I,I+2.14,.34,.4,H-.04,H+.04,F),l(0,I,I+2.14,H-.28,H+.28)}for(const I of[-3.5,8.1]){const H=g*(ii-.4);f(I-.17,I+.17,0,.9,H-.17,H+.17,a("#5d3f2c",.7)),c(I-.15,I+.15,.92,1.34,H-.15,H+.15,new ln({color:7127272,transparent:!0,opacity:.7}))}for(const I of[-6.9,2.9])c(I,I+.2,.85,1.45,Math.min(D,D-g*.2),Math.max(D,D-g*.2),y);p(C,0,2.92,x-g*.16,.95,.28,vn(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}Oe(1),Oe(-1);for(const[g,x]of[[vt.z1,ii],[-ii,vt.z0]])f(_e,De,0,Fe,g,x,re);f(-5.6,8.2,0,.43,4.82,5.34,E),c(-5.62,8.22,.43,.5,4.76,5.4,a("#1c2d52",.65)),c(-5.6,8.2,.1,.19,4.74,4.82,S);for(const[g,x]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])f(g-.06,g+.06,0,1.02,x-.06,x+.06,z);c(-5.9,-4.6,.91,.96,6.485,6.515,z),c(-4.615,-4.585,.91,.96,6.5,7.7,z),f(-6.75,-6.45,.1,1.7,6.3,6.9,F);for(let g=0;g<4;g++)c(-6.45,-6.43,.35+g*.34,.62+g*.34,6.35,6.85,S);const Ee=vt.x0,Ae=vt.x1,Ie=(Ee+Ae)/2,Be=(g,x,C,D,N=0,I=.12,H=Ee,Q=Ae)=>{const q=g*vt.z1,ve=q-g*N,Me=q+g*I;c(H,Q,x,C,Math.min(ve,Me),Math.max(ve,Me),D)},We=[Ee+.2,Ie,Ae-.2];function Qe(g,x,C,D,N,I){Be(g,x,C,I,.02,.03);const H=(Ae-Ee)/D;for(let Q=0;Q<=D;Q++){const q=Math.min(Ae-.08,Ee+Q*H);Be(g,x,C,N,.09,0,q,q+.08)}for(const Q of[x,C-.07])Be(g,Q,Q+.07,N,.1,0)}function At(g,x){Be(g,x+.98,x+1.05,F,.07,0),Be(g,x+.55,x+.59,F,.06,-.01);for(let C=Ee+.1;C<Ae;C+=1.15)Be(g,x,x+1,F,.06,-.01,C,C+.045)}Be(1,3.12,3.92,v,.1),Be(1,2.94,3.05,y,.3,-.18);for(let g=Ee+.9;g<Ae;g+=2.5){Be(1,2.98,3.2,y,.3,0,g,g+.07);const x=new je(new ri(.15,12,8),_);x.position.set(n(g+.7),3.5,s(vt.z1-.2)),h.add(x)}Qe(1,3.95,4.28,14,X,j),Be(1,4.3,5.12,S,.34),At(1,5.12),Be(1,6.5,6.57,y,.05,0);for(let g=Ee+1.2;g<Ae;g+=2.8){const x=new je(new ri(.14,10,8),a("#f3f4f2",.4));x.position.set(n(g),6.75,s(vt.z1-.1)),h.add(x)}Be(1,6.9,7.62,S,.16),Be(1,7.62,8.02,v,.12),Qe(1,8.05,9.25,12,X,j),Be(1,9.3,10.05,ue,.2),Be(1,10.7,11.55,ue,.28),Qe(1,12.15,13.55,16,U,w);for(let g=Ee+.8;g<Ae;g+=2.35)Be(1,12.55,13.15,v,.04,-.01,g,g+.48);Be(1,13.6,14.4,ue,.22),Be(1,14.9,15.75,ue,.34),At(1,15.75),Be(1,18.55,19.5,ue,.26),At(1,19.5),Be(1,22,22.65,ue,.2);for(let g=Ee+2;g<Ae;g+=3.6)Be(1,18.3,18.38,_,0,.2,g,g+1.3);Be(-1,3.15,3.98,v,.14);for(const g of[Ie-2.5,Ie+2.5])Be(-1,3.4,3.68,_,.2,-.13,g,g+.34);Be(-1,3.98,4.62,S,.3),Be(-1,4.62,6.82,v,.2),Be(-1,6.82,6.96,T,.34);for(let g=0;g<6;g++){const x=(Ae-Ee)/6,C=Ee+g*x+.26,D=C+x-.52;Be(-1,5.1,6.28,j,.225,-.2,C,D);for(const N of[C,(C+D)/2,D])Be(-1,5.06,6.32,X,.25,-.2,N-.035,N+.035)}for(const g of[8.2,12,15.8,19.55])Be(-1,g-.85,g+.12,ue,.22),Be(-1,g+.75,g+.98,ue,.12),g===12||g===19.55?At(-1,g+.12):Qe(-1,g+1.55,g+2.55,12,X,j);Be(-1,22.1,22.7,ue,.2);for(const g of[-1,1])for(const x of We)Be(g,7.95,u-.1,ue,.42,-.02,x-.19,x+.19);for(const g of We)Be(1,5.12,7.95,S,.14,0,g-.17,g+.17);c(Ee,-3.1,2.62,3.14,vt.z0-1.7,vt.z0+.75,S),c(Ee,-3.12,3.14,4.92,vt.z0+.68,vt.z0+.72,w),c(-3.14,-3.12,3.14,4.92,vt.z0-.2,vt.z0+.72,w);for(let g=Ee+.1;g<=-3.1;g+=.7)c(g,g+.05,3.14,4.92,vt.z0+.7,vt.z0+.76,X);for(const g of[3.14,4.1,4.9])c(Ee,-3.09,g,g+.06,vt.z0+.7,vt.z0+.76,X);c(Ee,-3.05,4.96,5.08,vt.z0-.2,vt.z0+.82,v);for(const g of[-.9,6.1])f(g-.16,g+.16,0,Fe,vt.z0-.2,vt.z0+.14,S),g>0&&f(g-.58,g-.16,0,Fe,vt.z0-.2,vt.z0+.14,Ve);for(const g of[-1,1]){for(let x=Ee+1.4;x<Ae;x+=2.3)c(x,x+.16,3.42,Fe,Math.min(g*4.75,g*ii),Math.max(g*4.75,g*ii),Ve);for(const x of[6.4,8.3])c(Ee,Ae,3.5,Fe,g*x-.08,g*x+.08,Ve);for(let x=Ee+2.2;x<Ae-1;x+=4.6)for(const C of[5.7,9.1])c(x,x+1.35,3.37,3.42,g*C-.07,g*C+.07,_)}const Dt=new zn({color:15332340,side:rn,toneMapped:!1});c(Ee,Ae,u-.12,u-.09,-2.15,2.15,Dt);for(let g=Ee;g<=Ae;g+=2.325)c(g-.045,g+.045,u-.2,u-.12,-2.15,2.15,S);for(const g of[-2.15,0,2.15])c(Ee,Ae,u-.2,u-.12,g-.05,g+.05,F);for(const g of[-1,1]){c(Ee,Ae,u-.35,u-.08,Math.min(g*2.2,g*4.6),Math.max(g*2.2,g*4.6),ue);for(let x=Ee+1;x<Ae;x+=2.1)c(x,x+.18,u-.58,u-.35,Math.min(g*2.2,g*4.6),Math.max(g*2.2,g*4.6),ue)}for(let g=1;g<t;g++){for(const x of[vt.z0,vt.z1])l(g,le,De,x-.14,x+.14);l(g,le,vt.x0,vt.z0,vt.z1),l(g,vt.x1,De,vt.z0,vt.z1)}h.userData.visualRevision="ATRIO-R3";const V=Hi("#796253",[4,8]),A=Hi("#6b5d50",[8,2]),he=Hi("#8d999a",[2,9]);V.roughness=.91,A.roughness=.88,he.roughness=.86;for(const g of[V,A,he])g.bumpMap=g.map,g.bumpScale=.025,g.userData.senatiAuthored=!0;const G=a("#0B3B8C",.46),pe=a("#d5d1c9",.75),ne=Hi("#79746c",[6,2]);ne.bumpMap=ne.map,ne.bumpScale=.018;const Ge=new jn({color:"#b8c7c8",roughness:.16,metalness:.04,transparent:!0,opacity:.55,depthWrite:!1,side:rn,clearcoat:.45,ior:1.5,envMapIntensity:1.15}),Se=Ti(512,512,(g,x,C)=>{g.fillStyle="#b9b2a6",g.fillRect(0,0,x,C);let D=923;const N=()=>(D=Math.imul(D,1664525)+1013904223>>>0)/4294967296;for(let I=0;I<220;I++){const H=N()*x,Q=N()*C;g.strokeStyle=I%3?"#827b7045":"#f5efe366",g.lineWidth=.7+N()*2,g.beginPath(),g.moveTo(H,Q),g.lineTo(H+N()*10-5,Q+40+N()*120),g.stroke()}fu(g,x,C,3500,["#b1a99d35","#eae5da32","#71695b18"],2),g.strokeStyle="#827a70",g.lineWidth=2.2,g.strokeRect(0,0,x,C),g.beginPath(),g.moveTo(x/2,0),g.lineTo(x/2,C),g.stroke(),g.strokeStyle="#e0d9cb",g.lineWidth=1,g.strokeRect(2,2,x-4,C-4)},{lit:!1,repeat:[(vt.x1-vt.x0)/1.2,(vt.z1-vt.z0)/1.2]});Se.roughness=.42,Se.metalness=.02,Se.envMapIntensity=.95,Se.bumpMap=Se.map,Se.bumpScale=.012,Se.userData.senatiAuthored=!0;const b=new je(new yn(n(vt.x1-vt.x0),s(vt.z1-vt.z0)),Se);b.name="Atrio · porcelanato pulido de referencia",b.rotation.x=-Math.PI/2,b.position.set(n((vt.x0+vt.x1)/2),.093,0),b.receiveShadow=!0,h.add(b);for(const g of h.children){if(!g.isMesh||g===b)continue;const x=g.position;g.geometry.parameters;const C=x.x/n(1),D=x.z/s(1);C<vt.x0-.4||C>vt.x1+.4||Math.abs(D)>ii+.25||(g.material===re&&x.y>3.15?g.material=V:g.material===ue&&x.y>7.5?g.material=A:g.material===ae&&x.y>3?g.material=he:g.material===S&&x.y>3.8?g.material=G:g.material===v&&x.y>3.8?g.material=pe:g.material===w&&x.y>3.1?g.material=Ge:g.material===Ve&&x.y>3.35&&x.y<e&&(g.material=ne),[V,A,he,ne,G,pe].includes(g.material)&&(g.receiveShadow=!0,g.castShadow=g.material!==pe))}for(const[g,x,C,D,N]of[[vt.x0+3,u-4,0,220,22],[vt.x1-3,u-4,0,190,22],[vt.x0+2.7,3.15,0,55,9],[vt.x1-2.7,3.15,0,55,9]]){const I=new oo(16771795,D,N,2);I.position.set(n(g),x,s(C)),I.castShadow=!1,h.add(I)}const O=Ti(64,64,(g,x,C)=>{const D=g.createLinearGradient(0,0,0,C);D&&(D.addColorStop(0,"#30251f40"),D.addColorStop(1,"#30251f00"),g.fillStyle=D,g.fillRect(0,0,x,C))});O.transparent=!0,O.depthWrite=!1,O.side=rn;for(const g of[-1,1]){const x=new je(new yn(n(vt.x1-vt.x0),s(.8)),O);x.rotation.x=-Math.PI/2,x.rotation.z=g===1?0:Math.PI,x.position.set(n((vt.x0+vt.x1)/2),.096,s(g*(vt.z1-.4))),h.add(x)}for(const g of h.children)g.isMesh&&g.material===Dt&&(g.material=new zn({color:16050648,side:rn,toneMapped:!1}));const R=[];function B(g,x,C,D,N={}){return g.userData.hallAction={kind:x,title:C,body:D,...N},R.push(g),g}function Z(g){return Ti(512,1024,(x,C,D)=>{x.fillStyle=g?"#ae2026":"#15191d",x.fillRect(0,0,C,D),x.fillStyle="#edf2f5",x.fillRect(24,24,464,118),x.fillStyle=g?"#b21f26":"#1a2838",x.textAlign="center",x.font="900 52px Arial",x.fillText(g?"BEBIDAS":"SNACKS",256,100),x.fillStyle="#111c25",x.fillRect(32,158,350,620);const N=["#da3838","#3e92cf","#f2bb45","#6aae55","#e4e2d1","#a65aaa"];for(let I=0;I<4;I++){for(let H=0;H<3;H++){const Q=46+H*110,q=180+I*148;x.fillStyle=N[(I*3+H)%6],x.fillRect(Q,q,76,98),x.fillStyle="#ffffffbd",x.fillRect(Q+10,q+32,56,24),x.fillStyle="#111a22",x.font="bold 18px Arial",x.fillText(String(I*3+H+1),Q+38,q+88)}x.fillStyle="#89949a",x.fillRect(37,292+I*148,337,6)}x.fillStyle="#8496a22b",x.fillRect(32,158,350,620),x.fillStyle="#242c32",x.fillRect(395,198,91,230),x.fillStyle="#63d7a6",x.fillRect(407,215,67,48),x.fillStyle="#f0f3f4";for(let I=0;I<9;I++)x.fillRect(408+I%3*23,290+Math.floor(I/3)*24,16,16);x.fillStyle="#090e12",x.fillRect(88,831,335,115),x.fillStyle="#8a9499",x.fillRect(96,831,318,13),x.fillStyle="#eef2f3",x.font="bold 26px Arial",x.fillText("RECOGE AQUÍ",256,991)})}for(const g of h.children.slice())if(g.isMesh)if(g.name==="Máquina Coca-Cola"||g.name==="Máquina de snacks"){const x=g.name==="Máquina Coca-Cola",C=Z(x);g.material=new ln({map:C.map,emissiveMap:C.map,emissive:16777215,emissiveIntensity:.65,roughness:.34,metalness:.1,side:rn}),g.name=x?"Máquina Coca-Cola":"Máquina de snacks";const D=new je(x?new un(.055,.055,.18,10):new mi(.12,.16,.045),a(x?"#247bbc":"#e3ad34",.53));D.visible=!1,D.position.copy(g.position),D.position.x-=.12,D.position.y=.4,h.add(D);let N=0;B(g,"vending",x?"Comprar bebida":"Comprar snack","Elige un producto con créditos virtuales.",{machine:x?"drink":"snack",use:()=>{const I=++N;D.visible=!0;const H=performance.now();function Q(q){if(I!==N)return;const ve=Math.min(1,(q-H)/420);D.position.y=.68-.35*ve,D.rotation.z=ve*.85,ve<1?requestAnimationFrame(Q):setTimeout(()=>{I===N&&(D.visible=!1)},1200)}requestAnimationFrame(Q)}})}else g.name==="Roll-up ETI SENATI"?B(g,"brochure","Tomar folleto ETI","Recoge o devuelve un folleto de orientación académica."):(g.name==="Roll-up Dale play 1"||g.name==="Roll-up Dale play 2")&&B(g,"activity","Reto tecnológico","Completa una pregunta sobre redes o programación.",{activity:g.name.endsWith("1")?"network":"code"});const ee=Ti(256,512,(g,x,C)=>{g.clearRect(0,0,x,C),g.fillStyle="#285c39",g.fillRect(83,40,90,78),g.fillStyle="#548e49",g.fillRect(44,115,168,168),g.fillRect(18,131,42,167),g.fillRect(196,131,42,167),g.fillStyle="#273b3c",g.fillRect(73,280,46,165),g.fillRect(137,280,46,165),g.fillStyle="#b12329",g.fillRect(26,460,204,38)});ee.transparent=!0,ee.alphaTest=.4,ee.depthWrite=!0;for(const g of[.85,1.46]){const x=p("+x",-6.1,1.03,g,.58,2.06,ee,"Figura promocional del atrio");B(x,"activity","Reto de orientación","Pon a prueba lo que sabes del campus.",{activity:"orientation"})}const K=p("+x",-6.41,1.35,6.6,.31,.4,al(.31,.4,!1),"Folleto ETI manipulable");return B(K,"brochure","Recoger folleto del exhibidor","Puedes recogerlo y devolverlo.",{use:g=>{K.visible=!g}}),h.userData.hallActions=R,h}function R2(i,e){const{sx:t,sz:n,root:s,M:r,surface:o,box:a,rail:h,stairs:u,ramp:c,tree:l,planter:f,bench:d,collisions:p}=e,_=fe=>fe/t,v=fe=>fe/n,m=i.frontX+3.6*t,S=i.baseX,E=i.z0-1*n,y=i.z1+1*n,F=(fe,Pe,Fe,Ke,Ue,qe=0,ct="brick")=>o(fe,_((Pe+Fe)/2),v((Ke+Ue)/2),_(Fe-Pe),v(Ue-Ke),qe,ct);F("Atrio posterior elevado V20",S,m,E,y);const z=3.4*n,X=3.6*n,U=3.6;u("Escalera posterior hacia estacionamiento",_(m+U/2),v(z),X,U,-1.15,0,Math.PI/2);const T=1.85,w=.38,j=m+T/2+.18,te=j+T+w,re=Math.min(y-2.1,20*n),ue=re-8,ae=(re+ue)/2;c("Rampa posterior superior",_(j),v(ae),T,re-ue,-.575,0,Math.PI),c("Rampa posterior inferior",_(te),v(ae),T,re-ue,-1.15,-.575,0),F("Descanso intermedio de rampas",j-T/2-.06,te+T/2+.06,ue-1.85,ue,-.575),F("Descanso superior de rampa",m,j+T/2+.06,re,re+1.85),F("Descanso inferior hacia estacionamiento",te-T/2-.08,te+T/2+.08,re,re+1.85,-1.15);const xe=[[E,z-X/2-.12],[z+X/2+.12,re-.08],[re+1.93,y]];for(const[fe,Pe]of xe)Pe-fe<.25||(a(s,.24,.62,Pe-fe,m-.12,.31,(fe+Pe)/2,r.blue,!0),a(s,.28,.06,Pe-fe,m-.12,.65,(fe+Pe)/2,r.white),h(s,[m-.12,.68,fe],[m-.12,.68,Pe]),a(s,.04,.045,Pe-fe,m-.12,1.18,(fe+Pe)/2,r.steel));function Ve(fe,Pe,Fe){const Ke=i.frontX+.2,Ue=m-1.2*t,qe=Pe*i.leftBlockZ/9.5,ct=Fe*i.leftBlockZ/9.5,ze=.12;F(fe,Ke+ze,Ue-ze,qe+ze,ct-ze,.025,"grass");for(const[ce,le,Ne,_e]of[[Ke,Ke+ze,qe,ct],[Ue-ze,Ue,qe,ct],[Ke+ze,Ue-ze,qe,qe+ze],[Ke+ze,Ue-ze,ct-ze,ct]]){const De=a(s,le-ce,.1,_e-Ne,(ce+le)/2,.05,(Ne+_e)/2,r.white,!0);De.name="Bordillo blanco · "+fe;const mt=a(s,le-ce,.025,_e-Ne,(ce+le)/2,.0125,(Ne+_e)/2,r.blue,!0);mt.name="Zócalo azul · "+fe}}Ve("Césped superior frente al bloque blanco",7.1,11.9),Ve("Césped superior al costado del portal",-1.65,.75);for(const fe of[E+2.05,y-2.05]){const Pe=m-1.25*t;f(_(Pe),v(fe),1.45,2.4,0),fe>0&&l(_(Pe),v(fe),.02,!0,!1,3);const Fe=fe>0?fe-3.1:fe+3.1;Math.abs(Fe-z)>X/2+1.8&&d(_(m-1.45),v(Fe),Math.PI/2)}return{edge:m,center:z,rHigh:re,rLow:ue,uX:j,lX:te}}const rr=(i,e,t)=>Math.max(e,Math.min(t,i));function C2({halfX:i=15,halfZ:e=7,goalHalf:t=1.65,duration:n=180}={}){const s={active:!1,team:0,score:[0,0],remaining:n,ball:{x:0,y:.13,z:0,vx:0,vy:0,vz:0},shots:0,passes:0,goals:0,finished:!1,cooldown:0,request:0};function r(){Object.assign(s.ball,{x:0,y:.13,z:0,vx:0,vy:0,vz:0}),s.cooldown=.75}function o(u=0){Object.assign(s,{active:!0,team:u===1?1:0,score:[0,0],remaining:n,shots:0,passes:0,goals:0,finished:!1,request:0}),r()}function a(u,c,l,f=.5,d=!1){const p=s.ball,_=Math.hypot(c,l);if(!s.active||s.finished||s.cooldown>0||!_||Math.hypot(u.x-p.x,u.z-p.z)>1.55||p.y>.65)return!1;const v=d?7:7+rr(f,0,1)*12;return p.vx=c/_*v,p.vz=l/_*v,p.vy=d?.35:1.5+f*1.1,s.cooldown=.28,u.human&&(d?s.passes++:s.shots++),!0}function h(u,c){if(!s.active||s.finished)return null;if(u=rr(u,0,.035),s.remaining=Math.max(0,s.remaining-u),s.cooldown=Math.max(0,s.cooldown-u),s.request=Math.max(0,s.request-u),!s.remaining)return s.finished=!0,"finish";const l=s.ball;if(c&&s.cooldown===0&&l.y<.35&&Math.hypot(l.vx,l.vz)<3.8&&Math.hypot(c.x-l.x,c.z-l.z)<.9){const d=rr(c.x+c.dx*.65,-i+.15,i-.15),p=rr(c.z+c.dz*.65,-e+.15,e-.15);l.vx+=(d-l.x)*u*35,l.vz+=(p-l.z)*u*35}l.vy-=9.81*u,l.y+=l.vy*u,l.y<.13&&(l.y=.13,l.vy=Math.abs(l.vy)>.7?-l.vy*.36:0),l.x+=l.vx*u,l.z+=l.vz*u;const f=Math.exp(-(l.y<.15?1.75:.22)*u);if(l.vx*=f,l.vz*=f,Math.abs(l.x)>=i&&Math.abs(l.z)<t&&l.y<1.65){const d=l.x>0?0:1;return s.score[d]++,d===s.team&&s.goals++,r(),"goal"}return Math.abs(l.x)>i&&(l.x=Math.sign(l.x)*i,l.vx*=-.62),Math.abs(l.z)>e&&(l.z=Math.sign(l.z)*e,l.vz*=-.62),null}return{state:s,start:o,kick:a,step:h,reset:r}}function P2(i,e,t,{halfX:n,halfZ:s,goalHalf:r,ground:o}){const a=C2({halfX:n,halfZ:s,goalHalf:r}),h=a.state,u=ze=>new i.MeshStandardMaterial({color:ze,roughness:.88}),c=u("#eeede5"),l=u("#242d34"),f=u("#b88f70"),d=[u("#2355a1"),u("#dddcd2")],p=new i.Mesh(new i.SphereGeometry(.13,16,12),c);p.name="Balón físico R22",p.castShadow=!0,e.add(p);const _=new i.InstancedMesh(new i.IcosahedronGeometry(.033,0),l,12),v=new i.Object3D;for(let ze=0;ze<12;ze++){const ce=1-2*(ze+.5)/12,le=ze*2.399963,Ne=Math.sqrt(1-ce*ce);v.position.set(Math.cos(le)*Ne*.12,ce*.12,Math.sin(le)*Ne*.12),v.updateMatrix(),_.setMatrixAt(ze,v.matrix)}_.instanceMatrix.needsUpdate=!0,p.add(_);const m=[],S=new i.BoxGeometry(1,1,1),E=new i.SphereGeometry(.15,10,8);function y(ze,ce,le,Ne,_e,De,mt,Nt,J){const Oe=new i.Mesh(ce,le);Oe.position.set(Ne,_e,De),Oe.scale.set(mt,Nt,J),Oe.castShadow=!0,ze.add(Oe)}for(let ze=0;ze<4;ze++){const ce=ze<2?0:1,le=new i.Group;le.name="Futbolista NPC "+(ze+1),le.userData.photoReference="CAFETERIA-R13",e.add(le),y(le,S,d[ce],0,1.05,0,.35,.53,.23),y(le,E,f,0,1.48,0,1,1,1);const Ne=[];for(const _e of[-1,1]){const De=new i.Group;De.position.set(_e*.1,.79,0),De.userData.photoReference="CAFETERIA-R13",le.add(De),y(De,S,l,0,-.35,0,.16,.7,.16),Ne.push(De),y(le,S,f,_e*.24,1.02,0,.12,.42,.13)}m.push({g:le,legs:Ne,team:ce,x:(ce===0?-1:1)*n*.48,z:(ze%2?1:-1)*s*.55})}let F,z=null,X=0,U=!1,T=0,w=null,j="",te=!1,re,ue,ae=!0;function xe(ze){try{ue??(ue=new(window.AudioContext||window.webkitAudioContext)),ue.resume().catch(()=>{});const ce=ue.createOscillator(),le=ue.createGain(),Ne=ue.currentTime;ce.type=ze==="kick"?"triangle":"sine",ce.frequency.setValueAtTime(ze==="kick"?120:ze==="goal"?620:880,Ne),ce.frequency.exponentialRampToValueAtTime(ze==="kick"?55:430,Ne+.18),le.gain.setValueAtTime(.04,Ne),le.gain.exponentialRampToValueAtTime(.001,Ne+.2),ce.connect(le),le.connect(ue.destination),ce.start(Ne),ce.stop(Ne+.21)}catch{}}const Ve=ze=>({x:ze.x-t.x,z:ze.z-t.z,dx:-Math.sin(ze.yaw||0),dz:-Math.cos(ze.yaw||0),human:!0}),fe=ze=>!!ze&&Math.abs(ze.x-t.x)<n+.65&&Math.abs(ze.z-t.z)<s+.65&&ze.floor===0;function Pe(){if(!F)return;F.hidden=!h.active;const ze=Math.ceil(h.remaining);F.textContent="FÚTBOL LOCAL · "+(h.team===0?"AZUL":"BLANCO")+"   "+h.score[0]+" – "+h.score[1]+"   "+Math.floor(ze/60)+":"+String(ze%60).padStart(2,"0")+(ae?`
`+(h.finished?"Partido terminado · E para salir":"Clic izq. disparar · clic der. cargar · Q pase · R pedir pase · Tab datos · E salir")+`
Tiros `+h.shots+" · Pases "+h.passes+" · Goles de equipo "+h.goals+(U?" · Potencia "+Math.round(Math.min(1,(performance.now()-T)/1e3)*100)+"%":"")+(j?`
`+j:""):"")}function Fe(ze,ce){a.start(ze),z=null,X=0,j="Partido contra NPC",re=ce,te=!1,U=!1,F||(F=document.createElement("div"),F.setAttribute("role","status"),F.style.cssText="position:fixed;top:100px;left:50%;transform:translateX(-50%);max-width:80vw;white-space:pre-line;text-align:center;background:#10243bed;color:#fff;border:1px solid #426795;border-radius:10px;padding:9px 15px;font:600 12px/1.55 system-ui;pointer-events:none;z-index:9997",document.body.append(F)),xe("whistle"),Pe()}function Ke(){h.active=!1,U=!1,w=null,z=null,Pe()}function Ue(ze,ce=!0){if(!h.active||!w)return!1;const le=ze.toLowerCase();if(!["q","r","tab","e"].includes(le))return!1;if(!ce)return!0;if(le==="e")return Ke(),!0;if(le==="tab")return ae=!ae,Pe(),!0;if(h.finished)return!0;const Ne=Ve(w);if(le==="q"){const _e=m.filter(De=>De.team===h.team).sort((De,mt)=>Math.hypot(De.x-Ne.x,De.z-Ne.z)-Math.hypot(mt.x-Ne.x,mt.z-Ne.z))[0];a.kick(Ne,_e.x-Ne.x,_e.z-Ne.z,.35,!0)&&xe("kick")}return le==="r"&&(h.request=2,j="Pase solicitado"),!0}function qe(ze,ce){if(!h.active||!w)return!1;if(ze===2)return ce?(U=!0,T=performance.now()):U=!1,!0;if(ze===0&&ce){const le=Ve(w),Ne=U?Math.min(1,(performance.now()-T)/1e3):.48;return a.kick(le,le.dx,le.dz,Ne)&&(xe("kick"),j="Disparo"),U=!1,!0}return!1}function ct(ze,ce){if(h.active&&!fe(ce)&&Ke(),!h.active){p.position.set(t.x,o+.13,t.z);for(const _e of m)_e.g.position.set(t.x+_e.x,o,t.z+_e.z);return}w=ce;const le=z===null?0:Math.min(.1,Math.max(0,(ze-z)/1e3));z=ze,X+=le;const Ne=Ve(ce);for(;X>=1/60;){X-=1/60;const _e=a.step(1/60,Ne);_e==="goal"&&(j="¡Gol!",xe("goal")),_e==="finish"&&(j="Partido finalizado",xe("whistle"),te||(te=!0,re==null||re(h.score[h.team]>h.score[1-h.team]?3:1)));for(const De of m){if(h.finished)continue;const mt=h.ball,Nt=Math.hypot(De.x-mt.x,De.z-mt.z);let J=mt.x+(De.team===0?-.4:.4),Oe=mt.z+(De.z>0?.4:-.4);Nt>n*.7&&(J=mt.x*.4+(De.team===0?-n*.3:n*.3),Oe=De.z>0?s*.45:-s*.45);const Ee=J-De.x,Ae=Oe-De.z,Ie=Math.hypot(Ee,Ae)||1,Be=De.team===h.team?1.85:2,We=Math.hypot(De.x-Ne.x,De.z-Ne.z);We>.6&&(De.x=rr(De.x+Ee/Ie*Be/60,-n+.4,n-.4),De.z=rr(De.z+Ae/Ie*Be/60,-s+.4,s-.4)),De.g.rotation.y=Math.atan2(Ee,Ae),Nt<.85&&Math.hypot(mt.vx,mt.vz)<2.2&&We>1&&(De.team===h.team&&h.request>0?(a.kick(De,Ne.x-De.x,Ne.z-De.z,.3,!0),h.request=0):(De.team!==h.team||We>2)&&a.kick(De,(De.team===0?n:-n)-De.x,-De.z,.65))}}p.position.set(t.x+h.ball.x,o+h.ball.y,t.z+h.ball.z),p.rotation.x+=h.ball.vz*le/.13,p.rotation.z-=h.ball.vx*le/.13;for(const _e of m)_e.g.position.set(t.x+_e.x,o,t.z+_e.z),_e.legs[0].rotation.x=h.finished?0:.35*Math.sin(ze*.009),_e.legs[1].rotation.x=-_e.legs[0].rotation.x;Pe()}return{sim:a,inside:fe,start:Fe,leave:Ke,input:Ue,pointer:qe,update:ct,get active(){return h.active}}}function Lx(i,e,t){const n=o=>{o.preventDefault(),o.stopImmediatePropagation()},s=o=>{var h;const a=i();!(a!=null&&a.active)||!e()||/INPUT|TEXTAREA|SELECT/.test(((h=o.target)==null?void 0:h.tagName)||"")||a.input(o.key,!o.repeat)&&n(o)},r=o=>{const a=i();a!=null&&a.active&&e()&&o.target===t&&document.pointerLockElement===t&&a.pointer(o.button,o.type==="pointerdown")&&n(o)};window.addEventListener("keydown",s,!0),window.addEventListener("pointerdown",r,!0),window.addEventListener("pointerup",r,!0),window.addEventListener("contextmenu",o=>{var a;(a=i())!=null&&a.active&&e()&&o.target===t&&o.preventDefault()},!0)}const D2=Object.freeze({start:63,end:116,anchorX:14,anchorZ:2.5,roadZ:-25.2,roadWidth:7.4,fieldX:86,fieldZ:-39,fieldLength:30,fieldWidth:14,ground:-1.15,gateX:74.5,gateWidth:2.4});function I2({root:i,X:e,Z:t,group:n,box:s,beam:r,surface:o,mat:a,board:h,collisions:u,leafGeo:c,boxGeo:l,M:f}){var ee,K;const d=D2,p=d.ground,_=n("Vía principal y campo deportivo R22");_.userData.photoReference="CAFETERIA-R13",_.userData.visualRevision="SPORTS-R22";const v=g=>e(d.anchorX-g),m=g=>t(d.anchorZ-g),S=(g,x,C,D,N,I,H)=>o(g,d.anchorX-x,d.anchorZ-C,D,N,I,H);_.userData.layoutRevision="SPORTS-STAIRS-R22.5";const E=a("#174a98",.94),y=a("#938a7d",.96),F=a("#d9dad3",.94),z=a("#303b3d",.88,.22),X=a("#dba440",.9),U=a("#a5a7a0",.96);a("#568448",.96);const T=a("#4b773e",.96),w=a("#796348",.97),j=a("#375f38",.96),te=a("#bd4b30",.92),re=a("#858e91",.5,.5);for(const g of[y,E,U,F])g.userData.senatiSurface="concrete";z.userData.senatiSurface="metal",w.userData.senatiSurface="bark";const ue=new on;function ae(g,x,C,D,N,I,H,Q,q=!1,ve=_){const Me=s(ve,e(x),C,t(D),v(N),I,m(H),Q,q);return Me.name=g,Me}function xe(g,x,C=.025,D=z,N=_){return r(N,[v(g[0]),g[1],m(g[2])],[v(x[0]),x[1],m(x[2])],C,D)}function Ve(g,x,C,D=l,N=_){const I=new Sn(D,C,x.length);I.name=g;for(let H=0;H<x.length;H++){const[Q,q,ve,Me,ke,He,Rt=0]=x[H],Ht=N===i.getObjectByName("Relieve distante vía lateral R21");ue.position.set(Ht?e(Q):v(Q),q,Ht?t(ve):m(ve)),ue.scale.set(Me,ke,He),ue.rotation.set(0,Rt,0),ue.updateMatrix(),I.setMatrixAt(H,ue.matrix)}return I.instanceMatrix.needsUpdate=!0,I.computeBoundingSphere(),I.castShadow=I.receiveShadow=!0,N.add(I),I}function fe(g,x,C,D,N={}){const I=new Ft;I.name=g,I.position.set(v(x),p,m(C)),I.userData.campusAction={kind:"info",title:g,body:D,range:1.6,priority:-2,...N},_.add(I)}S("Terreno de conexión R22",89.5,-31.75,53,50.5,p-.015,"road"),S("Prolongación vía principal R22",89.5,d.roadZ,53,7.4,p,"road"),S("Enlace desde escaleras azules R22.4",61.65,d.roadZ,2.7,1.65,p,"road"),S("Vereda campo R22",89.5,-30,53,2.2,p+.12,"concrete"),S("Vereda académica R22",93.5,-20.1,45,2,p+.12,"concrete"),S("Explanada de concreto junto al campo R22.5",66.8,-34.3,6.7,6.3,p+.12,"concrete"),S("Jardines académicos R22",93.5,-17.9,45,2.4,p+.12,"grass");const Pe=[];for(let g=63;g<116;g+=2.5)for(const x of[-28.9,-21.5])(x===-28.9||g>=71)&&Pe.push([g+Math.min(2.5,116-g)/2,p+.06,x,e(Math.min(2.5,116-g)),.12,t(.14)]);Ve("Bordillos amarillos R22",Pe,X);for(let g=0;g<8;g++)ae("Paso peatonal pintado R22",2.2,.008,.45,79,p+.025,-28.1+g*.83,F);for(let g=0;g<5;g++)ae("Reparación discreta pavimento",.85,.009,.61,68+g*9,p+.024,-25.9+g%2*.65,U),ae("Registro de drenaje R22",.53,.012,.38,69+g*9,p+.145,-29.75,z);const Fe=n("Campo de fútbol SENATI R22");Fe.userData.photoReference="CAFETERIA-R13",Fe.userData.visualRevision="FOOTBALL-R22",S("Campo de fútbol · césped deportivo R22",86,-39,32,16,p+.035,"grass");const Ke=[];for(let g=0;g<5;g++)Ke.push([73.2+g*6.4,p+.05,-39,e(3.18),.009,t(15.8)]);Ve("Franjas césped deportivo",Ke,T,l,Fe);function Ue(g,x,C,D){ae("Línea blanca campo",C,.009,D,g,p+.066,x,F,!1,Fe)}for(const g of[71,101])Ue(g,-39,.075,14);for(const g of[-46,-32])Ue(86,g,30,.075);Ue(86,-39,.075,14);const qe=new je(new xr(1.85,1.92,48),F);qe.rotation.x=-Math.PI/2,qe.position.set(v(86),p+.072,m(-39)),qe.scale.set(e(1),t(1),1),Fe.add(qe);for(const g of[-1,1]){const x=86+g*15,C=x+g*.85;Ue(x-g*3.2,-39,.075,6.1);for(const Q of[-42.05,-35.95])Ue(x-g*1.6,Q,3.2,.075);Ue(x-g*2.2,-39,.13,.13);const D=new Ft;D.name="Portería con red 3D",D.userData.photoReference="CAFETERIA-R13",Fe.add(D);for(const Q of[-40.65,-37.35])xe([x,p+.06,Q],[x,p+1.71,Q],.035,F,D),xe([x,p+1.71,Q],[C,p+1.45,Q],.025,F,D),xe([C,p+.06,Q],[C,p+1.45,Q],.025,F,D);xe([x,p+1.71,-40.65],[x,p+1.71,-37.35],.035,F,D);const N=[],I=(Q,q)=>N.push(v(Q[0]),Q[1],m(Q[2]),v(q[0]),q[1],m(q[2]));for(let Q=0;Q<=16;Q++){const q=-40.65+Q*3.3/16;I([x,p+1.71,q],[C,p+1.45,q]),I([C,p+1.45,q],[C,p+.06,q])}for(let Q=0;Q<8;Q++){const q=p+.08+Q*.195;I([C,q,-40.65],[C,q,-37.35]);for(const ve of[-40.65,-37.35])I([x,q,ve],[C,q,ve])}const H=new Kt;H.setAttribute("position",new kt(N,3)),D.add(new mr(H,new Ls({color:"#e4e3d9",transparent:!0,opacity:.85})))}function ct(g,x){const C=Math.hypot(x[0]-g[0],x[1]-g[1]),D=(x[0]-g[0])/C,N=(x[1]-g[1])/C,I=Math.abs(D)>.5;ae("Muro amarillo perimetral campo",I?C:.17,.58,I?.17:C,(g[0]+x[0])/2,p+.29,(g[1]+x[1])/2,X,!0,Fe);const H=[],Q=(ke,He,Rt,Ht,Lt,gt)=>H.push(v(ke),He,m(Rt),v(Ht),Lt,m(gt));for(let ke=0;ke<=Math.ceil(C/.19);ke++){const He=Math.min(C,ke*.19),Rt=g[0]+D*He,Ht=g[1]+N*He;Q(Rt,p+.58,Ht,Rt,p+3.55,Ht)}for(let ke=p+.58;ke<=p+3.56;ke+=.19)Q(g[0],ke,g[1],x[0],ke,x[1]);const q=new Kt;q.setAttribute("position",new kt(H,3));const ve=new mr(q,new Ls({color:"#293436"}));ve.name="Malla metálica campo",Fe.add(ve);const Me=[];for(let ke=0;ke<=Math.ceil(C/2.4);ke++){const He=Math.min(C,ke*2.4);Me.push([g[0]+D*He,p+1.8,g[1]+N*He,.065,3.6,.065])}Ve("Postes del cerramiento",Me,z,l,Fe);for(const ke of[p+.62,p+3.55])xe([g[0],ke,g[1]],[x[0],ke,x[1]],.026,z,Fe)}const ze=d.gateX-d.gateWidth/2,ce=d.gateX+d.gateWidth/2;ct([70,-47],[102,-47]),ct([70,-47],[70,-31]),ct([102,-47],[102,-31]),ct([70,-31],[ze,-31]),ct([ce,-31],[102,-31]);const le=n("Portón deportivo abierto R22",v(ze),p,m(-31));le.userData.photoReference="CAFETERIA-R13";const Ne=new Ft;Ne.userData.photoReference="CAFETERIA-R13",le.add(Ne),Ne.rotation.y=3*Math.PI/2;const _e=e(d.gateWidth);for(let g=0;g<=12;g++)s(Ne,.035,2.65,.035,_e*g/12,1.325,0,z);for(const g of[.08,1.25,2.65])s(Ne,_e,.06,.055,_e/2,g,0,z);const De={x0:v(ze)-.06,x1:v(ze)+.06,z0:m(-31),z1:m(-31)+_e},mt={x0:v(ce),x1:v(ze),z0:m(-31)-.06,z1:m(-31)+.06};u.push(De);let Nt=Math.PI/2,J=null,Oe=!1;function Ee(g,x){var N;const C=!x||x.floor!==0||Math.hypot(x.x-v(d.gateX),x.z-m(-31))<3.5||((N=x.peers)==null?void 0:N.some(I=>I.floor===0&&Math.hypot(I.x-v(d.gateX),I.z-m(-31))<3.5)),D=J===null?.03:Math.min(.08,Math.max(0,(g-J)/1e3));if(J=g,Nt=dr.clamp(Nt+(C?1:-1)*D*4,0,Math.PI/2),Ne.rotation.y=Math.PI+Nt,C&&Oe){const I=u.indexOf(mt);I>=0&&u.splice(I,1),Oe=!1}else!C&&Nt<.03&&!Oe&&(u.push(mt),Oe=!0)}le.userData.updateGate=Ee,S("Acceso al campo deportivo R22",d.gateX,-30.8,2.3,1.6,p+.035,"concrete");const Ae=[];for(let g=0;g<13;g++){const x=70.4+g*2.45;Math.abs(x-d.gateX)<1.65||(Ae.push([x,p+.48,-29.4,1,1,1]),u.push({x0:v(x)-.09,x1:v(x)+.09,z0:m(-29.4)-.09,z1:m(-29.4)+.09}))}Ve("Bolardos cilíndricos amarillos R22",Ae,X,new un(.078,.095,.96,12)),fe("Jugar fútbol · E",d.gateX,-32.15,"Partido de tres minutos contra NPC. Elige equipo. El portón se abre automáticamente al acercarte.",{football:!0,range:2});const Ie=n("Punto de llegada campo R22.2",v(62.3),p,m(-25.2));Ie.userData.visualOnly=!0,Ie.userData.photoReference="CAFETERIA-R13";const Be=n("Señal de acceso al campo R22.2",v(74.5),p,m(-28.2));Be.userData.photoReference="CAFETERIA-R13",s(Be,.08,1.65,.08,0,.825,0,z),h(Be,`CAMPO DE FÚTBOL
↑ ACCESO`,2.15,.66,0,1.78,0,"#174a98");const We=n("Señal junto a escaleras azules R22.4",v(64.2),p,m(-28));We.userData.photoReference="CAFETERIA-R13",s(We,.075,1.55,.075,0,.775,0,z),h(We,"CAMPO DE FÚTBOL →",2.15,.46,0,1.67,0,"#174a98",Math.PI/2);const Qe=P2(x2,Fe,{x:v(86),z:m(-39)},{halfX:e(15),halfZ:t(7),goalHalf:t(1.65),ground:p+.06});i.userData.football=Qe,S("Patio posterior talleres deportivos R22",86,-51.8,38,8.2,p,"road");for(let g=0;g<3;g++){const x=74+g*12,C=10.8,D=7,N=-53,I=3.9+g*.2,H=N+D/2,Q=N-D/2,q=n("Taller industrial R22 "+(g+1));q.userData.photoReference="CAFETERIA-R13",ae("Muro posterior taller",C,I,.22,x,p+I/2,Q,y,!0,q);for(const He of[-1,1])ae("Muro lateral taller",.22,I,D,x+He*C/2,p+I/2,N,y,!0,q),ae("Paño frontal taller",C/2-1,I,.22,x+He*(C/4+.5),p+I/2,H,F,!0,q),ae("Columna azul taller",.23,I,.3,x+He*(C/2-.15),p+I/2,H+.03,E,!0,q),ae("Ventanal horizontal taller",C/2-1.5,1.02,.045,x+He*(C/4+.5),p+2.63,H+.13,f.glass,!1,q);const ve=.27,Me=Math.tan(ve)*e(C/2);for(const He of[-1,1]){const Rt=ae("Cubierta metálica a dos aguas",C/2/Math.cos(ve)+.18,.12,D+.4,x+He*C/4,p+I+Me/2,N,y,!1,q);Rt.rotation.z=He*ve;for(let Ht=0;Ht<15;Ht++){const Lt=ae("Nervadura cubierta",C/2/Math.cos(ve),.025,.035,x+He*C/4,p+I+Me/2+.075,N-D/2+Ht*D/14,re,!1,q);Lt.rotation.z=He*ve}}const ke=new Ei;ke.moveTo(-e(C/2),0),ke.lineTo(e(C/2),0),ke.lineTo(0,Me),ke.closePath();for(const He of[H,Q]){const Rt=new je(new so(ke),new ln({color:"#b9b1a2",roughness:.96,side:rn}));Rt.position.set(v(x),p+I,m(He)),Rt.name="Tímpano taller industrial",q.add(Rt)}ae("Dintel superior taller",2.1,I-2.6,.26,x,p+(I+2.6)/2,H,E,!1,q),S("Recepción taller "+(g+1),x,N,C-.35,D-.35,p,"concrete");for(const He of[-1,1]){ae("Mesa de trabajo provisional",1.45,.12,.72,x+He*2,p+.9,N+.5,U,!0,q);for(const Rt of[-.6,.6])for(const Ht of[-.25,.25])ae("Pata mesa taller",.055,.84,.055,x+He*2+Rt,p+.42,N+.5+Ht,z,!1,q);ae("Armario técnico provisional",.8,1.8,.48,x+He*3,p+.9,N-2.5,E,!0,q)}fe("Taller industrial "+(g+1),x,H-.8,"Área de formación técnica provisional. La distribución interior no está confirmada por las fotografías.")}const At=n("Edificación académica azul y blanca R22");At.userData.photoReference="CAFETERIA-R13",S("Acceso académico vía principal R22",100,-16.8,25,3.4,p+.12,"concrete");const Dt=-15,V=-6.5;ae("Muro beige longitudinal R22",27,5.6,.26,91.5,p+2.8,Dt,y,!0,At);for(const g of[107.2,113.8])ae("Columna alta azul SENATI R22",.48,6.2,.7,g,p+3.1,Dt-.25,E,!0,At);for(const g of[107.95,113.05])ae("Paño blanco académico R22",1.5,3.2,.22,g,p+1.6,Dt,F,!0,At),ae("Vidrio académico R22",1.35,2.3,.055,g,p+1.5,Dt-.14,f.glass,!1,At);ae("Volumen superior acceso",7.3,2.25,8.5,110.5,p+4.35,(Dt+V)/2,F,!1,At),ae("Cubierta entrada académica",7.6,.22,8.7,110.5,p+5.6,(Dt+V)/2,E,!1,At),ae("Muro posterior recepción",7.3,3.25,.24,110.5,p+1.625,V,y,!0,At);for(const g of[106.9,114.1])ae("Muro lateral recepción",.23,3.25,8.4,g,p+1.625,(Dt+V)/2,y,!0,At);S("Recepción académica R22",110.5,-10.75,7,8.1,p+.12,"tile"),h(At,"SENATI",e(5.8),.72,v(110.5),p+3.7,m(Dt-.36),"#174a98",0).name="Letrero SENATI R22",h(At,`SENATI
TECNOLOGÍA Y
FORMACIÓN`,e(1.75),3.2,v(88),p+2.5,m(Dt-.15),"#174a98",0).name="Banner institucional vía principal R22",fe("Información académica R22",110.5,-14,"Recepción académica recreada. Las aulas no visibles no se han modelado.");const A=i.getObjectByName("Relieve distante vía lateral R21");if(A){let N=function(Q,q){const ve=(Q-135)/92,Me=Math.sin(Math.PI*Math.min(1,Math.max(0,ve)));return Math.max(0,Me*(22+10*Math.sin(q*.035)+7*Math.cos(q*.061)+3*Math.sin(q*.115)))};for(const Q of[...A.children])A.remove(Q),(ee=Q.geometry)==null||ee.dispose(),(K=Q.material)==null||K.dispose();A.position.set(0,-1.3,0);const g=[],x=[],C=18,D=60;for(let Q=0;Q<=C;Q++)for(let q=0;q<=D;q++){const ve=135+Q*92/C,Me=-130+q*260/D;if(g.push(e(ve),N(ve,Me),t(Me)),Q<C&&q<D){const ke=Q*(D+1)+q;x.push(ke,ke+D+1,ke+1,ke+1,ke+D+1,ke+D+2)}}const I=new Kt;I.setAttribute("position",new kt(g,3)),I.setIndex(x),I.computeVertexNormals(),A.add(new je(I,new ln({color:"#78828e",roughness:1,side:rn})));const H=[];for(let Q=0;Q<480;Q++){const q=145+Q*47%540/10,ve=-73+Q*73%1460/10,Me=.65+Q%4*.24;H.push([q,N(q,ve)+Me/2-.18,ve,e(.8+Q%3*.35),Me,t(.7+Q%5*.16)])}for(let Q=0;Q<4;Q++)Ve("Viviendas lejanas instanciadas "+Q,H.filter((q,ve)=>ve%4===Q),[F,y,U,a("#b09b86",.96)][Q],l,A)}const he=[];function G(g,x,C,D,N){const I=n(N?"Árbol florido vía R22":"Árbol ornamental vía R22",v(g),p+.12,m(x));I.userData.photoReference="CAFETERIA-R13",r(I,[0,0,0],[.24,C*.54,.1],.18,w),r(I,[.24,C*.54,.1],[.55,C*.86,0],.11,w);const H=new Ft;H.userData.photoReference="CAFETERIA-R13",I.add(H),he.push(H);const Q=new Sn(c,j,94);for(let q=0;q<94;q++){const ve=q*2.399963,Me=D*Math.sqrt((q+.5)/94);ue.position.set(Math.cos(ve)*Me,C*.83+Math.sin(q*2.1)*.35,Math.sin(ve)*Me*.75),ue.scale.set(.25+q%5*.055,.14+q%3*.04,.31),ue.rotation.set(q*.23,ve,0),ue.updateMatrix(),Q.setMatrixAt(q,ue.matrix)}Q.instanceMatrix.needsUpdate=!0,Q.computeBoundingSphere(),Q.castShadow=!0,H.add(Q);for(let q=0;q<9;q++){const ve=q*2.399963,Me=Math.cos(ve)*D,ke=Math.sin(ve)*D*.75;r(I,[.2,C*.43,0],[Me*.77,C*.77,ke*.77],.06,w);for(let He=0;He<3;He++)r(I,[Me*.65,C*.71,ke*.65],[Me*(.9+He*.08)+.17,C*.83+He*.1,ke*(.9+He*.08)],.018,w)}if(N){const q=new Sn(c,te,55);for(let ve=0;ve<55;ve++){const Me=ve*2.399963,ke=D*.92*Math.sqrt((ve+.5)/55);ue.position.set(Math.cos(Me)*ke,C*.86+Math.sin(ve)*.21,Math.sin(Me)*ke*.72),ue.scale.set(.13,.09,.15),ue.updateMatrix(),q.setMatrixAt(ve,ue.matrix)}q.instanceMatrix.needsUpdate=!0,q.computeBoundingSphere(),H.add(q);for(let ve=0;ve<11;ve++){const Me=ve*2.4;r(I,[Math.cos(Me)*D*.7,C*.78,Math.sin(Me)*D*.53],[Math.cos(Me)*D*.73,C*.78-.46,Math.sin(Me)*D*.55],.027,w)}}u.push({x0:v(g)-.22,x1:v(g)+.22,z0:m(x)-.22,z1:m(x)+.22})}for(const[g,x]of[73,82,91,100,105].entries())G(x,-17.9,3.7+g%3*.45,1.2+g%2*.3,g%2===0);const pe=[];new mi(1,1,1);const ne=new ri(.15,10,8),Ge=a("#b58c6d",.91),Se=a("#245394",.91);for(let g=0;g<5;g++){const x=n("Estudiante en circulación R22 "+(g+1),v(72+g*7),p+.12,m(g%2?-20.1:-30));x.userData.photoReference="CAFETERIA-R13",s(x,.34,.51,.22,0,1.08,0,g%3===0?F:Se),s(x,.28,.37,.13,0,1.07,-.16,z);const C=new je(ne,Ge);C.position.y=1.48,x.add(C);const D=[];for(const N of[-1,1]){const I=new Ft;I.userData.photoReference="CAFETERIA-R13",I.position.set(N*.1,.8,0),x.add(I),s(I,.16,.7,.17,0,-.35,0,z),s(I,.17,.1,.23,0,-.75,.04,z),D.push(I),s(x,.12,.42,.13,N*.24,1.02,0,Ge)}pe.push({g:x,legs:D,x:72+g*7,z:g%2?-20.1:-30,phase:g*1.7})}const b=new ln({color:"#e6e3d9",roughness:.6,emissive:"#ffe4b5",emissiveIntensity:0}),O=[];for(const[g,x]of[67,77,88,99,110].entries()){const C=n("Alumbrado vía R22",v(x),p,m(-21.65));C.userData.photoReference="CAFETERIA-R13";const D=a(g===0?"#858e91":"#874438",.86,.2);r(C,[0,0,0],[0,5.1,0],.055,D);for(const I of g===0?[-1,1]:[-1]){const H=new xc([new $(0,4.75,0),new $(0,5.12,I*.18),new $(0,5.52,I*.85),new $(0,5.58,I*1.25)]);C.add(new je(new ro(H,12,.035,6,!1),D)),s(C,.24,.09,.36,0,5.55,I*1.3,z),s(C,.18,.024,.3,0,5.49,I*1.3,b)}const N=new oo("#ffe1b4",0,11,2);N.position.set(0,5.35,-1.1),C.add(N),O.push(N)}let R=null,B=-1/0;const Z=i.userData.tickCafeR16;return i.userData.tickCafeR16=(g,x)=>{var D,N,I;if(Z==null||Z(g,x),!R&&g-B>1e3){let H=i;for(;H.parent;)H=H.parent;R=H.getObjectByName("Cielo atmosférico · solo visual"),B=g}const C=((I=(N=(D=R==null?void 0:R.material)==null?void 0:D.uniforms)==null?void 0:N.night)==null?void 0:I.value)||0;b.emissiveIntensity=C*1.7;for(const H of O)H.intensity=C&&x&&Math.hypot(x.x-H.parent.position.x,x.z-H.parent.position.z)<13?C*35:0;for(let H=0;H<he.length;H++)he[H].rotation.z=.008*Math.sin(g*.0012+H);Ee(g,x);for(const H of pe){const Q=g*55e-5+H.phase,q=v(H.x+1.35*Math.sin(Q));if(!x||Math.hypot(x.x-q,x.z-H.g.position.z)>.75)H.g.position.x=q,H.g.rotation.y=Math.cos(Q)>0?Math.PI/2:-Math.PI/2,H.legs[0].rotation.x=.28*Math.sin(g*.006+H.phase),H.legs[1].rotation.x=-H.legs[0].rotation.x;else for(const ve of H.legs)ve.rotation.x=0}Qe.update(g,x)},{zone:_,field:Fe,game:Qe}}const zx=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],Ce=(i,e=.83,t=0)=>new ln({color:i,roughness:e,metalness:t}),L2=dr.clamp;function Ux(i,e){const t={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return t?Math.abs(Number(i.pos_x)-t.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2+t.frontOffset))<.03:!1}function Nx(i,e){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2-1.5))<.03}function rs(i,e,t,n,s,r){const o=i/2,a=e/2,h=new Kt;h.setAttribute("position",new kt([-o,r,-a,o,r,-a,o,s,a,-o,s,a,-o,n,-a,o,n,-a,o,t,a,-o,t,a],3)),h.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const u=h.toNonIndexed();return u.computeVertexNormals(),u}function z2(i,{width:e=56,depth:t=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:o}={}){var ne,Ge,Se;const a=new Ft;a.name="Exterior · recorrido del video 1–7",i.add(a);const h=e/56,u=t/38,c=b=>b*h,l=b=>b*u,f=[...r],d=[],p=[],_={blue:Ce(n),white:Ce("#ecece6"),concrete:Ce("#aaa79e"),stone:Ce("#6c706e"),yellow:Ce("#d6ad59"),steel:Ce("#adb7b9",.29,.75),black:Ce("#232e34"),red:Ce("#a53b34"),green:Ce("#78a349"),grass:Ce("#648c40"),foliage:Ce("#34633d"),leaf:Ce("#487a44"),trunk:Ce("#75634d"),glass:Ce("#253d42",.26,.3),orange:Ce("#ed783a"),bag:Ce("#40ac69"),violet:Ce("#a29dc4"),lilac:Ce("#c0badb")},v=new mi(1,1,1),m=new lr(1,1);function S(b,O,R,B,Z,ee,K,g,x=!1){const C=new je(v,g);if(C.scale.set(O,R,B),C.position.set(Z,ee,K),C.castShadow=R>.15,C.receiveShadow=!0,b.add(C),x){C.updateWorldMatrix(!0,!1);const D=new wi().setFromObject(C);f.push({x0:D.min.x,x1:D.max.x,z0:D.min.z,z1:D.max.z})}return C}function E(b,O=0,R=0,B=0){const Z=new Ft;return Z.name=b,Z.position.set(O,R,B),a.add(Z),p.push(b),Z}function y(b,O,R,B=.035,Z=_.steel){const ee=new $(...O),K=new $(...R),g=K.clone().sub(ee),x=new je(new un(B,B,g.length(),6),Z);return x.position.copy(ee.add(K).multiplyScalar(.5)),x.quaternion.setFromUnitVectors(new $(0,1,0),g.normalize()),b.add(x),x}function F(b){const O=document.createElement("canvas");O.width=O.height=256;const R=O.getContext("2d");R.fillStyle=b==="asphalt"?"#26292c":b==="road"?"#a8a9a6":b==="brick"?"#8d9290":b==="grass"?"#6f9245":b==="tile"?"#bcbeb9":"#b5b4ad",R.fillRect(0,0,256,256);let B=78;const Z=()=>(B=B*1664525+1013904223>>>0,B/4294967296);for(let K=0;K<2400;K++){const g=Z();R.fillStyle=`rgba(${g>.5?"255,255,230":"40,48,30"},.09)`,R.fillRect(Z()*256,Z()*256,1+Z()*3,1+Z()*3)}if(R.strokeStyle=b==="brick"?"#616a68":"#92948e",R.lineWidth=1,b==="brick")for(let K=-32;K<288;K+=32)for(let g=-64;g<288;g+=64)R.strokeRect(g+(K%64?32:0),K,64,32);else if(b==="tile")for(let K=0;K<4;K++)R.strokeRect(K*64,0,64,256);else if(b==="road"){R.strokeStyle="#7f817e",R.lineWidth=2,R.strokeRect(0,0,256,256),R.lineWidth=1,R.strokeStyle="#8d8f8b";for(let K=0;K<3;K++){R.beginPath();let g=Z()*256,x=Z()*256;R.moveTo(g,x);for(let C=0;C<7;C++)g+=(Z()-.5)*60,x+=(Z()-.2)*40,R.lineTo(g,x);R.stroke()}}else b!=="grass"&&b!=="asphalt"&&R.strokeRect(0,0,256,256);const ee=new In(O);return ee.colorSpace=an,ee.wrapS=ee.wrapT=Vn,b==="brick"&&(ee.center.set(.5,.5),ee.rotation=Math.PI/4),ee}const z={road:F("road"),asphalt:F("asphalt"),brick:F("brick"),concrete:F("concrete"),grass:F("grass"),tile:F("tile")},X=new Map;function U(b,O,R,B,Z,ee=0,K="concrete"){O=c(O),R=l(R),B=c(B),Z=l(Z);const g=`${K}:${B}:${Z}`;if(!X.has(g)){const C=z[K].clone(),D=K==="tile"?4:K==="brick"?2:K==="road"?6:4,N=K==="tile"?1.18:D;C.repeat.set(B/D,Z/N),X.set(g,new ln({map:C,roughness:.97}))}const x=S(a,B,.12,Z,O,ee-.06+(d.length+1)*15e-5,R,X.get(g));if(x.name=b,ee>-1.1){const C=ee-.1,D=S(a,B-.02,C+1.31,Z-.02,O,(C-1.31)/2,R,_.concrete);D.name="Relleno · "+b}return d.push({x0:O-B/2,x1:O+B/2,z0:R-Z/2,z1:R+Z/2,y:ee}),x}function T(b,O,R,B,Z,ee,K,g="#1251cb",x=0){const C=document.createElement("canvas");C.width=1024,C.height=512;const D=C.getContext("2d");D.fillStyle=g,D.fillRect(0,0,1024,512),D.fillStyle="#fff",D.textAlign="center",D.textBaseline="middle";const N=O.split(`
`);D.font=`bold ${N.length>3?49:68}px Arial`,N.forEach((Q,q)=>D.fillText(Q,512,256+(q-(N.length-1)/2)*86,970));const I=new In(C);I.colorSpace=an;const H=new je(new yn(R,B),new zn({map:I,side:rn}));return H.position.set(Z,ee,K),H.rotation.y=x,b.add(H),H}function w(b,O,R){y(b,[O[0],O[1]+1,O[2]],[R[0],R[1]+1,R[2]]);const B=Math.ceil(Math.hypot(R[0]-O[0],R[2]-O[2])/1.8);for(let Z=0;Z<=B;Z++){let ee=Z/B;const K=O.map((g,x)=>g+(R[x]-g)*ee);y(b,K,[K[0],K[1]+1,K[2]],.027)}}function j(b,O,R,B,Z,ee,K,g=0,x=!1){const C=E(b,c(O),0,l(R));C.rotation.y=g;const D=8;for(let N=0;N<D;N++){const I=(K-ee)*(N+1)/D;S(C,B,I,Z/D,0,ee+I/2,Z/2-(N+.5)*Z/D,x?_.yellow:_.stone),S(C,B,.022,.055,0,ee+I+.012,Z/2-N*Z/D-.04,_.steel)}for(const N of[-B/2+.16,0,B/2-.16])w(C,[N,ee,Z/2],[N,K,-Z/2]);d.push({x0:c(O)-B/2,x1:c(O)+B/2,z0:l(R)-Z/2,z1:l(R)+Z/2,stairs:!0,x:c(O),z:l(R),rot:g,w:B,run:Z,low:ee,high:K})}function te(b,O,R,B,Z,ee,K,g=0,x){const C=E(b,c(O),0,l(R));C.rotation.y=g;const D=new je(rs(B,Z,ee,K,x??ee-.13,x??K-.13),_.concrete);D.name="Superficie de la rampa",D.receiveShadow=!0,C.add(D);for(const N of[-1,1]){const I=N*B/2,H=new je(rs(.16,Z,ee+.69,K+.69,ee-.05,K-.05),N<0?_.blue:_.white);H.position.x=I,H.castShadow=H.receiveShadow=!0,C.add(H),w(C,[I,ee,Z/2],[I,K,-Z/2]),H.updateWorldMatrix(!0,!1);const Q=new wi().setFromObject(H);f.push({x0:Q.min.x,x1:Q.max.x,z0:Q.min.z,z1:Q.max.z})}if(x===void 0)for(let N=.18;N<Z;N+=.18){const I=ee+(K-ee)*N/Z;S(C,B,.012,.018,0,I+.012,Z/2-N,_.stone)}d.push({ramp:!0,x:c(O),z:l(R),rot:g,w:B,run:Z,low:ee,high:K})}function re(b,O,R=0,B=!1,Z=!1,ee=B?6.3:4.1){b=c(b),O=l(O);const K=E(B?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",b,R,O),g=ee,x=B?g/6.3:1;if(y(K,[0,0,0],[.13*x,g,0],B?.21*x:.15,_.trunk),y(K,[0,0,0],[.025*x,1.1*x,0],B?.22*x:.16,_.white),B)for(let C=0;C<9;C++){let D=C*Math.PI*2/9;const N=new je(m,_.leaf);N.scale.set(.46*x,.18*x,2.1*x),N.position.set(Math.sin(D)*1.2*x,g-.25*x,Math.cos(D)*1.2*x),N.rotation.set(-.25,D,0),K.add(N)}else for(let C=0;C<5;C++){let D=C*2.4;y(K,[.06,2.1,0],[Math.cos(D),g-.5,Math.sin(D)],.055,_.trunk);const N=new je(m,C%2?_.foliage:_.leaf);if(N.scale.set(1.45,.9,1.35),N.position.set(Math.cos(D)*.65,g-.2+C%2*.35,Math.sin(D)*.65),N.castShadow=!0,K.add(N),Z){const I=new je(m,Ce("#bc684c"));I.scale.set(.9,.18,.7),I.position.copy(N.position).add(new $(0,.8,0)),K.add(I)}}return f.push({x0:b-.25,x1:b+.25,z0:O-.25,z1:O+.25}),K}function ue(b,O,R,B,Z=0,ee=!1){const K=c(b),g=l(O),x=c(R),C=l(B),D=E("Jardinera elevada · piedra y césped");if(S(D,x,.45,C,K,Z-.22,g,_.stone,!0),U("Césped",b,O,R-.16,B-.16,Z+.02,"grass"),ee)for(let N=0;N<Math.ceil(R/.9);N++){const I=c(b-R/2+(N+.5)*R/Math.ceil(R/.9)),H=new je(m,_.foliage);H.scale.set(.75,.9,.72),H.position.set(I,Z+.8,g),D.add(H);for(let Q=0;Q<3;Q++){const q=new je(m,Q%2?_.violet:_.lilac);q.scale.set(.1,.08,.1),q.position.set(I+.35*Math.cos(N+Q*2),Z+1+Q*.15,g+.6),D.add(q)}}return D}function ae(b,O,R=0){const B=E("Agave",c(b),R,l(O));for(let Z=0;Z<9;Z++){const ee=Z*2.4,K=new je(new as(.11,.85,4),_.leaf);K.position.set(Math.cos(ee)*.22,.32,Math.sin(ee)*.22),K.rotation.set(Math.cos(ee)*.5,0,Math.sin(ee)*.5),B.add(K)}}function xe(b,O,R=0,B=0){const Z=E("Banca de granito oscuro",c(b),B,l(O));Z.rotation.y=R,S(Z,3.3,.16,.72,0,.47,0,_.black,!0);for(const ee of[-1.2,1.2])S(Z,.24,.4,.62,ee,.2,0,_.stone)}function Ve(b,O,R=!1){const B=E(R?"Farola doble":"Poste rojo con luminaria",c(b),-1.15,l(O));S(B,.3,.3,.3,0,.15,0,_.red),y(B,[0,0,0],[0,6,0],.065,R?_.steel:_.red);for(const Z of R?[-1,1]:[1])y(B,[0,5.5,0],[Z*.95,6.2,0],.045),S(B,.43,.09,.22,Z*1,6.2,0,_.white)}function fe(b,O,R=-1.15){const B=E("Cono naranja",c(b),R,l(O));S(B,.45,.045,.45,0,.025,0,_.orange);const Z=new je(new as(.19,.67,10),_.orange);Z.position.y=.36,B.add(Z);const ee=new je(new un(.1,.13,.11,10),_.white);ee.position.y=.4,B.add(ee)}function Pe(b,O,R,B,Z=0,ee=!1){const K=E(b,c(O),0,l(R));K.rotation.y=Z;for(let g=-B/2;g<=B/2;g+=ee?.2:.35)S(K,.035,2.45,.035,g,1.23,0,_.black);for(const g of[.2,1.2,2.4])S(K,B,.055,.065,0,g,0,_.black);for(const g of[-B/2,B/2])S(K,.12,2.65,.12,g,1.32,0,_.black);ee&&w(K,[-B/2,0,0],[B/2,0,0])}function Fe(b,O,R="#d9dfe0",B=0,Z=!1,ee=!1){const K=E(Z?"Camión de prácticas":ee?"Furgón estacionado":"Auto estacionado",c(b),-1.15,l(O));K.rotation.y=B;const g=Ce(R,.4,.25);S(K,1.85,.57,Z?5.8:4.1,0,.68,0,g,!0),S(K,1.67,ee?1.55:.82,Z?1.7:ee?3.4:2.25,0,ee?1.7:1.28,Z?1.85:-.1,g),S(K,1.52,.52,.035,0,ee?1.95:1.48,Z?2.72:ee?1.72:1.04,_.glass);for(const x of[-1,1]){S(K,.03,.49,Z?1.38:1.9,x*.85,1.45,Z?1.85:-.1,_.glass);for(const C of[-1.36,1.36]){const D=new je(new un(.35,.35,.18,12),_.black);D.rotation.z=Math.PI/2,D.position.set(x*.91,.36,C),K.add(D)}S(K,.39,.15,.04,x*.55,.75,Z?2.93:2.07,_.white)}if(Z){S(K,1.88,.16,4,0,1.02,-.9,_.stone);for(const x of[-2.7,-.9,.8])S(K,1.85,.43,.07,0,1.3,x,_.white)}}U("Suelo general",4,0,144,112,-1.3),U("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),U("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),U("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const Ke=s?s.westX/h:-29;U("Plaza de las zonas de seguridad 3 y 4",(Ke-49)/2,0,Ke+49,46,0),U("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),o||U("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),U("Vereda junto a talleres",0,-30.1,88,2.2,-.96),U("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),U("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const Ue=-34.4,qe=E("Acceso 2 · muro azul y escalinata"),ct=E("Vía lateral y jardines R21");ct.userData.photoReference="CAFETERIA-R13",ct.userData.visualRevision="SIDE-ROAD-R21";const ze={wallStart:-17.45,wallEnd:23.5,wallZ:21.2,walkZ:22.2,walkWidth:1.45,walkY:-.96};{const b=Ce("#16417d",.89),O=Ce("#a39f94",.96),R=Ce("#c8a34c",.93),B=Ce("#525858",.97),Z=Ce("#a3abad",.42,.6);b.userData.senatiSurface="concrete",O.userData.senatiSurface="concrete",Z.userData.senatiSurface="metal";const{wallStart:ee,wallEnd:K,wallZ:g,walkY:x}=ze,C=S(qe,c(K-ee),1.9,l(.29),c((ee+K)/2),-.2,l(g),b,!0);C.name="Muro azul longitudinal junto a pirámide";const D=S(qe,c(K-ee),.065,l(.35),c((ee+K)/2),.785,l(g),b);D.name="Coronación del muro azul";const N=document.createElement("canvas");N.width=N.height=256;const I=N.getContext("2d");I.fillStyle="#5d6563",I.fillRect(0,0,256,256);for(let ve=-2;ve<18;ve++)for(let Me=-2;Me<18;Me++){const ke=((ve-Me)%4+4)%4;if(ke!==0&&ke!==3)continue;const He=129+(ve*17+Me*31+1e3)%22;I.fillStyle="rgb("+He+","+(He+3)+","+(He+1)+")",I.fillRect(ve*16+1,Me*16+1,(ke===0?32:16)-2,(ke===0?16:32)-2)}const H=new In(N);H.colorSpace=an,H.wrapS=H.wrapT=Vn,H.repeat.set(c(K-ee)/1.7,l(ze.walkWidth)/1.7),H.rotation=Math.PI/4;const Q=U("Vereda adoquinada de la pista",(ee+K)/2,ze.walkZ,K-ee,ze.walkWidth,x,"brick");Q.material=new ln({map:H,roughness:.96}),Q.material.userData.senatiSurface="concrete";for(let ve=ee;ve<K;ve+=2.4){const Me=Math.min(2.4,K-ve),ke=S(ct,c(Me),.18,l(.13),c(ve+Me/2),-1.055,l(ze.walkZ+ze.walkWidth/2),Math.round((ve-ee)/2.4)%4===0?R:O);ke.name="Bordillo lateral de concreto"}for(const ve of[-13.4,-3.5,6.1,15.7]){const Me=S(ct,.48,.012,.43,c(ve),x+.012,l(22.13),B);Me.name="Registro técnico vereda R21";for(let ke=0;ke<6;ke++)S(ct,.018,.01,.37,c(ve)+(ke-2.5)*.066,x+.022,l(22.13),Z)}const q=E("Seto recortado junto al muro azul");q.userData.photoReference="CAFETERIA-R13";for(const[ve,Me]of[[-2.2,3.1],[8.9,2.2],[19.2,3],[29,3]]){const ke=S(q,c(Me),.42,l(.55),c(ve),-.78,l(33.05),_.foliage,!0);ke.name="Seto bajo jardín académico"}for(const ve of[-2,10,22,33])re(ve/h,33.2/u,-.96,!1,!1,5.4);for(const ve of[4,16,28]){const Me=E("Palma cica",ve,-.96,34.4);for(let ke=0;ke<10;ke++){const He=ke*Math.PI*2/10,Rt=new je(new as(.09,1.5,4),_.leaf);Rt.position.set(Math.cos(He)*.5,.8,Math.sin(He)*.5),Rt.rotation.set(Math.sin(He)*1,0,Math.cos(He)*1),Me.add(Rt)}S(Me,.14,.8,.14,0,.4,0,_.trunk)}}o||U("Terraza trasera",32.3/h,0,3.9/h,59/u,0,"concrete"),S(a,c(87),.18,.16,0,-1.08,l(31.6),_.yellow);for(const b of[-28.2,-22.55])S(a,c(89),.16,.14,0,-1.08,l(b),_.yellow);const ce=E("Patio de circulación y corredores R20");ce.userData.photoReference="CAFETERIA-R13",ce.userData.visualRevision="CIRCULATION-R20";{let D=function($e,be,me,Re,M,P,W,k,L=!1){const Y=S(ce,c(be),me,l(Re),c(M),P,l(W),k,L);return Y.name=$e,Y},N=function($e,be,me=.035,Re=K){return y(ce,[c($e[0]),$e[1],l($e[2])],[c(be[0]),be[1],l(be[2])],me,Re)},I=function($e,be,me,Re){const M=new Ft;M.name=$e,M.position.set(c(be),-1.15,l(me)),M.userData.campusAction={kind:"info",title:$e,body:Re,range:1.5,priority:-2},ce.add(M)},Me=function($e,be,me,Re){const M=E($e,c(be),0,l(24.8));M.userData.photoReference="CAFETERIA-R13",M.userData.circulationR20=!0;const P=c(me),W=l(ve),k=(q-Q)/H;for(let L=0;L<H;L++){const Y=(L+1)*k,de=S(M,P,Y,W/H,0,Q+Y/2,W/2-(L+.5)*W/H,B);de.name="Peldaño R20 "+(L+1);const ie=S(M,P,.012,.025,0,Q+Y+.006,W/2-L*W/H-.021,K);ie.name="Nariz de peldaño"}d.push({stairs:!0,stepCount:H,x:c(be),z:l(24.8),rot:0,w:P,run:W,low:Q,high:q});for(const L of[-1,1]){const Y=L*(P/2+.07),de=c(be)+Y,ie=Re?.82:.12,ge=new je(rs(Re?.24:.14,W,Q+ie,q+ie,-1.3,-1.3),Re?Ce("#153a74",.94):B);ge.name="Protección lateral inclinada R20",ge.position.x=Y,ge.castShadow=ge.receiveShadow=!0,M.add(ge),w(M,[Y,Q,W/2],[Y,q,-W/2]),Re&&(y(M,[Y,Q+ie,W/2],[Y,q+ie,-W/2],.045,K),y(M,[Y-L*.145,Q+.65,W/2],[Y-L*.145,q+.65,-W/2],.035,K)),f.push({x0:de-(Re?.12:.075),x1:de+(Re?.12:.075),z0:l(23),z1:l(26.6)})}return M},dt=function($e,be,me,Re,M,P){const W=E($e,c(be),ke,l(me));W.userData.photoReference="CAFETERIA-R13",y(W,[0,0,0],[.22,Re*.58,.1],.16,x),y(W,[.22,Re*.58,.1],[.65,Re*.88,.12],.105,x);const k=new Ft;k.position.set(.3,Re*.7,0),k.userData.photoReference="CAFETERIA-R13",W.add(k),ye.push(k);for(let Y=0;Y<7;Y++){const de=Y*2.399963,ie=Math.cos(de),ge=Math.sin(de);y(W,[.18,Re*.43,0],[ie*M*.72,Re*.84,ge*M*.58],.045,x)}const L=new Sn(m,C,78);L.name="Follaje irregular R20";for(let Y=0;Y<78;Y++){const de=Y*2.399963,ie=M*Math.sqrt((Y+.5)/78);et.position.set(Math.cos(de)*ie,Re*.16+Math.sin(Y*1.9)*.38,Math.sin(de)*ie*.77);const ge=.27+Y%5*.065;et.scale.set(ge*1.6,ge*.72,ge*1.25),et.rotation.set(Y*.22,de,0),et.updateMatrix(),L.setMatrixAt(Y,et.matrix)}L.instanceMatrix.needsUpdate=!0,L.computeBoundingSphere(),L.castShadow=!0,k.add(L);{const Y=new Sn(m,ft,33);for(let de=0;de<33;de++){const ie=de*2.399963,ge=M*.9*Math.sqrt((de+.5)/33);et.position.set(Math.cos(ie)*ge,Re*.16+.42+Math.sin(de)*.19,Math.sin(ie)*ge*.7),et.scale.set(.18,.13,.2),et.updateMatrix(),Y.setMatrixAt(de,et.matrix)}Y.instanceMatrix.needsUpdate=!0,Y.computeBoundingSphere(),k.add(Y)}return f.push({x0:c(be)-.24,x1:c(be)+.24,z0:l(me)-.24,z1:l(me)+.24}),W};const b=Ce("#12468e",.94),O=Ce("#16365d",.91),R=Ce("#cbc7ba",.96),B=Ce("#a29e94",.95);Ce("#87393e",.92);const Z=Ce("#263238",.89),ee=Ce("#d1a249",.88),K=Ce("#b3b9b9",.37,.65),g=Ce("#79674e",.97),x=Ce("#736047",.96),C=Ce("#3e6237",.96);for(const $e of[b,R,B])$e.userData.senatiSurface="concrete";K.userData.senatiSurface="metal",U("Corredor inferior R20 · pavimento",-39.3,32.65,19.4,12.1,-1.15,"road"),U("Descanso inferior derecho R20",-47.05,27.35,3.8,1.5,-1.15,"road");const H=8,Q=-1.15,q=0,ve=3.6;Me("Escalinata amarilla del inicio",Ue,5.8,!0),Me("Escalera central del patio R20",-40.9,3.6,!1),Me("Escalera junto a Administración R20",-46.3,2.5,!1);for(const[$e,be]of[[-49,-47.72],[-44.88,-42.84],[-38.96,-37.44],[-31.34,-30.3]]){D("Borde macizo del patio superior",be-$e,.18,.18,($e+be)/2,.09,23,b,!0),N([$e,.94,23],[be,.94,23],.035);for(const me of[$e,be])N([me,.08,23],[me,.94,23],.028)}const ke=-1.15,He=2.12,Rt=32.1,Ht=37.75;D("Losa superior terraza R20",19.4,.24,5.9,-39.3,He-.12,34.95,B),D("Viga azul longitudinal continua",19.5,.48,.33,-39.3,He-.34,Rt,b);for(const $e of[-48.85,-44.5,-40.2,-35.9,-31.65,-29.7])D("Columna azul corredor inferior",.24,He-ke-.3,.26,$e,(He+ke-.3)/2,Rt,b,!0);for(const[$e,be]of[[-43.25,-40.85],[-39.55,-37.35],[-36.05,-33.85],[-32.55,-29.65]]){const me=($e+be)/2,Re=be-$e;D("Muro modular de bloques claros",Re,2.26,.24,me,ke+1.13,35.7,_.white,!0),D("Franja inferior azul oscuro",Re,.62,.07,me,ke+.31,35.55,O);for(let P=ke+.72,W=0;P<ke+2.2;P+=.2,W++){D("Junta horizontal de bloques",Re,.012,.012,me,P,35.5,B);for(let k=$e+.18+W%2*.2;k<be-.08;k+=.4)D("Junta vertical de ladrillo",.012,.19,.012,k,P+.095,35.5,B)}D("Ventana horizontal bajo cubierta",Re,.36,.065,me,1.43,35.52,Z);const M=T(ce,`INFORMACIÓN
AVISOS`,c(Math.min(1.3,Re-.2)),.6,c(me),ke+1.48,l(35.48),"#813e43");M.name="Panel informativo corredor R20"}for(const $e of[-40.2,-36.7,-33.2])D("Dintel de acceso modular",1.24,.38,.24,$e,1.3,35.7,O),D("Marco lateral de acceso",.09,2.18,.12,$e-.57,ke+1.09,35.56,Z),D("Marco lateral de acceso",.09,2.18,.12,$e+.57,ke+1.09,35.56,Z),D("Hoja azul de puerta académica abierta",.075,2.08,.98,$e+.53,ke+1.04,36.23,O,!0);D("Límite posterior del pabellón",13.9,2.95,.24,-36.55,ke+1.475,Ht,R,!0);for(const $e of[-48.9,-44.6])for(const be of[34.9,37.55])D("Columna del pasadizo abierto derecho",.15,2.92,.16,$e,ke+1.46,be,Z,!0);for(const $e of[-46.65,-42,-37.7,-33.4])D("Luminaria bajo corredor",.72,.045,.18,$e,1.84,33.25,_.white);for(const $e of[32.03,37.87]){for(let be=-48.9;be<=-29.65;be+=1.6)N([be,He,$e],[be,He+1.03,$e],.027);for(const be of[.26,.57,1.02])N([-48.9,He+be,$e],[-29.65,He+be,$e],.028)}for(const $e of[-48.9]){for(const be of[32.03,34,36,37.87])N([$e,He,be],[$e,He+1.03,be],.027);for(const be of[.26,.57,1.02])N([$e,He+be,32.03],[$e,He+be,37.87],.028)}D("Caseta técnica blanca de terraza",3.25,1.35,1.95,-39.5,He+.675,36.25,R),D("Cubierta de caseta técnica",3.45,.12,2.12,-39.5,He+1.41,36.25,Z);for(const $e of[-40.2,-38.8])D("Conducto de ventilación",.24,.68,.24,$e,He+1.67,36.25,K);const Lt=new un(.065,.079,.73,12),gt=[-47.85,-44.2,-42.85,-38.8,-37.6,-35.7,-33.9,-31.8,-30.2];for(const $e of gt){const be=new je(Lt,ee);be.name="Bolardo amarillo R20",be.position.set(c($e),ke+.365,l(30.45)),be.castShadow=!0,ce.add(be),f.push({x0:c($e)-.08,x1:c($e)+.08,z0:l(30.45)-.08,z1:l(30.45)+.08})}const ye=[],et=new on,ft=Ce("#bd542d",.93);for(const[$e,be,me,Re]of[[-37.8,30.95,1.05,.85]])D("Jardinera inferior de concreto",me,.22,Re,$e,ke+.11,be,R,!0),D("Tierra jardinera inferior",me-.14,.025,Re-.14,$e,ke+.23,be,g);dt("Árbol florido de circulación R20",-37.8,30.95,4.1,2.2);for(const[$e,be,me,Re]of[[-43.3,21.9,1.35,.8],[-44.7,22.4,.85,.85],[-42,20.7,1.1,.65]])D("Reparación de pavimento patio superior",me,.012,Re,$e,.017,be,B);D("Marco de registro técnico R20",.74,.012,.56,-43.3,.024,21.9,Z),D("Tapa de registro técnico R20",.66,.012,.48,-43.3,.032,21.9,R),I("Panel de circulación académica",-41,34.6,"Corredor inferior del campus. Las conexiones de la terraza superior se mantienen pendientes de referencia fotográfica."),I("Información de seguridad del desnivel",-45,31.35,"Utiliza las escaleras y pasamanos. Los bolardos separan las áreas de circulación.");const Xe=E("NPC corredor inferior R20",c(-39),ke,l(33.55));Xe.userData.photoReference="CAFETERIA-R13";const tt=Ce("#ba9073",.9);S(Xe,.38,.51,.23,0,1.09,0,b);const bt=new je(new ri(.16,12,8),tt);bt.position.y=1.5,Xe.add(bt);const wt=[];for(const $e of[-1,1]){const be=new Ft;be.position.set($e*.105,.85,0),be.userData.photoReference="CAFETERIA-R13",Xe.add(be),S(be,.16,.72,.18,0,-.36,0,Z),S(be,.18,.1,.24,0,-.76,.04,Z),wt.push(be),S(Xe,.12,.43,.13,$e*.25,1.07,0,tt)}ce.userData.animate=$e=>{const be=$e*.001;Xe.position.x=c(-39+2.2*Math.sin(be*.36)),Xe.rotation.y=Math.cos(be*.36)>0?Math.PI/2:-Math.PI/2,wt[0].rotation.x=.32*Math.sin(be*6),wt[1].rotation.x=-wt[0].rotation.x;for(let me=0;me<ye.length;me++)ye[me].rotation.z=.015*Math.sin(be*1.2+me)}}for(let b=0;b<8;b++)S(a,c(.45),.012,l(4.8),c(Ue+b*.75-2.625),-1.135,l(29),_.white);for(const b of[-8,14])for(let O=0;O<8;O++){const R=S(ct,c(2.6),.008,l(.43),c(b),-1.138,l(24.25+O*.83),_.white);R.name="Paso peatonal lateral R21"}const le=-29,Ne=-18.8,_e=24.35;te("Rampa junto al acceso 2",(le+Ne)/2,_e,l(2.2),c(Ne-le),-1.15,0,Math.PI/2,-1.27),U("Descanso inferior de la rampa frontal",Ne+.9,_e,1.8,2.2,-1.15),S(qe,c(2.3),1.03,l(3.25),c(le-1.15),-.635,l(23.825),_.concrete),U("Descanso superior de la rampa frontal",le-1.15,23.825,2.3,3.25,0,"brick"),S(qe,c(2.3),.69,.16,c(le-1.15),.345,l(25.45),_.blue,!0);for(const b of[8,-8]){const O=E("Zona de seguridad circular",c(-39),.022,l(b)),R=new je(new cr(4.3,64),Ce("#83b3a2"));R.rotation.x=-Math.PI/2,O.add(R);const B=new je(new xr(4.25,4.36,64),_.yellow);B.rotation.x=-Math.PI/2,B.position.y=.005,O.add(B);const Z=T(O,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");Z.rotation.x=-Math.PI/2}for(const b of[12,-13]){const O=ue(-30.1,b,3.4,5.8,0);ae(-30.5,b-1),ae(-29.4,b+1),re(-30,b,0),xe(-32.9,b,Math.PI/2),T(O,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,c(-28.25),2,l(b),"#147faa",-Math.PI/2)}if(s){const{westX:b,blueX:O,recessStart:R,recessEnd:B,blueStart:Z,doorX:ee,doorZ:K,halfWidth:g}=s,x=c(-31.8),C=ee-x;U("Atrio de concreto de la entrada",(x+ee)/(2*h),(R+B)/(2*u),C/h,(B-R)/u,0,"concrete");const D=c(3.6);U("Losetas grises bajo el pórtico",(ee-D/2)/h,K/u,D/h,(2*g+.36)/u,0,"tile");const N=E("Borde amarillo y rejilla frente al acceso");S(N,.065,.016,l(2.55),ee-c(2.5),.016,K,_.yellow);const I=b-c(1.6);S(N,.58,.018,2*g+.17,I,.014,K,_.stone);for(let Rt=0;Rt<9;Rt++)S(N,.021,.008,2*g+.11,I-.25+Rt*.062,.026,K,_.black);const H=.18,Q=b-c(2.6),q=K-g-.55,ve=Z-.05,Me=(Rt,Ht,Lt,gt,ye)=>U(Rt,(Ht+Lt)/(2*h),(gt+ye)/(2*u),(Lt-Ht)/h,(ye-gt)/u,H,"concrete");Me("Vereda elevada izquierda",Q,b,-l(19),q),Me("Vereda elevada derecha",Q,b,ve,l(19)),Me("Vereda elevada bajo el pórtico",b,O,ve,B);for(const[Rt,Ht]of[[-l(19),q],[ve,l(19)]])S(a,.18,H+.012,Ht-Rt,Q+.07,(H+.012)/2,(Rt+Ht)/2,_.yellow);for(const Rt of[q,ve])S(a,b-Q,.02,.12,(b+Q)/2,H+.008,Rt,_.yellow);const ke=(O-c(.75))/h,He=(Z+(B-Z)*.57)/u;ue(ke,He,1.1,2.3,H),re(ke,He,H,!0,!1,2.68),ae(ke-.2,He+.72,H);for(const Rt of[.34,.82])xe((b-c(.75))/h,(Z+(B-Z)*Rt)/u,Math.PI/2,H)}{let q=function(se,we,nt,at,oe,Le,Je,St,Ut=!1){const Ot=S(b,c(we),nt,l(at),c(oe),Le,l(Je),St,Ut);return Ot.name=se,Ot},ve=function(se,we,nt,at,oe,Le){const Je=at-nt,St=Le-oe,Ut=(nt+at)/2,Ot=(oe+Le)/2;q(se,.028,St,Je,we,Ot,Ut,N,!0);for(const Xt of[nt,at])q("Montante de mampara",.075,St+.06,.065,we+.018,Ot,Xt,ee);for(const Xt of[oe,Le])q("Marco horizontal",.075,.065,Je,we+.018,Xt,Ut,ee);q("Travesaño negro superior",.06,.048,Je,we+.026,Le-.56,Ut,ee);for(const Xt of[1.1,1.29])q("Franja ámbar del vidrio",.014,.064,Je-.1,we+.029,Xt,Ut,g)},It=function(se,we,nt,at,oe,Le,Je,St,Ut=!1){return q(se,de(at-we),Le,ie(oe-nt),L((we+at)/2),Je,Y((nt+oe)/2),St,Ut)},xt=function(se,we,nt,at,oe){const Le=new Ft;return Le.name=se,Le.position.set(c(we),nt,l(at)),Le.userData.campusAction=oe,b.add(Le),Le},Te=function(se,we,nt,at){return xt(se,L(we),0,Y(nt),at)},Tn=function(se,we,nt,at){const oe=new Sn(we,nt,at.length);oe.name=se;for(let Le=0;Le<at.length;Le++){const[Je,St,Ut,Ot,Xt,$t]=at[Le];qt.position.set(c(Je),St,l(Ut)),qt.scale.set(c(Ot),Xt,l($t)),qt.rotation.set(0,0,0),qt.updateMatrix(),oe.setMatrixAt(Le,qt.matrix)}return oe.instanceMatrix.needsUpdate=!0,oe.computeBoundingSphere(),oe.castShadow=oe.receiveShadow=!0,b.add(oe),oe},Et=function(se,we,nt,at,oe,Le){const Je=new je(we,nt);return Je.name=se,Je.position.set(c(at),oe,l(Le)),Je.castShadow=Je.receiveShadow=!0,b.add(Je),Je},Vt=function(se,we,nt=!1){q("Mesa rectangular de cafetería",.72,.065,1.12,se,.76,we,nt?D:B);for(const Le of[-.27,.27])for(const Je of[-.46,.46])q("Pata metálica de mesa",.045,.72,.045,se+Le,.36,we+Je,ee);const at=c(-52+se),oe=l(3+we);f.push({x0:at-.46,x1:at+.46,z0:oe-.46,z1:oe+.46});for(const Le of[-1,1]){q("Asiento de silla",.38,.09,.38,se+.74*Le,.45,we,D),xt("Asiento cafetería",se+.74*Le,0,we,{kind:"bench",title:"Sentarse · silla de cafetería",seatTop:.495,yaw:Le>0?Math.PI/2:-Math.PI/2,range:1.2,priority:-1}),q("Respaldo de silla",.065,.37,.39,se+.93*Le,.68,we,D);for(const Je of[-.14,.14])for(const St of[-.14,.14])q("Pata de silla",.032,.43,.032,se+.74*Le+Je,.22,we+St,ee)}},tn=function(se,we,nt,at,oe){q(se,at,.36,oe,we,.23,nt,C,!0),q("Base rojiza de banca",at+.025,.08,oe+.025,we,.04,nt,x),q("Coronación rojiza de banca",at+.09,.075,oe+.09,we,.4125,nt,x)};const b=E("Cafetería y caseta técnica",c(-52),0,l(3));b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="CAFE-R18",b.userData.interiorRevision="CAFE-INTERIOR-R27";const O=Ce("#123b79",.96),R=Ce("#103366",.92),B=Ce("#898276",.96),Z=Ce("#b7b7ac",.87),ee=Ce("#242b30",.43,.52),K=Ce("#bfc4c5",.3,.72),g=Ce("#ce8d36",.57),x=Ce("#843f36",.8),C=Ce("#a39c90",.96),D=Ce("#bda078",.82);D.name="Madera cafetería",D.userData.senatiSurface="wood";const N=new jn({color:"#a9c1bf",metalness:0,roughness:.21,transparent:!0,opacity:.24,depthWrite:!1,side:rn,envMapIntensity:.8,clearcoat:.25});N.userData.senatiAuthored=!0;const I=Ce("#eeebe0",.9),H=Ce("#535753",.88),Q=new ln({color:"#f0e5c7",emissive:"#fff0c8",emissiveIntensity:.65,roughness:.7});B.userData.senatiSurface="concrete",O.userData.senatiSurface="concrete",ee.userData.senatiSurface="metal",C.userData.senatiSurface="concrete",U("Cafetería · piso y paso lateral",-52,3,7.6,12.2,0,"road"),U("Cafetería · ampliación de planta R25",-54.575,2.05,9.95,7.96,0,"road"),U("Cafetería · terraza de concreto",-50.5,-5.65,10.1,6.5,0,"tile"),U("Salida posterior pasadizo R17",-55.05,7.55,1.75,2.3,0,"road"),U("Conexión posterior al patio R17",-54.8,9.18,1.95,1.05,0,"road"),q("Muro superior rugoso del edificio lateral",5.9,2.75,.34,-.55,6.5,5.68,B),q("Canto superior del edificio lateral",5.9,.25,.62,-.55,7.94,5.62,B);for(const se of[-2.95,-.85,1.25,2.35])q("Pilar estructural izquierdo",.24,2.65,.48,se,6.47,5.42,B),q("Viga estructural izquierda",1.72,.2,.36,se+.62,5.44,5.4,B);for(const se of[-1.9,.2,1.85])q("Vano oscuro retranqueado nivel superior",1.32,1.54,.055,se,6.55,5.48,H);q("Techo bajo continuo del pasadizo",5.75,.16,2.25,-.38,2.8,4.39,Z);for(const se of[-2.25,-.65,.95])q("Luz del pasadizo",.28,.035,.46,se,2.7,4.36,Q);const Me=Ce("#a7282b",.78,.15);for(const se of[1.75,2.15]){y(b,[c(se),.1,l(5.31)],[c(se),2.68,l(5.31)],.055,Me);for(const we of[.55,1.75,2.45])q("Abrazadera contra incendios",.15,.085,.12,se,we,5.31,Me)}q("Gabinete rojo pasadizo",.48,.83,.19,1.25,1.15,5.3,Me),q("Visor gabinete pasadizo",.31,.55,.025,1.25,1.15,5.19,N);const ke=T(b,`INFORMACIÓN
SEGURIDAD`,c(1),.68,c(.05),1.85,l(5.36),"#245184",Math.PI);ke.name="Panel de avisos del pasadizo",q("Muro posterior de cafetería",.18,3.15,8.1,-7.64,1.575,-.95,H,!0),q("Muro lateral derecho azul",10.1,3.15,.18,-2.66,1.575,-5.03,O,!0),q("Muro lateral del salón hacia pasillo",10.1,3.15,.18,-2.66,1.575,3.12,R,!0),q("Muro alto del corredor izquierdo",5,5.15,.3,-.05,2.575,5.65,B,!0),q("Zócalo azul del corredor",5.05,1.05,.34,-.05,.525,5.46,O);for(const se of[-1.65,-.1,1.45]){q("Ventana lateral del corredor",1.25,1.34,.06,se,1.83,5.44,N);for(const we of[se-.625,se+.625])q("Marco lateral del corredor",.065,1.44,.085,we,1.83,5.39,ee);for(const we of[1.16,2.5])q("Marco horizontal lateral",1.28,.065,.085,se,we,5.39,ee)}const He=-4.93+406*7.96/642,Rt=.83,Ht=2.32;for(const[se,[we,nt]]of[[-4.88,-3.45],[-3.39,He-Rt-.08],[He+Rt+.08,1.88],[1.94,3]].entries())ve("Mampara cafetería "+(se+1),2.42,we,nt,.09,2.77);q("Jamba azul central",.18,2.91,.14,2.44,1.455,He-Rt-.07,O,!0),q("Inserto beige vertical de columna",.035,1.58,.1,2.545,1.25,He-Rt-.07,B),q("Jamba azul derecha",.27,2.91,.32,2.44,1.455,-5.02,O,!0),q("Jamba secundaria de acceso",.18,2.91,.14,2.44,1.455,He+Rt+.07,O,!0),q("Jamba azul izquierda del acceso",.28,2.91,.24,2.44,1.455,3.11,O,!0);const Lt=[];for(const se of[-1,1]){const we=new Ft;we.name="Puerta corredera de acceso "+se,we.userData.photoReference="CAFETERIA-R13",b.add(we);const nt=He+se*.43;S(we,c(.045),2.5,l(.83),0,1.28,0,N);for(const at of[-.415,.415])S(we,c(.085),2.59,l(.048),0,1.29,l(at),ee);for(const at of[.035,2.54])S(we,c(.085),.065,l(.86),0,at,0,ee);for(const at of[1.1,1.29])S(we,c(.052),.058,l(.77),0,at,0,g);S(we,c(.12),.38,.045,c(.04),1.22,l(-se*.31),K),we.position.set(c(2.32),0,l(nt+se*.83)),Lt.push({g:we,z:nt,side:se})}const gt={x0:c(-52+Ht-.05),x1:c(-52+Ht+.05),z0:l(3+He-Rt-.06),z1:l(3+He+Rt+.06)};let ye=1,et=null,ft=!1;b.userData.updateDoors=(se,we)=>{var oe;const nt=!we||(we.floor===void 0||we.floor===0)&&Math.hypot((we.x-c(-49.68))/h,(we.z-l(3+He))/u)<2.05||!!((oe=we==null?void 0:we.peers)!=null&&oe.some(Le=>Le.floor===0&&Math.hypot((Le.x-c(-49.68))/h,(Le.z-l(3+He))/u)<2.05)),at=et===null?.03:Math.max(0,Math.min(.08,(se-et)/1e3));et=se,ye=dr.clamp(ye+(nt?1:-1)*at*2.7,0,1);for(const{g:Le,z:Je,side:St}of Lt)Le.position.z=l(Je+St*.83*ye);if(nt&&ft){const Le=f.indexOf(gt);Le>=0&&f.splice(Le,1),ft=!1}else!nt&&ye<.03&&!ft&&(f.push(gt),ft=!0)},q("Carril superior puertas",.14,.075,3.24,2.31,2.67,He,ee),q("Dintel de acceso",.16,.12,1.68,2.46,2.8,He,ee),q("Umbral sin desnivel",.48,.024,1.55,2.43,.012,He,K),q("Marquesina azul frontal",.68,.78,10.55,2.69,3.1,.19,O),q("Techo y volado de cafetería",5.83,.2,10.66,.04,3.43,.19,R),q("Extensión posterior de cubierta R25",5.02,.2,8.28,-5.32,3.43,-.95,R),q("Sofito claro del volado",.94,.12,10.46,2.5,2.71,.19,Z),q("Remate superior azul",.73,.075,10.59,2.69,3.53,.19,R);for(const se of[-4.77,4.72])q("Luminaria exterior de marquesina",.19,.29,.38,3.09,3.23,se,B),q("Difusor luminaria exterior",.05,.2,.29,3.2,3.22,se,Q);for(const se of[-4.15,-2.1,.15,2.12,4.35])q("Luminaria bajo marquesina",.32,.035,.48,2.53,2.63,se,Q);const dt=document.createElement("canvas");dt.width=2048,dt.height=192;const Xe=dt.getContext("2d");Xe.clearRect(0,0,2048,192),Xe.textAlign="center",Xe.textBaseline="middle",Xe.font="700 126px Arial",Xe.lineJoin="round",Xe.lineWidth=8,Xe.strokeStyle="#102346",Xe.fillStyle="#e6e2d5",Xe.strokeText("CAFETERÍA",760,100,900),Xe.fillText("CAFETERÍA",760,96,900);const tt=1300,bt=96,wt=69;Xe.beginPath();for(let se=0;se<6;se++){const we=se*Math.PI/3,nt=tt+wt*Math.cos(we),at=bt+wt*Math.sin(we);se?Xe.lineTo(nt,at):Xe.moveTo(nt,at)}Xe.closePath(),Xe.fill(),Xe.strokeStyle="#17396d",Xe.lineWidth=14,Xe.lineCap="square",Xe.beginPath(),Xe.moveTo(tt+wt*.45,bt-wt*.34),Xe.lineTo(tt-wt*.3,bt-wt*.34),Xe.lineTo(tt-wt*.42,bt-wt*.05),Xe.lineTo(tt+wt*.42,bt+wt*.05),Xe.lineTo(tt+wt*.3,bt+wt*.34),Xe.lineTo(tt-wt*.45,bt+wt*.34),Xe.stroke(),Xe.font="700 108px Arial",Xe.fillStyle="#e6e2d5",Xe.strokeStyle="#102346",Xe.lineWidth=7,Xe.strokeText("SENATI",1660,100,620),Xe.fillText("SENATI",1660,96,620);const $e=new In(dt);$e.colorSpace=an;const be=new je(new yn(l(10.2),.64),new ln({map:$e,transparent:!0,depthWrite:!1,alphaTest:.08,roughness:.56,metalness:.35}));be.name="Letrero CAFETERÍA · isotipo · SENATI",be.position.set(c(3.043),3.1,l(.19)),be.rotation.y=Math.PI/2,b.add(be);const me=document.createElement("canvas");me.width=512,me.height=48;const Re=me.getContext("2d");Re.drawImage(dt,0,0,512,48);const M=(ne=Re.getImageData(0,0,512,48))==null?void 0:ne.data;if(M){let Le=function(Je,St,Ut,Ot){const Xt=[Je,St,0],$t=[Ut,Ot,0],On=[Ut,Ot,-at],Zn=[Je,St,-at];se.push(...Xt,...$t,...On,...Xt,...On,...Zn)};const se=[],we=l(10.2)/512,nt=.64/48,at=c(.055),oe=(Je,St)=>Je>=0&&Je<512&&St>=0&&St<48&&M[(St*512+Je)*4+3]>110;for(let Je=0;Je<48;Je++)for(let St=0;St<512;St++)if(oe(St,Je)){const Ut=St*we-l(10.2)/2,Ot=Ut+we,Xt=.32-Je*nt,$t=Xt-nt;oe(St-1,Je)||Le(Ut,$t,Ut,Xt),oe(St+1,Je)||Le(Ot,Xt,Ot,$t),oe(St,Je-1)||Le(Ut,Xt,Ot,Xt),oe(St,Je+1)||Le(Ot,$t,Ut,$t)}if(se.length){const Je=new Kt;Je.setAttribute("position",new kt(se,3)),Je.computeVertexNormals();const St=new je(Je,new ln({color:"#c7c5bb",roughness:.65,side:rn}));St.name="Relieve tridimensional de letras cafetería",St.position.copy(be.position),St.position.x+=at,St.rotation.y=Math.PI/2,St.castShadow=!0,b.add(St),be.position.x+=at+.002}}for(const se of[-3.15,-.05]){const we=q("Cubierta inclinada posterior",4.25,.12,3.2,-.62,4.02,se,R);we.rotation.x=.27;const nt=new Ei;nt.moveTo(-l(1.55),0),nt.lineTo(l(1.55),0),nt.lineTo(l(1.55),.84),nt.closePath();const at=new je(new Yi(nt,{depth:c(.1),bevelEnabled:!1}),B);at.rotation.y=Math.PI/2,at.position.set(c(1.48),3.48,l(se)),b.add(at),at.name="Tímpano metálico de cubierta";for(let Le=0;Le<15;Le++){const Je=-1.45+Le*.2,St=(1.55-Je)*.27;q("Nervadura de tímpano",.035,St,.038,1.59,3.48+St/2,se+Je,ee)}const oe=q("Remate azul de cubierta",.14,.13,3.25,1.57,4.02,se,O);oe.rotation.x=.27}const P=b.children.length,W=f.length,k={width:9.95,depth:7.96,xMin:-7.55,xMax:2.4,zMin:-4.93,zMax:3.03,reference:{left:34,right:838,top:4,bottom:646},stoolCount:6,entranceZ:He};b.userData.interiorDimensions=k;const L=se=>k.xMin+(se-34)*k.width/804,Y=se=>k.zMax-(se-4)*k.depth/642,de=se=>se*k.width/804,ie=se=>se*k.depth/642,ge=Ce("#625b56",.94),it=Ce("#e2e2dc",.86),Ye=Ce("#202020",.25,.1),lt=Ce("#424542",.78),ot=Ce("#c5a476",.67),ut=Ce("#aeb6b7",.36,.63),Mt=Ce("#303331",.71,.28),st=Ce("#a53235",.72),Pt=new ln({color:"#f3f4ef",emissive:"#ffffff",emissiveIntensity:1.4,roughness:.55}),ht=new jn({color:"#a8bdc3",roughness:.15,transparent:!0,opacity:.25,depthWrite:!1,side:rn,clearcoat:.45});Ye.userData.senatiAuthored=!0,ht.userData.senatiAuthored=!0,ut.userData.senatiSurface="metal",ot.userData.senatiSurface="wood",q("Revestimiento interior posterior",.035,2.9,7.96,-7.525,1.45,-.95,ge);for(const se of[-4.925,3.015])q("Revestimiento interior lateral",9.95,2.9,.035,-2.575,1.45,se,ge);q("Cielo raso blanco cafetería",9.95,.09,7.96,-2.575,2.98,-.95,it);const pt=document.createElement("canvas");pt.width=pt.height=256;const rt=pt.getContext("2d");rt.fillStyle="#bebdb5",rt.fillRect(0,0,256,256),rt.strokeStyle="#96958e",rt.lineWidth=2,rt.strokeRect(1,1,254,254);for(let se=0;se<90;se++)rt.fillStyle=se%2?"rgba(255,255,255,.045)":"rgba(50,45,40,.025)",rt.fillRect(se*37%256,se*71%256,4,3);const yt=new In(pt);yt.colorSpace=an,yt.wrapS=yt.wrapT=Vn,yt.repeat.set(c(k.width)/.8,l(k.depth)/.8);const _t=new jn({map:yt,roughness:.3,metalness:.03,clearcoat:.45,clearcoatRoughness:.35,bumpMap:yt,bumpScale:.003});_t.userData.senatiAuthored=!0;const Bt=new je(new yn(c(k.width),l(k.depth)),_t);Bt.name="Cerámica pulida interior R24",Bt.rotation.x=-Math.PI/2,Bt.position.set(c(-2.575),.035,l(-.95)),Bt.receiveShadow=!0,b.add(Bt),It("Mostrador de atención",160,325,505,373,1.04,.52,lt,!0),It("Tramo superior de barra en L",34,294,255,325,1.04,.52,lt,!0),It("Encimera negra principal",160,322,507,376,.1,1.09,Ye),It("Encimera negra tramo superior",34,294,255,325,.1,1.09,Ye),It("Retorno angular de barra",34,325,160,494,1.04,.52,lt,!0),It("Encimera negra retorno",34,325,163,494,.1,1.09,Ye),It("Zócalo negro barra",160,325,505,373,.09,.045,Mt),It("Columna estructural interior R24",492,205,563,280,2.94,1.47,ge,!0),It("Revestimiento claro columna",491,204,564,281,1.1,.55,lt);const Wt=new je(new un(.075,.075,.39,14),st);Wt.name="Extintor interior",Wt.position.set(c(L(536)),.78,l(Y(289))),b.add(Wt),q("Cabezal extintor",.1,.065,.11,L(536),1,Y(289),Mt),T(b,"EXTINTOR",.4,.2,c(L(536)),1.45,l(Y(282)),"#a53235",Math.PI).name="Señal extintor interior",T(b,"SALIDA",l(.58),.22,c(2.29),2.73,l(-1.9-He),"#376b4a",-Math.PI/2).name="Señal SALIDA interior R25";for(const se of[140,350,570,750])for(const we of[125,330,550]){q("Luminaria rectangular de techo",.55,.08,.36,L(se),2.89,Y(we),ut);for(const nt of[-.1,.1])q("Difusor blanco de techo",.44,.035,.12,L(se),2.832,Y(we)+nt,Pt)}for(const[se,we]of[[220,210],[650,450]]){const nt=new oo("#fff5df",4.5,6.5,2);nt.position.set(c(L(se)),2.72,l(Y(we))),nt.name="Luz interior cafetería R25",b.add(nt)}Te("Atención cafetería",530,380,{kind:"vending",machine:"cafe",title:"Menú de cafetería",range:1.25,priority:-3});const jt=[],Qt=[],dn=[],qt=new on,pn=[[190,414],[257,411],[324,408],[390,405],[455,402],[90,535]];k.stools=pn.map(([se,we])=>({x:L(se),z:Y(we)}));for(const[se,[we,nt]]of pn.entries()){const at=L(we),oe=Y(nt);for(const Le of[-.19,.19])for(const Je of[-.19,.19])Qt.push([at+Le,.375,oe+Je,.032,.75,.032]);for(const Le of[-.19,.19])Qt.push([at,.29,oe+Le,.4,.028,.028]);for(const Le of[-.19,.19])Qt.push([at+Le,.29,oe,.028,.028,.4]);for(const Le of[-.18,.18])Qt.push([at+Le,.91,oe-.22,.032,.4,.032]);jt.push([at,.78,oe,.46,.075,.46]);for(const Le of[-.18,.18])dn.push([at+Le,1.065,oe-.23,.065,.27,.042]);for(const Le of[.947,1.023,1.099,1.175])dn.push([at,Le,oe-.23,.34,.044,.042]);xt("Taburete alto R25 "+(se+1),at,0,oe,{kind:"bench",title:"Sentarse · taburete de cafetería",seatTop:.8175,yaw:Math.PI,range:.92,priority:0}),f.push({x0:c(-52+at-.24),x1:c(-52+at+.24),z0:l(3+oe-.25),z1:l(3+oe+.24)})}Tn("Taburetes R24 · tubos y reposapiés",v,Mt,Qt),Tn("Taburetes R24 · asientos",new un(.5,.5,1,20),ot,jt),Tn("Taburetes R24 · respaldos ranurados",v,ot,dn);const En=[[],[],[],[]],ds=[Ce("#a74a35",.73),Ce("#c2ba87",.75),Ce("#75945d",.74),Ce("#a8c4d1",.58)];for(const[se,[we,nt]]of[[70,183],[233,330],[385,457]].entries()){const at=(we+nt)/2,oe=L(at),Le=de(nt-we);Y(91);const Je=Y(83),St=Y(13),Ut=St-Je;q("Refrigerador vertical R24 "+se,Le,2.02,.08,oe,1.01,St-.04,Mt);for(const Ot of[-1,1])q("Costado de refrigerador",.065,2.02,Ut,oe+Ot*(Le-.065)/2,1.01,(St+Je)/2,Mt);for(const Ot of[.075,1.945])q("Remate refrigerador",Le,.15,Ut,oe,Ot,(St+Je)/2,Mt);f.push({x0:c(-52+oe-Le/2),x1:c(-52+oe+Le/2),z0:l(3+Je-.06),z1:l(3+St)}),q("Interior refrigerador",Le-.13,1.63,.035,oe,1.04,St-.1,ut),q("Puerta acristalada refrigerador",Le-.14,1.64,.025,oe,1.04,Je-.025,ht);for(const Ot of[-Le/2+.045,Le/2-.045])q("Marco vertical refrigerador",.055,1.74,.055,oe+Ot,1.04,Je-.04,Mt);q("Franja superior refrigerador",Le-.08,.24,.06,oe,1.88,Je-.04,se===0?st:Mt);for(let Ot=0;Ot<4;Ot++){const Xt=.36+Ot*.38;if(q("Estante refrigerador",Le-.17,.035,Ut-.15,oe,Xt,(St+Je)/2,ut),se===0)for(let $t=0;$t<6;$t++)En[(Ot+$t)%4].push([oe+($t-2.5)*(Le-.28)/6,Xt+.13,Je+.18,.1,.22,.1])}q("Tira LED refrigerador",Le-.15,.025,.035,oe,1.77,Je-.06,Pt)}for(const[se,we,nt,at]of[[63,162,"drink","#51686e"],[202,342,"snack","#607577"]]){It("Expendedora "+nt,se,216,we,270,.66,.33,Ce(at,.82),!0),It("Base vitrina baja "+nt,se+4,220,we-4,266,.055,.7,ut),It("Tapa acristalada vitrina "+nt,se+4,220,we-4,266,.035,.99,ht);for(const oe of[220,266])It("Frente acristalado vitrina "+nt,se+4,oe,we-4,oe+2,.28,.85,ht);for(const oe of[se+4,we-6])It("Lateral acristalado vitrina "+nt,oe,220,oe+2,266,.28,.85,ht);for(let oe=0;oe<4;oe++)En[oe].push([L(se+(oe+1)*(we-se)/5),.78,Y(245),.12,.13,.12]);Te("Comprar en expendedora "+nt,(se+we)/2,292,{kind:"vending",machine:nt,title:nt==="drink"?"Vitrina de bebidas":"Vitrina de snacks",range:1.1,priority:-2})}const Cn=L(665),wn=Y(219),Mn=de(150),Pn=ie(74);It("Vitrina refrigerada principal · base",590,182,740,256,.44,.22,ut,!0),q("Zócalo vitrina principal",Mn-.05,.1,Pn-.06,Cn,.055,wn,Mt);const li=[[-.5,.46],[-.5,.86],[-.45,1],[-.36,1.12],[-.2,1.21],[.02,1.25],[.5,1.25]],Ci=[],Pi=[];for(let se=0;se<li.length;se++){const[we,nt]=li[se],at=wn+we*Pn;if(Ci.push(c(Cn-Mn/2),nt,l(at),c(Cn+Mn/2),nt,l(at)),se){const oe=se*2;Pi.push(oe-2,oe-1,oe,oe-1,oe+1,oe)}}const Hn=new Kt;Hn.setAttribute("position",new kt(Ci,3)),Hn.setIndex(Pi),Hn.computeVertexNormals();const Qn=new je(Hn,ht);Qn.name="Cristal curvo real vitrina R24",b.add(Qn);for(const se of[Cn-Mn/2,Cn+Mn/2]){const we=new Ei;for(const[at,[oe,Le]]of li.entries())at?we.lineTo(-l(oe*Pn),Le-.46):we.moveTo(-l(oe*Pn),Le-.46);we.lineTo(-l(Pn/2),0),we.closePath();const nt=new je(new so(we),ht);nt.rotation.y=Math.PI/2,nt.position.set(c(se),.46,l(wn)),nt.name="Lateral transparente vitrina",b.add(nt);for(let at=1;at<li.length;at++){const[oe,Le]=[li[at-1],li[at]];y(b,[c(se),oe[1],l(wn+oe[0]*Pn)],[c(se),Le[1],l(wn+Le[0]*Pn)],.018,Mt)}}q("Fondo vitrina principal",Mn,.74,.055,Cn,.81,wn+Pn/2,ut);for(const se of[.55,.86]){q("Estante vitrina curva",Mn-.12,.035,Pn-.18,Cn,se,wn,ut);for(let we=0;we<7;we++)En[we%4].push([Cn+(we-3)*(Mn-.3)/7,se+.08,wn-.32,.18,.12,.13])}q("Iluminación interna vitrina",Mn-.15,.035,.045,Cn,1.19,wn+.15,Pt),Te("Consultar vitrina refrigerada R25",665,285,{kind:"vending",machine:"cafe",title:"Vitrina · menú virtual",range:1,priority:-2});for(let se=0;se<4;se++)Tn("Productos instanciados R25 "+se,new un(.5,.5,1,10),ds[se],En[se]);for(const se of[265,330]){const we=new je(new un(.055,.045,.095,14),it);we.name="Taza sobre barra",we.position.set(c(L(se)),1.188,l(Y(350))),b.add(we),q("Plato sobre barra",.16,.018,.16,L(se),1.15,Y(350),it)}q("Caja de atención",.3,.13,.31,L(465),1.205,Y(350),Mt),q("Pantalla caja",.25,.24,.06,L(465),1.36,Y(341),ut);for(const se of[127,282,421])T(b,"MENÚ VIRTUAL",.78,.28,c(L(se)),2.48,l(2.96),"#393937",Math.PI).name="Menú sobre refrigeradores R25";const Di=b.children.slice(P),Wn=new Ft;Wn.name="Interior cafetería R27 · orientación del plano",Wn.position.z=l(-1.9),Wn.scale.z=-1,Wn.userData.photoReference="CAFETERIA-R13",b.add(Wn);for(const se of Di)Wn.add(se),((Ge=se.userData.campusAction)==null?void 0:Ge.yaw)!==void 0&&(se.userData.campusAction.yaw=Math.PI-se.userData.campusAction.yaw);const Ns=se=>l(4.1)-se;for(let se=W;se<f.length;se++){const we=f[se],nt=Ns(we.z1),at=Ns(we.z0);we.z0=nt,we.z1=at}k.stools=k.stools.map(se=>({x:se.x,z:-1.9-se.z})),k.referenceOrientation="north-negative-z",xt("Avisos del pasadizo",.25,0,4.85,{kind:"info",title:"Información del pasadizo",body:"Avisos de cafetería y seguridad. Consulta los canales oficiales.",range:1.05,priority:-2}),new un(.51,.51,.1,16),new un(.045,.045,.75,10);const Gt=Ce("#804e43",.94);Gt.userData.senatiSurface="concrete",q("Pavimento rojizo de descanso",1.3,.035,3.3,4.05,.018,-6.45,Gt),q("Pavimento rojizo de descanso · segundo tramo",2.1,.035,3.4,4.45,.018,-9.52,Gt),tn("Murete frontal de terraza · piedra",4.95,-6.45,.55,3.3),tn("Giro angular de banca",5.35,-8.1,1.35,.55),tn("Banca continua derecha",5.75,-9.52,.55,2.84),tn("Retorno lateral del murete",3.48,-10.95,4.54,.55);for(const se of[-5.25,-6.3,-7.35])xt("Banca arquitectónica R17",4.95,0,se,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});for(const se of[-8.85,-9.85])xt("Banca arquitectónica R17",5.75,0,se,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});xt("Banca arquitectónica R17",3.15,0,-10.95,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:Math.PI,range:1.2});for(const[se,[we,nt]]of[[-4,He-1],[He+1,-.5]].entries())if(!(nt<=we)){q(se===0?"Base azul bajo baranda del ventanal":"Base azul bajo baranda · segundo tramo",.37,.26,nt-we,3.48,.13,(we+nt)/2,O,!0);for(const at of[we+.035,nt-.035])q("Poste acero inoxidable",.045,.69,.045,3.48,.605,at,K);q("Pasamanos de acero inoxidable",.07,.06,nt-we,3.48,.97,(we+nt)/2,K)}for(const se of[.18,2.68])for(const we of[-6.6,-9.2])Vt(se,we,!0);for(const[se,we,nt]of[[1.43,-7.9,3.2],[-.55,-8,2.2]]){q("Mástil de sombrilla",.055,2.35,.055,se,1.175,we,ee);const at=[-nt/2,0,-nt/2,nt/2,0,-nt/2,nt/2,0,nt/2,-nt/2,0,nt/2,0,.4,0],oe=new Kt;oe.setAttribute("position",new kt(at,3)),oe.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]),oe.computeVertexNormals();const Le=new je(oe,new ln({color:"#e7e2d1",roughness:.96,side:rn}));Le.name="Sombrilla cuadrangular crema",Le.position.set(c(se),2.35,l(we)),Le.castShadow=!0,b.add(Le);for(const Je of[-1,1])for(const St of[-1,1])y(b,[c(se),2.48,l(we)],[c(se+Je*nt/2),2.35,l(we+St*nt/2)],.018,ee);Et("Remate superior de sombrilla",new ri(.05,8,6),I,se,2.8,we)}q("Jardinera rectangular integrada",.8,.025,1.1,6.1,.016,-5.05,Ce("#77664d",.96));const mn=new Sn(m,_.leaf,22),xn=new on;for(let se=0;se<22;se++)xn.position.set(c(6.1+(se%4-1.5)*.16),.11+se%3*.04,l(-5.5+Math.floor(se/4)*.18)),xn.scale.set(.12,.13,.12),xn.updateMatrix(),mn.setMatrixAt(se,xn.matrix);mn.instanceMatrix.needsUpdate=!0,b.add(mn);for(const[se,we,nt]of[[3.1,4.15,.66],[5.1,3.8,.62]])q("Marco de registro técnico",nt,.016,.58,se,.009,we,ee),q("Tapa de registro técnico",nt-.06,.018,.52,se,.017,we,B);q("Jardinera pequeña de la terraza",.65,.32,.93,3.62,.16,-5.25,x,!0);for(let se=0;se<6;se++){const we=new je(m,_.leaf);we.name="Vegetación de jardinera cafetería",we.position.set(c(3.62+(se%2-.5)*.24),.45+se%3*.035,l(-5.58+se*.13)),we.scale.set(.16,.22,.13),b.add(we)}for(const se of[-4.82,-4.29])q("Papelera azul frente a cafetería",.37,.66,.38,3.03,.33,se,O,!0)}{let x=function(Lt,gt,ye,et,ft,dt,Xe,tt,bt=!1){const wt=S(b,c(gt),ye,l(et),c(ft),dt,l(Xe),tt,bt);return wt.name=Lt,wt},He=function(Lt,gt,ye,et,ft,dt,Xe,tt="center"){const bt=document.createElement("canvas");bt.width=2048,bt.height=Math.round(2048*et/ye);const wt=bt.getContext("2d");wt.clearRect(0,0,bt.width,bt.height),wt.font="900 "+Math.round(bt.height*Xe)+"px Arial",wt.textAlign=tt,wt.textBaseline="middle";const $e=tt==="left"?42:bt.width/2,be=bt.height/gt.length;for(const[M,P]of gt.entries()){const W=be*(M+.5);wt.fillStyle="#142741",wt.fillText(P,$e+13,W+17,bt.width-85),wt.fillStyle="#a7a393",wt.fillText(P,$e+6,W+8,bt.width-85),wt.fillStyle="#eee8d6",wt.fillText(P,$e,W,bt.width-85)}const me=new In(bt);me.colorSpace=an;const Re=new je(new yn(l(ye),et),new zn({map:me,transparent:!0,alphaTest:.08,depthWrite:!1}));Re.name=Lt,Re.rotation.y=Math.PI/2,Re.position.set(c(.43),dt,l(ft)),b.add(Re)};const b=E("Escuela de Administración Industrial",c(-47.2),0,l(15.8));b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="ADMIN-R14";const O=Ce("#00469b",.88),R=Ce("#103478",.84);Ce("#8d8273",.94);const B=Ce("#9fa7a9",.38,.65),Z=Ce("#e7e2cf",.54,.12),ee=Ce("#b31d29",.52,.15),K=Ce("#20242a",.67),g=Ce("#557d9b",.61,.15);U("Administración · vereda local",-50,15.8,8.8,12.2,0,"road");const C=[[-5.5,0],[5.5,0],[4.28,5.4],[4.15,6.18],[-4.62,6.18],[-4.72,5.78],[-5.36,5.42]],D=new Ei;C.forEach(([Lt,gt],ye)=>ye?D.lineTo(l(Lt),gt):D.moveTo(l(Lt),gt)),D.closePath();const N=new Yi(D,{depth:c(.42),bevelEnabled:!1}),I=new je(N,O);I.name="Muro azul principal trapezoidal",I.rotation.y=Math.PI/2,I.castShadow=I.receiveShadow=!0,b.add(I),f.push({x0:c(-47.2),x1:c(-46.78),z0:l(10.3),z1:l(21.3)}),x("Zócalo azul inferior",.44,.12,10.85,.2,.06,0,R);const H=new Ei;for(let Lt=0;Lt<6;Lt++){const gt=Lt*Math.PI/3,ye=l(.57*Math.cos(gt)),et=.57*Math.sin(gt);Lt?H.lineTo(ye,et):H.moveTo(ye,et)}H.closePath();const Q=new je(new Yi(H,{depth:.075,bevelEnabled:!1}),Z);Q.name="Isotipo SENATI en relieve",Q.rotation.y=Math.PI/2,Q.position.set(c(.425),4.96,l(3.04)),Q.castShadow=!0,b.add(Q);const q=document.createElement("canvas");q.width=q.height=256;const ve=q.getContext("2d");ve.clearRect(0,0,256,256),ve.strokeStyle="#123478",ve.lineWidth=22,ve.lineCap="square",ve.lineJoin="miter",ve.beginPath();for(const[Lt,[gt,ye]]of[[190,76],[87,76],[65,117],[181,137],[159,180],[66,180]].entries())Lt?ve.lineTo(gt,ye):ve.moveTo(gt,ye);ve.stroke();const Me=new In(q);Me.colorSpace=an;const ke=new je(new yn(l(1.1),1.1),new zn({map:Me,transparent:!0,alphaTest:.08,depthWrite:!1}));ke.name="Marca azul del isotipo",ke.rotation.y=Math.PI/2,ke.position.set(c(.425)+.079,4.96,l(3.04)),b.add(ke),He("Texto SENATI",["SENATI"],3.1,.67,3.04,3.92,.81),He("Texto Escuela de Administración Industrial",["Escuela de","Administración","Industrial"],5.55,2,-1.3,4.68,.29,"left"),x("Hueco oscuro bajo toldo",.045,.56,2.52,.435,2.15,1.9,K);for(const Lt of[.95,1.9,2.85])x("Marco de ventana bajo toldo",.065,.59,.055,.46,2.15,Lt,R);const Rt=x("Toldo azul inclinado",.75,.14,2.73,.82,2.48,1.9,g);Rt.rotation.z=-.17;for(const Lt of[.65,1.9,3.15])y(b,[c(.45),1.77,l(Lt)],[c(1.16),2.42,l(Lt)],.055,R);x("Gabinete rojo de extintor",.25,.87,.5,.55,1.15,-3.72,ee),x("Hueco negro del gabinete",.025,.67,.35,.687,1.15,-3.72,K);const Ht=new je(new un(.09,.09,.47,12),ee);Ht.name="Extintor de la escuela",Ht.position.set(c(.7),1.12,l(-3.72)),b.add(Ht),x("Etiqueta del extintor",.03,.16,.14,.79,1.19,-3.72,Z),x("Visor transparente del gabinete",.018,.68,.36,.81,1.15,-3.72,new jn({color:"#c9d7df",roughness:.27,transparent:!0,opacity:.18,depthWrite:!1}));for(const Lt of[-3.72,-4.15])x("Placa de seguridad",.03,.3,.22,.45,2.13,Lt,Z);x("Placa eléctrica lateral",.035,.37,.34,.45,2.34,4.32,B),x("Murete azul hacia cafetería",.43,.79,1.62,.2,.395,-6.28,O,!0),x("Remate del murete",.47,.06,1.66,.2,.82,-6.28,R);for(const Lt of[.95,2.25,3.5])y(b,[c(Lt),0,l(5.82)],[c(Lt),.94,l(5.82)],.036,B);y(b,[c(.95),.94,l(5.82)],[c(3.5),.94,l(5.82)],.044,B);for(const Lt of[2.3,-1.9])y(b,[c(-.12),6.16,l(Lt)],[c(-.12),6.96,l(Lt)],.035,B),x("Foco sobre fachada",.27,.18,.36,.02,6.98,Lt,K),x("Difusor de foco",.025,.12,.27,.17,6.97,Lt,Z)}{let I=function(be,me,Re,M,P,W,k,L,Y=!1){const[de,ie]=N(P,k),ge=S(b,c(me),Re,l(M),de,W,ie,L,Y);return ge.name=be,ge},H=function(be,me,Re=.035,M=g){const[P,W]=N(be[0],be[2]),[k,L]=N(me[0],me[2]);return y(b,[P,be[1],W],[k,me[1],L],Re,M)},Q=function(be,me,Re,M,P,W,k,L="#245583",Y=Math.PI){const[de,ie]=N(P,k),ge=T(b,me,l(Re),M,de,W,ie,L,Y);return ge.name=be,ge},q=function(be,me,Re,M,P,W){I(be+" marco",P,W+.09,.065,me,M,Re,B),I(be+" vidrio",P-.08,W,.025,me,M,Re-.048,D);for(let k=-P/2+.2;k<P/2;k+=.43)I("Montante ventana alta",.034,W,.035,me+k,M,Re-.068,B)},ft=function(be,me,Re){for(let M=0;M<9;M++){const P=Re+(M+1)*Rt;I(be+" · peldaño "+(M+1),ke,P,He,Me,P/2,me+(M+.5)*He,ee),I("Nariz de peldaño",ke,.026,.045,Me,P+.009,me+M*He+.025,K)}d.push({stairs:!0,x:c(Me),z:l(me+9*He/2),rot:Math.PI,w:c(ke),run:l(9*He),low:Re,high:Re+9*Rt})},dt=function(be,me,Re,M){I(be,ke,M,Re-me,Me,M/2,(me+Re)/2,R),d.push({x0:c(Me-ke/2),x1:c(Me+ke/2),z0:l(me),z1:l(Re),y:M})};const b=E("Patio interior junto a cafetería",c(-51.35),0,l(15.4));b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="PATIO-R15";const O=Ce("#888078",.96),R=Ce("#b8b4aa",.93),B=Ce("#343a3c",.84),Z=Ce("#00469b",.88),ee=Ce("#e6ac25",.81),K=Ce("#783d33",.81),g=Ce("#aab2b6",.36,.65),x=Ce("#e5e1d5",.84);Ce("#776752",.98);const C=Ce("#4b773e",.94);O.userData.senatiSurface="concrete",R.userData.senatiSurface="concrete";const D=new jn({color:"#607b83",roughness:.26,metalness:0,transparent:!0,opacity:.65,depthWrite:!1}),N=(be,me)=>[c(be+51.35),l(me-15.4)];U("Patio R15 · pavimento de concreto",-51.6,15.35,8,11.6,0,"road"),U("Acceso al patio R15",-51.35,9.65,5.9,2.2,0,"road"),I("Muro alto derecho de concreto",.25,5.8,10.9,-55.43,2.9,15.6,O,!0),I("Revestimiento interior del muro azul",.08,5.55,10.3,-47.29,2.775,15.75,O),I("Muro posterior izquierdo",3.48,5.68,.25,-49.08,2.84,21.08,O,!0),I("Muro posterior derecho",2.84,5.68,.25,-54,2.84,21.08,O,!0),I("Dintel posterior",1.76,3.16,.25,-51.72,4.1,21.08,O),U("Umbral posterior del patio",-51.72,21.61,1.7,1.24,0,"tile"),I("Fondo del acceso inferior",1.76,2.62,.16,-51.72,1.31,22.18,B,!0);for(const be of[-52.56,-50.88])I("Lateral del vano posterior",.13,2.55,1.12,be,1.275,21.65,Z,!0);I("Marco superior acceso azul",1.82,.11,.18,-51.72,2.5,20.9,Z),I("Losa superior y voladizo posterior",8.14,.24,2.55,-51.38,5.66,19.97,R),I("Canto superior de concreto",8.17,.47,.22,-51.38,5.82,18.7,O),I("Columna central blanca",.29,5.54,.29,-50.15,2.77,18.8,x,!0),I("Columna lateral del pórtico",.28,5.54,.28,-54.8,2.77,18.8,O,!0);for(const be of[-53.9,-51.5,-49.15])I("Luminaria bajo losa",.35,.025,.2,be,5.525,19.45,x);q("Ventanal horizontal superior",-51.35,20.91,5.03,7.55,.47),q("Ventanal inferior izquierdo",-49.1,20.91,2.2,3.15,.33),q("Ventanal inferior derecho",-54.05,20.91,2.2,2.65,.33),I("Vierteaguas rojizo superior",7.7,.075,.12,-51.36,4.73,20.79,K);const ve=re(-48.62,10.65,.6,!1,!0,6.15);ve.name="Árbol central del patio R15";for(let be=0;be<7;be++){const me=new je(m,C);me.name="Follaje bajo del árbol",me.scale.set(.52,.38,.52),me.position.set(c(-48.62)+Math.cos(be*2.4)*.62,3.95+be%3*.28,l(10.65)+Math.sin(be*2.4)*.52),me.castShadow=!0,a.add(me)}const Me=-54.22,ke=1.55,He=.29,Rt=.17,Ht=11.15,Lt=Ht+9*He,gt=Lt+1.12,ye=gt+9*He,et=18*Rt;ft("Tramo inferior",Ht,0),dt("Descanso intermedio",Lt,gt,9*Rt),ft("Tramo superior",gt,9*Rt),dt("Descanso superior",ye,19.35,et);const Xe=Me+ke/2+.11,tt=.82,bt=[[Ht,0],[Lt,9*Rt],[gt,9*Rt],[ye,et],[19.35,et]];for(let be=0;be<bt.length-1;be++){const[me,Re]=bt[be],[M,P]=bt[be+1],W=new je(rs(c(.2),l(M-me),P+tt,Re+tt,0,0),Z);W.name="Parapeto azul escalonado";const[k,L]=N(Xe,(me+M)/2);W.position.set(k,0,L),W.castShadow=W.receiveShadow=!0,b.add(W),H([Xe,Re+tt,me],[Xe,P+tt,M],.063,K),f.push({x0:c(Xe-.1),x1:c(Xe+.1),z0:l(me),z1:l(M)})}const wt=-55.14;for(let be=0;be<bt.length-1;be++){const[me,Re]=bt[be],[M,P]=bt[be+1];H([wt,Re+1,me],[wt,P+1,M],.035),H([wt,Re+.78,me],[wt,Re+1,me],.027)}I("Protección final del descanso superior",ke,.96,.12,Me,et+.48,19.38,Z,!0),I("Remate de la protección superior",ke,.075,.17,Me,et+1,19.38,K),I("Puerta superior cerrada",1.03,2.15,.12,-54.2,4.15,20.85,B),I("Marco superior azul",1.15,.1,.14,-54.2,5.25,20.82,Z),I("Banco murete izquierdo",.57,.46,5.15,-47.87,.23,17,O,!0),I("Coronación rojiza del banco",.63,.085,5.18,-47.87,.505,17,K),I("Banco de fondo",2.75,.46,.6,-49.16,.23,20.44,O,!0),I("Asiento de fondo",2.79,.085,.64,-49.16,.505,20.44,K),I("Marco de comunicados",1.64,1.02,.08,-49.4,1.52,20.75,x),Q("Cartelera COMUNICADOS",`COMUNICADOS
HORARIOS · AVISOS`,1.48,.88,-49.4,1.52,20.69,"#31577d");for(let be=0;be<6;be++)I("Hoja de comunicado",.17,.18,.012,-49.98+be*.21,1.31,20.676,x);I("Tablero azul bajo escalera",.075,1.18,1.63,-53.22,1.5,15.12,Z);for(let be=0;be<8;be++)I("Aviso en tablero azul",.02,.31,.24,-53.17,1.28+Math.floor(be/4)*.44,14.53+be%4*.37,x);const $e=["#2459af","#deded7","#9fa4a5","#785343","#353a3d"];for(let be=0;be<5;be++){const me=12.9+be*.46,Re=Ce($e[be],.72);I("Contenedor reciclaje "+(be+1),.43,.73,.4,-52.77,.365,me,Re,!0),I("Tapa contenedor",.46,.12,.43,-52.77,.79,me,Re),I("Etiqueta reciclaje",.016,.21,.23,-52.54,.45,me,x)}Q("Señal de salida del patio","SALIDA",.65,.34,-54.85,3.7,20.69,"#2c8054");for(const be of[12.1,18.1])I("Canaleta de pavimento",4.1,.008,.038,-50.6,.012,be,B)}{let N=function(M,P,W,k,L,Y,de,ie,ge=!1){const it=S(b,c(P),W,l(k),c(L),Y,l(de),ie,ge);return it.name=M,it},I=function(M,P,W,k){const L=new Ft;return L.name=M,L.position.set(c(P),0,l(W)),L.userData.campusAction=k,b.add(L),L},Rt=function(M,P,W,k,L,Y=!1){const de=new Sn(ke,L,P);de.name=Y?"Flores anaranjadas":"Follaje irregular instanciado";for(let ie=0;ie<P;ie++){const ge=ie*2.399963,it=k*Math.sqrt((ie+.5)/P);Me.position.set(W[0]+Math.cos(ge)*it,W[1]+Math.sin(ie*3.1)*k*.42,W[2]+Math.sin(ge)*it);const Ye=(Y?.09:.31)*(1+ie%5*.12);Me.scale.set(Ye*1.4,Ye,Ye*1.15),Me.rotation.set(ie*.13,ge,ie*.07),Me.updateMatrix(),de.setMatrixAt(ie,Me.matrix)}return de.instanceMatrix.needsUpdate=!0,de.castShadow=!Y,de.receiveShadow=!0,de.computeBoundingSphere(),M.add(de),de},Ht=function(M,P,W){const k=new Ft;k.name="Palmera de hojas tridimensionales",k.position.set(c(M),.53,l(P)),b.add(k);const L=new je(new un(.16,.25,W,10,10),D);L.position.y=W/2,L.castShadow=!0,k.add(L);const Y=new Sn(new Qr(.19,.025,4,10),D,Math.floor(W/.32));for(let ie=0;ie<Y.count;ie++)Me.position.set(0,.25+ie*.32,0),Me.rotation.set(Math.PI/2,0,0),Me.scale.setScalar(1.12-ie/Y.count*.27),Me.updateMatrix(),Y.setMatrixAt(ie,Me.matrix);Y.instanceMatrix.needsUpdate=!0,k.add(Y);const de=new Ft;de.position.y=W,k.add(de),ve.push(de);for(let ie=0;ie<12;ie++){const ge=ie*Math.PI/6,it=1.55+ie%3*.24,Ye=[],lt=[];for(let Mt=0;Mt<=8;Mt++){const st=Mt/8,Pt=it*st,ht=.65*Math.sin(Math.PI*st)-.75*st*st,It=.27*Math.sin(Math.PI*st)+.018;for(const xt of[-1,0,1])Ye.push(Math.cos(ge)*Pt+Math.sin(ge)*xt*It,ht+(xt===0?.065:0),Math.sin(ge)*Pt-Math.cos(ge)*xt*It);if(Mt<8){const xt=Mt*3;lt.push(xt,xt+3,xt+1,xt+1,xt+3,xt+4,xt+1,xt+4,xt+2,xt+2,xt+4,xt+5)}}const ot=new Kt;ot.setAttribute("position",new kt(Ye,3)),ot.setIndex(lt),ot.computeVertexNormals();const ut=new je(ot,new ln({color:ie%3===0?"#657942":"#3f6b35",roughness:.94,side:rn}));ut.castShadow=!0,de.add(ut)}},be=function(M,P,W,k){const L=new Ft;L.name=M,L.position.set(c(P),0,l(W)),L.rotation.y=k,b.add(L),S(L,.39,.52,.24,0,1.12,0,bt);const Y=new je(new ri(.17,12,8),tt);Y.position.y=1.52,L.add(Y);const de=new je(new ri(.172,12,8,0,Math.PI*2,0,Math.PI*.52),$e);de.position.y=1.55,L.add(de);const ie=[];for(const ge of[-1,1]){const it=new Ft;it.position.set(ge*.25,1.34,0),L.add(it),S(it,.12,.43,.13,0,-.21,0,tt);const Ye=new Ft;Ye.position.set(ge*.105,.86,0),L.add(Ye),S(Ye,.17,.72,.19,0,-.36,0,wt),S(Ye,.18,.11,.25,0,-.75,.03,ee),ie.push(it,Ye)}return L.traverse(ge=>{ge.isGroup&&(ge.userData.photoReference="CAFETERIA-R13")}),{g:L,limbs:ie}};const b=E("Plaza cafetería · reconstrucción R16");b.userData.photoReference="CAFETERIA-R13",b.userData.visualRevision="PLAZA-R16";const O=Ce("#00469b",.89),R=Ce("#898276",.97),B=Ce("#783e35",.83),Z=Ce("#777f83",.83,.35),ee=Ce("#252a2e",.68,.35),K=Ce("#b52630",.64,.25),g=Ce("#d2aa4d",.88),x=Ce("#71654d",.96),C=Ce("#496b37",.94),D=Ce("#71604d",.98);R.userData.senatiSurface="concrete",O.userData.senatiSurface="concrete",Z.userData.senatiSurface="metal",D.userData.senatiSurface="bark",N("Remate de cubierta del pasaje",1.05,.18,2.24,-55.1,2.81,7.55,Z);const H=new Ei;H.moveTo(l(0),0),H.lineTo(l(2.1),0),H.lineTo(l(2.1),.7),H.lineTo(0,2.42),H.closePath();const Q=new je(new Yi(H,{depth:c(.12),bevelEnabled:!1}),O);Q.name="Zócalo azul diagonal junto a cafetería",Q.rotation.y=Math.PI/2,Q.position.set(c(-54.36),0,l(11.12)),b.add(Q),N("Jardinera azul frontal",.88,.58,1.52,-48.62,.29,10.65,O,!0),N("Tierra jardinera azul",.68,.035,1.32,-48.62,.6,10.65,x);const q=a.getObjectByName("Árbol central del patio R15"),ve=[],Me=new on,ke=new lr(1,1),He=Ce("#bc683f",.88);if(q){const M=new Ft;M.name="Copa natural R16",q.add(M),Rt(M,62,[0,5.55,0],1.65,C),Rt(M,26,[0,6.15,.12],1.55,He,!0),ve.push(M),q.traverse(P=>{P.isMesh&&P.material===_.trunk&&(P.material=D)})}N("Jardinera de palmeras",3.3,.48,4,-49.15,.24,-10.72,R,!0),N("Tierra de jardinera de palmeras",3.07,.055,3.75,-49.15,.505,-10.72,x),N("Borde de jardinera de palmeras",.14,.09,4,-47.45,.52,-10.72,B),Ht(-49.9,-11.6,7.8),Ht(-48.7,-9.55,6.65),Rt(b,42,[c(-48.55),2.1,l(-10.8)],.89,C),N("Edificio azul posterior terraza",1.35,4.55,6,-55.965,2.275,-6.55,O,!0),N("Zócalo beige edificio posterior",.36,1.15,6,-55.42,.575,-6.55,R),N("Remate superior edificio posterior",.65,.2,6.15,-55.36,4.59,-6.55,O);for(const M of[-8.45,-6.85,-5.25])N("Marco negro ventana posterior",.09,.9,.88,-55.24,3.25,M,ee),N("Cristal ventana posterior",.035,.76,.72,-55.18,3.25,M,_.glass),N("Montante ventana posterior",.06,.78,.04,-55.15,3.25,M,ee);for(let M=0;M<14;M++){const P=-9.4+M*.43;y(b,[c(-55.37),4.69,l(P)],[c(-55.37),5.05,l(P+.21)],.014,Z),y(b,[c(-55.37),5.05,l(P+.21)],[c(-55.37),4.69,l(P+.43)],.014,Z)}const Lt=new Ft;Lt.name="Árbol denso extremo derecho R17",Lt.position.set(c(-49.55),.53,l(-12.1)),Lt.userData.photoReference="CAFETERIA-R13",b.add(Lt),y(Lt,[0,0,0],[.14,4.5,.08],.17,D);for(let M=0;M<7;M++){const P=M*2.4,W=Math.cos(P),k=Math.sin(P);y(Lt,[.1,2+M*.27,0],[W*1.1,4.4+M*.2,k*.85],.065,D),Rt(Lt,23,[W*.85,4.5+M*.2,k*.7],.75,C)}const gt=new Ft;gt.name="Árbol posterior de ramas finas",gt.position.set(c(-54.4),0,l(-8.7)),gt.userData.photoReference="CAFETERIA-R13",b.add(gt),y(gt,[0,0,0],[.18,3.75,0],.1,D);for(let M=0;M<11;M++){const P=M*2.399963,W=Math.cos(P),k=Math.sin(P),L=2.15+M*.12;y(gt,[.1,L,0],[W*.95,L+1.2,k*.82],.035,D);for(let Y=0;Y<3;Y++)y(gt,[W*.67,L+.82,k*.57],[W*(1.1+Y*.12)+k*.24,L+1.25+Y*.15,k*(1+Y*.08)-W*.24],.015,D)}U("Plataforma industrial junto a cafetería",-53.48,-14.65,4.8,11,0,"road"),N("Cerramiento posterior industrial",.2,3.4,10.6,-55.15,1.7,-14.75,R,!0);const ye=N("Cubierta industrial inclinada",3.25,.15,10.7,-53.57,4.04,-14.75,Z);ye.rotation.z=.09;for(const M of[-19.8,-16.45,-13.1,-9.75])N("Columna metálica industrial",.17,3.8,.17,-52.05,1.9,M,ee,!0),N("Viga transversal industrial",3.14,.16,.17,-53.5,3.76,M,ee);N("Viga longitudinal industrial",.18,.27,10.55,-52.05,3.74,-14.75,ee);const et=new Sn(v,Z,18);et.name="Nervaduras de cerramiento metálico";for(let M=0;M<18;M++)Me.position.set(c(-49)+2.78,1.4,l(-15)-1.25+M*.147),Me.scale.set(.065,2.57,.035),Me.rotation.set(0,0,0),Me.updateMatrix(),et.setMatrixAt(M,Me.matrix);et.instanceMatrix.needsUpdate=!0,et.receiveShadow=!0,b.add(et);const ft=T(b,`SEGURIDAD INDUSTRIAL
USAR EPP
ACCESO AUTORIZADO`,.94,.72,c(-49)+2.83,2.32,l(-15),"#345c80",Math.PI/2);ft.name="Cartel de seguridad industrial",I("Información de seguridad industrial",-45.65,-15,{kind:"info",title:"Seguridad industrial",body:"En los talleres, utiliza el equipo de protección indicado y sigue las instrucciones del responsable. Simulación educativa.",range:1.4,priority:-2}),N("Banca de descanso industrial",.55,.45,2.5,-45.7,.225,-17.2,R,!0),N("Asiento banca industrial",.58,.08,2.53,-45.7,.49,-17.2,B);for(const M of[-17.95,-17.2,-16.45])I("Asiento descanso industrial",-45.7,M,{kind:"bench",title:"Sentarse · banca exterior",seatTop:.53,yaw:-Math.PI/2,range:1.35});U("Vereda elevada cafetería R16",-44.9,-.5,1,8.7,.13,"road");for(const[M,P]of[[-3.65,2.2],[2.7,2.25]])N("Bordillo amarillo de vereda",.12,.13,P,-44.38,.065,M,g);const dt=new Ft;dt.name="Hidrante rojo cafetería",dt.position.set(c(-44.75),0,l(4.1)),b.add(dt);for(const[M,P,W,k]of[[.23,.25,.12,.06],[.12,.14,.95,.59],[.18,.15,.16,1.12]]){const L=new je(new un(M,P,W,16),K);L.position.y=k,L.castShadow=!0,dt.add(L)}for(const M of[-1,1]){const P=new je(new un(.1,.1,.18,12),K);P.rotation.z=Math.PI/2,P.position.set(M*.19,.82,0),dt.add(P)}f.push({x0:c(-44.75)-.24,x1:c(-44.75)+.24,z0:l(4.1)-.24,z1:l(4.1)+.24}),I("Hidrante · información",-44.2,4.1,{kind:"info",title:"Hidrante contra incendios",body:"Equipo de emergencia. No manipular sin autorización y capacitación.",range:1.25});for(const M of a.children.filter(P=>P.name==="Zona de seguridad circular")){const P=M.children.find(L=>{var Y;return((Y=L.geometry)==null?void 0:Y.type)==="CircleGeometry"}),W=M.children.find(L=>{var Y;return((Y=L.geometry)==null?void 0:Y.type)==="RingGeometry"});P&&(P.material=Ce("#679b89",.94)),W&&(W.material=g);const k=M.children.find(L=>{var Y;return((Y=L.geometry)==null?void 0:Y.type)==="PlaneGeometry"});if(k){M.remove(k),k.geometry.dispose(),(Se=k.material.map)==null||Se.dispose(),k.material.dispose();const L=document.createElement("canvas");L.width=1024,L.height=512;const Y=L.getContext("2d");Y.clearRect(0,0,1024,512),Y.fillStyle="#f0f0e8",Y.textAlign="center",Y.textBaseline="middle",Y.font="bold 156px Arial",Y.fillText("ZONA",512,156,940),Y.fillText("SEGURA",512,345,940);const de=new In(L);de.colorSpace=an;const ie=new je(new yn(5.45,2.72),new zn({map:de,transparent:!0,alphaTest:.1,depthWrite:!1}));ie.name="Pintura ZONA SEGURA",ie.position.y=.012,ie.rotation.x=-Math.PI/2,ie.rotateZ(Math.PI/2),M.add(ie)}}for(let M=0;M<5;M++)I("Reciclaje "+M,-52.25,12.9+M*.46,{kind:"recycle",title:"Separar residuos",range:1,priority:-2});I("Panel de comunicados",-49.4,19.45,{kind:"info",title:"Comunicados de Administración Industrial",body:"Consulta los avisos y horarios en los canales oficiales de tu escuela. Panel de simulación.",range:1.35,priority:-2});for(const M of[15.5,17,18.5])I("Banco patio",-47.87,M,{kind:"bench",title:"Sentarse · banco del patio",seatTop:.55,yaw:Math.PI/2,range:1.4});const Xe=E("Relieve lejano de Lima R16",c(-187),-1.3,0);Xe.userData.visualOnly=!0;for(let M=0;M<2;M++){const P=[],W=[];for(let de=0;de<=90;de++){const ie=-160+de*320/90,ge=12+5*Math.sin(de*.17+M)+2.5*Math.cos(de*.34)+1.4*Math.sin(de*.69);if(P.push(-M*26,0,l(ie),-M*26-c(6+5*Math.sin(de*.45)),Math.max(4,ge+M*6),l(ie)),de<90){const it=de*2;W.push(it,it+1,it+2,it+1,it+3,it+2)}}const L=new Kt;L.setAttribute("position",new kt(P,3)),L.setIndex(W),L.computeVertexNormals();const Y=new je(L,new ln({color:M?"#a6a8ae":"#92969e",roughness:1,side:rn}));Xe.add(Y)}const tt=Ce("#ba8e6b",.85),bt=Ce("#145395",.87),wt=Ce("#26323d",.89),$e=Ce("#3a3029",.94),me=be("NPC atención de cafetería",-55.45,1.48,Math.PI),Re=be("NPC estudiante del patio",-45.3,.1,0);a.userData.tickCafeR16=(M,P)=>{var Y,de,ie;(ie=(Y=a.getObjectByName("Cafetería y caseta técnica"))==null?void 0:(de=Y.userData).updateDoors)==null||ie.call(de,M,P);const W=M*.001;for(let ge=0;ge<ve.length;ge++)ve[ge].rotation.z=.022*Math.sin(W*1.15+ge),ve[ge].rotation.x=.013*Math.cos(W*.92+ge);me.limbs[0].rotation.x=-.2-.18*Math.sin(W*2),me.limbs[2].rotation.x=-.22-.14*Math.cos(W*2.2);const k=W*.42;Re.g.position.z=l(.4+1.65*Math.sin(k)),Re.g.rotation.y=Math.cos(k)>0?0:Math.PI;const L=.45*Math.sin(W*7);Re.limbs[0].rotation.x=L,Re.limbs[1].rotation.x=-L,Re.limbs[2].rotation.x=-L,Re.limbs[3].rotation.x=L}}const De=E("Caseta con puertas grises y avisos",c(-28.7),0,l(16.2));S(De,4.3,2.8,3.1,0,1.4,0,_.white),S(De,4.5,.16,3.3,0,2.9,0,_.white);for(const b of[-.8,.8])S(De,.04,2.25,1.3,-2.17,1.16,b,_.stone),T(De,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,b,"#9b7625",-Math.PI/2);const mt=E("ETI y patio de circulación R19");mt.userData.photoReference="CAFETERIA-R13",mt.userData.visualRevision="ETI-R19",mt.userData.accessRevision="ETI-ACCESS-R19.3";{let N=function(Te,pt,rt,yt,_t,Bt,Wt,jt,Qt=!1){const dn=S(mt,c(pt),rt,l(yt),c(_t),Bt,l(Wt),jt,Qt);return dn.name=Te,dn},I=function(Te,pt,rt,yt){const _t=new Ft;return _t.name=Te,_t.position.set(c(pt),0,l(rt)),_t.userData.campusAction={kind:"info",title:Te,body:yt,range:1.45,priority:-2},mt.add(_t),_t},H=function(Te,pt,rt,yt=mt){const _t=new Sn(v,rt,pt.length);_t.name=Te;for(let Bt=0;Bt<pt.length;Bt++){const[Wt,jt,Qt,dn,qt,pn]=pt[Bt];D.position.set(c(Wt),jt,l(Qt)),D.scale.set(c(dn),qt,l(pn)),D.rotation.set(0,0,0),D.updateMatrix(),_t.setMatrixAt(Bt,D.matrix)}return _t.instanceMatrix.needsUpdate=!0,_t.computeBoundingSphere(),_t.castShadow=_t.receiveShadow=!0,yt.add(_t),_t},q=function(Te,pt){const rt=new Ft;rt.name=pt,rt.userData.photoReference="CAFETERIA-R13",Q.add(rt),S(rt,c(5.5),2.65,l(2.7),0,Te+1.325,0,b,Te===0);for(const yt of[-1.37,1.37]){const _t=[];for(let Bt=0;Bt<28;Bt++)_t.push([-2.61+Bt*.193,Te+1.33,yt,.055,2.39,.085]);H("Corrugado longitudinal de acero",_t,b,rt)}for(const yt of[-2.77,2.77])for(const _t of[-1.31,1.31])S(rt,c(.12),2.69,l(.13),c(yt),Te+1.325,l(_t),O);for(const yt of[-1.37,1.37])for(const _t of[.09,2.55])S(rt,c(5.6),.15,l(.12),0,Te+_t,l(yt),O);for(const yt of[-.67,.67]){S(rt,c(.06),2.35,l(1.23),c(2.78),Te+1.33,l(yt),b);for(const _t of[.28,2.35])S(rt,c(.1),.16,l(.21),c(2.83),Te+_t,l(yt),O);for(const _t of[-.36,.36])S(rt,c(.09),2.09,l(.045),c(2.85),Te+1.32,l(yt+_t),_.steel);S(rt,c(.12),.07,l(.28),c(2.91),Te+1.14,l(yt),O)}for(const yt of[-2.55,2.55])for(const _t of[-1.15,1.15])S(rt,c(.35),.15,l(.35),c(yt),Te+.075,l(_t),O);return rt},Me=function(Te,pt,rt,yt,_t,Bt,Wt,jt,Qt=!1){const dn=S(ve,c(pt),rt,l(yt),c(_t),Bt,l(Wt),jt,Qt);return dn.name=Te,dn},wt=function(Te,pt){const rt=[];for(let yt=0;yt<=pt+.001;yt+=.25)rt.push([yt,1.2,0,.035,2.38,.035]);for(let yt=.15;yt<2.4;yt+=.27)rt.push([pt/2,yt,0,pt,.028,.035]);H("Malla negra cuadriculada",rt,O,Te),S(Te,c(pt),.075,.065,c(pt/2),2.43,0,O),S(Te,c(pt),.075,.065,c(pt/2),.08,0,O)},ie=function(Te,pt,rt,yt,_t,Bt=0){const Wt=E(Te,c(pt),Bt,l(rt));Wt.userData.photoReference="CAFETERIA-R13";const jt=Ce(yt,.65,.18),Qt=new un(.36,.36,.19,16);S(Wt,1.9,.28,_t,0,.62,0,O,!0),S(Wt,1.83,1.5,1.55,0,1.49,-_t/2+.79,jt),S(Wt,1.56,.62,.035,0,1.79,-_t/2-.002,_.glass);for(const qt of[-1,1]){S(Wt,.035,.57,1.05,qt*.926,1.8,-_t/2+.78,_.glass);for(const pn of[-_t/2+.82,_t/2-.92]){const Tn=new je(Qt,K);Tn.rotation.z=Math.PI/2,Tn.position.set(qt*.94,.36,pn),Wt.add(Tn);const En=new je(new un(.17,.17,.205,12),b);En.rotation.z=Math.PI/2,En.position.copy(Tn.position),Wt.add(En)}S(Wt,.31,.18,.05,qt*.66,.69,_t/2+.02,ee)}const dn=_t-1.64;S(Wt,1.9,.15,dn,0,.91,.76,jt);for(const qt of[-1,1])for(let pn=0;pn<5;pn++)S(Wt,.045,.055,dn,qt*.92,1.2+pn*.32,.76,jt);for(const qt of[-1,1])for(const pn of[-.7,.75,_t/2-.1])S(Wt,.065,1.72,.065,qt*.93,1.75,pn,b);for(let qt=0;qt<6;qt++)S(Wt,1.88,.06,.065,0,1.12+qt*.29,_t/2-.055,jt);for(const qt of[-.93,0,.93])S(Wt,.065,1.74,.07,qt,1.74,_t/2-.07,b);return S(Wt,1.98,.12,.14,0,.48,_t/2+.09,O),Wt};const b=Ce("#737d80",.84,.34),O=Ce("#292f34",.82,.25),R=Ce("#d9d9d3",.94),B=Ce("#16447b",.9),Z=Ce("#898276",.96),ee=Ce("#a32d38",.83),K=Ce("#292b2c",.96),g=Ce("#a98054",.96),x=Ce("#3f6136",.95),C=Ce("#d2aa4d",.92);for(const Te of[R,Z,B])Te.userData.senatiSurface="concrete";b.userData.senatiSurface="metal";const D=new on,Q=E("Contenedor gris de apoyo",c(-49),0,l(-15));Q.userData.photoReference="CAFETERIA-R13",q(0,"Contenedor inferior R19"),q(2.65,"Contenedor superior R19");const ve=E("Escuela de Tecnologías de la Información",c(-46.3),0,l(-23.5));ve.userData.photoReference="CAFETERIA-R13",ve.userData.visualRevision="ETI-R19",U("Planta baja ETI y acceso",-46.3,-23.5,5.7,9.5,0,"road"),U("Galería peatonal y estacionamiento ETI",-43.25,-23.85,2.5,8.6,0,"road"),Me("Muro frontal ETI soporte del banner",5.65,6.18,.25,0,3.09,4.62,B,!0),Me("Muro posterior ETI",5.65,6.18,.24,0,3.09,-4.62,R,!0),Me("Muro izquierdo ETI",.25,6.18,9.05,-2.72,3.09,0,R,!0),Me("Losa entre niveles ETI",5.67,.23,9.32,0,3.1,0,R),Me("Fachada superior blanca ETI",.2,2.84,9.25,2.73,4.63,0,R);for(const[Te,pt]of[[-3.25,2.65],[1.95,5.05]])Me("Muro retranqueado planta inferior",.2,2.88,pt,1.95,1.44,Te,Z,!0);for(const Te of[-4.42,0,4.39])Me("Pilar inferior ETI",.25,3,.25,2.65,1.5,Te,R,!0);Me("Dintel acceso ETI",.3,.4,1.48,1.95,2.68,-1.25,B);const ke=new jn({color:"#526c76",roughness:.27,transparent:!0,opacity:.75,depthWrite:!1});for(let Te=0;Te<7;Te++){const pt=-3.75+Te*1.25;Me("Marco ventana superior ETI "+(Te+1),.065,1.55,1.12,2.86,4.73,pt,O),Me("Vidrio ventana superior ETI",.035,1.4,.96,2.905,4.73,pt,ke),Me("Montante ventana ETI",.06,1.42,.05,2.94,4.73,pt,O)}Me("Jardinera longitudinal ETI",.57,.4,8.85,2.96,3.61,0,R),Me("Tierra de jardinera ETI",.43,.045,8.7,2.99,3.83,0,g);const He=new Sn(m,x,60);He.name="Vegetación jardinera segundo nivel";for(let Te=0;Te<60;Te++)D.position.set(c(2.98)+(Te%2-.5)*.13,3.95+Te%3*.05,l(-4.22+Te*.143)),D.scale.set(.17,.22,.15),D.rotation.set(Te*.27,Te*.41,0),D.updateMatrix(),He.setMatrixAt(Te,D.matrix);He.instanceMatrix.needsUpdate=!0,He.computeBoundingSphere(),ve.add(He);const Rt=Me("Cubierta metálica inclinada ETI",6.12,.17,9.78,0,6.29,0,B);Rt.rotation.z=-.065;const Ht=Me("Alero sobresaliente ETI",6.16,.16,.35,0,6.29,4.84,O);Ht.rotation.z=-.065;const Lt=document.createElement("canvas");Lt.width=1024,Lt.height=1280;const gt=Lt.getContext("2d");gt.fillStyle="#071c3b",gt.fillRect(0,0,1024,1280),gt.fillStyle="#092a56",gt.fillRect(0,0,1024,800);for(let Te=0;Te<9;Te++){const pt=32+Te*113;gt.fillStyle=Te%2?"#123d6c":"#0a2449",gt.fillRect(pt,45,86,650);for(let rt=0;rt<19;rt++)gt.fillStyle=(rt+Te)%4===0?"#45b8ed":"#1a5589",gt.fillRect(pt+8,70+rt*30,65,4),gt.fillStyle="#7ed0f4",gt.fillRect(pt+13,75+rt*30,5,5)}gt.fillStyle="#e5edf5",gt.textAlign="left",gt.font="bold 58px Arial",gt.fillText("ETI",735,90,230),gt.font="bold 44px Arial",gt.fillText("SENATI",735,145,255),gt.beginPath();for(let Te=0;Te<6;Te++){const pt=Te*Math.PI/3,rt=678+38*Math.cos(pt),yt=91+38*Math.sin(pt);Te?gt.lineTo(rt,yt):gt.moveTo(rt,yt)}gt.closePath(),gt.fill(),gt.strokeStyle="#12355c",gt.lineWidth=8,gt.beginPath(),gt.moveTo(695,76),gt.lineTo(667,76),gt.lineTo(660,90),gt.lineTo(695,96),gt.lineTo(688,108),gt.lineTo(662,108),gt.stroke(),gt.fillStyle="#06152b",gt.fillRect(0,520,1024,285),gt.fillStyle="#f2f4f4",gt.font="bold 62px Arial";for(const[Te,pt]of["ESCUELA DE","TECNOLOGÍAS DE","LA INFORMACIÓN"].entries())gt.fillText(pt,50,598+Te*72,930);gt.fillStyle="#07529a",gt.fillRect(0,805,1024,305),gt.fillStyle="#93b9d8";for(let Te=0;Te<10;Te++)for(let pt=0;pt<2;pt++)gt.fillRect(54+pt*492,844+Te*22,250+Te*71%150,3);gt.fillStyle="#e7e9e6",gt.fillRect(0,1110,1024,170),gt.fillStyle="#8d9ca9";for(let Te=0;Te<5;Te++)gt.fillRect(70+Te*192,1180,85,8);const ye=new In(Lt);ye.colorSpace=an;const et=new je(new yn(c(5.4),5.94),new zn({map:ye}));et.name="Banner institucional ETI R19",et.position.set(0,3.1,l(4.76)),ve.add(et),I("Información Escuela de Tecnologías de la Información",-43,-19.1,"Escuela de Tecnologías de la Información (ETI) · SENATI. Consulta la oferta académica vigente en los canales oficiales. El banner reproduce únicamente el texto identificable en la referencia."),I("Acceso planta baja ETI",-43,-24.75,"Acceso al espacio de recepción recreado. Las aulas superiores no se modelan sin fotografías adicionales.");const ft={x:-39,z:-25,w:5.5,run:4,low:-1.15,high:0},dt=E("Rampa continua de acceso industrial R19.3",c(ft.x),0,l(ft.z));dt.userData.photoReference="CAFETERIA-R13",dt.userData.accessRevision="ETI-ACCESS-R19.3",dt.rotation.y=Math.PI;const Xe=c(ft.w),tt=l(ft.run),bt=new je(rs(Xe,tt,ft.low,ft.high,-1.3,-1.3),Z);bt.name="Pavimento transitable de acceso ETI",bt.receiveShadow=!0,dt.add(bt),d.push({ramp:!0,x:c(ft.x),z:l(ft.z),rot:Math.PI,w:Xe,run:tt,low:ft.low,high:ft.high});for(const Te of[-1,1]){const pt=Te*(Xe/2+.07),rt=new je(rs(.14,tt,ft.low+.16,ft.high+.16,-1.3,-1.3),Z);rt.name="Bordillo lateral rampa ETI",rt.position.x=pt,rt.receiveShadow=!0,dt.add(rt),w(dt,[pt,ft.low,tt/2],[pt,ft.high,-tt/2]);const yt=c(ft.x)-pt;f.push({x0:yt-.075,x1:yt+.075,z0:l(-27),z1:l(-23)})}const $e=E("Reja junto a los contenedores",c(-43.55),0,l(-20.5));$e.userData.photoReference="CAFETERIA-R13",wt($e,1.35),S($e,c(1.35),.1,l(.1),c(.675),.08,0,O,!0);for(const Te of[-42.05,-35.95])N("Columna de portón central",.16,2.65,.16,Te,1.325,-20.5,O,!0);const be=E("Portón abierto de paso al taller",c(-42.05),0,l(-20.5)),me=E("Portón abierto de paso al taller",c(-35.95),0,l(-20.5));for(const Te of[be,me])Te.userData.photoReference="CAFETERIA-R13",wt(Te,2.85);be.rotation.y=Math.PI/2,me.rotation.y=Math.PI/2;for(const Te of[-42.05,-35.95])f.push({x0:c(Te)-.05,x1:c(Te)+.05,z0:l(-23.35),z1:l(-20.5)});I("Portón de acceso industrial",-41,-19.4,"Portón mantenido abierto para el recorrido. Circula por la zona central y respeta la señalización. En el campus real, el acceso a talleres depende del personal autorizado.");const Re=E("Zona de seguridad ETI R19",c(-43),.023,l(-17));Re.userData.photoReference="CAFETERIA-R13";const M=new je(new cr(Math.min(c(1.13),l(1.13)),48),Ce("#679b89",.94));M.rotation.x=-Math.PI/2,Re.add(M);const P=Math.min(c(1.13),l(1.13)),W=new je(new xr(P-.08,P+.025,48),C);W.rotation.x=-Math.PI/2,W.position.y=.003,Re.add(W);const k=document.createElement("canvas");k.width=512,k.height=256;const L=k.getContext("2d");L.clearRect(0,0,512,256),L.font="bold 80px Arial",L.textAlign="center",L.textBaseline="middle",L.fillStyle="#f4f2e8",L.fillText("ZONA",256,79,480),L.fillText("SEGURA",256,176,480);const Y=new In(k);Y.colorSpace=an;const de=new je(new yn(P*1.65,P*.85),new zn({map:Y,transparent:!0,alphaTest:.1,depthWrite:!1}));de.rotation.x=-Math.PI/2,de.rotation.z=Math.PI,de.position.y=.007,Re.add(de),ie("Camión blanco de carga con rejillas",-34.1,-18.1,"#d4d3cb",5.5),ie("Vehículo azul detrás del portón",-43,-26.65,"#315674",2.65);const ge=E("Carretilla de carga R19",c(-32.4),0,l(-18.2));ge.userData.photoReference="CAFETERIA-R13",S(ge,.82,.095,1.15,0,.19,0,O,!0);for(const Te of[-1,1])for(const pt of[-.43,.43]){const rt=new je(new un(.11,.11,.08,10),K);rt.rotation.z=Math.PI/2,rt.position.set(Te*.35,.11,pt),ge.add(rt)}y(ge,[.34,.24,.5],[.34,1.05,.5],.032,b),y(ge,[-.34,.24,.5],[-.34,1.05,.5],.032,b),y(ge,[-.34,1.05,.5],[.34,1.05,.5],.032,b);for(let Te=0;Te<3;Te++)for(let pt=0;pt<2;pt++)S(ge,.35,.32,.52,(pt-.5)*.37,.4+Te*.32,-.04,g),S(ge,.045,.012,.52,(pt-.5)*.37,.565+Te*.32,-.04,Z);I("Zona de carga y descarga",-35.65,-16.3,"Zona de carga recreada. Mantén libre el carril central y evita el área de maniobra. Vehículos estacionados de ambientación, no conducibles."),U("Vereda de carga ETI R19",-31.8,-18.65,1.65,7.15,.12,"brick");for(const Te of[-15.45,-21.6])N("Bordillo amarillo vereda ETI",.12,.12,1.2,-32.67,.06,Te,C);const it=[];for(let Te=0;Te<18;Te++)it.push([-32.65,.017,-14.4+Te*.08,.38,.02,.035]);H("Rejilla de drenaje ETI",it,O);const Ye=a.children.find(Te=>Te.name==="Árbol de tronco blanqueado"&&Math.abs(Te.position.x-c(-30))<.2&&Math.abs(Te.position.z-l(-13))<.2);if(Ye){const Te=new Ft;Te.name="Copa irregular ETI",Te.userData.photoReference="CAFETERIA-R13",Ye.add(Te);const pt=new Sn(m,x,85);for(let rt=0;rt<85;rt++){const yt=rt*2.399963,_t=1.6*Math.sqrt((rt+.5)/85);D.position.set(Math.cos(yt)*_t,4+Math.sin(rt*2.1)*.72,Math.sin(yt)*_t),D.scale.set(.31+rt%4*.055,.29,.36),D.rotation.set(rt*.18,yt,0),D.updateMatrix(),pt.setMatrixAt(rt,D.matrix)}pt.instanceMatrix.needsUpdate=!0,pt.computeBoundingSphere(),pt.castShadow=!0,Te.add(pt),Ye.userData.etiCrown=Te}const lt=re(-30,-14.8,.02,!0,!1,7.2);lt.name="Palmera alta junto a ETI R19",lt.userData.photoReference="CAFETERIA-R13";const ot=E("Farola doble patio ETI",c(-36),0,l(-22));ot.userData.photoReference="CAFETERIA-R13",y(ot,[0,0,0],[0,5.7,0],.055,b);for(const Te of[-1,1])y(ot,[0,5.3,0],[Te*.95,5.85,0],.038,b),S(ot,.3,.085,.16,Te*.95,5.85,0,R);for(let Te=0;Te<3;Te++)y(mt,[c(-50),5.8+Te*.45,l(-24.5)],[c(-28),5.6+Te*.45,l(-24.5)],.009,O);const ut=E("NPC mantenimiento ETI R19",c(-35.35),0,l(-15.65));ut.userData.photoReference="CAFETERIA-R13";const Mt=Ce("#e56d22",.89),st=Ce("#aa795b",.9),Pt=Ce("#e9d99a",.85);S(ut,.39,.52,.24,0,1.08,0,Mt),S(ut,.41,.075,.25,0,1.04,0,Pt);for(const Te of[-.11,.11])S(ut,.065,.49,.252,Te,1.08,0,Pt);const ht=new je(new ri(.16,12,8),st);ht.position.y=1.49,ut.add(ht);const It=[];for(const Te of[-1,1]){const pt=new Ft;pt.userData.photoReference="CAFETERIA-R13",pt.position.set(Te*.105,.83,0),ut.add(pt),S(pt,.17,.7,.18,0,-.35,0,O),S(pt,.18,.11,.25,0,-.75,.04,K),It.push(pt),S(ut,.13,.44,.14,Te*.27,1.08,0,st)}const xt=a.userData.tickCafeR16;a.userData.tickCafeR16=(Te,pt)=>{xt==null||xt(Te,pt);const rt=Te*.001;ut.position.z=l(-15.1+.65*Math.sin(rt*.7)),ut.rotation.y=Math.cos(rt*.7)>0?0:Math.PI,It[0].rotation.x=.28*Math.sin(rt*6),It[1].rotation.x=-It[0].rotation.x,Ye!=null&&Ye.userData.etiCrown&&(Ye.userData.etiCrown.rotation.z=.012*Math.sin(rt*1.1))}}const Nt=E("Taller longitudinal de vidrio y portones azules",0,-1.15,l(-37));S(Nt,c(83),.9,l(11),0,.45,0,_.white,!0),S(Nt,c(83),4.9,l(10.5),0,3.35,0,_.glass),S(Nt,c(85),.45,l(12),0,6,0,_.stone);for(let b=-40;b<=40;b+=4)S(Nt,.1,5.2,.13,c(b),3.1,l(5.3),_.black);for(const b of[-31,-20,12,27]){S(Nt,6,4.7,.14,c(b),3,l(5.35),_.blue);for(let O=.9;O<5.3;O+=.14)S(Nt,5.94,.019,.04,c(b),O,l(5.44),_.black);T(Nt,"TALLER",2.6,.45,c(b),5.6,l(5.45))}for(const b of[-32,-5,31])Fe(b,-26.2,"#e5e7df",Math.PI/2,!0),fe(b-3,-23.4),fe(b+3,-23.4);Pe("Vallado móvil naranja",-35.5,-26,1.8,Math.PI/2);{const b=a.getObjectByName("Vallado móvil naranja");b.position.y=-1.15,f.push({x0:c(-35.5)-.07,x1:c(-35.5)+.07,z0:l(-26)-.9,z1:l(-26)+.9})}for(const b of[-35.25,-34.85,-34.45,-34.05])fe(b,-27.85);for(const[b,O]of[[-8,0],[0,4],[6.6,11]])ue((b+O)/2,34.2,O-b,3.4,-1);for(const b of[-5,2,9])re(b,34.2,-1,b===2,b===-5),ae(b+3.2,34.2,-.95);const J=E("Gabinete rojo e hidrante",c(17),-1.15,l(-28.1));S(J,.7,1.45,.28,0,1,0,_.red,!0),T(J,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const b of[-.26,.26])S(J,.05,.35,.06,b,.18,0,_.red);y(a,[c(24),0,l(-18.8)],[c(24),3,l(-18.8)],.075,_.red),y(a,[c(24),.4,l(-18.8)],[c(25),.4,l(-18.8)],.075,_.red);for(const b of[-28.1]){S(a,c(82),.02,.2,0,-1.132,l(b),_.black);for(let O=-40;O<=40;O+=1)S(a,.05,.025,.23,c(O),-1.12,l(b),_.steel)}for(const b of[-25,-8,10,26,40])for(const O of[-25.3,26.4])S(a,.75,.012,.75,c(b),-1.132,l(O),_.stone);for(let b=0;b<10;b++){const O=-27+b*5.8;S(a,7,.012,.08,c(49),-1.135,l(O),_.white),Fe(49,O+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][b%4],-Math.PI/2,!1,b===4)}for(let b=0;b<7;b++)S(a,5,.012,.45,c(39),-1.13,l(-17+b*.8),_.white);for(let b=0;b<12;b++){const O=S(a,4,.012,.08,c(38),-1.13,l(3+b*1.2),_.yellow);O.rotation.y=-.6}for(const b of[-8,10]){const O=E("Zona de seguridad del estacionamiento",c(42),-1.13,l(b)),R=new je(new cr(3.3,48),Ce("#83b3a2"));R.rotation.x=-Math.PI/2,O.add(R);const B=T(O,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");B.rotation.x=-Math.PI/2}const Oe=o?R2(o,{sx:h,sz:u,root:a,M:_,surface:U,box:S,rail:w,stairs:j,ramp:te,tree:re,planter:ue,bench:xe,collisions:f}):null;if(!o){j("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),j("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),te("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),te("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),U("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),U("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),U("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),ue(36,-15.5,4,6,0),re(36,-17,0,!0),re(36,-14,0,!1,!0);for(const O of[-8,-3])xe(35.4,O,Math.PI/2);const b=E("Monolito rojizo con pedestal azul",c(36),0,l(-1));S(b,.9,.45,.9,0,.22,0,_.blue,!0),S(b,.65,2.05,.65,0,1.47,0,Ce("#bc7259"));for(let O=0;O<4;O++){const R=new je(new Qr(.17,.025,5,12),_.trunk);R.position.set(0,.82+O*.43,.333),b.add(R)}}const Ee=E("Toldo azul del jardín exterior",c(37),-1.15,l(39));S(Ee,15,.12,6,0,3,0,Ce("#478e9f"));for(const b of[-7,0,7])for(const O of[-2.8,2.8])y(Ee,[b,0,O],[b,3,O],.055,_.black),S(Ee,.4,.25,.4,b,.12,O,_.yellow);for(const b of[16,24,33])re(b,34,-1,!1);for(const b of[17,23,30])ae(b,34,-.95);const Ae=E("Mantenimiento de jardines · bolsas y carretilla");for(let b=0;b<13;b++){const O=new je(m,_.bag);O.scale.set(.35+b%3*.05,.32,.3),O.position.set(c(15+b*1.38),-.65,l(32.4+b%2*2.7)),Ae.add(O);const R=new je(new as(.1,.15,5),_.bag);R.position.copy(O.position).add(new $(0,.35,0)),Ae.add(R)}const Ie=E("Carretilla de jardinería",c(17),-1.05,l(29));S(Ie,1.3,.15,.85,0,.35,0,_.trunk);for(const b of[-.5,.5]){y(Ie,[b,.1,0],[b,1,-.7],.028,_.black);const O=new je(new un(.16,.16,.08,10),_.black);O.rotation.z=Math.PI/2,O.position.set(b,.16,.3),Ie.add(O)}for(let b=0;b<3;b++)S(Ie,.25,.4,.25,-.4+b*.38,.64,0,[_.red,_.yellow,_.green][b]);for(const b of[-25,-7,15,31])Ve(b,-28);Ve(42,-20,!0),Ve(-44,22,!0);for(const b of[-14,12]){const O=E("Papelera exterior",c(-32),0,l(b));S(O,.48,.82,.48,0,.41,0,_.black)}const Be=E("Señal de salida y punto de reunión",c(37),-1.15,l(-25));y(Be,[0,0,0],[0,3,0],.045),T(Be,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const We=E("Pabellón colindante blanco y rojo",0,-1.15,l(-53));We.userData.photoReference="CAFETERIA-R13";{const b=Ce("#d2d3d1",.87,.16),O=Ce("#51595c",.9),R=Ce("#a63039",.87),B=Ce("#303b42",.9);b.userData.senatiSurface="metal",S(We,c(100),8.6,l(5),0,4.3,0,b),S(We,c(100.2),.55,l(5.2),0,8.52,0,O);const Z=new Sn(v,O,29),ee=new on;for(let K=0;K<29;K++)ee.position.set(0,.4+K*.28,l(2.525)),ee.scale.set(c(100),.025,.04),ee.updateMatrix(),Z.setMatrixAt(K,ee.matrix);Z.instanceMatrix.needsUpdate=!0,We.add(Z);for(let K=0;K<24;K++){const g=-46+K*4,x=3.8+K*7%5*.82;S(We,c(2.8),.92,.045,c(g),x,l(2.57),K%4===3?O:R)}for(let K=-46;K<49;K+=8)S(We,c(4.4),2.75,.055,c(K),1.5,l(2.58),B),S(We,c(4.65),.15,.12,c(K),2.94,l(2.64),O)}const Qe=E("Pabellón colindante del inicio");Qe.userData.photoReference="CAFETERIA-R13",Qe.userData.visualRevision="ACADEMIC-R21";{let N=function(me,Re,M,P,W,k,L,Y,de,ie=!1){const ge=S(me,c(M),P,l(W),c(k),L,l(Y),de,ie);return ge.name=Re,ge},H=function(me,Re,M,P,W,k,L){const Y=new Ft;Y.name=me,Y.userData.photoReference="CAFETERIA-R13",Qe.add(Y);const de=(Re+M)/2,ie=M-Re,ge=W-P;U(me+" · suelo de recepción",de,P+.8,ie,1.6,I,"tile"),N(Y,"Muro posterior académico",ie,6.15,.25,de,2.35,W,k,!0),N(Y,"Muro lateral académico",.23,6.15,ge,Re,2.35,(P+W)/2,k,!0),N(Y,"Muro lateral académico",.23,6.15,ge,M,2.35,(P+W)/2,k,!0),N(Y,"Límite posterior de recepción",ie,2.7,.22,de,I+1.35,P+1.6,B,!0);for(const[ut,Mt]of[[Re,L-.74],[L+.74,M]]){const st=Mt-ut;N(Y,"Paño inferior académico",st,2.68,.24,(ut+Mt)/2,I+1.34,P,k,!0),N(Y,"Zócalo oscuro",st,.34,.055,(ut+Mt)/2,I+.17,P-.15,ee)}N(Y,"Dintel entrada académica",1.48,.36,.25,L,I+2.51,P,R);for(const ut of[L-.72,L+.72])N(Y,"Marco entrada académica",.09,2.3,.1,ut,I+1.15,P-.12,Z);N(Y,"Franja azul entre niveles",ie+.06,.29,.31,de,2.08,P-.045,R),N(Y,"Volumen superior académico",ie,2.86,ge,de,3.77,(P+W)/2,k);const it=N(Y,"Cubierta metálica inclinada académica",ie+.38,.16,ge+.55,de,5.35,(P+W)/2,ee);it.rotation.x=.028,N(Y,"Alero oscuro frontal",ie+.4,.16,.43,de,5.47,P-.14,B);function Ye(ut,Mt,st,Pt){N(Y,"Marco ventana académica",st+.1,Pt+.1,.08,ut,Mt,P-.15,Z),N(Y,"Vidrio oscuro académico",st,Pt,.035,ut,Mt,P-.207,_.glass);for(const ht of[-st/4,st/4])N(Y,"Montante de ventana",.05,Pt,.055,ut+ht,Mt,P-.24,Z)}if(k===b)for(let ut=Re+1.8;ut<M-1;ut+=3)Ye(ut,3.75,2.55,1.26),Math.abs(ut-L)>2.2&&Ye(ut,.84,2.55,1.28);else{Ye(Re+2.15,3.14,1.65,3.28),N(Y,"Sección vertical azul de edificio beige",.94,4.8,.3,Re+.7,1.68,P-.04,R);for(let Mt=Re+4.25;Mt<M-1.2;Mt+=2.9)Math.abs(Mt-L)>2.1&&Ye(Mt,.85,2.48,1.25);const ut=N(Y,"Marquesina metálica corrugada",ie-3,.11,1,de+.85,1.77,P-.54,Z);ut.rotation.x=-.12;for(let Mt=Re+2;Mt<M-.2;Mt+=.25){const st=N(Y,"Nervadura marquesina",.04,.045,1.02,Mt,1.83,P-.54,B);st.rotation.x=-.12}}U(me+" · descanso de acceso",L,P-.13,1.8,.56,I,"tile");const lt=P-.41-36.8;te("Rampa de acceso · "+me,L,36.8+lt/2,c(1.65),l(lt),-.96,I,Math.PI,-1.28);const ot=new Ft;return ot.name="Información · "+me,ot.position.set(c(L),I,l(P+.4)),ot.userData.campusAction={kind:"info",title:me,body:"Acceso de recepción recreado a partir de fotografías. Las aulas no visibles no se han reconstruido.",range:1.25,priority:-2},Y.add(ot),Y},Ht=function(me,Re,M){const P=new Ft;P.name="Cactus columnar",P.position.set(c(me),.15,l(Re)),P.userData.photoReference="CAFETERIA-R13",Q.add(P);const W=new un(.067,.088,M,9),k=new je(W,x);k.position.y=M/2,k.castShadow=!0,P.add(k);for(const L of[-1,1]){const Y=M*(L<0?.38:.58),de=L*.16;y(P,[0,Y,0],[de,Y+.04,0],.048,x),y(P,[de,Y+.04,0],[de,Y+.33,0],.048,x)}};const b=Ce("#e1e2dc",.94),O=Ce("#91877a",.96),R=Ce("#16447e",.9),B=Ce("#303b3f",.87),Z=Ce("#788589",.65,.35),ee=Ce("#383e41",.92),K=Ce("#8a7c63",.96),g=Ce("#496b3f",.94),x=Ce("#4b785b",.93),C=Ce("#cba64f",.92),D=Ce("#b3ada0",.97);for(const me of[b,O,R,D])me.userData.senatiSurface="concrete";Z.userData.senatiSurface="metal";const I=-.72;{let It=function(Et,Vt,Gt,tn,mn,xn,se=!1){const nt=se?Ye:ot,at=(oe,Le,Je,St,Ut,Ot,Xt=!1,$t=0)=>{if(!(Je-Le<.001||Ut-St<.001))return se?ie(oe,.23,Ut-St,Je-Le,nt+$t,(St+Ut)/2,(Le+Je)/2,Ot,Xt):ie(oe,Je-Le,Ut-St,.23,(Le+Je)/2,(St+Ut)/2,nt+$t,Ot,Xt)};at("Antepecho blanco médico",mn[0][0],xn,Et,Gt,M,!se&&Et<0),at("Dintel blanco médico",mn[0][0],xn,tn,Vt,M,!1);for(let oe=0;oe<mn.length;oe++){const[Le,Je]=mn[oe];oe>0&&at("Pilar blanco entre ventanas",mn[oe-1][1],Le,Gt,tn,M,Et<0);const St=(Ut,Ot,Xt,$t,On,Zn=0)=>at("Marco / cristal Servicio Médico",Ut,Ot,Xt,$t,On,!1,Zn);St(Le,Je,Gt,Gt+.055,W,-.035),St(Le,Je,tn-.055,tn,W,-.035);for(const Ut of[Le,Je,(Le+Je)/2,Le+(Je-Le)*.25,Le+(Je-Le)*.75])St(Ut-.027,Ut+.027,Gt,tn,W,-.035);St(Le,Je,tn-.25,tn-.2,W,-.035),St(Le+.035,Je-.035,Gt+.05,tn-.05,k,.025),Et<0&&!se&&ie("Colisión de ventanal médico",Je-Le,.04,.18,(Le+Je)/2,st-.03,ot,M,!0)}at("Pilar extremo blanco",mn.at(-1)[1],xn,Gt,tn,M,Et<0)},Wt=function(Et,Vt,Gt,tn,mn,xn){var Je,St;const se=document.createElement("canvas");se.width=160,se.height=40;const we=se.getContext("2d");we.clearRect(0,0,160,40),we.fillStyle="#fff",we.font="bold 27px Arial",we.textAlign="center",we.textBaseline="middle",we.fillText(Et,80,20,154);const nt=(St=(Je=we.getImageData)==null?void 0:Je.call(we,0,0,160,40))==null?void 0:St.data;if(!nt){const Ut=S(me,c(Vt),Gt,.022,c(tn),mn,l(xn),W);Ut.name=Et;return}const at=[];for(let Ut=0;Ut<40;Ut++){let Ot=-1;for(let Xt=0;Xt<=160;Xt++){const $t=Xt<160&&nt[(Ut*160+Xt)*4+3]>125;$t&&Ot<0&&(Ot=Xt),!$t&&Ot>=0&&(at.push([Ot,Xt,Ut]),Ot=-1)}}if(!at.length)return;const oe=new Sn(v,W,at.length),Le=new on;oe.name="Letras metálicas 3D · "+Et;for(let Ut=0;Ut<at.length;Ut++){const[Ot,Xt,$t]=at[Ut];Le.position.set(c(tn+(80-(Ot+Xt)/2)*Vt/160),mn+(20-$t-.5)*Gt/40,l(xn)),Le.scale.set(c((Xt-Ot)*Vt/160),Gt/40,.035),Le.updateMatrix(),oe.setMatrixAt(Ut,Le.matrix)}oe.instanceMatrix.needsUpdate=!0,oe.computeBoundingSphere(),oe.castShadow=!0,me.add(oe)};const me=new Ft;me.name="Edificio académico blanco R21",me.userData.photoReference="CAFETERIA-R13",me.userData.visualRevision="MEDICAL-R23",Qe.add(me);const Re={left:-26.2,right:-8,front:32.12,back:49.8,passX:-28,passW:3.1,low:-1.15,landing:-.65,roof:2.12};me.userData.dimensions=Re;const M=Ce("#e4e4df",.94),P=Ce("#173766",.93),W=Ce("#b9baba",.48,.57),k=new jn({color:"#798b90",roughness:.35,metalness:.08,transparent:!0,opacity:.7}),L=Ce("#9f3036",.88,.15),Y=Ce("#b6b6ae",.88),de=Ce("#527a3b",.95);M.userData.senatiSurface="concrete",P.userData.senatiSurface="concrete",W.userData.senatiSurface="metal";const ie=(Et,Vt,Gt,tn,mn,xn,se,we,nt=!1)=>N(me,Et,Vt,Gt,tn,mn,xn,se,we,nt),ge=(Et,Vt,Gt=.025,tn=W)=>y(me,[c(Et[0]),Et[1],l(Et[2])],[c(Vt[0]),Vt[1],l(Vt[2])],Gt,tn),it=(Et,Vt,Gt,tn,mn)=>{const xn=new Ft;return xn.name=Et,xn.position.set(c(Vt),Gt,l(tn)),xn.userData.campusAction=mn,me.add(xn),xn},{left:Ye,right:lt,front:ot,back:ut,low:Mt,landing:st,roof:Pt}=Re,ht=(Ye+lt)/2,xt=-9.25,Te=[[-25.45,-23],[-22.65,-20.2],[-19.85,-17.4],[-17.05,-14.6],[-14.25,-11.8]];ie("Muro azul institucional médico",.78,2.78,.28,-25.85,st+1.39,ot-.045,R,!0),It(st,2.02,.42,1.42,Te,-10.95),ie("Pilar junto a puerta secundaria",.55,2.65,.25,-10.67,st+1.325,ot,M,!0),ie("Pilar extremo acceso secundario",.42,2.65,.25,-8.18,st+1.325,ot,M,!0),ie("Dintel puerta secundaria",2.05,.38,.25,xt,st+2.46,ot,M);for(const Et of[xt-.85,xt+.85])ie("Marco puerta secundaria",.075,2.25,.1,Et,st+1.125,ot-.13,W);ie("Zócalo negro médico",15.1,.2,.1,-18.65,st+.1,ot-.18,ee),ie("Franja azul entre niveles médico",lt-Ye+.12,.3,.46,ht,2.08,ot-.14,R),It(2.23,5.28,3.04,4.6,[[-26.08,-23.35],[-22.98,-20.25],[-19.88,-17.15],[-16.78,-14.05],[-13.68,-10.95],[-10.58,-8.12]],lt),ie("Losa entre niveles",lt-Ye,.18,ut-ot,ht,2.18,(ut+ot)/2,M),ie("Muro lateral este médico",.23,5.94,ut-ot,lt,(5.28+st)/2,(ut+ot)/2,M,!0),ie("Muro posterior médico",lt-Ye,5.94,.24,ht,(5.28+st)/2,ut,M,!0);for(const[Et,Vt]of[[ot,34.45],[35.95,ut]])ie("Muro lateral médico con vano real",.24,2.68,Vt-Et,Ye,st+1.34,(Et+Vt)/2,M,!0);ie("Dintel puerta lateral Servicio Médico",.24,.45,1.5,Ye,st+2.44,35.2,M);for(const Et of[34.45,35.95])ie("Marco puerta lateral médico",.09,2.2,.07,Ye-.12,st+1.1,Et,W);It(2.23,5.28,3.1,4.55,[[32.24,34.6],[35,37.5],[38,40.6]],ut,!0);const rt=ie("Cubierta metálica azul Servicio Médico",lt-Ye+.45,.15,ut-ot+.48,ht,5.34,(ut+ot)/2,P);rt.rotation.x=.012,ie("Alero superior oscuro médico",lt-Ye+.45,.13,.35,ht,5.34,ot-.2,P),ie("Volumen técnico posterior médico",5.8,1.04,4.2,-17.9,5.66,46.7,M),ie("Cubierta técnica posterior médico",6.02,.13,4.45,-17.9,6.24,46.7,P),ie("Aire acondicionado exterior médico",.82,.56,.29,-19.65,1.73,ot-.22,M);const yt=new je(new un(.2,.2,.035,20),B);yt.rotation.x=Math.PI/2,yt.position.set(c(-19.65),1.73,l(ot-.39)),me.add(yt);const _t=a.getObjectByName("Isotipo SENATI en relieve"),Bt=a.getObjectByName("Marca azul del isotipo");for(const[Et,Vt]of[[_t,ot-.21],[Bt,ot-.255]])if(Et){const Gt=Et.clone();Gt.name="Isotipo SENATI Servicio Médico",Gt.rotation.set(0,Math.PI,0),Gt.scale.set(.4,.4,.4),Gt.position.set(c(-25.85),1.72,l(Vt)),me.add(Gt)}Wt("SENATI",.64,.21,-25.85,1.31,ot-.23),Wt("Servicio",.7,.23,-25.85,.86,ot-.23),Wt("Médico",.65,.23,-25.85,.6,ot-.23);const jt=-29.55,Qt=-26.33,dn=Qt-jt,qt=(jt+Qt)/2;ie("Losa de unión terraza existente",dn,.24,5.9,qt,Pt-.12,34.95,Y),ie("Viga azul continua del pasadizo",dn,.48,.33,qt,Pt-.34,32.1,R),ie("Muro blanco lateral del pasadizo",.22,2.45,7.55,jt,st+1.225,36.15,M,!0),ie("Zócalo oscuro del pasadizo",.07,.16,7.55,jt+.14,st+.08,36.15,ee);for(const Et of[33.4,35.4,37])ie("Luminaria interior Servicio Médico",.72,.045,.18,qt,1.85,Et,M);for(const Et of[32.03,37.87]){for(const Vt of[.26,.57,1.02])ge([-29.65,Pt+Vt,Et],[Ye,Pt+Vt,Et]);for(const Vt of[-28.9,-27.5,Ye])ge([Vt,Pt,Et],[Vt,Pt+1.03,Et])}U("Pasadizo cubierto Servicio Médico R23",qt,36.1,dn-.24,8.82,st,"tile");const pn=E("Escalera Servicio Médico R23",c(qt),0,l(31.05));pn.userData.photoReference="CAFETERIA-R13",pn.rotation.y=Math.PI;const Tn=l(1.3),En=c(2.75),ds=(st-Mt)/3;for(let Et=0;Et<3;Et++){const Vt=(Et+1)*ds,Gt=S(pn,En,Vt,Tn/3,0,Mt+Vt/2,Tn/2-(Et+.5)*Tn/3,Y);Gt.name="Peldaño médico "+(Et+1);const tn=S(pn,En,.095,.024,0,Mt+Vt-.047,Tn/2-Et*Tn/3-.008,C);tn.name="Contrahuella ocre médico"}d.push({stairs:!0,stepCount:3,x:c(qt),z:l(31.05),rot:Math.PI,w:En,run:Tn,low:Mt,high:st});for(const Et of[-1,1]){const Vt=Et*(En/2+.1),Gt=new je(rs(.18,Tn,Mt+.56,st+.56,Mt-.08,Mt-.08),R);Gt.name="Murete azul macizo Servicio Médico",Gt.position.x=Vt,Gt.castShadow=Gt.receiveShadow=!0,pn.add(Gt);const tn=c(qt)-Vt;f.push({x0:tn-.09,x1:tn+.09,z0:l(30.4),z1:l(31.7)})}U("Camino adoquinado Servicio Médico R23",qt,29.92,2.8,.96,Mt,"brick");const Cn=new je(rs(c(2.6),l(1.9),Mt,st,Mt-.12,Mt-.12),Y);Cn.name="Rampa posterior del pasadizo R23",Cn.position.set(c(qt),0,l(41.45)),me.add(Cn),d.push({ramp:!0,x:c(qt),z:l(41.45),rot:0,w:c(2.6),run:l(1.9),low:Mt,high:st});const wn=-9.25;U("Acceso alternativo médico",wn,29,1.75,2.8,Mt,"concrete"),te("Rampa de acceso · Edificio académico blanco R21",wn,30.7,c(1.55),l(2.2),Mt,st,Math.PI,-1.28),U("Descanso entrada alternativa médica",wn,32,1.68,.44,st,"tile"),U("Interior provisional Servicio Médico",ht,37.2,lt-Ye-.35,10.15,st,"tile"),U("Umbral lateral Servicio Médico",Ye,35.2,.9,1.46,st,"tile"),ie("Tabique consultorio provisional",.16,2.65,3,-19.9,st+1.325,37.9,M,!0),ie("Tabique posterior recepción médica",lt-Ye-.35,2.65,.2,ht,st+1.325,42,M,!0),ie("Mostrador médico",1.55,1.02,.55,-23.1,st+.51,37.75,R,!0),ie("Cubierta mostrador",1.65,.08,.68,-23.1,st+1.06,37.75,M),ie("Camilla provisional",.75,.68,1.88,-17.7,st+.34,38.6,W,!0),ie("Colchón camilla",.78,.15,1.9,-17.7,st+.755,38.6,M),ie("Escritorio consultorio",1.3,.76,.64,-15.6,st+.38,39.3,Y,!0),ie("Armario médico",.8,1.85,.42,-13.5,st+.925,41.65,M,!0);for(const Et of[-24.7,-23.9,-23.1]){ie("Asiento de sala de espera",.48,.11,.49,Et,st+.45,33.1,P,!0),ie("Respaldo sala de espera",.48,.48,.08,Et,st+.72,32.87,P);for(const Vt of[-.17,.17])ie("Pata asiento",.055,.4,.055,Et+Vt,st+.2,33.1,W);it("Asiento médico "+Et,Et,st,33.1,{kind:"chair",title:"Sentarse · Servicio Médico",seatTop:st+.5,yaw:0,range:1.4,priority:1})}const Mn=new Ft;Mn.name="NPC atención Servicio Médico",Mn.userData.photoReference="CAFETERIA-R13",Mn.position.set(c(-23.1),st,l(38.35)),me.add(Mn),S(Mn,.38,.55,.23,0,1.1,0,M);const Pn=new je(new ri(.15,12,8),Ce("#b68e71",.9));Pn.position.y=1.51,Mn.add(Pn);for(const Et of[-1,1])S(Mn,.15,.74,.18,Et*.1,.4,0,P),S(Mn,.12,.47,.14,Et*.26,1.06,0,M);it("Información Servicio Médico",-23.1,st,37,{kind:"info",title:"Servicio Médico · orientación",body:"Recepción virtual. En una emergencia real, avisa al personal del campus o a los servicios de emergencia. El interior es una propuesta del videojuego.",range:1.6,priority:2}),it("Edificio académico blanco R21",wn,st,32.5,{kind:"info",title:"Edificio académico blanco R21",body:"Servicio Médico · acceso alternativo y recepción virtual.",range:1.25,priority:-2});for(const[Et,Vt]of[[-25.9,-10.5],[-32.15,-30]]){U("Jardín Servicio Médico R23",(Et+Vt)/2,31.2,Vt-Et,1.16,-1,"grass");for(const Gt of[Et,Vt])ie("Bordillo jardín médico",.085,.15,1.2,Gt,-1.075,31.2,C);for(let Gt=Et+.15;Gt<Vt;Gt+=1.45)ie("Poste blanco jardín médico",.037,.44,.037,Gt,-.78,30.62,M);ge([Et+.12,-.66,30.62],[Vt-.12,-.66,30.62],.009,M),ge([Et+.12,-.82,30.62],[Vt-.12,-.82,30.62],.009,M)}const li=E("Árbol cónico Servicio Médico R23",c(-20.3),-1,l(31.22));li.userData.photoReference="CAFETERIA-R13",y(li,[0,0,0],[0,4.25,0],.095,_.trunk);const Ci=new Sn(m,de,125),Pi=new on;for(let Et=0;Et<125;Et++){const Vt=(Et+.5)/125,Gt=Et*2.399963,tn=(.62*(1-Vt)+.09)*(.35+.65*(Et*19%31)/31);Pi.position.set(Math.cos(Gt)*tn,.35+Vt*3.85,Math.sin(Gt)*tn);const mn=.24*(1-Vt)+.08;Pi.scale.set(mn*1.4,mn*1.55,mn*1.25),Pi.rotation.set(0,Gt,Et*.11),Pi.updateMatrix(),Ci.setMatrixAt(Et,Pi.matrix)}Ci.instanceMatrix.needsUpdate=!0,Ci.computeBoundingSphere(),Ci.castShadow=!0,li.add(Ci),f.push({x0:c(-20.3)-.12,x1:c(-20.3)+.12,z0:l(31.22)-.12,z1:l(31.22)+.12});const Hn=-31.3,Qn=31.35;ie("Base gabinete contra incendios médico",.88,.19,.67,Hn,-.99,Qn,Y,!0),ie("Gabinete rojo Servicio Médico",.79,.96,.24,Hn,-.13,Qn,L,!0);for(const Et of[Hn-.33,Hn+.33])ie("Soporte gabinete rojo",.065,.54,.065,Et,-.625,Qn,L);ge([Hn-.52,-.91,Qn],[Hn-.52,.7,Qn],.04,L),ge([Hn-.63,.65,Qn],[Hn-.41,.65,Qn],.046,L),it("Gabinete médico información",Hn,-1.15,Qn-.55,{kind:"info",title:"Gabinete contra incendios",body:"Equipo de protección. No manipular sin capacitación ni autorización.",range:1.4});const Di=-30.4,Wn=30;for(const Et of[Di-.34,Di+.34])ie("Soporte panel orientación",.045,1.4,.045,Et,-.45,Wn,W);ie("Panel orientación médico",.74,1,.07,Di,-.24,Wn,M,!0),ie("Cubierta blanca panel orientación",.9,.075,.23,Di,.3,Wn,M);const Ns=T(me,`SENATI
ORIENTACIÓN
↑ SERVICIO MÉDICO`,c(.7),.9,c(Di),-.24,l(Wn-.05),"#174a98",Math.PI);Ns.name="Panel institucional de orientación R23",it("Panel mapa Servicio Médico",Di,-1.15,Wn-.55,{kind:"info",title:"Orientación · Servicio Médico",body:"Estás junto al corredor inferior y la vía lateral. Servicio Médico: sube las tres gradas. Corredor académico: continúa a la derecha. Consulta el minimapa del campus.",range:1.55,priority:1})}H("Edificio académico beige R21",-6.8,18,39.7,49.8,O,5.3),U("Vereda longitudinal académica R21",4.9,36.15,26.6,1.3,-.96,"brick");for(const me of[5.3])U("Senda de acceso a edificio R21",me,33.65,1.72,3.7,-.96,"concrete");const Q=E("Jardín árido junto a la pirámide R21");Q.userData.photoReference="CAFETERIA-R13";const q=-27.55,ve=21,Me=2.65,ke=1.25;N(Q,"Jardinera árida de piedra",Me,.12,ke,q,.06,ve,D,!0),N(Q,"Tierra jardín árido",Me-.12,.025,ke-.12,q,.127,ve,K);for(const me of[ve-ke/2,ve+ke/2])N(Q,"Borde amarillo jardín árido",Me,.15,.1,q,.075,me,C);for(const me of[q-Me/2,q+Me/2])N(Q,"Borde amarillo jardín árido",.1,.15,ke,me,.075,ve,C);const He=new on,Rt=new Sn(new lr(1,0),D,170);Rt.name="Piedras ornamentales instanciadas";for(let me=0;me<170;me++){const Re=q-Me*.45+Me*.9*(me*71%173)/173,M=ve-ke*.4+ke*.8*(me*43%179)/179;He.position.set(c(Re),.16,l(M)),He.scale.set(.035+me%4*.013,.025+me%3*.008,.04+me%5*.009),He.rotation.set(me*.42,me*.87,0),He.updateMatrix(),Rt.setMatrixAt(me,He.matrix)}Rt.instanceMatrix.needsUpdate=!0,Rt.computeBoundingSphere(),Q.add(Rt),Ht(q-.8,ve+.12,1.22),Ht(q+.18,ve-.3,1.55),Ht(q+.94,ve+.16,1.03);for(const[me,Re]of[[q-.3,ve+.28],[q+.55,ve+.27]]){const M=new Ft;M.name="Agave jardín árido",M.position.set(c(me),.15,l(Re)),M.userData.photoReference="CAFETERIA-R13",Q.add(M);for(let P=0;P<9;P++){const W=P*2.399963,k=[-.06,0,0,.06,0,0,.065,.22,.23,0,.6,.43,-.065,.22,.23],L=new Kt;L.setAttribute("position",new kt(k,3)),L.setIndex([0,1,2,0,2,4,4,2,3]),L.computeVertexNormals();const Y=new je(L,new ln({color:"#3f6654",roughness:.93,side:rn}));Y.rotation.y=W,M.add(Y)}}const Lt=new je(new un(.18,.13,.27,12),b);Lt.position.set(c(q-.18),.28,l(ve-.32)),Q.add(Lt);const gt=new ln({color:"#dfddd0",roughness:.58,emissive:"#ffdeaa",emissiveIntensity:0});for(const me of[-15,-3,9,21,31]){const Re=me===31?31.85:23.03,M=me===31?-1.15:-.96,P=E("Poste rojo con luminaria",c(me),M,l(Re));P.userData.photoReference="CAFETERIA-R13";const W=Ce("#874438",.89,.12),k=new xc([new $(0,0,0),new $(0,4,0),new $(0,4.85,.16),new $(0,5.35,.85),new $(0,5.48,1.3)]),L=new je(new ro(k,22,.047,7,!1),W);L.castShadow=!0,P.add(L),S(P,.24,.14,.24,0,.07,0,Z),S(P,.2,.105,.38,0,5.45,1.34,ee),S(P,.16,.025,.29,0,5.39,1.34,gt)}const ye=[];for(const me of[-26,-12,2]){const M=a.children.filter(k=>/Árbol de tronco blanqueado|Palmera de tronco blanqueado/.test(k.name)).find(k=>Math.abs(k.position.x-c(me))<.1&&Math.abs(k.position.z-l(34.2))<.1);if(!M||M.name.includes("Palmera"))continue;const P=new Ft;P.userData.photoReference="CAFETERIA-R13",P.position.y=4,M.add(P),ye.push(P);const W=new Sn(m,g,42);for(let k=0;k<42;k++){const L=k*2.399963,Y=1.45*Math.sqrt((k+.5)/42);He.position.set(Math.cos(L)*Y,.15+Math.sin(k*2.1)*.33,Math.sin(L)*Y),He.scale.set(.44,.22,.38),He.rotation.set(k*.1,L,0),He.updateMatrix(),W.setMatrixAt(k,He.matrix)}W.instanceMatrix.needsUpdate=!0,W.computeBoundingSphere(),W.castShadow=!0,P.add(W)}for(const[me,Re]of[[7.4,34.2]]){const M=E("Árbol cónico académico R21",c(me),-1,l(Re));M.userData.photoReference="CAFETERIA-R13",y(M,[0,0,0],[0,3.9,0],.1,_.trunk);for(let P=0;P<6;P++){const W=new je(new as(.67-P*.078,1.1,9),g);W.position.y=1.1+P*.54,W.castShadow=!0,M.add(W)}}const et=E("Relieve distante vía lateral R21",c(195),-1.3,0);et.userData.visualOnly=!0;const ft=[],dt=[];for(let me=0;me<=72;me++){const Re=-100+me*200/72,M=11+4.8*Math.sin(me*.16)+2.4*Math.cos(me*.35)+1.1*Math.sin(me*.81);if(ft.push(0,0,l(Re),c(6+2*Math.sin(me*.3)),Math.max(4,M),l(Re)),me<72){const P=me*2;dt.push(P,P+1,P+2,P+1,P+3,P+2)}}const Xe=new Kt;Xe.setAttribute("position",new kt(ft,3)),Xe.setIndex(dt),Xe.computeVertexNormals(),et.add(new je(Xe,new ln({color:"#96979a",roughness:1,side:rn})));const tt=E("NPC vía académica R21",c(-4.5),-.96,l(36.15));tt.userData.photoReference="CAFETERIA-R13",S(tt,.38,.52,.24,0,1.1,0,R);const bt=new je(new ri(.16,12,8),Ce("#b98b6e",.9));bt.position.y=1.51,tt.add(bt);const wt=[];for(const me of[-1,1]){const Re=new Ft;Re.userData.photoReference="CAFETERIA-R13",Re.position.set(me*.105,.85,0),tt.add(Re),S(Re,.17,.7,.19,0,-.35,0,B),S(Re,.18,.11,.25,0,-.75,.03,ee),wt.push(Re)}let $e=null,be=-1/0;ct.userData.animate=me=>{var M,P,W;const Re=me*.001;if(!$e&&me-be>1e3){let k=a;for(;k.parent;)k=k.parent;$e=k.getObjectByName("Cielo atmosférico · solo visual"),be=me}gt.emissiveIntensity=(((W=(P=(M=$e==null?void 0:$e.material)==null?void 0:M.uniforms)==null?void 0:P.night)==null?void 0:W.value)||0)*1.8,tt.position.x=c(-4.5+2.3*Math.sin(Re*.38)),tt.rotation.y=Math.cos(Re*.38)>0?Math.PI/2:-Math.PI/2,wt[0].rotation.x=.29*Math.sin(Re*6),wt[1].rotation.x=-wt[0].rotation.x;for(let k=0;k<ye.length;k++)ye[k].rotation.z=.013*Math.sin(Re*1.1+k)}}{const b=a.userData.tickCafeR16;a.userData.tickCafeR16=(O,R)=>{var B,Z;b==null||b(O,R),(Z=(B=ce.userData).animate)==null||Z.call(B,O)}}{const b=a.userData.tickCafeR16;a.userData.tickCafeR16=(O,R)=>{var B,Z;b==null||b(O,R),(Z=(B=ct.userData).animate)==null||Z.call(B,O)}}I2({root:a,X:c,Z:l,group:E,box:S,beam:y,surface:U,mat:Ce,board:T,collisions:f,leafGeo:m,boxGeo:v,M:_});const At={left:c(-102),right:c(65),back:l(-44),front:l(59.5)},Dt=[{n:1,x:c(Ue),z:l(29),time:"00:00"},{n:2,x:c(Ue),z:l(21),time:"00:24"},{n:3,x:c(-39),z:l(8),time:"00:51"},{n:4,x:c(-39),z:l(-8),time:"01:12"},{n:5,x:c(0),z:l(-25),time:"02:03"},{n:6,x:c(42),z:l(-21),time:"03:18"},{n:7,x:c(33),z:l(29),time:"04:54"}];function V(b,O,R){const B=O-b.x,Z=R-b.z;return{x:Math.cos(b.rot)*B-Math.sin(b.rot)*Z,z:Math.sin(b.rot)*B+Math.cos(b.rot)*Z}}function A(b,O){for(const B of d.filter(Z=>Z.ramp||Z.stairs)){const Z=V(B,b,O);if(Math.abs(Z.x)<=B.w/2+.025&&Math.abs(Z.z)<=B.run/2+.025){const ee=L2((B.run/2-Z.z)/B.run,0,1);return B.low+(B.high-B.low)*(B.stepCount?Math.max(0,Math.min(B.stepCount,Math.ceil(ee*B.stepCount-1e-8)))/B.stepCount:ee)}}let R=-1.15;for(const B of d)B.ramp||B.stairs||b>=B.x0&&b<=B.x1&&O>=B.z0&&O<=B.z1&&(R=Math.max(R,B.y));return R}function he(b,O,R=.18){const{x:B,z:Z}=O;if(B<At.left+R||B>At.right-R||Z<At.back+R||Z>At.front-R)return!1;const ee=B>=c(-56)+R&&B<=c(65)-R&&Z>=l(-44)+R&&Z<=l(43)-R,K=B<=c(-49)+R&&B>=c(-102)+R&&Z>=l(9)+R&&Z<=l(59.5)-R,g=B>=c(-59.55)+R&&B<=c(-55.5)&&Z>=l(-1.93)+R&&Z<=l(6.03)-R;return!ee&&!K&&!g||f.some(x=>B>x.x0-R&&B<x.x1+R&&Z>x.z0-R&&Z<x.z1+R)?!1:Math.abs(A(B,Z)-A(b.x,b.z))<=.3}const G=new Map;a.updateWorldMatrix(!0,!0);const pe=a.matrixWorld.clone().invert();a.traverse(b=>{var R;if(!b.isMesh||!b.geometry.parameters||b.material.map||Array.isArray(b.material)||((R=b.parent)==null?void 0:R.userData.photoReference)==="CAFETERIA-R13")return;const O=JSON.stringify(b.geometry.parameters)+"/"+b.geometry.type+"/"+b.material.uuid;G.has(O)||G.set(O,[]),G.get(O).push(b)});for(const b of G.values()){if(b.length<3)continue;const O=b[0],R=new Sn(O.geometry,O.material,b.length);R.name="Mobiliario exterior repetido",R.castShadow=b.some(B=>B.castShadow),R.receiveShadow=!0,b.forEach((B,Z)=>{R.setMatrixAt(Z,pe.clone().multiply(B.matrixWorld)),B.removeFromParent()}),R.instanceMatrix.needsUpdate=!0,a.add(R)}return{root:a,bounds:At,route:Dt,collisions:f,heightAt:A,canWalk:he,inventory:p,rearAtrium:Oe}}const $i=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1,reflections:!1,particles:0,post:!1,ao:!1,bloom:!1,msaa:0}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:2048,enabled:!0,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:23e5,bump:!0,reflections:!0,particles:100,post:!1,ao:!1,bloom:!1,msaa:2}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:3072,enabled:!0,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:36e5,bump:!0,reflections:!0,particles:180,post:!0,ao:!0,bloom:!1,msaa:2}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0,reflections:!0,particles:320,post:!0,ao:!0,bloom:!0,msaa:4})});function du(i,e="alto"){return Object.hasOwn($i,i)?i:Object.hasOwn($i,e)?e:"alto"}function U2(i,e,t,n,s=1){return Math.max(.55,Math.min(e,i.dpr,Math.sqrt(i.pixels/Math.max(1,t*n)))*Math.max(.65,Math.min(1,s)))}function N2(i,e){return e<48?Math.max(.65,i-.1):e<54?Math.max(.65,i-.05):e>=59?Math.min(1,i+.025):i}const Ka=Object.freeze({day:{sky:13889023,ground:11314074,hemi:1.48,sun:2.28,fill:.36,sunColor:16774630,environment:1.18},sunset:{sky:15841680,ground:9269353,hemi:1.15,sun:1.68,fill:.4,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1582915,ground:5464445,hemi:.75,sun:.24,fill:.42,sunColor:10863862,environment:.32}}),F2=Object.freeze(["shadows","reflections","particles","post","ao","bloom"]);function pu(i={}){const e={};for(const t of F2)typeof(i==null?void 0:i[t])=="boolean"&&(e[t]=i[t]);return typeof(i==null?void 0:i.resolution)=="number"&&Number.isFinite(i.resolution)&&(e.resolution=Math.max(.65,Math.min(1,i.resolution))),typeof(i==null?void 0:i.cycle)=="number"&&Number.isFinite(i.cycle)&&(e.cycle=Math.max(60,Math.min(1800,i.cycle))),e}function ao(i,e={}){const t=$i[du(i)],n=pu(e);return{shadows:n.shadows??t.enabled,reflections:n.reflections??t.reflections,particles:n.particles===!1?0:n.particles===!0?Math.max(100,t.particles):t.particles,post:n.post??t.post,ao:n.ao??t.ao,bloom:n.bloom??t.bloom,resolution:n.resolution??1,cycle:n.cycle??360}}function O2(i={}){return{exposure:Math.max(.65,Math.min(1.65,Number.isFinite(i.exposure)?i.exposure:1)),fov:Math.max(32,Math.min(85,Number.isFinite(i.fov)?i.fov:55)),hideParticles:i.hideParticles===!0}}const Ph=360;function B2(i,e=Ph){e=Math.max(60,Number(e)||Ph);const t=(i%e+e)%e/e*4,n=Math.floor(t),s=t-n,r=["day","sunset","night","sunset"];return{from:r[n],to:r[(n+1)%4],mix:s*s*(3-2*s)}}const Dh={rain:["#60788d","#adbfce","#c0cbd3"],day:["#4b9cec","#d3edff","#f4f9ff"],sunset:["#7967ab","#f3bb83","#ffe0b3"],night:["#111c43","#263f66","#667c9b"]};function Al(i){return{...Ka[i]||Ka.day,hemiColor:i==="night"?11192056:11917055,palette:Dh[i]||Dh.day,night:i==="night"?1:0,cloudAmount:i==="rain"?.96:i==="night"?.27:.69}}function ed(i,e,t){const n=(o,a)=>o+(a-o)*t,s=(o,a)=>new zt(o).lerp(new zt(a),t),r={};for(const o of["hemi","sun","fill","environment","night","cloudAmount"])r[o]=n(i[o],e[o]);for(const o of["sky","ground","hemiColor","sunColor"])r[o]=s(i[o],e[o]);return r.palette=i.palette.map((o,a)=>s(o,e.palette[a])),r}function Qa(i,e,t){var h,u;const{scene:n,hemi:s,sun:r,fill:o}=i;e.currentClimate=t,(h=n.background)!=null&&h.isColor?n.background.set(t.sky):n.background=new zt(t.sky),(u=n.fog)==null||u.color.copy(n.background);const a=e.preview?0:e.interiorBlend||0;if(s&&(s.intensity=t.hemi+(Math.max(.95,t.hemi)-t.hemi)*a,s.groundColor.set(t.ground),s.color.set(t.hemiColor)),r&&(r.color.set(t.sunColor),r.intensity=t.sun),o&&(o.intensity=t.fill+.16*a),n.environmentIntensity=e.environmentBase*t.environment,e.sky){e.sky.visible=!e.preview;const c=e.sky.material.uniforms;for(const[l,f]of["zenith","horizon","cloud"].entries())c[f].value.set(t.palette[l]);c.night.value=t.night,c.cloudAmount.value=t.cloudAmount}}function k2(i,e,t){var o;const{from:n,to:s,mix:r}=B2(t,(o=e.features)==null?void 0:o.cycle);Qa(i,e,ed(Al(n),Al(s),r))}function V2(i=320){const e=new Kt,t=new Float32Array(i*6),n=[];let s=71;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296);for(let h=0;h<i;h++)n.push([(r()-.5)*24,r()*12,(r()-.5)*24,7+r()*4]);e.setAttribute("position",new Fn(t,3).setUsage(pf)),e.setDrawRange(0,i*2);const o=new Ls({color:12049407,transparent:!0,opacity:.28,depthWrite:!1}),a=new mr(e,o);return a.name="Lluvia visual de sesión",a.frustumCulled=!1,a.visible=!1,a.userData.visualOnly=!0,{mesh:a,update(h,u,c=i){a.position.set(u.x,u.y-3,u.z);const l=Math.min(i,c);e.setDrawRange(0,l*2);for(let f=0;f<l;f++){const d=n[f];d[1]-=d[3]*Math.min(.05,Math.max(0,h)),d[1]<0&&(d[1]+=12);const p=f*6;t.set([d[0],d[1],d[2],d[0]+.055,d[1]+.36,d[2]+.035],p)}e.attributes.position.needsUpdate=!0},dispose(){a.removeFromParent(),e.dispose(),o.dispose()}}}function G2(i=64){const e=new Kt,t=new Float32Array(i*3);for(let r=0;r<i;r++){const o=r*2.399963,a=4+r%17*.78;t.set([Math.cos(o)*a,r%11*.6,Math.sin(o)*a],r*3)}e.setAttribute("position",new Fn(t,3));const n=new eu({color:16769968,size:.045,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0}),s=new Cf(e,n);return s.name="Partículas ambientales · solo visual",s.userData.visualOnly=!0,s.frustumCulled=!1,s.visible=!1,{mesh:s,update(r,o,a){s.position.set(o.x,o.y-3+Math.sin(r*4e-4)*.4,o.z),s.rotation.y=r*35e-6,e.setDrawRange(0,Math.min(i,a))}}}function H2(){const i=new _n({uniforms:{zenith:{value:new zt("#4b9cec")},horizon:{value:new zt("#d3edff")},cloud:{value:new zt("#f4f9ff")},time:{value:0},night:{value:0},cloudAmount:{value:.7}},vertexShader:`varying vec3 vDirection;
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
   }`,side:Un,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),e=new je(new mi(1,1,1),i);return e.name="Cielo atmosférico · solo visual",e.scale.setScalar(450),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.visualRevision="R6.1-CAMPUS",e}function W2(i,e){const t=Math.max(6,Math.min(180,Number(e)||56));return i?{left:-t,right:t,top:t,bottom:-t,near:.2,far:35}:{left:-t,right:t,top:t*.83,bottom:-t*.83,near:1,far:t*3.6}}class X2 extends bf{constructor(){super();const e=new mi;e.deleteAttribute("uv");const t=new ln({side:Un}),n=new ln,s=new oo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new je(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Sn(e,n,6),a=new on;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const h=new je(e,nr(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const u=new je(e,nr(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const c=new je(e,nr(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);const l=new je(e,nr(43));l.position.set(-.462,8.89,14.52),l.scale.set(4.38,5.441,.088),this.add(l);const f=new je(e,nr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new je(e,nr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function nr(i){return new kf({color:0,emissive:16777215,emissiveIntensity:i})}const na=new $(Math.cos(48*Math.PI/180)*Math.sin(46*Math.PI/180),Math.sin(48*Math.PI/180),Math.cos(48*Math.PI/180)*Math.cos(46*Math.PI/180)).normalize();let Wi=null;function q2(){if(Wi)return Wi;const i=512,e=256,t=new Float32Array(i*e*4);for(let n=0;n<e;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,o=(n+.5)/e,a=Math.PI*o,h=(r-.5)*2*Math.PI,u=Math.cos(a),c=Math.sin(a)*Math.cos(h),l=Math.sin(a)*Math.sin(h),f=Math.exp(-Math.abs(u)*5),d=Math.max(0,c*na.x+u*na.y+l*na.z),p=24*Math.pow(d,1800)+1.7*Math.pow(d,48),_=(n*i+s)*4,v=u>0;t.set([(v?.32+.42*f:.19)+p,(v?.57+.26*f:.17)+p*.89,(v?.98+.04*f:.14)+p*.73,1],_)}return Wi=new Mr(t,i,e,$n,fi),Wi.mapping=Wr,Wi.colorSpace=us,Wi.minFilter=Wi.magFilter=ai,Wi.needsUpdate=!0,Wi}function j2(i,e=!1){const t=new $a(i);let n;try{return e?(n=new X2,t.fromScene(n,.05)):t.fromEquirectangular(q2())}finally{n==null||n.dispose(),t.dispose()}}function td(i,e,t,n=!1){var s;if(!e.sky){const r=H2();i.add(r),e.sky=r}e.sky.visible=!n,n||(i.fog||(i.fog=new dc(13623541,.0028)),i.fog.isFogExp2&&(i.fog.density=t==="rain"?.005:t==="night"?.0032:.0016),i.fog.color.copy((s=i.background)!=null&&s.isColor?i.background:new zt(13889023)))}function Y2(i,e,t){if(!i)return;e?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(na).multiplyScalar(Math.max(65,t*1.65)),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,W2(e,t)),n.updateProjectionMatrix(),i.shadow.bias=-3e-4,i.shadow.normalBias=.028,i.shadow.radius=2.5,i.shadow.needsUpdate=!0}const As={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Us{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Z2=new _c(-1,1,1,-1,0,1);class J2 extends Kt{constructor(){super(),this.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new kt([0,2,0,0,2,0],2))}}const $2=new J2;class Sc{constructor(e){this._mesh=new je($2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Z2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class K2 extends Us{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof _n?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=yi.clone(e.uniforms),this.material=new _n({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Sc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ih extends Us{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Q2 extends Us{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ex{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ze);this._width=n.width,this._height=n.height,t=new Yn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ci}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new K2(As),this.copyPass.material.blending=Ln,this.clock=new Xf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ih!==void 0&&(o instanceof Ih?n=!0:o instanceof Q2&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class tx extends Us{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new zt}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const qo={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ze},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new nn},cameraProjectionMatrixInverse:{value:new nn},cameraWorldMatrix:{value:new nn},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new $(-1,-1,-1)},sceneBoxMax:{value:new $(1,1,1)}},vertexShader:`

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

		}`},cl={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function nx(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=ix(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=t[o],h=2*Math.PI*a/n,u=new $(Math.cos(h),Math.sin(h),0).normalize();s[o*4]=(u.x*.5+.5)*255,s[o*4+1]=(u.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new Mr(s,e,e);return r.wrapS=Vn,r.wrapT=Vn,r.needsUpdate=!0,r}function ix(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}const Yo={defines:{SAMPLES:16,SAMPLE_VECTORS:nd(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ze},cameraProjectionMatrixInverse:{value:new nn},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function nd(i,e,t){const n=sx(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function sx(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new $(Math.cos(r),Math.sin(r),o))}return n}class rx{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,h=Math.floor(e+a),u=Math.floor(t+a),c=(3-Math.sqrt(3))/6,l=(h+u)*c,f=h-l,d=u-l,p=e-f,_=t-d;let v,m;p>_?(v=1,m=0):(v=0,m=1);const S=p-v+c,E=_-m+c,y=p-1+2*c,F=_-1+2*c,z=h&255,X=u&255,U=this.perm[z+this.perm[X]]%12,T=this.perm[z+v+this.perm[X+m]]%12,w=this.perm[z+1+this.perm[X+1]]%12;let j=.5-p*p-_*_;j<0?n=0:(j*=j,n=j*j*this._dot(this.grad3[U],p,_));let te=.5-S*S-E*E;te<0?s=0:(te*=te,s=te*te*this._dot(this.grad3[T],S,E));let re=.5-y*y-F*F;return re<0?r=0:(re*=re,r=re*re*this._dot(this.grad3[w],y,F)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a;const u=(e+t+n)*.3333333333333333,c=Math.floor(e+u),l=Math.floor(t+u),f=Math.floor(n+u),d=1/6,p=(c+l+f)*d,_=c-p,v=l-p,m=f-p,S=e-_,E=t-v,y=n-m;let F,z,X,U,T,w;S>=E?E>=y?(F=1,z=0,X=0,U=1,T=1,w=0):S>=y?(F=1,z=0,X=0,U=1,T=0,w=1):(F=0,z=0,X=1,U=1,T=0,w=1):E<y?(F=0,z=0,X=1,U=0,T=1,w=1):S<y?(F=0,z=1,X=0,U=0,T=1,w=1):(F=0,z=1,X=0,U=1,T=1,w=0);const j=S-F+d,te=E-z+d,re=y-X+d,ue=S-U+2*d,ae=E-T+2*d,xe=y-w+2*d,Ve=S-1+3*d,fe=E-1+3*d,Pe=y-1+3*d,Fe=c&255,Ke=l&255,Ue=f&255,qe=this.perm[Fe+this.perm[Ke+this.perm[Ue]]]%12,ct=this.perm[Fe+F+this.perm[Ke+z+this.perm[Ue+X]]]%12,ze=this.perm[Fe+U+this.perm[Ke+T+this.perm[Ue+w]]]%12,ce=this.perm[Fe+1+this.perm[Ke+1+this.perm[Ue+1]]]%12;let le=.6-S*S-E*E-y*y;le<0?s=0:(le*=le,s=le*le*this._dot3(this.grad3[qe],S,E,y));let Ne=.6-j*j-te*te-re*re;Ne<0?r=0:(Ne*=Ne,r=Ne*Ne*this._dot3(this.grad3[ct],j,te,re));let _e=.6-ue*ue-ae*ae-xe*xe;_e<0?o=0:(_e*=_e,o=_e*_e*this._dot3(this.grad3[ze],ue,ae,xe));let De=.6-Ve*Ve-fe*fe-Pe*Pe;return De<0?a=0:(De*=De,a=De*De*this._dot3(this.grad3[ce],Ve,fe,Pe)),32*(s+r+o+a)}noise4d(e,t,n,s){const r=this.grad4,o=this.simplex,a=this.perm,h=(Math.sqrt(5)-1)/4,u=(5-Math.sqrt(5))/20;let c,l,f,d,p;const _=(e+t+n+s)*h,v=Math.floor(e+_),m=Math.floor(t+_),S=Math.floor(n+_),E=Math.floor(s+_),y=(v+m+S+E)*u,F=v-y,z=m-y,X=S-y,U=E-y,T=e-F,w=t-z,j=n-X,te=s-U,re=T>w?32:0,ue=T>j?16:0,ae=w>j?8:0,xe=T>te?4:0,Ve=w>te?2:0,fe=j>te?1:0,Pe=re+ue+ae+xe+Ve+fe,Fe=o[Pe][0]>=3?1:0,Ke=o[Pe][1]>=3?1:0,Ue=o[Pe][2]>=3?1:0,qe=o[Pe][3]>=3?1:0,ct=o[Pe][0]>=2?1:0,ze=o[Pe][1]>=2?1:0,ce=o[Pe][2]>=2?1:0,le=o[Pe][3]>=2?1:0,Ne=o[Pe][0]>=1?1:0,_e=o[Pe][1]>=1?1:0,De=o[Pe][2]>=1?1:0,mt=o[Pe][3]>=1?1:0,Nt=T-Fe+u,J=w-Ke+u,Oe=j-Ue+u,Ee=te-qe+u,Ae=T-ct+2*u,Ie=w-ze+2*u,Be=j-ce+2*u,We=te-le+2*u,Qe=T-Ne+3*u,At=w-_e+3*u,Dt=j-De+3*u,V=te-mt+3*u,A=T-1+4*u,he=w-1+4*u,G=j-1+4*u,pe=te-1+4*u,ne=v&255,Ge=m&255,Se=S&255,b=E&255,O=a[ne+a[Ge+a[Se+a[b]]]]%32,R=a[ne+Fe+a[Ge+Ke+a[Se+Ue+a[b+qe]]]]%32,B=a[ne+ct+a[Ge+ze+a[Se+ce+a[b+le]]]]%32,Z=a[ne+Ne+a[Ge+_e+a[Se+De+a[b+mt]]]]%32,ee=a[ne+1+a[Ge+1+a[Se+1+a[b+1]]]]%32;let K=.6-T*T-w*w-j*j-te*te;K<0?c=0:(K*=K,c=K*K*this._dot4(r[O],T,w,j,te));let g=.6-Nt*Nt-J*J-Oe*Oe-Ee*Ee;g<0?l=0:(g*=g,l=g*g*this._dot4(r[R],Nt,J,Oe,Ee));let x=.6-Ae*Ae-Ie*Ie-Be*Be-We*We;x<0?f=0:(x*=x,f=x*x*this._dot4(r[B],Ae,Ie,Be,We));let C=.6-Qe*Qe-At*At-Dt*Dt-V*V;C<0?d=0:(C*=C,d=C*C*this._dot4(r[Z],Qe,At,Dt,V));let D=.6-A*A-he*he-G*G-pe*pe;return D<0?p=0:(D*=D,p=D*D*this._dot4(r[ee],A,he,G,pe)),27*(c+l+f+d+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class _i extends Us{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=nx(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Yn(this.width,this.height,{type:ci}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new _n({defines:Object.assign({},qo.defines),uniforms:yi.clone(qo.uniforms),vertexShader:qo.vertexShader,fragmentShader:qo.fragmentShader,blending:Ln,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Bf,this.normalMaterial.blending=Ln,this.pdMaterial=new _n({defines:Object.assign({},Yo.defines),uniforms:yi.clone(Yo.uniforms),vertexShader:Yo.vertexShader,fragmentShader:Yo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new _n({defines:Object.assign({},jo.defines),uniforms:yi.clone(jo.uniforms),vertexShader:jo.vertexShader,fragmentShader:jo.fragmentShader,blending:Ln}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new _n({uniforms:yi.clone(As.uniforms),vertexShader:As.vertexShader,fragmentShader:As.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:aa,blendDst:ir,blendEquation:hi,blendSrcAlpha:oa,blendDstAlpha:ir,blendEquationAlpha:hi}),this.blendMaterial=new _n({uniforms:yi.clone(cl.uniforms),vertexShader:cl.vertexShader,fragmentShader:cl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Dl,blendSrc:aa,blendDst:ir,blendEquation:hi,blendSrcAlpha:oa,blendDstAlpha:ir,blendEquationAlpha:hi}),this._fsQuad=new Sc(null),this._originalClearColor=new zt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new mc,this.depthTexture.format=Is,this.depthTexture.type=Ds,this.normalRenderTarget=new Yn(this.width,this.height,{minFilter:Gn,magFilter:Gn,type:ci,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=nd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case _i.OUTPUT.Off:break;case _i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case _i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case _i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case _i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case _i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case _i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new rx,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){const h=o,u=a;s[(o*e+a)*4]=(t.noise(h,u)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(h+e,u)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(h,u+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(h+e,u+e)*.5+.5)*255}const r=new Mr(s,e,e,$n,di);return r.wrapS=Vn,r.wrapT=Vn,r.needsUpdate=!0,r}}_i.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const ox={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new zt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class vr extends Us{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ze(e.x,e.y):new Ze(256,256),this.clearColor=new zt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Yn(r,o,{type:ci}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const l=new Yn(r,o,{type:ci});l.texture.name="UnrealBloomPass.h"+c,l.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(l);const f=new Yn(r,o,{type:ci});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=ox;this.highPassUniforms=yi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _n({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const h=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(h[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ze(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=yi.clone(As.uniforms),this.blendMaterial=new _n({uniforms:this.copyUniforms,vertexShader:As.vertexShader,fragmentShader:As.fragmentShader,blending:ia,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new zt,this._oldClearAlpha=1,this._basic=new zn,this._fsQuad=new Sc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ze(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this._fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[h].uniforms.direction.value=vr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=vr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[h];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new _n({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ze(.5,.5)},direction:{value:new Ze(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}}vr.BlurDirectionX=new Ze(1,0);vr.BlurDirectionY=new Ze(0,1);const Zo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class ax extends Us{constructor(){super(),this.uniforms=yi.clone(Zo.uniforms),this.material=new Of({name:Zo.name,uniforms:this.uniforms,vertexShader:Zo.vertexShader,fragmentShader:Zo.fragmentShader}),this._fsQuad=new Sc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},sn.getTransfer(this._outputColorSpace)===cn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Il?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ll?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ic?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ul&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class cx{constructor(e,t,n){const s=e.getSize(new Ze),r=new Yn(Math.max(1,s.x),Math.max(1,s.y),{type:ci,depthBuffer:!0,samples:Math.min(4,e.capabilities.maxSamples||0)});this.composer=new ex(e,r),this.renderPass=new tx(t,n),this.ao=new _i(t,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=_i.OUTPUT.Default,this.ao.blendIntensity=.4,this.ao.updateGtaoMaterial({radius:.46,distanceExponent:1.35,thickness:.23,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new vr(s,.1,.28,1.15),this.output=new ax;for(const o of[this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(o);this.size=new Ze,this.ratio=0}render(e,t,n,{ao:s=!0,bloom:r=!0,msaa:o=2,aoScale:a=.5}={}){const h=e.getSize(new Ze),u=e.getPixelRatio(),c=Math.min(o,e.capabilities.maxSamples||0);this.composer.renderTarget1.samples!==c&&(this.composer.renderTarget1.samples=c,this.composer.renderTarget2.samples=c,this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.ratio=0),(!h.equals(this.size)||this.ratio!==u||this.aoScale!==a)&&(this.aoScale=a,this.size.copy(h),this.ratio=u,this.composer.setPixelRatio(u),this.composer.setSize(h.x,h.y),this.ao.setSize(Math.max(1,Math.floor(h.x*u*a)),Math.max(1,Math.floor(h.y*u*a)))),this.renderPass.scene=t,this.renderPass.camera=n,this.ao.scene=t,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const l=[],f=this.ao.render;this.ao.render=function(...d){t.traverseVisible(p=>{var _,v;p.isMesh&&(p.name==="Cielo atmosférico · solo visual"||(Array.isArray(p.material)?p.material.some(m=>m.transparent||m.alphaTest>0):(_=p.material)!=null&&_.transparent||((v=p.material)==null?void 0:v.alphaTest)>0)||p.userData.visualOnly)&&(l.push(p),p.visible=!1)});try{return f.apply(this,d)}finally{for(const p of l)p.visible=!0;l.length=0}};try{this.composer.render()}finally{this.ao.render=f}}dispose(){var e;for(const t of[this.renderPass,this.ao,this.bloom,this.output])(e=t.dispose)==null||e.call(t);this.composer.dispose()}}const ll=new Map;function Jo(i,e){let t=Math.imul(i+61,374761393)+Math.imul(e+97,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function si(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=i-n,o=e-s;r=r*r*(3-2*r),o=o*o*(3-2*o);const a=f=>(f%t+t)%t,h=Jo(a(n),a(s)),u=Jo(a(n+1),a(s)),c=Jo(a(n),a(s+1)),l=Jo(a(n+1),a(s+1));return(h+(u-h)*r)*(1-o)+(c+(l-c)*r)*o}function lx(i,e,t){if(i==="tile"){const n=Math.min(e%.25,.25-e%.25,t%.25,.25-t%.25);return Math.min(1,n/.009)*.8+si(e*16,t*16,16)*.025}return i==="asphalt"?.5+.16*(si(e*128,t*128,128)-.5)+.12*(si(e*64,t*64,64)-.5):i==="bark"?.5+.15*Math.sin(e*2*Math.PI*18+si(e*8,t*8,8)*2)+.12*si(e*64,t*8,8):i==="wood"?.5+.12*Math.sin(t*2*Math.PI*18+si(e*8,t*8,8)*1.7)+.04*si(e*32,t*32,32):i==="metal"?.5+.045*si(e*64,t*64,64)+.026*Math.sin(t*2*Math.PI*64):i==="plastic"?.5+.025*si(e*32,t*32,32):i==="fabric"?.5+.08*Math.sin(e*2*Math.PI*48)*Math.sin(t*2*Math.PI*48)+.05*si(e*16,t*16,16):.5+.2*(si(e*8,t*8,8)-.5)+.13*(si(e*32,t*32,32)-.5)+.06*(si(e*128,t*128,128)-.5)}function ul(i,e,t){const n=new Mr(i,e,e);return n.wrapS=n.wrapT=Vn,n.repeat.set(t,t),n.magFilter=ai,n.minFilter=ji,n.generateMipmaps=!0,n.needsUpdate=!0,n}function id(i){if(ll.has(i))return ll.get(i);const e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(e*e*4),r=new Uint8Array(e*e*4);for(let u=0;u<e;u++)for(let c=0;c<e;c++)t[u*e+c]=lx(i,c/e,u/e);const o=(u,c)=>t[(c+e)%e*e+(u+e)%e];for(let u=0;u<e;u++)for(let c=0;c<e;c++){const l=(u*e+c)*4,f=(o(c+1,u)-o(c-1,u))*2,d=(o(c,u+1)-o(c,u-1))*2,p=Math.hypot(f,d,1);n.set([Math.round(127.5*(1-f/p)),Math.round(127.5*(1-d/p)),Math.round(127.5*(1+1/p)),255],l);const _=Math.round(dr.clamp((i==="tile"?.62:i==="wood"?.66:i==="metal"?.4:i==="plastic"?.52:i==="fabric"?.9:i==="asphalt"?.78:.85)+(o(c,u)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([_,_,_,255],l);const v=Math.round(255*(.76+.24*dr.clamp(o(c,u),0,1)));r.set([v,v,v,255],l)}const a=i==="tile"?5:i==="fabric"?1:3,h={normal:ul(n,e,a),rough:ul(s,e,a),ao:ul(r,e,a)};return ll.set(i,h),h}function ux(i){var t,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(t=i.userData)!=null&&t.senatiAuthored)return null;if(["fabric","wood","metal","plastic","concrete","tile","asphalt","bark"].includes((n=i.userData)==null?void 0:n.senatiSurface))return i.userData.senatiSurface;if(i.metalness>=.45&&!i.map)return"metal";if(!i.map&&/madera|wood/i.test(i.name))return"wood";if(!i.map&&/pl[aá]stico|plastic/i.test(i.name))return"plastic";const e=i.map;return e?((s=e.image)==null?void 0:s.width)===128&&e.image.height===128&&e.repeat.x===3&&e.repeat.y===3&&i.roughness>=.85?"concrete":((r=e.image)==null?void 0:r.width)===256&&e.image.height===256&&e.repeat.x===5&&e.repeat.y===5?"tile":null:null}function hx(i,e,t,n){const s=t?id(e):null,r=s&&!n.normalMap?s.normal:n.normalMap,o=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===o||(i.normalMap=r,i.roughnessMap=o,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(e==="concrete"?.28:e==="tile"?.18:e==="metal"?.08:e==="plastic"?.07:e==="wood"?.16:.2),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const ur=new Map,hl=new Map;function fx(i,e=3,t=3){const n=i+":"+e+":"+t;if(hl.has(n))return hl.get(n);const s=id(i),r=a=>{const h=a.clone();return h.repeat.set(e,t),h.needsUpdate=!0,h},o={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return hl.set(n,o),o}function dx(i,e,t=3,n=3){const s=fx(e,t,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.75,i.normalScale.setScalar(e==="asphalt"?.45:e==="concrete"?.23:e==="bark"?.3:.18),i.roughness=1,i.metalness=0,i.userData.senatiSurface=e,i.userData.senatiAuthored=!0,i}function px(i="#0047BA"){return new jn({color:i,metalness:.35,roughness:.32,clearcoat:.4,clearcoatRoughness:.22})}function mx(){if(ur.has("office"))return ur.get("office");const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#111820",e.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)e.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",e.fillRect(s*32+4,n*42+4,24,13),e.fillStyle="#202831",e.fillRect(s*32+6,n*42+21,20,17);const t=new In(i);return t.colorSpace=an,t.wrapS=t.wrapT=Vn,ur.set("office",t),t}function gx({color:i="#1e2d38",opacity:e=1,office:t=!0}={}){return new jn({color:i,roughness:.2,metalness:.05,ior:1.46,reflectivity:.55,clearcoat:.48,clearcoatRoughness:.16,envMapIntensity:1.05,transparent:e<1,opacity:e,depthWrite:e===1,side:e<1?rn:Ni,emissive:t?13030627:0,emissiveMap:t?mx():null,emissiveIntensity:t?.12:0})}function xx(i){const e="paint:"+i;return ur.has(e)||ur.set(e,new jn({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),ur.get(e)}const Lh=new WeakMap,fl=new WeakMap;function vx(i){var n;if(fl.has(i))return fl.get(i);let e=i,t=!1;for(;e;){if((n=e.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){t=!0;break}e=e.parent}return fl.set(i,t),t}function _x(i,e){var u,c,l,f,d;if(!(e!=null&&e.isMeshStandardMaterial)&&!(e!=null&&e.isMeshBasicMaterial)||(u=e.userData)!=null&&u.senatiV20RenderMaterial||(c=e.userData)!=null&&c.senatiAuthored||e.transparent&&e.opacity<=.21)return null;const t=i.name||"",n=(l=e.color)==null?void 0:l.getHexString(),s=e.map;let r=i,o=!1,a=!1,h=!1;for(;r;){const p=r.name||"";o||(o=p.startsWith("Fachada larga")),a||(a=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(p)),h||(h=/^(Árbol de tronco|Palmera de tronco)/.test(p)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(t)?"letters":/^Luz de vestíbulo$/.test(t)?"lamp":/^Texto posterior completo$/.test(t)?"sign":/Mampara posterior| · ventana \d+$/.test(t)||o&&["2d434d","455860","5b727b","27333a"].includes(n)||e.isMeshPhysicalMaterial&&e.transparent&&e.opacity>.21&&!s?"glass":e.isMeshStandardMaterial&&((f=s==null?void 0:s.image)==null?void 0:f.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&e.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(t)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(t)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(t)?"tile":"concrete":((d=s==null?void 0:s.image)==null?void 0:d.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&e.roughness>=.8?"tile":h&&n==="75634d"?"bark":h&&["34633d","487a44","78a349","648c40"].includes(n)?"foliage":!s&&["253d42","2d434d","455860","5b727b","27333a"].includes(n)?"glass":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(t)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":a&&!s&&e.metalness===.25&&e.roughness===.4?"paint":null}function Mx(i,e){var s;let t=Lh.get(i);if(t||(t=new Map,Lh.set(i,t)),t.has(e))return t.get(e);let n;if(["concrete","tile","asphalt","bark"].includes(e)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(dx(n,e,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),e==="concrete"&&(n.normalScale.setScalar(.16),n.aoMapIntensity=.38),e==="tile"&&(n.normalScale.setScalar(.18),n.aoMapIntensity=.42),i.map&&i.map.rotation)for(const o of["normalMap","roughnessMap","aoMap"]){const a=n[o].clone();a.rotation=i.map.rotation,a.center.copy(i.map.center),a.offset.copy(i.map.offset),a.needsUpdate=!0,n[o]=a}}else e==="glass"?(n=gx({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity,n.roughness=.23,n.envMapIntensity=1.12,n.clearcoat=.4,n.clearcoatRoughness=.18):e==="panel"?n=px(i.color.clone()):e==="paint"?n=xx(i.color.getHexString().replace(/^/,"#")).clone():e==="foliage"?(n=i.clone(),n.roughness=.82,n.metalness=0,n.emissive.copy(i.color),n.emissiveIntensity=.075):e==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(e==="letters"||e==="lamp"||e==="sign")&&(n=new ln({color:i.color.clone(),map:i.map||null,roughness:e==="letters"?.25:.55,metalness:0,emissive:e==="lamp"?16768936:14412542,emissiveIntensity:e==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},t.set(e,n),n):i}function Sx(i){if(!i.isMesh||Array.isArray(i.material)||!vx(i))return;const e=i.material,t=_x(i,e);t&&(i.material=Mx(e,t))}const sd="senati3d.calidad-grafica",rd="senati3d.resolucion-adaptativa",dl=new WeakMap,yc="senati3d.visual-fase1";function Rl(){try{return pu(JSON.parse(mu(yc,"{}")))}catch{return{}}}function zh(i){return{...Kn(i).features}}function Uh(i,e,t){const n=Kn(i);return n.overrides=pu({...n.overrides,[e]:t}),n.features=ao(n.key,n.overrides),co(yc,JSON.stringify(n.overrides)),n.context&&gu(n.context,n.key,{persist:!1}),{...n.features}}function yx(i){const e=Kn(i);return e.overrides={},co(yc,"{}"),e.context&&gu(e.context,e.key,{persist:!1}),{...e.features}}function Fx(i,e=null){Kn(i).photo=e?O2(e):null}function Ox(i,e){Kn(i).interior=e}function Ex({mobile:i=!1}={}){return i?"equilibrado":"alto"}function mu(i,e){try{return localStorage.getItem(i)??e}catch{return e}}function co(i,e){try{localStorage.setItem(i,e)}catch{}}function od(){var i;return du(mu(sd,Ex({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function ad(){return mu(rd,"true")==="true"}function cd(){return Rl().ao??ao(od()).ao}function bx(i,e){const t=Kn(i);t.overrides={...t.overrides,ao:!!e,...e?{post:!0}:{}},t.features=ao(t.key,t.overrides),t.postFailed=!1,co(yc,JSON.stringify(t.overrides))}function Kn(i){return dl.has(i)||dl.set(i,{key:"alto",adaptive:1,auto:ad(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,overrides:Rl(),features:ao("alto",Rl()),contact:cd(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),dl.get(i)}function ec(i,e){const t=i.getSize(new Ze),n=U2($i[e.key],window.devicePixelRatio||1,t.x,t.y,e.auto?e.adaptive:1)*e.features.resolution,s=Math.max(.55,n);Math.abs(s-i.getPixelRatio())>.015&&i.setPixelRatio(s),e.lastDpr=s}function Tx(i,e,t){const n=e.preview?"preview":"campus";if(e.environments??(e.environments={}),!e.environments[n])try{e.environments[n]=j2(i,e.preview)}catch(s){console.warn("IBL no disponible",s)}e.environment=e.environments[n]??null}function wx(i,e,t){const n=$i[e.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,o=new Set;t.traverseVisible(a=>{var h;if(!(!a.isMesh||!a.material)){Sx(a);for(const u of Array.isArray(a.material)?a.material:[a.material]){if(!u||r.has(u))continue;r.add(u);const c=ux(u);let l=e.materialState.get(u);if((h=u.userData)!=null&&h.senatiAuthored){l||(l={authored:!0,normalMap:u.normalMap,roughnessMap:u.roughnessMap,aoMap:u.aoMap,roughness:u.roughness},e.materialState.set(u,l));const f=n.bump?l.normalMap:null,d=n.bump?l.roughnessMap:null,p=n.bump?l.aoMap:null;(u.normalMap!==f||u.roughnessMap!==d||u.aoMap!==p)&&(u.normalMap=f,u.roughnessMap=d,u.aoMap=p,u.roughness=n.bump?l.roughness:.85,u.needsUpdate=!0)}c&&!l&&(l={kind:c,normalMap:u.normalMap,roughnessMap:u.roughnessMap,normalScale:u.normalScale.clone(),roughness:u.roughness},e.materialState.set(u,l)),l&&!l.authored&&hx(u,l.kind,n.bump,l);for(const f of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const d=u[f];if(!d||d.isRenderTargetTexture||o.has(d))continue;o.add(d);const p=Math.min(s,n.anisotropy);d.anisotropy!==p&&(d.anisotropy=p,d.needsUpdate=!0)}}}})}function Bx(i,e="day"){const{renderer:t,scene:n}=i,s=Kn(t),r=Object.hasOwn(Ka,e)?e:"day";s.climate=r,s.autoClimate=e==="auto",s.climateContext=i,s.cycleStart=performance.now(),s.lastClimate=-1/0,td(n,s,r,s.preview),s.environmentBase=$i[s.key].environment;const o=Al(r);s.currentClimate&&!s.preview&&!s.autoClimate?s.climateTransition={from:s.currentClimate,to:o,start:performance.now()}:(s.climateTransition=null,Qa(i,s,o)),t.shadowMap.needsUpdate=!0}function gu(i,e,{persist:t=!0}={}){var c,l,f;const{renderer:n,sun:s,scene:r,shadowRadius:o=54}=i,a=du(e),h=$i[a],u=Kn(n);if(u.context=i,u.key=a,u.adaptive=1,u.lastScan=-1/0,u.preview=o<10,u.features=ao(a,u.overrides),u.postFailed=!1,n.outputColorSpace=an,n.toneMapping=ic,n.toneMappingExposure=h.exposure,n.shadowMap.enabled=u.features.shadows,n.shadowMap.type=Pl,n.shadowMap.autoUpdate=!1,s){s.castShadow=u.features.shadows;const d=n.capabilities.maxTextureSize||4096,p=Math.max(512,Math.min(h.shadow,d));(s.shadow.mapSize.x!==p||s.shadow.mapSize.y!==p)&&((c=s.shadow.map)==null||c.dispose(),s.shadow.map=null,s.shadow.mapSize.set(p,p)),Y2(s,u.preview,o),s.shadow.needsUpdate=!0}u.features.reflections&&Tx(n,u),r.environment=u.features.reflections?((l=u.environment)==null?void 0:l.texture)??null:null,td(r,u,u.climate,u.preview),u.environmentBase=h.environment,r.environmentIntensity=h.environment*(((f=u.currentClimate)==null?void 0:f.environment)??Ka[u.climate].environment),ec(n,u),n.shadowMap.needsUpdate=!0,t&&co(sd,a);for(const d of u.controlSync||[])d();return a}function Ax(i,e){const t=Kn(i);t.auto=!!e,t.adaptive=1,co(rd,String(t.auto)),ec(i,t)}function kx(i,e,t){const n=Kn(i);n.weatherOutside=t,n.weatherScene=e}function Vx(i,e,t){var p,_,v,m,S,E,y;const n=Kn(i),s=performance.now(),r=$i[n.key],o=Math.min(.05,Math.max(0,(s-(n.lastWeatherFrame??s))/1e3));if(n.lastWeatherFrame=s,(p=n.sky)!=null&&p.visible&&n.sky.material.uniforms.time&&(n.sky.material.uniforms.time.value=s/1e3),n.climateContext){const F=!n.preview&&((_=n.interior)==null?void 0:_.call(n))===!0?1:0;if(n.interiorBlend=(n.interiorBlend||0)+(F-(n.interiorBlend||0))*Math.min(1,o*3),s-n.lastClimate>=80){if(n.autoClimate&&!n.preview)k2(n.climateContext,n,(s-n.cycleStart)/1e3);else if(n.climateTransition){const z=Math.min(1,(s-n.climateTransition.start)/1400);Qa(n.climateContext,n,ed(n.climateTransition.from,n.climateTransition.to,z*z*(3-2*z))),z===1&&(n.climateTransition=null)}else n.interior&&n.currentClimate&&Math.abs((n.lastInteriorBlend??-1)-n.interiorBlend)>.005&&(Qa(n.climateContext,n,n.currentClimate),n.lastInteriorBlend=n.interiorBlend);n.lastClimate=s}}const a=n.climate==="rain"&&!n.autoClimate&&!n.preview&&n.weatherScene===e&&((v=n.weatherOutside)==null?void 0:v.call(n))&&n.features.particles>0&&!((m=n.photo)!=null&&m.hideParticles);a&&!n.rain&&(n.rain=V2(),e.add(n.rain.mesh)),n.rain&&(n.rain.mesh.visible=!!a,a&&n.rain.update(o,t.position,n.features.particles));const h=!a&&!n.preview&&n.weatherScene===e&&((S=n.weatherOutside)==null?void 0:S.call(n))&&n.features.particles>0&&!((E=n.photo)!=null&&E.hideParticles);if(h&&!n.motes&&(n.motes=G2(),e.add(n.motes.mesh)),n.motes&&(n.motes.mesh.visible=!!h,h&&n.motes.update(s,t.position,Math.ceil(n.features.particles/5))),n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=N2(n.adaptive,n.fps),ec(i,n)),n.stats)){const F=i.getDrawingBufferSize(new Ze);n.stats.textContent=n.fps+" FPS · "+F.x+" × "+F.y+" px · escala "+Math.round(n.adaptive*100)+"%"}s-n.lastScan>=3500&&(wx(i,n,e),ec(i,n),n.lastScan=s);const u=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%u===0&&(i.shadowMap.needsUpdate=!0);const c=n.features.post&&(n.features.ao||n.features.bloom)&&!n.postFailed&&!n.preview&&n.adaptive>=.79&&t.isPerspectiveCamera,l=i.toneMappingExposure,f=t.fov;n.photo&&(i.toneMappingExposure=n.photo.exposure,t.isPerspectiveCamera&&(t.fov=n.photo.fov,t.updateProjectionMatrix()));let d=!1;try{if(c)try{n.post||(n.post=new cx(i,e,t)),n.post.render(i,e,t,{ao:n.features.ao,bloom:n.features.bloom,msaa:r.msaa,aoScale:n.key==="ultra"?.7:.5}),d=n.features.ao}catch(F){n.postFailed=!0,(y=n.post)==null||y.dispose(),n.post=null,console.warn("Oclusión desactivada:",F),i.setRenderTarget(null),i.render(e,t)}else i.render(e,t)}finally{n.photo&&(i.toneMappingExposure=l,t.isPerspectiveCamera&&(t.fov=f,t.updateProjectionMatrix()))}return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:d,quality:n.key,features:{...n.features},calls:i.info.render.calls,triangles:i.info.render.triangles}}function Gx({container:i,renderer:e,sun:t,scene:n,shadowRadius:s=54,onChange:r}){const o={renderer:e,sun:t,scene:n,shadowRadius:s};let a=od();const h=document.createElement("label");h.className="graphics-quality-control",h.htmlFor="senati-graphics-quality";const u=document.createElement("span");u.className="graphics-quality-title",u.textContent="Calidad visual · FASE 1";const c=document.createElement("select");c.id="senati-graphics-quality",c.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[S,E]of Object.entries($i)){const y=document.createElement("option");y.value=S,y.textContent=E.label,c.append(y)}const l=document.createElement("small");l.className="graphics-quality-caption",l.textContent="Iluminación estilizada, PBR, reflejos y calidad configurable en vivo.";const f=document.createElement("label");f.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const d=document.createElement("input");d.type="checkbox",d.checked=ad(),f.append(d,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const p=document.createElement("label");p.style.cssText=f.style.cssText;const _=document.createElement("input");_.type="checkbox",_.checked=cd(),_.id="senati-contact-visual",p.append(_,document.createTextNode("Oclusión ambiental · GTAO"));const v=document.createElement("small");v.className="graphics-quality-caption",v.textContent="Midiendo FPS · objetivo 60",Kn(e).stats=v,h.append(u,c,l,v),i&&(i.append(h,f,p),Cx(i,e,{excludeAO:!0})),_.addEventListener("change",()=>bx(e,_.checked));const m=S=>(a=gu(o,S),c.value=a,_.checked=Kn(e).features.ao,r&&r(a),a);return c.addEventListener("change",()=>m(c.value)),d.addEventListener("change",()=>Ax(e,d.checked)),m(a),{select:c,apply:m,get value(){return a}}}let $o=null;function Rx(){if(typeof document>"u")return null;if($o)return $o;const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");if(!e)return null;e.fillStyle="#e8edf3",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)e.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",e.fillRect(s+2,n+2,60,60),e.fillStyle="rgba(255,255,255,0.17)",e.fillRect(s+3,n+3,58,2);e.strokeStyle="rgba(74,97,123,.19)",e.lineWidth=2;for(let n=0;n<=256;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();const t=new In(i);return t.colorSpace=an,t.wrapS=t.wrapT=Vn,t.repeat.set(5,5),t.anisotropy=8,$o=t,$o}function Cx(i,e,{excludeAO:t=!1}={}){var h;const n=document.createElement("details");n.className="graphics-quality-control";const s=document.createElement("summary");s.textContent="Ajustes gráficos avanzados",n.append(s);const r=[];for(const[u,c]of[["shadows","Sombras dinámicas"],["reflections","Reflejos ambientales"],["particles","Partículas y lluvia"],["post","Posprocesamiento"],["ao","Oclusión ambiental"],["bloom","Brillo suave"]]){if(u==="ao"&&t)continue;const l=document.createElement("label"),f=document.createElement("input");l.style.cssText="display:flex;gap:7px;align-items:center;font-size:11px",f.type="checkbox",f.onchange=()=>Uh(e,u,f.checked),l.append(f,document.createTextNode(c)),n.append(l),r.push(()=>{f.checked=!!zh(e)[u]})}for(const[u,c,l,f,d]of[["resolution","Escala manual",.65,1,.05],["cycle","Duración ciclo (s)",60,1800,60]]){const p=document.createElement("label"),_=document.createElement("input"),v=document.createElement("small");p.textContent=c,_.type="range",_.min=l,_.max=f,_.step=d,_.oninput=()=>{v.textContent=_.value},_.onchange=()=>Uh(e,u,Number(_.value)),p.append(_,v),n.append(p),r.push(()=>{_.value=zh(e)[u],v.textContent=_.value})}const o=document.createElement("button");o.type="button",o.textContent="Restaurar valores del perfil",o.onclick=()=>{yx(e),a()},n.append(o);const a=()=>r.forEach(u=>u());return((h=Kn(e)).controlSync??(h.controlSync=[])).push(a),n.addEventListener("toggle",a),n.addEventListener("focusin",a),i.append(n),a(),n}const en=(i,e=.77,t=0)=>new ln({color:i,roughness:e,metalness:t});function Ct(i,e,t,n,s,r,o,a,h=!0){const u=new je(new mi(Math.max(.005,e),Math.max(.005,t),Math.max(.005,n)),a);return u.position.set(s,r,o),u.castShadow=h,u.receiveShadow=!0,i.add(u),u}function Li(i,e,t,n,s){const r=new $(...e),o=new $(...t),a=o.clone().sub(r),h=new je(new un(n*.87,n,a.length(),10),s);return h.position.copy(r).add(o).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new $(0,1,0),a.normalize()),h.castShadow=!0,i.add(h),h}function Ss(i,e,t,n,s,r){const o=new Ei;s.forEach(([u,c],l)=>l?o.lineTo(-u,c):o.moveTo(-u,c)),o.closePath();const a=new Yi(o,{depth:n-t,bevelEnabled:!1});a.rotateY(Math.PI/2),a.translate(t,0,0);const h=new je(a,r);return h.name=e,h.castShadow=h.receiveShadow=!0,i.add(h),h}function tc(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,o],a)=>a?i.lineTo(r,o):i.moveTo(r,o)),i.closePath(),i.fill(),i.restore()}function Nh(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#f0efec",e.fillRect(0,0,128,128);let t=812;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let r=0;r<2100;r++)e.fillStyle=r%3===0?"#ffffff60":"#60564c23",e.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new In(i);return s.colorSpace=an,s.wrapS=s.wrapT=Vn,s.repeat.set(3,3),s}function Ko(i,{width:e,height:t,x:n,y:s,z:r,rotation:o=0,color:a,lines:h=[]}){const u=document.createElement("canvas");u.width=1600,u.height=Math.min(1600,Math.max(140,Math.round(1600*t/e)));const c=u.getContext("2d"),l=u.width,f=u.height;if(a&&(c.fillStyle=a,c.fillRect(0,0,l,f)),c.textBaseline="middle",h.length){const v=f*.135;tc(c,l*.14,f*.16,v),c.fillStyle="white",c.font=`800 ${v}px Arial`,c.textAlign="left",c.fillText("SENATI",l*.23,f*.16,l*.68),c.font=`600 ${f*.087}px Arial`,h.forEach((m,S)=>c.fillText(m,l*.095,f*(.35+.109*S),l*.83))}else tc(c,l*.25,f*.5,f*.7),c.fillStyle="white",c.font=`900 ${f*.92}px Arial`,c.textAlign="center",c.fillText("SENATI",l*.56,f*.51,l*.61);const d=new In(u);d.colorSpace=an;const p=new zn({map:d,transparent:!a,depthWrite:!!a}),_=new je(new yn(e,t),p);return _.position.set(n,s,r),_.rotation.y=o,i.add(_),_}function Px({shell:i,envelope:e,structure:t,roof:n,width:s,depth:r,levelHeight:o,levels:a,front:h,back:u,walkBounds:c,facadeColor:l,signColor:f}){const d=ye=>ye*s/56,p=ye=>ye*r/38,_=o*a,v=s*(27.8/34),m=d(1.15),S=m-v/2,E=m+v/2,y=en(l,.91),F=en(new zt(l).lerp(new zt("#d5d0c7"),.3),.87);y.map=F.map=Nh();const z=en("#242c2e",.94),X=en("#a8aba9",.56,.25),U=en("#d4d9da",.4,.38),T=en("#e5e7e7",.74),w=en(f,.65),j=en(new zt(f).multiplyScalar(.64),.7),te=["#2d434d","#455860","#5b727b","#27333a"].map(ye=>en(ye,.29,.13)),re=new jn({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:rn}),ue=new ln({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),ae=[],xe=p(6.2),Ve=xe/a,fe=.6,Pe=(ye,et)=>(ye>0?h:u)+ye*(p(.14)+xe*(1-et/_)),Fe=(ye,et)=>Pe(ye,et*o)-ye*Ve*.4,Ke=(ye,et)=>Fe(ye,et)+ye*.45,Ue=ye=>E-ye*fe;Ct(e,v,.48,r-2.4,m,-.18,0,F);for(const ye of[1,-1]){const et=new Ft;et.name=ye>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add(et);const ft=15;for(let Re=0;Re<a;Re++){const M=Re*o,P=Fe(ye,Re),W=Ue(Re),k=W-S,L=(S+W)/2,Y=k/ft,de=M+o*.52,ie=o*.42;Ct(et,k,o,.5,L,M+o/2,P-ye*.25,z),Ct(et,k,o*.3,.34,L,M+o*.15,P+ye*.13,F),Ct(et,k,o*.26,.62,L,M+o*.87,P+ye*.14,y);for(let ge=0;ge<ft;ge++){const it=S+Y*(ge+.5),Ye=te[(Re*3+ge*7+(ye>0?0:2))%te.length];Ct(et,Y-.085,ie,.05,it,de,P+ye*.03,Ye,!1),Ct(et,.045,ie,.11,it+Y/2-.025,de,P+ye*.07,X,!1),Ct(et,Y-.04,.055,.11,it,de+ie*.26,P+ye*.07,X,!1),(ge+Re)%3===0&&Ct(et,.038,ie*.74,.085,it,de-ie*.11,P+ye*.065,X,!1);for(const lt of[.33,.66])Ct(et,.03,ie,.05,it-Y/2+Y*lt,de,P+ye*.06,z,!1)}for(const ge of[de-ie/2,de+ie/2])Ct(et,k,.075,.2,L,ge,P+ye*.06,X,!1);for(let ge=0;ge<=5;ge++){const it=S+k*ge/5,Ye=P+ye*.27,lt=P+ye*.3;Ss(t,"Contrafuerte escalonado",it-d(.38),it+d(.38),[[Ye-.48,M],[Ye+.48,M],[lt+.25,M+o*.74],[lt-.25,M+o*.74]],y)}for(const[ge,it]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(it!==Re)continue;const Ye=S+Y*(ge+.5),lt=M+o*.3+.25;Ct(et,.88,.49,.36,Ye,lt,P+ye*.11,T);const ot=new je(new un(.17,.17,.024,14),z);ot.rotation.x=Math.PI/2,ot.position.set(Ye-.13,lt,P+ye*.3),et.add(ot);for(let ut=0;ut<4;ut++)Ct(et,.19,.018,.026,Ye+.22,lt-.12+.08*ut,P+ye*.3,X,!1)}}const dt=Fe(ye,a-1)+ye*.1,Xe=Ue(a-1),tt=(Xe-S)*.97,bt=(S+Xe)/2,wt=Math.min(5.6,o*1.45),$e=_+wt/2+.17;Ct(i,tt,wt,.28,bt,$e,dt,w),Ko(i,{width:tt-.16,height:wt-.14,x:bt,y:$e,z:dt+ye*.151,rotation:ye>0?0:Math.PI,color:f});for(let Re=0;Re<10;Re++){const M=bt+(Re/9-.5)*tt*.94;Ct(i,.09,.27,.13,M,_+.14,dt,z),Li(i,[M,_+.08,dt-ye*1.2],[M,$e+.18,dt-ye*.15],.028,z)}const be=en("#7d848a",.62,.3);for(const Re of[bt-tt/2+.08,bt+tt/2-.08]){const M=dt-ye*p(3.6),P=dt-ye*.16;Ss(i,"Armazón lateral del letrero",Re-.05,Re+.05,[[M,_+.2],[P,_+.2],[P,$e+wt/2]],be);for(const W of[.33,.66])Li(i,[Re,_+.2,M+(P-M)*W],[Re,_+.2+(wt+.1)*W,M+(P-M)*W],.055,z)}const me=Ke(ye,0)+ye*.3;ae.push({x0:S,x1:E,z0:Math.min(ye>0?h:u,me),z1:Math.max(ye>0?h:u,me)})}const qe=c.left,ct=Math.min(qe-d(4),S-d(.12)),ze=p(-3.25),ce=p(10.6),le=ce-ze,Ne=(ze+ce)/2,_e=p(-.75),De=Math.min(1.32,le*.113),mt=Math.min(3.2,o*.67),Nt=o*1.29,J=Nt-.29,Oe=De*2+Math.min(.85,le*.067),Ee=_e-Oe/2,Ae=_e+Oe/2,Ie=Pe(-1,0),Be=Pe(1,0),We=en(new zt(l).multiplyScalar(.79),.94);We.map=y.map,We.color.set(l).multiplyScalar(.92);const Qe=en(new zt(f).multiplyScalar(.58),.72),At=[[Ie,0],[ze,0],[ze,_+.21],[Math.min(ze-p(2),Pe(-1,_)-p(.16)),_+.21]],Dt=[[ce,0],[Be,0],[Math.max(ce+p(1.8),Pe(1,_-o*.82)+p(.16)),_-o*.82],[ce,_-o*.82]];Ss(e,"Muro lateral de concreto junto a la entrada",ct,qe+.1,At,We),Ss(e,"Volumen inclinado a la derecha de la entrada",ct,qe+.1,Dt,We),ae.push({x0:ct,x1:qe,z0:Ie,z1:ze},{x0:ct,x1:qe,z0:ce,z1:Be});const V=new Ft;V.name="Entrada principal · plaza lateral",V.position.set(qe,0,_e),V.rotation.y=-Math.PI/2,i.add(V);const A=new Ft;A.name="Puerta principal de vidrio de dos hojas",V.add(A);const he=[];for(const ye of[-1,1]){const et=new Ft;et.name=ye<0?"Hoja izquierda":"Hoja derecha",et.position.x=ye*De,A.add(et),he.push(et);const ft=-ye*(De-.027)/2,dt=De-.035;Ct(et,dt-.075,mt-.11,.043,ft,mt/2,0,re,!1);for(const tt of[-1,1])Ct(et,.047,mt,.071,ft+tt*dt/2,mt/2,0,U,!1);for(const tt of[.035,mt-.025])Ct(et,dt,.054,.071,ft,tt,0,U,!1);Ct(et,dt-.087,.29,.015,ft,1.08,.027,ue,!1);const Xe=-ye*(De-.16);Li(et,[Xe,.93,.075],[Xe,1.3,.075],.018,U);for(const tt of[.96,1.27])Ct(et,.028,.025,.063,Xe,tt,.05,U,!1)}function G(){he[0].rotation.y=-Math.PI*.49,he[1].rotation.y=Math.PI*.49}G();const pe=Oe/2-De;for(const ye of[-1,1])Ct(A,pe-.035,mt,.049,ye*(De+pe/2),mt/2,0,re,!1),Ct(A,.063,J,.094,ye*Oe/2,J/2,0,U,!1),Ct(A,.061,mt,.097,ye*(De+.04),mt/2,0,U,!1);const ne=J-mt;Ct(A,Oe,ne,.06,0,mt+ne/2,0,re,!1);for(let ye=1;ye<4;ye++)Ct(A,.052,ne,.1,-Oe/2+Oe*ye/4,mt+ne/2,.01,U,!1);for(let ye=0;ye<=3;ye++)Ct(A,Oe,.055,.1,0,mt+ne*ye/3,.01,U,!1);const Ge=Math.min(.53,ne*.29);Ct(A,2*De,Ge,.075,0,mt+Ge/2+.09,.058,j);{const ye=2*De-.045,et=Ge-.03,ft=Ko(A,{width:ye,height:et,x:0,y:mt+Ge/2+.09,z:.099,color:f}),dt=ft.material.map.image,Xe=dt.getContext("2d"),tt=dt.width,bt=tt*et/ye;Xe.save(),Xe.scale(1,dt.height/bt),Xe.fillStyle=f,Xe.fillRect(0,0,tt,bt),tc(Xe,tt*.17,bt*.5,bt*.68),Xe.fillStyle="#fff",Xe.textAlign="left",Xe.textBaseline="middle",Xe.font=`800 ${bt*.62}px Arial`,Xe.fillText("SENATI",tt*.34,bt*.53,tt*.58),Xe.restore(),ft.material.map.needsUpdate=!0}const Se=Ae+.045,b=ce-Se,O=Se+b*.5,R=Math.min(1.05,b*.085),B=Nt-.22,Z=B*.6,ee=new Ft;ee.name="Muro azul y directorio de escuelas",i.add(ee);const K=qe-Math.min(d(2.3),qe-ct-1),g=qe+.1-K,x=K+g/2;Ct(ee,g,B,O-R/2-Se,x,B/2,(Se+O-R/2)/2,Qe),Ct(ee,g,B,ce-O-R/2,x,B/2,(ce+O+R/2)/2,Qe),Ct(ee,g,Z,R,x,Z/2,O,Qe),Ct(ee,.09,B-Z,R,K+.55,(Z+B)/2,O,z),ae.push({x0:K,x1:qe,z0:Se,z1:ce}),Ct(ee,.28,B,Ee-ze,qe-.04,B/2,(Ee+ze)/2,y);const C=(O-R/2-Se)*.91;Ko(ee,{width:C,height:B*.69,x:K-.014,y:B*.6,z:Se+C*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const D=qe-ct,N=new Ft;N.name="Vuelos, barandas y paños azules del lateral",e.add(N);const I=[Nt,o*1.72,o*3.52];for(const ye of I){if(ye>=_-.55||ye===Nt)continue;if(ye>o*2.5){const tt=D-.9;Ct(N,tt,.3,le,qe+.1-tt/2,ye,Ne,We),Ct(N,tt,.055,le,qe+.1-tt/2,ye-.18,Ne,Qe);continue}const et=Nt-.22,ft=ye-.2,dt=ct+.3;Ct(N,qe+.1-dt,ft-et,le,(qe+.1+dt)/2,(ft+et)/2,Ne,y),Ct(N,qe+.1-dt,.07,le,(qe+.1+dt)/2,et-.03,Ne,T);const Xe=dt+.08;for(const tt of[ft+.32,ft+.55])Li(N,[Xe,tt,ze+.12],[Xe,tt,ce-.12],.024,U);for(let tt=0;tt<=16;tt++){const bt=ze+.12+(le-.24)*tt/16;Li(N,[Xe,ft,bt],[Xe,ft+.58,bt],.027,U)}}const H=o*1.72-.2,Q=Math.min(_-.55,o*3.52-.33);if(Q>H){const ye=Q-H,et=(Q+H)/2,ft=O-R/2-Se,dt=ce-(O+R/2);Ct(N,.3,ye,ft,qe-.22,et,Se+ft/2,Qe),Ct(N,.3,ye,dt,qe-.22,et,ce-dt/2,Qe),Ct(N,.09,ye,R,qe+.03,et,O,z);const Xe=Se-ze,tt=en(new zt(l).multiplyScalar(.4),.95);Ct(N,.12,ye,Xe,qe+.05,et,ze+Xe/2,tt);const bt=Math.min(1.3,D-.4),wt=4,$e=M=>ze+Xe*M/wt,be=M=>H+ye*M/wt,me=[[ze,H],[Se,H]];for(let M=wt-1;M>=0;M--)me.push([$e(M+1),be(M+1)],[$e(M),be(M+1)]);Ss(N,"Escalera de concreto pegada a la pared sobre la puerta",qe+.1-bt,qe+.1,me,en(new zt(l).multiplyScalar(.5),.95));const Re=en(new zt(l).lerp(new zt("#e4e0d8"),.35),.97);Re.map=y.map;for(let M=1;M<=wt;M++){const P=($e(M)+$e(M-1))/2,W=Xe/wt;Ct(N,bt+.22,.1,W+.08,qe+.1-(bt+.22)/2,be(M)+.05,P,Re,!1),Ct(N,.1,.26,W,qe+.1-bt-.12,be(M)-.1,P,en(new zt(l).multiplyScalar(.62),.95),!1),Ct(N,.05,ye/wt-.3,W-.04,qe+.1-bt-.1,be(M)-.28-(ye/wt-.3)/2,P,T,!1)}}Ct(N,.24,_-Q,le,qe+.06,(_+Q)/2,Ne,y);for(const ye of[o*3.98,o*4.62]){if(ye>=_-.65)continue;const et=12,ft=le/et,dt=o*.3;for(let Xe=0;Xe<et;Xe++){const tt=ze+(Xe+.5)*ft;Ct(N,.085,dt,ft-.05,qe-.25,ye,tt,te[Xe%te.length],!1),Ct(N,.12,dt,.055,qe-.29,ye,tt+ft/2,T,!1)}for(const Xe of[-1,1])Ct(N,.14,.08,le,qe-.3,ye+Xe*dt/2,Ne,T,!1)}q();function q(){const ye=new Ft;ye.name="Fachada SENATI · volúmenes de la referencia",i.add(ye);const et=en("#d9dcda",.78),ft=en("#b4b8b6",.85),dt=qe-ct,Xe=o*1.02,tt=_-Xe/2+.4,bt=dt+1.35,wt=qe-bt/2+.1;Ct(ye,bt,Xe,le*.97,wt,tt,Ne,et);for(let de=1;de<12;de++)Ct(ye,.025,Xe-.12,.05,wt-bt/2-.012,tt,Ne+le*.97*(de/12-.5),ft,!1);const $e=_-o*.82;Ss(ye,"Cierre superior del paño derecho",qe+.9,qe+1.25,[[ce,$e-.1],[Pe(1,$e),$e-.1],[Pe(1,_),_+.2],[ce,_+.2]],y);const be=Math.min(p(3.5),le*.27),me=_+o*.86,Re=qe+.8,M=ct-1.45,P=We.clone();P.color.multiplyScalar(1.08),Ct(ye,Re-M,me+1.35,be,(Re+M)/2,(me-1.35)/2,ce+be/2-.12,P),ae.push({x0:M,x1:ct,z0:ce-.12,z1:ce+be-.12});for(let de=0;de<6;de++){const ie=ze-p(2.6)+de*(le+p(1.6))/6;Li(ye,[ct+.35,_,ie],[ct+.35,_+1.55,ie],.03,U),Ct(ye,.22,.24,.3,ct+.28,_+1.6,ie,T)}const W=Math.min(p(2.7),le*.2),k=o*1.18,L=.55,Y=(de,ie,ge,it,Ye,lt,ot,ut)=>{const Mt=Ko(ye,{width:ie,height:ge,x:it,y:Ye,z:lt,rotation:ot,color:ut}),st=Mt.material.map.image,Pt=st.getContext("2d"),ht=st.width,It=ht*ge/ie;Pt.save(),Pt.scale(1,st.height/It),Pt.fillStyle=ut,Pt.fillRect(0,0,ht,It),tc(Pt,ht*.22,It*.075,ht*.17),Pt.fillStyle="#fff",Pt.textAlign="left",Pt.textBaseline="middle",Pt.font=`800 ${ht*.14}px Arial`,Pt.fillText("SENATI",ht*.35,It*.075,ht*.55),Pt.textAlign="center",Pt.font=`800 ${ht*.13}px Arial`,de.forEach((rt,yt)=>Pt.fillText(rt,ht*.5,It*(.18+.095*yt),ht*.9)),Pt.fillStyle="#35b8e8",Pt.fillRect(ht*.08,It*.43,ht*.84,It*.012);for(let rt=0;rt<7;rt++)Pt.fillRect(ht*.12,It*(.5+.06*rt),ht*(.76-.07*(rt%3)),It*.009);Pt.restore(),Mt.material.map.needsUpdate=!0,Mt.name="Banderola · "+de.join(" ");const xt={x:Math.sin(ot),z:Math.cos(ot)},Te={x:Math.cos(ot),z:-Math.sin(ot)},pt=Ct(ye,ie+.1,ge+.1,.12,it-xt.x*.07,Ye,lt-xt.z*.07,U);pt.rotation.y=ot;for(const rt of[-.32,.32])for(const yt of[-.3,.3]){const _t=it+Te.x*ie*yt,Bt=lt+Te.z*ie*yt;Li(ye,[_t-xt.x*.12,Ye+ge*rt,Bt-xt.z*.12],[_t-xt.x*L,Ye+ge*rt,Bt-xt.z*L],.035,U)}};Y(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],W,k,ct-L,k/2+.62,ze-W/2-p(.35),-Math.PI/2,"#0b3f9c"),Y(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,dt*.8),k*.9,ct+(qe-ct)*.42,k*.45+.62,ze+L,0,"#0a6f9e")}const ve=1.35,Me=-.012,ke=Pe(-1,0)-.86,He=Pe(1,0)+.86,Rt=(ye,et,ft,dt,Xe,tt,bt=Me)=>{const wt=Ct(i,ft-et,ve+bt,Xe-dt,(et+ft)/2,(bt-ve)/2,(dt+Xe)/2,tt);wt.name=ye};Rt("Relleno de la base",qe,E+.3,ke+.2,He-.2,y,-.4),Rt("Base del paño izquierdo",ct+.02,qe,ke+.2,ze,y),Rt("Base del paño derecho",ct+.02,qe,ce,He-.2,y);for(const[ye,et]of[[ke-.08,ke+.22],[He-.22,He+.08]])Rt("Muro azul de la base",ct,E+.55,ye,et,w,.1);Rt("Muro azul del extremo",E+.25,E+.55,ke+.22,He-.22,w,.1);for(let ye=0;ye<a;ye++){const et=Fe(-1,ye)-.2,ft=Fe(1,ye)+.2,dt=Ue(ye);Ct(e,.43,o,ft-et,dt+.115,ye*o+o/2,(et+ft)/2,y),Ct(e,.9,o*.26,ft-et+.5,dt+.1,ye*o+o*.87,(et+ft)/2,y)}const Ht=(()=>{const ye=new Ft;ye.name="Posterior V17 · volúmenes y portal abierto",e.add(ye);const et=E,ft=oe=>et+d(oe),dt=p,Xe=_,tt=o,bt=en("#eaeae4",.78),wt=en("#f3f4f0",.66),$e=en("#BFA78F",.91),be=en("#8A7B6E",.96),me=Nh();$e.map=be.map=me,$e.bumpMap=be.bumpMap=me,$e.bumpScale=.045,be.bumpScale=.035;const Re=en("#0047AB",.62),M=en("#162631",.26,.23),P=en("#17467A",.21,.2),W=new jn({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:rn}),k=(oe,Le,Je,St,Ut,Ot,Xt,$t,On=!0)=>{const Zn=Ct(ye,Je-Le,Ut-St,Xt-Ot,(Le+Je)/2,(St+Ut)/2,(Ot+Xt)/2,$t,On);return Zn.name=oe,Zn},L=(oe,Le,Je,St,Ut,Ot,Xt,$t)=>{const On=k(oe,Le,Je,St,Ut,Ot,Xt,$t);return Ut>1&&ae.push({x0:Le,x1:Je,z0:Ot,z1:Xt}),On},Y=ft(10),de=Y-4,ie=de-.24,ge=Y-.7,it=ge-1.35,Ye=Y+3.2,lt=dt(-14.6);for(const oe of[1,-1]){const Le=oe>0?dt(14.65):lt,Je=Pe(oe,0),St=Pe(oe,Xe),Ut=oe>0?it-.18:de;Ss(ye,oe>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",ft(-4.1),Ut,[[Le,0],[Je,0],[St,Xe+.12],[Le,Xe+.12]],$e),ae.push({x0:ft(-4.1),x1:Ut,z0:Math.min(Le,Je),z1:Math.max(Le,Je)})}L("Aleta azul SENATI",ft(-.2),it,0,Xe+2.85,dt(12.7),dt(15.05),Re);function ot({name:oe,x0:Le,x1:Je,y0:St,y1:Ut,z0:Ot,z1:Xt,winY0:$t,winY1:On,count:Zn,gap:ps,material:ei,glass:Fs=M}){const Fi=Je-.24,xu=(Xt-Ot)/Zn;k(oe+" · fondo",Le,Fi,St,Ut,Ot,Xt,ei),k(oe+" · antepecho",Fi,Je,St,$t,Ot,Xt,ei),k(oe+" · dintel",Fi,Je,On,Ut,Ot,Xt,ei);for(let lo=0;lo<Zn;lo++){const bc=Ot+lo*xu,vu=bc+xu,_u=bc+ps/2,Mu=vu-ps/2;k(oe+" · machón",Fi,Je,$t,On,bc,_u,ei),k(oe+" · ventana "+(lo+1),Fi+.025,Fi+.065,$t+.035,On-.035,_u+.035,Mu-.035,Fs,!1),k(oe+" · machón",Fi,Je,$t,On,Mu,vu,ei)}}const ut=dt(6.9),Mt=dt(12.2);for(let oe=0;oe<2;oe++)ot({name:"Bloque blanco inferior N"+(oe+1),x0:ft(.05),x1:ge,y0:oe*tt,y1:(oe+1)*tt,z0:ut,z1:Mt,winY0:oe*tt+tt*.3,winY1:oe*tt+tt*.72,count:1,gap:(Mt-ut)*.58,material:bt});ae.push({x0:ft(.05),x1:ge,z0:ut,z1:Mt});const st=dt(.65),Pt=dt(12.55),ht=Xe-.13,It=Xe-tt*1.85;ot({name:"Voladizo superior blanco",x0:ft(-.85),x1:Ye,y0:It,y1:ht,z0:st,z1:Pt,winY0:It+tt*.47,winY1:It+tt*.88,count:7,gap:(Pt-st)/7*.48,material:bt}),k("Sofito del gran voladizo blanco",Y,Ye-.015,It-.1,It-.008,st,Pt,wt),k("Paño oscuro bajo voladizo blanco",ft(.1),it-.28,2*tt,It-.11,ut,Mt,M);for(const oe of[2*tt+.11,2*tt+.61])k("Baranda de bloque blanco",ge-.1,ge-.055,oe,oe+.045,ut,Mt,U,!1);for(let oe=ut+.12;oe<Mt;oe+=.9)k("Poste de baranda de bloque blanco",ge-.12,ge-.045,2*tt,2*tt+.66,oe,oe+.045,U,!1);for(let oe=1;oe<7;oe++)k("Junta de revestimiento blanco",Ye+.002,Ye+.008,It+tt*.91,ht-.08,st+(Pt-st)*oe/7-.009,st+(Pt-st)*oe/7+.009,wt,!1);const xt=dt(-9.65),Te=dt(-1.1),pt=(xt+Te)/2,rt=Te-xt,yt=Math.min(tt*2-.18,Xe*.45),_t=Y+.55,Bt=_t-3.5,Wt=ft(.65),jt=p(.56),Qt=dt(-10.65),dn=dt(.6);L("Jamba estructural posterior derecha",ft(-.25),Y,0,yt,Qt,xt-jt,$e),L("Jamba estructural posterior izquierda",ft(-.25),Y,0,yt,Te+jt,dn,$e);for(const[oe,Le,Je]of[["derecha",xt-jt,xt],["izquierda",Te,Te+jt]])L("Marco blanco lateral "+oe,Wt,_t,0,yt+.38,Le,Je,wt);k("Gran marquesina de concreto",Bt-.65,_t+.22,yt,yt+.55,xt-jt,Te+jt,$e),k("Sofito blanco del portal",Bt-.65,_t+.2,yt-.065,yt-.008,xt-jt,Te+jt,wt,!1),k("Cielo raso del portal",Wt,Bt-.65,yt-.09,yt,xt,Te,bt),k("Pavimento del vestíbulo",Wt,_t+.22,-.09,.035,xt-jt,Te+jt,bt,!1);const qt=[.035,Math.min(2.5,yt*.32),yt*.53,yt*.765,yt-.025],pn=rt/4;for(let oe=0;oe<4;oe++)for(let Le=0;Le<4;Le++){const Je=xt+Le*pn,St=Je+pn,Ut=qt[oe]+.055,Ot=qt[oe+1]-.055,Xt=k("Mampara posterior "+(oe+1)+"×"+(Le+1),Bt-.035,Bt+.015,Ut,Ot,Je+.055,St-.055,oe===0?W:oe===1&&Le%2===0?P:Le===1?M:P,!1);oe===0&&[1,2].includes(Le)&&(Xt.name+=" · hoja corrediza")}for(let oe=0;oe<=4;oe++)k("Montante aluminio",Bt+.025,Bt+.13,qt[0],yt,xt+pn*oe-.045,xt+pn*oe+.045,U,!1);for(const oe of qt)k("Travesaño aluminio",Bt+.025,Bt+.13,oe-.035,oe+.035,xt,Te,U,!1);for(const oe of[pt-.22,pt+.22])k("Tirador de puerta",Bt+.15,Bt+.22,.92,1.52,oe-.027,oe+.027,U,!1);k("Carril de puertas corredizas",Bt-.12,Bt+.2,qt[1]-.045,qt[1]+.045,xt+pn,Te-pn,U,!1),k("Fondo del vestíbulo posterior",Wt,Wt+.2,0,yt-.09,xt,Te,en("#364954",.85),!1);const Tn=new zn({color:"#fff4d9"});for(const oe of[pt-pn,pt,pt+pn])k("Luz de vestíbulo",Wt+.55,Bt-.8,yt-.15,yt-.11,oe-.12,oe+.12,Tn,!1);const En=yt+.55,ds=Math.max(En+.9,Xe-tt*1.72);k("Cuerpo beige del logotipo SENATI",ft(-.3),Y,En,ds,Qt,dn,$e),k("Remate vertical del cuerpo central",ft(-.3),Y,ds,Xe,Qt,dn,$e);const Cn=dt(-14.6),wn=Qt;L("Zócalo del ala posterior derecha",ft(-.3),de,0,tt,Cn,wn,$e);for(let oe=1;oe<a;oe++){const Le=oe*tt,Je=(oe+1)*tt,St=ie-oe*.1;ot({name:"Concreto escalonado alto "+oe,x0:ft(-.3),x1:St,y0:Le,y1:Je,z0:Cn,z1:wn,winY0:Le+tt*.27,winY1:Le+tt*.66,count:2,gap:(wn-Cn)*.07,material:$e,glass:oe===a-2?P:M}),k("Fascia de concreto "+oe,St,de,Je-.21,Je,Cn,wn,be)}for(let oe=En+tt;oe<Xe-.2;oe+=tt)k("Junta horizontal de concreto",Y+.003,Y+.009,oe,oe+.023,Qt+.05,dn-.05,be,!1);function Mn(oe,Le,Je,St,Ut,Ot,Xt=[]){const $t=new Ei;Le.forEach(([ps,ei],Fs)=>Fs?$t.lineTo(ps*Ut,ei*Ot):$t.moveTo(ps*Ut,ei*Ot)),$t.closePath();for(const ps of Xt){const ei=new Ja;ps.forEach(([Fs,Ec],Fi)=>Fi?ei.lineTo(Fs*Ut,Ec*Ot):ei.moveTo(Fs*Ut,Ec*Ot)),ei.closePath(),$t.holes.push(ei)}const On=new Yi($t,{depth:.1,bevelEnabled:!1});On.rotateY(Math.PI/2);const Zn=new je(On,wt);Zn.position.set(Y+.035,St,Je),Zn.name=oe,Zn.castShadow=!0,ye.add(Zn)}const Pn=ds-En,li=En+Pn*.7,Ci=Math.min(p(2.7),Pn*.56),Pi=Pn*.44;Mn("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],pt,li,Ci,Pi);const Qn={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},Di=Math.min(p(6.8),rt*.83),Wn=Di/7.1,Ns=Math.min(tt*.45,Pn*.27);[..."SENATI"].forEach((oe,Le)=>Mn("Letra "+oe,Qn[oe].map(([Je,St])=>[Je-.5,St-.5]),pt+(2.5-Le)*Wn*1.18,En+Pn*.245,Wn,Ns,oe==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const Et=dt(-15.1),Vt=dt(12.25),Gt=Math.min(2.65,tt*.73),tn=Xe+.4+Gt/2,mn=Y+.35,xn=Vt-Et;k("Cartel azul posterior completo",mn-.22,mn,tn-Gt/2,tn+Gt/2,Et,Vt,Re);const se=document.createElement("canvas");se.width=3072,se.height=Math.round(se.width*Gt/xn);const we=se.getContext("2d");we.fillStyle="#0047AB",we.fillRect(0,0,se.width,se.height),we.fillStyle="#fff",we.font=`700 ${Math.floor(se.height*.38)}px Arial`,we.textBaseline="middle",we.textAlign="center",we.fillText("Excelencia en",se.width/2,se.height*.28,se.width*.93),we.fillText("Formación Tecnológica",se.width/2,se.height*.72,se.width*.93);const nt=new In(se);nt.colorSpace=an;const at=new je(new yn(xn-.06,Gt-.06),new zn({map:nt}));at.name="Texto posterior completo",at.rotation.y=Math.PI/2,at.position.set(mn+.018,tn,(Et+Vt)/2),ye.add(at);for(const oe of[Et+.3,Vt-.3,(Et+Vt)/2])Li(ye,[ft(.7),Xe+.18,oe],[mn-.23,tn-Gt*.34,oe],.09,X);return ae.push({x0:ft(-.25),x1:Bt+.03,z0:xt,z1:Te}),{baseX:ft(-.35),frontX:Math.max(_t+.22,ge,Y),lowFace:ge,logoFace:Y,cantFace:Ye,wingFace:de,blueFace:it,doorX:Bt,doorZ:pt,doorZ0:xt,doorZ1:Te,z0:Pe(-1,0),z1:Pe(1,0),leftBlockZ:dt(9.5)}})(),Lt=qe-.06,gt=E+1.35;return Ct(n,gt-Lt,.45,Fe(1,a-1)-Fe(-1,a-1)+1,(Lt+gt)/2,_+.15,(Fe(1,a-1)+Fe(-1,a-1))/2,F),{entry:{side:"left",x:qe,z:_e,halfWidth:De,frontZ:h,approach:{x:ct-d(6.6),z:_e,yaw:-Math.PI/2}},entranceLayout:{westX:ct,blueX:K,recessStart:ze,recessEnd:ce,blueStart:Se,doorX:qe,doorZ:_e,halfWidth:De},rightBoundary:E+.7,obstacles:ae,rear:Ht,setDoorOpen:G}}function Fh({shell:i,envelope:e,roof:t,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const o of[i,e])o.traverse(a=>{a.isMesh&&a.userData.originalMaterial&&(a.material=s==="transparente"?a.userData.ghostMaterial:a.userData.originalMaterial)});i.visible=s!=="estructura",e.visible=s!=="estructura",n.visible=s!=="exterior",t.visible=!!r&&s!=="estructura"}function Dx(i,e,t){const n=r=>({...r,x0:e(r.x0),x1:e(r.x1),z0:t(r.z0),z1:t(r.z1)}),s=r=>({...r,x:e(r.x),xMin:e(r.xMin),xMax:e(r.xMax),zTop:t(r.zTop),zBottom:t(r.zBottom),...r.accessZ===void 0?{}:{z:t(r.z),accessZ:t(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:e(r.x),z:t(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function Hx(i,{width:e=Tl,depth:t=wl,levelHeight:n=v2,levels:s=6,mode:r="exterior",roofVisible:o=!1,facadeColor:a="#988e83",signColor:h="#1251cb"}={}){const u=new Ft;u.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(u);const{x:c,z:l}=_2(e,t);u.scale.set(1,1,1);const f=G=>G*c,d=G=>G*l,p=Dx(Xi,f,d),_=Kf.map(G=>({...G,x0:f(G.x0),x1:f(G.x1),z0:d(G.z0),z1:d(G.z1)})),v=E2.map(G=>({...G,x:f(G.x),z:d(G.z)})),m=y2.map(G=>({axis:G.axis,x0:f(G.x0),x1:f(G.x1),z0:d(G.z0),z1:d(G.z1)})),S=b2.map(G=>({...G,x:f(G.x),xMin:f(G.xMin),xMax:f(G.xMax),zTop:d(G.zTop),zBottom:d(G.zBottom)})),E=hu.map(G=>({...G,x:f(G.x),xMin:f(G.xMin),xMax:f(G.xMax),z:d(G.z),zTop:d(G.zTop),zBottom:d(G.zBottom),accessZ:d(G.accessZ)})),y=E[0],F=S2.map(G=>({...G,x0:f(G.x0),x1:f(G.x1),z0:d(G.z0),z1:d(G.z1)})),z=new Ft;z.name="Fachada",u.add(z);const X=new Ft;X.name="Soportes inclinados visibles",u.add(X);const U=new Ft;U.name="Muros envolventes",u.add(U);const T=new Ft;T.name="Losas esquemáticas (no verificadas)",u.add(T);const w=new Ft;w.name="Azotea",u.add(w);const j=new Ft;j.name="Acceso y entorno referencial",u.add(j);const te=en(h,.48),re=new jn({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:rn}),ue=n*s,ae={left:f(-13.02*56/34),right:f(14.48*56/34),back:d(-8.7*38/20),front:d(8.7*38/20)},xe=Math.max(t/2-2.2,ae.front+.2),Ve=Math.min(-t/2+1.16,ae.back-.2),fe=Px({shell:z,envelope:U,structure:X,roof:w,width:e,depth:t,levelHeight:n,levels:s,front:xe,back:Ve,walkBounds:ae,facadeColor:a,signColor:h}),Pe=new ln({color:16777215,roughness:.82,map:Rx()}),Fe=en(5268851,.58,.26),Ke=en(15001835,.63),Ue=en(15921386,.88),qe=en(16317179,.43),ct=en(9727050,.77);en(4685223,.73);const ze=en(5465979,.34,.62),ce=new Ft;ce.name="Dos escaleras · comunicación vertical",T.add(ce);const le=new Ft;le.name="Ascensor didáctico · cabina y puertas",T.add(le);const Ne=[],_e=Array.from({length:s},()=>[]),De=.12,mt=n-.17,Nt=[...S.map(G=>({x0:G.xMin,x1:G.xMax,z0:G.zTop,z1:G.zBottom})),...E.map(G=>({x0:G.xMin,x1:G.xMax,z0:G.zTop,z1:G.zBottom}))];function J(G,pe){const ne=p.atrium,Ge={x0:ne.x0,x1:ne.x1,z0:ne.z0,z1:ne.z1},Se=pe?[...Nt,Ge,...Math.abs(G-n)<.001?p.stairs.map(R=>({x0:R.xMin,x1:R.xMax,z0:R.zTop,z1:R.zBottom})):[]]:[],b=[ae.left,ae.right,...pe?Se.flatMap(R=>[R.x0,R.x1]):[]].sort((R,B)=>R-B),O=[ae.back,ae.front,...pe?Se.flatMap(R=>[R.z0,R.z1]):[]].sort((R,B)=>R-B);for(let R=0;R<b.length-1;R++)for(let B=0;B<O.length-1;B++){const Z=b[R],ee=b[R+1],K=O[B],g=O[B+1],x=(Z+ee)/2,C=(K+g)/2;pe&&Se.some(D=>x>D.x0&&x<D.x1&&C>D.z0&&C<D.z1)||ee-Z<.01||g-K<.01||Ct(T,ee-Z,.15,g-K,x,G,(K+g)/2,Pe,!1)}}const Oe=(G,pe,ne,Ge,Se,b=mt)=>{Ge-ne>.04&&Ct(G,De,b,Ge-ne,pe,Se+b/2,(ne+Ge)/2,Ue,!1)},Ee=(G,pe,ne,Ge,Se,b=mt)=>{Ge-ne>.04&&Ct(G,Ge-ne,b,De,(ne+Ge)/2,Se+b/2,pe,Ue,!1)};function Ae(G,pe="#24527a"){const ne=document.createElement("canvas");ne.width=1024,ne.height=192;const Ge=ne.getContext("2d");Ge.fillStyle=pe,Ge.fillRect(0,0,ne.width,ne.height),Ge.fillStyle="#fff",Ge.textAlign="center",Ge.textBaseline="middle",Ge.font="bold 79px Arial",Ge.fillText(G,512,96,996);const Se=new In(ne);return Se.colorSpace=an,new zn({map:Se,side:rn})}function Ie(G,pe,ne,Ge,Se=2.7,b="#24527a",O=.06){const R=new je(new yn(Se,.36),Ae(pe,b));R.rotation.x=-Math.PI/2,R.position.set(ne,O,Ge),G.add(R)}function Be(G,pe,ne,Ge){const Se=.72*c,b=2*Se-.04,O=new Ft;O.position.set(pe.x-Se+.02,Ge,pe.z),G.add(O),Ct(O,b,2.4,.052,b/2,1.22,0,pe.kind==="bathroom"?Ue:re,!1),Ct(O,.04,2.4,.07,b-.02,1.22,0,ze,!1),Ne.push({floor:ne,id:pe.id,label:pe.label,x:pe.x,z:pe.z,side:"z",pivot:O,rotation:(pe.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:Se}),Ee(G,pe.z,pe.x-Se,pe.x+Se,Ge+2.44,Math.max(.05,mt-2.44))}function We(G,pe,ne,Ge,Se,b){const O=b("#506573",.58,.26);function R(B,Z,ee,K){Se(G,B,1.05,Z,ee,Ge+.6,K,O,!1),ne.push({x0:ee-B/2,x1:ee+B/2,z0:K-Z/2,z1:K+Z/2})}for(const B of pe){for(const Z of[B.xMin-.07,B.xMax+.07])R(.1,B.zBottom-B.zTop,Z,(B.zTop+B.zBottom)/2);R(B.xMax-B.xMin+.2,.1,B.x,B.zBottom+.07)}}function Qe(G,pe,ne,Ge,Se,b,O,R,B){const Z=R("#f7f8f4",.34),ee=R("#b8d7db",.67),K=R("#e0e7e8",.81),g=R("#7a8994",.45,.35);function x(C,D,N,I,H,Q,q){O(G,C,D,N,I,Se+H,Q,q,!1),Ge.push({x0:I-C/2,x1:I+C/2,z0:Q-N/2,z1:Q+N/2})}for(const C of pe){const D=(C.x0+C.x1)/2,N=(C.z0+C.z1)/2,I=C.x1-C.x0,H=C.z1-C.z0,Q=C.side==="upper"?-1:1,q=Q<0?C.z0:C.z1;O(G,I-.16,.018,H-.16,D,Se+.09,N,ee,!1),B(G,C.label,D,N,Math.min(I-.3,3.2),"#17677b",Se+.113);const ve=q-Q*.83;for(const Me of[-I*.24,I*.24]){const ke=D+Me;x(.48,.39,.66,ke,.25,ve,Z),x(.48,.44,.22,ke,.65,ve+Q*.25,Z),O(G,.44,.045,.46,ke,Se+.48,ve-Q*.05,Z,!1)}x(.1,2.02,Math.min(2,H*.27),D,1.02,q-Q*Math.min(1,H*.135),K);for(const Me of[N-.55,N+.55]){const ke=C.x0+.43;x(.64,.1,.78,ke,.82,Me,Z),x(.28,.65,.26,ke,.41,Me,Z),O(G,.045,.19,.045,ke-.16,Se+.96,Me,g,!1)}O(G,.035,.8,1.65,C.x0+.07,Se+1.49,N,g,!1)}for(const C of ne){for(const D of[C.xMin-.075,C.xMax+.075])x(.12,b-.17,C.zBottom-C.zTop,D,(b-.17)/2,(C.zTop+C.zBottom)/2,K);B(G,C.name,C.x,C.zBottom+.85,3.25,"#20684b",Se+.101),B(G,"ESCALERA / SALIDA",C.x,C.zTop-.85,3.1,"#20684b",Se+.101)}}for(let G=0;G<s;G++){const pe=G*n;J(pe,G!==0);const ne=new Ft;ne.name=`Planta ${G+1} · salas, pasillos, dos escaleras y ascensor`,T.add(ne);const Ge=G===0?p.rooms:_,Se=G===0?p.bathrooms:F,b=G===0?p.stairs:S,O=G===0?p.elevators:E;for(const R of G===0?p.walls:m)R.axis==="z"?Ee(ne,R.z0,R.x0,R.x1,pe):Oe(ne,R.x0,R.z0,R.z1,pe),_e[G].push({x0:Math.min(R.x0,R.x1)-.11,x1:Math.max(R.x0,R.x1)+.11,z0:Math.min(R.z0,R.z1)-.11,z1:Math.max(R.z0,R.z1)+.11});for(const R of O)_e[G].push({x0:R.xMin-.12,x1:R.xMin+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMax-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zTop+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zBottom-.12,z1:R.zBottom+.12});for(const R of G===0?p.doors:v)Be(ne,R,G,pe);G!==0&&Qe(ne,Se,b,_e[G],pe,n,Ct,en,Ie);for(const R of Ge){const B=(R.x0+R.x1)/2,Z=(R.z0+R.z1)/2;if(G!==0&&Ie(ne,`${G+1} · ${R.label}`,B,Z,Math.min(2.8,R.x1-R.x0-.2),"#2e5680",pe+.09),R.pcs){const ee=B+(R.side==="lower"?-1.7*c:0),K=R.z0+.75;Ct(ne,Math.min(1.6,R.x1-R.x0-.22),.8,.07,ee,pe+1.69,R.z0+.18,qe,!1),Ct(ne,1.05,.08,.56,ee,pe+.78,K,ct);for(const g of[-.44,.44])Ct(ne,.07,.74,.45,ee+g,pe+.39,K,ct,!1);_e[G].push({x0:ee-.525,x1:ee+.525,z0:K-.28,z1:K+.28})}}G!==0&&Ie(ne,"GALERÍA · PISO "+(G+1),0,d(5.55),4.1,"#246a61",pe+.092),G===1&&We(ne,p.stairs,_e[G],pe,Ct,en);for(const R of O){Ie(ne,R.id.toUpperCase(),R.x,R.accessZ+.2,1.85,"#126f7a",pe+.075);const B=new je(new yn(1.65,.4),Ae(R.id.toUpperCase()+" · "+(G+1),"#125b71"));B.position.set(R.x,pe+2.9,R.zBottom+.08),ne.add(B)}}A2({parent:T,levelHeight:n,levels:s,X:f,Z:d,floorWallBoxes:_e,put:Ct,mat:en});for(const[G,pe,ne]of[...p.stairs.map(Ge=>[Ge,0,Math.min(1,s-1)]),...S.map(Ge=>[Ge,1,s-1])]){const Se=(G.zBottom-G.zTop)/21;for(let b=pe;b<ne;b++)for(let O=0;O<21;O++){const R=(O+1)*n/21,B=G.zBottom-(O+.5)*Se;if(Ct(ce,G.xMax-G.xMin-.16,.13,Se+.02,G.x,b*n+R-.06,B,Ke,!1),O%4===0)for(const Z of[G.xMin+.1,G.xMax-.1])Li(ce,[Z,b*n+R+.06,B],[Z,b*n+R+1.03,B],.019,Fe)}for(let b=pe;b<ne;b++)for(const O of[G.xMin+.1,G.xMax-.1])Li(ce,[O,b*n+1.11,G.zBottom],[O,(b+1)*n+1.11,G.zTop],.03,Fe)}for(const[G,pe,ne]of[...p.elevators.map(Ge=>[Ge,0,1]),...E.map(Ge=>[Ge,1,s])]){if(ne<=pe)continue;const Ge=(ne-pe)*n,Se=(pe+ne)*n/2;for(const b of[G.xMin,G.xMax])Ct(le,.11,Ge,G.zBottom-G.zTop,b,Se,(G.zBottom+G.zTop)/2,ze,!1);Ct(le,G.xMax-G.xMin,Ge,.11,G.x,Se,G.zTop,ze,!1);for(let b=pe;b<ne;b++){const O=b*n;for(const R of[G.x-.5,G.x+.5])Ct(le,.96,2.48,.07,R,O+1.28,G.zBottom,re,!1);Ct(le,G.xMax-G.xMin,.12,.08,G.x,O+2.57,G.zBottom,ze,!1),Ct(le,.14,.38,.1,G.xMax+.12,O+1.35,G.zBottom+.22,te,!1)}}function At(G,pe,ne){const Ge=Ne.find(Se=>Se.floor===G&&Se.id===pe);return Ge?(Ge.open=!!ne,Ge.pivot.rotation.y=Ge.open?Ge.rotation:0,!0):!1}const Dt=S,V=y,A={left:f(-8.7*56/34),right:f(8.45*56/34),back:d(-3.15*38/20),front:d(2.3*38/20)},he=z2(j,{width:e,depth:t*1.14,signColor:h,entrance:fe.entranceLayout,buildingObstacles:fe.obstacles,rear:fe.rear});for(const G of[z,U])G.traverse(pe=>{if(pe.isMesh&&pe.material){if(pe.position.y>ue+.45)return;pe.userData.originalMaterial=pe.material;const ne=pe.material.clone();ne.transparent=!0,ne.opacity=.2,ne.depthWrite=!1,pe.userData.ghostMaterial=ne}});return Fh({shell:z,envelope:U,roof:w,interior:T,mode:r,roofVisible:o}),{root:u,roof:w,shell:z,envelope:U,interior:T,structure:X,environment:j,campus:he,footprint:{left:ae.left,right:fe.rightBoundary,back:Ve,front:xe},classroomDoors:Ne,setClassroomDoorOpen:At,classroomBounds:A,scaleX:c,scaleZ:l,width:e,depth:t,setDoorOpen:fe.setDoorOpen,entry:fe.entry,stairs:Dt[1],staircases:Dt,elevator:V,elevators:E,rooms:_,bathrooms:F,ground:p,roomsByFloor:G=>G===0?p.rooms:_,stairsByFloor:G=>G===0?p.stairs:G===1?[...p.stairs,...S]:S,elevatorsByFloor:G=>G===0?p.elevators:E,firstFloorWalls:_e[0],floorWallBoxes:_e,firstFloorIsEV52:!0,walkBounds:{left:ae.left,right:ae.right,back:ae.back,front:ae.front},setMode(G,pe){Fh({shell:z,envelope:U,roof:w,interior:T,mode:G,roofVisible:pe})}}}export{_2 as $,ic as A,wi as B,zt as C,Cp as D,$d as E,Ql as F,Ft as G,wp as H,mi as I,Ls as J,ri as K,Il as L,jn as M,Ei as N,Yi as O,oi as P,oo as Q,Pp as R,bf as S,Qr as T,In as U,$ as V,g2 as W,zn as X,Sn as Y,on as Z,Vn as _,Pl as a,Ix as a0,w2 as a1,un as a2,ro as a3,xc as a4,as as a5,nu as a6,x2 as a7,kx as a8,zx as a9,Rf as aa,qd as ab,wf as ac,Xi as ad,Kf as ae,gu as af,Ox as ag,ad as ah,cd as ai,od as aj,zh as ak,Lx as al,Cx as am,Ax as an,bx as ao,Fx as ap,lu as aq,zp as ar,ld as as,ud as at,_r as au,Dp as av,no as aw,pi as ax,an as b,os as c,rn as d,dr as e,v2 as f,wl as g,Tl as h,Ze as i,Ux as j,Nx as k,Xf as l,Gx as m,ln as n,je as o,Lp as p,Bx as q,Vx as r,Kt as s,Fn as t,Cf as u,eu as v,yn as w,Ip as x,Hx as y,mr as z};
