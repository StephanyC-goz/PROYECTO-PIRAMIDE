/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ld={ROTATE:0,DOLLY:1,PAN:2},ud={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Oh=0,xl=1,Bh=2,Il=1,Ll=2,Bi=3,Wi=0,Wn=1,an=2,Vn=0,Ls=1,la=2,vl=3,_l=4,zl=5,Mi=100,kh=101,Vh=102,Gh=103,Hh=104,cr=200,Wh=201,Xh=202,qh=203,ua=204,ha=205,fa=206,jh=207,da=208,Yh=209,Zh=210,Jh=211,$h=212,Kh=213,Qh=214,pa=0,ma=1,ga=2,Us=3,xa=4,va=5,_a=6,Ma=7,ac=0,ef=1,tf=2,ns=0,Ul=1,Nl=2,Fl=3,cc=4,Ol=5,Bl=6,kl=7,Vl=300,Ns=301,Fs=302,Jr=303,Sa=304,ao=306,Jn=1e3,xs=1001,ya=1002,$n=1003,nf=1004,kr=1005,mi=1006,ra=1007,ts=1008,yi=1009,Gl=1010,Hl=1011,gr=1012,lc=1013,vs=1014,Si=1015,gi=1016,uc=1017,hc=1018,Os=1020,Wl=35902,Xl=35899,ql=1021,jl=1022,oi=1023,xr=1026,Bs=1027,fc=1028,dc=1029,Yl=1030,pc=1031,mc=1033,Hr=33776,Wr=33777,Xr=33778,qr=33779,ba=35840,Ea=35841,Ta=35842,wa=35843,Aa=36196,Ra=37492,Ca=37496,Pa=37808,Da=37809,Ia=37810,La=37811,za=37812,Ua=37813,Na=37814,Fa=37815,Oa=37816,Ba=37817,ka=37818,Va=37819,Ga=37820,Ha=37821,Wa=36492,Xa=36494,qa=36495,ja=36283,Ya=36284,Za=36285,Ja=36286,sf=3200,rf=3201,co=0,of=1,es="",hn="srgb",_s="srgb-linear",$r="linear",dn="srgb",Cs=7680,Ml=519,af=512,cf=513,lf=514,Zl=515,uf=516,hf=517,ff=518,df=519,$a=35044,pf=35048,Sl="300 es",zi=2e3,Kr=2001;class Ms{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Su=1234567;const hr=Math.PI/180,Qr=180/Math.PI;function Hi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jn[i&255]+jn[i>>8&255]+jn[i>>16&255]+jn[i>>24&255]+"-"+jn[e&255]+jn[e>>8&255]+"-"+jn[e>>16&15|64]+jn[e>>24&255]+"-"+jn[t&63|128]+jn[t>>8&255]+"-"+jn[t>>16&255]+jn[t>>24&255]+jn[n&255]+jn[n>>8&255]+jn[n>>16&255]+jn[n>>24&255]).toLowerCase()}function $t(i,e,t){return Math.max(e,Math.min(t,i))}function Jl(i,e){return(i%e+e)%e}function hd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function fd(i,e,t){return i!==e?(t-i)/(e-i):0}function jr(i,e,t){return(1-t)*i+t*e}function dd(i,e,t,n){return jr(i,e,1-Math.exp(-t*n))}function pd(i,e=1){return e-Math.abs(Jl(i,e*2)-e)}function md(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function gd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function vd(i,e){return i+Math.random()*(e-i)}function _d(i){return i*(.5-Math.random())}function Md(i){i!==void 0&&(Su=i);let e=Su+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sd(i){return i*hr}function yd(i){return i*Qr}function bd(i){return(i&i-1)===0&&i!==0}function Ed(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Td(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wd(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),h=o(t/2),u=r((e+n)/2),c=o((e+n)/2),l=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*c,h*l,h*f,a*u);break;case"YZY":i.set(h*f,a*c,h*l,a*u);break;case"ZXZ":i.set(h*l,h*f,a*c,a*u);break;case"XZX":i.set(a*c,h*p,h*d,a*u);break;case"YXY":i.set(h*d,a*c,h*p,a*u);break;case"ZYZ":i.set(h*p,h*d,a*c,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ii(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const vr={DEG2RAD:hr,RAD2DEG:Qr,generateUUID:Hi,clamp:$t,euclideanModulo:Jl,mapLinear:hd,inverseLerp:fd,lerp:jr,damp:dd,pingpong:pd,smoothstep:md,smootherstep:gd,randInt:xd,randFloat:vd,randFloatSpread:_d,seededRandom:Md,degToRad:Sd,radToDeg:yd,isPowerOfTwo:bd,ceilPowerOfTwo:Ed,floorPowerOfTwo:Td,setQuaternionFromProperEuler:wd,normalize:gn,denormalize:Ii};class Ye{constructor(e=0,t=0){Ye.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$t(this.x,e.x,t.x),this.y=$t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$t(this.x,e,t),this.y=$t(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Tr{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let h=n[s+0],u=n[s+1],c=n[s+2],l=n[s+3];const f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(a===0){e[t+0]=h,e[t+1]=u,e[t+2]=c,e[t+3]=l;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=_;return}if(l!==_||h!==f||u!==d||c!==p){let v=1-a;const m=h*f+u*d+c*p+l*_,S=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){const N=Math.sqrt(b),L=Math.atan2(N,m*S);v=Math.sin(v*L)/N,a=Math.sin(a*L)/N}const y=a*S;if(h=h*v+f*y,u=u*v+d*y,c=c*v+p*y,l=l*v+_*y,v===1-a){const N=1/Math.sqrt(h*h+u*u+c*c+l*l);h*=N,u*=N,c*=N,l*=N}}e[t]=h,e[t+1]=u,e[t+2]=c,e[t+3]=l}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],h=n[s+1],u=n[s+2],c=n[s+3],l=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+c*l+h*d-u*f,e[t+1]=h*p+c*f+u*l-a*d,e[t+2]=u*p+c*d+a*f-h*l,e[t+3]=c*p-a*l-h*f-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,h=Math.sin,u=a(n/2),c=a(s/2),l=a(r/2),f=h(n/2),d=h(s/2),p=h(r/2);switch(o){case"XYZ":this._x=f*c*l+u*d*p,this._y=u*d*l-f*c*p,this._z=u*c*p+f*d*l,this._w=u*c*l-f*d*p;break;case"YXZ":this._x=f*c*l+u*d*p,this._y=u*d*l-f*c*p,this._z=u*c*p-f*d*l,this._w=u*c*l+f*d*p;break;case"ZXY":this._x=f*c*l-u*d*p,this._y=u*d*l+f*c*p,this._z=u*c*p+f*d*l,this._w=u*c*l-f*d*p;break;case"ZYX":this._x=f*c*l-u*d*p,this._y=u*d*l+f*c*p,this._z=u*c*p-f*d*l,this._w=u*c*l+f*d*p;break;case"YZX":this._x=f*c*l+u*d*p,this._y=u*d*l+f*c*p,this._z=u*c*p-f*d*l,this._w=u*c*l-f*d*p;break;case"XZY":this._x=f*c*l-u*d*p,this._y=u*d*l-f*c*p,this._z=u*c*p+f*d*l,this._w=u*c*l+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],h=t[9],u=t[2],c=t[6],l=t[10],f=n+a+l;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-h)*d,this._y=(r-u)*d,this._z=(o-s)*d}else if(n>a&&n>l){const d=2*Math.sqrt(1+n-a-l);this._w=(c-h)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+u)/d}else if(a>l){const d=2*Math.sqrt(1+a-n-l);this._w=(r-u)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(h+c)/d}else{const d=2*Math.sqrt(1+l-n-a);this._w=(o-s)/d,this._x=(r+u)/d,this._y=(h+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($t(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,h=t._y,u=t._z,c=t._w;return this._x=n*c+o*a+s*u-r*h,this._y=s*c+o*h+r*a-n*u,this._z=r*c+o*u+n*h-s*a,this._w=o*c-n*a-s*h-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const h=1-a*a;if(h<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const u=Math.sqrt(h),c=Math.atan2(u,a),l=Math.sin((1-t)*c)/u,f=Math.sin(t*c)/u;return this._w=o*l+this._w*f,this._x=n*l+this._x*f,this._y=s*l+this._y*f,this._z=r*l+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${constructor(e=0,t=0,n=0){$.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,h=e.w,u=2*(o*s-a*n),c=2*(a*t-r*s),l=2*(r*n-o*t);return this.x=t+h*u+o*l-a*c,this.y=n+h*c+a*u-r*l,this.z=s+h*l+r*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$t(this.x,e.x,t.x),this.y=$t(this.y,e.y,t.y),this.z=$t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$t(this.x,e,t),this.y=$t(this.y,e,t),this.z=$t(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,h=t.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rc.copy(this).projectOnVector(e),this.sub(Rc)}reflect(e){return this.sub(Rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rc=new $,yu=new Tr;class Zt{constructor(e,t,n,s,r,o,a,h,u){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,u)}set(e,t,n,s,r,o,a,h,u){const c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=r,c[5]=h,c[6]=n,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],h=n[6],u=n[1],c=n[4],l=n[7],f=n[2],d=n[5],p=n[8],_=s[0],v=s[3],m=s[6],S=s[1],b=s[4],y=s[7],N=s[2],L=s[5],q=s[8];return r[0]=o*_+a*S+h*N,r[3]=o*v+a*b+h*L,r[6]=o*m+a*y+h*q,r[1]=u*_+c*S+l*N,r[4]=u*v+c*b+l*L,r[7]=u*m+c*y+l*q,r[2]=f*_+d*S+p*N,r[5]=f*v+d*b+p*L,r[8]=f*m+d*y+p*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-n*r*c+n*a*h+s*r*u-s*o*h}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],c=e[8],l=c*o-a*u,f=a*h-c*r,d=u*r-o*h,p=t*l+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=l*_,e[1]=(s*u-c*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(c*t-s*h)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*h-u*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*o+u*a)+o+e,-s*u,s*h,-s*(-u*o+h*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Cc.makeScale(e,t)),this}rotate(e){return this.premultiply(Cc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Cc=new Zt;function mf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ka(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gf(){const i=Ka("canvas");return i.style.display="block",i}const bu={};function eo(i){i in bu||(bu[i]=!0,console.warn(i))}function Ad(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Eu=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tu=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rd(){const i={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dn&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dn&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return eo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return eo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_s]:{primaries:e,whitePoint:n,transfer:$r,toXYZ:Eu,fromXYZ:Tu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:dn,toXYZ:Eu,fromXYZ:Tu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}const on=Rd();function is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Hs;class xf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hs===void 0&&(Hs=Ka("canvas")),Hs.width=e.width,Hs.height=e.height;const s=Hs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ka("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=is(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(is(t[n]/255)*255):t[n]=is(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Cd=0;class gc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Pc(s[o].image)):r.push(Pc(s[o]))}else r=Pc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pd=0;const Dc=new $;class Xn extends Ms{constructor(e=Xn.DEFAULT_IMAGE,t=Xn.DEFAULT_MAPPING,n=xs,s=xs,r=mi,o=ts,a=oi,h=yi,u=Xn.DEFAULT_ANISOTROPY,c=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Hi(),this.name="",this.source=new gc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Dc).x}get height(){return this.source.getSize(Dc).y}get depth(){return this.source.getSize(Dc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jn:e.x=e.x-Math.floor(e.x);break;case xs:e.x=e.x<0?0:1;break;case ya:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jn:e.y=e.y-Math.floor(e.y);break;case xs:e.y=e.y<0?0:1;break;case ya:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=Vl;Xn.DEFAULT_ANISOTROPY=1;class xn{constructor(e=0,t=0,n=0,s=1){xn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const h=e.elements,u=h[0],c=h[4],l=h[8],f=h[1],d=h[5],p=h[9],_=h[2],v=h[6],m=h[10];if(Math.abs(c-f)<.01&&Math.abs(l-_)<.01&&Math.abs(p-v)<.01){if(Math.abs(c+f)<.1&&Math.abs(l+_)<.1&&Math.abs(p+v)<.1&&Math.abs(u+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(u+1)/2,y=(d+1)/2,N=(m+1)/2,L=(c+f)/4,q=(l+_)/4,z=(p+v)/4;return b>y&&b>N?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=L/n,r=q/n):y>N?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=L/s,r=z/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=q/r,s=z/r),this.set(n,s,r,t),this}let S=Math.sqrt((v-p)*(v-p)+(l-_)*(l-_)+(f-c)*(f-c));return Math.abs(S)<.001&&(S=1),this.x=(v-p)/S,this.y=(l-_)/S,this.z=(f-c)/S,this.w=Math.acos((u+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$t(this.x,e.x,t.x),this.y=$t(this.y,e.y,t.y),this.z=$t(this.z,e.z,t.z),this.w=$t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$t(this.x,e,t),this.y=$t(this.y,e,t),this.z=$t(this.z,e,t),this.w=$t(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vf extends Ms{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xn(0,0,e,t),this.scissorTest=!1,this.viewport=new xn(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Xn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:mi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new gc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends vf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class $l extends Xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _f extends Xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ni{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ai):Ai.fromBufferAttribute(r,o),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xo.copy(n.boundingBox)),xo.applyMatrix4(e.matrixWorld),this.union(xo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cr),vo.subVectors(this.max,Cr),Ws.subVectors(e.a,Cr),Xs.subVectors(e.b,Cr),qs.subVectors(e.c,Cr),as.subVectors(Xs,Ws),cs.subVectors(qs,Xs),ys.subVectors(Ws,qs);let t=[0,-as.z,as.y,0,-cs.z,cs.y,0,-ys.z,ys.y,as.z,0,-as.x,cs.z,0,-cs.x,ys.z,0,-ys.x,-as.y,as.x,0,-cs.y,cs.x,0,-ys.y,ys.x,0];return!Ic(t,Ws,Xs,qs,vo)||(t=[1,0,0,0,1,0,0,0,1],!Ic(t,Ws,Xs,qs,vo))?!1:(_o.crossVectors(as,cs),t=[_o.x,_o.y,_o.z],Ic(t,Ws,Xs,qs,vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const qi=[new $,new $,new $,new $,new $,new $,new $,new $],Ai=new $,xo=new Ni,Ws=new $,Xs=new $,qs=new $,as=new $,cs=new $,ys=new $,Cr=new $,vo=new $,_o=new $,bs=new $;function Ic(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){bs.fromArray(i,r);const a=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),h=e.dot(bs),u=t.dot(bs),c=n.dot(bs);if(Math.max(-Math.max(h,u,c),Math.min(h,u,c))>a)return!1}return!0}const Dd=new Ni,Pr=new $,Lc=new $;class Ss{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Dd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);const t=Pr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Pr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(Lc)),this.expandByPoint(Pr.copy(e.center).sub(Lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ji=new $,zc=new $,Mo=new $,ls=new $,Uc=new $,So=new $,Nc=new $;class lo{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){zc.copy(e).add(t).multiplyScalar(.5),Mo.copy(t).sub(e).normalize(),ls.copy(this.origin).sub(zc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Mo),a=ls.dot(this.direction),h=-ls.dot(Mo),u=ls.lengthSq(),c=Math.abs(1-o*o);let l,f,d,p;if(c>0)if(l=o*h-a,f=o*a-h,p=r*c,l>=0)if(f>=-p)if(f<=p){const _=1/c;l*=_,f*=_,d=l*(l+o*f+2*a)+f*(o*l+f+2*h)+u}else f=r,l=Math.max(0,-(o*f+a)),d=-l*l+f*(f+2*h)+u;else f=-r,l=Math.max(0,-(o*f+a)),d=-l*l+f*(f+2*h)+u;else f<=-p?(l=Math.max(0,-(-o*r+a)),f=l>0?-r:Math.min(Math.max(-r,-h),r),d=-l*l+f*(f+2*h)+u):f<=p?(l=0,f=Math.min(Math.max(-r,-h),r),d=f*(f+2*h)+u):(l=Math.max(0,-(o*r+a)),f=l>0?r:Math.min(Math.max(-r,-h),r),d=-l*l+f*(f+2*h)+u);else f=o>0?-r:r,l=Math.max(0,-(o*f+a)),d=-l*l+f*(f+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,l),s&&s.copy(zc).addScaledVector(Mo,f),d}intersectSphere(e,t){ji.subVectors(e.center,this.origin);const n=ji.dot(this.direction),s=ji.dot(ji)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,h;const u=1/this.direction.x,c=1/this.direction.y,l=1/this.direction.z,f=this.origin;return u>=0?(n=(e.min.x-f.x)*u,s=(e.max.x-f.x)*u):(n=(e.max.x-f.x)*u,s=(e.min.x-f.x)*u),c>=0?(r=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(r=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),l>=0?(a=(e.min.z-f.z)*l,h=(e.max.z-f.z)*l):(a=(e.max.z-f.z)*l,h=(e.min.z-f.z)*l),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,n,s,r){Uc.subVectors(t,e),So.subVectors(n,e),Nc.crossVectors(Uc,So);let o=this.direction.dot(Nc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ls.subVectors(this.origin,e);const h=a*this.direction.dot(So.crossVectors(ls,So));if(h<0)return null;const u=a*this.direction.dot(Uc.cross(ls));if(u<0||h+u>o)return null;const c=-a*ls.dot(Nc);return c<0?null:this.at(c/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class sn{constructor(e,t,n,s,r,o,a,h,u,c,l,f,d,p,_,v){sn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,u,c,l,f,d,p,_,v)}set(e,t,n,s,r,o,a,h,u,c,l,f,d,p,_,v){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=h,m[2]=u,m[6]=c,m[10]=l,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sn().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/js.setFromMatrixColumn(e,0).length(),r=1/js.setFromMatrixColumn(e,1).length(),o=1/js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),u=Math.sin(s),c=Math.cos(r),l=Math.sin(r);if(e.order==="XYZ"){const f=o*c,d=o*l,p=a*c,_=a*l;t[0]=h*c,t[4]=-h*l,t[8]=u,t[1]=d+p*u,t[5]=f-_*u,t[9]=-a*h,t[2]=_-f*u,t[6]=p+d*u,t[10]=o*h}else if(e.order==="YXZ"){const f=h*c,d=h*l,p=u*c,_=u*l;t[0]=f+_*a,t[4]=p*a-d,t[8]=o*u,t[1]=o*l,t[5]=o*c,t[9]=-a,t[2]=d*a-p,t[6]=_+f*a,t[10]=o*h}else if(e.order==="ZXY"){const f=h*c,d=h*l,p=u*c,_=u*l;t[0]=f-_*a,t[4]=-o*l,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*c,t[9]=_-f*a,t[2]=-o*u,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){const f=o*c,d=o*l,p=a*c,_=a*l;t[0]=h*c,t[4]=p*u-d,t[8]=f*u+_,t[1]=h*l,t[5]=_*u+f,t[9]=d*u-p,t[2]=-u,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){const f=o*h,d=o*u,p=a*h,_=a*u;t[0]=h*c,t[4]=_-f*l,t[8]=p*l+d,t[1]=l,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=d*l+p,t[10]=f-_*l}else if(e.order==="XZY"){const f=o*h,d=o*u,p=a*h,_=a*u;t[0]=h*c,t[4]=-l,t[8]=u*c,t[1]=f*l+_,t[5]=o*c,t[9]=d*l-p,t[2]=p*l-d,t[6]=a*c,t[10]=_*l+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Id,e,Ld)}lookAt(e,t,n){const s=this.elements;return li.subVectors(e,t),li.lengthSq()===0&&(li.z=1),li.normalize(),us.crossVectors(n,li),us.lengthSq()===0&&(Math.abs(n.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),us.crossVectors(n,li)),us.normalize(),yo.crossVectors(li,us),s[0]=us.x,s[4]=yo.x,s[8]=li.x,s[1]=us.y,s[5]=yo.y,s[9]=li.y,s[2]=us.z,s[6]=yo.z,s[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],h=n[8],u=n[12],c=n[1],l=n[5],f=n[9],d=n[13],p=n[2],_=n[6],v=n[10],m=n[14],S=n[3],b=n[7],y=n[11],N=n[15],L=s[0],q=s[4],z=s[8],T=s[12],w=s[1],j=s[5],ie=s[9],re=s[13],he=s[2],oe=s[6],xe=s[10],Be=s[14],de=s[3],Ce=s[7],Ue=s[11],Ze=s[15];return r[0]=o*L+a*w+h*he+u*de,r[4]=o*q+a*j+h*oe+u*Ce,r[8]=o*z+a*ie+h*xe+u*Ue,r[12]=o*T+a*re+h*Be+u*Ze,r[1]=c*L+l*w+f*he+d*de,r[5]=c*q+l*j+f*oe+d*Ce,r[9]=c*z+l*ie+f*xe+d*Ue,r[13]=c*T+l*re+f*Be+d*Ze,r[2]=p*L+_*w+v*he+m*de,r[6]=p*q+_*j+v*oe+m*Ce,r[10]=p*z+_*ie+v*xe+m*Ue,r[14]=p*T+_*re+v*Be+m*Ze,r[3]=S*L+b*w+y*he+N*de,r[7]=S*q+b*j+y*oe+N*Ce,r[11]=S*z+b*ie+y*xe+N*Ue,r[15]=S*T+b*re+y*Be+N*Ze,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],h=e[9],u=e[13],c=e[2],l=e[6],f=e[10],d=e[14],p=e[3],_=e[7],v=e[11],m=e[15];return p*(+r*h*l-s*u*l-r*a*f+n*u*f+s*a*d-n*h*d)+_*(+t*h*d-t*u*f+r*o*f-s*o*d+s*u*c-r*h*c)+v*(+t*u*l-t*a*d-r*o*l+n*o*d+r*a*c-n*u*c)+m*(-s*a*c-t*h*l+t*a*f+s*o*l-n*o*f+n*h*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],u=e[7],c=e[8],l=e[9],f=e[10],d=e[11],p=e[12],_=e[13],v=e[14],m=e[15],S=l*v*u-_*f*u+_*h*d-a*v*d-l*h*m+a*f*m,b=p*f*u-c*v*u-p*h*d+o*v*d+c*h*m-o*f*m,y=c*_*u-p*l*u+p*a*d-o*_*d-c*a*m+o*l*m,N=p*l*h-c*_*h-p*a*f+o*_*f+c*a*v-o*l*v,L=t*S+n*b+s*y+r*N;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/L;return e[0]=S*q,e[1]=(_*f*r-l*v*r-_*s*d+n*v*d+l*s*m-n*f*m)*q,e[2]=(a*v*r-_*h*r+_*s*u-n*v*u-a*s*m+n*h*m)*q,e[3]=(l*h*r-a*f*r-l*s*u+n*f*u+a*s*d-n*h*d)*q,e[4]=b*q,e[5]=(c*v*r-p*f*r+p*s*d-t*v*d-c*s*m+t*f*m)*q,e[6]=(p*h*r-o*v*r-p*s*u+t*v*u+o*s*m-t*h*m)*q,e[7]=(o*f*r-c*h*r+c*s*u-t*f*u-o*s*d+t*h*d)*q,e[8]=y*q,e[9]=(p*l*r-c*_*r-p*n*d+t*_*d+c*n*m-t*l*m)*q,e[10]=(o*_*r-p*a*r+p*n*u-t*_*u-o*n*m+t*a*m)*q,e[11]=(c*a*r-o*l*r-c*n*u+t*l*u+o*n*d-t*a*d)*q,e[12]=N*q,e[13]=(c*_*s-p*l*s+p*n*f-t*_*f-c*n*v+t*l*v)*q,e[14]=(p*a*s-o*_*s-p*n*h+t*_*h+o*n*v-t*a*v)*q,e[15]=(o*l*s-c*a*s+c*n*h-t*l*h-o*n*f+t*a*f)*q,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,h=e.z,u=r*o,c=r*a;return this.set(u*o+n,u*a-s*h,u*h+s*a,0,u*a+s*h,c*a+n,c*h-s*o,0,u*h-s*a,c*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,h=t._w,u=r+r,c=o+o,l=a+a,f=r*u,d=r*c,p=r*l,_=o*c,v=o*l,m=a*l,S=h*u,b=h*c,y=h*l,N=n.x,L=n.y,q=n.z;return s[0]=(1-(_+m))*N,s[1]=(d+y)*N,s[2]=(p-b)*N,s[3]=0,s[4]=(d-y)*L,s[5]=(1-(f+m))*L,s[6]=(v+S)*L,s[7]=0,s[8]=(p+b)*q,s[9]=(v-S)*q,s[10]=(1-(f+_))*q,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=js.set(s[0],s[1],s[2]).length();const o=js.set(s[4],s[5],s[6]).length(),a=js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ri.copy(this);const u=1/r,c=1/o,l=1/a;return Ri.elements[0]*=u,Ri.elements[1]*=u,Ri.elements[2]*=u,Ri.elements[4]*=c,Ri.elements[5]*=c,Ri.elements[6]*=c,Ri.elements[8]*=l,Ri.elements[9]*=l,Ri.elements[10]*=l,t.setFromRotationMatrix(Ri),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=zi,h=!1){const u=this.elements,c=2*r/(t-e),l=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let p,_;if(h)p=r/(o-r),_=o*r/(o-r);else if(a===zi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Kr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=l,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=zi,h=!1){const u=this.elements,c=2/(t-e),l=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let p,_;if(h)p=1/(o-r),_=o/(o-r);else if(a===zi)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Kr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=l,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=p,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const js=new $,Ri=new sn,Id=new $(0,0,0),Ld=new $(1,1,1),us=new $,yo=new $,li=new $,wu=new sn,Au=new Tr;class bi{constructor(e=0,t=0,n=0,s=bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],h=s[1],u=s[5],c=s[9],l=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-l,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-$t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin($t(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Au.setFromEuler(this),this.setFromQuaternion(Au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bi.DEFAULT_ORDER="XYZ";class xc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let zd=0;const Ru=new $,Ys=new Tr,Yi=new sn,bo=new $,Dr=new $,Ud=new $,Nd=new Tr,Cu=new $(1,0,0),Pu=new $(0,1,0),Du=new $(0,0,1),Iu={type:"added"},Fd={type:"removed"},Zs={type:"childadded",child:null},Fc={type:"childremoved",child:null};class ln extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ln.DEFAULT_UP.clone();const e=new $,t=new bi,n=new Tr,s=new $(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new sn},normalMatrix:{value:new Zt}}),this.matrix=new sn,this.matrixWorld=new sn,this.matrixAutoUpdate=ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(Cu,e)}rotateY(e){return this.rotateOnAxis(Pu,e)}rotateZ(e){return this.rotateOnAxis(Du,e)}translateOnAxis(e,t){return Ru.copy(e).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cu,e)}translateY(e){return this.translateOnAxis(Pu,e)}translateZ(e){return this.translateOnAxis(Du,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bo.copy(e):bo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Dr,bo,this.up):Yi.lookAt(bo,Dr,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(Yi),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Iu),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fd),Fc.child=e,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Iu),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,e,Ud),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,Nd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const h=a.shapes;if(Array.isArray(h))for(let u=0,c=h.length;u<c;u++){const l=h[u];r(e.shapes,l)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let h=0,u=this.material.length;h<u;h++)a.push(r(e.materials,this.material[h]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const h=this.animations[a];s.animations.push(r(e.animations,h))}}if(t){const a=o(e.geometries),h=o(e.materials),u=o(e.textures),c=o(e.images),l=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),c.length>0&&(n.images=c),l.length>0&&(n.shapes=l),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const h=[];for(const u in a){const c=a[u];delete c.metadata,h.push(c)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}ln.DEFAULT_UP=new $(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ci=new $,Zi=new $,Oc=new $,Ji=new $,Js=new $,$s=new $,Lu=new $,Bc=new $,kc=new $,Vc=new $,Gc=new xn,Hc=new xn,Wc=new xn;class ri{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ci.subVectors(e,t),s.cross(Ci);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ci.subVectors(s,t),Zi.subVectors(n,t),Oc.subVectors(e,t);const o=Ci.dot(Ci),a=Ci.dot(Zi),h=Ci.dot(Oc),u=Zi.dot(Zi),c=Zi.dot(Oc),l=o*u-a*a;if(l===0)return r.set(0,0,0),null;const f=1/l,d=(u*h-a*c)*f,p=(o*c-a*h)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,n,s,r,o,a,h){return this.getBarycoord(e,t,n,s,Ji)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Ji.x),h.addScaledVector(o,Ji.y),h.addScaledVector(a,Ji.z),h)}static getInterpolatedAttribute(e,t,n,s,r,o){return Gc.setScalar(0),Hc.setScalar(0),Wc.setScalar(0),Gc.fromBufferAttribute(e,t),Hc.fromBufferAttribute(e,n),Wc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Gc,r.x),o.addScaledVector(Hc,r.y),o.addScaledVector(Wc,r.z),o}static isFrontFacing(e,t,n,s){return Ci.subVectors(n,t),Zi.subVectors(e,t),Ci.cross(Zi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),Ci.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ri.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return ri.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Js.subVectors(s,n),$s.subVectors(r,n),Bc.subVectors(e,n);const h=Js.dot(Bc),u=$s.dot(Bc);if(h<=0&&u<=0)return t.copy(n);kc.subVectors(e,s);const c=Js.dot(kc),l=$s.dot(kc);if(c>=0&&l<=c)return t.copy(s);const f=h*l-c*u;if(f<=0&&h>=0&&c<=0)return o=h/(h-c),t.copy(n).addScaledVector(Js,o);Vc.subVectors(e,r);const d=Js.dot(Vc),p=$s.dot(Vc);if(p>=0&&d<=p)return t.copy(r);const _=d*u-h*p;if(_<=0&&u>=0&&p<=0)return a=u/(u-p),t.copy(n).addScaledVector($s,a);const v=c*p-d*l;if(v<=0&&l-c>=0&&d-p>=0)return Lu.subVectors(r,s),a=(l-c)/(l-c+(d-p)),t.copy(s).addScaledVector(Lu,a);const m=1/(v+_+f);return o=_*m,a=f*m,t.copy(n).addScaledVector(Js,o).addScaledVector($s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function Xc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class zt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,on.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=on.workingColorSpace){return this.r=e,this.g=t,this.b=n,on.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=on.workingColorSpace){if(e=Jl(e,1),t=$t(t,0,1),n=$t(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Xc(o,r,e+1/3),this.g=Xc(o,r,e),this.b=Xc(o,r,e-1/3)}return on.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){const n=Mf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return on.workingToColorSpace(Yn.copy(this),e),Math.round($t(Yn.r*255,0,255))*65536+Math.round($t(Yn.g*255,0,255))*256+Math.round($t(Yn.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=on.workingColorSpace){on.workingToColorSpace(Yn.copy(this),t);const n=Yn.r,s=Yn.g,r=Yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let h,u;const c=(a+o)/2;if(a===o)h=0,u=0;else{const l=o-a;switch(u=c<=.5?l/(o+a):l/(2-o-a),o){case n:h=(s-r)/l+(s<r?6:0);break;case s:h=(r-n)/l+2;break;case r:h=(n-s)/l+4;break}h/=6}return e.h=h,e.s=u,e.l=c,e}getRGB(e,t=on.workingColorSpace){return on.workingToColorSpace(Yn.copy(this),t),e.r=Yn.r,e.g=Yn.g,e.b=Yn.b,e}getStyle(e=hn){on.workingToColorSpace(Yn.copy(this),e);const t=Yn.r,n=Yn.g,s=Yn.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hs),this.setHSL(hs.h+e,hs.s+t,hs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hs),e.getHSL(Eo);const n=jr(hs.h,Eo.h,t),s=jr(hs.s,Eo.s,t),r=jr(hs.l,Eo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Yn=new zt;zt.NAMES=Mf;let Od=0;class Fi extends Ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=Ls,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ua,this.blendDst=ha,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(n.blending=this.blending),this.side!==Wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ua&&(n.blendSrc=this.blendSrc),this.blendDst!==ha&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ml&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const h=r[a];delete h.metadata,o.push(h)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Gn extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Dn=new $,To=new Ye;let Bd=0;class qn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$a,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyMatrix3(e),this.setXY(t,To.x,To.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix3(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ii(t,this.array)),t}setX(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ii(t,this.array)),t}setY(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ii(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ii(t,this.array)),t}setW(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array),s=gn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array),s=gn(s,this.array),r=gn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$a&&(e.usage=this.usage),e}}class Kl extends qn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ql extends qn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Vt extends qn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let kd=0;const vi=new sn,qc=new ln,Ks=new $,ui=new Ni,Ir=new Ni,Bn=new $;class Qt extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mf(e)?Ql:Kl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Zt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,t,n){return vi.makeTranslation(e,t,n),this.applyMatrix4(vi),this}scale(e,t,n){return vi.makeScale(e,t,n),this.applyMatrix4(vi),this}lookAt(e){return qc.lookAt(e),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(Bn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Bn),Bn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Bn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const n=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(Bn.addVectors(ui.min,Ir.min),ui.expandByPoint(Bn),Bn.addVectors(ui.max,Ir.max),ui.expandByPoint(Bn)):(ui.expandByPoint(Ir.min),ui.expandByPoint(Ir.max))}ui.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Bn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],h=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)Bn.fromBufferAttribute(a,u),h&&(Ks.fromBufferAttribute(e,u),Bn.add(Ks)),s=Math.max(s,n.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],h=[];for(let z=0;z<n.count;z++)a[z]=new $,h[z]=new $;const u=new $,c=new $,l=new $,f=new Ye,d=new Ye,p=new Ye,_=new $,v=new $;function m(z,T,w){u.fromBufferAttribute(n,z),c.fromBufferAttribute(n,T),l.fromBufferAttribute(n,w),f.fromBufferAttribute(r,z),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,w),c.sub(u),l.sub(u),d.sub(f),p.sub(f);const j=1/(d.x*p.y-p.x*d.y);isFinite(j)&&(_.copy(c).multiplyScalar(p.y).addScaledVector(l,-d.y).multiplyScalar(j),v.copy(l).multiplyScalar(d.x).addScaledVector(c,-p.x).multiplyScalar(j),a[z].add(_),a[T].add(_),a[w].add(_),h[z].add(v),h[T].add(v),h[w].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let z=0,T=S.length;z<T;++z){const w=S[z],j=w.start,ie=w.count;for(let re=j,he=j+ie;re<he;re+=3)m(e.getX(re+0),e.getX(re+1),e.getX(re+2))}const b=new $,y=new $,N=new $,L=new $;function q(z){N.fromBufferAttribute(s,z),L.copy(N);const T=a[z];b.copy(T),b.sub(N.multiplyScalar(N.dot(T))).normalize(),y.crossVectors(L,T);const j=y.dot(h[z])<0?-1:1;o.setXYZW(z,b.x,b.y,b.z,j)}for(let z=0,T=S.length;z<T;++z){const w=S[z],j=w.start,ie=w.count;for(let re=j,he=j+ie;re<he;re+=3)q(e.getX(re+0)),q(e.getX(re+1)),q(e.getX(re+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new $,r=new $,o=new $,a=new $,h=new $,u=new $,c=new $,l=new $;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),_=e.getX(f+1),v=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,v),c.subVectors(o,r),l.subVectors(s,r),c.cross(l),a.fromBufferAttribute(n,p),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,v),a.add(c),h.add(c),u.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,h.x,h.y,h.z),n.setXYZ(v,u.x,u.y,u.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),c.subVectors(o,r),l.subVectors(s,r),c.cross(l),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bn.fromBufferAttribute(e,t),Bn.normalize(),e.setXYZ(t,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function e(a,h){const u=a.array,c=a.itemSize,l=a.normalized,f=new u.constructor(h.length*c);let d=0,p=0;for(let _=0,v=h.length;_<v;_++){a.isInterleavedBufferAttribute?d=h[_]*a.data.stride+a.offset:d=h[_]*c;for(let m=0;m<c;m++)f[p++]=u[d++]}return new qn(f,c,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Qt,n=this.index.array,s=this.attributes;for(const a in s){const h=s[a],u=e(h,n);t.setAttribute(a,u)}const r=this.morphAttributes;for(const a in r){const h=[],u=r[a];for(let c=0,l=u.length;c<l;c++){const f=u[c],d=e(f,n);h.push(d)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,h=o.length;a<h;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const u in h)h[u]!==void 0&&(e[u]=h[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const u=n[h];e.data.attributes[h]=u.toJSON(e.data)}const s={};let r=!1;for(const h in this.morphAttributes){const u=this.morphAttributes[h],c=[];for(let l=0,f=u.length;l<f;l++){const d=u[l];c.push(d.toJSON(e.data))}c.length>0&&(s[h]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const u in s){const c=s[u];this.setAttribute(u,c.clone(t))}const r=e.morphAttributes;for(const u in r){const c=[],l=r[u];for(let f=0,d=l.length;f<d;f++)c.push(l[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const l=o[u];this.addGroup(l.start,l.count,l.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zu=new sn,Es=new lo,wo=new Ss,Uu=new $,Ao=new $,Ro=new $,Co=new $,jc=new $,Po=new $,Nu=new $,Do=new $;class He extends ln{constructor(e=new Qt,t=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Po.set(0,0,0);for(let h=0,u=r.length;h<u;h++){const c=a[h],l=r[h];c!==0&&(jc.fromBufferAttribute(l,e),o?Po.addScaledVector(jc,c):Po.addScaledVector(jc.sub(t),c))}t.add(Po)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(wo.containsPoint(Es.origin)===!1&&(Es.intersectSphere(wo,Uu)===null||Es.origin.distanceToSquared(Uu)>(e.far-e.near)**2))&&(zu.copy(r).invert(),Es.copy(e.ray).applyMatrix4(zu),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,l=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const v=f[p],m=o[v.materialIndex],S=Math.max(v.start,d.start),b=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let y=S,N=b;y<N;y+=3){const L=a.getX(y),q=a.getX(y+1),z=a.getX(y+2);s=Io(this,m,e,n,u,c,l,L,q,z),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let v=p,m=_;v<m;v+=3){const S=a.getX(v),b=a.getX(v+1),y=a.getX(v+2);s=Io(this,o,e,n,u,c,l,S,b,y),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const v=f[p],m=o[v.materialIndex],S=Math.max(v.start,d.start),b=Math.min(h.count,Math.min(v.start+v.count,d.start+d.count));for(let y=S,N=b;y<N;y+=3){const L=y,q=y+1,z=y+2;s=Io(this,m,e,n,u,c,l,L,q,z),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(h.count,d.start+d.count);for(let v=p,m=_;v<m;v+=3){const S=v,b=v+1,y=v+2;s=Io(this,o,e,n,u,c,l,S,b,y),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}}function Vd(i,e,t,n,s,r,o,a){let h;if(e.side===Wn?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,e.side===Wi,a),h===null)return null;Do.copy(a),Do.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(Do);return u<t.near||u>t.far?null:{distance:u,point:Do.clone(),object:i}}function Io(i,e,t,n,s,r,o,a,h,u){i.getVertexPosition(a,Ao),i.getVertexPosition(h,Ro),i.getVertexPosition(u,Co);const c=Vd(i,e,t,n,Ao,Ro,Co,Nu);if(c){const l=new $;ri.getBarycoord(Nu,Ao,Ro,Co,l),s&&(c.uv=ri.getInterpolatedAttribute(s,a,h,u,l,new Ye)),r&&(c.uv1=ri.getInterpolatedAttribute(r,a,h,u,l,new Ye)),o&&(c.normal=ri.getInterpolatedAttribute(o,a,h,u,l,new $),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:h,c:u,normal:new $,materialIndex:0};ri.getNormal(Ao,Ro,Co,f.normal),c.face=f,c.barycoord=l}return c}class Ei extends Qt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const h=[],u=[],c=[],l=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(l,2));function p(_,v,m,S,b,y,N,L,q,z,T){const w=y/q,j=N/z,ie=y/2,re=N/2,he=L/2,oe=q+1,xe=z+1;let Be=0,de=0;const Ce=new $;for(let Ue=0;Ue<xe;Ue++){const Ze=Ue*j-re;for(let Le=0;Le<oe;Le++){const Ge=Le*w-ie;Ce[_]=Ge*S,Ce[v]=Ze*b,Ce[m]=he,u.push(Ce.x,Ce.y,Ce.z),Ce[_]=0,Ce[v]=0,Ce[m]=L>0?1:-1,c.push(Ce.x,Ce.y,Ce.z),l.push(Le/q),l.push(1-Ue/z),Be+=1}}for(let Ue=0;Ue<z;Ue++)for(let Ze=0;Ze<q;Ze++){const Le=f+Ze+oe*Ue,Ge=f+Ze+oe*(Ue+1),ct=f+(Ze+1)+oe*(Ue+1),Ie=f+(Ze+1)+oe*Ue;h.push(Le,Ge,Ie),h.push(Ge,ct,Ie),de+=6}a.addGroup(d,de,T),d+=de,f+=Be}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ei(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function _r(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ei(i){const e={};for(let t=0;t<i.length;t++){const n=_r(i[t]);for(const s in n)e[s]=n[s]}return e}function Gd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:on.workingColorSpace}const Li={clone:_r,merge:ei};var Hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class An extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hd,this.fragmentShader=Wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_r(e.uniforms),this.uniformsGroups=Gd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class eu extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new sn,this.projectionMatrix=new sn,this.projectionMatrixInverse=new sn,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fs=new $,Fu=new Ye,Ou=new Ye;class pi extends eu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Qr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qr*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,Fu,Ou),t.subVectors(Ou,Fu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(hr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const h=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*n/u,s*=o.width/h,n*=o.height/u}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Qs=-90,er=1;class yf extends ln{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new pi(Qs,er,e,t);s.layers=this.layers,this.add(s);const r=new pi(Qs,er,e,t);r.layers=this.layers,this.add(r);const o=new pi(Qs,er,e,t);o.layers=this.layers,this.add(o);const a=new pi(Qs,er,e,t);a.layers=this.layers,this.add(a);const h=new pi(Qs,er,e,t);h.layers=this.layers,this.add(h);const u=new pi(Qs,er,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,h]=t;for(const u of t)this.remove(u);if(e===zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,h,u,c]=this.children,l=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,c),e.setRenderTarget(l,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class tu extends Xn{constructor(e=[],t=Ns,n,s,r,o,a,h,u,c){super(e,t,n,s,r,o,a,h,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class bf extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new tu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wn,blending:Vn});r.uniforms.tEquirect.value=t;const o=new He(s,r),a=t.minFilter;return t.minFilter===ts&&(t.minFilter=mi),new yf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Ft extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xd={type:"move"};class oa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,h=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const _ of e.hand.values()){const v=t.getJointPose(_,n),m=this._getHandJoint(u,_);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}const c=u.joints["index-finger-tip"],l=u.joints["thumb-tip"],f=c.position.distanceTo(l.position),d=.02,p=.005;u.inputState.pinching&&f>d+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=d-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xd)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class vc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(e),this.density=t}clone(){return new vc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class nu{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(e),this.near=t,this.far=n}clone(){return new nu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ef extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Tf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$a,this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Qn=new $;class to{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyMatrix4(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyNormalMatrix(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.transformDirection(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ii(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ii(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ii(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ii(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array),s=gn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array),s=gn(s,this.array),r=gn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new qn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new to(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class wf extends Fi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let tr;const Lr=new $,nr=new $,ir=new $,sr=new Ye,zr=new Ye,Af=new sn,Lo=new $,Ur=new $,zo=new $,Bu=new Ye,Yc=new Ye,ku=new Ye;class qd extends ln{constructor(e=new wf){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new Qt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Tf(t,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new to(n,3,0,!1)),tr.setAttribute("uv",new to(n,2,3,!1))}this.geometry=tr,this.material=e,this.center=new Ye(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),nr.setFromMatrixScale(this.matrixWorld),Af.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ir.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&nr.multiplyScalar(-ir.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Uo(Lo.set(-.5,-.5,0),ir,o,nr,s,r),Uo(Ur.set(.5,-.5,0),ir,o,nr,s,r),Uo(zo.set(.5,.5,0),ir,o,nr,s,r),Bu.set(0,0),Yc.set(1,0),ku.set(1,1);let a=e.ray.intersectTriangle(Lo,Ur,zo,!1,Lr);if(a===null&&(Uo(Ur.set(-.5,.5,0),ir,o,nr,s,r),Yc.set(0,1),a=e.ray.intersectTriangle(Lo,zo,Ur,!1,Lr),a===null))return;const h=e.ray.origin.distanceTo(Lr);h<e.near||h>e.far||t.push({distance:h,point:Lr.clone(),uv:ri.getInterpolation(Lr,Lo,Ur,zo,Bu,Yc,ku,new Ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Uo(i,e,t,n,s,r){sr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(zr.x=r*sr.x-s*sr.y,zr.y=s*sr.x+r*sr.y):zr.copy(sr),i.copy(e),i.x+=zr.x,i.y+=zr.y,i.applyMatrix4(Af)}class wr extends Xn{constructor(e=null,t=1,n=1,s,r,o,a,h,u=$n,c=$n,l,f){super(null,o,a,h,u,c,s,r,l,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yl extends qn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const rr=new sn,Vu=new sn,No=[],Gu=new Ni,jd=new sn,Nr=new He,Fr=new Ss;class Rn extends He{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),Gu.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(Gu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),Fr.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),e.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rr),Vu.multiplyMatrices(n,rr),Nr.matrixWorld=Vu,Nr.raycast(e,No);for(let o=0,a=No.length;o<a;o++){const h=No[o];h.instanceId=r,h.object=this,t.push(h)}No.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new yl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new wr(new Float32Array(s*this.count),s,this.count,fc,Si));const r=this.morphTexture.source.data.data;let o=0;for(let u=0;u<n.length;u++)o+=n[u];const a=this.geometry.morphTargetsRelative?1:1-o,h=s*e;r[h]=a,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Zc=new $,Yd=new $,Zd=new Zt;class ms{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Zc.subVectors(n,t).cross(Yd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Zc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Zd.getNormalMatrix(e),s=this.coplanarPoint(Zc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ts=new Ss,Jd=new Ye(.5,.5),Fo=new $;class _c{constructor(e=new ms,t=new ms,n=new ms,s=new ms,r=new ms,o=new ms){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zi,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],h=r[2],u=r[3],c=r[4],l=r[5],f=r[6],d=r[7],p=r[8],_=r[9],v=r[10],m=r[11],S=r[12],b=r[13],y=r[14],N=r[15];if(s[0].setComponents(u-o,d-c,m-p,N-S).normalize(),s[1].setComponents(u+o,d+c,m+p,N+S).normalize(),s[2].setComponents(u+a,d+l,m+_,N+b).normalize(),s[3].setComponents(u-a,d-l,m-_,N-b).normalize(),n)s[4].setComponents(h,f,v,y).normalize(),s[5].setComponents(u-h,d-f,m-v,N-y).normalize();else if(s[4].setComponents(u-h,d-f,m-v,N-y).normalize(),t===zi)s[5].setComponents(u+h,d+f,m+v,N+y).normalize();else if(t===Kr)s[5].setComponents(h,f,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){Ts.center.set(0,0,0);const t=Jd.distanceTo(e.center);return Ts.radius=.7071067811865476+t,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Fo.x=s.normal.x>0?e.max.x:e.min.x,Fo.y=s.normal.y>0?e.max.y:e.min.y,Fo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ks extends Fi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Qa=new $,ec=new $,Hu=new sn,Or=new lo,Oo=new Ss,Jc=new $,Wu=new $;class Rf extends ln{constructor(e=new Qt,t=new ks){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Qa.fromBufferAttribute(t,s-1),ec.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Qa.distanceTo(ec);e.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(s),Oo.radius+=r,e.ray.intersectsSphere(Oo)===!1)return;Hu.copy(s).invert(),Or.copy(e.ray).applyMatrix4(Hu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,u=this.isLineSegments?2:1,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let _=d,v=p-1;_<v;_+=u){const m=c.getX(_),S=c.getX(_+1),b=Bo(this,e,Or,h,m,S,_);b&&t.push(b)}if(this.isLineLoop){const _=c.getX(p-1),v=c.getX(d),m=Bo(this,e,Or,h,_,v,p-1);m&&t.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,v=p-1;_<v;_+=u){const m=Bo(this,e,Or,h,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=Bo(this,e,Or,h,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Bo(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(Qa.fromBufferAttribute(a,s),ec.fromBufferAttribute(a,r),t.distanceSqToSegment(Qa,ec,Jc,Wu)>n)return;Jc.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(Jc);if(!(u<e.near||u>e.far))return{distance:u,point:Wu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Xu=new $,qu=new $;class Mr extends Rf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Xu.fromBufferAttribute(t,s),qu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xu.distanceTo(qu);e.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class iu extends Fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ju=new sn,bl=new lo,ko=new Ss,Vo=new $;class Cf extends ln{constructor(e=new Qt,t=new iu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(s),ko.radius+=r,e.ray.intersectsSphere(ko)===!1)return;ju.copy(s).invert(),bl.copy(e.ray).applyMatrix4(ju);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,u=n.index,l=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,_=d;p<_;p++){const v=u.getX(p);Vo.fromBufferAttribute(l,v),Yu(Vo,v,h,s,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,_=d;p<_;p++)Vo.fromBufferAttribute(l,p),Yu(Vo,p,h,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Yu(i,e,t,n,s,r,o){const a=bl.distanceSqToPoint(i);if(a<t){const h=new $;bl.closestPointToPoint(i,h),h.applyMatrix4(n);const u=s.ray.origin.distanceTo(h);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class kn extends Xn{constructor(e,t,n,s,r,o,a,h,u){super(e,t,n,s,r,o,a,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mc extends Xn{constructor(e,t,n=vs,s,r,o,a=$n,h=$n,u,c=xr,l=1){if(c!==xr&&c!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:l};super(f,s,r,o,a,h,c,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class su extends Xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ru extends Qt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],h=[],u=[],c=t/2,l=Math.PI/2*e,f=t,d=2*l+f,p=n*2+r,_=s+1,v=new $,m=new $;for(let S=0;S<=p;S++){let b=0,y=0,N=0,L=0;if(S<=n){const T=S/n,w=T*Math.PI/2;y=-c-e*Math.cos(w),N=e*Math.sin(w),L=-e*Math.cos(w),b=T*l}else if(S<=n+r){const T=(S-n)/r;y=-c+T*t,N=e,L=0,b=l+T*f}else{const T=(S-n-r)/n,w=T*Math.PI/2;y=c+e*Math.sin(w),N=e*Math.cos(w),L=e*Math.sin(w),b=l+f+T*l}const q=Math.max(0,Math.min(1,b/d));let z=0;S===0?z=.5/s:S===p&&(z=-.5/s);for(let T=0;T<=s;T++){const w=T/s,j=w*Math.PI*2,ie=Math.sin(j),re=Math.cos(j);m.x=-N*re,m.y=y,m.z=N*ie,a.push(m.x,m.y,m.z),v.set(-N*re,L,N*ie),v.normalize(),h.push(v.x,v.y,v.z),u.push(w+z,q)}if(S>0){const T=(S-1)*_;for(let w=0;w<s;w++){const j=T+w,ie=T+w+1,re=S*_+w,he=S*_+w+1;o.push(j,ie,re),o.push(ie,he,re)}}}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ru(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class dr extends Qt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],h=[],u=new $,c=new Ye;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let l=0,f=3;l<=t;l++,f+=3){const d=n+l/t*s;u.x=e*Math.cos(d),u.y=e*Math.sin(d),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[f]/e+1)/2,c.y=(o[f+1]/e+1)/2,h.push(c.x,c.y)}for(let l=1;l<=t;l++)r.push(l,l+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class mn extends Qt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};const u=this;s=Math.floor(s),r=Math.floor(r);const c=[],l=[],f=[],d=[];let p=0;const _=[],v=n/2;let m=0;S(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function S(){const y=new $,N=new $;let L=0;const q=(t-e)/n;for(let z=0;z<=r;z++){const T=[],w=z/r,j=w*(t-e)+e;for(let ie=0;ie<=s;ie++){const re=ie/s,he=re*h+a,oe=Math.sin(he),xe=Math.cos(he);N.x=j*oe,N.y=-w*n+v,N.z=j*xe,l.push(N.x,N.y,N.z),y.set(oe,q,xe).normalize(),f.push(y.x,y.y,y.z),d.push(re,1-w),T.push(p++)}_.push(T)}for(let z=0;z<s;z++)for(let T=0;T<r;T++){const w=_[T][z],j=_[T+1][z],ie=_[T+1][z+1],re=_[T][z+1];(e>0||T!==0)&&(c.push(w,j,re),L+=3),(t>0||T!==r-1)&&(c.push(j,ie,re),L+=3)}u.addGroup(m,L,0),m+=L}function b(y){const N=p,L=new Ye,q=new $;let z=0;const T=y===!0?e:t,w=y===!0?1:-1;for(let ie=1;ie<=s;ie++)l.push(0,v*w,0),f.push(0,w,0),d.push(.5,.5),p++;const j=p;for(let ie=0;ie<=s;ie++){const he=ie/s*h+a,oe=Math.cos(he),xe=Math.sin(he);q.x=T*xe,q.y=v*w,q.z=T*oe,l.push(q.x,q.y,q.z),f.push(0,w,0),L.x=oe*.5+.5,L.y=xe*.5*w+.5,d.push(L.x,L.y),p++}for(let ie=0;ie<s;ie++){const re=N+ie,he=j+ie;y===!0?c.push(he,he+1,re):c.push(he+1,he,re),z+=3}u.addGroup(m,z,y===!0?1:2),m+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class gs extends mn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new gs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class uo extends Qt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),u(n),c(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const b=new $,y=new $,N=new $;for(let L=0;L<t.length;L+=3)d(t[L+0],b),d(t[L+1],y),d(t[L+2],N),h(b,y,N,S)}function h(S,b,y,N){const L=N+1,q=[];for(let z=0;z<=L;z++){q[z]=[];const T=S.clone().lerp(y,z/L),w=b.clone().lerp(y,z/L),j=L-z;for(let ie=0;ie<=j;ie++)ie===0&&z===L?q[z][ie]=T:q[z][ie]=T.clone().lerp(w,ie/j)}for(let z=0;z<L;z++)for(let T=0;T<2*(L-z)-1;T++){const w=Math.floor(T/2);T%2===0?(f(q[z][w+1]),f(q[z+1][w]),f(q[z][w])):(f(q[z][w+1]),f(q[z+1][w+1]),f(q[z+1][w]))}}function u(S){const b=new $;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(S),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function c(){const S=new $;for(let b=0;b<r.length;b+=3){S.x=r[b+0],S.y=r[b+1],S.z=r[b+2];const y=v(S)/2/Math.PI+.5,N=m(S)/Math.PI+.5;o.push(y,1-N)}p(),l()}function l(){for(let S=0;S<o.length;S+=6){const b=o[S+0],y=o[S+2],N=o[S+4],L=Math.max(b,y,N),q=Math.min(b,y,N);L>.9&&q<.1&&(b<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),N<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,b){const y=S*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function p(){const S=new $,b=new $,y=new $,N=new $,L=new Ye,q=new Ye,z=new Ye;for(let T=0,w=0;T<r.length;T+=9,w+=6){S.set(r[T+0],r[T+1],r[T+2]),b.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),L.set(o[w+0],o[w+1]),q.set(o[w+2],o[w+3]),z.set(o[w+4],o[w+5]),N.copy(S).add(b).add(y).divideScalar(3);const j=v(N);_(L,w+0,S,j),_(q,w+2,b,j),_(z,w+4,y,j)}}function _(S,b,y,N){N<0&&S.x===1&&(o[b]=S.x-1),y.x===0&&y.z===0&&(o[b]=N/2/Math.PI+.5)}function v(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uo(e.vertices,e.indices,e.radius,e.details)}}const Go=new $,Ho=new $,$c=new $,Wo=new ri;class $d extends Qt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(hr*t),o=e.getIndex(),a=e.getAttribute("position"),h=o?o.count:a.count,u=[0,0,0],c=["a","b","c"],l=new Array(3),f={},d=[];for(let p=0;p<h;p+=3){o?(u[0]=o.getX(p),u[1]=o.getX(p+1),u[2]=o.getX(p+2)):(u[0]=p,u[1]=p+1,u[2]=p+2);const{a:_,b:v,c:m}=Wo;if(_.fromBufferAttribute(a,u[0]),v.fromBufferAttribute(a,u[1]),m.fromBufferAttribute(a,u[2]),Wo.getNormal($c),l[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,l[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,l[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(l[0]===l[1]||l[1]===l[2]||l[2]===l[0]))for(let S=0;S<3;S++){const b=(S+1)%3,y=l[S],N=l[b],L=Wo[c[S]],q=Wo[c[b]],z=`${y}_${N}`,T=`${N}_${y}`;T in f&&f[T]?($c.dot(f[T].normal)<=r&&(d.push(L.x,L.y,L.z),d.push(q.x,q.y,q.z)),f[T]=null):z in f||(f[z]={index0:u[S],index1:u[b],normal:$c.clone()})}}for(const p in f)if(f[p]){const{index0:_,index1:v}=f[p];Go.fromBufferAttribute(a,_),Ho.fromBufferAttribute(a,v),d.push(Go.x,Go.y,Go.z),d.push(Ho.x,Ho.y,Ho.z)}this.setAttribute("position",new Vt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Oi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,h=r-1,u;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),u=n[s]-o,u<0)a=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);const c=n[s],f=n[s+1]-c,d=(o-c)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),h=t||(o.isVector2?new Ye:new $);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new $,s=[],r=[],o=[],a=new $,h=new sn;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new $)}r[0]=new $,o[0]=new $;let u=Number.MAX_VALUE;const c=Math.abs(s[0].x),l=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=u&&(u=c,n.set(1,0,0)),l<=u&&(u=l,n.set(0,1,0)),f<=u&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos($t(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos($t(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(h.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Sc extends Oi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(e,t=new Ye){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let h=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),l=Math.sin(this.aRotation),f=h-this.aX,d=u-this.aY;h=f*c-d*l+this.aX,u=f*l+d*c+this.aY}return n.set(h,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Pf extends Sc{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ou(){let i=0,e=0,t=0,n=0;function s(r,o,a,h){i=r,e=a,t=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,u){s(o,a,u*(a-r),u*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,u,c,l){let f=(o-r)/u-(a-r)/(u+c)+(a-o)/c,d=(a-o)/c-(h-o)/(c+l)+(h-a)/l;f*=c,d*=c,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Xo=new $,Kc=new ou,Qc=new ou,el=new ou;class yc extends Oi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new $){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let u,c;this.closed||a>0?u=s[(a-1)%r]:(Xo.subVectors(s[0],s[1]).add(s[0]),u=Xo);const l=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(Xo.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Xo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(u.distanceToSquared(l),d),_=Math.pow(l.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(c),d);_<1e-4&&(_=1),p<1e-4&&(p=_),v<1e-4&&(v=_),Kc.initNonuniformCatmullRom(u.x,l.x,f.x,c.x,p,_,v),Qc.initNonuniformCatmullRom(u.y,l.y,f.y,c.y,p,_,v),el.initNonuniformCatmullRom(u.z,l.z,f.z,c.z,p,_,v)}else this.curveType==="catmullrom"&&(Kc.initCatmullRom(u.x,l.x,f.x,c.x,this.tension),Qc.initCatmullRom(u.y,l.y,f.y,c.y,this.tension),el.initCatmullRom(u.z,l.z,f.z,c.z,this.tension));return n.set(Kc.calc(h),Qc.calc(h),el.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new $().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Zu(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,h=i*a;return(2*t-2*n+r+o)*h+(-3*t+3*n-2*r-o)*a+r*i+t}function Kd(i,e){const t=1-i;return t*t*e}function Qd(i,e){return 2*(1-i)*i*e}function ep(i,e){return i*i*e}function Yr(i,e,t,n){return Kd(i,e)+Qd(i,t)+ep(i,n)}function tp(i,e){const t=1-i;return t*t*t*e}function np(i,e){const t=1-i;return 3*t*t*i*e}function ip(i,e){return 3*(1-i)*i*i*e}function sp(i,e){return i*i*i*e}function Zr(i,e,t,n,s){return tp(i,e)+np(i,t)+ip(i,n)+sp(i,s)}class au extends Oi{constructor(e=new Ye,t=new Ye,n=new Ye,s=new Ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ye){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(e,s.x,r.x,o.x,a.x),Zr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Df extends Oi{constructor(e=new $,t=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new $){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(e,s.x,r.x,o.x,a.x),Zr(e,s.y,r.y,o.y,a.y),Zr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class cu extends Oi{constructor(e=new Ye,t=new Ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ye){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class If extends Oi{constructor(e=new $,t=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new $){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lu extends Oi{constructor(e=new Ye,t=new Ye,n=new Ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ye){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(e,s.x,r.x,o.x),Yr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class uu extends Oi{constructor(e=new $,t=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(e,s.x,r.x,o.x),Yr(e,s.y,r.y,o.y),Yr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hu extends Oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ye){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,h=s[o===0?o:o-1],u=s[o],c=s[o>s.length-2?s.length-1:o+1],l=s[o>s.length-3?s.length-1:o+2];return n.set(Zu(a,h.x,u.x,c.x,l.x),Zu(a,h.y,u.y,c.y,l.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ye().fromArray(s))}return this}}var tc=Object.freeze({__proto__:null,ArcCurve:Pf,CatmullRomCurve3:yc,CubicBezierCurve:au,CubicBezierCurve3:Df,EllipseCurve:Sc,LineCurve:cu,LineCurve3:If,QuadraticBezierCurve:lu,QuadraticBezierCurve3:uu,SplineCurve:hu});class Lf extends Oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],h=a.getLength(),u=h===0?0:1-o/h;return a.getPointAt(u,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,h=o.getPoints(a);for(let u=0;u<h.length;u++){const c=h[u];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new tc[s.type]().fromJSON(s))}return this}}class no extends Lf{constructor(e){super(),this.type="Path",this.currentPoint=new Ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new cu(this.currentPoint.clone(),new Ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new lu(this.currentPoint.clone(),new Ye(e,t),new Ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new au(this.currentPoint.clone(),new Ye(e,t),new Ye(n,s),new Ye(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new hu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+a,t+h,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,h){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,n,s,r,o,a,h),this}absellipse(e,t,n,s,r,o,a,h){const u=new Sc(e,t,n,s,r,o,a,h);if(this.curves.length>0){const l=u.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class _i extends no{constructor(e){super(e),this.uuid=Hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new no().fromJSON(s))}return this}}function rp(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=zf(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,h,u;if(n&&(r=up(i,e,r,t)),i.length>80*t){a=1/0,h=1/0;let c=-1/0,l=-1/0;for(let f=t;f<s;f+=t){const d=i[f],p=i[f+1];d<a&&(a=d),p<h&&(h=p),d>c&&(c=d),p>l&&(l=p)}u=Math.max(c-a,l-h),u=u!==0?32767/u:0}return io(r,o,t,a,h,u,0),o}function zf(i,e,t,n,s){let r;if(s===Sp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ju(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ju(o/n|0,i[o],i[o+1],r);return r&&Sr(r,r.next)&&(ro(r),r=r.next),r}function Vs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Sr(t,t.next)||bn(t.prev,t,t.next)===0)){if(ro(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function io(i,e,t,n,s,r,o){if(!i)return;!o&&r&&mp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const h=i.prev,u=i.next;if(r?ap(i,n,s,r):op(i)){e.push(h.i,i.i,u.i),ro(i),i=u.next,a=u.next;continue}if(i=u,i===a){o?o===1?(i=cp(Vs(i),e),io(i,e,t,n,s,r,2)):o===2&&lp(i,e,t,n,s,r):io(Vs(i),e,t,n,s,r,1);break}}}function op(i){const e=i.prev,t=i,n=i.next;if(bn(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,h=t.y,u=n.y,c=Math.min(s,r,o),l=Math.min(a,h,u),f=Math.max(s,r,o),d=Math.max(a,h,u);let p=n.next;for(;p!==e;){if(p.x>=c&&p.x<=f&&p.y>=l&&p.y<=d&&Vr(s,a,r,h,o,u,p.x,p.y)&&bn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ap(i,e,t,n){const s=i.prev,r=i,o=i.next;if(bn(s,r,o)>=0)return!1;const a=s.x,h=r.x,u=o.x,c=s.y,l=r.y,f=o.y,d=Math.min(a,h,u),p=Math.min(c,l,f),_=Math.max(a,h,u),v=Math.max(c,l,f),m=El(d,p,e,t,n),S=El(_,v,e,t,n);let b=i.prevZ,y=i.nextZ;for(;b&&b.z>=m&&y&&y.z<=S;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=v&&b!==s&&b!==o&&Vr(a,c,h,l,u,f,b.x,b.y)&&bn(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=_&&y.y>=p&&y.y<=v&&y!==s&&y!==o&&Vr(a,c,h,l,u,f,y.x,y.y)&&bn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=m;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=v&&b!==s&&b!==o&&Vr(a,c,h,l,u,f,b.x,b.y)&&bn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=v&&y!==s&&y!==o&&Vr(a,c,h,l,u,f,y.x,y.y)&&bn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function cp(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Sr(n,s)&&Nf(n,t,t.next,s)&&so(n,s)&&so(s,n)&&(e.push(n.i,t.i,s.i),ro(t),ro(t.next),t=i=s),t=t.next}while(t!==i);return Vs(t)}function lp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vp(o,a)){let h=Ff(o,a);o=Vs(o,o.next),h=Vs(h,h.next),io(o,e,t,n,s,r,0),io(h,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function up(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,h=r<o-1?e[r+1]*n:i.length,u=zf(i,a,h,n,!1);u===u.next&&(u.steiner=!0),s.push(xp(u))}s.sort(hp);for(let r=0;r<s.length;r++)t=fp(s[r],t);return t}function hp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function fp(i,e){const t=dp(i,e);if(!t)return e;const n=Ff(t,i);return Vs(n,n.next),Vs(t,t.next)}function dp(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(Sr(i,t))return t;do{if(Sr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const l=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(l<=n&&l>r&&(r=l,o=t.x<t.next.x?t:t.next,l===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,h=o.x,u=o.y;let c=1/0;t=o;do{if(n>=t.x&&t.x>=h&&n!==t.x&&Uf(s<u?n:r,s,h,u,s<u?r:n,s,t.x,t.y)){const l=Math.abs(s-t.y)/(n-t.x);so(t,i)&&(l<c||l===c&&(t.x>o.x||t.x===o.x&&pp(o,t)))&&(o=t,c=l)}t=t.next}while(t!==a);return o}function pp(i,e){return bn(i.prev,i,e.prev)<0&&bn(e.next,i,i.next)<0}function mp(i,e,t,n){let s=i;do s.z===0&&(s.z=El(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gp(s)}function gp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let h=t;for(;a>0||h>0&&o;)a!==0&&(h===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function El(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function xp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Uf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Vr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Uf(i,e,t,n,s,r,o,a)}function vp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!_p(i,e)&&(so(i,e)&&so(e,i)&&Mp(i,e)&&(bn(i.prev,i,e.prev)||bn(i,e.prev,e))||Sr(i,e)&&bn(i.prev,i,i.next)>0&&bn(e.prev,e,e.next)>0)}function bn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Sr(i,e){return i.x===e.x&&i.y===e.y}function Nf(i,e,t,n){const s=jo(bn(i,e,t)),r=jo(bn(i,e,n)),o=jo(bn(t,n,i)),a=jo(bn(t,n,e));return!!(s!==r&&o!==a||s===0&&qo(i,t,e)||r===0&&qo(i,n,e)||o===0&&qo(t,i,n)||a===0&&qo(t,e,n))}function qo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function jo(i){return i>0?1:i<0?-1:0}function _p(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Nf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function so(i,e){return bn(i.prev,i,i.next)<0?bn(i,e,i.next)>=0&&bn(i,i.prev,e)>=0:bn(i,e,i.prev)<0||bn(i,i.next,e)<0}function Mp(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ff(i,e){const t=Tl(i.i,i.x,i.y),n=Tl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ju(i,e,t,n){const s=Tl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Tl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class yp{static triangulate(e,t,n=2){return rp(e,t,n)}}class Gi{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Gi.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];$u(e),Ku(n,e);let o=e.length;t.forEach($u);for(let h=0;h<t.length;h++)s.push(o),o+=t[h].length,Ku(n,t[h]);const a=yp.triangulate(n,s);for(let h=0;h<a.length;h+=3)r.push(a.slice(h,h+3));return r}}function $u(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ku(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Vi extends Qt{constructor(e=new _i([new Ye(.5,.5),new Ye(-.5,.5),new Ye(-.5,-.5),new Ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,h=e.length;a<h;a++){const u=e[a];o(u)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function o(a){const h=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,l=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:bp;let b,y=!1,N,L,q,z;m&&(b=m.getSpacedPoints(c),y=!0,f=!1,N=m.computeFrenetFrames(c,!1),L=new $,q=new $,z=new $),f||(v=0,d=0,p=0,_=0);const T=a.extractPoints(u);let w=T.shape;const j=T.holes;if(!Gi.isClockWise(w)){w=w.reverse();for(let Ne=0,Ee=j.length;Ne<Ee;Ne++){const we=j[Ne];Gi.isClockWise(we)&&(j[Ne]=we.reverse())}}function re(Ne){const we=10000000000000001e-36;let De=Ne[0];for(let Fe=1;Fe<=Ne.length;Fe++){const Ve=Fe%Ne.length,Je=Ne[Ve],Rt=Je.x-De.x,Pt=Je.y-De.y,k=Rt*Rt+Pt*Pt,A=Math.max(Math.abs(Je.x),Math.abs(Je.y),Math.abs(De.x),Math.abs(De.y)),fe=we*A*A;if(k<=fe){Ne.splice(Ve,1),Fe--;continue}De=Je}}re(w),j.forEach(re);const he=j.length,oe=w;for(let Ne=0;Ne<he;Ne++){const Ee=j[Ne];w=w.concat(Ee)}function xe(Ne,Ee,we){return Ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ne.clone().addScaledVector(Ee,we)}const Be=w.length;function de(Ne,Ee,we){let De,Fe,Ve;const Je=Ne.x-Ee.x,Rt=Ne.y-Ee.y,Pt=we.x-Ne.x,k=we.y-Ne.y,A=Je*Je+Rt*Rt,fe=Je*k-Rt*Pt;if(Math.abs(fe)>Number.EPSILON){const V=Math.sqrt(A),me=Math.sqrt(Pt*Pt+k*k),se=Ee.x-Rt/V,ke=Ee.y+Je/V,ye=we.x-k/me,E=we.y+Pt/me,F=((ye-se)*k-(E-ke)*Pt)/(Je*k-Rt*Pt);De=se+Je*F-Ne.x,Fe=ke+Rt*F-Ne.y;const R=De*De+Fe*Fe;if(R<=2)return new Ye(De,Fe);Ve=Math.sqrt(R/2)}else{let V=!1;Je>Number.EPSILON?Pt>Number.EPSILON&&(V=!0):Je<-Number.EPSILON?Pt<-Number.EPSILON&&(V=!0):Math.sign(Rt)===Math.sign(k)&&(V=!0),V?(De=-Rt,Fe=Je,Ve=Math.sqrt(A)):(De=Je,Fe=Rt,Ve=Math.sqrt(A/2))}return new Ye(De/Ve,Fe/Ve)}const Ce=[];for(let Ne=0,Ee=oe.length,we=Ee-1,De=Ne+1;Ne<Ee;Ne++,we++,De++)we===Ee&&(we=0),De===Ee&&(De=0),Ce[Ne]=de(oe[Ne],oe[we],oe[De]);const Ue=[];let Ze,Le=Ce.concat();for(let Ne=0,Ee=he;Ne<Ee;Ne++){const we=j[Ne];Ze=[];for(let De=0,Fe=we.length,Ve=Fe-1,Je=De+1;De<Fe;De++,Ve++,Je++)Ve===Fe&&(Ve=0),Je===Fe&&(Je=0),Ze[De]=de(we[De],we[Ve],we[Je]);Ue.push(Ze),Le=Le.concat(Ze)}let Ge;if(v===0)Ge=Gi.triangulateShape(oe,j);else{const Ne=[],Ee=[];for(let we=0;we<v;we++){const De=we/v,Fe=d*Math.cos(De*Math.PI/2),Ve=p*Math.sin(De*Math.PI/2)+_;for(let Je=0,Rt=oe.length;Je<Rt;Je++){const Pt=xe(oe[Je],Ce[Je],Ve);_e(Pt.x,Pt.y,-Fe),De===0&&Ne.push(Pt)}for(let Je=0,Rt=he;Je<Rt;Je++){const Pt=j[Je];Ze=Ue[Je];const k=[];for(let A=0,fe=Pt.length;A<fe;A++){const V=xe(Pt[A],Ze[A],Ve);_e(V.x,V.y,-Fe),De===0&&k.push(V)}De===0&&Ee.push(k)}}Ge=Gi.triangulateShape(Ne,Ee)}const ct=Ge.length,Ie=p+_;for(let Ne=0;Ne<Be;Ne++){const Ee=f?xe(w[Ne],Le[Ne],Ie):w[Ne];y?(q.copy(N.normals[0]).multiplyScalar(Ee.x),L.copy(N.binormals[0]).multiplyScalar(Ee.y),z.copy(b[0]).add(q).add(L),_e(z.x,z.y,z.z)):_e(Ee.x,Ee.y,0)}for(let Ne=1;Ne<=c;Ne++)for(let Ee=0;Ee<Be;Ee++){const we=f?xe(w[Ee],Le[Ee],Ie):w[Ee];y?(q.copy(N.normals[Ne]).multiplyScalar(we.x),L.copy(N.binormals[Ne]).multiplyScalar(we.y),z.copy(b[Ne]).add(q).add(L),_e(z.x,z.y,z.z)):_e(we.x,we.y,l/c*Ne)}for(let Ne=v-1;Ne>=0;Ne--){const Ee=Ne/v,we=d*Math.cos(Ee*Math.PI/2),De=p*Math.sin(Ee*Math.PI/2)+_;for(let Fe=0,Ve=oe.length;Fe<Ve;Fe++){const Je=xe(oe[Fe],Ce[Fe],De);_e(Je.x,Je.y,l+we)}for(let Fe=0,Ve=j.length;Fe<Ve;Fe++){const Je=j[Fe];Ze=Ue[Fe];for(let Rt=0,Pt=Je.length;Rt<Pt;Rt++){const k=xe(Je[Rt],Ze[Rt],De);y?_e(k.x,k.y+b[c-1].y,b[c-1].x+we):_e(k.x,k.y,l+we)}}}ae(),le();function ae(){const Ne=s.length/3;if(f){let Ee=0,we=Be*Ee;for(let De=0;De<ct;De++){const Fe=Ge[De];Pe(Fe[2]+we,Fe[1]+we,Fe[0]+we)}Ee=c+v*2,we=Be*Ee;for(let De=0;De<ct;De++){const Fe=Ge[De];Pe(Fe[0]+we,Fe[1]+we,Fe[2]+we)}}else{for(let Ee=0;Ee<ct;Ee++){const we=Ge[Ee];Pe(we[2],we[1],we[0])}for(let Ee=0;Ee<ct;Ee++){const we=Ge[Ee];Pe(we[0]+Be*c,we[1]+Be*c,we[2]+Be*c)}}n.addGroup(Ne,s.length/3-Ne,0)}function le(){const Ne=s.length/3;let Ee=0;ze(oe,Ee),Ee+=oe.length;for(let we=0,De=j.length;we<De;we++){const Fe=j[we];ze(Fe,Ee),Ee+=Fe.length}n.addGroup(Ne,s.length/3-Ne,1)}function ze(Ne,Ee){let we=Ne.length;for(;--we>=0;){const De=we;let Fe=we-1;Fe<0&&(Fe=Ne.length-1);for(let Ve=0,Je=c+v*2;Ve<Je;Ve++){const Rt=Be*Ve,Pt=Be*(Ve+1),k=Ee+De+Rt,A=Ee+Fe+Rt,fe=Ee+Fe+Pt,V=Ee+De+Pt;dt(k,A,fe,V)}}}function _e(Ne,Ee,we){h.push(Ne),h.push(Ee),h.push(we)}function Pe(Ne,Ee,we){Nt(Ne),Nt(Ee),Nt(we);const De=s.length/3,Fe=S.generateTopUV(n,s,De-3,De-2,De-1);Z(Fe[0]),Z(Fe[1]),Z(Fe[2])}function dt(Ne,Ee,we,De){Nt(Ne),Nt(Ee),Nt(De),Nt(Ee),Nt(we),Nt(De);const Fe=s.length/3,Ve=S.generateSideWallUV(n,s,Fe-6,Fe-3,Fe-2,Fe-1);Z(Ve[0]),Z(Ve[1]),Z(Ve[3]),Z(Ve[1]),Z(Ve[2]),Z(Ve[3])}function Nt(Ne){s.push(h[Ne*3+0]),s.push(h[Ne*3+1]),s.push(h[Ne*3+2])}function Z(Ne){r.push(Ne.x),r.push(Ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ep(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new tc[s.type]().fromJSON(s)),new Vi(n,e.options)}}const bp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],h=e[n*3+1],u=e[s*3],c=e[s*3+1];return[new Ye(r,o),new Ye(a,h),new Ye(u,c)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],h=e[t*3+2],u=e[n*3],c=e[n*3+1],l=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],v=e[r*3+1],m=e[r*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new Ye(o,1-h),new Ye(u,1-l),new Ye(f,1-p),new Ye(_,1-m)]:[new Ye(a,1-h),new Ye(c,1-l),new Ye(d,1-p),new Ye(v,1-m)]}};function Ep(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class pr extends uo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new pr(e.radius,e.detail)}}class fu extends uo{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new fu(e.radius,e.detail)}}class Cn extends Qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),h=Math.floor(s),u=a+1,c=h+1,l=e/a,f=t/h,d=[],p=[],_=[],v=[];for(let m=0;m<c;m++){const S=m*f-o;for(let b=0;b<u;b++){const y=b*l-r;p.push(y,-S,0),_.push(0,0,1),v.push(b/a),v.push(1-m/h)}}for(let m=0;m<h;m++)for(let S=0;S<a;S++){const b=S+u*m,y=S+u*(m+1),N=S+1+u*(m+1),L=S+1+u*m;d.push(b,y,L),d.push(y,N,L)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cn(e.width,e.height,e.widthSegments,e.heightSegments)}}class yr extends Qt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],h=[],u=[],c=[];let l=e;const f=(t-e)/s,d=new $,p=new Ye;for(let _=0;_<=s;_++){for(let v=0;v<=n;v++){const m=r+v/n*o;d.x=l*Math.cos(m),d.y=l*Math.sin(m),h.push(d.x,d.y,d.z),u.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,c.push(p.x,p.y)}l+=f}for(let _=0;_<s;_++){const v=_*(n+1);for(let m=0;m<n;m++){const S=m+v,b=S,y=S+n+1,N=S+n+2,L=S+1;a.push(b,y,L),a.push(y,N,L)}}this.setIndex(a),this.setAttribute("position",new Vt(h,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ho extends Qt{constructor(e=new _i([new Ye(0,.5),new Ye(-.5,-.5),new Ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,h=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(a,h,c),a+=h,h=0;this.setIndex(n),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(o,2));function u(c){const l=s.length/3,f=c.extractPoints(t);let d=f.shape;const p=f.holes;Gi.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,m=p.length;v<m;v++){const S=p[v];Gi.isClockWise(S)===!0&&(p[v]=S.reverse())}const _=Gi.triangulateShape(d,p);for(let v=0,m=p.length;v<m;v++){const S=p[v];d=d.concat(S)}for(let v=0,m=d.length;v<m;v++){const S=d[v];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let v=0,m=_.length;v<m;v++){const S=_[v],b=S[0]+l,y=S[1]+l,N=S[2]+l;n.push(b,y,N),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Tp(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new ho(n,e.curveSegments)}}function Tp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class di extends Qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const h=Math.min(o+a,Math.PI);let u=0;const c=[],l=new $,f=new $,d=[],p=[],_=[],v=[];for(let m=0;m<=n;m++){const S=[],b=m/n;let y=0;m===0&&o===0?y=.5/t:m===n&&h===Math.PI&&(y=-.5/t);for(let N=0;N<=t;N++){const L=N/t;l.x=-e*Math.cos(s+L*r)*Math.sin(o+b*a),l.y=e*Math.cos(o+b*a),l.z=e*Math.sin(s+L*r)*Math.sin(o+b*a),p.push(l.x,l.y,l.z),f.copy(l).normalize(),_.push(f.x,f.y,f.z),v.push(L+y,1-b),S.push(u++)}c.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){const b=c[m][S+1],y=c[m][S],N=c[m+1][S],L=c[m+1][S+1];(m!==0||o>0)&&d.push(b,y,L),(m!==n-1||h<Math.PI)&&d.push(y,N,L)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new di(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class oo extends Qt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],h=[],u=[],c=new $,l=new $,f=new $;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const _=p/s*r,v=d/n*Math.PI*2;l.x=(e+t*Math.cos(v))*Math.cos(_),l.y=(e+t*Math.cos(v))*Math.sin(_),l.z=t*Math.sin(v),a.push(l.x,l.y,l.z),c.x=e*Math.cos(_),c.y=e*Math.sin(_),f.subVectors(l,c).normalize(),h.push(f.x,f.y,f.z),u.push(p/s),u.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const _=(s+1)*d+p-1,v=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,S=(s+1)*d+p;o.push(_,v,S),o.push(v,m,S)}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class fo extends Qt{constructor(e=new uu(new $(-1,-1,0),new $(-1,1,0),new $(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new $,h=new $,u=new Ye;let c=new $;const l=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function _(){for(let b=0;b<t;b++)v(b);v(r===!1?t:0),S(),m()}function v(b){c=e.getPointAt(b/t,c);const y=o.normals[b],N=o.binormals[b];for(let L=0;L<=s;L++){const q=L/s*Math.PI*2,z=Math.sin(q),T=-Math.cos(q);h.x=T*y.x+z*N.x,h.y=T*y.y+z*N.y,h.z=T*y.z+z*N.z,h.normalize(),f.push(h.x,h.y,h.z),a.x=c.x+n*h.x,a.y=c.y+n*h.y,a.z=c.z+n*h.z,l.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=t;b++)for(let y=1;y<=s;y++){const N=(s+1)*(b-1)+(y-1),L=(s+1)*b+(y-1),q=(s+1)*b+y,z=(s+1)*(b-1)+y;p.push(N,L,z),p.push(L,q,z)}}function S(){for(let b=0;b<=t;b++)for(let y=0;y<=s;y++)u.x=b/t,u.y=y/s,d.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new fo(new tc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Of extends An{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class pn extends Fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Zn extends pn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Bf extends Fi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class kf extends Fi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vf extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Gf extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class bc extends ln{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class wp extends bc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const tl=new sn,Qu=new $,eh=new $;class Hf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new sn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _c,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new xn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Qu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qu),eh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(eh),t.updateMatrixWorld(),tl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const th=new sn,Br=new $,nl=new $;class Ap extends Hf{constructor(){super(new pi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ye(4,2),this._viewportCount=6,this._viewports=[new xn(2,1,1,1),new xn(0,1,1,1),new xn(3,1,1,1),new xn(1,1,1,1),new xn(3,0,1,1),new xn(1,0,1,1)],this._cubeDirections=[new $(1,0,0),new $(-1,0,0),new $(0,0,1),new $(0,0,-1),new $(0,1,0),new $(0,-1,0)],this._cubeUps=[new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,0,1),new $(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Br.setFromMatrixPosition(e.matrixWorld),n.position.copy(Br),nl.copy(n.position),nl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(nl),n.updateMatrixWorld(),s.makeTranslation(-Br.x,-Br.y,-Br.z),th.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(th,n.coordinateSystem,n.reversedDepth)}}class br extends bc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ap}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Ec extends eu{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,h=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=c*this.view.offsetY,h=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Rp extends Hf{constructor(){super(new Ec(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cp extends bc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Rp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Wf extends pi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Xf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const nh=new sn;class Pp{constructor(e,t,n=0,s=1/0){this.ray=new lo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new xc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nh),this}intersectObject(e,t=!0,n=[]){return wl(e,this,n,t),n.sort(ih),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)wl(e[s],this,n,t);return n.sort(ih),n}}function ih(i,e){return i.distance-e.distance}function wl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)wl(r[o],e,t,!0)}}class Dp{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=$t(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos($t(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ip extends Mr{constructor(e=10,t=10,n=4473924,s=8947848){n=new zt(n),s=new zt(s);const r=t/2,o=e/t,a=e/2,h=[],u=[];for(let f=0,d=0,p=-a;f<=t;f++,p+=o){h.push(-a,0,p,a,0,p),h.push(p,0,-a,p,0,a);const _=f===r?n:s;_.toArray(u,d),d+=3,_.toArray(u,d),d+=3,_.toArray(u,d),d+=3,_.toArray(u,d),d+=3}const c=new Qt;c.setAttribute("position",new Vt(h,3)),c.setAttribute("color",new Vt(u,3));const l=new ks({vertexColors:!0,toneMapped:!1});super(c,l),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const Yo=new Ni;class Lp extends Mr{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Qt;r.setIndex(new qn(n,1)),r.setAttribute("position",new qn(s,3)),super(r,new ks({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Yo.setFromObject(this.object),Yo.isEmpty())return;const e=Yo.min,t=Yo.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class zp extends Ms{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function sh(i,e,t,n){const s=Up(n);switch(t){case ql:return i*e;case fc:return i*e/s.components*s.byteLength;case dc:return i*e/s.components*s.byteLength;case Yl:return i*e*2/s.components*s.byteLength;case pc:return i*e*2/s.components*s.byteLength;case jl:return i*e*3/s.components*s.byteLength;case oi:return i*e*4/s.components*s.byteLength;case mc:return i*e*4/s.components*s.byteLength;case Hr:case Wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ea:case wa:return Math.max(i,16)*Math.max(e,8)/4;case ba:case Ta:return Math.max(i,8)*Math.max(e,8)/2;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ia:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case La:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Na:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ka:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ga:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ha:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wa:case Xa:case qa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ja:case Ya:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Za:case Ja:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Up(i){switch(i){case yi:case Gl:return{byteLength:1,components:1};case gr:case Hl:case gi:return{byteLength:2,components:1};case uc:case hc:return{byteLength:2,components:4};case vs:case lc:case Si:return{byteLength:4,components:1};case Wl:case Xl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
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
}`,Jt={alphahash_fragment:Fp,alphahash_pars_fragment:Op,alphamap_fragment:Bp,alphamap_pars_fragment:kp,alphatest_fragment:Vp,alphatest_pars_fragment:Gp,aomap_fragment:Hp,aomap_pars_fragment:Wp,batching_pars_vertex:Xp,batching_vertex:qp,begin_vertex:jp,beginnormal_vertex:Yp,bsdfs:Zp,iridescence_fragment:Jp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:e0,clipping_planes_vertex:t0,color_fragment:n0,color_pars_fragment:i0,color_pars_vertex:s0,color_vertex:r0,common:o0,cube_uv_reflection_fragment:a0,defaultnormal_vertex:c0,displacementmap_pars_vertex:l0,displacementmap_vertex:u0,emissivemap_fragment:h0,emissivemap_pars_fragment:f0,colorspace_fragment:d0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:x0,envmap_pars_vertex:v0,envmap_physical_pars_fragment:C0,envmap_vertex:_0,fog_vertex:M0,fog_pars_vertex:S0,fog_fragment:y0,fog_pars_fragment:b0,gradientmap_pars_fragment:E0,lightmap_pars_fragment:T0,lights_lambert_fragment:w0,lights_lambert_pars_fragment:A0,lights_pars_begin:R0,lights_toon_fragment:P0,lights_toon_pars_fragment:D0,lights_phong_fragment:I0,lights_phong_pars_fragment:L0,lights_physical_fragment:z0,lights_physical_pars_fragment:U0,lights_fragment_begin:N0,lights_fragment_maps:F0,lights_fragment_end:O0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:k0,logdepthbuf_pars_vertex:V0,logdepthbuf_vertex:G0,map_fragment:H0,map_pars_fragment:W0,map_particle_fragment:X0,map_particle_pars_fragment:q0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:Y0,morphinstance_vertex:Z0,morphcolor_vertex:J0,morphnormal_vertex:$0,morphtarget_pars_vertex:K0,morphtarget_vertex:Q0,normal_fragment_begin:em,normal_fragment_maps:tm,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:sm,normalmap_pars_fragment:rm,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:am,clearcoat_pars_fragment:cm,iridescence_pars_fragment:lm,opaque_fragment:um,packing:hm,premultiplied_alpha_fragment:fm,project_vertex:dm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:xm,shadowmap_pars_fragment:vm,shadowmap_pars_vertex:_m,shadowmap_vertex:Mm,shadowmask_pars_fragment:Sm,skinbase_vertex:ym,skinning_pars_vertex:bm,skinning_vertex:Em,skinnormal_vertex:Tm,specularmap_fragment:wm,specularmap_pars_fragment:Am,tonemapping_fragment:Rm,tonemapping_pars_fragment:Cm,transmission_fragment:Pm,transmission_pars_fragment:Dm,uv_pars_fragment:Im,uv_pars_vertex:Lm,uv_vertex:zm,worldpos_vertex:Um,background_vert:Nm,background_frag:Fm,backgroundCube_vert:Om,backgroundCube_frag:Bm,cube_vert:km,cube_frag:Vm,depth_vert:Gm,depth_frag:Hm,distanceRGBA_vert:Wm,distanceRGBA_frag:Xm,equirect_vert:qm,equirect_frag:jm,linedashed_vert:Ym,linedashed_frag:Zm,meshbasic_vert:Jm,meshbasic_frag:$m,meshlambert_vert:Km,meshlambert_frag:Qm,meshmatcap_vert:e1,meshmatcap_frag:t1,meshnormal_vert:n1,meshnormal_frag:i1,meshphong_vert:s1,meshphong_frag:r1,meshphysical_vert:o1,meshphysical_frag:a1,meshtoon_vert:c1,meshtoon_frag:l1,points_vert:u1,points_frag:h1,shadow_vert:f1,shadow_frag:d1,sprite_vert:p1,sprite_frag:m1},wt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Di={basic:{uniforms:ei([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:ei([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:ei([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:ei([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:ei([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:ei([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:ei([wt.points,wt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:ei([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:ei([wt.common,wt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:ei([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:ei([wt.sprite,wt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:ei([wt.common,wt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:ei([wt.lights,wt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Di.physical={uniforms:ei([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const Zo={r:0,b:0,g:0},ws=new bi,g1=new sn;function x1(i,e,t,n,s,r,o){const a=new zt(0);let h=r===!0?0:1,u,c,l=null,f=0,d=null;function p(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function _(b){let y=!1;const N=p(b);N===null?m(a,h):N&&N.isColor&&(m(N,1),y=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,y){const N=p(y);N&&(N.isCubeTexture||N.mapping===ao)?(c===void 0&&(c=new He(new Ei(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:_r(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,q,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),ws.copy(y.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),c.material.uniforms.envMap.value=N,c.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(g1.makeRotationFromEuler(ws)),c.material.toneMapped=on.getTransfer(N.colorSpace)!==dn,(l!==N||f!==N.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,l=N,f=N.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):N&&N.isTexture&&(u===void 0&&(u=new He(new Cn(2,2),new An({name:"BackgroundMaterial",uniforms:_r(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=N,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=on.getTransfer(N.colorSpace)!==dn,N.matrixAutoUpdate===!0&&N.updateMatrix(),u.material.uniforms.uvTransform.value.copy(N.matrix),(l!==N||f!==N.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,l=N,f=N.version,d=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null))}function m(b,y){b.getRGB(Zo,Sf(i)),n.buffers.color.setClear(Zo.r,Zo.g,Zo.b,y,o)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),h=y,m(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(b){h=b,m(a,h)},render:_,addToRenderList:v,dispose:S}}function v1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(w,j,ie,re,he){let oe=!1;const xe=l(re,ie,j);r!==xe&&(r=xe,u(r.object)),oe=d(w,re,ie,he),oe&&p(w,re,ie,he),he!==null&&e.update(he,i.ELEMENT_ARRAY_BUFFER),(oe||o)&&(o=!1,y(w,j,ie,re),he!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(he).buffer))}function h(){return i.createVertexArray()}function u(w){return i.bindVertexArray(w)}function c(w){return i.deleteVertexArray(w)}function l(w,j,ie){const re=ie.wireframe===!0;let he=n[w.id];he===void 0&&(he={},n[w.id]=he);let oe=he[j.id];oe===void 0&&(oe={},he[j.id]=oe);let xe=oe[re];return xe===void 0&&(xe=f(h()),oe[re]=xe),xe}function f(w){const j=[],ie=[],re=[];for(let he=0;he<t;he++)j[he]=0,ie[he]=0,re[he]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:ie,attributeDivisors:re,object:w,attributes:{},index:null}}function d(w,j,ie,re){const he=r.attributes,oe=j.attributes;let xe=0;const Be=ie.getAttributes();for(const de in Be)if(Be[de].location>=0){const Ue=he[de];let Ze=oe[de];if(Ze===void 0&&(de==="instanceMatrix"&&w.instanceMatrix&&(Ze=w.instanceMatrix),de==="instanceColor"&&w.instanceColor&&(Ze=w.instanceColor)),Ue===void 0||Ue.attribute!==Ze||Ze&&Ue.data!==Ze.data)return!0;xe++}return r.attributesNum!==xe||r.index!==re}function p(w,j,ie,re){const he={},oe=j.attributes;let xe=0;const Be=ie.getAttributes();for(const de in Be)if(Be[de].location>=0){let Ue=oe[de];Ue===void 0&&(de==="instanceMatrix"&&w.instanceMatrix&&(Ue=w.instanceMatrix),de==="instanceColor"&&w.instanceColor&&(Ue=w.instanceColor));const Ze={};Ze.attribute=Ue,Ue&&Ue.data&&(Ze.data=Ue.data),he[de]=Ze,xe++}r.attributes=he,r.attributesNum=xe,r.index=re}function _(){const w=r.newAttributes;for(let j=0,ie=w.length;j<ie;j++)w[j]=0}function v(w){m(w,0)}function m(w,j){const ie=r.newAttributes,re=r.enabledAttributes,he=r.attributeDivisors;ie[w]=1,re[w]===0&&(i.enableVertexAttribArray(w),re[w]=1),he[w]!==j&&(i.vertexAttribDivisor(w,j),he[w]=j)}function S(){const w=r.newAttributes,j=r.enabledAttributes;for(let ie=0,re=j.length;ie<re;ie++)j[ie]!==w[ie]&&(i.disableVertexAttribArray(ie),j[ie]=0)}function b(w,j,ie,re,he,oe,xe){xe===!0?i.vertexAttribIPointer(w,j,ie,he,oe):i.vertexAttribPointer(w,j,ie,re,he,oe)}function y(w,j,ie,re){_();const he=re.attributes,oe=ie.getAttributes(),xe=j.defaultAttributeValues;for(const Be in oe){const de=oe[Be];if(de.location>=0){let Ce=he[Be];if(Ce===void 0&&(Be==="instanceMatrix"&&w.instanceMatrix&&(Ce=w.instanceMatrix),Be==="instanceColor"&&w.instanceColor&&(Ce=w.instanceColor)),Ce!==void 0){const Ue=Ce.normalized,Ze=Ce.itemSize,Le=e.get(Ce);if(Le===void 0)continue;const Ge=Le.buffer,ct=Le.type,Ie=Le.bytesPerElement,ae=ct===i.INT||ct===i.UNSIGNED_INT||Ce.gpuType===lc;if(Ce.isInterleavedBufferAttribute){const le=Ce.data,ze=le.stride,_e=Ce.offset;if(le.isInstancedInterleavedBuffer){for(let Pe=0;Pe<de.locationSize;Pe++)m(de.location+Pe,le.meshPerAttribute);w.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Pe=0;Pe<de.locationSize;Pe++)v(de.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let Pe=0;Pe<de.locationSize;Pe++)b(de.location+Pe,Ze/de.locationSize,ct,Ue,ze*Ie,(_e+Ze/de.locationSize*Pe)*Ie,ae)}else{if(Ce.isInstancedBufferAttribute){for(let le=0;le<de.locationSize;le++)m(de.location+le,Ce.meshPerAttribute);w.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let le=0;le<de.locationSize;le++)v(de.location+le);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let le=0;le<de.locationSize;le++)b(de.location+le,Ze/de.locationSize,ct,Ue,Ze*Ie,Ze/de.locationSize*le*Ie,ae)}}else if(xe!==void 0){const Ue=xe[Be];if(Ue!==void 0)switch(Ue.length){case 2:i.vertexAttrib2fv(de.location,Ue);break;case 3:i.vertexAttrib3fv(de.location,Ue);break;case 4:i.vertexAttrib4fv(de.location,Ue);break;default:i.vertexAttrib1fv(de.location,Ue)}}}}S()}function N(){z();for(const w in n){const j=n[w];for(const ie in j){const re=j[ie];for(const he in re)c(re[he].object),delete re[he];delete j[ie]}delete n[w]}}function L(w){if(n[w.id]===void 0)return;const j=n[w.id];for(const ie in j){const re=j[ie];for(const he in re)c(re[he].object),delete re[he];delete j[ie]}delete n[w.id]}function q(w){for(const j in n){const ie=n[j];if(ie[w.id]===void 0)continue;const re=ie[w.id];for(const he in re)c(re[he].object),delete re[he];delete ie[w.id]}}function z(){T(),o=!0,r!==s&&(r=s,u(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:T,dispose:N,releaseStatesOfGeometry:L,releaseStatesOfProgram:q,initAttributes:_,enableAttribute:v,disableUnusedAttributes:S}}function _1(i,e,t){let n;function s(u){n=u}function r(u,c){i.drawArrays(n,u,c),t.update(c,n,1)}function o(u,c,l){l!==0&&(i.drawArraysInstanced(n,u,c,l),t.update(c,n,l))}function a(u,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,c,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p];t.update(d,n,1)}function h(u,c,l,f){if(l===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<u.length;p++)o(u[p],c[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,u,0,c,0,f,0,l);let p=0;for(let _=0;_<l;_++)p+=c[_]*f[_];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function M1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const q=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(q){return!(q!==oi&&n.convert(q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(q){const z=q===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(q!==yi&&n.convert(q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&q!==Si&&!z)}function h(q){if(q==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";q="mediump"}return q==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=h(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const l=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=p>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:l,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:N,maxSamples:L}}function S1(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new ms,a=new Zt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(l,f){const d=l.length!==0||f||n!==0||s;return s=f,n=l.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,f){t=c(l,f,0)},this.setState=function(l,f,d){const p=l.clippingPlanes,_=l.clipIntersection,v=l.clipShadows,m=i.get(l);if(!s||p===null||p.length===0||r&&!v)r?c(null):u();else{const S=r?0:n,b=S*4;let y=m.clippingState||null;h.value=y,y=c(p,f,b,d);for(let N=0;N!==b;++N)y[N]=t[N];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function u(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(l,f,d,p){const _=l!==null?l.length:0;let v=null;if(_!==0){if(v=h.value,p!==!0||v===null){const m=d+_*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(v===null||v.length<m)&&(v=new Float32Array(m));for(let b=0,y=d;b!==_;++b,y+=4)o.copy(l[b]).applyMatrix4(S,a),o.normal.toArray(v,y),v[y+3]=o.constant}h.value=v,h.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}function y1(i){let e=new WeakMap;function t(o,a){return a===Jr?o.mapping=Ns:a===Sa&&(o.mapping=Fs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Jr||a===Sa)if(e.has(o)){const h=e.get(o).texture;return t(h,o.mapping)}else{const h=o.image;if(h&&h.height>0){const u=new bf(h.height);return u.fromEquirectangularTexture(i,o),e.set(o,u),o.addEventListener("dispose",s),t(u.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const h=e.get(a);h!==void 0&&(e.delete(a),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const lr=4,rh=[.125,.215,.35,.446,.526,.582],Ds=20,il=new Ec,oh=new zt;let sl=null,rl=0,ol=0,al=!1;const Ps=(1+Math.sqrt(5))/2,or=1/Ps,ah=[new $(-Ps,or,0),new $(Ps,or,0),new $(-or,0,Ps),new $(or,0,Ps),new $(0,Ps,-or),new $(0,Ps,or),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],b1=new $;class nc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=b1}=r;sl=this._renderer.getRenderTarget(),rl=this._renderer.getActiveCubeFace(),ol=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,a),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sl,rl,ol),this._renderer.xr.enabled=al,e.scissorTest=!1,Jo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ns||e.mapping===Fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sl=this._renderer.getRenderTarget(),rl=this._renderer.getActiveCubeFace(),ol=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mi,minFilter:mi,generateMipmaps:!1,type:gi,format:oi,colorSpace:_s,depthBuffer:!1},s=ch(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ch(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E1(r)),this._blurMaterial=T1(r,e,t)}return s}_compileMaterial(e){const t=new He(this._lodPlanes[0],e);this._renderer.compile(t,il)}_sceneToCubeUV(e,t,n,s,r){const h=new pi(90,1,t,n),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,f=l.autoClear,d=l.toneMapping;l.getClearColor(oh),l.toneMapping=ns,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(s),l.clearDepth(),l.setRenderTarget(null));const _=new Gn({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),v=new He(new Ei,_);let m=!1;const S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,m=!0):(_.color.copy(oh),m=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(h.up.set(0,u[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+c[b],r.y,r.z)):y===1?(h.up.set(0,0,u[b]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+c[b],r.z)):(h.up.set(0,u[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+c[b]));const N=this._cubeSize;Jo(s,y*N,b>2?N:0,N,N),l.setRenderTarget(s),m&&l.render(v,h),l.render(e,h)}v.geometry.dispose(),v.material.dispose(),l.toneMapping=d,l.autoClear=f,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ns||e.mapping===Fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new He(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const h=this._cubeSize;Jo(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(o,il)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ah[(s-r-1)%ah.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const h=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,l=new He(this._lodPlanes[s],u),f=u.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ds-1),_=r/p,v=isFinite(r)?1+Math.floor(c*_):Ds;v>Ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Ds}`);const m=[];let S=0;for(let q=0;q<Ds;++q){const z=q/_,T=Math.exp(-z*z/2);m.push(T),q===0?S+=T:q<v&&(S+=2*T)}for(let q=0;q<m.length;q++)m[q]=m[q]/S;f.envMap.value=e.texture,f.samples.value=v,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=p,f.mipInt.value=b-n;const y=this._sizeLods[s],N=3*y*(s>b-lr?s-b+lr:0),L=4*(this._cubeSize-y);Jo(t,N,L,3*y,2*y),h.setRenderTarget(t),h.render(l,il)}}function E1(i){const e=[],t=[],n=[];let s=i;const r=i-lr+1+rh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let h=1/a;o>i-lr?h=rh[o-i+lr-1]:o===0&&(h=0),n.push(h);const u=1/(a-2),c=-u,l=1+u,f=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,p=6,_=3,v=2,m=1,S=new Float32Array(_*p*d),b=new Float32Array(v*p*d),y=new Float32Array(m*p*d);for(let L=0;L<d;L++){const q=L%3*2/3-1,z=L>2?0:-1,T=[q,z,0,q+2/3,z,0,q+2/3,z+1,0,q,z,0,q+2/3,z+1,0,q,z+1,0];S.set(T,_*p*L),b.set(f,v*p*L);const w=[L,L,L,L,L,L];y.set(w,m*p*L)}const N=new Qt;N.setAttribute("position",new qn(S,_)),N.setAttribute("uv",new qn(b,v)),N.setAttribute("faceIndex",new qn(y,m)),e.push(N),s>lr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ch(i,e,t){const n=new ti(i,e,t);return n.texture.mapping=ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function T1(i,e,t){const n=new Float32Array(Ds),s=new $(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:du(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function lh(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:du(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function uh(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function du(){return`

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
	`}function w1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const h=a.mapping,u=h===Jr||h===Sa,c=h===Ns||h===Fs;if(u||c){let l=e.get(a);const f=l!==void 0?l.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new nc(i)),l=u?t.fromEquirectangular(a,l):t.fromCubemap(a,l),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),l.texture;if(l!==void 0)return l.texture;{const d=a.image;return u&&d&&d.height>0||c&&d&&s(d)?(t===null&&(t=new nc(i)),l=u?t.fromEquirectangular(a):t.fromCubemap(a),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),a.addEventListener("dispose",r),l.texture):null}}}return a}function s(a){let h=0;const u=6;for(let c=0;c<u;c++)a[c]!==void 0&&h++;return h===u}function r(a){const h=a.target;h.removeEventListener("dispose",r);const u=e.get(h);u!==void 0&&(e.delete(h),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function A1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&eo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function R1(i,e,t,n){const s={},r=new WeakMap;function o(l){const f=l.target;f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(l,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function h(l){const f=l.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function u(l){const f=[],d=l.index,p=l.attributes.position;let _=0;if(d!==null){const S=d.array;_=d.version;for(let b=0,y=S.length;b<y;b+=3){const N=S[b+0],L=S[b+1],q=S[b+2];f.push(N,L,L,q,q,N)}}else if(p!==void 0){const S=p.array;_=p.version;for(let b=0,y=S.length/3-1;b<y;b+=3){const N=b+0,L=b+1,q=b+2;f.push(N,L,L,q,q,N)}}else return;const v=new(mf(f)?Ql:Kl)(f,1);v.version=_;const m=r.get(l);m&&e.remove(m),r.set(l,v)}function c(l){const f=r.get(l);if(f){const d=l.index;d!==null&&f.version<d.version&&u(l)}else u(l);return r.get(l)}return{get:a,update:h,getWireframeAttribute:c}}function C1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function h(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function u(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function c(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let v=0;for(let m=0;m<p;m++)v+=d[m];t.update(v,n,1)}function l(f,d,p,_){if(p===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<f.length;m++)u(f[m]/o,d[m],_[m]);else{v.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,p);let m=0;for(let S=0;S<p;S++)m+=d[S]*_[S];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=l}function P1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function D1(i,e,t){const n=new WeakMap,s=new xn;function r(o,a,h){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,l=c!==void 0?c.length:0;let f=n.get(a);if(f===void 0||f.count!==l){let T=function(){q.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let b=0;d===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,N=1;y>e.maxTextureSize&&(N=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const L=new Float32Array(y*N*4*l),q=new $l(L,y,N,l);q.type=Si,q.needsUpdate=!0;const z=b*4;for(let w=0;w<l;w++){const j=v[w],ie=m[w],re=S[w],he=y*N*4*w;for(let oe=0;oe<j.count;oe++){const xe=oe*z;d===!0&&(s.fromBufferAttribute(j,oe),L[he+xe+0]=s.x,L[he+xe+1]=s.y,L[he+xe+2]=s.z,L[he+xe+3]=0),p===!0&&(s.fromBufferAttribute(ie,oe),L[he+xe+4]=s.x,L[he+xe+5]=s.y,L[he+xe+6]=s.z,L[he+xe+7]=0),_===!0&&(s.fromBufferAttribute(re,oe),L[he+xe+8]=s.x,L[he+xe+9]=s.y,L[he+xe+10]=s.z,L[he+xe+11]=re.itemSize===4?s.w:1)}}f={count:l,texture:q,size:new Ye(y,N)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<u.length;_++)d+=u[_];const p=a.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",p),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function I1(i,e,t,n){let s=new WeakMap;function r(h){const u=n.render.frame,c=h.geometry,l=e.get(h,c);if(s.get(l)!==u&&(e.update(l),s.set(l,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==u&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,u))),h.isSkinnedMesh){const f=h.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return l}function o(){s=new WeakMap}function a(h){const u=h.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}const jf=new Xn,hh=new Mc(1,1),Yf=new $l,Zf=new _f,Jf=new tu,fh=[],dh=[],ph=new Float32Array(16),mh=new Float32Array(9),gh=new Float32Array(4);function Ar(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=fh[s];if(r===void 0&&(r=new Float32Array(s),fh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Un(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Tc(i,e){let t=dh[e];t===void 0&&(t=new Int32Array(e),dh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function L1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function z1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;i.uniform2fv(this.addr,e),Nn(t,e)}}function U1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Un(t,e))return;i.uniform3fv(this.addr,e),Nn(t,e)}}function N1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;i.uniform4fv(this.addr,e),Nn(t,e)}}function F1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Un(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nn(t,e)}else{if(Un(t,n))return;gh.set(n),i.uniformMatrix2fv(this.addr,!1,gh),Nn(t,n)}}function O1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Un(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nn(t,e)}else{if(Un(t,n))return;mh.set(n),i.uniformMatrix3fv(this.addr,!1,mh),Nn(t,n)}}function B1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Un(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nn(t,e)}else{if(Un(t,n))return;ph.set(n),i.uniformMatrix4fv(this.addr,!1,ph),Nn(t,n)}}function k1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function V1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;i.uniform2iv(this.addr,e),Nn(t,e)}}function G1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;i.uniform3iv(this.addr,e),Nn(t,e)}}function H1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;i.uniform4iv(this.addr,e),Nn(t,e)}}function W1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function X1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;i.uniform2uiv(this.addr,e),Nn(t,e)}}function q1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;i.uniform3uiv(this.addr,e),Nn(t,e)}}function j1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;i.uniform4uiv(this.addr,e),Nn(t,e)}}function Y1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hh.compareFunction=Zl,r=hh):r=jf,t.setTexture2D(e||r,s)}function Z1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zf,s)}function J1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Jf,s)}function $1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Yf,s)}function K1(i){switch(i){case 5126:return L1;case 35664:return z1;case 35665:return U1;case 35666:return N1;case 35674:return F1;case 35675:return O1;case 35676:return B1;case 5124:case 35670:return k1;case 35667:case 35671:return V1;case 35668:case 35672:return G1;case 35669:case 35673:return H1;case 5125:return W1;case 36294:return X1;case 36295:return q1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return $1}}function Q1(i,e){i.uniform1fv(this.addr,e)}function eg(i,e){const t=Ar(e,this.size,2);i.uniform2fv(this.addr,t)}function tg(i,e){const t=Ar(e,this.size,3);i.uniform3fv(this.addr,t)}function ng(i,e){const t=Ar(e,this.size,4);i.uniform4fv(this.addr,t)}function ig(i,e){const t=Ar(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sg(i,e){const t=Ar(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rg(i,e){const t=Ar(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function og(i,e){i.uniform1iv(this.addr,e)}function ag(i,e){i.uniform2iv(this.addr,e)}function cg(i,e){i.uniform3iv(this.addr,e)}function lg(i,e){i.uniform4iv(this.addr,e)}function ug(i,e){i.uniform1uiv(this.addr,e)}function hg(i,e){i.uniform2uiv(this.addr,e)}function fg(i,e){i.uniform3uiv(this.addr,e)}function dg(i,e){i.uniform4uiv(this.addr,e)}function pg(i,e,t){const n=this.cache,s=e.length,r=Tc(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Nn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||jf,r[o])}function mg(i,e,t){const n=this.cache,s=e.length,r=Tc(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Nn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Zf,r[o])}function gg(i,e,t){const n=this.cache,s=e.length,r=Tc(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Nn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Jf,r[o])}function xg(i,e,t){const n=this.cache,s=e.length,r=Tc(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Nn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Yf,r[o])}function vg(i){switch(i){case 5126:return Q1;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return og;case 35667:case 35671:return ag;case 35668:case 35672:return cg;case 35669:case 35673:return lg;case 5125:return ug;case 36294:return hg;case 36295:return fg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return xg}}class _g{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=K1(t.type)}}class Mg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vg(t.type)}}class Sg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const cl=/(\w+)(\])?(\[|\.)?/g;function xh(i,e){i.seq.push(e),i.map[e.id]=e}function yg(i,e,t){const n=i.name,s=n.length;for(cl.lastIndex=0;;){const r=cl.exec(n),o=cl.lastIndex;let a=r[1];const h=r[2]==="]",u=r[3];if(h&&(a=a|0),u===void 0||u==="["&&o+2===s){xh(t,u===void 0?new _g(a,i,e):new Mg(a,i,e));break}else{let l=t.map[a];l===void 0&&(l=new Sg(a),xh(t,l)),t=l}}}class aa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);yg(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function vh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const bg=37297;let Eg=0;function Tg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const _h=new Zt;function wg(i){on._getMatrix(_h,on.workingColorSpace,i);const e=`mat3( ${_h.elements.map(t=>t.toFixed(4))} )`;switch(on.getTransfer(i)){case $r:return[e,"LinearTransferOETF"];case dn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Tg(i.getShaderSource(e),a)}else return r}function Ag(i,e){const t=wg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rg(i,e){let t;switch(e){case Ul:t="Linear";break;case Nl:t="Reinhard";break;case Fl:t="Cineon";break;case cc:t="ACESFilmic";break;case Bl:t="AgX";break;case kl:t="Neutral";break;case Ol:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const $o=new $;function Cg(){on.getLuminanceCoefficients($o);const i=$o.x.toFixed(4),e=$o.y.toFixed(4),t=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function Dg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ig(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Gr(i){return i!==""}function Sh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Al(i){return i.replace(Lg,Ug)}const zg=new Map;function Ug(i,e){let t=Jt[e];if(t===void 0){const n=zg.get(e);if(n!==void 0)t=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Al(t)}const Ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(i){return i.replace(Ng,Fg)}function Fg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Og(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Il?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ll?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bi&&(e="SHADOWMAP_TYPE_VSM"),e}function Bg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ns:case Fs:e="ENVMAP_TYPE_CUBE";break;case ao:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Fs:e="ENVMAP_MODE_REFRACTION";break}return e}function Vg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ac:e="ENVMAP_BLENDING_MULTIPLY";break;case ef:e="ENVMAP_BLENDING_MIX";break;case tf:e="ENVMAP_BLENDING_ADD";break}return e}function Gg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Hg(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const h=Og(t),u=Bg(t),c=kg(t),l=Vg(t),f=Gg(t),d=Pg(t),p=Dg(r),_=s.createProgram();let v,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Gr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Gr).join(`
`),m.length>0&&(m+=`
`)):(v=[Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),m=[Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?Jt.tonemapping_pars_fragment:"",t.toneMapping!==ns?Rg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Ag("linearToOutputTexel",t.outputColorSpace),Cg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gr).join(`
`)),o=Al(o),o=Sh(o,t),o=yh(o,t),a=Al(a),a=Sh(a,t),a=yh(a,t),o=bh(o),a=bh(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=S+v+o,y=S+m+a,N=vh(s,s.VERTEX_SHADER,b),L=vh(s,s.FRAGMENT_SHADER,y);s.attachShader(_,N),s.attachShader(_,L),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function q(j){if(i.debug.checkShaderErrors){const ie=s.getProgramInfoLog(_)||"",re=s.getShaderInfoLog(N)||"",he=s.getShaderInfoLog(L)||"",oe=ie.trim(),xe=re.trim(),Be=he.trim();let de=!0,Ce=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(de=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,N,L);else{const Ue=Mh(s,N,"vertex"),Ze=Mh(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+oe+`
`+Ue+`
`+Ze)}else oe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",oe):(xe===""||Be==="")&&(Ce=!1);Ce&&(j.diagnostics={runnable:de,programLog:oe,vertexShader:{log:xe,prefix:v},fragmentShader:{log:Be,prefix:m}})}s.deleteShader(N),s.deleteShader(L),z=new aa(s,_),T=Ig(s,_)}let z;this.getUniforms=function(){return z===void 0&&q(this),z};let T;this.getAttributes=function(){return T===void 0&&q(this),T};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,bg)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Eg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=N,this.fragmentShader=L,this}let Wg=0;class Xg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new qg(e),t.set(e,n)),n}}class qg{constructor(e){this.id=Wg++,this.code=e,this.usedTimes=0}}function jg(i,e,t,n,s,r,o){const a=new xc,h=new Xg,u=new Set,c=[],l=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return u.add(T),T===0?"uv":`uv${T}`}function v(T,w,j,ie,re){const he=ie.fog,oe=re.geometry,xe=T.isMeshStandardMaterial?ie.environment:null,Be=(T.isMeshStandardMaterial?t:e).get(T.envMap||xe),de=Be&&Be.mapping===ao?Be.image.height:null,Ce=p[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));const Ue=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Ze=Ue!==void 0?Ue.length:0;let Le=0;oe.morphAttributes.position!==void 0&&(Le=1),oe.morphAttributes.normal!==void 0&&(Le=2),oe.morphAttributes.color!==void 0&&(Le=3);let Ge,ct,Ie,ae;if(Ce){const Me=Di[Ce];Ge=Me.vertexShader,ct=Me.fragmentShader}else Ge=T.vertexShader,ct=T.fragmentShader,h.update(T),Ie=h.getVertexShaderID(T),ae=h.getFragmentShaderID(T);const le=i.getRenderTarget(),ze=i.state.buffers.depth.getReversed(),_e=re.isInstancedMesh===!0,Pe=re.isBatchedMesh===!0,dt=!!T.map,Nt=!!T.matcap,Z=!!Be,Ne=!!T.aoMap,Ee=!!T.lightMap,we=!!T.bumpMap,De=!!T.normalMap,Fe=!!T.displacementMap,Ve=!!T.emissiveMap,Je=!!T.metalnessMap,Rt=!!T.roughnessMap,Pt=T.anisotropy>0,k=T.clearcoat>0,A=T.dispersion>0,fe=T.iridescence>0,V=T.sheen>0,me=T.transmission>0,se=Pt&&!!T.anisotropyMap,ke=k&&!!T.clearcoatMap,ye=k&&!!T.clearcoatNormalMap,E=k&&!!T.clearcoatRoughnessMap,F=fe&&!!T.iridescenceMap,R=fe&&!!T.iridescenceThicknessMap,B=V&&!!T.sheenColorMap,Y=V&&!!T.sheenRoughnessMap,ne=!!T.specularMap,J=!!T.specularColorMap,g=!!T.specularIntensityMap,x=me&&!!T.transmissionMap,C=me&&!!T.thicknessMap,D=!!T.gradientMap,U=!!T.alphaMap,I=T.alphaTest>0,W=!!T.alphaHash,ee=!!T.extensions;let G=ns;T.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(G=i.toneMapping);const ve={shaderID:Ce,shaderType:T.type,shaderName:T.name,vertexShader:Ge,fragmentShader:ct,defines:T.defines,customVertexShaderID:Ie,customFragmentShaderID:ae,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:Pe,batchingColor:Pe&&re._colorsTexture!==null,instancing:_e,instancingColor:_e&&re.instanceColor!==null,instancingMorph:_e&&re.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:_s,alphaToCoverage:!!T.alphaToCoverage,map:dt,matcap:Nt,envMap:Z,envMapMode:Z&&Be.mapping,envMapCubeUVHeight:de,aoMap:Ne,lightMap:Ee,bumpMap:we,normalMap:De,displacementMap:f&&Fe,emissiveMap:Ve,normalMapObjectSpace:De&&T.normalMapType===of,normalMapTangentSpace:De&&T.normalMapType===co,metalnessMap:Je,roughnessMap:Rt,anisotropy:Pt,anisotropyMap:se,clearcoat:k,clearcoatMap:ke,clearcoatNormalMap:ye,clearcoatRoughnessMap:E,dispersion:A,iridescence:fe,iridescenceMap:F,iridescenceThicknessMap:R,sheen:V,sheenColorMap:B,sheenRoughnessMap:Y,specularMap:ne,specularColorMap:J,specularIntensityMap:g,transmission:me,transmissionMap:x,thicknessMap:C,gradientMap:D,opaque:T.transparent===!1&&T.blending===Ls&&T.alphaToCoverage===!1,alphaMap:U,alphaTest:I,alphaHash:W,combine:T.combine,mapUv:dt&&_(T.map.channel),aoMapUv:Ne&&_(T.aoMap.channel),lightMapUv:Ee&&_(T.lightMap.channel),bumpMapUv:we&&_(T.bumpMap.channel),normalMapUv:De&&_(T.normalMap.channel),displacementMapUv:Fe&&_(T.displacementMap.channel),emissiveMapUv:Ve&&_(T.emissiveMap.channel),metalnessMapUv:Je&&_(T.metalnessMap.channel),roughnessMapUv:Rt&&_(T.roughnessMap.channel),anisotropyMapUv:se&&_(T.anisotropyMap.channel),clearcoatMapUv:ke&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:ye&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:E&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:F&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:R&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:B&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Y&&_(T.sheenRoughnessMap.channel),specularMapUv:ne&&_(T.specularMap.channel),specularColorMapUv:J&&_(T.specularColorMap.channel),specularIntensityMapUv:g&&_(T.specularIntensityMap.channel),transmissionMapUv:x&&_(T.transmissionMap.channel),thicknessMapUv:C&&_(T.thicknessMap.channel),alphaMapUv:U&&_(T.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(De||Pt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:re.isPoints===!0&&!!oe.attributes.uv&&(dt||U),fog:!!he,useFog:T.fog===!0,fogExp2:!!he&&he.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:ze,skinning:re.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:Ze,morphTextureStride:Le,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&j.length>0,shadowMapType:i.shadowMap.type,toneMapping:G,decodeVideoTexture:dt&&T.map.isVideoTexture===!0&&on.getTransfer(T.map.colorSpace)===dn,decodeVideoTextureEmissive:Ve&&T.emissiveMap.isVideoTexture===!0&&on.getTransfer(T.emissiveMap.colorSpace)===dn,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===an,flipSided:T.side===Wn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ee&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&T.extensions.multiDraw===!0||Pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return ve.vertexUv1s=u.has(1),ve.vertexUv2s=u.has(2),ve.vertexUv3s=u.has(3),u.clear(),ve}function m(T){const w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(const j in T.defines)w.push(j),w.push(T.defines[j]);return T.isRawShaderMaterial===!1&&(S(w,T),b(w,T),w.push(i.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function S(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function b(T,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){const w=p[T.type];let j;if(w){const ie=Di[w];j=Li.clone(ie.uniforms)}else j=T.uniforms;return j}function N(T,w){let j;for(let ie=0,re=c.length;ie<re;ie++){const he=c[ie];if(he.cacheKey===w){j=he,++j.usedTimes;break}}return j===void 0&&(j=new Hg(i,w,T,r),c.push(j)),j}function L(T){if(--T.usedTimes===0){const w=c.indexOf(T);c[w]=c[c.length-1],c.pop(),T.destroy()}}function q(T){h.remove(T)}function z(){h.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:y,acquireProgram:N,releaseProgram:L,releaseShaderCache:q,programs:c,dispose:z}}function Yg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Zg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Th(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(l,f,d,p,_,v){let m=i[e];return m===void 0?(m={id:l.id,object:l,geometry:f,material:d,groupOrder:p,renderOrder:l.renderOrder,z:_,group:v},i[e]=m):(m.id=l.id,m.object=l,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=l.renderOrder,m.z=_,m.group=v),e++,m}function a(l,f,d,p,_,v){const m=o(l,f,d,p,_,v);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function h(l,f,d,p,_,v){const m=o(l,f,d,p,_,v);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function u(l,f){t.length>1&&t.sort(l||Zg),n.length>1&&n.sort(f||Th),s.length>1&&s.sort(f||Th)}function c(){for(let l=e,f=i.length;l<f;l++){const d=i[l];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:c,sort:u}}function Jg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new wh,i.set(n,[o])):s>=r.length?(o=new wh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function $g(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new zt};break;case"SpotLight":t={position:new $,direction:new $,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new zt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":t={color:new zt,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function Kg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Qg=0;function e2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function t2(i){const e=new $g,t=Kg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new $);const s=new $,r=new sn,o=new sn;function a(u){let c=0,l=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,p=0,_=0,v=0,m=0,S=0,b=0,y=0,N=0,L=0,q=0;u.sort(e2);for(let T=0,w=u.length;T<w;T++){const j=u[T],ie=j.color,re=j.intensity,he=j.distance,oe=j.shadow&&j.shadow.map?j.shadow.map.texture:null;if(j.isAmbientLight)c+=ie.r*re,l+=ie.g*re,f+=ie.b*re;else if(j.isLightProbe){for(let xe=0;xe<9;xe++)n.probe[xe].addScaledVector(j.sh.coefficients[xe],re);q++}else if(j.isDirectionalLight){const xe=e.get(j);if(xe.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){const Be=j.shadow,de=t.get(j);de.shadowIntensity=Be.intensity,de.shadowBias=Be.bias,de.shadowNormalBias=Be.normalBias,de.shadowRadius=Be.radius,de.shadowMapSize=Be.mapSize,n.directionalShadow[d]=de,n.directionalShadowMap[d]=oe,n.directionalShadowMatrix[d]=j.shadow.matrix,S++}n.directional[d]=xe,d++}else if(j.isSpotLight){const xe=e.get(j);xe.position.setFromMatrixPosition(j.matrixWorld),xe.color.copy(ie).multiplyScalar(re),xe.distance=he,xe.coneCos=Math.cos(j.angle),xe.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),xe.decay=j.decay,n.spot[_]=xe;const Be=j.shadow;if(j.map&&(n.spotLightMap[N]=j.map,N++,Be.updateMatrices(j),j.castShadow&&L++),n.spotLightMatrix[_]=Be.matrix,j.castShadow){const de=t.get(j);de.shadowIntensity=Be.intensity,de.shadowBias=Be.bias,de.shadowNormalBias=Be.normalBias,de.shadowRadius=Be.radius,de.shadowMapSize=Be.mapSize,n.spotShadow[_]=de,n.spotShadowMap[_]=oe,y++}_++}else if(j.isRectAreaLight){const xe=e.get(j);xe.color.copy(ie).multiplyScalar(re),xe.halfWidth.set(j.width*.5,0,0),xe.halfHeight.set(0,j.height*.5,0),n.rectArea[v]=xe,v++}else if(j.isPointLight){const xe=e.get(j);if(xe.color.copy(j.color).multiplyScalar(j.intensity),xe.distance=j.distance,xe.decay=j.decay,j.castShadow){const Be=j.shadow,de=t.get(j);de.shadowIntensity=Be.intensity,de.shadowBias=Be.bias,de.shadowNormalBias=Be.normalBias,de.shadowRadius=Be.radius,de.shadowMapSize=Be.mapSize,de.shadowCameraNear=Be.camera.near,de.shadowCameraFar=Be.camera.far,n.pointShadow[p]=de,n.pointShadowMap[p]=oe,n.pointShadowMatrix[p]=j.shadow.matrix,b++}n.point[p]=xe,p++}else if(j.isHemisphereLight){const xe=e.get(j);xe.skyColor.copy(j.color).multiplyScalar(re),xe.groundColor.copy(j.groundColor).multiplyScalar(re),n.hemi[m]=xe,m++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=l,n.ambient[2]=f;const z=n.hash;(z.directionalLength!==d||z.pointLength!==p||z.spotLength!==_||z.rectAreaLength!==v||z.hemiLength!==m||z.numDirectionalShadows!==S||z.numPointShadows!==b||z.numSpotShadows!==y||z.numSpotMaps!==N||z.numLightProbes!==q)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=v,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+N-L,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=q,z.directionalLength=d,z.pointLength=p,z.spotLength=_,z.rectAreaLength=v,z.hemiLength=m,z.numDirectionalShadows=S,z.numPointShadows=b,z.numSpotShadows=y,z.numSpotMaps=N,z.numLightProbes=q,n.version=Qg++)}function h(u,c){let l=0,f=0,d=0,p=0,_=0;const v=c.matrixWorldInverse;for(let m=0,S=u.length;m<S;m++){const b=u[m];if(b.isDirectionalLight){const y=n.directional[l];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),l++}else if(b.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),d++}else if(b.isRectAreaLight){const y=n.rectArea[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(v),o.identity(),r.copy(b.matrixWorld),r.premultiply(v),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(v),f++}else if(b.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(v),_++}}}return{setup:a,setupView:h,state:n}}function Ah(i){const e=new t2(i),t=[],n=[];function s(c){u.camera=c,t.length=0,n.length=0}function r(c){t.push(c)}function o(c){n.push(c)}function a(){e.setup(t)}function h(c){e.setupView(t,c)}const u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function n2(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Ah(i),e.set(s,[a])):r>=o.length?(a=new Ah(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const i2=`void main() {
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
}`;function r2(i,e,t){let n=new _c;const s=new Ye,r=new Ye,o=new xn,a=new Vf({depthPacking:rf}),h=new Gf,u={},c=t.maxTextureSize,l={[Wi]:Wn,[Wn]:Wi,[an]:an},f=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:i2,fragmentShader:s2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Qt;p.setAttribute("position",new qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new He(p,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Il;let m=this.type;this.render=function(L,q,z){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||L.length===0)return;const T=i.getRenderTarget(),w=i.getActiveCubeFace(),j=i.getActiveMipmapLevel(),ie=i.state;ie.setBlending(Vn),ie.buffers.depth.getReversed()===!0?ie.buffers.color.setClear(0,0,0,0):ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);const re=m!==Bi&&this.type===Bi,he=m===Bi&&this.type!==Bi;for(let oe=0,xe=L.length;oe<xe;oe++){const Be=L[oe],de=Be.shadow;if(de===void 0){console.warn("THREE.WebGLShadowMap:",Be,"has no shadow.");continue}if(de.autoUpdate===!1&&de.needsUpdate===!1)continue;s.copy(de.mapSize);const Ce=de.getFrameExtents();if(s.multiply(Ce),r.copy(de.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/Ce.x),s.x=r.x*Ce.x,de.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/Ce.y),s.y=r.y*Ce.y,de.mapSize.y=r.y)),de.map===null||re===!0||he===!0){const Ze=this.type!==Bi?{minFilter:$n,magFilter:$n}:{};de.map!==null&&de.map.dispose(),de.map=new ti(s.x,s.y,Ze),de.map.texture.name=Be.name+".shadowMap",de.camera.updateProjectionMatrix()}i.setRenderTarget(de.map),i.clear();const Ue=de.getViewportCount();for(let Ze=0;Ze<Ue;Ze++){const Le=de.getViewport(Ze);o.set(r.x*Le.x,r.y*Le.y,r.x*Le.z,r.y*Le.w),ie.viewport(o),de.updateMatrices(Be,Ze),n=de.getFrustum(),y(q,z,de.camera,Be,this.type)}de.isPointLightShadow!==!0&&this.type===Bi&&S(de,z),de.needsUpdate=!1}m=this.type,v.needsUpdate=!1,i.setRenderTarget(T,w,j)};function S(L,q){const z=e.update(_);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,d.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new ti(s.x,s.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(q,null,z,f,_,null),d.uniforms.shadow_pass.value=L.mapPass.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(q,null,z,d,_,null)}function b(L,q,z,T){let w=null;const j=z.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(j!==void 0)w=j;else if(w=z.isPointLight===!0?h:a,i.localClippingEnabled&&q.clipShadows===!0&&Array.isArray(q.clippingPlanes)&&q.clippingPlanes.length!==0||q.displacementMap&&q.displacementScale!==0||q.alphaMap&&q.alphaTest>0||q.map&&q.alphaTest>0||q.alphaToCoverage===!0){const ie=w.uuid,re=q.uuid;let he=u[ie];he===void 0&&(he={},u[ie]=he);let oe=he[re];oe===void 0&&(oe=w.clone(),he[re]=oe,q.addEventListener("dispose",N)),w=oe}if(w.visible=q.visible,w.wireframe=q.wireframe,T===Bi?w.side=q.shadowSide!==null?q.shadowSide:q.side:w.side=q.shadowSide!==null?q.shadowSide:l[q.side],w.alphaMap=q.alphaMap,w.alphaTest=q.alphaToCoverage===!0?.5:q.alphaTest,w.map=q.map,w.clipShadows=q.clipShadows,w.clippingPlanes=q.clippingPlanes,w.clipIntersection=q.clipIntersection,w.displacementMap=q.displacementMap,w.displacementScale=q.displacementScale,w.displacementBias=q.displacementBias,w.wireframeLinewidth=q.wireframeLinewidth,w.linewidth=q.linewidth,z.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const ie=i.properties.get(w);ie.light=z}return w}function y(L,q,z,T,w){if(L.visible===!1)return;if(L.layers.test(q.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&w===Bi)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,L.matrixWorld);const re=e.update(L),he=L.material;if(Array.isArray(he)){const oe=re.groups;for(let xe=0,Be=oe.length;xe<Be;xe++){const de=oe[xe],Ce=he[de.materialIndex];if(Ce&&Ce.visible){const Ue=b(L,Ce,T,w);L.onBeforeShadow(i,L,q,z,re,Ue,de),i.renderBufferDirect(z,null,re,Ue,L,de),L.onAfterShadow(i,L,q,z,re,Ue,de)}}}else if(he.visible){const oe=b(L,he,T,w);L.onBeforeShadow(i,L,q,z,re,oe,null),i.renderBufferDirect(z,null,re,oe,L,null),L.onAfterShadow(i,L,q,z,re,oe,null)}}const ie=L.children;for(let re=0,he=ie.length;re<he;re++)y(ie[re],q,z,T,w)}function N(L){L.target.removeEventListener("dispose",N);for(const z in u){const T=u[z],w=L.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}const o2={[pa]:ma,[ga]:_a,[xa]:Ma,[Us]:va,[ma]:pa,[_a]:ga,[Ma]:xa,[va]:Us};function a2(i,e){function t(){let x=!1;const C=new xn;let D=null;const U=new xn(0,0,0,0);return{setMask:function(I){D!==I&&!x&&(i.colorMask(I,I,I,I),D=I)},setLocked:function(I){x=I},setClear:function(I,W,ee,G,ve){ve===!0&&(I*=G,W*=G,ee*=G),C.set(I,W,ee,G),U.equals(C)===!1&&(i.clearColor(I,W,ee,G),U.copy(C))},reset:function(){x=!1,D=null,U.set(-1,0,0,0)}}}function n(){let x=!1,C=!1,D=null,U=null,I=null;return{setReversed:function(W){if(C!==W){const ee=e.get("EXT_clip_control");W?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),C=W;const G=I;I=null,this.setClear(G)}},getReversed:function(){return C},setTest:function(W){W?le(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(W){D!==W&&!x&&(i.depthMask(W),D=W)},setFunc:function(W){if(C&&(W=o2[W]),U!==W){switch(W){case pa:i.depthFunc(i.NEVER);break;case ma:i.depthFunc(i.ALWAYS);break;case ga:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case va:i.depthFunc(i.GEQUAL);break;case _a:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}U=W}},setLocked:function(W){x=W},setClear:function(W){I!==W&&(C&&(W=1-W),i.clearDepth(W),I=W)},reset:function(){x=!1,D=null,U=null,I=null,C=!1}}}function s(){let x=!1,C=null,D=null,U=null,I=null,W=null,ee=null,G=null,ve=null;return{setTest:function(Me){x||(Me?le(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(Me){C!==Me&&!x&&(i.stencilMask(Me),C=Me)},setFunc:function(Me,Oe,qe){(D!==Me||U!==Oe||I!==qe)&&(i.stencilFunc(Me,Oe,qe),D=Me,U=Oe,I=qe)},setOp:function(Me,Oe,qe){(W!==Me||ee!==Oe||G!==qe)&&(i.stencilOp(Me,Oe,qe),W=Me,ee=Oe,G=qe)},setLocked:function(Me){x=Me},setClear:function(Me){ve!==Me&&(i.clearStencil(Me),ve=Me)},reset:function(){x=!1,C=null,D=null,U=null,I=null,W=null,ee=null,G=null,ve=null}}}const r=new t,o=new n,a=new s,h=new WeakMap,u=new WeakMap;let c={},l={},f=new WeakMap,d=[],p=null,_=!1,v=null,m=null,S=null,b=null,y=null,N=null,L=null,q=new zt(0,0,0),z=0,T=!1,w=null,j=null,ie=null,re=null,he=null;const oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let xe=!1,Be=0;const de=i.getParameter(i.VERSION);de.indexOf("WebGL")!==-1?(Be=parseFloat(/^WebGL (\d)/.exec(de)[1]),xe=Be>=1):de.indexOf("OpenGL ES")!==-1&&(Be=parseFloat(/^OpenGL ES (\d)/.exec(de)[1]),xe=Be>=2);let Ce=null,Ue={};const Ze=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),Ge=new xn().fromArray(Ze),ct=new xn().fromArray(Le);function Ie(x,C,D,U){const I=new Uint8Array(4),W=i.createTexture();i.bindTexture(x,W),i.texParameteri(x,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(x,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<D;ee++)x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY?i.texImage3D(C,0,i.RGBA,1,1,U,0,i.RGBA,i.UNSIGNED_BYTE,I):i.texImage2D(C+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,I);return W}const ae={};ae[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(i.DEPTH_TEST),o.setFunc(Us),we(!1),De(xl),le(i.CULL_FACE),Ne(Vn);function le(x){c[x]!==!0&&(i.enable(x),c[x]=!0)}function ze(x){c[x]!==!1&&(i.disable(x),c[x]=!1)}function _e(x,C){return l[x]!==C?(i.bindFramebuffer(x,C),l[x]=C,x===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=C),x===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=C),!0):!1}function Pe(x,C){let D=d,U=!1;if(x){D=f.get(C),D===void 0&&(D=[],f.set(C,D));const I=x.textures;if(D.length!==I.length||D[0]!==i.COLOR_ATTACHMENT0){for(let W=0,ee=I.length;W<ee;W++)D[W]=i.COLOR_ATTACHMENT0+W;D.length=I.length,U=!0}}else D[0]!==i.BACK&&(D[0]=i.BACK,U=!0);U&&i.drawBuffers(D)}function dt(x){return p!==x?(i.useProgram(x),p=x,!0):!1}const Nt={[Mi]:i.FUNC_ADD,[kh]:i.FUNC_SUBTRACT,[Vh]:i.FUNC_REVERSE_SUBTRACT};Nt[Gh]=i.MIN,Nt[Hh]=i.MAX;const Z={[cr]:i.ZERO,[Wh]:i.ONE,[Xh]:i.SRC_COLOR,[ua]:i.SRC_ALPHA,[Zh]:i.SRC_ALPHA_SATURATE,[da]:i.DST_COLOR,[fa]:i.DST_ALPHA,[qh]:i.ONE_MINUS_SRC_COLOR,[ha]:i.ONE_MINUS_SRC_ALPHA,[Yh]:i.ONE_MINUS_DST_COLOR,[jh]:i.ONE_MINUS_DST_ALPHA,[Jh]:i.CONSTANT_COLOR,[$h]:i.ONE_MINUS_CONSTANT_COLOR,[Kh]:i.CONSTANT_ALPHA,[Qh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ne(x,C,D,U,I,W,ee,G,ve,Me){if(x===Vn){_===!0&&(ze(i.BLEND),_=!1);return}if(_===!1&&(le(i.BLEND),_=!0),x!==zl){if(x!==v||Me!==T){if((m!==Mi||y!==Mi)&&(i.blendEquation(i.FUNC_ADD),m=Mi,y=Mi),Me)switch(x){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case la:i.blendFunc(i.ONE,i.ONE);break;case vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _l:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",x);break}else switch(x){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case la:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _l:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",x);break}S=null,b=null,N=null,L=null,q.set(0,0,0),z=0,v=x,T=Me}return}I=I||C,W=W||D,ee=ee||U,(C!==m||I!==y)&&(i.blendEquationSeparate(Nt[C],Nt[I]),m=C,y=I),(D!==S||U!==b||W!==N||ee!==L)&&(i.blendFuncSeparate(Z[D],Z[U],Z[W],Z[ee]),S=D,b=U,N=W,L=ee),(G.equals(q)===!1||ve!==z)&&(i.blendColor(G.r,G.g,G.b,ve),q.copy(G),z=ve),v=x,T=!1}function Ee(x,C){x.side===an?ze(i.CULL_FACE):le(i.CULL_FACE);let D=x.side===Wn;C&&(D=!D),we(D),x.blending===Ls&&x.transparent===!1?Ne(Vn):Ne(x.blending,x.blendEquation,x.blendSrc,x.blendDst,x.blendEquationAlpha,x.blendSrcAlpha,x.blendDstAlpha,x.blendColor,x.blendAlpha,x.premultipliedAlpha),o.setFunc(x.depthFunc),o.setTest(x.depthTest),o.setMask(x.depthWrite),r.setMask(x.colorWrite);const U=x.stencilWrite;a.setTest(U),U&&(a.setMask(x.stencilWriteMask),a.setFunc(x.stencilFunc,x.stencilRef,x.stencilFuncMask),a.setOp(x.stencilFail,x.stencilZFail,x.stencilZPass)),Ve(x.polygonOffset,x.polygonOffsetFactor,x.polygonOffsetUnits),x.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(x){w!==x&&(x?i.frontFace(i.CW):i.frontFace(i.CCW),w=x)}function De(x){x!==Oh?(le(i.CULL_FACE),x!==j&&(x===xl?i.cullFace(i.BACK):x===Bh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),j=x}function Fe(x){x!==ie&&(xe&&i.lineWidth(x),ie=x)}function Ve(x,C,D){x?(le(i.POLYGON_OFFSET_FILL),(re!==C||he!==D)&&(i.polygonOffset(C,D),re=C,he=D)):ze(i.POLYGON_OFFSET_FILL)}function Je(x){x?le(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function Rt(x){x===void 0&&(x=i.TEXTURE0+oe-1),Ce!==x&&(i.activeTexture(x),Ce=x)}function Pt(x,C,D){D===void 0&&(Ce===null?D=i.TEXTURE0+oe-1:D=Ce);let U=Ue[D];U===void 0&&(U={type:void 0,texture:void 0},Ue[D]=U),(U.type!==x||U.texture!==C)&&(Ce!==D&&(i.activeTexture(D),Ce=D),i.bindTexture(x,C||ae[x]),U.type=x,U.texture=C)}function k(){const x=Ue[Ce];x!==void 0&&x.type!==void 0&&(i.bindTexture(x.type,null),x.type=void 0,x.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function fe(){try{i.compressedTexImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function V(){try{i.texSubImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function me(){try{i.texSubImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function ye(){try{i.texStorage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function E(){try{i.texStorage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function F(){try{i.texImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function R(){try{i.texImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function B(x){Ge.equals(x)===!1&&(i.scissor(x.x,x.y,x.z,x.w),Ge.copy(x))}function Y(x){ct.equals(x)===!1&&(i.viewport(x.x,x.y,x.z,x.w),ct.copy(x))}function ne(x,C){let D=u.get(C);D===void 0&&(D=new WeakMap,u.set(C,D));let U=D.get(x);U===void 0&&(U=i.getUniformBlockIndex(C,x.name),D.set(x,U))}function J(x,C){const U=u.get(C).get(x);h.get(C)!==U&&(i.uniformBlockBinding(C,U,x.__bindingPointIndex),h.set(C,U))}function g(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},Ce=null,Ue={},l={},f=new WeakMap,d=[],p=null,_=!1,v=null,m=null,S=null,b=null,y=null,N=null,L=null,q=new zt(0,0,0),z=0,T=!1,w=null,j=null,ie=null,re=null,he=null,Ge.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:ze,bindFramebuffer:_e,drawBuffers:Pe,useProgram:dt,setBlending:Ne,setMaterial:Ee,setFlipSided:we,setCullFace:De,setLineWidth:Fe,setPolygonOffset:Ve,setScissorTest:Je,activeTexture:Rt,bindTexture:Pt,unbindTexture:k,compressedTexImage2D:A,compressedTexImage3D:fe,texImage2D:F,texImage3D:R,updateUBOMapping:ne,uniformBlockBinding:J,texStorage2D:ye,texStorage3D:E,texSubImage2D:V,texSubImage3D:me,compressedTexSubImage2D:se,compressedTexSubImage3D:ke,scissor:B,viewport:Y,reset:g}}function c2(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ye,c=new WeakMap;let l;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(k,A){return d?new OffscreenCanvas(k,A):Ka("canvas")}function _(k,A,fe){let V=1;const me=Pt(k);if((me.width>fe||me.height>fe)&&(V=fe/Math.max(me.width,me.height)),V<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const se=Math.floor(V*me.width),ke=Math.floor(V*me.height);l===void 0&&(l=p(se,ke));const ye=A?p(se,ke):l;return ye.width=se,ye.height=ke,ye.getContext("2d").drawImage(k,0,0,se,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+se+"x"+ke+")."),ye}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),k;return k}function v(k){return k.generateMipmaps}function m(k){i.generateMipmap(k)}function S(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(k,A,fe,V,me=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let se=A;if(A===i.RED&&(fe===i.FLOAT&&(se=i.R32F),fe===i.HALF_FLOAT&&(se=i.R16F),fe===i.UNSIGNED_BYTE&&(se=i.R8)),A===i.RED_INTEGER&&(fe===i.UNSIGNED_BYTE&&(se=i.R8UI),fe===i.UNSIGNED_SHORT&&(se=i.R16UI),fe===i.UNSIGNED_INT&&(se=i.R32UI),fe===i.BYTE&&(se=i.R8I),fe===i.SHORT&&(se=i.R16I),fe===i.INT&&(se=i.R32I)),A===i.RG&&(fe===i.FLOAT&&(se=i.RG32F),fe===i.HALF_FLOAT&&(se=i.RG16F),fe===i.UNSIGNED_BYTE&&(se=i.RG8)),A===i.RG_INTEGER&&(fe===i.UNSIGNED_BYTE&&(se=i.RG8UI),fe===i.UNSIGNED_SHORT&&(se=i.RG16UI),fe===i.UNSIGNED_INT&&(se=i.RG32UI),fe===i.BYTE&&(se=i.RG8I),fe===i.SHORT&&(se=i.RG16I),fe===i.INT&&(se=i.RG32I)),A===i.RGB_INTEGER&&(fe===i.UNSIGNED_BYTE&&(se=i.RGB8UI),fe===i.UNSIGNED_SHORT&&(se=i.RGB16UI),fe===i.UNSIGNED_INT&&(se=i.RGB32UI),fe===i.BYTE&&(se=i.RGB8I),fe===i.SHORT&&(se=i.RGB16I),fe===i.INT&&(se=i.RGB32I)),A===i.RGBA_INTEGER&&(fe===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),fe===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),fe===i.UNSIGNED_INT&&(se=i.RGBA32UI),fe===i.BYTE&&(se=i.RGBA8I),fe===i.SHORT&&(se=i.RGBA16I),fe===i.INT&&(se=i.RGBA32I)),A===i.RGB&&(fe===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),fe===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),A===i.RGBA){const ke=me?$r:on.getTransfer(V);fe===i.FLOAT&&(se=i.RGBA32F),fe===i.HALF_FLOAT&&(se=i.RGBA16F),fe===i.UNSIGNED_BYTE&&(se=ke===dn?i.SRGB8_ALPHA8:i.RGBA8),fe===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),fe===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function y(k,A){let fe;return k?A===null||A===vs||A===Os?fe=i.DEPTH24_STENCIL8:A===Si?fe=i.DEPTH32F_STENCIL8:A===gr&&(fe=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===vs||A===Os?fe=i.DEPTH_COMPONENT24:A===Si?fe=i.DEPTH_COMPONENT32F:A===gr&&(fe=i.DEPTH_COMPONENT16),fe}function N(k,A){return v(k)===!0||k.isFramebufferTexture&&k.minFilter!==$n&&k.minFilter!==mi?Math.log2(Math.max(A.width,A.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?A.mipmaps.length:1}function L(k){const A=k.target;A.removeEventListener("dispose",L),z(A),A.isVideoTexture&&c.delete(A)}function q(k){const A=k.target;A.removeEventListener("dispose",q),w(A)}function z(k){const A=n.get(k);if(A.__webglInit===void 0)return;const fe=k.source,V=f.get(fe);if(V){const me=V[A.__cacheKey];me.usedTimes--,me.usedTimes===0&&T(k),Object.keys(V).length===0&&f.delete(fe)}n.remove(k)}function T(k){const A=n.get(k);i.deleteTexture(A.__webglTexture);const fe=k.source,V=f.get(fe);delete V[A.__cacheKey],o.memory.textures--}function w(k){const A=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(A.__webglFramebuffer[V]))for(let me=0;me<A.__webglFramebuffer[V].length;me++)i.deleteFramebuffer(A.__webglFramebuffer[V][me]);else i.deleteFramebuffer(A.__webglFramebuffer[V]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[V])}else{if(Array.isArray(A.__webglFramebuffer))for(let V=0;V<A.__webglFramebuffer.length;V++)i.deleteFramebuffer(A.__webglFramebuffer[V]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let V=0;V<A.__webglColorRenderbuffer.length;V++)A.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[V]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const fe=k.textures;for(let V=0,me=fe.length;V<me;V++){const se=n.get(fe[V]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(fe[V])}n.remove(k)}let j=0;function ie(){j=0}function re(){const k=j;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),j+=1,k}function he(k){const A=[];return A.push(k.wrapS),A.push(k.wrapT),A.push(k.wrapR||0),A.push(k.magFilter),A.push(k.minFilter),A.push(k.anisotropy),A.push(k.internalFormat),A.push(k.format),A.push(k.type),A.push(k.generateMipmaps),A.push(k.premultiplyAlpha),A.push(k.flipY),A.push(k.unpackAlignment),A.push(k.colorSpace),A.join()}function oe(k,A){const fe=n.get(k);if(k.isVideoTexture&&Je(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&fe.__version!==k.version){const V=k.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(fe,k,A);return}}else k.isExternalTexture&&(fe.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture,i.TEXTURE0+A)}function xe(k,A){const fe=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&fe.__version!==k.version){ae(fe,k,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,fe.__webglTexture,i.TEXTURE0+A)}function Be(k,A){const fe=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&fe.__version!==k.version){ae(fe,k,A);return}t.bindTexture(i.TEXTURE_3D,fe.__webglTexture,i.TEXTURE0+A)}function de(k,A){const fe=n.get(k);if(k.version>0&&fe.__version!==k.version){le(fe,k,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture,i.TEXTURE0+A)}const Ce={[Jn]:i.REPEAT,[xs]:i.CLAMP_TO_EDGE,[ya]:i.MIRRORED_REPEAT},Ue={[$n]:i.NEAREST,[nf]:i.NEAREST_MIPMAP_NEAREST,[kr]:i.NEAREST_MIPMAP_LINEAR,[mi]:i.LINEAR,[ra]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},Ze={[af]:i.NEVER,[df]:i.ALWAYS,[cf]:i.LESS,[Zl]:i.LEQUAL,[lf]:i.EQUAL,[ff]:i.GEQUAL,[uf]:i.GREATER,[hf]:i.NOTEQUAL};function Le(k,A){if(A.type===Si&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===mi||A.magFilter===ra||A.magFilter===kr||A.magFilter===ts||A.minFilter===mi||A.minFilter===ra||A.minFilter===kr||A.minFilter===ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,Ce[A.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,Ce[A.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,Ce[A.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,Ue[A.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,Ue[A.minFilter]),A.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,Ze[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===$n||A.minFilter!==kr&&A.minFilter!==ts||A.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const fe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ge(k,A){let fe=!1;k.__webglInit===void 0&&(k.__webglInit=!0,A.addEventListener("dispose",L));const V=A.source;let me=f.get(V);me===void 0&&(me={},f.set(V,me));const se=he(A);if(se!==k.__cacheKey){me[se]===void 0&&(me[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,fe=!0),me[se].usedTimes++;const ke=me[k.__cacheKey];ke!==void 0&&(me[k.__cacheKey].usedTimes--,ke.usedTimes===0&&T(A)),k.__cacheKey=se,k.__webglTexture=me[se].texture}return fe}function ct(k,A,fe){return Math.floor(Math.floor(k/fe)/A)}function Ie(k,A,fe,V){const se=k.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,fe,V,A.data);else{se.sort((R,B)=>R.start-B.start);let ke=0;for(let R=1;R<se.length;R++){const B=se[ke],Y=se[R],ne=B.start+B.count,J=ct(Y.start,A.width,4),g=ct(B.start,A.width,4);Y.start<=ne+1&&J===g&&ct(Y.start+Y.count-1,A.width,4)===J?B.count=Math.max(B.count,Y.start+Y.count-B.start):(++ke,se[ke]=Y)}se.length=ke+1;const ye=i.getParameter(i.UNPACK_ROW_LENGTH),E=i.getParameter(i.UNPACK_SKIP_PIXELS),F=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let R=0,B=se.length;R<B;R++){const Y=se[R],ne=Math.floor(Y.start/4),J=Math.ceil(Y.count/4),g=ne%A.width,x=Math.floor(ne/A.width),C=J,D=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,g),i.pixelStorei(i.UNPACK_SKIP_ROWS,x),t.texSubImage2D(i.TEXTURE_2D,0,g,x,C,D,fe,V,A.data)}k.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ye),i.pixelStorei(i.UNPACK_SKIP_PIXELS,E),i.pixelStorei(i.UNPACK_SKIP_ROWS,F)}}function ae(k,A,fe){let V=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(V=i.TEXTURE_3D);const me=Ge(k,A),se=A.source;t.bindTexture(V,k.__webglTexture,i.TEXTURE0+fe);const ke=n.get(se);if(se.version!==ke.__version||me===!0){t.activeTexture(i.TEXTURE0+fe);const ye=on.getPrimaries(on.workingColorSpace),E=A.colorSpace===es?null:on.getPrimaries(A.colorSpace),F=A.colorSpace===es||ye===E?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,F);let R=_(A.image,!1,s.maxTextureSize);R=Rt(A,R);const B=r.convert(A.format,A.colorSpace),Y=r.convert(A.type);let ne=b(A.internalFormat,B,Y,A.colorSpace,A.isVideoTexture);Le(V,A);let J;const g=A.mipmaps,x=A.isVideoTexture!==!0,C=ke.__version===void 0||me===!0,D=se.dataReady,U=N(A,R);if(A.isDepthTexture)ne=y(A.format===Bs,A.type),C&&(x?t.texStorage2D(i.TEXTURE_2D,1,ne,R.width,R.height):t.texImage2D(i.TEXTURE_2D,0,ne,R.width,R.height,0,B,Y,null));else if(A.isDataTexture)if(g.length>0){x&&C&&t.texStorage2D(i.TEXTURE_2D,U,ne,g[0].width,g[0].height);for(let I=0,W=g.length;I<W;I++)J=g[I],x?D&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,J.width,J.height,B,Y,J.data):t.texImage2D(i.TEXTURE_2D,I,ne,J.width,J.height,0,B,Y,J.data);A.generateMipmaps=!1}else x?(C&&t.texStorage2D(i.TEXTURE_2D,U,ne,R.width,R.height),D&&Ie(A,R,B,Y)):t.texImage2D(i.TEXTURE_2D,0,ne,R.width,R.height,0,B,Y,R.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){x&&C&&t.texStorage3D(i.TEXTURE_2D_ARRAY,U,ne,g[0].width,g[0].height,R.depth);for(let I=0,W=g.length;I<W;I++)if(J=g[I],A.format!==oi)if(B!==null)if(x){if(D)if(A.layerUpdates.size>0){const ee=sh(J.width,J.height,A.format,A.type);for(const G of A.layerUpdates){const ve=J.data.subarray(G*ee/J.data.BYTES_PER_ELEMENT,(G+1)*ee/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,G,J.width,J.height,1,B,ve)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,0,J.width,J.height,R.depth,B,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,I,ne,J.width,J.height,R.depth,0,J.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else x?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,0,J.width,J.height,R.depth,B,Y,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,I,ne,J.width,J.height,R.depth,0,B,Y,J.data)}else{x&&C&&t.texStorage2D(i.TEXTURE_2D,U,ne,g[0].width,g[0].height);for(let I=0,W=g.length;I<W;I++)J=g[I],A.format!==oi?B!==null?x?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,I,0,0,J.width,J.height,B,J.data):t.compressedTexImage2D(i.TEXTURE_2D,I,ne,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):x?D&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,J.width,J.height,B,Y,J.data):t.texImage2D(i.TEXTURE_2D,I,ne,J.width,J.height,0,B,Y,J.data)}else if(A.isDataArrayTexture)if(x){if(C&&t.texStorage3D(i.TEXTURE_2D_ARRAY,U,ne,R.width,R.height,R.depth),D)if(A.layerUpdates.size>0){const I=sh(R.width,R.height,A.format,A.type);for(const W of A.layerUpdates){const ee=R.data.subarray(W*I/R.data.BYTES_PER_ELEMENT,(W+1)*I/R.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,W,R.width,R.height,1,B,Y,ee)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,R.width,R.height,R.depth,B,Y,R.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,R.width,R.height,R.depth,0,B,Y,R.data);else if(A.isData3DTexture)x?(C&&t.texStorage3D(i.TEXTURE_3D,U,ne,R.width,R.height,R.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,R.width,R.height,R.depth,B,Y,R.data)):t.texImage3D(i.TEXTURE_3D,0,ne,R.width,R.height,R.depth,0,B,Y,R.data);else if(A.isFramebufferTexture){if(C)if(x)t.texStorage2D(i.TEXTURE_2D,U,ne,R.width,R.height);else{let I=R.width,W=R.height;for(let ee=0;ee<U;ee++)t.texImage2D(i.TEXTURE_2D,ee,ne,I,W,0,B,Y,null),I>>=1,W>>=1}}else if(g.length>0){if(x&&C){const I=Pt(g[0]);t.texStorage2D(i.TEXTURE_2D,U,ne,I.width,I.height)}for(let I=0,W=g.length;I<W;I++)J=g[I],x?D&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,B,Y,J):t.texImage2D(i.TEXTURE_2D,I,ne,B,Y,J);A.generateMipmaps=!1}else if(x){if(C){const I=Pt(R);t.texStorage2D(i.TEXTURE_2D,U,ne,I.width,I.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,B,Y,R)}else t.texImage2D(i.TEXTURE_2D,0,ne,B,Y,R);v(A)&&m(V),ke.__version=se.version,A.onUpdate&&A.onUpdate(A)}k.__version=A.version}function le(k,A,fe){if(A.image.length!==6)return;const V=Ge(k,A),me=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+fe);const se=n.get(me);if(me.version!==se.__version||V===!0){t.activeTexture(i.TEXTURE0+fe);const ke=on.getPrimaries(on.workingColorSpace),ye=A.colorSpace===es?null:on.getPrimaries(A.colorSpace),E=A.colorSpace===es||ke===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,E);const F=A.isCompressedTexture||A.image[0].isCompressedTexture,R=A.image[0]&&A.image[0].isDataTexture,B=[];for(let W=0;W<6;W++)!F&&!R?B[W]=_(A.image[W],!0,s.maxCubemapSize):B[W]=R?A.image[W].image:A.image[W],B[W]=Rt(A,B[W]);const Y=B[0],ne=r.convert(A.format,A.colorSpace),J=r.convert(A.type),g=b(A.internalFormat,ne,J,A.colorSpace),x=A.isVideoTexture!==!0,C=se.__version===void 0||V===!0,D=me.dataReady;let U=N(A,Y);Le(i.TEXTURE_CUBE_MAP,A);let I;if(F){x&&C&&t.texStorage2D(i.TEXTURE_CUBE_MAP,U,g,Y.width,Y.height);for(let W=0;W<6;W++){I=B[W].mipmaps;for(let ee=0;ee<I.length;ee++){const G=I[ee];A.format!==oi?ne!==null?x?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ee,0,0,G.width,G.height,ne,G.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ee,g,G.width,G.height,0,G.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):x?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ee,0,0,G.width,G.height,ne,J,G.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ee,g,G.width,G.height,0,ne,J,G.data)}}}else{if(I=A.mipmaps,x&&C){I.length>0&&U++;const W=Pt(B[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,U,g,W.width,W.height)}for(let W=0;W<6;W++)if(R){x?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,B[W].width,B[W].height,ne,J,B[W].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,g,B[W].width,B[W].height,0,ne,J,B[W].data);for(let ee=0;ee<I.length;ee++){const ve=I[ee].image[W].image;x?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ee+1,0,0,ve.width,ve.height,ne,J,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ee+1,g,ve.width,ve.height,0,ne,J,ve.data)}}else{x?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,ne,J,B[W]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,g,ne,J,B[W]);for(let ee=0;ee<I.length;ee++){const G=I[ee];x?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ee+1,0,0,ne,J,G.image[W]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ee+1,g,ne,J,G.image[W])}}}v(A)&&m(i.TEXTURE_CUBE_MAP),se.__version=me.version,A.onUpdate&&A.onUpdate(A)}k.__version=A.version}function ze(k,A,fe,V,me,se){const ke=r.convert(fe.format,fe.colorSpace),ye=r.convert(fe.type),E=b(fe.internalFormat,ke,ye,fe.colorSpace),F=n.get(A),R=n.get(fe);if(R.__renderTarget=A,!F.__hasExternalTextures){const B=Math.max(1,A.width>>se),Y=Math.max(1,A.height>>se);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,se,E,B,Y,A.depth,0,ke,ye,null):t.texImage2D(me,se,E,B,Y,0,ke,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),Ve(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,me,R.__webglTexture,0,Fe(A)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,me,R.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(k,A,fe){if(i.bindRenderbuffer(i.RENDERBUFFER,k),A.depthBuffer){const V=A.depthTexture,me=V&&V.isDepthTexture?V.type:null,se=y(A.stencilBuffer,me),ke=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=Fe(A);Ve(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,se,A.width,A.height):fe?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,se,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,se,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ke,i.RENDERBUFFER,k)}else{const V=A.textures;for(let me=0;me<V.length;me++){const se=V[me],ke=r.convert(se.format,se.colorSpace),ye=r.convert(se.type),E=b(se.internalFormat,ke,ye,se.colorSpace),F=Fe(A);fe&&Ve(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,F,E,A.width,A.height):Ve(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,F,E,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,E,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(k,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=n.get(A.depthTexture);V.__renderTarget=A,(!V.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),oe(A.depthTexture,0);const me=V.__webglTexture,se=Fe(A);if(A.depthTexture.format===xr)Ve(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(A.depthTexture.format===Bs)Ve(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function dt(k){const A=n.get(k),fe=k.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==k.depthTexture){const V=k.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),V){const me=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,V.removeEventListener("dispose",me)};V.addEventListener("dispose",me),A.__depthDisposeCallback=me}A.__boundDepthTexture=V}if(k.depthTexture&&!A.__autoAllocateDepthBuffer){if(fe)throw new Error("target.depthTexture not supported in Cube render targets");const V=k.texture.mipmaps;V&&V.length>0?Pe(A.__webglFramebuffer[0],k):Pe(A.__webglFramebuffer,k)}else if(fe){A.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[V]),A.__webglDepthbuffer[V]===void 0)A.__webglDepthbuffer[V]=i.createRenderbuffer(),_e(A.__webglDepthbuffer[V],k,!1);else{const me=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=A.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,se)}}else{const V=k.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),_e(A.__webglDepthbuffer,k,!1);else{const me=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(k,A,fe){const V=n.get(k);A!==void 0&&ze(V.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),fe!==void 0&&dt(k)}function Z(k){const A=k.texture,fe=n.get(k),V=n.get(A);k.addEventListener("dispose",q);const me=k.textures,se=k.isWebGLCubeRenderTarget===!0,ke=me.length>1;if(ke||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=A.version,o.memory.textures++),se){fe.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(A.mipmaps&&A.mipmaps.length>0){fe.__webglFramebuffer[ye]=[];for(let E=0;E<A.mipmaps.length;E++)fe.__webglFramebuffer[ye][E]=i.createFramebuffer()}else fe.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){fe.__webglFramebuffer=[];for(let ye=0;ye<A.mipmaps.length;ye++)fe.__webglFramebuffer[ye]=i.createFramebuffer()}else fe.__webglFramebuffer=i.createFramebuffer();if(ke)for(let ye=0,E=me.length;ye<E;ye++){const F=n.get(me[ye]);F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&Ve(k)===!1){fe.__webglMultisampledFramebuffer=i.createFramebuffer(),fe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer);for(let ye=0;ye<me.length;ye++){const E=me[ye];fe.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,fe.__webglColorRenderbuffer[ye]);const F=r.convert(E.format,E.colorSpace),R=r.convert(E.type),B=b(E.internalFormat,F,R,E.colorSpace,k.isXRRenderTarget===!0),Y=Fe(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,B,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(fe.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(fe.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),Le(i.TEXTURE_CUBE_MAP,A);for(let ye=0;ye<6;ye++)if(A.mipmaps&&A.mipmaps.length>0)for(let E=0;E<A.mipmaps.length;E++)ze(fe.__webglFramebuffer[ye][E],k,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,E);else ze(fe.__webglFramebuffer[ye],k,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);v(A)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let ye=0,E=me.length;ye<E;ye++){const F=me[ye],R=n.get(F);let B=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(B=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,R.__webglTexture),Le(B,F),ze(fe.__webglFramebuffer,k,F,i.COLOR_ATTACHMENT0+ye,B,0),v(F)&&m(B)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ye=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,V.__webglTexture),Le(ye,A),A.mipmaps&&A.mipmaps.length>0)for(let E=0;E<A.mipmaps.length;E++)ze(fe.__webglFramebuffer[E],k,A,i.COLOR_ATTACHMENT0,ye,E);else ze(fe.__webglFramebuffer,k,A,i.COLOR_ATTACHMENT0,ye,0);v(A)&&m(ye),t.unbindTexture()}k.depthBuffer&&dt(k)}function Ne(k){const A=k.textures;for(let fe=0,V=A.length;fe<V;fe++){const me=A[fe];if(v(me)){const se=S(k),ke=n.get(me).__webglTexture;t.bindTexture(se,ke),m(se),t.unbindTexture()}}}const Ee=[],we=[];function De(k){if(k.samples>0){if(Ve(k)===!1){const A=k.textures,fe=k.width,V=k.height;let me=i.COLOR_BUFFER_BIT;const se=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=n.get(k),ye=A.length>1;if(ye)for(let F=0;F<A.length;F++)t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);const E=k.texture.mipmaps;E&&E.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let F=0;F<A.length;F++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ke.__webglColorRenderbuffer[F]);const R=n.get(A[F]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,fe,V,0,0,fe,V,me,i.NEAREST),h===!0&&(Ee.length=0,we.length=0,Ee.push(i.COLOR_ATTACHMENT0+F),k.depthBuffer&&k.resolveDepthBuffer===!1&&(Ee.push(se),we.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,we)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let F=0;F<A.length;F++){t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,ke.__webglColorRenderbuffer[F]);const R=n.get(A[F]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.TEXTURE_2D,R,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&h){const A=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Fe(k){return Math.min(s.maxSamples,k.samples)}function Ve(k){const A=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Je(k){const A=o.render.frame;c.get(k)!==A&&(c.set(k,A),k.update())}function Rt(k,A){const fe=k.colorSpace,V=k.format,me=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||fe!==_s&&fe!==es&&(on.getTransfer(fe)===dn?(V!==oi||me!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",fe)),A}function Pt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(u.width=k.naturalWidth||k.width,u.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(u.width=k.displayWidth,u.height=k.displayHeight):(u.width=k.width,u.height=k.height),u}this.allocateTextureUnit=re,this.resetTextureUnits=ie,this.setTexture2D=oe,this.setTexture2DArray=xe,this.setTexture3D=Be,this.setTextureCube=de,this.rebindTextures=Nt,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=Ve}function $f(i,e){function t(n,s=es){let r;const o=on.getTransfer(s);if(n===yi)return i.UNSIGNED_BYTE;if(n===uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gl)return i.BYTE;if(n===Hl)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===lc)return i.INT;if(n===vs)return i.UNSIGNED_INT;if(n===Si)return i.FLOAT;if(n===gi)return i.HALF_FLOAT;if(n===ql)return i.ALPHA;if(n===jl)return i.RGB;if(n===oi)return i.RGBA;if(n===xr)return i.DEPTH_COMPONENT;if(n===Bs)return i.DEPTH_STENCIL;if(n===fc)return i.RED;if(n===dc)return i.RED_INTEGER;if(n===Yl)return i.RG;if(n===pc)return i.RG_INTEGER;if(n===mc)return i.RGBA_INTEGER;if(n===Hr||n===Wr||n===Xr||n===qr)if(o===dn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ba||n===Ea||n===Ta||n===wa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Aa||n===Ra||n===Ca)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Aa||n===Ra)return o===dn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ca)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pa||n===Da||n===Ia||n===La||n===za||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===ka||n===Va||n===Ga||n===Ha)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pa)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Da)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ia)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===La)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===za)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ua)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Na)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fa)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oa)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ba)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ka)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Va)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ga)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ha)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wa||n===Xa||n===qa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wa)return o===dn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ja||n===Ya||n===Za||n===Ja)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ya)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const l2=`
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

}`;class h2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new su(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new An({vertexShader:l2,fragmentShader:u2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class f2 extends Ms{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",h=1,u=null,c=null,l=null,f=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",v=new h2,m={},S=t.getContextAttributes();let b=null,y=null;const N=[],L=[],q=new Ye;let z=null;const T=new pi;T.viewport=new xn;const w=new pi;w.viewport=new xn;const j=[T,w],ie=new Wf;let re=null,he=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let le=N[ae];return le===void 0&&(le=new oa,N[ae]=le),le.getTargetRaySpace()},this.getControllerGrip=function(ae){let le=N[ae];return le===void 0&&(le=new oa,N[ae]=le),le.getGripSpace()},this.getHand=function(ae){let le=N[ae];return le===void 0&&(le=new oa,N[ae]=le),le.getHandSpace()};function oe(ae){const le=L.indexOf(ae.inputSource);if(le===-1)return;const ze=N[le];ze!==void 0&&(ze.update(ae.inputSource,ae.frame,u||o),ze.dispatchEvent({type:ae.type,data:ae.inputSource}))}function xe(){s.removeEventListener("select",oe),s.removeEventListener("selectstart",oe),s.removeEventListener("selectend",oe),s.removeEventListener("squeeze",oe),s.removeEventListener("squeezestart",oe),s.removeEventListener("squeezeend",oe),s.removeEventListener("end",xe),s.removeEventListener("inputsourceschange",Be);for(let ae=0;ae<N.length;ae++){const le=L[ae];le!==null&&(L[ae]=null,N[ae].disconnect(le))}re=null,he=null,v.reset();for(const ae in m)delete m[ae];e.setRenderTarget(b),d=null,f=null,l=null,s=null,y=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(z),e.setSize(q.width,q.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){a=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(ae){u=ae},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return l===null&&_&&(l=new XRWebGLBinding(s,t)),l},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",oe),s.addEventListener("selectstart",oe),s.addEventListener("selectend",oe),s.addEventListener("squeeze",oe),s.addEventListener("squeezestart",oe),s.addEventListener("squeezeend",oe),s.addEventListener("end",xe),s.addEventListener("inputsourceschange",Be),S.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(q),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ze=null,_e=null,Pe=null;S.depth&&(Pe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ze=S.stencil?Bs:xr,_e=S.stencil?Os:vs);const dt={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};l=this.getBinding(),f=l.createProjectionLayer(dt),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new ti(f.textureWidth,f.textureHeight,{format:oi,type:yi,depthTexture:new Mc(f.textureWidth,f.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ze={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ze),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ti(d.framebufferWidth,d.framebufferHeight,{format:oi,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),u=null,o=await s.requestReferenceSpace(a),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Be(ae){for(let le=0;le<ae.removed.length;le++){const ze=ae.removed[le],_e=L.indexOf(ze);_e>=0&&(L[_e]=null,N[_e].disconnect(ze))}for(let le=0;le<ae.added.length;le++){const ze=ae.added[le];let _e=L.indexOf(ze);if(_e===-1){for(let dt=0;dt<N.length;dt++)if(dt>=L.length){L.push(ze),_e=dt;break}else if(L[dt]===null){L[dt]=ze,_e=dt;break}if(_e===-1)break}const Pe=N[_e];Pe&&Pe.connect(ze)}}const de=new $,Ce=new $;function Ue(ae,le,ze){de.setFromMatrixPosition(le.matrixWorld),Ce.setFromMatrixPosition(ze.matrixWorld);const _e=de.distanceTo(Ce),Pe=le.projectionMatrix.elements,dt=ze.projectionMatrix.elements,Nt=Pe[14]/(Pe[10]-1),Z=Pe[14]/(Pe[10]+1),Ne=(Pe[9]+1)/Pe[5],Ee=(Pe[9]-1)/Pe[5],we=(Pe[8]-1)/Pe[0],De=(dt[8]+1)/dt[0],Fe=Nt*we,Ve=Nt*De,Je=_e/(-we+De),Rt=Je*-we;if(le.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX(Rt),ae.translateZ(Je),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert(),Pe[10]===-1)ae.projectionMatrix.copy(le.projectionMatrix),ae.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{const Pt=Nt+Je,k=Z+Je,A=Fe-Rt,fe=Ve+(_e-Rt),V=Ne*Z/k*Pt,me=Ee*Z/k*Pt;ae.projectionMatrix.makePerspective(A,fe,V,me,Pt,k),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}}function Ze(ae,le){le===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(le.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let le=ae.near,ze=ae.far;v.texture!==null&&(v.depthNear>0&&(le=v.depthNear),v.depthFar>0&&(ze=v.depthFar)),ie.near=w.near=T.near=le,ie.far=w.far=T.far=ze,(re!==ie.near||he!==ie.far)&&(s.updateRenderState({depthNear:ie.near,depthFar:ie.far}),re=ie.near,he=ie.far),ie.layers.mask=ae.layers.mask|6,T.layers.mask=ie.layers.mask&3,w.layers.mask=ie.layers.mask&5;const _e=ae.parent,Pe=ie.cameras;Ze(ie,_e);for(let dt=0;dt<Pe.length;dt++)Ze(Pe[dt],_e);Pe.length===2?Ue(ie,T,w):ie.projectionMatrix.copy(T.projectionMatrix),Le(ae,ie,_e)};function Le(ae,le,ze){ze===null?ae.matrix.copy(le.matrixWorld):(ae.matrix.copy(ze.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(le.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(le.projectionMatrix),ae.projectionMatrixInverse.copy(le.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=Qr*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return ie},this.getFoveation=function(){if(!(f===null&&d===null))return h},this.setFoveation=function(ae){h=ae,f!==null&&(f.fixedFoveation=ae),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ae)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(ie)},this.getCameraTexture=function(ae){return m[ae]};let Ge=null;function ct(ae,le){if(c=le.getViewerPose(u||o),p=le,c!==null){const ze=c.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let _e=!1;ze.length!==ie.cameras.length&&(ie.cameras.length=0,_e=!0);for(let Z=0;Z<ze.length;Z++){const Ne=ze[Z];let Ee=null;if(d!==null)Ee=d.getViewport(Ne);else{const De=l.getViewSubImage(f,Ne);Ee=De.viewport,Z===0&&(e.setRenderTargetTextures(y,De.colorTexture,De.depthStencilTexture),e.setRenderTarget(y))}let we=j[Z];we===void 0&&(we=new pi,we.layers.enable(Z),we.viewport=new xn,j[Z]=we),we.matrix.fromArray(Ne.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Ne.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),Z===0&&(ie.matrix.copy(we.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale)),_e===!0&&ie.cameras.push(we)}const Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){l=n.getBinding();const Z=l.getDepthInformation(ze[0]);Z&&Z.isValid&&Z.texture&&v.init(Z,s.renderState)}if(Pe&&Pe.includes("camera-access")&&_){e.state.unbindTexture(),l=n.getBinding();for(let Z=0;Z<ze.length;Z++){const Ne=ze[Z].camera;if(Ne){let Ee=m[Ne];Ee||(Ee=new su,m[Ne]=Ee);const we=l.getCameraImage(Ne);Ee.sourceTexture=we}}}}for(let ze=0;ze<N.length;ze++){const _e=L[ze],Pe=N[ze];_e!==null&&Pe!==void 0&&Pe.update(_e,le,u||o)}Ge&&Ge(ae,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),p=null}const Ie=new qf;Ie.setAnimationLoop(ct),this.setAnimationLoop=function(ae){Ge=ae},this.dispose=function(){}}}const As=new bi,d2=new sn;function p2(i,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function n(v,m){m.color.getRGB(v.fogColor.value,Sf(i)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,S,b,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),l(v,m)):m.isMeshPhongMaterial?(r(v,m),c(v,m)):m.isMeshStandardMaterial?(r(v,m),f(v,m),m.isMeshPhysicalMaterial&&d(v,m,y)):m.isMeshMatcapMaterial?(r(v,m),p(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),_(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(o(v,m),m.isLineDashedMaterial&&a(v,m)):m.isPointsMaterial?h(v,m,S,b):m.isSpriteMaterial?u(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===Wn&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===Wn&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);const S=e.get(m),b=S.envMap,y=S.envMapRotation;b&&(v.envMap.value=b,As.copy(y),As.x*=-1,As.y*=-1,As.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),v.envMapRotation.value.setFromMatrix4(d2.makeRotationFromEuler(As)),v.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function o(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function a(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function h(v,m,S,b){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*S,v.scale.value=b*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function u(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function l(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function f(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function d(v,m,S){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wn&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=S.texture,v.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function p(v,m){m.matcap&&(v.matcap.value=m.matcap)}function _(v,m){const S=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(S.matrixWorld),v.nearDistance.value=S.shadow.camera.near,v.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function m2(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(S,b){const y=b.program;n.uniformBlockBinding(S,y)}function u(S,b){let y=s[S.id];y===void 0&&(p(S),y=c(S),s[S.id]=y,S.addEventListener("dispose",v));const N=b.program;n.updateUBOMapping(S,N);const L=e.render.frame;r[S.id]!==L&&(f(S),r[S.id]=L)}function c(S){const b=l();S.__bindingPointIndex=b;const y=i.createBuffer(),N=S.__size,L=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,N,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function l(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const b=s[S.id],y=S.uniforms,N=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let L=0,q=y.length;L<q;L++){const z=Array.isArray(y[L])?y[L]:[y[L]];for(let T=0,w=z.length;T<w;T++){const j=z[T];if(d(j,L,T,N)===!0){const ie=j.__offset,re=Array.isArray(j.value)?j.value:[j.value];let he=0;for(let oe=0;oe<re.length;oe++){const xe=re[oe],Be=_(xe);typeof xe=="number"||typeof xe=="boolean"?(j.__data[0]=xe,i.bufferSubData(i.UNIFORM_BUFFER,ie+he,j.__data)):xe.isMatrix3?(j.__data[0]=xe.elements[0],j.__data[1]=xe.elements[1],j.__data[2]=xe.elements[2],j.__data[3]=0,j.__data[4]=xe.elements[3],j.__data[5]=xe.elements[4],j.__data[6]=xe.elements[5],j.__data[7]=0,j.__data[8]=xe.elements[6],j.__data[9]=xe.elements[7],j.__data[10]=xe.elements[8],j.__data[11]=0):(xe.toArray(j.__data,he),he+=Be.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,ie,j.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,b,y,N){const L=S.value,q=b+"_"+y;if(N[q]===void 0)return typeof L=="number"||typeof L=="boolean"?N[q]=L:N[q]=L.clone(),!0;{const z=N[q];if(typeof L=="number"||typeof L=="boolean"){if(z!==L)return N[q]=L,!0}else if(z.equals(L)===!1)return z.copy(L),!0}return!1}function p(S){const b=S.uniforms;let y=0;const N=16;for(let q=0,z=b.length;q<z;q++){const T=Array.isArray(b[q])?b[q]:[b[q]];for(let w=0,j=T.length;w<j;w++){const ie=T[w],re=Array.isArray(ie.value)?ie.value:[ie.value];for(let he=0,oe=re.length;he<oe;he++){const xe=re[he],Be=_(xe),de=y%N,Ce=de%Be.boundary,Ue=de+Ce;y+=Ce,Ue!==0&&N-Ue<Be.storage&&(y+=N-Ue),ie.__data=new Float32Array(Be.storage/Float32Array.BYTES_PER_ELEMENT),ie.__offset=y,y+=Be.storage}}}const L=y%N;return L>0&&(y+=N-L),S.__size=y,S.__cache={},this}function _(S){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function v(S){const b=S.target;b.removeEventListener("dispose",v);const y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(const S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:h,update:u,dispose:m}}class g2{constructor(e={}){const{canvas:t=gf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),_=new Int32Array(4);let v=null,m=null;const S=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let N=!1;this._outputColorSpace=hn;let L=0,q=0,z=null,T=-1,w=null;const j=new xn,ie=new xn;let re=null;const he=new zt(0);let oe=0,xe=t.width,Be=t.height,de=1,Ce=null,Ue=null;const Ze=new xn(0,0,xe,Be),Le=new xn(0,0,xe,Be);let Ge=!1;const ct=new _c;let Ie=!1,ae=!1;const le=new sn,ze=new $,_e=new xn,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dt=!1;function Nt(){return z===null?de:1}let Z=n;function Ne(M,P){return t.getContext(M,P)}try{const M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",D,!1),t.addEventListener("webglcontextrestored",U,!1),t.addEventListener("webglcontextcreationerror",I,!1),Z===null){const P="webgl2";if(Z=Ne(P,M),Z===null)throw Ne(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Ee,we,De,Fe,Ve,Je,Rt,Pt,k,A,fe,V,me,se,ke,ye,E,F,R,B,Y,ne,J,g;function x(){Ee=new A1(Z),Ee.init(),ne=new $f(Z,Ee),we=new M1(Z,Ee,e,ne),De=new a2(Z,Ee),we.reversedDepthBuffer&&f&&De.buffers.depth.setReversed(!0),Fe=new P1(Z),Ve=new Yg,Je=new c2(Z,Ee,De,Ve,we,ne,Fe),Rt=new y1(y),Pt=new w1(y),k=new Np(Z),J=new v1(Z,k),A=new R1(Z,k,Fe,J),fe=new I1(Z,A,k,Fe),R=new D1(Z,we,Je),ye=new S1(Ve),V=new jg(y,Rt,Pt,Ee,we,J,ye),me=new p2(y,Ve),se=new Jg,ke=new n2(Ee),F=new x1(y,Rt,Pt,De,fe,d,h),E=new r2(y,fe,we),g=new m2(Z,Fe,we,De),B=new _1(Z,Ee,Fe),Y=new C1(Z,Ee,Fe),Fe.programs=V.programs,y.capabilities=we,y.extensions=Ee,y.properties=Ve,y.renderLists=se,y.shadowMap=E,y.state=De,y.info=Fe}x();const C=new f2(y,Z);this.xr=C,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const M=Ee.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Ee.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(M){M!==void 0&&(de=M,this.setSize(xe,Be,!1))},this.getSize=function(M){return M.set(xe,Be)},this.setSize=function(M,P,X=!0){if(C.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}xe=M,Be=P,t.width=Math.floor(M*de),t.height=Math.floor(P*de),X===!0&&(t.style.width=M+"px",t.style.height=P+"px"),this.setViewport(0,0,M,P)},this.getDrawingBufferSize=function(M){return M.set(xe*de,Be*de).floor()},this.setDrawingBufferSize=function(M,P,X){xe=M,Be=P,de=X,t.width=Math.floor(M*X),t.height=Math.floor(P*X),this.setViewport(0,0,M,P)},this.getCurrentViewport=function(M){return M.copy(j)},this.getViewport=function(M){return M.copy(Ze)},this.setViewport=function(M,P,X,H){M.isVector4?Ze.set(M.x,M.y,M.z,M.w):Ze.set(M,P,X,H),De.viewport(j.copy(Ze).multiplyScalar(de).round())},this.getScissor=function(M){return M.copy(Le)},this.setScissor=function(M,P,X,H){M.isVector4?Le.set(M.x,M.y,M.z,M.w):Le.set(M,P,X,H),De.scissor(ie.copy(Le).multiplyScalar(de).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(M){De.setScissorTest(Ge=M)},this.setOpaqueSort=function(M){Ce=M},this.setTransparentSort=function(M){Ue=M},this.getClearColor=function(M){return M.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(M=!0,P=!0,X=!0){let H=0;if(M){let O=!1;if(z!==null){const K=z.texture.format;O=K===mc||K===pc||K===dc}if(O){const K=z.texture.type,ce=K===yi||K===vs||K===gr||K===Os||K===uc||K===hc,te=F.getClearColor(),ue=F.getClearAlpha(),Qe=te.r,je=te.g,ut=te.b;ce?(p[0]=Qe,p[1]=je,p[2]=ut,p[3]=ue,Z.clearBufferuiv(Z.COLOR,0,p)):(_[0]=Qe,_[1]=je,_[2]=ut,_[3]=ue,Z.clearBufferiv(Z.COLOR,0,_))}else H|=Z.COLOR_BUFFER_BIT}P&&(H|=Z.DEPTH_BUFFER_BIT),X&&(H|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",D,!1),t.removeEventListener("webglcontextrestored",U,!1),t.removeEventListener("webglcontextcreationerror",I,!1),F.dispose(),se.dispose(),ke.dispose(),Ve.dispose(),Rt.dispose(),Pt.dispose(),fe.dispose(),J.dispose(),g.dispose(),V.dispose(),C.dispose(),C.removeEventListener("sessionstart",qe),C.removeEventListener("sessionend",It),Xt.stop()};function D(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const M=Fe.autoReset,P=E.enabled,X=E.autoUpdate,H=E.needsUpdate,O=E.type;x(),Fe.autoReset=M,E.enabled=P,E.autoUpdate=X,E.needsUpdate=H,E.type=O}function I(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function W(M){const P=M.target;P.removeEventListener("dispose",W),ee(P)}function ee(M){G(M),Ve.remove(M)}function G(M){const P=Ve.get(M).programs;P!==void 0&&(P.forEach(function(X){V.releaseProgram(X)}),M.isShaderMaterial&&V.releaseShaderCache(M))}this.renderBufferDirect=function(M,P,X,H,O,K){P===null&&(P=Pe);const ce=O.isMesh&&O.matrixWorld.determinant()<0,te=At(M,P,X,H,O);De.setMaterial(H,ce);let ue=X.index,Qe=1;if(H.wireframe===!0){if(ue=A.getWireframeAttribute(X),ue===void 0)return;Qe=2}const je=X.drawRange,ut=X.attributes.position;let rt=je.start*Qe,vt=(je.start+je.count)*Qe;K!==null&&(rt=Math.max(rt,K.start*Qe),vt=Math.min(vt,(K.start+K.count)*Qe)),ue!==null?(rt=Math.max(rt,0),vt=Math.min(vt,ue.count)):ut!=null&&(rt=Math.max(rt,0),vt=Math.min(vt,ut.count));const bt=vt-rt;if(bt<0||bt===1/0)return;J.setup(O,H,te,X,ue);let nt,Et=B;if(ue!==null&&(nt=k.get(ue),Et=Y,Et.setIndex(nt)),O.isMesh)H.wireframe===!0?(De.setLineWidth(H.wireframeLinewidth*Nt()),Et.setMode(Z.LINES)):Et.setMode(Z.TRIANGLES);else if(O.isLine){let it=H.linewidth;it===void 0&&(it=1),De.setLineWidth(it*Nt()),O.isLineSegments?Et.setMode(Z.LINES):O.isLineLoop?Et.setMode(Z.LINE_LOOP):Et.setMode(Z.LINE_STRIP)}else O.isPoints?Et.setMode(Z.POINTS):O.isSprite&&Et.setMode(Z.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)eo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))Et.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const it=O._multiDrawStarts,Bt=O._multiDrawCounts,St=O._multiDrawCount,Se=ue?k.get(ue).bytesPerElement:1,xt=Ve.get(H).currentProgram.getUniforms();for(let ft=0;ft<St;ft++)xt.setValue(Z,"_gl_DrawID",ft),Et.render(it[ft]/Se,Bt[ft])}else if(O.isInstancedMesh)Et.renderInstances(rt,bt,O.count);else if(X.isInstancedBufferGeometry){const it=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Bt=Math.min(X.instanceCount,it);Et.renderInstances(rt,bt,Bt)}else Et.render(rt,bt)};function ve(M,P,X){M.transparent===!0&&M.side===an&&M.forceSinglePass===!1?(M.side=Wn,M.needsUpdate=!0,pt(M,P,X),M.side=Wi,M.needsUpdate=!0,pt(M,P,X),M.side=an):pt(M,P,X)}this.compile=function(M,P,X=null){X===null&&(X=M),m=ke.get(X),m.init(P),b.push(m),X.traverseVisible(function(O){O.isLight&&O.layers.test(P.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),M!==X&&M.traverseVisible(function(O){O.isLight&&O.layers.test(P.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();const H=new Set;return M.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const K=O.material;if(K)if(Array.isArray(K))for(let ce=0;ce<K.length;ce++){const te=K[ce];ve(te,X,O),H.add(te)}else ve(K,X,O),H.add(K)}),m=b.pop(),H},this.compileAsync=function(M,P,X=null){const H=this.compile(M,P,X);return new Promise(O=>{function K(){if(H.forEach(function(ce){Ve.get(ce).currentProgram.isReady()&&H.delete(ce)}),H.size===0){O(M);return}setTimeout(K,10)}Ee.get("KHR_parallel_shader_compile")!==null?K():setTimeout(K,10)})};let Me=null;function Oe(M){Me&&Me(M)}function qe(){Xt.stop()}function It(){Xt.start()}const Xt=new qf;Xt.setAnimationLoop(Oe),typeof self<"u"&&Xt.setContext(self),this.setAnimationLoop=function(M){Me=M,C.setAnimationLoop(M),M===null?Xt.stop():Xt.start()},C.addEventListener("sessionstart",qe),C.addEventListener("sessionend",It),this.render=function(M,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),C.enabled===!0&&C.isPresenting===!0&&(C.cameraAutoUpdate===!0&&C.updateCamera(P),P=C.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,P,z),m=ke.get(M,b.length),m.init(P),b.push(m),le.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),ct.setFromProjectionMatrix(le,zi,P.reversedDepth),ae=this.localClippingEnabled,Ie=ye.init(this.clippingPlanes,ae),v=se.get(M,S.length),v.init(),S.push(v),C.enabled===!0&&C.isPresenting===!0){const K=y.xr.getDepthSensingMesh();K!==null&&yt(K,P,-1/0,y.sortObjects)}yt(M,P,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(Ce,Ue),dt=C.enabled===!1||C.isPresenting===!1||C.hasDepthSensing()===!1,dt&&F.addToRenderList(v,M),this.info.render.frame++,Ie===!0&&ye.beginShadows();const X=m.state.shadowsArray;E.render(X,M,P),Ie===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=v.opaque,O=v.transmissive;if(m.setupLights(),P.isArrayCamera){const K=P.cameras;if(O.length>0)for(let ce=0,te=K.length;ce<te;ce++){const ue=K[ce];be(H,O,M,ue)}dt&&F.render(M);for(let ce=0,te=K.length;ce<te;ce++){const ue=K[ce];ot(v,M,ue,ue.viewport)}}else O.length>0&&be(H,O,M,P),dt&&F.render(M),ot(v,M,P);z!==null&&q===0&&(Je.updateMultisampleRenderTarget(z),Je.updateRenderTargetMipmap(z)),M.isScene===!0&&M.onAfterRender(y,M,P),J.resetDefaultState(),T=-1,w=null,b.pop(),b.length>0?(m=b[b.length-1],Ie===!0&&ye.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?v=S[S.length-1]:v=null};function yt(M,P,X,H){if(M.visible===!1)return;if(M.layers.test(P.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(P);else if(M.isLight)m.pushLight(M),M.castShadow&&m.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||ct.intersectsSprite(M)){H&&_e.setFromMatrixPosition(M.matrixWorld).applyMatrix4(le);const ce=fe.update(M),te=M.material;te.visible&&v.push(M,ce,te,X,_e.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||ct.intersectsObject(M))){const ce=fe.update(M),te=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),_e.copy(M.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),_e.copy(ce.boundingSphere.center)),_e.applyMatrix4(M.matrixWorld).applyMatrix4(le)),Array.isArray(te)){const ue=ce.groups;for(let Qe=0,je=ue.length;Qe<je;Qe++){const ut=ue[Qe],rt=te[ut.materialIndex];rt&&rt.visible&&v.push(M,ce,rt,X,_e.z,ut)}}else te.visible&&v.push(M,ce,te,X,_e.z,null)}}const K=M.children;for(let ce=0,te=K.length;ce<te;ce++)yt(K[ce],P,X,H)}function ot(M,P,X,H){const O=M.opaque,K=M.transmissive,ce=M.transparent;m.setupLightsView(X),Ie===!0&&ye.setGlobalState(y.clippingPlanes,X),H&&De.viewport(j.copy(H)),O.length>0&&$e(O,P,X),K.length>0&&$e(K,P,X),ce.length>0&&$e(ce,P,X),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function be(M,P,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[H.id]===void 0&&(m.state.transmissionRenderTarget[H.id]=new ti(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?gi:yi,minFilter:ts,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:on.workingColorSpace}));const K=m.state.transmissionRenderTarget[H.id],ce=H.viewport||j;K.setSize(ce.z*y.transmissionResolutionScale,ce.w*y.transmissionResolutionScale);const te=y.getRenderTarget(),ue=y.getActiveCubeFace(),Qe=y.getActiveMipmapLevel();y.setRenderTarget(K),y.getClearColor(he),oe=y.getClearAlpha(),oe<1&&y.setClearColor(16777215,.5),y.clear(),dt&&F.render(X);const je=y.toneMapping;y.toneMapping=ns;const ut=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),m.setupLightsView(H),Ie===!0&&ye.setGlobalState(y.clippingPlanes,H),$e(M,X,H),Je.updateMultisampleRenderTarget(K),Je.updateRenderTargetMipmap(K),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let vt=0,bt=P.length;vt<bt;vt++){const nt=P[vt],Et=nt.object,it=nt.geometry,Bt=nt.material,St=nt.group;if(Bt.side===an&&Et.layers.test(H.layers)){const Se=Bt.side;Bt.side=Wn,Bt.needsUpdate=!0,gt(Et,X,H,it,Bt,St),Bt.side=Se,Bt.needsUpdate=!0,rt=!0}}rt===!0&&(Je.updateMultisampleRenderTarget(K),Je.updateRenderTargetMipmap(K))}y.setRenderTarget(te,ue,Qe),y.setClearColor(he,oe),ut!==void 0&&(H.viewport=ut),y.toneMapping=je}function $e(M,P,X){const H=P.isScene===!0?P.overrideMaterial:null;for(let O=0,K=M.length;O<K;O++){const ce=M[O],te=ce.object,ue=ce.geometry,Qe=ce.group;let je=ce.material;je.allowOverride===!0&&H!==null&&(je=H),te.layers.test(X.layers)&&gt(te,P,X,ue,je,Qe)}}function gt(M,P,X,H,O,K){M.onBeforeRender(y,P,X,H,O,K),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),O.onBeforeRender(y,P,X,H,M,K),O.transparent===!0&&O.side===an&&O.forceSinglePass===!1?(O.side=Wn,O.needsUpdate=!0,y.renderBufferDirect(X,P,H,O,M,K),O.side=Wi,O.needsUpdate=!0,y.renderBufferDirect(X,P,H,O,M,K),O.side=an):y.renderBufferDirect(X,P,H,O,M,K),M.onAfterRender(y,P,X,H,O,K)}function pt(M,P,X){P.isScene!==!0&&(P=Pe);const H=Ve.get(M),O=m.state.lights,K=m.state.shadowsArray,ce=O.state.version,te=V.getParameters(M,O.state,K,P,X),ue=V.getProgramCacheKey(te);let Qe=H.programs;H.environment=M.isMeshStandardMaterial?P.environment:null,H.fog=P.fog,H.envMap=(M.isMeshStandardMaterial?Pt:Rt).get(M.envMap||H.environment),H.envMapRotation=H.environment!==null&&M.envMap===null?P.environmentRotation:M.envMapRotation,Qe===void 0&&(M.addEventListener("dispose",W),Qe=new Map,H.programs=Qe);let je=Qe.get(ue);if(je!==void 0){if(H.currentProgram===je&&H.lightsStateVersion===ce)return et(M,te),je}else te.uniforms=V.getUniforms(M),M.onBeforeCompile(te,y),je=V.acquireProgram(te,ue),Qe.set(ue,je),H.uniforms=te.uniforms;const ut=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ut.clippingPlanes=ye.uniform),et(M,te),H.needsLights=We(M),H.lightsStateVersion=ce,H.needsLights&&(ut.ambientLightColor.value=O.state.ambient,ut.lightProbe.value=O.state.probe,ut.directionalLights.value=O.state.directional,ut.directionalLightShadows.value=O.state.directionalShadow,ut.spotLights.value=O.state.spot,ut.spotLightShadows.value=O.state.spotShadow,ut.rectAreaLights.value=O.state.rectArea,ut.ltc_1.value=O.state.rectAreaLTC1,ut.ltc_2.value=O.state.rectAreaLTC2,ut.pointLights.value=O.state.point,ut.pointLightShadows.value=O.state.pointShadow,ut.hemisphereLights.value=O.state.hemi,ut.directionalShadowMap.value=O.state.directionalShadowMap,ut.directionalShadowMatrix.value=O.state.directionalShadowMatrix,ut.spotShadowMap.value=O.state.spotShadowMap,ut.spotLightMatrix.value=O.state.spotLightMatrix,ut.spotLightMap.value=O.state.spotLightMap,ut.pointShadowMap.value=O.state.pointShadowMap,ut.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=je,H.uniformsList=null,je}function ht(M){if(M.uniformsList===null){const P=M.currentProgram.getUniforms();M.uniformsList=aa.seqWithValue(P.seq,M.uniforms)}return M.uniformsList}function et(M,P){const X=Ve.get(M);X.outputColorSpace=P.outputColorSpace,X.batching=P.batching,X.batchingColor=P.batchingColor,X.instancing=P.instancing,X.instancingColor=P.instancingColor,X.instancingMorph=P.instancingMorph,X.skinning=P.skinning,X.morphTargets=P.morphTargets,X.morphNormals=P.morphNormals,X.morphColors=P.morphColors,X.morphTargetsCount=P.morphTargetsCount,X.numClippingPlanes=P.numClippingPlanes,X.numIntersection=P.numClipIntersection,X.vertexAlphas=P.vertexAlphas,X.vertexTangents=P.vertexTangents,X.toneMapping=P.toneMapping}function At(M,P,X,H,O){P.isScene!==!0&&(P=Pe),Je.resetTextureUnits();const K=P.fog,ce=H.isMeshStandardMaterial?P.environment:null,te=z===null?y.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:_s,ue=(H.isMeshStandardMaterial?Pt:Rt).get(H.envMap||ce),Qe=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,je=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),ut=!!X.morphAttributes.position,rt=!!X.morphAttributes.normal,vt=!!X.morphAttributes.color;let bt=ns;H.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(bt=y.toneMapping);const nt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Et=nt!==void 0?nt.length:0,it=Ve.get(H),Bt=m.state.lights;if(Ie===!0&&(ae===!0||M!==w)){const jt=M===w&&H.id===T;ye.setState(H,M,jt)}let St=!1;H.version===it.__version?(it.needsLights&&it.lightsStateVersion!==Bt.state.version||it.outputColorSpace!==te||O.isBatchedMesh&&it.batching===!1||!O.isBatchedMesh&&it.batching===!0||O.isBatchedMesh&&it.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&it.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&it.instancing===!1||!O.isInstancedMesh&&it.instancing===!0||O.isSkinnedMesh&&it.skinning===!1||!O.isSkinnedMesh&&it.skinning===!0||O.isInstancedMesh&&it.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&it.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&it.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&it.instancingMorph===!1&&O.morphTexture!==null||it.envMap!==ue||H.fog===!0&&it.fog!==K||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==ye.numPlanes||it.numIntersection!==ye.numIntersection)||it.vertexAlphas!==Qe||it.vertexTangents!==je||it.morphTargets!==ut||it.morphNormals!==rt||it.morphColors!==vt||it.toneMapping!==bt||it.morphTargetsCount!==Et)&&(St=!0):(St=!0,it.__version=H.version);let Se=it.currentProgram;St===!0&&(Se=pt(H,P,O));let xt=!1,ft=!1,Tt=!1;const Mt=Se.getUniforms(),Lt=it.uniforms;if(De.useProgram(Se.program)&&(xt=!0,ft=!0,Tt=!0),H.id!==T&&(T=H.id,ft=!0),xt||w!==M){De.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Mt.setValue(Z,"projectionMatrix",M.projectionMatrix),Mt.setValue(Z,"viewMatrix",M.matrixWorldInverse);const nn=Mt.map.cameraPosition;nn!==void 0&&nn.setValue(Z,ze.setFromMatrixPosition(M.matrixWorld)),we.logarithmicDepthBuffer&&Mt.setValue(Z,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Mt.setValue(Z,"isOrthographic",M.isOrthographicCamera===!0),w!==M&&(w=M,ft=!0,Tt=!0)}if(O.isSkinnedMesh){Mt.setOptional(Z,O,"bindMatrix"),Mt.setOptional(Z,O,"bindMatrixInverse");const jt=O.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Mt.setValue(Z,"boneTexture",jt.boneTexture,Je))}O.isBatchedMesh&&(Mt.setOptional(Z,O,"batchingTexture"),Mt.setValue(Z,"batchingTexture",O._matricesTexture,Je),Mt.setOptional(Z,O,"batchingIdTexture"),Mt.setValue(Z,"batchingIdTexture",O._indirectTexture,Je),Mt.setOptional(Z,O,"batchingColorTexture"),O._colorsTexture!==null&&Mt.setValue(Z,"batchingColorTexture",O._colorsTexture,Je));const Gt=X.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&R.update(O,X,Se),(ft||it.receiveShadow!==O.receiveShadow)&&(it.receiveShadow=O.receiveShadow,Mt.setValue(Z,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Lt.envMap.value=ue,Lt.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&P.environment!==null&&(Lt.envMapIntensity.value=P.environmentIntensity),ft&&(Mt.setValue(Z,"toneMappingExposure",y.toneMappingExposure),it.needsLights&&lt(Lt,Tt),K&&H.fog===!0&&me.refreshFogUniforms(Lt,K),me.refreshMaterialUniforms(Lt,H,de,Be,m.state.transmissionRenderTarget[M.id]),aa.upload(Z,ht(it),Lt,Je)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(aa.upload(Z,ht(it),Lt,Je),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Mt.setValue(Z,"center",O.center),Mt.setValue(Z,"modelViewMatrix",O.modelViewMatrix),Mt.setValue(Z,"normalMatrix",O.normalMatrix),Mt.setValue(Z,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const jt=H.uniformsGroups;for(let nn=0,un=jt.length;nn<un;nn++){const qt=jt[nn];g.update(qt,Se),g.bind(qt,Se)}}return Se}function lt(M,P){M.ambientLightColor.needsUpdate=P,M.lightProbe.needsUpdate=P,M.directionalLights.needsUpdate=P,M.directionalLightShadows.needsUpdate=P,M.pointLights.needsUpdate=P,M.pointLightShadows.needsUpdate=P,M.spotLights.needsUpdate=P,M.spotLightShadows.needsUpdate=P,M.rectAreaLights.needsUpdate=P,M.hemisphereLights.needsUpdate=P}function We(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(M,P,X){const H=Ve.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ve.get(M.texture).__webglTexture=P,Ve.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,P){const X=Ve.get(M);X.__webglFramebuffer=P,X.__useDefaultFramebuffer=P===void 0};const Te=Z.createFramebuffer();this.setRenderTarget=function(M,P=0,X=0){z=M,L=P,q=X;let H=!0,O=null,K=!1,ce=!1;if(M){const ue=Ve.get(M);if(ue.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(Z.FRAMEBUFFER,null),H=!1;else if(ue.__webglFramebuffer===void 0)Je.setupRenderTarget(M);else if(ue.__hasExternalTextures)Je.rebindTextures(M,Ve.get(M.texture).__webglTexture,Ve.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const ut=M.depthTexture;if(ue.__boundDepthTexture!==ut){if(ut!==null&&Ve.has(ut)&&(M.width!==ut.image.width||M.height!==ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(M)}}const Qe=M.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(ce=!0);const je=Ve.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(je[P])?O=je[P][X]:O=je[P],K=!0):M.samples>0&&Je.useMultisampledRTT(M)===!1?O=Ve.get(M).__webglMultisampledFramebuffer:Array.isArray(je)?O=je[X]:O=je,j.copy(M.viewport),ie.copy(M.scissor),re=M.scissorTest}else j.copy(Ze).multiplyScalar(de).floor(),ie.copy(Le).multiplyScalar(de).floor(),re=Ge;if(X!==0&&(O=Te),De.bindFramebuffer(Z.FRAMEBUFFER,O)&&H&&De.drawBuffers(M,O),De.viewport(j),De.scissor(ie),De.setScissorTest(re),K){const ue=Ve.get(M.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+P,ue.__webglTexture,X)}else if(ce){const ue=P;for(let Qe=0;Qe<M.textures.length;Qe++){const je=Ve.get(M.textures[Qe]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Qe,je.__webglTexture,X,ue)}}else if(M!==null&&X!==0){const ue=Ve.get(M.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ue.__webglTexture,X)}T=-1},this.readRenderTargetPixels=function(M,P,X,H,O,K,ce,te=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=Ve.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ce!==void 0&&(ue=ue[ce]),ue){De.bindFramebuffer(Z.FRAMEBUFFER,ue);try{const Qe=M.textures[te],je=Qe.format,ut=Qe.type;if(!we.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=M.width-H&&X>=0&&X<=M.height-O&&(M.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+te),Z.readPixels(P,X,H,O,ne.convert(je),ne.convert(ut),K))}finally{const Qe=z!==null?Ve.get(z).__webglFramebuffer:null;De.bindFramebuffer(Z.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(M,P,X,H,O,K,ce,te=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=Ve.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ce!==void 0&&(ue=ue[ce]),ue)if(P>=0&&P<=M.width-H&&X>=0&&X<=M.height-O){De.bindFramebuffer(Z.FRAMEBUFFER,ue);const Qe=M.textures[te],je=Qe.format,ut=Qe.type;if(!we.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,rt),Z.bufferData(Z.PIXEL_PACK_BUFFER,K.byteLength,Z.STREAM_READ),M.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+te),Z.readPixels(P,X,H,O,ne.convert(je),ne.convert(ut),0);const vt=z!==null?Ve.get(z).__webglFramebuffer:null;De.bindFramebuffer(Z.FRAMEBUFFER,vt);const bt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Ad(Z,bt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,rt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,K),Z.deleteBuffer(rt),Z.deleteSync(bt),K}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,P=null,X=0){const H=Math.pow(2,-X),O=Math.floor(M.image.width*H),K=Math.floor(M.image.height*H),ce=P!==null?P.x:0,te=P!==null?P.y:0;Je.setTexture2D(M,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,X,0,0,ce,te,O,K),De.unbindTexture()};const pe=Z.createFramebuffer(),Ae=Z.createFramebuffer();this.copyTextureToTexture=function(M,P,X=null,H=null,O=0,K=null){K===null&&(O!==0?(eo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),K=O,O=0):K=0);let ce,te,ue,Qe,je,ut,rt,vt,bt;const nt=M.isCompressedTexture?M.mipmaps[K]:M.image;if(X!==null)ce=X.max.x-X.min.x,te=X.max.y-X.min.y,ue=X.isBox3?X.max.z-X.min.z:1,Qe=X.min.x,je=X.min.y,ut=X.isBox3?X.min.z:0;else{const Gt=Math.pow(2,-O);ce=Math.floor(nt.width*Gt),te=Math.floor(nt.height*Gt),M.isDataArrayTexture?ue=nt.depth:M.isData3DTexture?ue=Math.floor(nt.depth*Gt):ue=1,Qe=0,je=0,ut=0}H!==null?(rt=H.x,vt=H.y,bt=H.z):(rt=0,vt=0,bt=0);const Et=ne.convert(P.format),it=ne.convert(P.type);let Bt;P.isData3DTexture?(Je.setTexture3D(P,0),Bt=Z.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Je.setTexture2DArray(P,0),Bt=Z.TEXTURE_2D_ARRAY):(Je.setTexture2D(P,0),Bt=Z.TEXTURE_2D),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,P.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,P.unpackAlignment);const St=Z.getParameter(Z.UNPACK_ROW_LENGTH),Se=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),xt=Z.getParameter(Z.UNPACK_SKIP_PIXELS),ft=Z.getParameter(Z.UNPACK_SKIP_ROWS),Tt=Z.getParameter(Z.UNPACK_SKIP_IMAGES);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,nt.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,nt.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,Qe),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,je),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,ut);const Mt=M.isDataArrayTexture||M.isData3DTexture,Lt=P.isDataArrayTexture||P.isData3DTexture;if(M.isDepthTexture){const Gt=Ve.get(M),jt=Ve.get(P),nn=Ve.get(Gt.__renderTarget),un=Ve.get(jt.__renderTarget);De.bindFramebuffer(Z.READ_FRAMEBUFFER,nn.__webglFramebuffer),De.bindFramebuffer(Z.DRAW_FRAMEBUFFER,un.__webglFramebuffer);for(let qt=0;qt<ue;qt++)Mt&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ve.get(M).__webglTexture,O,ut+qt),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ve.get(P).__webglTexture,K,bt+qt)),Z.blitFramebuffer(Qe,je,ce,te,rt,vt,ce,te,Z.DEPTH_BUFFER_BIT,Z.NEAREST);De.bindFramebuffer(Z.READ_FRAMEBUFFER,null),De.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(O!==0||M.isRenderTargetTexture||Ve.has(M)){const Gt=Ve.get(M),jt=Ve.get(P);De.bindFramebuffer(Z.READ_FRAMEBUFFER,pe),De.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Ae);for(let nn=0;nn<ue;nn++)Mt?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Gt.__webglTexture,O,ut+nn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Gt.__webglTexture,O),Lt?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,jt.__webglTexture,K,bt+nn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,jt.__webglTexture,K),O!==0?Z.blitFramebuffer(Qe,je,ce,te,rt,vt,ce,te,Z.COLOR_BUFFER_BIT,Z.NEAREST):Lt?Z.copyTexSubImage3D(Bt,K,rt,vt,bt+nn,Qe,je,ce,te):Z.copyTexSubImage2D(Bt,K,rt,vt,Qe,je,ce,te);De.bindFramebuffer(Z.READ_FRAMEBUFFER,null),De.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Lt?M.isDataTexture||M.isData3DTexture?Z.texSubImage3D(Bt,K,rt,vt,bt,ce,te,ue,Et,it,nt.data):P.isCompressedArrayTexture?Z.compressedTexSubImage3D(Bt,K,rt,vt,bt,ce,te,ue,Et,nt.data):Z.texSubImage3D(Bt,K,rt,vt,bt,ce,te,ue,Et,it,nt):M.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,K,rt,vt,ce,te,Et,it,nt.data):M.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,K,rt,vt,nt.width,nt.height,Et,nt.data):Z.texSubImage2D(Z.TEXTURE_2D,K,rt,vt,ce,te,Et,it,nt);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,St),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Se),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,xt),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,ft),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,Tt),K===0&&P.generateMipmaps&&Z.generateMipmap(Bt),De.unbindTexture()},this.initRenderTarget=function(M){Ve.get(M).__webglFramebuffer===void 0&&Je.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Je.setTextureCube(M,0):M.isData3DTexture?Je.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Je.setTexture2DArray(M,0):Je.setTexture2D(M,0),De.unbindTexture()},this.resetState=function(){L=0,q=0,z=null,De.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=on._getDrawingBufferColorSpace(e),t.unpackColorSpace=on._getUnpackColorSpace()}}const x2=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:cc,AddEquation:Mi,AddOperation:tf,AdditiveBlending:la,AgXToneMapping:Bl,AlphaFormat:ql,AlwaysCompare:df,AlwaysDepth:ma,AlwaysStencilFunc:Ml,ArcCurve:Pf,ArrayCamera:Wf,BackSide:Wn,BasicDepthPacking:sf,Box3:Ni,BoxGeometry:Ei,BoxHelper:Lp,BufferAttribute:qn,BufferGeometry:Qt,ByteType:Gl,Camera:eu,CanvasTexture:kn,CapsuleGeometry:ru,CatmullRomCurve3:yc,CineonToneMapping:Fl,CircleGeometry:dr,ClampToEdgeWrapping:xs,Clock:Xf,Color:zt,ColorManagement:on,ConeGeometry:gs,ConstantAlphaFactor:Kh,ConstantColorFactor:Jh,Controls:zp,CubeCamera:yf,CubeReflectionMapping:Ns,CubeRefractionMapping:Fs,CubeTexture:tu,CubeUVReflectionMapping:ao,CubicBezierCurve:au,CubicBezierCurve3:Df,CullFaceBack:xl,CullFaceFront:Bh,CullFaceNone:Oh,Curve:Oi,CurvePath:Lf,CustomBlending:zl,CustomToneMapping:Ol,CylinderGeometry:mn,Data3DTexture:_f,DataArrayTexture:$l,DataTexture:wr,DepthFormat:xr,DepthStencilFormat:Bs,DepthTexture:Mc,DirectionalLight:Cp,DoubleSide:an,DstAlphaFactor:fa,DstColorFactor:da,DynamicDrawUsage:pf,EdgesGeometry:$d,EllipseCurve:Sc,EqualCompare:lf,EqualDepth:xa,EquirectangularReflectionMapping:Jr,EquirectangularRefractionMapping:Sa,Euler:bi,EventDispatcher:Ms,ExternalTexture:su,ExtrudeGeometry:Vi,Float32BufferAttribute:Vt,FloatType:Si,Fog:nu,FogExp2:vc,FrontSide:Wi,Frustum:_c,GLSL3:Sl,GreaterCompare:uf,GreaterDepth:_a,GreaterEqualCompare:ff,GreaterEqualDepth:va,GridHelper:Ip,Group:Ft,HalfFloatType:gi,HemisphereLight:wp,IcosahedronGeometry:pr,ImageUtils:xf,InstancedBufferAttribute:yl,InstancedMesh:Rn,IntType:lc,InterleavedBuffer:Tf,InterleavedBufferAttribute:to,KeepStencilOp:Cs,Layers:xc,LessCompare:cf,LessDepth:ga,LessEqualCompare:Zl,LessEqualDepth:Us,Light:bc,Line:Rf,LineBasicMaterial:ks,LineCurve:cu,LineCurve3:If,LineSegments:Mr,LinearFilter:mi,LinearMipmapLinearFilter:ts,LinearMipmapNearestFilter:ra,LinearSRGBColorSpace:_s,LinearToneMapping:Ul,LinearTransfer:$r,MOUSE:ld,Material:Fi,MathUtils:vr,Matrix3:Zt,Matrix4:sn,MaxEquation:Hh,Mesh:He,MeshBasicMaterial:Gn,MeshDepthMaterial:Vf,MeshDistanceMaterial:Gf,MeshLambertMaterial:kf,MeshNormalMaterial:Bf,MeshPhysicalMaterial:Zn,MeshStandardMaterial:pn,MinEquation:Gh,MirroredRepeatWrapping:ya,MixOperation:ef,MultiplyBlending:_l,MultiplyOperation:ac,NearestFilter:$n,NearestMipmapLinearFilter:kr,NearestMipmapNearestFilter:nf,NeutralToneMapping:kl,NeverCompare:af,NeverDepth:pa,NoBlending:Vn,NoColorSpace:es,NoToneMapping:ns,NormalBlending:Ls,NotEqualCompare:hf,NotEqualDepth:Ma,Object3D:ln,ObjectSpaceNormalMap:of,OctahedronGeometry:fu,OneFactor:Wh,OneMinusConstantAlphaFactor:Qh,OneMinusConstantColorFactor:$h,OneMinusDstAlphaFactor:jh,OneMinusDstColorFactor:Yh,OneMinusSrcAlphaFactor:ha,OneMinusSrcColorFactor:qh,OrthographicCamera:Ec,PCFShadowMap:Il,PCFSoftShadowMap:Ll,PMREMGenerator:nc,Path:no,PerspectiveCamera:pi,Plane:ms,PlaneGeometry:Cn,PointLight:br,Points:Cf,PointsMaterial:iu,PolyhedronGeometry:uo,QuadraticBezierCurve:lu,QuadraticBezierCurve3:uu,Quaternion:Tr,RED_GREEN_RGTC2_Format:Za,RED_RGTC1_Format:ja,REVISION:"180",RGBADepthPacking:rf,RGBAFormat:oi,RGBAIntegerFormat:mc,RGBA_ASTC_10x10_Format:Va,RGBA_ASTC_10x5_Format:Oa,RGBA_ASTC_10x6_Format:Ba,RGBA_ASTC_10x8_Format:ka,RGBA_ASTC_12x10_Format:Ga,RGBA_ASTC_12x12_Format:Ha,RGBA_ASTC_4x4_Format:Pa,RGBA_ASTC_5x4_Format:Da,RGBA_ASTC_5x5_Format:Ia,RGBA_ASTC_6x5_Format:La,RGBA_ASTC_6x6_Format:za,RGBA_ASTC_8x5_Format:Ua,RGBA_ASTC_8x6_Format:Na,RGBA_ASTC_8x8_Format:Fa,RGBA_BPTC_Format:Wa,RGBA_ETC2_EAC_Format:Ca,RGBA_PVRTC_2BPPV1_Format:wa,RGBA_PVRTC_4BPPV1_Format:Ta,RGBA_S3TC_DXT1_Format:Wr,RGBA_S3TC_DXT3_Format:Xr,RGBA_S3TC_DXT5_Format:qr,RGBFormat:jl,RGB_BPTC_SIGNED_Format:Xa,RGB_BPTC_UNSIGNED_Format:qa,RGB_ETC1_Format:Aa,RGB_ETC2_Format:Ra,RGB_PVRTC_2BPPV1_Format:Ea,RGB_PVRTC_4BPPV1_Format:ba,RGB_S3TC_DXT1_Format:Hr,RGFormat:Yl,RGIntegerFormat:pc,RawShaderMaterial:Of,Ray:lo,Raycaster:Pp,RedFormat:fc,RedIntegerFormat:dc,ReinhardToneMapping:Nl,RenderTarget:vf,RepeatWrapping:Jn,ReverseSubtractEquation:Vh,RingGeometry:yr,SIGNED_RED_GREEN_RGTC2_Format:Ja,SIGNED_RED_RGTC1_Format:Ya,SRGBColorSpace:hn,SRGBTransfer:dn,Scene:Ef,ShaderChunk:Jt,ShaderLib:Di,ShaderMaterial:An,Shape:_i,ShapeGeometry:ho,ShapeUtils:Gi,ShortType:Hl,Source:gc,Sphere:Ss,SphereGeometry:di,Spherical:Dp,SplineCurve:hu,Sprite:qd,SpriteMaterial:wf,SrcAlphaFactor:ua,SrcAlphaSaturateFactor:Zh,SrcColorFactor:Xh,StaticDrawUsage:$a,SubtractEquation:kh,SubtractiveBlending:vl,TOUCH:ud,TangentSpaceNormalMap:co,Texture:Xn,TorusGeometry:oo,Triangle:ri,TubeGeometry:fo,UVMapping:Vl,Uint16BufferAttribute:Kl,Uint32BufferAttribute:Ql,UniformsLib:wt,UniformsUtils:Li,UnsignedByteType:yi,UnsignedInt101111Type:Xl,UnsignedInt248Type:Os,UnsignedInt5999Type:Wl,UnsignedIntType:vs,UnsignedShort4444Type:uc,UnsignedShort5551Type:hc,UnsignedShortType:gr,VSMShadowMap:Bi,Vector2:Ye,Vector3:$,Vector4:xn,WebGLCoordinateSystem:zi,WebGLCubeRenderTarget:bf,WebGLRenderTarget:ti,WebGLRenderer:g2,WebGLUtils:$f,WebGPUCoordinateSystem:Kr,WebXRController:oa,ZeroFactor:cr,createCanvasElement:gf},Symbol.toStringTag,{value:"Module"})),Rl=56,Cl=38,v2=3.8,_2=(i=Rl,e=Cl)=>({x:i/Rl,z:e/Cl});function M2(){const i=[],e=[],t=[],n=[],s=new Set,r=(u,c,l,f,d,p,_,v,m)=>Object.freeze({id:u,label:c,x0:l,x1:f,z0:d,z1:p,pcs:_,side:v,kind:m});for(let u=0;u<5;u++){let c=-13.7+5.8*u,l=-13.7+5.8*(u+1);i.push(r("N"+(u+1),"Aula "+(u+1),c,l,-14.5,-6.5,4,"upper","classroom"),r("S"+(u+1),"Aula "+(u+6),c,l,6.5,14.5,4,"lower","classroom"))}e.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function o(u,c,l,f,d){const p=[u,c,l,f,d].map(_=>typeof _=="number"?_.toFixed(6):_).join(":");s.has(p)||(s.add(p),t.push(Object.freeze({axis:u,x0:c,z0:l,x1:f,z1:d})))}for(const u of[...i,...e]){const{x0:c,x1:l,z0:f,z1:d,side:p}=u,_=(c+l)/2,v=p==="upper"?d:f,m=p==="upper"?f:d;o("z",c,m,l,m),o("x",c,f,c,d),o("x",l,f,l,d),o("z",c,v,_-.72,v),o("z",_+.72,v,l,v),n.push(Object.freeze({id:(u.kind==="bathroom"?"bano-":"aula-")+u.id,label:u.label,x:_,z:v,side:"z",roomSide:p,kind:u.kind}))}const a=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],h=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(e),walls:Object.freeze(t),doors:Object.freeze(n),stairs:Object.freeze(a.map(Object.freeze)),elevators:Object.freeze(h.map(Object.freeze))}}const Rr=M2(),Kf=Rr.rooms,S2=Rr.bathrooms,y2=Rr.walls,b2=Rr.doors,E2=Rr.stairs,pu=Rr.elevators;pu[0];function T2(){const i=[],e=[],t=[],n=[],s=new Set;function r(d,p,_,v,m){const S=[d,p,_,v,m].join(":");s.has(S)||(s.add(S),n.push({axis:d,x0:p,z0:_,x1:v,z1:m}))}const o=Object.freeze({w:1.9,A:{x0:-10.2,x1:-8.3,zStart:-2.45},B:{z0:-6.4,z1:-4.5,xEnd:-13.3},C:{x0:-13.3,x1:-11.4},D:{z0:-10.2,z1:-8.3,xEnd:-19.8},back:-15.3,divider:-15.4,left:-21.2,right:-8}),a=o.D.z0,h=[{id:"S110",label:"Laboratorio 110",sign:"LAB. 110",x0:o.divider,x1:o.right,doorX:(o.C.x0+o.C.x1)/2,aforo:25},{id:"S210",label:"Salón 210",sign:"SALÓN 210",x0:o.left,x1:o.divider,doorX:-18,aforo:20}];for(const d of h)i.push({id:d.id,label:d.label,x0:d.x0,x1:d.x1,z0:o.back,z1:a,pcs:4,side:"upper",kind:"classroom",aforo:d.aforo}),r("z",d.x0,o.back,d.x1,o.back),r("x",d.x0,o.back,d.x0,a),r("x",d.x1,o.back,d.x1,a),r("z",d.x0,a,d.doorX-.72,a),r("z",d.doorX+.72,a,d.x1,a),t.push({id:"p1-"+d.id,label:d.label,sign:d.sign,aforo:d.aforo,x:d.doorX,z:a,side:"z",roomSide:"upper",kind:"classroom"});e.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),e.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const u=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],c=pu.map(d=>({...d}));return{rooms:i,bathrooms:e,doors:t,walls:n,stairs:u,elevators:c,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4},zigzag:o}}const Qi=T2(),w2=(i=1)=>i===0?Qi.rooms:Kf;function Ix(i=1,e=1,t=1){const n=[];for(const s of w2(t).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,o=(s.z0+s.z1)/2;for(const a of[-1.35,1.05])for(const h of t===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+h)*i,z:(o+a)*e,room:s.id})}return n}const _t=Qi.atrium,hi=10.2;function Ui(i,e,t,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const o=new kn(r);return o.colorSpace=hn,o.anisotropy=8,s&&(o.wrapS=o.wrapT=Jn,o.repeat.set(...s)),n?new Gn({map:o,toneMapped:!1,side:an}):new pn({map:o,roughness:.8,side:an})}function mu(i,e,t,n,s,r){let o=7;const a=()=>(o=o*16807%2147483647)/2147483647;for(let h=0;h<n;h++)i.fillStyle=s[h%s.length],i.fillRect(a()*e,a()*t,r*(.5+a()),r*(.5+a()))}function $i(i,e){return Ui(256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),mu(t,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:e})}function ll(i,e,t){return Ui(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),mu(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let o=0;o<70;o++)n.fillStyle="#8b857b1a",n.fillRect(o*67%s,o*37%r,2,22+o%5*7);n.strokeStyle=e,n.lineWidth=2;for(let o=0;o<=2;o++)n.beginPath(),n.moveTo(o*128,0),n.lineTo(o*128,r),n.moveTo(0,o*128),n.lineTo(s,o*128),n.stroke()},{lit:!1,repeat:t})}function Qf(i,e,t,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r,a=e+n*Math.cos(o),h=t+n*Math.sin(o);r?i.lineTo(a,h):i.moveTo(a,h)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(e+n*.45,t-n*.34),i.lineTo(e-n*.3,t-n*.34),i.lineTo(e-n*.42,t-n*.05),i.lineTo(e+n*.42,t+n*.05),i.lineTo(e+n*.3,t+n*.34),i.lineTo(e-n*.45,t+n*.34),i.stroke()}function Is(i,e,t,n,s,r){e.forEach((o,a)=>i.fillText(o,t,n+a*s,r))}function Rh(i,e,t){const s=Math.round(512*t/e);return Ui(512,s,r=>{const o=i==="idiomas",a=s*.58;r.fillStyle=o?"#5aa9d6":"#17306f",r.fillRect(0,0,512,a),r.fillStyle="#f4f5f6",r.fillRect(0,a,512,s-a),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const h=s*.19;if(o){r.strokeRect(150,h-135,105,75),r.strokeRect(255,h-155,105,75);for(const u of[170,342])r.beginPath(),r.arc(u,h,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(u-55,h+135),r.lineTo(u-45,h+70),r.lineTo(u+45,h+70),r.lineTo(u+55,h+135),r.stroke()}else r.strokeRect(165,h-70,182,128),r.beginPath(),r.moveTo(165,h+20),r.lineTo(347,h+20),r.moveTo(256,h+58),r.lineTo(256,h+105),r.moveTo(205,h+108),r.lineTo(307,h+108),r.stroke();r.textAlign="center",r.textBaseline="middle",o?(r.font="900 76px Arial",r.fillStyle="#fff",Is(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",Is(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",Is(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",Is(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${o?60:52}px Arial`,Is(r,o?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,o?s*.675:s*.637,s*(o?.03:.027),420),Qf(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(o?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(o?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function wn(i,e,t,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:o=800}={}){const h=Math.max(64,Math.round(768*e/i));return Ui(768,h,u=>{u.fillStyle=n,u.fillRect(0,0,768,h),u.fillStyle=s,u.textAlign="center",u.textBaseline="middle";const c=h/t.length;u.font=`${o} ${Math.round(c*r)}px Arial`,t.forEach((l,f)=>u.fillText(l,768/2,c*(f+.53),744))})}function ds(){return Ui(512,320,(i,e,t)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,e,t),i.fillStyle="#1b4a8c",i.fillRect(0,0,e,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let o=0;o<6;o++)i.fillRect(s+7,r+52+o*9,50+o*13%18,3)}})}function ul(i,e,t){return Ui(256,Math.round(256*e/i),(n,s,r)=>{n.fillStyle=t?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),Qf(n,52,r*.55,30,t?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=t?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function Ch(i,e){return Ui(256,Math.round(256*e/i),(t,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,o)=>{t.fillStyle=r,t.fillRect(0,o*s/6,n,s/6+1)}),t.fillStyle="#fff",t.fillRect(55,12,146,40),t.fillStyle="#10295c",t.textAlign="center",t.textBaseline="middle",t.font="800 24px Arial",t.fillText("SENATI",n/2,33),t.fillStyle="#fff",t.font="900 43px Arial",Is(t,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),t.fillStyle="#ffd23f",t.font="900 31px Arial",Is(t,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),t.fillStyle="#fff",t.fillRect(n/2-34,s*.79,68,68),t.fillStyle="#111";for(let r=0;r<30;r++)t.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function A2({parent:i,levelHeight:e,levels:t,X:n,Z:s,floorWallBoxes:r,put:o,mat:a}){const h=new Ft;h.name="Hall central SENATI · primer piso según fotos",i.add(h);const u=e*t;r[0];const c=(g,x,C,D,U,I,W)=>o(h,n(x-g),D-C,s(I-U),n((g+x)/2),(C+D)/2,s((U+I)/2),W,!1),l=(g,x,C,D,U)=>r[g].push({x0:n(x),x1:n(C),z0:s(D),z1:s(U)}),f=(g,x,C,D,U,I,W)=>{c(g,x,C,D,U,I,W),l(0,g,x,U,I)},d={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function p(g,x,C,D,U,I,W,ee){const G=g[1]==="x"?s(1):n(1),ve=new He(new Cn(U*G,I),W);return ve.position.set(n(x),C,s(D)),ve.rotation.y=d[g],ee&&(ve.name=ee),h.add(ve),ve}const _=new Gn({color:16645360,toneMapped:!1}),v=a("#e9eae6",.88),m=a("#ece9df",.9),S=a("#1750a4",.62),b=a("#132e63",.7),y=a("#a5262a",.55,.2),N=a("#8f989e",.42,.5),L=a("#202429",.55,.25),q=a("#dfe3e4",.4,.3),z=a("#8c3a28",.65),T=a("#4a4f55",.8),w=new pn({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),j=new pn({color:13622493,roughness:.7,emissive:3161150}),ie=new pn({color:15986650,roughness:.9,emissive:6972752}),re=$i("#7d6c5c",[3,7]),he=$i("#8b7a69",[8,1]),oe=$i("#7f8b8d",[1,8]),xe=$i("#aa9a83",[5,2]),Be=$i("#8e8a82",[1,2]),de=ll("#bcb9b1","#8f8c84",[28,18]);function Ce(g,x,C,D,U,I){const W=new He(new Cn(n(x-g),s(D-C)),U);W.rotation.x=-Math.PI/2,W.position.set(n((g+x)/2),I,s((C+D)/2)),h.add(W)}Ce(-21.43,23.8,-15,13.5,de,.081),Ce(-7.4,_t.x1,5.35,hi,ll("#ae9a80","#877560",[18,5]),.084);const Ue=e-.09,Ze=(g,x,C,D,U=m)=>f(g,x,0,Ue,C,D,U),Le=Qi.zigzag;Ze(-21.43,Le.A.x0,-2.57,-2.45,xe),Ze(Le.A.x1,-7.65,-2.57,-2.45,xe),Ze(-21.43,-16.06,.95,1.07,S),Ze(-12.74,-7.65,.95,1.07,m),c(-12.74,-7.65,0,1.05,.935,.95,S);const Ge=.12,ct=(g,x,C,D,U=m)=>Ze(g,x,C,D,U);ct(Le.A.x0-Ge,Le.A.x0,Le.B.z1,-2.45),ct(Le.A.x1,Le.A.x1+Ge,Le.B.z0-Ge,-2.45),ct(Le.C.x0-Ge,Le.A.x0,Le.B.z1,Le.B.z1+Ge),ct(Le.C.x1,Le.A.x1,Le.B.z0-Ge,Le.B.z0),ct(Le.C.x0-Ge,Le.C.x0,Le.D.z1,Le.B.z1),ct(Le.C.x1,Le.C.x1+Ge,Le.D.z0,Le.B.z0),ct(Le.D.xEnd-Ge,Le.C.x0,Le.D.z1,Le.D.z1+Ge),ct(Le.D.xEnd-Ge,Le.D.xEnd,Le.D.z0,Le.D.z1+Ge);for(const g of Qi.doors){const x=g.id==="p1-S110";p("+z",g.x,2.76,g.z+.075,1.15,.42,wn(1.15,.42,[g.sign||g.label.toUpperCase()]),"Rótulo "+g.label),p("+z",g.x-.95,1.9,g.z+.07,.34,.3,wn(.34,.3,["AFORO",String(g.aforo)],{bg:"#142a78",size:.32}),"Aforo "+g.label),x&&p("+z",g.x-.95,1.55,g.z+.07,.34,.18,wn(.34,.18,["ETI Lab. 110"],{bg:"#4a6fa8",size:.4}),"Placa ETI Laboratorio 110")}{const g=Qi.doors[0].x,x=Qi.doors[0].z;c(g-.76,g+.76,2.38,2.5,x-.07,x+.07,q);for(const C of[g-.76,g,g+.76])c(C-.035,C+.035,0,2.5,x-.07,x+.07,q)}{const x=Le.D.z1;c(-16.2-.5,-16.2+.5,0,2.2,x-.035,x,a("#8d9195",.55,.2)),p("-z",-16.2+.2,1.55,x-.04,.3,.42,wn(.3,.42,["PROHIBIDO","EL INGRESO"],{bg:"#fff",fg:"#b01820",size:.3}),"Cartel prohibido"),p("-z",-16.2-.2,1.2,x-.04,.34,.28,wn(.34,.28,["AFORO","4"],{bg:"#142a78",size:.32}),"Aforo cuarto técnico")}{const g=Le.D.xEnd,x=(Le.D.z0+Le.D.z1)/2;c(g+.005,g+.05,0,2.15,x-.45,x+.45,q),c(g+.045,g+.06,.1,2.08,x-.38,x+.38,j)}p("-x",Le.A.x1-.01,1.9,-3.6,.5,.7,wn(.5,.7,["+","CAMILLA"],{bg:"#17824a",size:.3}),"Señal de camilla"),p("+z",-15,2.76,Le.D.z0+.075,.95,.28,wn(.95,.28,["► SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA"),p("+z",Le.A.x1-.9,1.72,Le.B.z0+.01,1.1,.8,ds(),"Panel de avisos (zigzag)"),c(Le.A.x0+.1,Le.A.x0+.19,3,3.09,Le.B.z1,-2.45,y),c(Le.C.x0,Le.A.x0,3,3.09,Le.B.z1-.19,Le.B.z1-.1,y),c(Le.C.x0+.1,Le.C.x0+.19,3,3.09,Le.D.z1,Le.B.z1,y),c(Le.D.xEnd,Le.C.x0,3,3.09,Le.D.z1-.19,Le.D.z1-.1,y);for(const[g,x]of[[.95,4.4],[5.6,9.8],[11,13.5]])Ze(-16.06,-15.94,g,x);for(const[g,x]of[[1.07,6.4],[7.8,13.5]])Ze(-12.86,-12.74,g,x);Ze(-16.06,-12.74,13.5,13.62),p("-z",-14.4,1.75,13.485,1.5,1,ds());for(const g of[4.4,9.8,6.4]){const x=g===6.4?-12.8:-16,C=g===6.4?1.4:1.2;c(x-.09,x+.09,2.5,Ue,g,g+C,m);for(const D of[g,g+C])c(x-.1,x+.1,0,2.5,D-.045,D+.045,S)}p("-x",-12.875,2.85,7.1,1.35,.5,wn(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),c(-12.97,-12.89,.02,2.42,7.84,9.1,a("#b9c4c9",.5,.3)),Ze(-12.86,-7.65,7.8,7.92),Ze(-7.65,-7.4,4.6,7.92,re);for(const g of Qi.stairs)for(const x of[g.xMin-.08,g.xMax+.08])f(x-.05,x+.05,0,1.1,g.zTop,g.zBottom,a("#d5d9da",.8));const Ie=a("#f6f7f4",.3),ae=ll("#bcd3d6","#8fadb3",[4,4]);for(const g of Qi.bathrooms){const x=g.id==="WC1",C=(g.z0+g.z1)/2;Ce(g.x0,g.x1,g.z0,g.z1,ae,.086),Ze(g.x0-.12,g.x0,g.z0,g.z1),Ze(g.x0,-16.06,g.z0-.06,g.z0+.06),Ze(g.x0,-16.06,g.z1-.06,g.z1+.06);for(const U of[g.z0+.65,g.z1-.65])f(g.x0+.2,g.x0+.85,.1,.52,U-.24,U+.24,Ie),c(g.x0+.05,g.x0+.24,.4,.95,U-.26,U+.26,Ie);f(g.x0,g.x0+1.6,0,2,C-.05,C+.05,a("#cdd7da",.7));for(const U of[-18.2,-17.1])f(U-.3,U+.3,.78,.92,g.z0+.06,g.z0+.5,Ie),p("+z",U,1.65,g.z0+.075,.62,.7,a("#9fc0cc",.12,.7));const D=x?5:10.4;p("+x",-15.925,2.76,D,1.3,.42,wn(1.3,.42,[x?"♂  HOMBRES":"♀  MUJERES"],{bg:x?"#1251a8":"#9b2c63"}),"SS. HH. "+(x?"Hombres":"Mujeres")),p("+x",-15.925,1.6,D-.92,.34,.5,wn(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[g,x,C]of[[-9.25,-1.7,"◄ LAB. 110 · SALÓN 210"],[-14.4,.2,"ESCALERAS · SS. HH. ►"]])p("-x",g,2.98,x,1.75,.34,wn(1.75,.34,[C]),C);c(-20.55,-20.3,2.78,Ue,-2.45,.95,S),p("-x",-20.57,3.22,-.75,2.6,.72,wn(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),f(-19.4,-18.55,0,1.02,-2.45,-2.08,S),c(-19.42,-18.53,.5,.56,-2.1,-2.05,b);for(const g of[-17.5,-11.4])c(g-.52,g+.52,.02,2.42,-2.45,-2.4,q),c(g-.45,g+.45,.1,2.34,-2.4,-2.385,a("#b7c3c5",.6)),c(g+.26,g+.34,1.1,1.16,-2.385,-2.34,N);c(-16.72,-16.52,.55,1.18,-2.45,-2.28,y),f(-17.05,-16.55,0,Ue,.62,.95,xe),p("-z",-18.15,1.72,.935,1.35,1.15,ds()),p("-z",-20,1.65,.935,.72,1,wn(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),p("-z",-10.1,1.72,.92,1.7,1.1,ds());for(const g of[-2.2,.65]){c(-21.2,-7.6,3.36,3.45,g,g+.09,y);for(let x=-20;x<-8;x+=2.4)c(x,x+.07,3.36,Ue,g-.02,g+.11,y)}c(-21,-7.7,3.5,3.56,.2,.32,N);for(const g of[-19,-16.9,-14.4,-11.8,-9.4])c(g-.12,g+.12,3.59,3.63,-1.35,-.15,_);for(const g of[3,10])c(-15,-13.8,3.59,3.63,g-.1,g+.1,_);for(const[g,x]of[[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])c(g-.3,g+.3,3.59,3.63,x-.1,x+.1,_);const le=_t.x0-.25;c(le,_t.x0,0,u-.05,_t.z0,-2.45,re),c(le,_t.x0,0,u-.05,.95,_t.z1,re),c(le,_t.x0,3.12,u-.05,-2.45,.95,re),l(0,le,_t.x0,_t.z0,-2.45),l(0,le,_t.x0,.95,_t.z1),f(le,_t.x0,0,Ue,_t.z1,4.6,re),f(le,_t.x0,0,Ue,7.92,hi,re),f(le,_t.x0,0,Ue,-hi,_t.z0,re),f(_t.x0,-6.55,0,u-.7,1.35,3.85,oe);for(const g of[6.4,19.4])p("+x",-6.53,g,2.6,.62,.46,wn(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");p("+x",_t.x0+.02,3.36,-.75,1.25,.36,wn(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const ze=(g,x,C,D,U,I)=>{f(g-.06,g,.12,D+.12,x-C/2,x+C/2,L),p("+x",g+.006,D/2+.12,x,C,D,U,I),l(0,g-.25,g+.06,x-C/2,x+C/2),c(g-.28,g+.14,.08,.13,x-C/2,x+C/2,N)};ze(-6.15,4.35,.86,2.15,ul(.86,2.15,!1),"Roll-up ETI SENATI"),ze(-6.15,3.18,.9,2.2,Ch(.9,2.2),"Roll-up Dale play 1"),ze(-6.15,2.16,.9,2.2,Ch(.9,2.2),"Roll-up Dale play 2"),p("+x",_t.x0+.02,1.72,5.75,1.3,1.05,ds()),c(_t.x0,_t.x0+.015,1.1,2.35,1.02,1.34,_),p("+x",_t.x0+.02,2.65,1.16,.3,.34,wn(.3,.34,["S"],{bg:"#17824a",size:.75}));const _e=_t.x1,Pe=_t.x1+.28,dt=-.45,Nt=.85;c(_e,Pe,0,u-.05,_t.z0,dt,re),c(_e,Pe,0,u-.05,Nt,_t.z1,re),c(_e,Pe,2.55,u-.05,dt,Nt,re),l(0,_e,Pe,_t.z0,dt),l(0,_e,Pe,Nt,_t.z1);for(const g of[dt,Nt])c(_e-.035,_e+.1,0,2.55,g-.05,g+.05,q);for(const g of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])c(_e-.07,_e,g-.62,g+.62,-.31,.71,q),c(_e-.085,_e-.07,g-.52,g+.52,-.21,.61,ie),c(_e-.095,_e-.085,g-.52,g-.46,-.21,.61,N),c(_e-.1,_e-.09,g+.2,g+.46,.2,.52,_),c(_e-.05,_e,g+.9,g+1.04,-.36,.76,q);p("-x",_e-.09,11.25,-2.4,2.65,13.6,Rh("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),p("-x",_e-.09,10.85,2.8,2.65,13.4,Rh("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),c(_e-.26,_e-.12,3.25,3.38,-hi+.2,hi-.2,y);for(let g=-9;g<10;g+=1.65)c(_e-.2,_e,3.2,3.43,g,g+.08,y);const Z=wn(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});f(_e-.68,_e-.02,0,2.05,-3.55,-2.55,a("#b8161d",.5)),p("-x",_e-.69,1.08,-3.05,.88,1.82,Z,"Máquina Coca-Cola"),f(_e-.68,_e-.02,0,2.05,-2.45,-1.4,L),p("-x",_e-.69,1.12,-1.93,.92,1.7,wn(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),p("-x",_e-.015,1.7,-4.05,.85,1.05,ds()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((g,x)=>{const C=1.14+x*.37;f(_e-.52,_e-.14,.08,.88,C,C+.31,a(g,.65)),c(_e-.54,_e-.13,.88,.95,C-.01,C+.32,T),p("-x",_e-.528,.52,C+.155,.19,.2,wn(.19,.2,["♻"],{bg:g,fg:x?"#fff":"#26603c",size:.9}))}),p("-x",_e-.02,1.2,1.87,1.55,.24,wn(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),f(_e-.55,_e-.1,0,1.45,2.68,3.14,a("#16806d",.6)),p("-x",_e-.56,1.16,2.91,.4,.45,wn(.4,.45,["♻"],{bg:"#5aa646",size:.8})),f(_e-.35,_e-.24,.08,2.05,3.22,3.86,L),p("-x",_e-.36,1.06,3.54,.64,1.96,ul(.64,1.96,!0),"Roll-up negro ETI"),p("-x",_e-.02,1.68,4.22,.68,1.55,ds());function Ne(g){const x=g*hi,C=g>0?"-z":"+z";f(_t.x0,_t.x1,0,Ue,Math.min(x,x+g*.14),Math.max(x,x+g*.14),m);const D=x-g*.025,U=(I,W,ee,G,ve,Me=.05)=>c(I,W,ee,G,Math.min(D,D-g*Me),Math.max(D,D-g*Me),ve);for(let I=_t.x0+.15,W=0;I<_t.x1-1.5;I+=1.55,W++)W%5===3?U(I+.12,I+1.43,0,2.38,ie,.02):(U(I+.06,I+1.49,.08,.98,a("#dfe3dd",.85),.02),U(I+.06,I+1.49,1.05,2.34,w,.025),U(I+.75,I+.79,1.02,2.36,q,.05)),U(I-.045,I+.045,0,2.45,S,.07),U(I,I+1.55,1,1.06,q,.055);U(_t.x0,_t.x1,2.42,2.72,S,.11),U(_t.x0,_t.x1,2.72,Ue,v,.03);for(const I of[-5.2,1.1,7.4])p(C,I,1.72,x-g*.12,1.05,.72,ds());for(const I of[-2.6,4.9]){const W=g*(hi-.58);for(let ee=0;ee<4;ee++){const G=I+ee*.55;c(G,G+.49,.43,.5,W-.24,W+.24,L),c(G,G+.49,.54,.98,W+g*.22-.035,W+g*.22+.035,L)}for(const ee of[I+.1,I+2.06])c(ee,ee+.07,.08,.43,W-.2,W+.2,N);c(I,I+2.14,.34,.4,W-.04,W+.04,N),l(0,I,I+2.14,W-.28,W+.28)}for(const I of[-3.5,8.1]){const W=g*(hi-.4);f(I-.17,I+.17,0,.9,W-.17,W+.17,a("#5d3f2c",.7)),c(I-.15,I+.15,.92,1.34,W-.15,W+.15,new pn({color:7127272,transparent:!0,opacity:.7}))}for(const I of[-6.9,2.9])c(I,I+.2,.85,1.45,Math.min(D,D-g*.2),Math.max(D,D-g*.2),y);p(C,0,2.92,x-g*.16,.95,.28,wn(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}Ne(1),Ne(-1);for(const[g,x]of[[_t.z1,hi],[-hi,_t.z0]])f(_e,Pe,0,Ue,g,x,re);f(-5.6,8.2,0,.43,4.82,5.34,b),c(-5.62,8.22,.43,.5,4.76,5.4,a("#1c2d52",.65)),c(-5.6,8.2,.1,.19,4.74,4.82,S);for(const[g,x]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])f(g-.06,g+.06,0,1.02,x-.06,x+.06,L);c(-5.9,-4.6,.91,.96,6.485,6.515,L),c(-4.615,-4.585,.91,.96,6.5,7.7,L),f(-6.75,-6.45,.1,1.7,6.3,6.9,N);for(let g=0;g<4;g++)c(-6.45,-6.43,.35+g*.34,.62+g*.34,6.35,6.85,S);const Ee=_t.x0,we=_t.x1,De=(Ee+we)/2,Fe=(g,x,C,D,U=0,I=.12,W=Ee,ee=we)=>{const G=g*_t.z1,ve=G-g*U,Me=G+g*I;c(W,ee,x,C,Math.min(ve,Me),Math.max(ve,Me),D)},Ve=[Ee+.2,De,we-.2];function Je(g,x,C,D,U,I){Fe(g,x,C,I,.02,.03);const W=(we-Ee)/D;for(let ee=0;ee<=D;ee++){const G=Math.min(we-.08,Ee+ee*W);Fe(g,x,C,U,.09,0,G,G+.08)}for(const ee of[x,C-.07])Fe(g,ee,ee+.07,U,.1,0)}function Rt(g,x){Fe(g,x+.98,x+1.05,N,.07,0),Fe(g,x+.55,x+.59,N,.06,-.01);for(let C=Ee+.1;C<we;C+=1.15)Fe(g,x,x+1,N,.06,-.01,C,C+.045)}Fe(1,3.12,3.92,v,.1),Fe(1,2.94,3.05,y,.3,-.18);for(let g=Ee+.9;g<we;g+=2.5){Fe(1,2.98,3.2,y,.3,0,g,g+.07);const x=new He(new di(.15,12,8),_);x.position.set(n(g+.7),3.5,s(_t.z1-.2)),h.add(x)}Je(1,3.95,4.28,14,q,j),Fe(1,4.3,5.12,S,.34),Rt(1,5.12),Fe(1,6.5,6.57,y,.05,0);for(let g=Ee+1.2;g<we;g+=2.8){const x=new He(new di(.14,10,8),a("#f3f4f2",.4));x.position.set(n(g),6.75,s(_t.z1-.1)),h.add(x)}Fe(1,6.9,7.62,S,.16),Fe(1,7.62,8.02,v,.12),Je(1,8.05,9.25,12,q,j),Fe(1,9.3,10.05,he,.2),Fe(1,10.7,11.55,he,.28),Je(1,12.15,13.55,16,z,w);for(let g=Ee+.8;g<we;g+=2.35)Fe(1,12.55,13.15,v,.04,-.01,g,g+.48);Fe(1,13.6,14.4,he,.22),Fe(1,14.9,15.75,he,.34),Rt(1,15.75),Fe(1,18.55,19.5,he,.26),Rt(1,19.5),Fe(1,22,22.65,he,.2);for(let g=Ee+2;g<we;g+=3.6)Fe(1,18.3,18.38,_,0,.2,g,g+1.3);Fe(-1,3.15,3.98,v,.14);for(const g of[De-2.5,De+2.5])Fe(-1,3.4,3.68,_,.2,-.13,g,g+.34);Fe(-1,3.98,4.62,S,.3),Fe(-1,4.62,6.82,v,.2),Fe(-1,6.82,6.96,T,.34);for(let g=0;g<6;g++){const x=(we-Ee)/6,C=Ee+g*x+.26,D=C+x-.52;Fe(-1,5.1,6.28,j,.225,-.2,C,D);for(const U of[C,(C+D)/2,D])Fe(-1,5.06,6.32,q,.25,-.2,U-.035,U+.035)}for(const g of[8.2,12,15.8,19.55])Fe(-1,g-.85,g+.12,he,.22),Fe(-1,g+.75,g+.98,he,.12),g===12||g===19.55?Rt(-1,g+.12):Je(-1,g+1.55,g+2.55,12,q,j);Fe(-1,22.1,22.7,he,.2);for(const g of[-1,1])for(const x of Ve)Fe(g,7.95,u-.1,he,.42,-.02,x-.19,x+.19);for(const g of Ve)Fe(1,5.12,7.95,S,.14,0,g-.17,g+.17);c(Ee,-3.1,2.62,3.14,_t.z0-1.7,_t.z0+.75,S),c(Ee,-3.12,3.14,4.92,_t.z0+.68,_t.z0+.72,w),c(-3.14,-3.12,3.14,4.92,_t.z0-.2,_t.z0+.72,w);for(let g=Ee+.1;g<=-3.1;g+=.7)c(g,g+.05,3.14,4.92,_t.z0+.7,_t.z0+.76,q);for(const g of[3.14,4.1,4.9])c(Ee,-3.09,g,g+.06,_t.z0+.7,_t.z0+.76,q);c(Ee,-3.05,4.96,5.08,_t.z0-.2,_t.z0+.82,v);for(const g of[-.9,6.1])f(g-.16,g+.16,0,Ue,_t.z0-.2,_t.z0+.14,S),g>0&&f(g-.58,g-.16,0,Ue,_t.z0-.2,_t.z0+.14,Be);for(const g of[-1,1]){for(let x=Ee+1.4;x<we;x+=2.3)c(x,x+.16,3.42,Ue,Math.min(g*4.75,g*hi),Math.max(g*4.75,g*hi),Be);for(const x of[6.4,8.3])c(Ee,we,3.5,Ue,g*x-.08,g*x+.08,Be);for(let x=Ee+2.2;x<we-1;x+=4.6)for(const C of[5.7,9.1])c(x,x+1.35,3.37,3.42,g*C-.07,g*C+.07,_)}const Pt=new Gn({color:15332340,side:an,toneMapped:!1});c(Ee,we,u-.12,u-.09,-2.15,2.15,Pt);for(let g=Ee;g<=we;g+=2.325)c(g-.045,g+.045,u-.2,u-.12,-2.15,2.15,S);for(const g of[-2.15,0,2.15])c(Ee,we,u-.2,u-.12,g-.05,g+.05,N);for(const g of[-1,1]){c(Ee,we,u-.35,u-.08,Math.min(g*2.2,g*4.6),Math.max(g*2.2,g*4.6),he);for(let x=Ee+1;x<we;x+=2.1)c(x,x+.18,u-.58,u-.35,Math.min(g*2.2,g*4.6),Math.max(g*2.2,g*4.6),he)}for(let g=1;g<t;g++){for(const x of[_t.z0,_t.z1])l(g,le,Pe,x-.14,x+.14);l(g,le,_t.x0,_t.z0,_t.z1),l(g,_t.x1,Pe,_t.z0,_t.z1)}h.userData.visualRevision="ATRIO-R3";const k=$i("#796253",[4,8]),A=$i("#6b5d50",[8,2]),fe=$i("#8d999a",[2,9]);k.roughness=.91,A.roughness=.88,fe.roughness=.86;for(const g of[k,A,fe])g.bumpMap=g.map,g.bumpScale=.025,g.userData.senatiAuthored=!0;const V=a("#0B3B8C",.46),me=a("#d5d1c9",.75),se=$i("#79746c",[6,2]);se.bumpMap=se.map,se.bumpScale=.018;const ke=new Zn({color:"#b8c7c8",roughness:.16,metalness:.04,transparent:!0,opacity:.55,depthWrite:!1,side:an,clearcoat:.45,ior:1.5,envMapIntensity:1.15}),ye=Ui(512,512,(g,x,C)=>{g.fillStyle="#b9b2a6",g.fillRect(0,0,x,C);let D=923;const U=()=>(D=Math.imul(D,1664525)+1013904223>>>0)/4294967296;for(let I=0;I<220;I++){const W=U()*x,ee=U()*C;g.strokeStyle=I%3?"#827b7045":"#f5efe366",g.lineWidth=.7+U()*2,g.beginPath(),g.moveTo(W,ee),g.lineTo(W+U()*10-5,ee+40+U()*120),g.stroke()}mu(g,x,C,3500,["#b1a99d35","#eae5da32","#71695b18"],2),g.strokeStyle="#827a70",g.lineWidth=2.2,g.strokeRect(0,0,x,C),g.beginPath(),g.moveTo(x/2,0),g.lineTo(x/2,C),g.stroke(),g.strokeStyle="#e0d9cb",g.lineWidth=1,g.strokeRect(2,2,x-4,C-4)},{lit:!1,repeat:[(_t.x1-_t.x0)/1.2,(_t.z1-_t.z0)/1.2]});ye.roughness=.42,ye.metalness=.02,ye.envMapIntensity=.95,ye.bumpMap=ye.map,ye.bumpScale=.012,ye.userData.senatiAuthored=!0;const E=new He(new Cn(n(_t.x1-_t.x0),s(_t.z1-_t.z0)),ye);E.name="Atrio · porcelanato pulido de referencia",E.rotation.x=-Math.PI/2,E.position.set(n((_t.x0+_t.x1)/2),.093,0),E.receiveShadow=!0,h.add(E);for(const g of h.children){if(!g.isMesh||g===E)continue;const x=g.position;g.geometry.parameters;const C=x.x/n(1),D=x.z/s(1);C<_t.x0-.4||C>_t.x1+.4||Math.abs(D)>hi+.25||(g.material===re&&x.y>3.15?g.material=k:g.material===he&&x.y>7.5?g.material=A:g.material===oe&&x.y>3?g.material=fe:g.material===S&&x.y>3.8?g.material=V:g.material===v&&x.y>3.8?g.material=me:g.material===w&&x.y>3.1?g.material=ke:g.material===Be&&x.y>3.35&&x.y<e&&(g.material=se),[k,A,fe,se,V,me].includes(g.material)&&(g.receiveShadow=!0,g.castShadow=g.material!==me))}for(const[g,x,C,D,U]of[[_t.x0+3,u-4,0,220,22],[_t.x1-3,u-4,0,190,22],[_t.x0+2.7,3.15,0,55,9],[_t.x1-2.7,3.15,0,55,9]]){const I=new br(16771795,D,U,2);I.position.set(n(g),x,s(C)),I.castShadow=!1,h.add(I)}const F=Ui(64,64,(g,x,C)=>{const D=g.createLinearGradient(0,0,0,C);D&&(D.addColorStop(0,"#30251f40"),D.addColorStop(1,"#30251f00"),g.fillStyle=D,g.fillRect(0,0,x,C))});F.transparent=!0,F.depthWrite=!1,F.side=an;for(const g of[-1,1]){const x=new He(new Cn(n(_t.x1-_t.x0),s(.8)),F);x.rotation.x=-Math.PI/2,x.rotation.z=g===1?0:Math.PI,x.position.set(n((_t.x0+_t.x1)/2),.096,s(g*(_t.z1-.4))),h.add(x)}for(const g of h.children)g.isMesh&&g.material===Pt&&(g.material=new Gn({color:16050648,side:an,toneMapped:!1}));const R=[];function B(g,x,C,D,U={}){return g.userData.hallAction={kind:x,title:C,body:D,...U},R.push(g),g}function Y(g){return Ui(512,1024,(x,C,D)=>{x.fillStyle=g?"#ae2026":"#15191d",x.fillRect(0,0,C,D),x.fillStyle="#edf2f5",x.fillRect(24,24,464,118),x.fillStyle=g?"#b21f26":"#1a2838",x.textAlign="center",x.font="900 52px Arial",x.fillText(g?"BEBIDAS":"SNACKS",256,100),x.fillStyle="#111c25",x.fillRect(32,158,350,620);const U=["#da3838","#3e92cf","#f2bb45","#6aae55","#e4e2d1","#a65aaa"];for(let I=0;I<4;I++){for(let W=0;W<3;W++){const ee=46+W*110,G=180+I*148;x.fillStyle=U[(I*3+W)%6],x.fillRect(ee,G,76,98),x.fillStyle="#ffffffbd",x.fillRect(ee+10,G+32,56,24),x.fillStyle="#111a22",x.font="bold 18px Arial",x.fillText(String(I*3+W+1),ee+38,G+88)}x.fillStyle="#89949a",x.fillRect(37,292+I*148,337,6)}x.fillStyle="#8496a22b",x.fillRect(32,158,350,620),x.fillStyle="#242c32",x.fillRect(395,198,91,230),x.fillStyle="#63d7a6",x.fillRect(407,215,67,48),x.fillStyle="#f0f3f4";for(let I=0;I<9;I++)x.fillRect(408+I%3*23,290+Math.floor(I/3)*24,16,16);x.fillStyle="#090e12",x.fillRect(88,831,335,115),x.fillStyle="#8a9499",x.fillRect(96,831,318,13),x.fillStyle="#eef2f3",x.font="bold 26px Arial",x.fillText("RECOGE AQUÍ",256,991)})}for(const g of h.children.slice())if(g.isMesh)if(g.name==="Máquina Coca-Cola"||g.name==="Máquina de snacks"){const x=g.name==="Máquina Coca-Cola",C=Y(x);g.material=new pn({map:C.map,emissiveMap:C.map,emissive:16777215,emissiveIntensity:.65,roughness:.34,metalness:.1,side:an}),g.name=x?"Máquina Coca-Cola":"Máquina de snacks";const D=new He(x?new mn(.055,.055,.18,10):new Ei(.12,.16,.045),a(x?"#247bbc":"#e3ad34",.53));D.visible=!1,D.position.copy(g.position),D.position.x-=.12,D.position.y=.4,h.add(D);let U=0;B(g,"vending",x?"Comprar bebida":"Comprar snack","Elige un producto con créditos virtuales.",{machine:x?"drink":"snack",use:()=>{const I=++U;D.visible=!0;const W=performance.now();function ee(G){if(I!==U)return;const ve=Math.min(1,(G-W)/420);D.position.y=.68-.35*ve,D.rotation.z=ve*.85,ve<1?requestAnimationFrame(ee):setTimeout(()=>{I===U&&(D.visible=!1)},1200)}requestAnimationFrame(ee)}})}else g.name==="Roll-up ETI SENATI"?B(g,"brochure","Tomar folleto ETI","Recoge o devuelve un folleto de orientación académica."):(g.name==="Roll-up Dale play 1"||g.name==="Roll-up Dale play 2")&&B(g,"activity","Reto tecnológico","Completa una pregunta sobre redes o programación.",{activity:g.name.endsWith("1")?"network":"code"});const ne=Ui(256,512,(g,x,C)=>{g.clearRect(0,0,x,C),g.fillStyle="#285c39",g.fillRect(83,40,90,78),g.fillStyle="#548e49",g.fillRect(44,115,168,168),g.fillRect(18,131,42,167),g.fillRect(196,131,42,167),g.fillStyle="#273b3c",g.fillRect(73,280,46,165),g.fillRect(137,280,46,165),g.fillStyle="#b12329",g.fillRect(26,460,204,38)});ne.transparent=!0,ne.alphaTest=.4,ne.depthWrite=!0;for(const g of[.85,1.46]){const x=p("+x",-6.1,1.03,g,.58,2.06,ne,"Figura promocional del atrio");B(x,"activity","Reto de orientación","Pon a prueba lo que sabes del campus.",{activity:"orientation"})}const J=p("+x",-6.41,1.35,6.6,.31,.4,ul(.31,.4,!1),"Folleto ETI manipulable");return B(J,"brochure","Recoger folleto del exhibidor","Puedes recogerlo y devolverlo.",{use:g=>{J.visible=!g}}),h.userData.hallActions=R,h}function R2(i,e){const{sx:t,sz:n,root:s,M:r,surface:o,box:a,rail:h,stairs:u,ramp:c,tree:l,planter:f,bench:d,collisions:p}=e,_=de=>de/t,v=de=>de/n,m=i.frontX+3.6*t,S=i.baseX,b=i.z0-1*n,y=i.z1+1*n,N=(de,Ce,Ue,Ze,Le,Ge=0,ct="brick")=>o(de,_((Ce+Ue)/2),v((Ze+Le)/2),_(Ue-Ce),v(Le-Ze),Ge,ct);N("Atrio posterior elevado V20",S,m,b,y);const L=3.4*n,q=3.6*n,z=3.6;u("Escalera posterior hacia estacionamiento",_(m+z/2),v(L),q,z,-1.15,0,Math.PI/2);const T=1.85,w=.38,j=m+T/2+.18,ie=j+T+w,re=Math.min(y-2.1,20*n),he=re-8,oe=(re+he)/2;c("Rampa posterior superior",_(j),v(oe),T,re-he,-.575,0,Math.PI),c("Rampa posterior inferior",_(ie),v(oe),T,re-he,-1.15,-.575,0),N("Descanso intermedio de rampas",j-T/2-.06,ie+T/2+.06,he-1.85,he,-.575),N("Descanso superior de rampa",m,j+T/2+.06,re,re+1.85),N("Descanso inferior hacia estacionamiento",ie-T/2-.08,ie+T/2+.08,re,re+1.85,-1.15);const xe=[[b,L-q/2-.12],[L+q/2+.12,re-.08],[re+1.93,y]];for(const[de,Ce]of xe)Ce-de<.25||(a(s,.24,.62,Ce-de,m-.12,.31,(de+Ce)/2,r.blue,!0),a(s,.28,.06,Ce-de,m-.12,.65,(de+Ce)/2,r.white),h(s,[m-.12,.68,de],[m-.12,.68,Ce]),a(s,.04,.045,Ce-de,m-.12,1.18,(de+Ce)/2,r.steel));function Be(de,Ce,Ue){const Ze=i.frontX+.2,Le=m-1.2*t,Ge=Ce*i.leftBlockZ/9.5,ct=Ue*i.leftBlockZ/9.5,Ie=.12;N(de,Ze+Ie,Le-Ie,Ge+Ie,ct-Ie,.025,"grass");for(const[ae,le,ze,_e]of[[Ze,Ze+Ie,Ge,ct],[Le-Ie,Le,Ge,ct],[Ze+Ie,Le-Ie,Ge,Ge+Ie],[Ze+Ie,Le-Ie,ct-Ie,ct]]){const Pe=a(s,le-ae,.1,_e-ze,(ae+le)/2,.05,(ze+_e)/2,r.white,!0);Pe.name="Bordillo blanco · "+de;const dt=a(s,le-ae,.025,_e-ze,(ae+le)/2,.0125,(ze+_e)/2,r.blue,!0);dt.name="Zócalo azul · "+de}}Be("Césped superior frente al bloque blanco",7.1,11.9),Be("Césped superior al costado del portal",-1.65,.75);for(const de of[b+2.05,y-2.05]){const Ce=m-1.25*t;f(_(Ce),v(de),1.45,2.4,0),de>0&&l(_(Ce),v(de),.02,!0,!1,3);const Ue=de>0?de-3.1:de+3.1;Math.abs(Ue-L)>q/2+1.8&&d(_(m-1.45),v(Ue),Math.PI/2)}return{edge:m,center:L,rHigh:re,rLow:he,uX:j,lX:ie}}const ur=(i,e,t)=>Math.max(e,Math.min(t,i));function C2({halfX:i=15,halfZ:e=7,goalHalf:t=1.65,duration:n=180}={}){const s={active:!1,team:0,score:[0,0],remaining:n,ball:{x:0,y:.13,z:0,vx:0,vy:0,vz:0},shots:0,passes:0,goals:0,finished:!1,cooldown:0,request:0};function r(){Object.assign(s.ball,{x:0,y:.13,z:0,vx:0,vy:0,vz:0}),s.cooldown=.75}function o(u=0){Object.assign(s,{active:!0,team:u===1?1:0,score:[0,0],remaining:n,shots:0,passes:0,goals:0,finished:!1,request:0}),r()}function a(u,c,l,f=.5,d=!1){const p=s.ball,_=Math.hypot(c,l);if(!s.active||s.finished||s.cooldown>0||!_||Math.hypot(u.x-p.x,u.z-p.z)>1.55||p.y>.65)return!1;const v=d?7:7+ur(f,0,1)*12;return p.vx=c/_*v,p.vz=l/_*v,p.vy=d?.35:1.5+f*1.1,s.cooldown=.28,u.human&&(d?s.passes++:s.shots++),!0}function h(u,c){if(!s.active||s.finished)return null;if(u=ur(u,0,.035),s.remaining=Math.max(0,s.remaining-u),s.cooldown=Math.max(0,s.cooldown-u),s.request=Math.max(0,s.request-u),!s.remaining)return s.finished=!0,"finish";const l=s.ball;if(c&&s.cooldown===0&&l.y<.35&&Math.hypot(l.vx,l.vz)<3.8&&Math.hypot(c.x-l.x,c.z-l.z)<.9){const d=ur(c.x+c.dx*.65,-i+.15,i-.15),p=ur(c.z+c.dz*.65,-e+.15,e-.15);l.vx+=(d-l.x)*u*35,l.vz+=(p-l.z)*u*35}l.vy-=9.81*u,l.y+=l.vy*u,l.y<.13&&(l.y=.13,l.vy=Math.abs(l.vy)>.7?-l.vy*.36:0),l.x+=l.vx*u,l.z+=l.vz*u;const f=Math.exp(-(l.y<.15?1.75:.22)*u);if(l.vx*=f,l.vz*=f,Math.abs(l.x)>=i&&Math.abs(l.z)<t&&l.y<1.65){const d=l.x>0?0:1;return s.score[d]++,d===s.team&&s.goals++,r(),"goal"}return Math.abs(l.x)>i&&(l.x=Math.sign(l.x)*i,l.vx*=-.62),Math.abs(l.z)>e&&(l.z=Math.sign(l.z)*e,l.vz*=-.62),null}return{state:s,start:o,kick:a,step:h,reset:r}}function P2(i,e,t,{halfX:n,halfZ:s,goalHalf:r,ground:o}){const a=C2({halfX:n,halfZ:s,goalHalf:r}),h=a.state,u=Ie=>new i.MeshStandardMaterial({color:Ie,roughness:.88}),c=u("#eeede5"),l=u("#242d34"),f=u("#b88f70"),d=[u("#2355a1"),u("#dddcd2")],p=new i.Mesh(new i.SphereGeometry(.13,16,12),c);p.name="Balón físico R22",p.castShadow=!0,e.add(p);const _=new i.InstancedMesh(new i.IcosahedronGeometry(.033,0),l,12),v=new i.Object3D;for(let Ie=0;Ie<12;Ie++){const ae=1-2*(Ie+.5)/12,le=Ie*2.399963,ze=Math.sqrt(1-ae*ae);v.position.set(Math.cos(le)*ze*.12,ae*.12,Math.sin(le)*ze*.12),v.updateMatrix(),_.setMatrixAt(Ie,v.matrix)}_.instanceMatrix.needsUpdate=!0,p.add(_);const m=[],S=new i.BoxGeometry(1,1,1),b=new i.SphereGeometry(.15,10,8);function y(Ie,ae,le,ze,_e,Pe,dt,Nt,Z){const Ne=new i.Mesh(ae,le);Ne.position.set(ze,_e,Pe),Ne.scale.set(dt,Nt,Z),Ne.castShadow=!0,Ie.add(Ne)}for(let Ie=0;Ie<4;Ie++){const ae=Ie<2?0:1,le=new i.Group;le.name="Futbolista NPC "+(Ie+1),le.userData.photoReference="CAFETERIA-R13",e.add(le),y(le,S,d[ae],0,1.05,0,.35,.53,.23),y(le,b,f,0,1.48,0,1,1,1);const ze=[];for(const _e of[-1,1]){const Pe=new i.Group;Pe.position.set(_e*.1,.79,0),Pe.userData.photoReference="CAFETERIA-R13",le.add(Pe),y(Pe,S,l,0,-.35,0,.16,.7,.16),ze.push(Pe),y(le,S,f,_e*.24,1.02,0,.12,.42,.13)}m.push({g:le,legs:ze,team:ae,x:(ae===0?-1:1)*n*.48,z:(Ie%2?1:-1)*s*.55})}let N,L=null,q=0,z=!1,T=0,w=null,j="",ie=!1,re,he,oe=!0;function xe(Ie){try{he??(he=new(window.AudioContext||window.webkitAudioContext)),he.resume().catch(()=>{});const ae=he.createOscillator(),le=he.createGain(),ze=he.currentTime;ae.type=Ie==="kick"?"triangle":"sine",ae.frequency.setValueAtTime(Ie==="kick"?120:Ie==="goal"?620:880,ze),ae.frequency.exponentialRampToValueAtTime(Ie==="kick"?55:430,ze+.18),le.gain.setValueAtTime(.04,ze),le.gain.exponentialRampToValueAtTime(.001,ze+.2),ae.connect(le),le.connect(he.destination),ae.start(ze),ae.stop(ze+.21)}catch{}}const Be=Ie=>({x:Ie.x-t.x,z:Ie.z-t.z,dx:-Math.sin(Ie.yaw||0),dz:-Math.cos(Ie.yaw||0),human:!0}),de=Ie=>!!Ie&&Math.abs(Ie.x-t.x)<n+.65&&Math.abs(Ie.z-t.z)<s+.65&&Ie.floor===0;function Ce(){if(!N)return;N.hidden=!h.active;const Ie=Math.ceil(h.remaining);N.textContent="FÚTBOL LOCAL · "+(h.team===0?"AZUL":"BLANCO")+"   "+h.score[0]+" – "+h.score[1]+"   "+Math.floor(Ie/60)+":"+String(Ie%60).padStart(2,"0")+(oe?`
`+(h.finished?"Partido terminado · E para salir":"Clic izq. disparar · clic der. cargar · Q pase · R pedir pase · Tab datos · E salir")+`
Tiros `+h.shots+" · Pases "+h.passes+" · Goles de equipo "+h.goals+(z?" · Potencia "+Math.round(Math.min(1,(performance.now()-T)/1e3)*100)+"%":"")+(j?`
`+j:""):"")}function Ue(Ie,ae){a.start(Ie),L=null,q=0,j="Partido contra NPC",re=ae,ie=!1,z=!1,N||(N=document.createElement("div"),N.setAttribute("role","status"),N.style.cssText="position:fixed;top:100px;left:50%;transform:translateX(-50%);max-width:80vw;white-space:pre-line;text-align:center;background:#10243bed;color:#fff;border:1px solid #426795;border-radius:10px;padding:9px 15px;font:600 12px/1.55 system-ui;pointer-events:none;z-index:9997",document.body.append(N)),xe("whistle"),Ce()}function Ze(){h.active=!1,z=!1,w=null,L=null,Ce()}function Le(Ie,ae=!0){if(!h.active||!w)return!1;const le=Ie.toLowerCase();if(!["q","r","tab","e"].includes(le))return!1;if(!ae)return!0;if(le==="e")return Ze(),!0;if(le==="tab")return oe=!oe,Ce(),!0;if(h.finished)return!0;const ze=Be(w);if(le==="q"){const _e=m.filter(Pe=>Pe.team===h.team).sort((Pe,dt)=>Math.hypot(Pe.x-ze.x,Pe.z-ze.z)-Math.hypot(dt.x-ze.x,dt.z-ze.z))[0];a.kick(ze,_e.x-ze.x,_e.z-ze.z,.35,!0)&&xe("kick")}return le==="r"&&(h.request=2,j="Pase solicitado"),!0}function Ge(Ie,ae){if(!h.active||!w)return!1;if(Ie===2)return ae?(z=!0,T=performance.now()):z=!1,!0;if(Ie===0&&ae){const le=Be(w),ze=z?Math.min(1,(performance.now()-T)/1e3):.48;return a.kick(le,le.dx,le.dz,ze)&&(xe("kick"),j="Disparo"),z=!1,!0}return!1}function ct(Ie,ae){if(h.active&&!de(ae)&&Ze(),!h.active){p.position.set(t.x,o+.13,t.z);for(const _e of m)_e.g.position.set(t.x+_e.x,o,t.z+_e.z);return}w=ae;const le=L===null?0:Math.min(.1,Math.max(0,(Ie-L)/1e3));L=Ie,q+=le;const ze=Be(ae);for(;q>=1/60;){q-=1/60;const _e=a.step(1/60,ze);_e==="goal"&&(j="¡Gol!",xe("goal")),_e==="finish"&&(j="Partido finalizado",xe("whistle"),ie||(ie=!0,re==null||re(h.score[h.team]>h.score[1-h.team]?3:1)));for(const Pe of m){if(h.finished)continue;const dt=h.ball,Nt=Math.hypot(Pe.x-dt.x,Pe.z-dt.z);let Z=dt.x+(Pe.team===0?-.4:.4),Ne=dt.z+(Pe.z>0?.4:-.4);Nt>n*.7&&(Z=dt.x*.4+(Pe.team===0?-n*.3:n*.3),Ne=Pe.z>0?s*.45:-s*.45);const Ee=Z-Pe.x,we=Ne-Pe.z,De=Math.hypot(Ee,we)||1,Fe=Pe.team===h.team?1.85:2,Ve=Math.hypot(Pe.x-ze.x,Pe.z-ze.z);Ve>.6&&(Pe.x=ur(Pe.x+Ee/De*Fe/60,-n+.4,n-.4),Pe.z=ur(Pe.z+we/De*Fe/60,-s+.4,s-.4)),Pe.g.rotation.y=Math.atan2(Ee,we),Nt<.85&&Math.hypot(dt.vx,dt.vz)<2.2&&Ve>1&&(Pe.team===h.team&&h.request>0?(a.kick(Pe,ze.x-Pe.x,ze.z-Pe.z,.3,!0),h.request=0):(Pe.team!==h.team||Ve>2)&&a.kick(Pe,(Pe.team===0?n:-n)-Pe.x,-Pe.z,.65))}}p.position.set(t.x+h.ball.x,o+h.ball.y,t.z+h.ball.z),p.rotation.x+=h.ball.vz*le/.13,p.rotation.z-=h.ball.vx*le/.13;for(const _e of m)_e.g.position.set(t.x+_e.x,o,t.z+_e.z),_e.legs[0].rotation.x=h.finished?0:.35*Math.sin(Ie*.009),_e.legs[1].rotation.x=-_e.legs[0].rotation.x;Ce()}return{sim:a,inside:de,start:Ue,leave:Ze,input:Le,pointer:Ge,update:ct,get active(){return h.active}}}function Lx(i,e,t){const n=o=>{o.preventDefault(),o.stopImmediatePropagation()},s=o=>{var h;const a=i();!(a!=null&&a.active)||!e()||/INPUT|TEXTAREA|SELECT/.test(((h=o.target)==null?void 0:h.tagName)||"")||a.input(o.key,!o.repeat)&&n(o)},r=o=>{const a=i();a!=null&&a.active&&e()&&o.target===t&&document.pointerLockElement===t&&a.pointer(o.button,o.type==="pointerdown")&&n(o)};window.addEventListener("keydown",s,!0),window.addEventListener("pointerdown",r,!0),window.addEventListener("pointerup",r,!0),window.addEventListener("contextmenu",o=>{var a;(a=i())!=null&&a.active&&e()&&o.target===t&&o.preventDefault()},!0)}const D2=Object.freeze({start:63,end:116,anchorX:14,anchorZ:2.5,roadZ:-25.2,roadWidth:7.4,fieldX:86,fieldZ:-39,fieldLength:30,fieldWidth:14,ground:-1.15,gateX:74.5,gateWidth:2.4});function I2({root:i,X:e,Z:t,group:n,box:s,beam:r,surface:o,mat:a,board:h,collisions:u,leafGeo:c,boxGeo:l,M:f}){var ne,J;const d=D2,p=d.ground,_=n("Vía principal y campo deportivo R22");_.userData.photoReference="CAFETERIA-R13",_.userData.visualRevision="SPORTS-R22";const v=g=>e(d.anchorX-g),m=g=>t(d.anchorZ-g),S=(g,x,C,D,U,I,W)=>o(g,d.anchorX-x,d.anchorZ-C,D,U,I,W);_.userData.layoutRevision="SPORTS-STAIRS-R22.5";const b=a("#174a98",.94),y=a("#938a7d",.96),N=a("#d9dad3",.94),L=a("#303b3d",.88,.22),q=a("#dba440",.9),z=a("#a5a7a0",.96);a("#568448",.96);const T=a("#4b773e",.96),w=a("#796348",.97),j=a("#375f38",.96),ie=a("#bd4b30",.92),re=a("#858e91",.5,.5);for(const g of[y,b,z,N])g.userData.senatiSurface="concrete";L.userData.senatiSurface="metal",w.userData.senatiSurface="bark";const he=new ln;function oe(g,x,C,D,U,I,W,ee,G=!1,ve=_){const Me=s(ve,e(x),C,t(D),v(U),I,m(W),ee,G);return Me.name=g,Me}function xe(g,x,C=.025,D=L,U=_){return r(U,[v(g[0]),g[1],m(g[2])],[v(x[0]),x[1],m(x[2])],C,D)}function Be(g,x,C,D=l,U=_){const I=new Rn(D,C,x.length);I.name=g;for(let W=0;W<x.length;W++){const[ee,G,ve,Me,Oe,qe,It=0]=x[W],Xt=U===i.getObjectByName("Relieve distante vía lateral R21");he.position.set(Xt?e(ee):v(ee),G,Xt?t(ve):m(ve)),he.scale.set(Me,Oe,qe),he.rotation.set(0,It,0),he.updateMatrix(),I.setMatrixAt(W,he.matrix)}return I.instanceMatrix.needsUpdate=!0,I.computeBoundingSphere(),I.castShadow=I.receiveShadow=!0,U.add(I),I}function de(g,x,C,D,U={}){const I=new Ft;I.name=g,I.position.set(v(x),p,m(C)),I.userData.campusAction={kind:"info",title:g,body:D,range:1.6,priority:-2,...U},_.add(I)}S("Terreno de conexión R22",89.5,-31.75,53,50.5,p-.015,"road"),S("Prolongación vía principal R22",89.5,d.roadZ,53,7.4,p,"road"),S("Enlace desde escaleras azules R22.4",61.65,d.roadZ,2.7,1.65,p,"road"),S("Vereda campo R22",89.5,-30,53,2.2,p+.12,"concrete"),S("Vereda académica R22",93.5,-20.1,45,2,p+.12,"concrete"),S("Explanada de concreto junto al campo R22.5",66.8,-34.3,6.7,6.3,p+.12,"concrete"),S("Jardines académicos R22",93.5,-17.9,45,2.4,p+.12,"grass");const Ce=[];for(let g=63;g<116;g+=2.5)for(const x of[-28.9,-21.5])(x===-28.9||g>=71)&&Ce.push([g+Math.min(2.5,116-g)/2,p+.06,x,e(Math.min(2.5,116-g)),.12,t(.14)]);Be("Bordillos amarillos R22",Ce,q);for(let g=0;g<8;g++)oe("Paso peatonal pintado R22",2.2,.008,.45,79,p+.025,-28.1+g*.83,N);for(let g=0;g<5;g++)oe("Reparación discreta pavimento",.85,.009,.61,68+g*9,p+.024,-25.9+g%2*.65,z),oe("Registro de drenaje R22",.53,.012,.38,69+g*9,p+.145,-29.75,L);const Ue=n("Campo de fútbol SENATI R22");Ue.userData.photoReference="CAFETERIA-R13",Ue.userData.visualRevision="FOOTBALL-R22",S("Campo de fútbol · césped deportivo R22",86,-39,32,16,p+.035,"grass");const Ze=[];for(let g=0;g<5;g++)Ze.push([73.2+g*6.4,p+.05,-39,e(3.18),.009,t(15.8)]);Be("Franjas césped deportivo",Ze,T,l,Ue);function Le(g,x,C,D){oe("Línea blanca campo",C,.009,D,g,p+.066,x,N,!1,Ue)}for(const g of[71,101])Le(g,-39,.075,14);for(const g of[-46,-32])Le(86,g,30,.075);Le(86,-39,.075,14);const Ge=new He(new yr(1.85,1.92,48),N);Ge.rotation.x=-Math.PI/2,Ge.position.set(v(86),p+.072,m(-39)),Ge.scale.set(e(1),t(1),1),Ue.add(Ge);for(const g of[-1,1]){const x=86+g*15,C=x+g*.85;Le(x-g*3.2,-39,.075,6.1);for(const ee of[-42.05,-35.95])Le(x-g*1.6,ee,3.2,.075);Le(x-g*2.2,-39,.13,.13);const D=new Ft;D.name="Portería con red 3D",D.userData.photoReference="CAFETERIA-R13",Ue.add(D);for(const ee of[-40.65,-37.35])xe([x,p+.06,ee],[x,p+1.71,ee],.035,N,D),xe([x,p+1.71,ee],[C,p+1.45,ee],.025,N,D),xe([C,p+.06,ee],[C,p+1.45,ee],.025,N,D);xe([x,p+1.71,-40.65],[x,p+1.71,-37.35],.035,N,D);const U=[],I=(ee,G)=>U.push(v(ee[0]),ee[1],m(ee[2]),v(G[0]),G[1],m(G[2]));for(let ee=0;ee<=16;ee++){const G=-40.65+ee*3.3/16;I([x,p+1.71,G],[C,p+1.45,G]),I([C,p+1.45,G],[C,p+.06,G])}for(let ee=0;ee<8;ee++){const G=p+.08+ee*.195;I([C,G,-40.65],[C,G,-37.35]);for(const ve of[-40.65,-37.35])I([x,G,ve],[C,G,ve])}const W=new Qt;W.setAttribute("position",new Vt(U,3)),D.add(new Mr(W,new ks({color:"#e4e3d9",transparent:!0,opacity:.85})))}function ct(g,x){const C=Math.hypot(x[0]-g[0],x[1]-g[1]),D=(x[0]-g[0])/C,U=(x[1]-g[1])/C,I=Math.abs(D)>.5;oe("Muro amarillo perimetral campo",I?C:.17,.58,I?.17:C,(g[0]+x[0])/2,p+.29,(g[1]+x[1])/2,q,!0,Ue);const W=[],ee=(Oe,qe,It,Xt,yt,ot)=>W.push(v(Oe),qe,m(It),v(Xt),yt,m(ot));for(let Oe=0;Oe<=Math.ceil(C/.19);Oe++){const qe=Math.min(C,Oe*.19),It=g[0]+D*qe,Xt=g[1]+U*qe;ee(It,p+.58,Xt,It,p+3.55,Xt)}for(let Oe=p+.58;Oe<=p+3.56;Oe+=.19)ee(g[0],Oe,g[1],x[0],Oe,x[1]);const G=new Qt;G.setAttribute("position",new Vt(W,3));const ve=new Mr(G,new ks({color:"#293436"}));ve.name="Malla metálica campo",Ue.add(ve);const Me=[];for(let Oe=0;Oe<=Math.ceil(C/2.4);Oe++){const qe=Math.min(C,Oe*2.4);Me.push([g[0]+D*qe,p+1.8,g[1]+U*qe,.065,3.6,.065])}Be("Postes del cerramiento",Me,L,l,Ue);for(const Oe of[p+.62,p+3.55])xe([g[0],Oe,g[1]],[x[0],Oe,x[1]],.026,L,Ue)}const Ie=d.gateX-d.gateWidth/2,ae=d.gateX+d.gateWidth/2;ct([70,-47],[102,-47]),ct([70,-47],[70,-31]),ct([102,-47],[102,-31]),ct([70,-31],[Ie,-31]),ct([ae,-31],[102,-31]);const le=n("Portón deportivo abierto R22",v(Ie),p,m(-31));le.userData.photoReference="CAFETERIA-R13";const ze=new Ft;ze.userData.photoReference="CAFETERIA-R13",le.add(ze),ze.rotation.y=3*Math.PI/2;const _e=e(d.gateWidth);for(let g=0;g<=12;g++)s(ze,.035,2.65,.035,_e*g/12,1.325,0,L);for(const g of[.08,1.25,2.65])s(ze,_e,.06,.055,_e/2,g,0,L);const Pe={x0:v(Ie)-.06,x1:v(Ie)+.06,z0:m(-31),z1:m(-31)+_e},dt={x0:v(ae),x1:v(Ie),z0:m(-31)-.06,z1:m(-31)+.06};u.push(Pe);let Nt=Math.PI/2,Z=null,Ne=!1;function Ee(g,x){var U;const C=!x||x.floor!==0||Math.hypot(x.x-v(d.gateX),x.z-m(-31))<3.5||((U=x.peers)==null?void 0:U.some(I=>I.floor===0&&Math.hypot(I.x-v(d.gateX),I.z-m(-31))<3.5)),D=Z===null?.03:Math.min(.08,Math.max(0,(g-Z)/1e3));if(Z=g,Nt=vr.clamp(Nt+(C?1:-1)*D*4,0,Math.PI/2),ze.rotation.y=Math.PI+Nt,C&&Ne){const I=u.indexOf(dt);I>=0&&u.splice(I,1),Ne=!1}else!C&&Nt<.03&&!Ne&&(u.push(dt),Ne=!0)}le.userData.updateGate=Ee,S("Acceso al campo deportivo R22",d.gateX,-30.8,2.3,1.6,p+.035,"concrete");const we=[];for(let g=0;g<13;g++){const x=70.4+g*2.45;Math.abs(x-d.gateX)<1.65||(we.push([x,p+.48,-29.4,1,1,1]),u.push({x0:v(x)-.09,x1:v(x)+.09,z0:m(-29.4)-.09,z1:m(-29.4)+.09}))}Be("Bolardos cilíndricos amarillos R22",we,q,new mn(.078,.095,.96,12)),de("Jugar fútbol · E",d.gateX,-32.15,"Partido de tres minutos contra NPC. Elige equipo. El portón se abre automáticamente al acercarte.",{football:!0,range:2});const De=n("Punto de llegada campo R22.2",v(62.3),p,m(-25.2));De.userData.visualOnly=!0,De.userData.photoReference="CAFETERIA-R13";const Fe=n("Señal de acceso al campo R22.2",v(74.5),p,m(-28.2));Fe.userData.photoReference="CAFETERIA-R13",s(Fe,.08,1.65,.08,0,.825,0,L),h(Fe,`CAMPO DE FÚTBOL
↑ ACCESO`,2.15,.66,0,1.78,0,"#174a98");const Ve=n("Señal junto a escaleras azules R22.4",v(64.2),p,m(-28));Ve.userData.photoReference="CAFETERIA-R13",s(Ve,.075,1.55,.075,0,.775,0,L),h(Ve,"CAMPO DE FÚTBOL →",2.15,.46,0,1.67,0,"#174a98",Math.PI/2);const Je=P2(x2,Ue,{x:v(86),z:m(-39)},{halfX:e(15),halfZ:t(7),goalHalf:t(1.65),ground:p+.06});i.userData.football=Je,S("Patio posterior talleres deportivos R22",86,-51.8,38,8.2,p,"road");for(let g=0;g<3;g++){const x=74+g*12,C=10.8,D=7,U=-53,I=3.9+g*.2,W=U+D/2,ee=U-D/2,G=n("Taller industrial R22 "+(g+1));G.userData.photoReference="CAFETERIA-R13",oe("Muro posterior taller",C,I,.22,x,p+I/2,ee,y,!0,G);for(const qe of[-1,1])oe("Muro lateral taller",.22,I,D,x+qe*C/2,p+I/2,U,y,!0,G),oe("Paño frontal taller",C/2-1,I,.22,x+qe*(C/4+.5),p+I/2,W,N,!0,G),oe("Columna azul taller",.23,I,.3,x+qe*(C/2-.15),p+I/2,W+.03,b,!0,G),oe("Ventanal horizontal taller",C/2-1.5,1.02,.045,x+qe*(C/4+.5),p+2.63,W+.13,f.glass,!1,G);const ve=.27,Me=Math.tan(ve)*e(C/2);for(const qe of[-1,1]){const It=oe("Cubierta metálica a dos aguas",C/2/Math.cos(ve)+.18,.12,D+.4,x+qe*C/4,p+I+Me/2,U,y,!1,G);It.rotation.z=qe*ve;for(let Xt=0;Xt<15;Xt++){const yt=oe("Nervadura cubierta",C/2/Math.cos(ve),.025,.035,x+qe*C/4,p+I+Me/2+.075,U-D/2+Xt*D/14,re,!1,G);yt.rotation.z=qe*ve}}const Oe=new _i;Oe.moveTo(-e(C/2),0),Oe.lineTo(e(C/2),0),Oe.lineTo(0,Me),Oe.closePath();for(const qe of[W,ee]){const It=new He(new ho(Oe),new pn({color:"#b9b1a2",roughness:.96,side:an}));It.position.set(v(x),p+I,m(qe)),It.name="Tímpano taller industrial",G.add(It)}oe("Dintel superior taller",2.1,I-2.6,.26,x,p+(I+2.6)/2,W,b,!1,G),S("Recepción taller "+(g+1),x,U,C-.35,D-.35,p,"concrete");for(const qe of[-1,1]){oe("Mesa de trabajo provisional",1.45,.12,.72,x+qe*2,p+.9,U+.5,z,!0,G);for(const It of[-.6,.6])for(const Xt of[-.25,.25])oe("Pata mesa taller",.055,.84,.055,x+qe*2+It,p+.42,U+.5+Xt,L,!1,G);oe("Armario técnico provisional",.8,1.8,.48,x+qe*3,p+.9,U-2.5,b,!0,G)}de("Taller industrial "+(g+1),x,W-.8,"Área de formación técnica provisional. La distribución interior no está confirmada por las fotografías.")}const Rt=n("Edificación académica azul y blanca R22");Rt.userData.photoReference="CAFETERIA-R13",S("Acceso académico vía principal R22",100,-16.8,25,3.4,p+.12,"concrete");const Pt=-15,k=-6.5;oe("Muro beige longitudinal R22",27,5.6,.26,91.5,p+2.8,Pt,y,!0,Rt);for(const g of[107.2,113.8])oe("Columna alta azul SENATI R22",.48,6.2,.7,g,p+3.1,Pt-.25,b,!0,Rt);for(const g of[107.95,113.05])oe("Paño blanco académico R22",1.5,3.2,.22,g,p+1.6,Pt,N,!0,Rt),oe("Vidrio académico R22",1.35,2.3,.055,g,p+1.5,Pt-.14,f.glass,!1,Rt);oe("Volumen superior acceso",7.3,2.25,8.5,110.5,p+4.35,(Pt+k)/2,N,!1,Rt),oe("Cubierta entrada académica",7.6,.22,8.7,110.5,p+5.6,(Pt+k)/2,b,!1,Rt),oe("Muro posterior recepción",7.3,3.25,.24,110.5,p+1.625,k,y,!0,Rt);for(const g of[106.9,114.1])oe("Muro lateral recepción",.23,3.25,8.4,g,p+1.625,(Pt+k)/2,y,!0,Rt);S("Recepción académica R22",110.5,-10.75,7,8.1,p+.12,"tile"),h(Rt,"SENATI",e(5.8),.72,v(110.5),p+3.7,m(Pt-.36),"#174a98",0).name="Letrero SENATI R22",h(Rt,`SENATI
TECNOLOGÍA Y
FORMACIÓN`,e(1.75),3.2,v(88),p+2.5,m(Pt-.15),"#174a98",0).name="Banner institucional vía principal R22",de("Información académica R22",110.5,-14,"Recepción académica recreada. Las aulas no visibles no se han modelado.");const A=i.getObjectByName("Relieve distante vía lateral R21");if(A){let U=function(ee,G){const ve=(ee-135)/92,Me=Math.sin(Math.PI*Math.min(1,Math.max(0,ve)));return Math.max(0,Me*(22+10*Math.sin(G*.035)+7*Math.cos(G*.061)+3*Math.sin(G*.115)))};for(const ee of[...A.children])A.remove(ee),(ne=ee.geometry)==null||ne.dispose(),(J=ee.material)==null||J.dispose();A.position.set(0,-1.3,0);const g=[],x=[],C=18,D=60;for(let ee=0;ee<=C;ee++)for(let G=0;G<=D;G++){const ve=135+ee*92/C,Me=-130+G*260/D;if(g.push(e(ve),U(ve,Me),t(Me)),ee<C&&G<D){const Oe=ee*(D+1)+G;x.push(Oe,Oe+D+1,Oe+1,Oe+1,Oe+D+1,Oe+D+2)}}const I=new Qt;I.setAttribute("position",new Vt(g,3)),I.setIndex(x),I.computeVertexNormals(),A.add(new He(I,new pn({color:"#78828e",roughness:1,side:an})));const W=[];for(let ee=0;ee<480;ee++){const G=145+ee*47%540/10,ve=-73+ee*73%1460/10,Me=.65+ee%4*.24;W.push([G,U(G,ve)+Me/2-.18,ve,e(.8+ee%3*.35),Me,t(.7+ee%5*.16)])}for(let ee=0;ee<4;ee++)Be("Viviendas lejanas instanciadas "+ee,W.filter((G,ve)=>ve%4===ee),[N,y,z,a("#b09b86",.96)][ee],l,A)}const fe=[];function V(g,x,C,D,U){const I=n(U?"Árbol florido vía R22":"Árbol ornamental vía R22",v(g),p+.12,m(x));I.userData.photoReference="CAFETERIA-R13",r(I,[0,0,0],[.24,C*.54,.1],.18,w),r(I,[.24,C*.54,.1],[.55,C*.86,0],.11,w);const W=new Ft;W.userData.photoReference="CAFETERIA-R13",I.add(W),fe.push(W);const ee=new Rn(c,j,94);for(let G=0;G<94;G++){const ve=G*2.399963,Me=D*Math.sqrt((G+.5)/94);he.position.set(Math.cos(ve)*Me,C*.83+Math.sin(G*2.1)*.35,Math.sin(ve)*Me*.75),he.scale.set(.25+G%5*.055,.14+G%3*.04,.31),he.rotation.set(G*.23,ve,0),he.updateMatrix(),ee.setMatrixAt(G,he.matrix)}ee.instanceMatrix.needsUpdate=!0,ee.computeBoundingSphere(),ee.castShadow=!0,W.add(ee);for(let G=0;G<9;G++){const ve=G*2.399963,Me=Math.cos(ve)*D,Oe=Math.sin(ve)*D*.75;r(I,[.2,C*.43,0],[Me*.77,C*.77,Oe*.77],.06,w);for(let qe=0;qe<3;qe++)r(I,[Me*.65,C*.71,Oe*.65],[Me*(.9+qe*.08)+.17,C*.83+qe*.1,Oe*(.9+qe*.08)],.018,w)}if(U){const G=new Rn(c,ie,55);for(let ve=0;ve<55;ve++){const Me=ve*2.399963,Oe=D*.92*Math.sqrt((ve+.5)/55);he.position.set(Math.cos(Me)*Oe,C*.86+Math.sin(ve)*.21,Math.sin(Me)*Oe*.72),he.scale.set(.13,.09,.15),he.updateMatrix(),G.setMatrixAt(ve,he.matrix)}G.instanceMatrix.needsUpdate=!0,G.computeBoundingSphere(),W.add(G);for(let ve=0;ve<11;ve++){const Me=ve*2.4;r(I,[Math.cos(Me)*D*.7,C*.78,Math.sin(Me)*D*.53],[Math.cos(Me)*D*.73,C*.78-.46,Math.sin(Me)*D*.55],.027,w)}}u.push({x0:v(g)-.22,x1:v(g)+.22,z0:m(x)-.22,z1:m(x)+.22})}for(const[g,x]of[73,82,91,100,105].entries())V(x,-17.9,3.7+g%3*.45,1.2+g%2*.3,g%2===0);const me=[];new Ei(1,1,1);const se=new di(.15,10,8),ke=a("#b58c6d",.91),ye=a("#245394",.91);for(let g=0;g<5;g++){const x=n("Estudiante en circulación R22 "+(g+1),v(72+g*7),p+.12,m(g%2?-20.1:-30));x.userData.photoReference="CAFETERIA-R13",s(x,.34,.51,.22,0,1.08,0,g%3===0?N:ye),s(x,.28,.37,.13,0,1.07,-.16,L);const C=new He(se,ke);C.position.y=1.48,x.add(C);const D=[];for(const U of[-1,1]){const I=new Ft;I.userData.photoReference="CAFETERIA-R13",I.position.set(U*.1,.8,0),x.add(I),s(I,.16,.7,.17,0,-.35,0,L),s(I,.17,.1,.23,0,-.75,.04,L),D.push(I),s(x,.12,.42,.13,U*.24,1.02,0,ke)}me.push({g:x,legs:D,x:72+g*7,z:g%2?-20.1:-30,phase:g*1.7})}const E=new pn({color:"#e6e3d9",roughness:.6,emissive:"#ffe4b5",emissiveIntensity:0}),F=[];for(const[g,x]of[67,77,88,99,110].entries()){const C=n("Alumbrado vía R22",v(x),p,m(-21.65));C.userData.photoReference="CAFETERIA-R13";const D=a(g===0?"#858e91":"#874438",.86,.2);r(C,[0,0,0],[0,5.1,0],.055,D);for(const I of g===0?[-1,1]:[-1]){const W=new yc([new $(0,4.75,0),new $(0,5.12,I*.18),new $(0,5.52,I*.85),new $(0,5.58,I*1.25)]);C.add(new He(new fo(W,12,.035,6,!1),D)),s(C,.24,.09,.36,0,5.55,I*1.3,L),s(C,.18,.024,.3,0,5.49,I*1.3,E)}const U=new br("#ffe1b4",0,11,2);U.position.set(0,5.35,-1.1),C.add(U),F.push(U)}let R=null,B=-1/0;const Y=i.userData.tickCafeR16;return i.userData.tickCafeR16=(g,x)=>{var D,U,I;if(Y==null||Y(g,x),!R&&g-B>1e3){let W=i;for(;W.parent;)W=W.parent;R=W.getObjectByName("Cielo atmosférico · solo visual"),B=g}const C=((I=(U=(D=R==null?void 0:R.material)==null?void 0:D.uniforms)==null?void 0:U.night)==null?void 0:I.value)||0;E.emissiveIntensity=C*1.7;for(const W of F)W.intensity=C&&x&&Math.hypot(x.x-W.parent.position.x,x.z-W.parent.position.z)<13?C*35:0;for(let W=0;W<fe.length;W++)fe[W].rotation.z=.008*Math.sin(g*.0012+W);Ee(g,x);for(const W of me){const ee=g*55e-5+W.phase,G=v(W.x+1.35*Math.sin(ee));if(!x||Math.hypot(x.x-G,x.z-W.g.position.z)>.75)W.g.position.x=G,W.g.rotation.y=Math.cos(ee)>0?Math.PI/2:-Math.PI/2,W.legs[0].rotation.x=.28*Math.sin(g*.006+W.phase),W.legs[1].rotation.x=-W.legs[0].rotation.x;else for(const ve of W.legs)ve.rotation.x=0}Je.update(g,x)},{zone:_,field:Ue,game:Je}}const zx=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],Re=(i,e=.83,t=0)=>new pn({color:i,roughness:e,metalness:t}),L2=vr.clamp;function Ux(i,e){const t={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return t?Math.abs(Number(i.pos_x)-t.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2+t.frontOffset))<.03:!1}function Nx(i,e){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(e/2-1.5))<.03}function ps(i,e,t,n,s,r){const o=i/2,a=e/2,h=new Qt;h.setAttribute("position",new Vt([-o,r,-a,o,r,-a,o,s,a,-o,s,a,-o,n,-a,o,n,-a,o,t,a,-o,t,a],3)),h.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const u=h.toNonIndexed();return u.computeVertexNormals(),u}function z2(i,{width:e=56,depth:t=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:o}={}){var se,ke,ye;const a=new Ft;a.name="Exterior · recorrido del video 1–7",i.add(a);const h=e/56,u=t/38,c=E=>E*h,l=E=>E*u,f=[...r],d=[],p=[],_={blue:Re(n),white:Re("#ecece6"),concrete:Re("#aaa79e"),stone:Re("#6c706e"),yellow:Re("#d6ad59"),steel:Re("#adb7b9",.29,.75),black:Re("#232e34"),red:Re("#a53b34"),green:Re("#78a349"),grass:Re("#648c40"),foliage:Re("#34633d"),leaf:Re("#487a44"),trunk:Re("#75634d"),glass:Re("#253d42",.26,.3),orange:Re("#ed783a"),bag:Re("#40ac69"),violet:Re("#a29dc4"),lilac:Re("#c0badb")},v=new Ei(1,1,1),m=new pr(1,1);function S(E,F,R,B,Y,ne,J,g,x=!1){const C=new He(v,g);if(C.scale.set(F,R,B),C.position.set(Y,ne,J),C.castShadow=R>.15,C.receiveShadow=!0,E.add(C),x){C.updateWorldMatrix(!0,!1);const D=new Ni().setFromObject(C);f.push({x0:D.min.x,x1:D.max.x,z0:D.min.z,z1:D.max.z})}return C}function b(E,F=0,R=0,B=0){const Y=new Ft;return Y.name=E,Y.position.set(F,R,B),a.add(Y),p.push(E),Y}function y(E,F,R,B=.035,Y=_.steel){const ne=new $(...F),J=new $(...R),g=J.clone().sub(ne),x=new He(new mn(B,B,g.length(),6),Y);return x.position.copy(ne.add(J).multiplyScalar(.5)),x.quaternion.setFromUnitVectors(new $(0,1,0),g.normalize()),E.add(x),x}function N(E){const F=document.createElement("canvas");F.width=F.height=256;const R=F.getContext("2d");R.fillStyle=E==="asphalt"?"#26292c":E==="road"?"#a8a9a6":E==="brick"?"#8d9290":E==="grass"?"#6f9245":E==="tile"?"#bcbeb9":"#b5b4ad",R.fillRect(0,0,256,256);let B=78;const Y=()=>(B=B*1664525+1013904223>>>0,B/4294967296);for(let J=0;J<2400;J++){const g=Y();R.fillStyle=`rgba(${g>.5?"255,255,230":"40,48,30"},.09)`,R.fillRect(Y()*256,Y()*256,1+Y()*3,1+Y()*3)}if(R.strokeStyle=E==="brick"?"#616a68":"#92948e",R.lineWidth=1,E==="brick")for(let J=-32;J<288;J+=32)for(let g=-64;g<288;g+=64)R.strokeRect(g+(J%64?32:0),J,64,32);else if(E==="tile")for(let J=0;J<4;J++)R.strokeRect(J*64,0,64,256);else if(E==="road"){R.strokeStyle="#7f817e",R.lineWidth=2,R.strokeRect(0,0,256,256),R.lineWidth=1,R.strokeStyle="#8d8f8b";for(let J=0;J<3;J++){R.beginPath();let g=Y()*256,x=Y()*256;R.moveTo(g,x);for(let C=0;C<7;C++)g+=(Y()-.5)*60,x+=(Y()-.2)*40,R.lineTo(g,x);R.stroke()}}else E!=="grass"&&E!=="asphalt"&&R.strokeRect(0,0,256,256);const ne=new kn(F);return ne.colorSpace=hn,ne.wrapS=ne.wrapT=Jn,E==="brick"&&(ne.center.set(.5,.5),ne.rotation=Math.PI/4),ne}const L={road:N("road"),asphalt:N("asphalt"),brick:N("brick"),concrete:N("concrete"),grass:N("grass"),tile:N("tile")},q=new Map;function z(E,F,R,B,Y,ne=0,J="concrete"){F=c(F),R=l(R),B=c(B),Y=l(Y);const g=`${J}:${B}:${Y}`;if(!q.has(g)){const C=L[J].clone(),D=J==="tile"?4:J==="brick"?2:J==="road"?6:4,U=J==="tile"?1.18:D;C.repeat.set(B/D,Y/U),q.set(g,new pn({map:C,roughness:.97}))}const x=S(a,B,.12,Y,F,ne-.06+(d.length+1)*15e-5,R,q.get(g));if(x.name=E,ne>-1.1){const C=ne-.1,D=S(a,B-.02,C+1.31,Y-.02,F,(C-1.31)/2,R,_.concrete);D.name="Relleno · "+E}return d.push({x0:F-B/2,x1:F+B/2,z0:R-Y/2,z1:R+Y/2,y:ne}),x}function T(E,F,R,B,Y,ne,J,g="#1251cb",x=0){const C=document.createElement("canvas");C.width=1024,C.height=512;const D=C.getContext("2d");D.fillStyle=g,D.fillRect(0,0,1024,512),D.fillStyle="#fff",D.textAlign="center",D.textBaseline="middle";const U=F.split(`
`);D.font=`bold ${U.length>3?49:68}px Arial`,U.forEach((ee,G)=>D.fillText(ee,512,256+(G-(U.length-1)/2)*86,970));const I=new kn(C);I.colorSpace=hn;const W=new He(new Cn(R,B),new Gn({map:I,side:an}));return W.position.set(Y,ne,J),W.rotation.y=x,E.add(W),W}function w(E,F,R){y(E,[F[0],F[1]+1,F[2]],[R[0],R[1]+1,R[2]]);const B=Math.ceil(Math.hypot(R[0]-F[0],R[2]-F[2])/1.8);for(let Y=0;Y<=B;Y++){let ne=Y/B;const J=F.map((g,x)=>g+(R[x]-g)*ne);y(E,J,[J[0],J[1]+1,J[2]],.027)}}function j(E,F,R,B,Y,ne,J,g=0,x=!1){const C=b(E,c(F),0,l(R));C.rotation.y=g;const D=8;for(let U=0;U<D;U++){const I=(J-ne)*(U+1)/D;S(C,B,I,Y/D,0,ne+I/2,Y/2-(U+.5)*Y/D,x?_.yellow:_.stone),S(C,B,.022,.055,0,ne+I+.012,Y/2-U*Y/D-.04,_.steel)}for(const U of[-B/2+.16,0,B/2-.16])w(C,[U,ne,Y/2],[U,J,-Y/2]);d.push({x0:c(F)-B/2,x1:c(F)+B/2,z0:l(R)-Y/2,z1:l(R)+Y/2,stairs:!0,x:c(F),z:l(R),rot:g,w:B,run:Y,low:ne,high:J})}function ie(E,F,R,B,Y,ne,J,g=0,x){const C=b(E,c(F),0,l(R));C.rotation.y=g;const D=new He(ps(B,Y,ne,J,x??ne-.13,x??J-.13),_.concrete);D.name="Superficie de la rampa",D.receiveShadow=!0,C.add(D);for(const U of[-1,1]){const I=U*B/2,W=new He(ps(.16,Y,ne+.69,J+.69,ne-.05,J-.05),U<0?_.blue:_.white);W.position.x=I,W.castShadow=W.receiveShadow=!0,C.add(W),w(C,[I,ne,Y/2],[I,J,-Y/2]),W.updateWorldMatrix(!0,!1);const ee=new Ni().setFromObject(W);f.push({x0:ee.min.x,x1:ee.max.x,z0:ee.min.z,z1:ee.max.z})}if(x===void 0)for(let U=.18;U<Y;U+=.18){const I=ne+(J-ne)*U/Y;S(C,B,.012,.018,0,I+.012,Y/2-U,_.stone)}d.push({ramp:!0,x:c(F),z:l(R),rot:g,w:B,run:Y,low:ne,high:J})}function re(E,F,R=0,B=!1,Y=!1,ne=B?6.3:4.1){E=c(E),F=l(F);const J=b(B?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",E,R,F),g=ne,x=B?g/6.3:1;if(y(J,[0,0,0],[.13*x,g,0],B?.21*x:.15,_.trunk),y(J,[0,0,0],[.025*x,1.1*x,0],B?.22*x:.16,_.white),B)for(let C=0;C<9;C++){let D=C*Math.PI*2/9;const U=new He(m,_.leaf);U.scale.set(.46*x,.18*x,2.1*x),U.position.set(Math.sin(D)*1.2*x,g-.25*x,Math.cos(D)*1.2*x),U.rotation.set(-.25,D,0),J.add(U)}else for(let C=0;C<5;C++){let D=C*2.4;y(J,[.06,2.1,0],[Math.cos(D),g-.5,Math.sin(D)],.055,_.trunk);const U=new He(m,C%2?_.foliage:_.leaf);if(U.scale.set(1.45,.9,1.35),U.position.set(Math.cos(D)*.65,g-.2+C%2*.35,Math.sin(D)*.65),U.castShadow=!0,J.add(U),Y){const I=new He(m,Re("#bc684c"));I.scale.set(.9,.18,.7),I.position.copy(U.position).add(new $(0,.8,0)),J.add(I)}}return f.push({x0:E-.25,x1:E+.25,z0:F-.25,z1:F+.25}),J}function he(E,F,R,B,Y=0,ne=!1){const J=c(E),g=l(F),x=c(R),C=l(B),D=b("Jardinera elevada · piedra y césped");if(S(D,x,.45,C,J,Y-.22,g,_.stone,!0),z("Césped",E,F,R-.16,B-.16,Y+.02,"grass"),ne)for(let U=0;U<Math.ceil(R/.9);U++){const I=c(E-R/2+(U+.5)*R/Math.ceil(R/.9)),W=new He(m,_.foliage);W.scale.set(.75,.9,.72),W.position.set(I,Y+.8,g),D.add(W);for(let ee=0;ee<3;ee++){const G=new He(m,ee%2?_.violet:_.lilac);G.scale.set(.1,.08,.1),G.position.set(I+.35*Math.cos(U+ee*2),Y+1+ee*.15,g+.6),D.add(G)}}return D}function oe(E,F,R=0){const B=b("Agave",c(E),R,l(F));for(let Y=0;Y<9;Y++){const ne=Y*2.4,J=new He(new gs(.11,.85,4),_.leaf);J.position.set(Math.cos(ne)*.22,.32,Math.sin(ne)*.22),J.rotation.set(Math.cos(ne)*.5,0,Math.sin(ne)*.5),B.add(J)}}function xe(E,F,R=0,B=0){const Y=b("Banca de granito oscuro",c(E),B,l(F));Y.rotation.y=R,S(Y,3.3,.16,.72,0,.47,0,_.black,!0);for(const ne of[-1.2,1.2])S(Y,.24,.4,.62,ne,.2,0,_.stone)}function Be(E,F,R=!1){const B=b(R?"Farola doble":"Poste rojo con luminaria",c(E),-1.15,l(F));S(B,.3,.3,.3,0,.15,0,_.red),y(B,[0,0,0],[0,6,0],.065,R?_.steel:_.red);for(const Y of R?[-1,1]:[1])y(B,[0,5.5,0],[Y*.95,6.2,0],.045),S(B,.43,.09,.22,Y*1,6.2,0,_.white)}function de(E,F,R=-1.15){const B=b("Cono naranja",c(E),R,l(F));S(B,.45,.045,.45,0,.025,0,_.orange);const Y=new He(new gs(.19,.67,10),_.orange);Y.position.y=.36,B.add(Y);const ne=new He(new mn(.1,.13,.11,10),_.white);ne.position.y=.4,B.add(ne)}function Ce(E,F,R,B,Y=0,ne=!1){const J=b(E,c(F),0,l(R));J.rotation.y=Y;for(let g=-B/2;g<=B/2;g+=ne?.2:.35)S(J,.035,2.45,.035,g,1.23,0,_.black);for(const g of[.2,1.2,2.4])S(J,B,.055,.065,0,g,0,_.black);for(const g of[-B/2,B/2])S(J,.12,2.65,.12,g,1.32,0,_.black);ne&&w(J,[-B/2,0,0],[B/2,0,0])}function Ue(E,F,R="#d9dfe0",B=0,Y=!1,ne=!1){const J=b(Y?"Camión de prácticas":ne?"Furgón estacionado":"Auto estacionado",c(E),-1.15,l(F));J.rotation.y=B;const g=Re(R,.4,.25);S(J,1.85,.57,Y?5.8:4.1,0,.68,0,g,!0),S(J,1.67,ne?1.55:.82,Y?1.7:ne?3.4:2.25,0,ne?1.7:1.28,Y?1.85:-.1,g),S(J,1.52,.52,.035,0,ne?1.95:1.48,Y?2.72:ne?1.72:1.04,_.glass);for(const x of[-1,1]){S(J,.03,.49,Y?1.38:1.9,x*.85,1.45,Y?1.85:-.1,_.glass);for(const C of[-1.36,1.36]){const D=new He(new mn(.35,.35,.18,12),_.black);D.rotation.z=Math.PI/2,D.position.set(x*.91,.36,C),J.add(D)}S(J,.39,.15,.04,x*.55,.75,Y?2.93:2.07,_.white)}if(Y){S(J,1.88,.16,4,0,1.02,-.9,_.stone);for(const x of[-2.7,-.9,.8])S(J,1.85,.43,.07,0,1.3,x,_.white)}}z("Suelo general",4,0,144,112,-1.3),z("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),z("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),z("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const Ze=s?s.westX/h:-29;z("Plaza de las zonas de seguridad 3 y 4",(Ze-49)/2,0,Ze+49,46,0),z("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),o||z("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),z("Vereda junto a talleres",0,-30.1,88,2.2,-.96),z("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),z("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const Le=-34.4,Ge=b("Acceso 2 · muro azul y escalinata"),ct=b("Vía lateral y jardines R21");ct.userData.photoReference="CAFETERIA-R13",ct.userData.visualRevision="SIDE-ROAD-R21";const Ie={wallStart:-17.45,wallEnd:23.5,wallZ:21.2,walkZ:22.2,walkWidth:1.45,walkY:-.96};{const E=Re("#16417d",.89),F=Re("#a39f94",.96),R=Re("#c8a34c",.93),B=Re("#525858",.97),Y=Re("#a3abad",.42,.6);E.userData.senatiSurface="concrete",F.userData.senatiSurface="concrete",Y.userData.senatiSurface="metal";const{wallStart:ne,wallEnd:J,wallZ:g,walkY:x}=Ie,C=S(Ge,c(J-ne),1.9,l(.29),c((ne+J)/2),-.2,l(g),E,!0);C.name="Muro azul longitudinal junto a pirámide";const D=S(Ge,c(J-ne),.065,l(.35),c((ne+J)/2),.785,l(g),E);D.name="Coronación del muro azul";const U=document.createElement("canvas");U.width=U.height=256;const I=U.getContext("2d");I.fillStyle="#5d6563",I.fillRect(0,0,256,256);for(let ve=-2;ve<18;ve++)for(let Me=-2;Me<18;Me++){const Oe=((ve-Me)%4+4)%4;if(Oe!==0&&Oe!==3)continue;const qe=129+(ve*17+Me*31+1e3)%22;I.fillStyle="rgb("+qe+","+(qe+3)+","+(qe+1)+")",I.fillRect(ve*16+1,Me*16+1,(Oe===0?32:16)-2,(Oe===0?16:32)-2)}const W=new kn(U);W.colorSpace=hn,W.wrapS=W.wrapT=Jn,W.repeat.set(c(J-ne)/1.7,l(Ie.walkWidth)/1.7),W.rotation=Math.PI/4;const ee=z("Vereda adoquinada de la pista",(ne+J)/2,Ie.walkZ,J-ne,Ie.walkWidth,x,"brick");ee.material=new pn({map:W,roughness:.96}),ee.material.userData.senatiSurface="concrete";for(let ve=ne;ve<J;ve+=2.4){const Me=Math.min(2.4,J-ve),Oe=S(ct,c(Me),.18,l(.13),c(ve+Me/2),-1.055,l(Ie.walkZ+Ie.walkWidth/2),Math.round((ve-ne)/2.4)%4===0?R:F);Oe.name="Bordillo lateral de concreto"}for(const ve of[-13.4,-3.5,6.1,15.7]){const Me=S(ct,.48,.012,.43,c(ve),x+.012,l(22.13),B);Me.name="Registro técnico vereda R21";for(let Oe=0;Oe<6;Oe++)S(ct,.018,.01,.37,c(ve)+(Oe-2.5)*.066,x+.022,l(22.13),Y)}const G=b("Seto recortado junto al muro azul");G.userData.photoReference="CAFETERIA-R13";for(const[ve,Me]of[[-2.2,3.1],[8.9,2.2],[19.2,3],[29,3]]){const Oe=S(G,c(Me),.42,l(.55),c(ve),-.78,l(33.05),_.foliage,!0);Oe.name="Seto bajo jardín académico"}for(const ve of[-2,10,22,33])re(ve/h,33.2/u,-.96,!1,!1,5.4);for(const ve of[4,16,28]){const Me=b("Palma cica",ve,-.96,34.4);for(let Oe=0;Oe<10;Oe++){const qe=Oe*Math.PI*2/10,It=new He(new gs(.09,1.5,4),_.leaf);It.position.set(Math.cos(qe)*.5,.8,Math.sin(qe)*.5),It.rotation.set(Math.sin(qe)*1,0,Math.cos(qe)*1),Me.add(It)}S(Me,.14,.8,.14,0,.4,0,_.trunk)}}o||z("Terraza trasera",32.3/h,0,3.9/h,59/u,0,"concrete"),S(a,c(87),.18,.16,0,-1.08,l(31.6),_.yellow);for(const E of[-28.2,-22.55])S(a,c(89),.16,.14,0,-1.08,l(E),_.yellow);const ae=b("Patio de circulación y corredores R20");ae.userData.photoReference="CAFETERIA-R13",ae.userData.visualRevision="CIRCULATION-R20";{let D=function(We,Te,pe,Ae,M,P,X,H,O=!1){const K=S(ae,c(Te),pe,l(Ae),c(M),P,l(X),H,O);return K.name=We,K},U=function(We,Te,pe=.035,Ae=J){return y(ae,[c(We[0]),We[1],l(We[2])],[c(Te[0]),Te[1],l(Te[2])],pe,Ae)},I=function(We,Te,pe,Ae){const M=new Ft;M.name=We,M.position.set(c(Te),-1.15,l(pe)),M.userData.campusAction={kind:"info",title:We,body:Ae,range:1.5,priority:-2},ae.add(M)},Me=function(We,Te,pe,Ae){const M=b(We,c(Te),0,l(24.8));M.userData.photoReference="CAFETERIA-R13",M.userData.circulationR20=!0;const P=c(pe),X=l(ve),H=(G-ee)/W;for(let O=0;O<W;O++){const K=(O+1)*H,ce=S(M,P,K,X/W,0,ee+K/2,X/2-(O+.5)*X/W,B);ce.name="Peldaño R20 "+(O+1);const te=S(M,P,.012,.025,0,ee+K+.006,X/2-O*X/W-.021,J);te.name="Nariz de peldaño"}d.push({stairs:!0,stepCount:W,x:c(Te),z:l(24.8),rot:0,w:P,run:X,low:ee,high:G});for(const O of[-1,1]){const K=O*(P/2+.07),ce=c(Te)+K,te=Ae?.82:.12,ue=new He(ps(Ae?.24:.14,X,ee+te,G+te,-1.3,-1.3),Ae?Re("#153a74",.94):B);ue.name="Protección lateral inclinada R20",ue.position.x=K,ue.castShadow=ue.receiveShadow=!0,M.add(ue),w(M,[K,ee,X/2],[K,G,-X/2]),Ae&&(y(M,[K,ee+te,X/2],[K,G+te,-X/2],.045,J),y(M,[K-O*.145,ee+.65,X/2],[K-O*.145,G+.65,-X/2],.035,J)),f.push({x0:ce-(Ae?.12:.075),x1:ce+(Ae?.12:.075),z0:l(23),z1:l(26.6)})}return M},pt=function(We,Te,pe,Ae,M,P){const X=b(We,c(Te),Oe,l(pe));X.userData.photoReference="CAFETERIA-R13",y(X,[0,0,0],[.22,Ae*.58,.1],.16,x),y(X,[.22,Ae*.58,.1],[.65,Ae*.88,.12],.105,x);const H=new Ft;H.position.set(.3,Ae*.7,0),H.userData.photoReference="CAFETERIA-R13",X.add(H),be.push(H);for(let K=0;K<7;K++){const ce=K*2.399963,te=Math.cos(ce),ue=Math.sin(ce);y(X,[.18,Ae*.43,0],[te*M*.72,Ae*.84,ue*M*.58],.045,x)}const O=new Rn(m,C,78);O.name="Follaje irregular R20";for(let K=0;K<78;K++){const ce=K*2.399963,te=M*Math.sqrt((K+.5)/78);$e.position.set(Math.cos(ce)*te,Ae*.16+Math.sin(K*1.9)*.38,Math.sin(ce)*te*.77);const ue=.27+K%5*.065;$e.scale.set(ue*1.6,ue*.72,ue*1.25),$e.rotation.set(K*.22,ce,0),$e.updateMatrix(),O.setMatrixAt(K,$e.matrix)}O.instanceMatrix.needsUpdate=!0,O.computeBoundingSphere(),O.castShadow=!0,H.add(O);{const K=new Rn(m,gt,33);for(let ce=0;ce<33;ce++){const te=ce*2.399963,ue=M*.9*Math.sqrt((ce+.5)/33);$e.position.set(Math.cos(te)*ue,Ae*.16+.42+Math.sin(ce)*.19,Math.sin(te)*ue*.7),$e.scale.set(.18,.13,.2),$e.updateMatrix(),K.setMatrixAt(ce,$e.matrix)}K.instanceMatrix.needsUpdate=!0,K.computeBoundingSphere(),H.add(K)}return f.push({x0:c(Te)-.24,x1:c(Te)+.24,z0:l(pe)-.24,z1:l(pe)+.24}),X};const E=Re("#12468e",.94),F=Re("#16365d",.91),R=Re("#cbc7ba",.96),B=Re("#a29e94",.95);Re("#87393e",.92);const Y=Re("#263238",.89),ne=Re("#d1a249",.88),J=Re("#b3b9b9",.37,.65),g=Re("#79674e",.97),x=Re("#736047",.96),C=Re("#3e6237",.96);for(const We of[E,R,B])We.userData.senatiSurface="concrete";J.userData.senatiSurface="metal",z("Corredor inferior R20 · pavimento",-39.3,32.65,19.4,12.1,-1.15,"road"),z("Descanso inferior derecho R20",-47.05,27.35,3.8,1.5,-1.15,"road");const W=8,ee=-1.15,G=0,ve=3.6;Me("Escalinata amarilla del inicio",Le,5.8,!0),Me("Escalera central del patio R20",-40.9,3.6,!1),Me("Escalera junto a Administración R20",-46.3,2.5,!1);for(const[We,Te]of[[-49,-47.72],[-44.88,-42.84],[-38.96,-37.44],[-31.34,-30.3]]){D("Borde macizo del patio superior",Te-We,.18,.18,(We+Te)/2,.09,23,E,!0),U([We,.94,23],[Te,.94,23],.035);for(const pe of[We,Te])U([pe,.08,23],[pe,.94,23],.028)}const Oe=-1.15,qe=2.12,It=32.1,Xt=37.75;D("Losa superior terraza R20",19.4,.24,5.9,-39.3,qe-.12,34.95,B),D("Viga azul longitudinal continua",19.5,.48,.33,-39.3,qe-.34,It,E);for(const We of[-48.85,-44.5,-40.2,-35.9,-31.65,-29.7])D("Columna azul corredor inferior",.24,qe-Oe-.3,.26,We,(qe+Oe-.3)/2,It,E,!0);for(const[We,Te]of[[-43.25,-40.85],[-39.55,-37.35],[-36.05,-33.85],[-32.55,-29.65]]){const pe=(We+Te)/2,Ae=Te-We;D("Muro modular de bloques claros",Ae,2.26,.24,pe,Oe+1.13,35.7,_.white,!0),D("Franja inferior azul oscuro",Ae,.62,.07,pe,Oe+.31,35.55,F);for(let P=Oe+.72,X=0;P<Oe+2.2;P+=.2,X++){D("Junta horizontal de bloques",Ae,.012,.012,pe,P,35.5,B);for(let H=We+.18+X%2*.2;H<Te-.08;H+=.4)D("Junta vertical de ladrillo",.012,.19,.012,H,P+.095,35.5,B)}D("Ventana horizontal bajo cubierta",Ae,.36,.065,pe,1.43,35.52,Y);const M=T(ae,`INFORMACIÓN
AVISOS`,c(Math.min(1.3,Ae-.2)),.6,c(pe),Oe+1.48,l(35.48),"#813e43");M.name="Panel informativo corredor R20"}for(const We of[-40.2,-36.7,-33.2])D("Dintel de acceso modular",1.24,.38,.24,We,1.3,35.7,F),D("Marco lateral de acceso",.09,2.18,.12,We-.57,Oe+1.09,35.56,Y),D("Marco lateral de acceso",.09,2.18,.12,We+.57,Oe+1.09,35.56,Y),D("Hoja azul de puerta académica abierta",.075,2.08,.98,We+.53,Oe+1.04,36.23,F,!0);D("Límite posterior del pabellón",13.9,2.95,.24,-36.55,Oe+1.475,Xt,R,!0);for(const We of[-48.9,-44.6])for(const Te of[34.9,37.55])D("Columna del pasadizo abierto derecho",.15,2.92,.16,We,Oe+1.46,Te,Y,!0);for(const We of[-46.65,-42,-37.7,-33.4])D("Luminaria bajo corredor",.72,.045,.18,We,1.84,33.25,_.white);for(const We of[32.03,37.87]){for(let Te=-48.9;Te<=-29.65;Te+=1.6)U([Te,qe,We],[Te,qe+1.03,We],.027);for(const Te of[.26,.57,1.02])U([-48.9,qe+Te,We],[-29.65,qe+Te,We],.028)}for(const We of[-48.9]){for(const Te of[32.03,34,36,37.87])U([We,qe,Te],[We,qe+1.03,Te],.027);for(const Te of[.26,.57,1.02])U([We,qe+Te,32.03],[We,qe+Te,37.87],.028)}D("Caseta técnica blanca de terraza",3.25,1.35,1.95,-39.5,qe+.675,36.25,R),D("Cubierta de caseta técnica",3.45,.12,2.12,-39.5,qe+1.41,36.25,Y);for(const We of[-40.2,-38.8])D("Conducto de ventilación",.24,.68,.24,We,qe+1.67,36.25,J);const yt=new mn(.065,.079,.73,12),ot=[-47.85,-44.2,-42.85,-38.8,-37.6,-35.7,-33.9,-31.8,-30.2];for(const We of ot){const Te=new He(yt,ne);Te.name="Bolardo amarillo R20",Te.position.set(c(We),Oe+.365,l(30.45)),Te.castShadow=!0,ae.add(Te),f.push({x0:c(We)-.08,x1:c(We)+.08,z0:l(30.45)-.08,z1:l(30.45)+.08})}const be=[],$e=new ln,gt=Re("#bd542d",.93);for(const[We,Te,pe,Ae]of[[-37.8,30.95,1.05,.85]])D("Jardinera inferior de concreto",pe,.22,Ae,We,Oe+.11,Te,R,!0),D("Tierra jardinera inferior",pe-.14,.025,Ae-.14,We,Oe+.23,Te,g);pt("Árbol florido de circulación R20",-37.8,30.95,4.1,2.2);for(const[We,Te,pe,Ae]of[[-43.3,21.9,1.35,.8],[-44.7,22.4,.85,.85],[-42,20.7,1.1,.65]])D("Reparación de pavimento patio superior",pe,.012,Ae,We,.017,Te,B);D("Marco de registro técnico R20",.74,.012,.56,-43.3,.024,21.9,Y),D("Tapa de registro técnico R20",.66,.012,.48,-43.3,.032,21.9,R),I("Panel de circulación académica",-41,34.6,"Corredor inferior del campus. Las conexiones de la terraza superior se mantienen pendientes de referencia fotográfica."),I("Información de seguridad del desnivel",-45,31.35,"Utiliza las escaleras y pasamanos. Los bolardos separan las áreas de circulación.");const ht=b("NPC corredor inferior R20",c(-39),Oe,l(33.55));ht.userData.photoReference="CAFETERIA-R13";const et=Re("#ba9073",.9);S(ht,.38,.51,.23,0,1.09,0,E);const At=new He(new di(.16,12,8),et);At.position.y=1.5,ht.add(At);const lt=[];for(const We of[-1,1]){const Te=new Ft;Te.position.set(We*.105,.85,0),Te.userData.photoReference="CAFETERIA-R13",ht.add(Te),S(Te,.16,.72,.18,0,-.36,0,Y),S(Te,.18,.1,.24,0,-.76,.04,Y),lt.push(Te),S(ht,.12,.43,.13,We*.25,1.07,0,et)}ae.userData.animate=We=>{const Te=We*.001;ht.position.x=c(-39+2.2*Math.sin(Te*.36)),ht.rotation.y=Math.cos(Te*.36)>0?Math.PI/2:-Math.PI/2,lt[0].rotation.x=.32*Math.sin(Te*6),lt[1].rotation.x=-lt[0].rotation.x;for(let pe=0;pe<be.length;pe++)be[pe].rotation.z=.015*Math.sin(Te*1.2+pe)}}for(let E=0;E<8;E++)S(a,c(.45),.012,l(4.8),c(Le+E*.75-2.625),-1.135,l(29),_.white);for(const E of[-8,14])for(let F=0;F<8;F++){const R=S(ct,c(2.6),.008,l(.43),c(E),-1.138,l(24.25+F*.83),_.white);R.name="Paso peatonal lateral R21"}const le=-29,ze=-18.8,_e=24.35;ie("Rampa junto al acceso 2",(le+ze)/2,_e,l(2.2),c(ze-le),-1.15,0,Math.PI/2,-1.27),z("Descanso inferior de la rampa frontal",ze+.9,_e,1.8,2.2,-1.15),S(Ge,c(2.3),1.03,l(3.25),c(le-1.15),-.635,l(23.825),_.concrete),z("Descanso superior de la rampa frontal",le-1.15,23.825,2.3,3.25,0,"brick"),S(Ge,c(2.3),.69,.16,c(le-1.15),.345,l(25.45),_.blue,!0);for(const E of[8,-8]){const F=b("Zona de seguridad circular",c(-39),.022,l(E)),R=new He(new dr(4.3,64),Re("#83b3a2"));R.rotation.x=-Math.PI/2,F.add(R);const B=new He(new yr(4.25,4.36,64),_.yellow);B.rotation.x=-Math.PI/2,B.position.y=.005,F.add(B);const Y=T(F,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");Y.rotation.x=-Math.PI/2}for(const E of[12,-13]){const F=he(-30.1,E,3.4,5.8,0);oe(-30.5,E-1),oe(-29.4,E+1),re(-30,E,0),xe(-32.9,E,Math.PI/2),T(F,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,c(-28.25),2,l(E),"#147faa",-Math.PI/2)}if(s){const{westX:E,blueX:F,recessStart:R,recessEnd:B,blueStart:Y,doorX:ne,doorZ:J,halfWidth:g}=s,x=c(-31.8),C=ne-x;z("Atrio de concreto de la entrada",(x+ne)/(2*h),(R+B)/(2*u),C/h,(B-R)/u,0,"concrete");const D=c(3.6);z("Losetas grises bajo el pórtico",(ne-D/2)/h,J/u,D/h,(2*g+.36)/u,0,"tile");const U=b("Borde amarillo y rejilla frente al acceso");S(U,.065,.016,l(2.55),ne-c(2.5),.016,J,_.yellow);const I=E-c(1.6);S(U,.58,.018,2*g+.17,I,.014,J,_.stone);for(let It=0;It<9;It++)S(U,.021,.008,2*g+.11,I-.25+It*.062,.026,J,_.black);const W=.18,ee=E-c(2.6),G=J-g-.55,ve=Y-.05,Me=(It,Xt,yt,ot,be)=>z(It,(Xt+yt)/(2*h),(ot+be)/(2*u),(yt-Xt)/h,(be-ot)/u,W,"concrete");Me("Vereda elevada izquierda",ee,E,-l(19),G),Me("Vereda elevada derecha",ee,E,ve,l(19)),Me("Vereda elevada bajo el pórtico",E,F,ve,B);for(const[It,Xt]of[[-l(19),G],[ve,l(19)]])S(a,.18,W+.012,Xt-It,ee+.07,(W+.012)/2,(It+Xt)/2,_.yellow);for(const It of[G,ve])S(a,E-ee,.02,.12,(E+ee)/2,W+.008,It,_.yellow);const Oe=(F-c(.75))/h,qe=(Y+(B-Y)*.57)/u;he(Oe,qe,1.1,2.3,W),re(Oe,qe,W,!0,!1,2.68),oe(Oe-.2,qe+.72,W);for(const It of[.34,.82])xe((E-c(.75))/h,(Y+(B-Y)*It)/u,Math.PI/2,W)}{let G=function(Q,ge,Xe,st,tt,at,Dt,Wt,cn=!1){const fn=S(E,c(ge),Xe,l(st),c(tt),at,l(Dt),Wt,cn);return fn.name=Q,fn},ve=function(Q,ge,Xe,st,tt,at){const Dt=st-Xe,Wt=at-tt,cn=(Xe+st)/2,fn=(tt+at)/2;G(Q,.028,Wt,Dt,ge,fn,cn,U,!0);for(const Sn of[Xe,st])G("Montante de mampara",.075,Wt+.06,.065,ge+.018,fn,Sn,ne);for(const Sn of[tt,at])G("Marco horizontal",.075,.065,Dt,ge+.018,Sn,cn,ne);G("Travesaño negro superior",.06,.048,Dt,ge+.026,at-.56,cn,ne);for(const Sn of[1.1,1.29])G("Franja ámbar del vidrio",.014,.064,Dt-.1,ge+.029,Sn,cn,g)},It=function(Q,ge){const Xe=(Q+ge)/2,st=ge-Q;G("Mampara terraza R28",st,2.74,.032,Xe,1.42,-5.03,qe,!0);for(const tt of[Q,ge])G("Montante terraza R28",.055,2.86,.075,tt,1.43,-5.03,ne);for(const tt of[.06,2.22,2.79])G("Travesaño terraza R28",st,.055,.075,Xe,tt,-5.03,ne);G("Franja naranja terraza R28",st-.055,.075,.018,Xe,1.17,-4.995,g)},Lt=function(Q,ge,Xe,st,tt,at,Dt,Wt,cn=!1){return G(Q,Qe(st-ge),at,je(tt-Xe),te((ge+st)/2),Dt,ue((Xe+tt)/2),Wt,cn)},Gt=function(Q,ge,Xe,st,tt){const at=new Ft;return at.name=Q,at.position.set(c(ge),Xe,l(st)),at.userData.campusAction=tt,E.add(at),at},jt=function(Q,ge,Xe,st){return Gt(Q,te(ge),0,ue(Xe),st)},xi=function(Q,ge,Xe,st){const tt=new Rn(ge,Xe,st.length);tt.name=Q;for(let at=0;at<st.length;at++){const[Dt,Wt,cn,fn,Sn,On]=st[at];ii.position.set(c(Dt),Wt,l(cn)),ii.scale.set(c(fn),Sn,l(On)),ii.rotation.set(0,0,0),ii.updateMatrix(),tt.setMatrixAt(at,ii.matrix)}return tt.instanceMatrix.needsUpdate=!0,tt.computeBoundingSphere(),tt.castShadow=tt.receiveShadow=!0,E.add(tt),tt},Ke=function(Q,ge,Xe,st,tt,at){const Dt=new He(ge,Xe);return Dt.name=Q,Dt.position.set(c(st),tt,l(at)),Dt.castShadow=Dt.receiveShadow=!0,E.add(Dt),Dt},Ot=function(Q,ge,Xe=!1){G("Mesa rectangular de cafetería",.72,.065,1.12,Q,.76,ge,Xe?D:B);for(const at of[-.27,.27])for(const Dt of[-.46,.46])G("Pata metálica de mesa",.045,.72,.045,Q+at,.36,ge+Dt,ne);const st=c(-52+Q),tt=l(3+ge);f.push({x0:st-.46,x1:st+.46,z0:tt-.46,z1:tt+.46});for(const at of[-1,1]){G("Asiento de silla",.38,.09,.38,Q+.74*at,.45,ge,D),Gt("Asiento cafetería",Q+.74*at,0,ge,{kind:"bench",title:"Sentarse · silla de cafetería",seatTop:.495,yaw:at>0?Math.PI/2:-Math.PI/2,range:1.2,priority:-1}),G("Respaldo de silla",.065,.37,.39,Q+.93*at,.68,ge,D);for(const Dt of[-.14,.14])for(const Wt of[-.14,.14])G("Pata de silla",.032,.43,.032,Q+.74*at+Dt,.22,ge+Wt,ne)}},Kt=function(Q,ge,Xe,st,tt){G(Q,st,.36,tt,ge,.23,Xe,C,!0),G("Base rojiza de banca",st+.025,.08,tt+.025,ge,.04,Xe,x),G("Coronación rojiza de banca",st+.09,.075,tt+.09,ge,.4125,Xe,x)};const E=b("Cafetería y caseta técnica",c(-52),0,l(3));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="CAFE-R18",E.userData.interiorRevision="CAFE-INTERIOR-R28";const F=Re("#123b79",.96),R=Re("#103366",.92),B=Re("#898276",.96),Y=Re("#b7b7ac",.87),ne=Re("#242b30",.43,.52),J=Re("#bfc4c5",.3,.72),g=Re("#ce8d36",.57),x=Re("#843f36",.8),C=Re("#a39c90",.96),D=Re("#bda078",.82);D.name="Madera cafetería",D.userData.senatiSurface="wood";const U=new Zn({color:"#a9c1bf",metalness:0,roughness:.21,transparent:!0,opacity:.24,depthWrite:!1,side:an,envMapIntensity:.8,clearcoat:.25});U.userData.senatiAuthored=!0;const I=Re("#eeebe0",.9),W=Re("#535753",.88),ee=new pn({color:"#f0e5c7",emissive:"#fff0c8",emissiveIntensity:.65,roughness:.7});B.userData.senatiSurface="concrete",F.userData.senatiSurface="concrete",ne.userData.senatiSurface="metal",C.userData.senatiSurface="concrete",z("Cafetería · piso y paso lateral",-52,3,7.6,12.2,0,"road"),z("Cafetería · ampliación de planta R25",-54.575,2.05,9.95,7.96,0,"road"),z("Cafetería · terraza de concreto",-50.5,-5.65,10.1,6.5,0,"tile"),z("Salida posterior pasadizo R17",-55.05,7.55,1.75,2.3,0,"road"),z("Conexión posterior al patio R17",-54.8,9.18,1.95,1.05,0,"road"),G("Muro superior rugoso del edificio lateral",5.9,2.75,.34,-.55,6.5,5.68,B),G("Canto superior del edificio lateral",5.9,.25,.62,-.55,7.94,5.62,B);for(const Q of[-2.95,-.85,1.25,2.35])G("Pilar estructural izquierdo",.24,2.65,.48,Q,6.47,5.42,B),G("Viga estructural izquierda",1.72,.2,.36,Q+.62,5.44,5.4,B);for(const Q of[-1.9,.2,1.85])G("Vano oscuro retranqueado nivel superior",1.32,1.54,.055,Q,6.55,5.48,W);G("Techo bajo continuo del pasadizo",5.75,.16,2.25,-.38,2.8,4.39,Y);for(const Q of[-2.25,-.65,.95])G("Luz del pasadizo",.28,.035,.46,Q,2.7,4.36,ee);const Me=Re("#a7282b",.78,.15);for(const Q of[1.75,2.15]){y(E,[c(Q),.1,l(5.31)],[c(Q),2.68,l(5.31)],.055,Me);for(const ge of[.55,1.75,2.45])G("Abrazadera contra incendios",.15,.085,.12,Q,ge,5.31,Me)}G("Gabinete rojo pasadizo",.48,.83,.19,1.25,1.15,5.3,Me),G("Visor gabinete pasadizo",.31,.55,.025,1.25,1.15,5.19,U);const Oe=T(E,`INFORMACIÓN
SEGURIDAD`,c(1),.68,c(.05),1.85,l(5.36),"#245184",Math.PI);Oe.name="Panel de avisos del pasadizo",G("Muro posterior de cafetería",.18,3.15,8.1,-7.64,1.575,-.95,W,!0),G("Muro lateral derecho azul",5.62,3.15,.18,-4.9,1.575,-5.03,F,!0);const qe=new Zn({color:"#e0edef",roughness:.09,metalness:0,transparent:!0,opacity:.12,depthWrite:!1,side:an,clearcoat:.9});qe.userData.senatiAuthored=!0;for(const[Q,ge]of[[-2.07,-.85],[-.8,.36],[.41,.76],[2.02,2.38]])It(Q,ge);G("Dintel acristalado terraza R28",4.51,.37,.12,.155,2.965,-5.03,R),G("Cristal superior de acceso terraza R28",1.26,.45,.032,1.39,2.54,-5.03,qe);for(const Q of[.76,2.02])G("Jamba acceso terraza R28",.07,2.83,.1,Q,1.415,-5.03,ne,!0);G("Hoja abierta terraza R28",.78,2.2,.035,.34,1.14,-5.12,qe);for(const Q of[-.05,.73])G("Marco hoja terraza R28",.045,2.24,.055,Q,1.14,-5.12,ne);for(const Q of[.04,2.24])G("Marco hoja terraza R28",.82,.045,.055,.34,Q,-5.12,ne);G("Franja hoja terraza R28",.75,.075,.018,.34,1.17,-5.095,g);const Xt=T(E,"SALIDA",.72,.23,c(1.39),2.69,l(-4.96),"#38674c",0);Xt.name="Salida sobre mampara terraza R28",Xt.material.userData.senatiAuthored=!0,G("Muro lateral del salón hacia pasillo",10.1,3.15,.18,-2.66,1.575,3.12,R,!0),G("Muro alto del corredor izquierdo",5,5.15,.3,-.05,2.575,5.65,B,!0),G("Zócalo azul del corredor",5.05,1.05,.34,-.05,.525,5.46,F);for(const Q of[-1.65,-.1,1.45]){G("Ventana lateral del corredor",1.25,1.34,.06,Q,1.83,5.44,U);for(const ge of[Q-.625,Q+.625])G("Marco lateral del corredor",.065,1.44,.085,ge,1.83,5.39,ne);for(const ge of[1.16,2.5])G("Marco horizontal lateral",1.28,.065,.085,Q,ge,5.39,ne)}const yt=-4.93+406*7.96/642,ot=.83,be=2.32;for(const[Q,[ge,Xe]]of[[-4.88,-3.45],[-3.39,yt-ot-.08],[yt+ot+.08,1.88],[1.94,3]].entries())ve("Mampara cafetería "+(Q+1),2.42,ge,Xe,.09,2.77);G("Jamba azul central",.18,2.91,.14,2.44,1.455,yt-ot-.07,F,!0),G("Inserto beige vertical de columna",.035,1.58,.1,2.545,1.25,yt-ot-.07,B),G("Jamba azul derecha",.27,2.91,.32,2.44,1.455,-5.02,F,!0),G("Jamba secundaria de acceso",.18,2.91,.14,2.44,1.455,yt+ot+.07,F,!0),G("Jamba azul izquierda del acceso",.28,2.91,.24,2.44,1.455,3.11,F,!0);const $e=[];for(const Q of[-1,1]){const ge=new Ft;ge.name="Puerta corredera de acceso "+Q,ge.userData.photoReference="CAFETERIA-R13",E.add(ge);const Xe=yt+Q*.43;S(ge,c(.045),2.5,l(.83),0,1.28,0,U);for(const st of[-.415,.415])S(ge,c(.085),2.59,l(.048),0,1.29,l(st),ne);for(const st of[.035,2.54])S(ge,c(.085),.065,l(.86),0,st,0,ne);for(const st of[1.1,1.29])S(ge,c(.052),.058,l(.77),0,st,0,g);S(ge,c(.12),.38,.045,c(.04),1.22,l(-Q*.31),J),ge.position.set(c(2.32),0,l(Xe+Q*.83)),$e.push({g:ge,z:Xe,side:Q})}const gt={x0:c(-52+be-.05),x1:c(-52+be+.05),z0:l(3+yt-ot-.06),z1:l(3+yt+ot+.06)};let pt=1,ht=null,et=!1;E.userData.updateDoors=(Q,ge)=>{var tt;const Xe=!ge||(ge.floor===void 0||ge.floor===0)&&Math.hypot((ge.x-c(-49.68))/h,(ge.z-l(3+yt))/u)<2.05||!!((tt=ge==null?void 0:ge.peers)!=null&&tt.some(at=>at.floor===0&&Math.hypot((at.x-c(-49.68))/h,(at.z-l(3+yt))/u)<2.05)),st=ht===null?.03:Math.max(0,Math.min(.08,(Q-ht)/1e3));ht=Q,pt=vr.clamp(pt+(Xe?1:-1)*st*2.7,0,1);for(const{g:at,z:Dt,side:Wt}of $e)at.position.z=l(Dt+Wt*.83*pt);if(Xe&&et){const at=f.indexOf(gt);at>=0&&f.splice(at,1),et=!1}else!Xe&&pt<.03&&!et&&(f.push(gt),et=!0)},G("Carril superior puertas",.14,.075,3.24,2.31,2.67,yt,ne),G("Dintel de acceso",.16,.12,1.68,2.46,2.8,yt,ne),G("Umbral sin desnivel",.48,.024,1.55,2.43,.012,yt,J),G("Marquesina azul frontal",.68,.78,10.55,2.69,3.1,.19,F),G("Techo y volado de cafetería",5.83,.2,10.66,.04,3.43,.19,R),G("Extensión posterior de cubierta R25",5.02,.2,8.28,-5.32,3.43,-.95,R),G("Sofito claro del volado",.94,.12,10.46,2.5,2.71,.19,Y),G("Remate superior azul",.73,.075,10.59,2.69,3.53,.19,R);for(const Q of[-4.77,4.72])G("Luminaria exterior de marquesina",.19,.29,.38,3.09,3.23,Q,B),G("Difusor luminaria exterior",.05,.2,.29,3.2,3.22,Q,ee);for(const Q of[-4.15,-2.1,.15,2.12,4.35])G("Luminaria bajo marquesina",.32,.035,.48,2.53,2.63,Q,ee);const At=document.createElement("canvas");At.width=2048,At.height=192;const lt=At.getContext("2d");lt.clearRect(0,0,2048,192),lt.textAlign="center",lt.textBaseline="middle",lt.font="700 126px Arial",lt.lineJoin="round",lt.lineWidth=8,lt.strokeStyle="#102346",lt.fillStyle="#e6e2d5",lt.strokeText("CAFETERÍA",760,100,900),lt.fillText("CAFETERÍA",760,96,900);const We=1300,Te=96,pe=69;lt.beginPath();for(let Q=0;Q<6;Q++){const ge=Q*Math.PI/3,Xe=We+pe*Math.cos(ge),st=Te+pe*Math.sin(ge);Q?lt.lineTo(Xe,st):lt.moveTo(Xe,st)}lt.closePath(),lt.fill(),lt.strokeStyle="#17396d",lt.lineWidth=14,lt.lineCap="square",lt.beginPath(),lt.moveTo(We+pe*.45,Te-pe*.34),lt.lineTo(We-pe*.3,Te-pe*.34),lt.lineTo(We-pe*.42,Te-pe*.05),lt.lineTo(We+pe*.42,Te+pe*.05),lt.lineTo(We+pe*.3,Te+pe*.34),lt.lineTo(We-pe*.45,Te+pe*.34),lt.stroke(),lt.font="700 108px Arial",lt.fillStyle="#e6e2d5",lt.strokeStyle="#102346",lt.lineWidth=7,lt.strokeText("SENATI",1660,100,620),lt.fillText("SENATI",1660,96,620);const Ae=new kn(At);Ae.colorSpace=hn;const M=new He(new Cn(l(10.2),.64),new pn({map:Ae,transparent:!0,depthWrite:!1,alphaTest:.08,roughness:.56,metalness:.35}));M.name="Letrero CAFETERÍA · isotipo · SENATI",M.position.set(c(3.043),3.1,l(.19)),M.rotation.y=Math.PI/2,E.add(M);const P=document.createElement("canvas");P.width=512,P.height=48;const X=P.getContext("2d");X.drawImage(At,0,0,512,48);const H=(se=X.getImageData(0,0,512,48))==null?void 0:se.data;if(H){let at=function(Dt,Wt,cn,fn){const Sn=[Dt,Wt,0],On=[cn,fn,0],os=[cn,fn,-st],go=[Dt,Wt,-st];Q.push(...Sn,...On,...os,...Sn,...os,...go)};const Q=[],ge=l(10.2)/512,Xe=.64/48,st=c(.055),tt=(Dt,Wt)=>Dt>=0&&Dt<512&&Wt>=0&&Wt<48&&H[(Wt*512+Dt)*4+3]>110;for(let Dt=0;Dt<48;Dt++)for(let Wt=0;Wt<512;Wt++)if(tt(Wt,Dt)){const cn=Wt*ge-l(10.2)/2,fn=cn+ge,Sn=.32-Dt*Xe,On=Sn-Xe;tt(Wt-1,Dt)||at(cn,On,cn,Sn),tt(Wt+1,Dt)||at(fn,Sn,fn,On),tt(Wt,Dt-1)||at(cn,Sn,fn,Sn),tt(Wt,Dt+1)||at(fn,On,cn,On)}if(Q.length){const Dt=new Qt;Dt.setAttribute("position",new Vt(Q,3)),Dt.computeVertexNormals();const Wt=new He(Dt,new pn({color:"#c7c5bb",roughness:.65,side:an}));Wt.name="Relieve tridimensional de letras cafetería",Wt.position.copy(M.position),Wt.position.x+=st,Wt.rotation.y=Math.PI/2,Wt.castShadow=!0,E.add(Wt),M.position.x+=st+.002}}for(const Q of[-3.15,-.05]){const ge=G("Cubierta inclinada posterior",4.25,.12,3.2,-.62,4.02,Q,R);ge.rotation.x=.27;const Xe=new _i;Xe.moveTo(-l(1.55),0),Xe.lineTo(l(1.55),0),Xe.lineTo(l(1.55),.84),Xe.closePath();const st=new He(new Vi(Xe,{depth:c(.1),bevelEnabled:!1}),B);st.rotation.y=Math.PI/2,st.position.set(c(1.48),3.48,l(Q)),E.add(st),st.name="Tímpano metálico de cubierta";for(let at=0;at<15;at++){const Dt=-1.45+at*.2,Wt=(1.55-Dt)*.27;G("Nervadura de tímpano",.035,Wt,.038,1.59,3.48+Wt/2,Q+Dt,ne)}const tt=G("Remate azul de cubierta",.14,.13,3.25,1.57,4.02,Q,F);tt.rotation.x=.27}const O=E.children.length,K=f.length,ce={width:9.95,depth:7.96,xMin:-7.55,xMax:2.4,zMin:-4.93,zMax:3.03,reference:{left:34,right:838,top:4,bottom:646},stoolCount:6,entranceZ:yt};E.userData.interiorDimensions=ce;const te=Q=>ce.xMin+(Q-34)*ce.width/804,ue=Q=>ce.zMax-(Q-4)*ce.depth/642,Qe=Q=>Q*ce.width/804,je=Q=>Q*ce.depth/642,ut=Re("#746c63",.88),rt=Re("#eeeae4",.76),vt=Re("#171717",.12,.14),bt=Re("#b9b5ac",.56),nt=Re("#be9867",.52),Et=Re("#c7c7c4",.23,.72),it=Re("#242724",.48,.3),Bt=Re("#a53235",.72),St=new pn({color:"#f3f4ef",emissive:"#ffffff",emissiveIntensity:1.4,roughness:.55}),Se=new Zn({color:"#dbe8ea",roughness:.075,transparent:!0,opacity:.13,depthWrite:!1,side:an,clearcoat:.9});for(const Q of[vt,Se,Et,bt,ut,rt,nt,it])Q.userData.senatiAuthored=!0;const xt=Re("#988a7b",.78),ft=Re("#c2bfb4",.66),Tt=Re("#131719",.25,.28),Mt=Re("#383e40",.3,.36);for(const Q of[xt,ft,Tt,Mt])Q.userData.senatiAuthored=!0;G("Revestimiento interior posterior",.035,2.9,7.96,-7.525,1.45,-.95,ut),G("Revestimiento interior lateral",9.95,2.9,.035,-2.575,1.45,-4.925,ut),G("Revestimiento interior lateral terraza",5.48,2.9,.035,-4.81,1.45,3.015,ut),G("Cielo raso blanco cafetería",9.95,.09,7.96,-2.575,2.98,-.95,rt);const nn=document.createElement("canvas");nn.width=nn.height=256;const un=nn.getContext("2d");un.fillStyle="#ded8cc",un.fillRect(0,0,256,256),un.strokeStyle="#a9a397",un.lineWidth=2,un.strokeRect(1,1,254,254);for(let Q=0;Q<90;Q++)un.fillStyle=Q%2?"rgba(255,255,255,.045)":"rgba(50,45,40,.025)",un.fillRect(Q*37%256,Q*71%256,4,3);const qt=new kn(nn);qt.colorSpace=hn,qt.wrapS=qt.wrapT=Jn,qt.repeat.set(c(ce.width)/.6,l(ce.depth)/.6);const _n=new Zn({map:qt,roughness:.13,metalness:.02,clearcoat:.85,clearcoatRoughness:.1,envMapIntensity:1,bumpMap:qt,bumpScale:.001});_n.userData.senatiAuthored=!0;const Pn=new He(new Cn(c(ce.width),l(ce.depth)),_n);Pn.name="Cerámica pulida interior R24",Pn.rotation.x=-Math.PI/2,Pn.position.set(c(-2.575),.035,l(-.95)),Pn.receiveShadow=!0,E.add(Pn),Lt("Mostrador de atención",160,326,500,350,1,.5,bt,!0),Lt("Tramo superior de barra en L",34,298,250,325,1,.5,bt,!0),Lt("Encimera negra principal",160,322,507,376,.075,1.0375,vt),Lt("Encimera negra tramo superior",34,294,255,322,.075,1.0375,vt),Lt("Retorno angular de barra",34,325,144,470,1,.5,bt,!0),Lt("Encimera negra retorno",34,322,160,494,.075,1.0375,vt),Lt("Faldón negro bajo encimera",160,366,507,376,.105,.9475,Tt),Lt("Faldón negro retorno",34,484,160,494,.105,.9475,Tt),Lt("Zócalo negro barra",160,326,500,350,.085,.0425,it);for(const Q of[244,330,416])Lt("Junta panel mostrador",Q,350,Q+1,351,.85,.49,Mt);f.push({x0:c(-52+te(160)),x1:c(-52+te(507)),z0:l(3+ue(376)),z1:l(3+ue(322))}),f.push({x0:c(-52+te(34)),x1:c(-52+te(160)),z0:l(3+ue(494)),z1:l(3+ue(322))}),Lt("Columna estructural interior R24",505,204,555,255,2.94,1.47,xt,!0),Lt("Revestimiento claro columna",504,203,556,256,1.12,.56,ft);const In=new He(new mn(.075,.075,.39,14),Bt);In.name="Extintor interior",In.position.set(c(te(536)),.78,l(ue(262))),E.add(In),G("Cabezal extintor",.1,.065,.11,te(536),1,ue(289),it),T(E,"EXTINTOR",.4,.2,c(te(536)),1.45,l(ue(258)),"#a53235",Math.PI).name="Señal extintor interior",T(E,"SALIDA",l(.58),.22,c(2.29),2.73,l(-1.9-yt),"#376b4a",-Math.PI/2).name="Señal SALIDA interior R25";for(const Q of[140,350,570,750])for(const ge of[125,330,550]){G("Luminaria rectangular de techo",.55,.08,.36,te(Q),2.89,ue(ge),Et);for(const Xe of[-.1,.1])G("Difusor blanco de techo",.44,.035,.12,te(Q),2.832,ue(ge)+Xe,St)}for(const[Q,ge,Xe]of[[220,210,2],[650,450,2.8]]){const st=new br("#fff4e3",Xe,6.5,2);st.position.set(c(te(Q)),2.72,l(ue(ge))),st.name="Luz interior cafetería R28",E.add(st)}const Xi=new br("#f5f2df",15,9,2);Xi.position.set(c(.85),2.2,l(2.65)),Xi.name="Luz natural desde terraza R28",E.add(Xi),jt("Atención cafetería",530,380,{kind:"vending",machine:"cafe",title:"Menú de cafetería",range:1.25,priority:-3});const Ti=[],Kn=[],ni=[],ii=new ln,rs=[[190,403],[257,403],[324,403],[390,403],[455,403],[90,520]];ce.stools=rs.map(([Q,ge])=>({x:te(Q),z:ue(ge)}));for(const[Q,[ge,Xe]]of rs.entries()){const st=te(ge),tt=ue(Xe);for(const at of[-.18,.18])for(const Dt of[-.18,.18])Kn.push([st+at,.36,tt+Dt,.025,.72,.025]);for(const at of[-.19,.19])Kn.push([st,.29,tt+at,.4,.028,.028]);for(const at of[-.19,.19])Kn.push([st+at,.29,tt,.028,.028,.4]);for(const at of[-.18,.18])Kn.push([st+at,.91,tt-.22,.032,.4,.032]);Ti.push([st,.75,tt,.45,.065,.45]),ni.push([st,1.005,tt-.22,1,1,1]),Gt("Taburete alto R25 "+(Q+1),st,0,tt,{kind:"bench",title:"Sentarse · taburete de cafetería",seatTop:.7825,yaw:Math.PI,range:.92,priority:0}),f.push({x0:c(-52+st-.24),x1:c(-52+st+.24),z0:l(3+tt-.25),z1:l(3+tt+.24)})}xi("Taburetes R24 · tubos y reposapiés",v,it,Kn),xi("Taburetes R24 · asientos",new mn(.5,.5,1,20),nt,Ti);const Ln=new _i;Ln.moveTo(-.195,-.115),Ln.lineTo(.195,-.115),Ln.quadraticCurveTo(.205,-.115,.205,-.095),Ln.lineTo(.205,.12),Ln.quadraticCurveTo(.205,.135,.185,.135),Ln.lineTo(-.185,.135),Ln.quadraticCurveTo(-.205,.135,-.205,.115),Ln.lineTo(-.205,-.095),Ln.quadraticCurveTo(-.205,-.115,-.195,-.115);for(const Q of[-.045,.015,.075]){const ge=new no;ge.moveTo(.045,Q-.012),ge.lineTo(.153,Q-.012),ge.lineTo(.153,Q+.012),ge.lineTo(.045,Q+.012),ge.closePath(),Ln.holes.push(ge)}const ci=new Vi(Ln,{depth:.026,bevelEnabled:!0,bevelSize:.008,bevelThickness:.006,bevelSegments:1,steps:1});ci.translate(0,0,-.013),xi("Taburetes R24 · respaldos ranurados",ci,nt,ni);const si=[[],[],[],[]],wi=[Re("#a74a35",.73),Re("#c2ba87",.75),Re("#75945d",.74),Re("#a8c4d1",.58)];for(const[Q,[ge,Xe]]of[[70,183],[233,330],[385,457]].entries()){const st=(ge+Xe)/2,tt=te(st),at=Qe(Xe-ge);ue(91);const Dt=ue(83),Wt=ue(13),cn=Wt-Dt;G("Refrigerador vertical R24 "+Q,at,2.02,.08,tt,1.01,Wt-.04,it);for(const fn of[-1,1])G("Costado de refrigerador",.065,2.02,cn,tt+fn*(at-.065)/2,1.01,(Wt+Dt)/2,it);for(const fn of[.075,1.945])G("Remate refrigerador",at,.15,cn,tt,fn,(Wt+Dt)/2,it);f.push({x0:c(-52+tt-at/2),x1:c(-52+tt+at/2),z0:l(3+Dt-.06),z1:l(3+Wt)}),G("Interior refrigerador",at-.13,1.63,.035,tt,1.04,Wt-.1,Et),G("Puerta acristalada refrigerador",at-.14,1.64,.025,tt,1.04,Dt-.025,Se);for(const fn of[-at/2+.045,at/2-.045])G("Marco vertical refrigerador",.055,1.74,.055,tt+fn,1.04,Dt-.04,it);G("Franja superior refrigerador",at-.08,.24,.06,tt,1.88,Dt-.04,Q===0?Bt:it);for(let fn=0;fn<4;fn++){const Sn=.36+fn*.38;G("Estante refrigerador",at-.17,.035,cn-.15,tt,Sn,(Wt+Dt)/2,Et);for(let On=0;On<6;On++){if(Q!==0&&(On+fn)%3===0)continue;const os=tt+(On-2.5)*(at-.28)/6;si[(fn+On+Q)%4].push([os,Sn+.115,Dt+.18,.082,.19,.082]),G("Tapa bebida R28",.045,.035,.045,os,Sn+.225,Dt+.18,it)}}G("Tira LED refrigerador",at-.15,.025,.035,tt,1.77,Dt-.06,St)}for(const[Q,ge,Xe,st]of[[63,162,"drink","#51686e"],[202,342,"snack","#607577"]]){Lt("Expendedora "+Xe,Q,216,ge,270,.66,.33,Re(st,.82),!0),Lt("Base vitrina baja "+Xe,Q+4,220,ge-4,266,.055,.7,Et),Lt("Tapa acristalada vitrina "+Xe,Q+4,220,ge-4,266,.035,.99,Se);for(const tt of[220,266])Lt("Frente acristalado vitrina "+Xe,Q+4,tt,ge-4,tt+2,.28,.85,Se);for(const tt of[Q+4,ge-6])Lt("Lateral acristalado vitrina "+Xe,tt,220,tt+2,266,.28,.85,Se);for(let tt=0;tt<4;tt++)si[tt].push([te(Q+(tt+1)*(ge-Q)/5),.78,ue(245),.12,.13,.12]);jt("Comprar en expendedora "+Xe,(Q+ge)/2,292,{kind:"vending",machine:Xe,title:Xe==="drink"?"Vitrina de bebidas":"Vitrina de snacks",range:1.1,priority:-2})}const En=te(655),Fn=ue(148),mt=Qe(150),Ut=je(74);Lt("Vitrina refrigerada principal · base",580,111,730,185,.44,.22,Et,!0),G("Zócalo vitrina principal",mt-.05,.1,Ut-.06,En,.055,Fn,it);for(const Q of[.12,.22,.32,.42])G("Moldura horizontal inox vitrina R28",mt+.02,.022,.045,En,Q,Fn-Ut/2-.015,J);for(const Q of[.14,.25,.36])for(const ge of[-1,1])G("Moldura lateral inox vitrina R28",.035,.022,Ut,En+ge*mt/2,Q,Fn,J);const kt=[[-.5,.46],[-.5,.86],[-.45,1],[-.36,1.12],[-.2,1.21],[.02,1.25],[.5,1.25]],rn=[],Mn=[];for(let Q=0;Q<kt.length;Q++){const[ge,Xe]=kt[Q],st=Fn+ge*Ut;if(rn.push(c(En-mt/2),Xe,l(st),c(En+mt/2),Xe,l(st)),Q){const tt=Q*2;Mn.push(tt-2,tt-1,tt,tt-1,tt+1,tt)}}const Tn=new Qt;Tn.setAttribute("position",new Vt(rn,3)),Tn.setIndex(Mn),Tn.computeVertexNormals();const vn=new He(Tn,Se);vn.name="Cristal curvo real vitrina R24",E.add(vn);for(const Q of[En-mt/2,En+mt/2]){const ge=new _i;for(const[st,[tt,at]]of kt.entries())st?ge.lineTo(-l(tt*Ut),at-.46):ge.moveTo(-l(tt*Ut),at-.46);ge.lineTo(-l(Ut/2),0),ge.closePath();const Xe=new He(new ho(ge),Se);Xe.rotation.y=Math.PI/2,Xe.position.set(c(Q),.46,l(Fn)),Xe.name="Lateral transparente vitrina",E.add(Xe);for(let st=1;st<kt.length;st++){const[tt,at]=[kt[st-1],kt[st]];y(E,[c(Q),tt[1],l(Fn+tt[0]*Ut)],[c(Q),at[1],l(Fn+at[0]*Ut)],.018,it)}}G("Fondo vitrina principal",mt,.74,.055,En,.81,Fn+Ut/2,Se);for(const Q of[-1,1])G("Perfil metálico trasero vitrina R28",.035,.78,.035,En+Q*(mt/2-.025),.82,Fn+Ut/2,Mt);for(const Q of[.57,.87]){G("Estante vitrina curva",mt-.12,.018,Ut-.18,En,Q,Fn,Se),G("Canto metálico estante vitrina R28",mt-.1,.026,.035,En,Q,Fn-Ut/2+.09,Et);for(let ge=0;ge<4;ge++){const Xe=En+(ge-1.5)*.31;G("Bandeja exposición vitrina R28",.23,.025,.2,Xe,Q+.025,Fn-.08,Et),ge%2===0&&G("Alimento exhibido R28",.17,.075,.14,Xe,Q+.075,Fn-.08,wi[ge%4])}}G("Iluminación interna vitrina",mt-.15,.035,.045,En,1.19,Fn+.15,St),jt("Consultar vitrina refrigerada R25",655,218,{kind:"vending",machine:"cafe",title:"Vitrina · menú virtual",range:1,priority:-2});for(let Q=0;Q<4;Q++)xi("Productos instanciados R25 "+Q,new mn(.5,.5,1,10),wi[Q],si[Q]);for(const Q of[265,330]){const ge=new He(new mn(.055,.045,.095,14),rt);ge.name="Taza sobre barra",ge.position.set(c(te(Q)),1.118,l(ue(350))),E.add(ge),G("Plato sobre barra",.16,.018,.16,te(Q),1.09,ue(350),rt)}G("Caja de atención",.3,.13,.31,te(465),1.145,ue(350),it),G("Pantalla caja",.25,.24,.06,te(465),1.3,ue(341),Et);for(const Q of[127,282,421])T(E,"MENÚ VIRTUAL",.78,.28,c(te(Q)),2.48,l(2.96),"#393937",Math.PI).name="Menú sobre refrigeradores R25";const yn=E.children.slice(O),Hn=new Ft;Hn.name="Interior cafetería R27 · orientación del plano",Hn.position.z=l(-1.9),Hn.scale.z=-1,Hn.userData.photoReference="CAFETERIA-R13",E.add(Hn);for(const Q of yn)Hn.add(Q),((ke=Q.userData.campusAction)==null?void 0:ke.yaw)!==void 0&&(Q.userData.campusAction.yaw=Math.PI-Q.userData.campusAction.yaw);const zn=Q=>l(4.1)-Q;for(let Q=K;Q<f.length;Q++){const ge=f[Q],Xe=zn(ge.z1),st=zn(ge.z0);ge.z0=Xe,ge.z1=st}ce.stools=ce.stools.map(Q=>({x:Q.x,z:-1.9-Q.z})),ce.referenceOrientation="north-negative-z",Gt("Avisos del pasadizo",.25,0,4.85,{kind:"info",title:"Información del pasadizo",body:"Avisos de cafetería y seguridad. Consulta los canales oficiales.",range:1.05,priority:-2}),new mn(.51,.51,.1,16),new mn(.045,.045,.75,10);const Ht=Re("#804e43",.94);Ht.userData.senatiSurface="concrete",G("Pavimento rojizo de descanso",1.3,.035,3.3,4.05,.018,-6.45,Ht),G("Pavimento rojizo de descanso · segundo tramo",2.1,.035,3.4,4.45,.018,-9.52,Ht),Kt("Murete frontal de terraza · piedra",4.95,-6.45,.55,3.3),Kt("Giro angular de banca",5.35,-8.1,1.35,.55),Kt("Banca continua derecha",5.75,-9.52,.55,2.84),Kt("Retorno lateral del murete",3.48,-10.95,4.54,.55);for(const Q of[-5.25,-6.3,-7.35])Gt("Banca arquitectónica R17",4.95,0,Q,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});for(const Q of[-8.85,-9.85])Gt("Banca arquitectónica R17",5.75,0,Q,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:-Math.PI/2,range:1.2});Gt("Banca arquitectónica R17",3.15,0,-10.95,{kind:"bench",title:"Sentarse · banca de concreto cafetería",seatTop:.45,yaw:Math.PI,range:1.2});for(const[Q,[ge,Xe]]of[[-4,yt-1],[yt+1,-.5]].entries())if(!(Xe<=ge)){G(Q===0?"Base azul bajo baranda del ventanal":"Base azul bajo baranda · segundo tramo",.37,.26,Xe-ge,3.48,.13,(ge+Xe)/2,F,!0);for(const st of[ge+.035,Xe-.035])G("Poste acero inoxidable",.045,.69,.045,3.48,.605,st,J);G("Pasamanos de acero inoxidable",.07,.06,Xe-ge,3.48,.97,(ge+Xe)/2,J)}for(const Q of[.18,2.68])for(const ge of[-6.6,-9.2])Ot(Q,ge,!0);for(const[Q,ge,Xe]of[[1.43,-7.9,3.2],[-.55,-8,2.2]]){G("Mástil de sombrilla",.055,2.35,.055,Q,1.175,ge,ne);const st=[-Xe/2,0,-Xe/2,Xe/2,0,-Xe/2,Xe/2,0,Xe/2,-Xe/2,0,Xe/2,0,.4,0],tt=new Qt;tt.setAttribute("position",new Vt(st,3)),tt.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]),tt.computeVertexNormals();const at=new He(tt,new pn({color:"#e7e2d1",roughness:.96,side:an}));at.name="Sombrilla cuadrangular crema",at.position.set(c(Q),2.35,l(ge)),at.castShadow=!0,E.add(at);for(const Dt of[-1,1])for(const Wt of[-1,1])y(E,[c(Q),2.48,l(ge)],[c(Q+Dt*Xe/2),2.35,l(ge+Wt*Xe/2)],.018,ne);Ke("Remate superior de sombrilla",new di(.05,8,6),I,Q,2.8,ge)}G("Jardinera rectangular integrada",.8,.025,1.1,6.1,.016,-5.05,Re("#77664d",.96));const Yt=new Rn(m,_.leaf,22),en=new ln;for(let Q=0;Q<22;Q++)en.position.set(c(6.1+(Q%4-1.5)*.16),.11+Q%3*.04,l(-5.5+Math.floor(Q/4)*.18)),en.scale.set(.12,.13,.12),en.updateMatrix(),Yt.setMatrixAt(Q,en.matrix);Yt.instanceMatrix.needsUpdate=!0,E.add(Yt);for(const[Q,ge,Xe]of[[3.1,4.15,.66],[5.1,3.8,.62]])G("Marco de registro técnico",Xe,.016,.58,Q,.009,ge,ne),G("Tapa de registro técnico",Xe-.06,.018,.52,Q,.017,ge,B);G("Jardinera pequeña de la terraza",.65,.32,.93,3.62,.16,-5.25,x,!0);for(let Q=0;Q<6;Q++){const ge=new He(m,_.leaf);ge.name="Vegetación de jardinera cafetería",ge.position.set(c(3.62+(Q%2-.5)*.24),.45+Q%3*.035,l(-5.58+Q*.13)),ge.scale.set(.16,.22,.13),E.add(ge)}for(const Q of[-4.82,-4.29])G("Papelera azul frente a cafetería",.37,.66,.38,3.03,.33,Q,F,!0)}{let x=function(yt,ot,be,$e,gt,pt,ht,et,At=!1){const lt=S(E,c(ot),be,l($e),c(gt),pt,l(ht),et,At);return lt.name=yt,lt},qe=function(yt,ot,be,$e,gt,pt,ht,et="center"){const At=document.createElement("canvas");At.width=2048,At.height=Math.round(2048*$e/be);const lt=At.getContext("2d");lt.clearRect(0,0,At.width,At.height),lt.font="900 "+Math.round(At.height*ht)+"px Arial",lt.textAlign=et,lt.textBaseline="middle";const We=et==="left"?42:At.width/2,Te=At.height/ot.length;for(const[M,P]of ot.entries()){const X=Te*(M+.5);lt.fillStyle="#142741",lt.fillText(P,We+13,X+17,At.width-85),lt.fillStyle="#a7a393",lt.fillText(P,We+6,X+8,At.width-85),lt.fillStyle="#eee8d6",lt.fillText(P,We,X,At.width-85)}const pe=new kn(At);pe.colorSpace=hn;const Ae=new He(new Cn(l(be),$e),new Gn({map:pe,transparent:!0,alphaTest:.08,depthWrite:!1}));Ae.name=yt,Ae.rotation.y=Math.PI/2,Ae.position.set(c(.43),pt,l(gt)),E.add(Ae)};const E=b("Escuela de Administración Industrial",c(-47.2),0,l(15.8));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="ADMIN-R14";const F=Re("#00469b",.88),R=Re("#103478",.84);Re("#8d8273",.94);const B=Re("#9fa7a9",.38,.65),Y=Re("#e7e2cf",.54,.12),ne=Re("#b31d29",.52,.15),J=Re("#20242a",.67),g=Re("#557d9b",.61,.15);z("Administración · vereda local",-50,15.8,8.8,12.2,0,"road");const C=[[-5.5,0],[5.5,0],[4.28,5.4],[4.15,6.18],[-4.62,6.18],[-4.72,5.78],[-5.36,5.42]],D=new _i;C.forEach(([yt,ot],be)=>be?D.lineTo(l(yt),ot):D.moveTo(l(yt),ot)),D.closePath();const U=new Vi(D,{depth:c(.42),bevelEnabled:!1}),I=new He(U,F);I.name="Muro azul principal trapezoidal",I.rotation.y=Math.PI/2,I.castShadow=I.receiveShadow=!0,E.add(I),f.push({x0:c(-47.2),x1:c(-46.78),z0:l(10.3),z1:l(21.3)}),x("Zócalo azul inferior",.44,.12,10.85,.2,.06,0,R);const W=new _i;for(let yt=0;yt<6;yt++){const ot=yt*Math.PI/3,be=l(.57*Math.cos(ot)),$e=.57*Math.sin(ot);yt?W.lineTo(be,$e):W.moveTo(be,$e)}W.closePath();const ee=new He(new Vi(W,{depth:.075,bevelEnabled:!1}),Y);ee.name="Isotipo SENATI en relieve",ee.rotation.y=Math.PI/2,ee.position.set(c(.425),4.96,l(3.04)),ee.castShadow=!0,E.add(ee);const G=document.createElement("canvas");G.width=G.height=256;const ve=G.getContext("2d");ve.clearRect(0,0,256,256),ve.strokeStyle="#123478",ve.lineWidth=22,ve.lineCap="square",ve.lineJoin="miter",ve.beginPath();for(const[yt,[ot,be]]of[[190,76],[87,76],[65,117],[181,137],[159,180],[66,180]].entries())yt?ve.lineTo(ot,be):ve.moveTo(ot,be);ve.stroke();const Me=new kn(G);Me.colorSpace=hn;const Oe=new He(new Cn(l(1.1),1.1),new Gn({map:Me,transparent:!0,alphaTest:.08,depthWrite:!1}));Oe.name="Marca azul del isotipo",Oe.rotation.y=Math.PI/2,Oe.position.set(c(.425)+.079,4.96,l(3.04)),E.add(Oe),qe("Texto SENATI",["SENATI"],3.1,.67,3.04,3.92,.81),qe("Texto Escuela de Administración Industrial",["Escuela de","Administración","Industrial"],5.55,2,-1.3,4.68,.29,"left"),x("Hueco oscuro bajo toldo",.045,.56,2.52,.435,2.15,1.9,J);for(const yt of[.95,1.9,2.85])x("Marco de ventana bajo toldo",.065,.59,.055,.46,2.15,yt,R);const It=x("Toldo azul inclinado",.75,.14,2.73,.82,2.48,1.9,g);It.rotation.z=-.17;for(const yt of[.65,1.9,3.15])y(E,[c(.45),1.77,l(yt)],[c(1.16),2.42,l(yt)],.055,R);x("Gabinete rojo de extintor",.25,.87,.5,.55,1.15,-3.72,ne),x("Hueco negro del gabinete",.025,.67,.35,.687,1.15,-3.72,J);const Xt=new He(new mn(.09,.09,.47,12),ne);Xt.name="Extintor de la escuela",Xt.position.set(c(.7),1.12,l(-3.72)),E.add(Xt),x("Etiqueta del extintor",.03,.16,.14,.79,1.19,-3.72,Y),x("Visor transparente del gabinete",.018,.68,.36,.81,1.15,-3.72,new Zn({color:"#c9d7df",roughness:.27,transparent:!0,opacity:.18,depthWrite:!1}));for(const yt of[-3.72,-4.15])x("Placa de seguridad",.03,.3,.22,.45,2.13,yt,Y);x("Placa eléctrica lateral",.035,.37,.34,.45,2.34,4.32,B),x("Murete azul hacia cafetería",.43,.79,1.62,.2,.395,-6.28,F,!0),x("Remate del murete",.47,.06,1.66,.2,.82,-6.28,R);for(const yt of[.95,2.25,3.5])y(E,[c(yt),0,l(5.82)],[c(yt),.94,l(5.82)],.036,B);y(E,[c(.95),.94,l(5.82)],[c(3.5),.94,l(5.82)],.044,B);for(const yt of[2.3,-1.9])y(E,[c(-.12),6.16,l(yt)],[c(-.12),6.96,l(yt)],.035,B),x("Foco sobre fachada",.27,.18,.36,.02,6.98,yt,J),x("Difusor de foco",.025,.12,.27,.17,6.97,yt,Y)}{let I=function(Te,pe,Ae,M,P,X,H,O,K=!1){const[ce,te]=U(P,H),ue=S(E,c(pe),Ae,l(M),ce,X,te,O,K);return ue.name=Te,ue},W=function(Te,pe,Ae=.035,M=g){const[P,X]=U(Te[0],Te[2]),[H,O]=U(pe[0],pe[2]);return y(E,[P,Te[1],X],[H,pe[1],O],Ae,M)},ee=function(Te,pe,Ae,M,P,X,H,O="#245583",K=Math.PI){const[ce,te]=U(P,H),ue=T(E,pe,l(Ae),M,ce,X,te,O,K);return ue.name=Te,ue},G=function(Te,pe,Ae,M,P,X){I(Te+" marco",P,X+.09,.065,pe,M,Ae,B),I(Te+" vidrio",P-.08,X,.025,pe,M,Ae-.048,D);for(let H=-P/2+.2;H<P/2;H+=.43)I("Montante ventana alta",.034,X,.035,pe+H,M,Ae-.068,B)},gt=function(Te,pe,Ae){for(let M=0;M<9;M++){const P=Ae+(M+1)*It;I(Te+" · peldaño "+(M+1),Oe,P,qe,Me,P/2,pe+(M+.5)*qe,ne),I("Nariz de peldaño",Oe,.026,.045,Me,P+.009,pe+M*qe+.025,J)}d.push({stairs:!0,x:c(Me),z:l(pe+9*qe/2),rot:Math.PI,w:c(Oe),run:l(9*qe),low:Ae,high:Ae+9*It})},pt=function(Te,pe,Ae,M){I(Te,Oe,M,Ae-pe,Me,M/2,(pe+Ae)/2,R),d.push({x0:c(Me-Oe/2),x1:c(Me+Oe/2),z0:l(pe),z1:l(Ae),y:M})};const E=b("Patio interior junto a cafetería",c(-51.35),0,l(15.4));E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="PATIO-R15";const F=Re("#888078",.96),R=Re("#b8b4aa",.93),B=Re("#343a3c",.84),Y=Re("#00469b",.88),ne=Re("#e6ac25",.81),J=Re("#783d33",.81),g=Re("#aab2b6",.36,.65),x=Re("#e5e1d5",.84);Re("#776752",.98);const C=Re("#4b773e",.94);F.userData.senatiSurface="concrete",R.userData.senatiSurface="concrete";const D=new Zn({color:"#607b83",roughness:.26,metalness:0,transparent:!0,opacity:.65,depthWrite:!1}),U=(Te,pe)=>[c(Te+51.35),l(pe-15.4)];z("Patio R15 · pavimento de concreto",-51.6,15.35,8,11.6,0,"road"),z("Acceso al patio R15",-51.35,9.65,5.9,2.2,0,"road"),I("Muro alto derecho de concreto",.25,5.8,10.9,-55.43,2.9,15.6,F,!0),I("Revestimiento interior del muro azul",.08,5.55,10.3,-47.29,2.775,15.75,F),I("Muro posterior izquierdo",3.48,5.68,.25,-49.08,2.84,21.08,F,!0),I("Muro posterior derecho",2.84,5.68,.25,-54,2.84,21.08,F,!0),I("Dintel posterior",1.76,3.16,.25,-51.72,4.1,21.08,F),z("Umbral posterior del patio",-51.72,21.61,1.7,1.24,0,"tile"),I("Fondo del acceso inferior",1.76,2.62,.16,-51.72,1.31,22.18,B,!0);for(const Te of[-52.56,-50.88])I("Lateral del vano posterior",.13,2.55,1.12,Te,1.275,21.65,Y,!0);I("Marco superior acceso azul",1.82,.11,.18,-51.72,2.5,20.9,Y),I("Losa superior y voladizo posterior",8.14,.24,2.55,-51.38,5.66,19.97,R),I("Canto superior de concreto",8.17,.47,.22,-51.38,5.82,18.7,F),I("Columna central blanca",.29,5.54,.29,-50.15,2.77,18.8,x,!0),I("Columna lateral del pórtico",.28,5.54,.28,-54.8,2.77,18.8,F,!0);for(const Te of[-53.9,-51.5,-49.15])I("Luminaria bajo losa",.35,.025,.2,Te,5.525,19.45,x);G("Ventanal horizontal superior",-51.35,20.91,5.03,7.55,.47),G("Ventanal inferior izquierdo",-49.1,20.91,2.2,3.15,.33),G("Ventanal inferior derecho",-54.05,20.91,2.2,2.65,.33),I("Vierteaguas rojizo superior",7.7,.075,.12,-51.36,4.73,20.79,J);const ve=re(-48.62,10.65,.6,!1,!0,6.15);ve.name="Árbol central del patio R15";for(let Te=0;Te<7;Te++){const pe=new He(m,C);pe.name="Follaje bajo del árbol",pe.scale.set(.52,.38,.52),pe.position.set(c(-48.62)+Math.cos(Te*2.4)*.62,3.95+Te%3*.28,l(10.65)+Math.sin(Te*2.4)*.52),pe.castShadow=!0,a.add(pe)}const Me=-54.22,Oe=1.55,qe=.29,It=.17,Xt=11.15,yt=Xt+9*qe,ot=yt+1.12,be=ot+9*qe,$e=18*It;gt("Tramo inferior",Xt,0),pt("Descanso intermedio",yt,ot,9*It),gt("Tramo superior",ot,9*It),pt("Descanso superior",be,19.35,$e);const ht=Me+Oe/2+.11,et=.82,At=[[Xt,0],[yt,9*It],[ot,9*It],[be,$e],[19.35,$e]];for(let Te=0;Te<At.length-1;Te++){const[pe,Ae]=At[Te],[M,P]=At[Te+1],X=new He(ps(c(.2),l(M-pe),P+et,Ae+et,0,0),Y);X.name="Parapeto azul escalonado";const[H,O]=U(ht,(pe+M)/2);X.position.set(H,0,O),X.castShadow=X.receiveShadow=!0,E.add(X),W([ht,Ae+et,pe],[ht,P+et,M],.063,J),f.push({x0:c(ht-.1),x1:c(ht+.1),z0:l(pe),z1:l(M)})}const lt=-55.14;for(let Te=0;Te<At.length-1;Te++){const[pe,Ae]=At[Te],[M,P]=At[Te+1];W([lt,Ae+1,pe],[lt,P+1,M],.035),W([lt,Ae+.78,pe],[lt,Ae+1,pe],.027)}I("Protección final del descanso superior",Oe,.96,.12,Me,$e+.48,19.38,Y,!0),I("Remate de la protección superior",Oe,.075,.17,Me,$e+1,19.38,J),I("Puerta superior cerrada",1.03,2.15,.12,-54.2,4.15,20.85,B),I("Marco superior azul",1.15,.1,.14,-54.2,5.25,20.82,Y),I("Banco murete izquierdo",.57,.46,5.15,-47.87,.23,17,F,!0),I("Coronación rojiza del banco",.63,.085,5.18,-47.87,.505,17,J),I("Banco de fondo",2.75,.46,.6,-49.16,.23,20.44,F,!0),I("Asiento de fondo",2.79,.085,.64,-49.16,.505,20.44,J),I("Marco de comunicados",1.64,1.02,.08,-49.4,1.52,20.75,x),ee("Cartelera COMUNICADOS",`COMUNICADOS
HORARIOS · AVISOS`,1.48,.88,-49.4,1.52,20.69,"#31577d");for(let Te=0;Te<6;Te++)I("Hoja de comunicado",.17,.18,.012,-49.98+Te*.21,1.31,20.676,x);I("Tablero azul bajo escalera",.075,1.18,1.63,-53.22,1.5,15.12,Y);for(let Te=0;Te<8;Te++)I("Aviso en tablero azul",.02,.31,.24,-53.17,1.28+Math.floor(Te/4)*.44,14.53+Te%4*.37,x);const We=["#2459af","#deded7","#9fa4a5","#785343","#353a3d"];for(let Te=0;Te<5;Te++){const pe=12.9+Te*.46,Ae=Re(We[Te],.72);I("Contenedor reciclaje "+(Te+1),.43,.73,.4,-52.77,.365,pe,Ae,!0),I("Tapa contenedor",.46,.12,.43,-52.77,.79,pe,Ae),I("Etiqueta reciclaje",.016,.21,.23,-52.54,.45,pe,x)}ee("Señal de salida del patio","SALIDA",.65,.34,-54.85,3.7,20.69,"#2c8054");for(const Te of[12.1,18.1])I("Canaleta de pavimento",4.1,.008,.038,-50.6,.012,Te,B)}{let U=function(M,P,X,H,O,K,ce,te,ue=!1){const Qe=S(E,c(P),X,l(H),c(O),K,l(ce),te,ue);return Qe.name=M,Qe},I=function(M,P,X,H){const O=new Ft;return O.name=M,O.position.set(c(P),0,l(X)),O.userData.campusAction=H,E.add(O),O},It=function(M,P,X,H,O,K=!1){const ce=new Rn(Oe,O,P);ce.name=K?"Flores anaranjadas":"Follaje irregular instanciado";for(let te=0;te<P;te++){const ue=te*2.399963,Qe=H*Math.sqrt((te+.5)/P);Me.position.set(X[0]+Math.cos(ue)*Qe,X[1]+Math.sin(te*3.1)*H*.42,X[2]+Math.sin(ue)*Qe);const je=(K?.09:.31)*(1+te%5*.12);Me.scale.set(je*1.4,je,je*1.15),Me.rotation.set(te*.13,ue,te*.07),Me.updateMatrix(),ce.setMatrixAt(te,Me.matrix)}return ce.instanceMatrix.needsUpdate=!0,ce.castShadow=!K,ce.receiveShadow=!0,ce.computeBoundingSphere(),M.add(ce),ce},Xt=function(M,P,X){const H=new Ft;H.name="Palmera de hojas tridimensionales",H.position.set(c(M),.53,l(P)),E.add(H);const O=new He(new mn(.16,.25,X,10,10),D);O.position.y=X/2,O.castShadow=!0,H.add(O);const K=new Rn(new oo(.19,.025,4,10),D,Math.floor(X/.32));for(let te=0;te<K.count;te++)Me.position.set(0,.25+te*.32,0),Me.rotation.set(Math.PI/2,0,0),Me.scale.setScalar(1.12-te/K.count*.27),Me.updateMatrix(),K.setMatrixAt(te,Me.matrix);K.instanceMatrix.needsUpdate=!0,H.add(K);const ce=new Ft;ce.position.y=X,H.add(ce),ve.push(ce);for(let te=0;te<12;te++){const ue=te*Math.PI/6,Qe=1.55+te%3*.24,je=[],ut=[];for(let bt=0;bt<=8;bt++){const nt=bt/8,Et=Qe*nt,it=.65*Math.sin(Math.PI*nt)-.75*nt*nt,Bt=.27*Math.sin(Math.PI*nt)+.018;for(const St of[-1,0,1])je.push(Math.cos(ue)*Et+Math.sin(ue)*St*Bt,it+(St===0?.065:0),Math.sin(ue)*Et-Math.cos(ue)*St*Bt);if(bt<8){const St=bt*3;ut.push(St,St+3,St+1,St+1,St+3,St+4,St+1,St+4,St+2,St+2,St+4,St+5)}}const rt=new Qt;rt.setAttribute("position",new Vt(je,3)),rt.setIndex(ut),rt.computeVertexNormals();const vt=new He(rt,new pn({color:te%3===0?"#657942":"#3f6b35",roughness:.94,side:an}));vt.castShadow=!0,ce.add(vt)}},Te=function(M,P,X,H){const O=new Ft;O.name=M,O.position.set(c(P),0,l(X)),O.rotation.y=H,E.add(O),S(O,.39,.52,.24,0,1.12,0,At);const K=new He(new di(.17,12,8),et);K.position.y=1.52,O.add(K);const ce=new He(new di(.172,12,8,0,Math.PI*2,0,Math.PI*.52),We);ce.position.y=1.55,O.add(ce);const te=[];for(const ue of[-1,1]){const Qe=new Ft;Qe.position.set(ue*.25,1.34,0),O.add(Qe),S(Qe,.12,.43,.13,0,-.21,0,et);const je=new Ft;je.position.set(ue*.105,.86,0),O.add(je),S(je,.17,.72,.19,0,-.36,0,lt),S(je,.18,.11,.25,0,-.75,.03,ne),te.push(Qe,je)}return O.traverse(ue=>{ue.isGroup&&(ue.userData.photoReference="CAFETERIA-R13")}),{g:O,limbs:te}};const E=b("Plaza cafetería · reconstrucción R16");E.userData.photoReference="CAFETERIA-R13",E.userData.visualRevision="PLAZA-R16";const F=Re("#00469b",.89),R=Re("#898276",.97),B=Re("#783e35",.83),Y=Re("#777f83",.83,.35),ne=Re("#252a2e",.68,.35),J=Re("#b52630",.64,.25),g=Re("#d2aa4d",.88),x=Re("#71654d",.96),C=Re("#496b37",.94),D=Re("#71604d",.98);R.userData.senatiSurface="concrete",F.userData.senatiSurface="concrete",Y.userData.senatiSurface="metal",D.userData.senatiSurface="bark",U("Remate de cubierta del pasaje",1.05,.18,2.24,-55.1,2.81,7.55,Y);const W=new _i;W.moveTo(l(0),0),W.lineTo(l(2.1),0),W.lineTo(l(2.1),.7),W.lineTo(0,2.42),W.closePath();const ee=new He(new Vi(W,{depth:c(.12),bevelEnabled:!1}),F);ee.name="Zócalo azul diagonal junto a cafetería",ee.rotation.y=Math.PI/2,ee.position.set(c(-54.36),0,l(11.12)),E.add(ee),U("Jardinera azul frontal",.88,.58,1.52,-48.62,.29,10.65,F,!0),U("Tierra jardinera azul",.68,.035,1.32,-48.62,.6,10.65,x);const G=a.getObjectByName("Árbol central del patio R15"),ve=[],Me=new ln,Oe=new pr(1,1),qe=Re("#bc683f",.88);if(G){const M=new Ft;M.name="Copa natural R16",G.add(M),It(M,62,[0,5.55,0],1.65,C),It(M,26,[0,6.15,.12],1.55,qe,!0),ve.push(M),G.traverse(P=>{P.isMesh&&P.material===_.trunk&&(P.material=D)})}U("Jardinera de palmeras",3.3,.48,4,-49.15,.24,-10.72,R,!0),U("Tierra de jardinera de palmeras",3.07,.055,3.75,-49.15,.505,-10.72,x),U("Borde de jardinera de palmeras",.14,.09,4,-47.45,.52,-10.72,B),Xt(-49.9,-11.6,7.8),Xt(-48.7,-9.55,6.65),It(E,42,[c(-48.55),2.1,l(-10.8)],.89,C),U("Edificio azul posterior terraza",1.35,4.55,6,-55.965,2.275,-6.55,F,!0),U("Zócalo beige edificio posterior",.36,1.15,6,-55.42,.575,-6.55,R),U("Remate superior edificio posterior",.65,.2,6.15,-55.36,4.59,-6.55,F);for(const M of[-8.45,-6.85,-5.25])U("Marco negro ventana posterior",.09,.9,.88,-55.24,3.25,M,ne),U("Cristal ventana posterior",.035,.76,.72,-55.18,3.25,M,_.glass),U("Montante ventana posterior",.06,.78,.04,-55.15,3.25,M,ne);for(let M=0;M<14;M++){const P=-9.4+M*.43;y(E,[c(-55.37),4.69,l(P)],[c(-55.37),5.05,l(P+.21)],.014,Y),y(E,[c(-55.37),5.05,l(P+.21)],[c(-55.37),4.69,l(P+.43)],.014,Y)}const yt=new Ft;yt.name="Árbol denso extremo derecho R17",yt.position.set(c(-49.55),.53,l(-12.1)),yt.userData.photoReference="CAFETERIA-R13",E.add(yt),y(yt,[0,0,0],[.14,4.5,.08],.17,D);for(let M=0;M<7;M++){const P=M*2.4,X=Math.cos(P),H=Math.sin(P);y(yt,[.1,2+M*.27,0],[X*1.1,4.4+M*.2,H*.85],.065,D),It(yt,23,[X*.85,4.5+M*.2,H*.7],.75,C)}const ot=new Ft;ot.name="Árbol posterior de ramas finas",ot.position.set(c(-54.4),0,l(-8.7)),ot.userData.photoReference="CAFETERIA-R13",E.add(ot),y(ot,[0,0,0],[.18,3.75,0],.1,D);for(let M=0;M<11;M++){const P=M*2.399963,X=Math.cos(P),H=Math.sin(P),O=2.15+M*.12;y(ot,[.1,O,0],[X*.95,O+1.2,H*.82],.035,D);for(let K=0;K<3;K++)y(ot,[X*.67,O+.82,H*.57],[X*(1.1+K*.12)+H*.24,O+1.25+K*.15,H*(1+K*.08)-X*.24],.015,D)}z("Plataforma industrial junto a cafetería",-53.48,-14.65,4.8,11,0,"road"),U("Cerramiento posterior industrial",.2,3.4,10.6,-55.15,1.7,-14.75,R,!0);const be=U("Cubierta industrial inclinada",3.25,.15,10.7,-53.57,4.04,-14.75,Y);be.rotation.z=.09;for(const M of[-19.8,-16.45,-13.1,-9.75])U("Columna metálica industrial",.17,3.8,.17,-52.05,1.9,M,ne,!0),U("Viga transversal industrial",3.14,.16,.17,-53.5,3.76,M,ne);U("Viga longitudinal industrial",.18,.27,10.55,-52.05,3.74,-14.75,ne);const $e=new Rn(v,Y,18);$e.name="Nervaduras de cerramiento metálico";for(let M=0;M<18;M++)Me.position.set(c(-49)+2.78,1.4,l(-15)-1.25+M*.147),Me.scale.set(.065,2.57,.035),Me.rotation.set(0,0,0),Me.updateMatrix(),$e.setMatrixAt(M,Me.matrix);$e.instanceMatrix.needsUpdate=!0,$e.receiveShadow=!0,E.add($e);const gt=T(E,`SEGURIDAD INDUSTRIAL
USAR EPP
ACCESO AUTORIZADO`,.94,.72,c(-49)+2.83,2.32,l(-15),"#345c80",Math.PI/2);gt.name="Cartel de seguridad industrial",I("Información de seguridad industrial",-45.65,-15,{kind:"info",title:"Seguridad industrial",body:"En los talleres, utiliza el equipo de protección indicado y sigue las instrucciones del responsable. Simulación educativa.",range:1.4,priority:-2}),U("Banca de descanso industrial",.55,.45,2.5,-45.7,.225,-17.2,R,!0),U("Asiento banca industrial",.58,.08,2.53,-45.7,.49,-17.2,B);for(const M of[-17.95,-17.2,-16.45])I("Asiento descanso industrial",-45.7,M,{kind:"bench",title:"Sentarse · banca exterior",seatTop:.53,yaw:-Math.PI/2,range:1.35});z("Vereda elevada cafetería R16",-44.9,-.5,1,8.7,.13,"road");for(const[M,P]of[[-3.65,2.2],[2.7,2.25]])U("Bordillo amarillo de vereda",.12,.13,P,-44.38,.065,M,g);const pt=new Ft;pt.name="Hidrante rojo cafetería",pt.position.set(c(-44.75),0,l(4.1)),E.add(pt);for(const[M,P,X,H]of[[.23,.25,.12,.06],[.12,.14,.95,.59],[.18,.15,.16,1.12]]){const O=new He(new mn(M,P,X,16),J);O.position.y=H,O.castShadow=!0,pt.add(O)}for(const M of[-1,1]){const P=new He(new mn(.1,.1,.18,12),J);P.rotation.z=Math.PI/2,P.position.set(M*.19,.82,0),pt.add(P)}f.push({x0:c(-44.75)-.24,x1:c(-44.75)+.24,z0:l(4.1)-.24,z1:l(4.1)+.24}),I("Hidrante · información",-44.2,4.1,{kind:"info",title:"Hidrante contra incendios",body:"Equipo de emergencia. No manipular sin autorización y capacitación.",range:1.25});for(const M of a.children.filter(P=>P.name==="Zona de seguridad circular")){const P=M.children.find(O=>{var K;return((K=O.geometry)==null?void 0:K.type)==="CircleGeometry"}),X=M.children.find(O=>{var K;return((K=O.geometry)==null?void 0:K.type)==="RingGeometry"});P&&(P.material=Re("#679b89",.94)),X&&(X.material=g);const H=M.children.find(O=>{var K;return((K=O.geometry)==null?void 0:K.type)==="PlaneGeometry"});if(H){M.remove(H),H.geometry.dispose(),(ye=H.material.map)==null||ye.dispose(),H.material.dispose();const O=document.createElement("canvas");O.width=1024,O.height=512;const K=O.getContext("2d");K.clearRect(0,0,1024,512),K.fillStyle="#f0f0e8",K.textAlign="center",K.textBaseline="middle",K.font="bold 156px Arial",K.fillText("ZONA",512,156,940),K.fillText("SEGURA",512,345,940);const ce=new kn(O);ce.colorSpace=hn;const te=new He(new Cn(5.45,2.72),new Gn({map:ce,transparent:!0,alphaTest:.1,depthWrite:!1}));te.name="Pintura ZONA SEGURA",te.position.y=.012,te.rotation.x=-Math.PI/2,te.rotateZ(Math.PI/2),M.add(te)}}for(let M=0;M<5;M++)I("Reciclaje "+M,-52.25,12.9+M*.46,{kind:"recycle",title:"Separar residuos",range:1,priority:-2});I("Panel de comunicados",-49.4,19.45,{kind:"info",title:"Comunicados de Administración Industrial",body:"Consulta los avisos y horarios en los canales oficiales de tu escuela. Panel de simulación.",range:1.35,priority:-2});for(const M of[15.5,17,18.5])I("Banco patio",-47.87,M,{kind:"bench",title:"Sentarse · banco del patio",seatTop:.55,yaw:Math.PI/2,range:1.4});const ht=b("Relieve lejano de Lima R16",c(-187),-1.3,0);ht.userData.visualOnly=!0;for(let M=0;M<2;M++){const P=[],X=[];for(let ce=0;ce<=90;ce++){const te=-160+ce*320/90,ue=12+5*Math.sin(ce*.17+M)+2.5*Math.cos(ce*.34)+1.4*Math.sin(ce*.69);if(P.push(-M*26,0,l(te),-M*26-c(6+5*Math.sin(ce*.45)),Math.max(4,ue+M*6),l(te)),ce<90){const Qe=ce*2;X.push(Qe,Qe+1,Qe+2,Qe+1,Qe+3,Qe+2)}}const O=new Qt;O.setAttribute("position",new Vt(P,3)),O.setIndex(X),O.computeVertexNormals();const K=new He(O,new pn({color:M?"#a6a8ae":"#92969e",roughness:1,side:an}));ht.add(K)}const et=Re("#ba8e6b",.85),At=Re("#145395",.87),lt=Re("#26323d",.89),We=Re("#3a3029",.94),pe=Te("NPC atención de cafetería",-55.75,1.48,Math.PI),Ae=Te("NPC estudiante del patio",-45.3,.1,0);a.userData.tickCafeR16=(M,P)=>{var K,ce,te;(te=(K=a.getObjectByName("Cafetería y caseta técnica"))==null?void 0:(ce=K.userData).updateDoors)==null||te.call(ce,M,P);const X=M*.001;for(let ue=0;ue<ve.length;ue++)ve[ue].rotation.z=.022*Math.sin(X*1.15+ue),ve[ue].rotation.x=.013*Math.cos(X*.92+ue);pe.limbs[0].rotation.x=-.2-.18*Math.sin(X*2),pe.limbs[2].rotation.x=-.22-.14*Math.cos(X*2.2);const H=X*.42;Ae.g.position.z=l(.4+1.65*Math.sin(H)),Ae.g.rotation.y=Math.cos(H)>0?0:Math.PI;const O=.45*Math.sin(X*7);Ae.limbs[0].rotation.x=O,Ae.limbs[1].rotation.x=-O,Ae.limbs[2].rotation.x=-O,Ae.limbs[3].rotation.x=O}}const Pe=b("Caseta con puertas grises y avisos",c(-28.7),0,l(16.2));S(Pe,4.3,2.8,3.1,0,1.4,0,_.white),S(Pe,4.5,.16,3.3,0,2.9,0,_.white);for(const E of[-.8,.8])S(Pe,.04,2.25,1.3,-2.17,1.16,E,_.stone),T(Pe,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,E,"#9b7625",-Math.PI/2);const dt=b("ETI y patio de circulación R19");dt.userData.photoReference="CAFETERIA-R13",dt.userData.visualRevision="ETI-R19",dt.userData.accessRevision="ETI-ACCESS-R19.3";{let U=function(Se,xt,ft,Tt,Mt,Lt,Gt,jt,nn=!1){const un=S(dt,c(xt),ft,l(Tt),c(Mt),Lt,l(Gt),jt,nn);return un.name=Se,un},I=function(Se,xt,ft,Tt){const Mt=new Ft;return Mt.name=Se,Mt.position.set(c(xt),0,l(ft)),Mt.userData.campusAction={kind:"info",title:Se,body:Tt,range:1.45,priority:-2},dt.add(Mt),Mt},W=function(Se,xt,ft,Tt=dt){const Mt=new Rn(v,ft,xt.length);Mt.name=Se;for(let Lt=0;Lt<xt.length;Lt++){const[Gt,jt,nn,un,qt,_n]=xt[Lt];D.position.set(c(Gt),jt,l(nn)),D.scale.set(c(un),qt,l(_n)),D.rotation.set(0,0,0),D.updateMatrix(),Mt.setMatrixAt(Lt,D.matrix)}return Mt.instanceMatrix.needsUpdate=!0,Mt.computeBoundingSphere(),Mt.castShadow=Mt.receiveShadow=!0,Tt.add(Mt),Mt},G=function(Se,xt){const ft=new Ft;ft.name=xt,ft.userData.photoReference="CAFETERIA-R13",ee.add(ft),S(ft,c(5.5),2.65,l(2.7),0,Se+1.325,0,E,Se===0);for(const Tt of[-1.37,1.37]){const Mt=[];for(let Lt=0;Lt<28;Lt++)Mt.push([-2.61+Lt*.193,Se+1.33,Tt,.055,2.39,.085]);W("Corrugado longitudinal de acero",Mt,E,ft)}for(const Tt of[-2.77,2.77])for(const Mt of[-1.31,1.31])S(ft,c(.12),2.69,l(.13),c(Tt),Se+1.325,l(Mt),F);for(const Tt of[-1.37,1.37])for(const Mt of[.09,2.55])S(ft,c(5.6),.15,l(.12),0,Se+Mt,l(Tt),F);for(const Tt of[-.67,.67]){S(ft,c(.06),2.35,l(1.23),c(2.78),Se+1.33,l(Tt),E);for(const Mt of[.28,2.35])S(ft,c(.1),.16,l(.21),c(2.83),Se+Mt,l(Tt),F);for(const Mt of[-.36,.36])S(ft,c(.09),2.09,l(.045),c(2.85),Se+1.32,l(Tt+Mt),_.steel);S(ft,c(.12),.07,l(.28),c(2.91),Se+1.14,l(Tt),F)}for(const Tt of[-2.55,2.55])for(const Mt of[-1.15,1.15])S(ft,c(.35),.15,l(.35),c(Tt),Se+.075,l(Mt),F);return ft},Me=function(Se,xt,ft,Tt,Mt,Lt,Gt,jt,nn=!1){const un=S(ve,c(xt),ft,l(Tt),c(Mt),Lt,l(Gt),jt,nn);return un.name=Se,un},lt=function(Se,xt){const ft=[];for(let Tt=0;Tt<=xt+.001;Tt+=.25)ft.push([Tt,1.2,0,.035,2.38,.035]);for(let Tt=.15;Tt<2.4;Tt+=.27)ft.push([xt/2,Tt,0,xt,.028,.035]);W("Malla negra cuadriculada",ft,F,Se),S(Se,c(xt),.075,.065,c(xt/2),2.43,0,F),S(Se,c(xt),.075,.065,c(xt/2),.08,0,F)},te=function(Se,xt,ft,Tt,Mt,Lt=0){const Gt=b(Se,c(xt),Lt,l(ft));Gt.userData.photoReference="CAFETERIA-R13";const jt=Re(Tt,.65,.18),nn=new mn(.36,.36,.19,16);S(Gt,1.9,.28,Mt,0,.62,0,F,!0),S(Gt,1.83,1.5,1.55,0,1.49,-Mt/2+.79,jt),S(Gt,1.56,.62,.035,0,1.79,-Mt/2-.002,_.glass);for(const qt of[-1,1]){S(Gt,.035,.57,1.05,qt*.926,1.8,-Mt/2+.78,_.glass);for(const _n of[-Mt/2+.82,Mt/2-.92]){const Pn=new He(nn,J);Pn.rotation.z=Math.PI/2,Pn.position.set(qt*.94,.36,_n),Gt.add(Pn);const In=new He(new mn(.17,.17,.205,12),E);In.rotation.z=Math.PI/2,In.position.copy(Pn.position),Gt.add(In)}S(Gt,.31,.18,.05,qt*.66,.69,Mt/2+.02,ne)}const un=Mt-1.64;S(Gt,1.9,.15,un,0,.91,.76,jt);for(const qt of[-1,1])for(let _n=0;_n<5;_n++)S(Gt,.045,.055,un,qt*.92,1.2+_n*.32,.76,jt);for(const qt of[-1,1])for(const _n of[-.7,.75,Mt/2-.1])S(Gt,.065,1.72,.065,qt*.93,1.75,_n,E);for(let qt=0;qt<6;qt++)S(Gt,1.88,.06,.065,0,1.12+qt*.29,Mt/2-.055,jt);for(const qt of[-.93,0,.93])S(Gt,.065,1.74,.07,qt,1.74,Mt/2-.07,E);return S(Gt,1.98,.12,.14,0,.48,Mt/2+.09,F),Gt};const E=Re("#737d80",.84,.34),F=Re("#292f34",.82,.25),R=Re("#d9d9d3",.94),B=Re("#16447b",.9),Y=Re("#898276",.96),ne=Re("#a32d38",.83),J=Re("#292b2c",.96),g=Re("#a98054",.96),x=Re("#3f6136",.95),C=Re("#d2aa4d",.92);for(const Se of[R,Y,B])Se.userData.senatiSurface="concrete";E.userData.senatiSurface="metal";const D=new ln,ee=b("Contenedor gris de apoyo",c(-49),0,l(-15));ee.userData.photoReference="CAFETERIA-R13",G(0,"Contenedor inferior R19"),G(2.65,"Contenedor superior R19");const ve=b("Escuela de Tecnologías de la Información",c(-46.3),0,l(-23.5));ve.userData.photoReference="CAFETERIA-R13",ve.userData.visualRevision="ETI-R19",z("Planta baja ETI y acceso",-46.3,-23.5,5.7,9.5,0,"road"),z("Galería peatonal y estacionamiento ETI",-43.25,-23.85,2.5,8.6,0,"road"),Me("Muro frontal ETI soporte del banner",5.65,6.18,.25,0,3.09,4.62,B,!0),Me("Muro posterior ETI",5.65,6.18,.24,0,3.09,-4.62,R,!0),Me("Muro izquierdo ETI",.25,6.18,9.05,-2.72,3.09,0,R,!0),Me("Losa entre niveles ETI",5.67,.23,9.32,0,3.1,0,R),Me("Fachada superior blanca ETI",.2,2.84,9.25,2.73,4.63,0,R);for(const[Se,xt]of[[-3.25,2.65],[1.95,5.05]])Me("Muro retranqueado planta inferior",.2,2.88,xt,1.95,1.44,Se,Y,!0);for(const Se of[-4.42,0,4.39])Me("Pilar inferior ETI",.25,3,.25,2.65,1.5,Se,R,!0);Me("Dintel acceso ETI",.3,.4,1.48,1.95,2.68,-1.25,B);const Oe=new Zn({color:"#526c76",roughness:.27,transparent:!0,opacity:.75,depthWrite:!1});for(let Se=0;Se<7;Se++){const xt=-3.75+Se*1.25;Me("Marco ventana superior ETI "+(Se+1),.065,1.55,1.12,2.86,4.73,xt,F),Me("Vidrio ventana superior ETI",.035,1.4,.96,2.905,4.73,xt,Oe),Me("Montante ventana ETI",.06,1.42,.05,2.94,4.73,xt,F)}Me("Jardinera longitudinal ETI",.57,.4,8.85,2.96,3.61,0,R),Me("Tierra de jardinera ETI",.43,.045,8.7,2.99,3.83,0,g);const qe=new Rn(m,x,60);qe.name="Vegetación jardinera segundo nivel";for(let Se=0;Se<60;Se++)D.position.set(c(2.98)+(Se%2-.5)*.13,3.95+Se%3*.05,l(-4.22+Se*.143)),D.scale.set(.17,.22,.15),D.rotation.set(Se*.27,Se*.41,0),D.updateMatrix(),qe.setMatrixAt(Se,D.matrix);qe.instanceMatrix.needsUpdate=!0,qe.computeBoundingSphere(),ve.add(qe);const It=Me("Cubierta metálica inclinada ETI",6.12,.17,9.78,0,6.29,0,B);It.rotation.z=-.065;const Xt=Me("Alero sobresaliente ETI",6.16,.16,.35,0,6.29,4.84,F);Xt.rotation.z=-.065;const yt=document.createElement("canvas");yt.width=1024,yt.height=1280;const ot=yt.getContext("2d");ot.fillStyle="#071c3b",ot.fillRect(0,0,1024,1280),ot.fillStyle="#092a56",ot.fillRect(0,0,1024,800);for(let Se=0;Se<9;Se++){const xt=32+Se*113;ot.fillStyle=Se%2?"#123d6c":"#0a2449",ot.fillRect(xt,45,86,650);for(let ft=0;ft<19;ft++)ot.fillStyle=(ft+Se)%4===0?"#45b8ed":"#1a5589",ot.fillRect(xt+8,70+ft*30,65,4),ot.fillStyle="#7ed0f4",ot.fillRect(xt+13,75+ft*30,5,5)}ot.fillStyle="#e5edf5",ot.textAlign="left",ot.font="bold 58px Arial",ot.fillText("ETI",735,90,230),ot.font="bold 44px Arial",ot.fillText("SENATI",735,145,255),ot.beginPath();for(let Se=0;Se<6;Se++){const xt=Se*Math.PI/3,ft=678+38*Math.cos(xt),Tt=91+38*Math.sin(xt);Se?ot.lineTo(ft,Tt):ot.moveTo(ft,Tt)}ot.closePath(),ot.fill(),ot.strokeStyle="#12355c",ot.lineWidth=8,ot.beginPath(),ot.moveTo(695,76),ot.lineTo(667,76),ot.lineTo(660,90),ot.lineTo(695,96),ot.lineTo(688,108),ot.lineTo(662,108),ot.stroke(),ot.fillStyle="#06152b",ot.fillRect(0,520,1024,285),ot.fillStyle="#f2f4f4",ot.font="bold 62px Arial";for(const[Se,xt]of["ESCUELA DE","TECNOLOGÍAS DE","LA INFORMACIÓN"].entries())ot.fillText(xt,50,598+Se*72,930);ot.fillStyle="#07529a",ot.fillRect(0,805,1024,305),ot.fillStyle="#93b9d8";for(let Se=0;Se<10;Se++)for(let xt=0;xt<2;xt++)ot.fillRect(54+xt*492,844+Se*22,250+Se*71%150,3);ot.fillStyle="#e7e9e6",ot.fillRect(0,1110,1024,170),ot.fillStyle="#8d9ca9";for(let Se=0;Se<5;Se++)ot.fillRect(70+Se*192,1180,85,8);const be=new kn(yt);be.colorSpace=hn;const $e=new He(new Cn(c(5.4),5.94),new Gn({map:be}));$e.name="Banner institucional ETI R19",$e.position.set(0,3.1,l(4.76)),ve.add($e),I("Información Escuela de Tecnologías de la Información",-43,-19.1,"Escuela de Tecnologías de la Información (ETI) · SENATI. Consulta la oferta académica vigente en los canales oficiales. El banner reproduce únicamente el texto identificable en la referencia."),I("Acceso planta baja ETI",-43,-24.75,"Acceso al espacio de recepción recreado. Las aulas superiores no se modelan sin fotografías adicionales.");const gt={x:-39,z:-25,w:5.5,run:4,low:-1.15,high:0},pt=b("Rampa continua de acceso industrial R19.3",c(gt.x),0,l(gt.z));pt.userData.photoReference="CAFETERIA-R13",pt.userData.accessRevision="ETI-ACCESS-R19.3",pt.rotation.y=Math.PI;const ht=c(gt.w),et=l(gt.run),At=new He(ps(ht,et,gt.low,gt.high,-1.3,-1.3),Y);At.name="Pavimento transitable de acceso ETI",At.receiveShadow=!0,pt.add(At),d.push({ramp:!0,x:c(gt.x),z:l(gt.z),rot:Math.PI,w:ht,run:et,low:gt.low,high:gt.high});for(const Se of[-1,1]){const xt=Se*(ht/2+.07),ft=new He(ps(.14,et,gt.low+.16,gt.high+.16,-1.3,-1.3),Y);ft.name="Bordillo lateral rampa ETI",ft.position.x=xt,ft.receiveShadow=!0,pt.add(ft),w(pt,[xt,gt.low,et/2],[xt,gt.high,-et/2]);const Tt=c(gt.x)-xt;f.push({x0:Tt-.075,x1:Tt+.075,z0:l(-27),z1:l(-23)})}const We=b("Reja junto a los contenedores",c(-43.55),0,l(-20.5));We.userData.photoReference="CAFETERIA-R13",lt(We,1.35),S(We,c(1.35),.1,l(.1),c(.675),.08,0,F,!0);for(const Se of[-42.05,-35.95])U("Columna de portón central",.16,2.65,.16,Se,1.325,-20.5,F,!0);const Te=b("Portón abierto de paso al taller",c(-42.05),0,l(-20.5)),pe=b("Portón abierto de paso al taller",c(-35.95),0,l(-20.5));for(const Se of[Te,pe])Se.userData.photoReference="CAFETERIA-R13",lt(Se,2.85);Te.rotation.y=Math.PI/2,pe.rotation.y=Math.PI/2;for(const Se of[-42.05,-35.95])f.push({x0:c(Se)-.05,x1:c(Se)+.05,z0:l(-23.35),z1:l(-20.5)});I("Portón de acceso industrial",-41,-19.4,"Portón mantenido abierto para el recorrido. Circula por la zona central y respeta la señalización. En el campus real, el acceso a talleres depende del personal autorizado.");const Ae=b("Zona de seguridad ETI R19",c(-43),.023,l(-17));Ae.userData.photoReference="CAFETERIA-R13";const M=new He(new dr(Math.min(c(1.13),l(1.13)),48),Re("#679b89",.94));M.rotation.x=-Math.PI/2,Ae.add(M);const P=Math.min(c(1.13),l(1.13)),X=new He(new yr(P-.08,P+.025,48),C);X.rotation.x=-Math.PI/2,X.position.y=.003,Ae.add(X);const H=document.createElement("canvas");H.width=512,H.height=256;const O=H.getContext("2d");O.clearRect(0,0,512,256),O.font="bold 80px Arial",O.textAlign="center",O.textBaseline="middle",O.fillStyle="#f4f2e8",O.fillText("ZONA",256,79,480),O.fillText("SEGURA",256,176,480);const K=new kn(H);K.colorSpace=hn;const ce=new He(new Cn(P*1.65,P*.85),new Gn({map:K,transparent:!0,alphaTest:.1,depthWrite:!1}));ce.rotation.x=-Math.PI/2,ce.rotation.z=Math.PI,ce.position.y=.007,Ae.add(ce),te("Camión blanco de carga con rejillas",-34.1,-18.1,"#d4d3cb",5.5),te("Vehículo azul detrás del portón",-43,-26.65,"#315674",2.65);const ue=b("Carretilla de carga R19",c(-32.4),0,l(-18.2));ue.userData.photoReference="CAFETERIA-R13",S(ue,.82,.095,1.15,0,.19,0,F,!0);for(const Se of[-1,1])for(const xt of[-.43,.43]){const ft=new He(new mn(.11,.11,.08,10),J);ft.rotation.z=Math.PI/2,ft.position.set(Se*.35,.11,xt),ue.add(ft)}y(ue,[.34,.24,.5],[.34,1.05,.5],.032,E),y(ue,[-.34,.24,.5],[-.34,1.05,.5],.032,E),y(ue,[-.34,1.05,.5],[.34,1.05,.5],.032,E);for(let Se=0;Se<3;Se++)for(let xt=0;xt<2;xt++)S(ue,.35,.32,.52,(xt-.5)*.37,.4+Se*.32,-.04,g),S(ue,.045,.012,.52,(xt-.5)*.37,.565+Se*.32,-.04,Y);I("Zona de carga y descarga",-35.65,-16.3,"Zona de carga recreada. Mantén libre el carril central y evita el área de maniobra. Vehículos estacionados de ambientación, no conducibles."),z("Vereda de carga ETI R19",-31.8,-18.65,1.65,7.15,.12,"brick");for(const Se of[-15.45,-21.6])U("Bordillo amarillo vereda ETI",.12,.12,1.2,-32.67,.06,Se,C);const Qe=[];for(let Se=0;Se<18;Se++)Qe.push([-32.65,.017,-14.4+Se*.08,.38,.02,.035]);W("Rejilla de drenaje ETI",Qe,F);const je=a.children.find(Se=>Se.name==="Árbol de tronco blanqueado"&&Math.abs(Se.position.x-c(-30))<.2&&Math.abs(Se.position.z-l(-13))<.2);if(je){const Se=new Ft;Se.name="Copa irregular ETI",Se.userData.photoReference="CAFETERIA-R13",je.add(Se);const xt=new Rn(m,x,85);for(let ft=0;ft<85;ft++){const Tt=ft*2.399963,Mt=1.6*Math.sqrt((ft+.5)/85);D.position.set(Math.cos(Tt)*Mt,4+Math.sin(ft*2.1)*.72,Math.sin(Tt)*Mt),D.scale.set(.31+ft%4*.055,.29,.36),D.rotation.set(ft*.18,Tt,0),D.updateMatrix(),xt.setMatrixAt(ft,D.matrix)}xt.instanceMatrix.needsUpdate=!0,xt.computeBoundingSphere(),xt.castShadow=!0,Se.add(xt),je.userData.etiCrown=Se}const ut=re(-30,-14.8,.02,!0,!1,7.2);ut.name="Palmera alta junto a ETI R19",ut.userData.photoReference="CAFETERIA-R13";const rt=b("Farola doble patio ETI",c(-36),0,l(-22));rt.userData.photoReference="CAFETERIA-R13",y(rt,[0,0,0],[0,5.7,0],.055,E);for(const Se of[-1,1])y(rt,[0,5.3,0],[Se*.95,5.85,0],.038,E),S(rt,.3,.085,.16,Se*.95,5.85,0,R);for(let Se=0;Se<3;Se++)y(dt,[c(-50),5.8+Se*.45,l(-24.5)],[c(-28),5.6+Se*.45,l(-24.5)],.009,F);const vt=b("NPC mantenimiento ETI R19",c(-35.35),0,l(-15.65));vt.userData.photoReference="CAFETERIA-R13";const bt=Re("#e56d22",.89),nt=Re("#aa795b",.9),Et=Re("#e9d99a",.85);S(vt,.39,.52,.24,0,1.08,0,bt),S(vt,.41,.075,.25,0,1.04,0,Et);for(const Se of[-.11,.11])S(vt,.065,.49,.252,Se,1.08,0,Et);const it=new He(new di(.16,12,8),nt);it.position.y=1.49,vt.add(it);const Bt=[];for(const Se of[-1,1]){const xt=new Ft;xt.userData.photoReference="CAFETERIA-R13",xt.position.set(Se*.105,.83,0),vt.add(xt),S(xt,.17,.7,.18,0,-.35,0,F),S(xt,.18,.11,.25,0,-.75,.04,J),Bt.push(xt),S(vt,.13,.44,.14,Se*.27,1.08,0,nt)}const St=a.userData.tickCafeR16;a.userData.tickCafeR16=(Se,xt)=>{St==null||St(Se,xt);const ft=Se*.001;vt.position.z=l(-15.1+.65*Math.sin(ft*.7)),vt.rotation.y=Math.cos(ft*.7)>0?0:Math.PI,Bt[0].rotation.x=.28*Math.sin(ft*6),Bt[1].rotation.x=-Bt[0].rotation.x,je!=null&&je.userData.etiCrown&&(je.userData.etiCrown.rotation.z=.012*Math.sin(ft*1.1))}}const Nt=b("Taller longitudinal de vidrio y portones azules",0,-1.15,l(-37));S(Nt,c(83),.9,l(11),0,.45,0,_.white,!0),S(Nt,c(83),4.9,l(10.5),0,3.35,0,_.glass),S(Nt,c(85),.45,l(12),0,6,0,_.stone);for(let E=-40;E<=40;E+=4)S(Nt,.1,5.2,.13,c(E),3.1,l(5.3),_.black);for(const E of[-31,-20,12,27]){S(Nt,6,4.7,.14,c(E),3,l(5.35),_.blue);for(let F=.9;F<5.3;F+=.14)S(Nt,5.94,.019,.04,c(E),F,l(5.44),_.black);T(Nt,"TALLER",2.6,.45,c(E),5.6,l(5.45))}for(const E of[-32,-5,31])Ue(E,-26.2,"#e5e7df",Math.PI/2,!0),de(E-3,-23.4),de(E+3,-23.4);Ce("Vallado móvil naranja",-35.5,-26,1.8,Math.PI/2);{const E=a.getObjectByName("Vallado móvil naranja");E.position.y=-1.15,f.push({x0:c(-35.5)-.07,x1:c(-35.5)+.07,z0:l(-26)-.9,z1:l(-26)+.9})}for(const E of[-35.25,-34.85,-34.45,-34.05])de(E,-27.85);for(const[E,F]of[[-8,0],[0,4],[6.6,11]])he((E+F)/2,34.2,F-E,3.4,-1);for(const E of[-5,2,9])re(E,34.2,-1,E===2,E===-5),oe(E+3.2,34.2,-.95);const Z=b("Gabinete rojo e hidrante",c(17),-1.15,l(-28.1));S(Z,.7,1.45,.28,0,1,0,_.red,!0),T(Z,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const E of[-.26,.26])S(Z,.05,.35,.06,E,.18,0,_.red);y(a,[c(24),0,l(-18.8)],[c(24),3,l(-18.8)],.075,_.red),y(a,[c(24),.4,l(-18.8)],[c(25),.4,l(-18.8)],.075,_.red);for(const E of[-28.1]){S(a,c(82),.02,.2,0,-1.132,l(E),_.black);for(let F=-40;F<=40;F+=1)S(a,.05,.025,.23,c(F),-1.12,l(E),_.steel)}for(const E of[-25,-8,10,26,40])for(const F of[-25.3,26.4])S(a,.75,.012,.75,c(E),-1.132,l(F),_.stone);for(let E=0;E<10;E++){const F=-27+E*5.8;S(a,7,.012,.08,c(49),-1.135,l(F),_.white),Ue(49,F+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][E%4],-Math.PI/2,!1,E===4)}for(let E=0;E<7;E++)S(a,5,.012,.45,c(39),-1.13,l(-17+E*.8),_.white);for(let E=0;E<12;E++){const F=S(a,4,.012,.08,c(38),-1.13,l(3+E*1.2),_.yellow);F.rotation.y=-.6}for(const E of[-8,10]){const F=b("Zona de seguridad del estacionamiento",c(42),-1.13,l(E)),R=new He(new dr(3.3,48),Re("#83b3a2"));R.rotation.x=-Math.PI/2,F.add(R);const B=T(F,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");B.rotation.x=-Math.PI/2}const Ne=o?R2(o,{sx:h,sz:u,root:a,M:_,surface:z,box:S,rail:w,stairs:j,ramp:ie,tree:re,planter:he,bench:xe,collisions:f}):null;if(!o){j("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),j("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),ie("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),ie("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),z("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),z("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),z("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),he(36,-15.5,4,6,0),re(36,-17,0,!0),re(36,-14,0,!1,!0);for(const F of[-8,-3])xe(35.4,F,Math.PI/2);const E=b("Monolito rojizo con pedestal azul",c(36),0,l(-1));S(E,.9,.45,.9,0,.22,0,_.blue,!0),S(E,.65,2.05,.65,0,1.47,0,Re("#bc7259"));for(let F=0;F<4;F++){const R=new He(new oo(.17,.025,5,12),_.trunk);R.position.set(0,.82+F*.43,.333),E.add(R)}}const Ee=b("Toldo azul del jardín exterior",c(37),-1.15,l(39));S(Ee,15,.12,6,0,3,0,Re("#478e9f"));for(const E of[-7,0,7])for(const F of[-2.8,2.8])y(Ee,[E,0,F],[E,3,F],.055,_.black),S(Ee,.4,.25,.4,E,.12,F,_.yellow);for(const E of[16,24,33])re(E,34,-1,!1);for(const E of[17,23,30])oe(E,34,-.95);const we=b("Mantenimiento de jardines · bolsas y carretilla");for(let E=0;E<13;E++){const F=new He(m,_.bag);F.scale.set(.35+E%3*.05,.32,.3),F.position.set(c(15+E*1.38),-.65,l(32.4+E%2*2.7)),we.add(F);const R=new He(new gs(.1,.15,5),_.bag);R.position.copy(F.position).add(new $(0,.35,0)),we.add(R)}const De=b("Carretilla de jardinería",c(17),-1.05,l(29));S(De,1.3,.15,.85,0,.35,0,_.trunk);for(const E of[-.5,.5]){y(De,[E,.1,0],[E,1,-.7],.028,_.black);const F=new He(new mn(.16,.16,.08,10),_.black);F.rotation.z=Math.PI/2,F.position.set(E,.16,.3),De.add(F)}for(let E=0;E<3;E++)S(De,.25,.4,.25,-.4+E*.38,.64,0,[_.red,_.yellow,_.green][E]);for(const E of[-25,-7,15,31])Be(E,-28);Be(42,-20,!0),Be(-44,22,!0);for(const E of[-14,12]){const F=b("Papelera exterior",c(-32),0,l(E));S(F,.48,.82,.48,0,.41,0,_.black)}const Fe=b("Señal de salida y punto de reunión",c(37),-1.15,l(-25));y(Fe,[0,0,0],[0,3,0],.045),T(Fe,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const Ve=b("Pabellón colindante blanco y rojo",0,-1.15,l(-53));Ve.userData.photoReference="CAFETERIA-R13";{const E=Re("#d2d3d1",.87,.16),F=Re("#51595c",.9),R=Re("#a63039",.87),B=Re("#303b42",.9);E.userData.senatiSurface="metal",S(Ve,c(100),8.6,l(5),0,4.3,0,E),S(Ve,c(100.2),.55,l(5.2),0,8.52,0,F);const Y=new Rn(v,F,29),ne=new ln;for(let J=0;J<29;J++)ne.position.set(0,.4+J*.28,l(2.525)),ne.scale.set(c(100),.025,.04),ne.updateMatrix(),Y.setMatrixAt(J,ne.matrix);Y.instanceMatrix.needsUpdate=!0,Ve.add(Y);for(let J=0;J<24;J++){const g=-46+J*4,x=3.8+J*7%5*.82;S(Ve,c(2.8),.92,.045,c(g),x,l(2.57),J%4===3?F:R)}for(let J=-46;J<49;J+=8)S(Ve,c(4.4),2.75,.055,c(J),1.5,l(2.58),B),S(Ve,c(4.65),.15,.12,c(J),2.94,l(2.64),F)}const Je=b("Pabellón colindante del inicio");Je.userData.photoReference="CAFETERIA-R13",Je.userData.visualRevision="ACADEMIC-R21";{let U=function(pe,Ae,M,P,X,H,O,K,ce,te=!1){const ue=S(pe,c(M),P,l(X),c(H),O,l(K),ce,te);return ue.name=Ae,ue},W=function(pe,Ae,M,P,X,H,O){const K=new Ft;K.name=pe,K.userData.photoReference="CAFETERIA-R13",Je.add(K);const ce=(Ae+M)/2,te=M-Ae,ue=X-P;z(pe+" · suelo de recepción",ce,P+.8,te,1.6,I,"tile"),U(K,"Muro posterior académico",te,6.15,.25,ce,2.35,X,H,!0),U(K,"Muro lateral académico",.23,6.15,ue,Ae,2.35,(P+X)/2,H,!0),U(K,"Muro lateral académico",.23,6.15,ue,M,2.35,(P+X)/2,H,!0),U(K,"Límite posterior de recepción",te,2.7,.22,ce,I+1.35,P+1.6,B,!0);for(const[vt,bt]of[[Ae,O-.74],[O+.74,M]]){const nt=bt-vt;U(K,"Paño inferior académico",nt,2.68,.24,(vt+bt)/2,I+1.34,P,H,!0),U(K,"Zócalo oscuro",nt,.34,.055,(vt+bt)/2,I+.17,P-.15,ne)}U(K,"Dintel entrada académica",1.48,.36,.25,O,I+2.51,P,R);for(const vt of[O-.72,O+.72])U(K,"Marco entrada académica",.09,2.3,.1,vt,I+1.15,P-.12,Y);U(K,"Franja azul entre niveles",te+.06,.29,.31,ce,2.08,P-.045,R),U(K,"Volumen superior académico",te,2.86,ue,ce,3.77,(P+X)/2,H);const Qe=U(K,"Cubierta metálica inclinada académica",te+.38,.16,ue+.55,ce,5.35,(P+X)/2,ne);Qe.rotation.x=.028,U(K,"Alero oscuro frontal",te+.4,.16,.43,ce,5.47,P-.14,B);function je(vt,bt,nt,Et){U(K,"Marco ventana académica",nt+.1,Et+.1,.08,vt,bt,P-.15,Y),U(K,"Vidrio oscuro académico",nt,Et,.035,vt,bt,P-.207,_.glass);for(const it of[-nt/4,nt/4])U(K,"Montante de ventana",.05,Et,.055,vt+it,bt,P-.24,Y)}if(H===E)for(let vt=Ae+1.8;vt<M-1;vt+=3)je(vt,3.75,2.55,1.26),Math.abs(vt-O)>2.2&&je(vt,.84,2.55,1.28);else{je(Ae+2.15,3.14,1.65,3.28),U(K,"Sección vertical azul de edificio beige",.94,4.8,.3,Ae+.7,1.68,P-.04,R);for(let bt=Ae+4.25;bt<M-1.2;bt+=2.9)Math.abs(bt-O)>2.1&&je(bt,.85,2.48,1.25);const vt=U(K,"Marquesina metálica corrugada",te-3,.11,1,ce+.85,1.77,P-.54,Y);vt.rotation.x=-.12;for(let bt=Ae+2;bt<M-.2;bt+=.25){const nt=U(K,"Nervadura marquesina",.04,.045,1.02,bt,1.83,P-.54,B);nt.rotation.x=-.12}}z(pe+" · descanso de acceso",O,P-.13,1.8,.56,I,"tile");const ut=P-.41-36.8;ie("Rampa de acceso · "+pe,O,36.8+ut/2,c(1.65),l(ut),-.96,I,Math.PI,-1.28);const rt=new Ft;return rt.name="Información · "+pe,rt.position.set(c(O),I,l(P+.4)),rt.userData.campusAction={kind:"info",title:pe,body:"Acceso de recepción recreado a partir de fotografías. Las aulas no visibles no se han reconstruido.",range:1.25,priority:-2},K.add(rt),K},Xt=function(pe,Ae,M){const P=new Ft;P.name="Cactus columnar",P.position.set(c(pe),.15,l(Ae)),P.userData.photoReference="CAFETERIA-R13",ee.add(P);const X=new mn(.067,.088,M,9),H=new He(X,x);H.position.y=M/2,H.castShadow=!0,P.add(H);for(const O of[-1,1]){const K=M*(O<0?.38:.58),ce=O*.16;y(P,[0,K,0],[ce,K+.04,0],.048,x),y(P,[ce,K+.04,0],[ce,K+.33,0],.048,x)}};const E=Re("#e1e2dc",.94),F=Re("#91877a",.96),R=Re("#16447e",.9),B=Re("#303b3f",.87),Y=Re("#788589",.65,.35),ne=Re("#383e41",.92),J=Re("#8a7c63",.96),g=Re("#496b3f",.94),x=Re("#4b785b",.93),C=Re("#cba64f",.92),D=Re("#b3ada0",.97);for(const pe of[E,F,R,D])pe.userData.senatiSurface="concrete";Y.userData.senatiSurface="metal";const I=-.72;{let Bt=function(mt,Ut,kt,rn,Mn,Tn,vn=!1){const Hn=vn?je:rt,zn=(Ke,Ot,Ht,Kt,Yt,en,Q=!1,ge=0)=>{if(!(Ht-Ot<.001||Yt-Kt<.001))return vn?te(Ke,.23,Yt-Kt,Ht-Ot,Hn+ge,(Kt+Yt)/2,(Ot+Ht)/2,en,Q):te(Ke,Ht-Ot,Yt-Kt,.23,(Ot+Ht)/2,(Kt+Yt)/2,Hn+ge,en,Q)};zn("Antepecho blanco médico",Mn[0][0],Tn,mt,kt,M,!vn&&mt<0),zn("Dintel blanco médico",Mn[0][0],Tn,rn,Ut,M,!1);for(let Ke=0;Ke<Mn.length;Ke++){const[Ot,Ht]=Mn[Ke];Ke>0&&zn("Pilar blanco entre ventanas",Mn[Ke-1][1],Ot,kt,rn,M,mt<0);const Kt=(Yt,en,Q,ge,Xe,st=0)=>zn("Marco / cristal Servicio Médico",Yt,en,Q,ge,Xe,!1,st);Kt(Ot,Ht,kt,kt+.055,X,-.035),Kt(Ot,Ht,rn-.055,rn,X,-.035);for(const Yt of[Ot,Ht,(Ot+Ht)/2,Ot+(Ht-Ot)*.25,Ot+(Ht-Ot)*.75])Kt(Yt-.027,Yt+.027,kt,rn,X,-.035);Kt(Ot,Ht,rn-.25,rn-.2,X,-.035),Kt(Ot+.035,Ht-.035,kt+.05,rn-.05,H,.025),mt<0&&!vn&&te("Colisión de ventanal médico",Ht-Ot,.04,.18,(Ot+Ht)/2,nt-.03,rt,M,!0)}zn("Pilar extremo blanco",Mn.at(-1)[1],Tn,kt,rn,M,mt<0)},Gt=function(mt,Ut,kt,rn,Mn,Tn){var Ht,Kt;const vn=document.createElement("canvas");vn.width=160,vn.height=40;const yn=vn.getContext("2d");yn.clearRect(0,0,160,40),yn.fillStyle="#fff",yn.font="bold 27px Arial",yn.textAlign="center",yn.textBaseline="middle",yn.fillText(mt,80,20,154);const Hn=(Kt=(Ht=yn.getImageData)==null?void 0:Ht.call(yn,0,0,160,40))==null?void 0:Kt.data;if(!Hn){const Yt=S(pe,c(Ut),kt,.022,c(rn),Mn,l(Tn),X);Yt.name=mt;return}const zn=[];for(let Yt=0;Yt<40;Yt++){let en=-1;for(let Q=0;Q<=160;Q++){const ge=Q<160&&Hn[(Yt*160+Q)*4+3]>125;ge&&en<0&&(en=Q),!ge&&en>=0&&(zn.push([en,Q,Yt]),en=-1)}}if(!zn.length)return;const Ke=new Rn(v,X,zn.length),Ot=new ln;Ke.name="Letras metálicas 3D · "+mt;for(let Yt=0;Yt<zn.length;Yt++){const[en,Q,ge]=zn[Yt];Ot.position.set(c(rn+(80-(en+Q)/2)*Ut/160),Mn+(20-ge-.5)*kt/40,l(Tn)),Ot.scale.set(c((Q-en)*Ut/160),kt/40,.035),Ot.updateMatrix(),Ke.setMatrixAt(Yt,Ot.matrix)}Ke.instanceMatrix.needsUpdate=!0,Ke.computeBoundingSphere(),Ke.castShadow=!0,pe.add(Ke)};const pe=new Ft;pe.name="Edificio académico blanco R21",pe.userData.photoReference="CAFETERIA-R13",pe.userData.visualRevision="MEDICAL-R23",Je.add(pe);const Ae={left:-26.2,right:-8,front:32.12,back:49.8,passX:-28,passW:3.1,low:-1.15,landing:-.65,roof:2.12};pe.userData.dimensions=Ae;const M=Re("#e4e4df",.94),P=Re("#173766",.93),X=Re("#b9baba",.48,.57),H=new Zn({color:"#798b90",roughness:.35,metalness:.08,transparent:!0,opacity:.7}),O=Re("#9f3036",.88,.15),K=Re("#b6b6ae",.88),ce=Re("#527a3b",.95);M.userData.senatiSurface="concrete",P.userData.senatiSurface="concrete",X.userData.senatiSurface="metal";const te=(mt,Ut,kt,rn,Mn,Tn,vn,yn,Hn=!1)=>U(pe,mt,Ut,kt,rn,Mn,Tn,vn,yn,Hn),ue=(mt,Ut,kt=.025,rn=X)=>y(pe,[c(mt[0]),mt[1],l(mt[2])],[c(Ut[0]),Ut[1],l(Ut[2])],kt,rn),Qe=(mt,Ut,kt,rn,Mn)=>{const Tn=new Ft;return Tn.name=mt,Tn.position.set(c(Ut),kt,l(rn)),Tn.userData.campusAction=Mn,pe.add(Tn),Tn},{left:je,right:ut,front:rt,back:vt,low:bt,landing:nt,roof:Et}=Ae,it=(je+ut)/2,St=-9.25,Se=[[-25.45,-23],[-22.65,-20.2],[-19.85,-17.4],[-17.05,-14.6],[-14.25,-11.8]];te("Muro azul institucional médico",.78,2.78,.28,-25.85,nt+1.39,rt-.045,R,!0),Bt(nt,2.02,.42,1.42,Se,-10.95),te("Pilar junto a puerta secundaria",.55,2.65,.25,-10.67,nt+1.325,rt,M,!0),te("Pilar extremo acceso secundario",.42,2.65,.25,-8.18,nt+1.325,rt,M,!0),te("Dintel puerta secundaria",2.05,.38,.25,St,nt+2.46,rt,M);for(const mt of[St-.85,St+.85])te("Marco puerta secundaria",.075,2.25,.1,mt,nt+1.125,rt-.13,X);te("Zócalo negro médico",15.1,.2,.1,-18.65,nt+.1,rt-.18,ne),te("Franja azul entre niveles médico",ut-je+.12,.3,.46,it,2.08,rt-.14,R),Bt(2.23,5.28,3.04,4.6,[[-26.08,-23.35],[-22.98,-20.25],[-19.88,-17.15],[-16.78,-14.05],[-13.68,-10.95],[-10.58,-8.12]],ut),te("Losa entre niveles",ut-je,.18,vt-rt,it,2.18,(vt+rt)/2,M),te("Muro lateral este médico",.23,5.94,vt-rt,ut,(5.28+nt)/2,(vt+rt)/2,M,!0),te("Muro posterior médico",ut-je,5.94,.24,it,(5.28+nt)/2,vt,M,!0);for(const[mt,Ut]of[[rt,34.45],[35.95,vt]])te("Muro lateral médico con vano real",.24,2.68,Ut-mt,je,nt+1.34,(mt+Ut)/2,M,!0);te("Dintel puerta lateral Servicio Médico",.24,.45,1.5,je,nt+2.44,35.2,M);for(const mt of[34.45,35.95])te("Marco puerta lateral médico",.09,2.2,.07,je-.12,nt+1.1,mt,X);Bt(2.23,5.28,3.1,4.55,[[32.24,34.6],[35,37.5],[38,40.6]],vt,!0);const ft=te("Cubierta metálica azul Servicio Médico",ut-je+.45,.15,vt-rt+.48,it,5.34,(vt+rt)/2,P);ft.rotation.x=.012,te("Alero superior oscuro médico",ut-je+.45,.13,.35,it,5.34,rt-.2,P),te("Volumen técnico posterior médico",5.8,1.04,4.2,-17.9,5.66,46.7,M),te("Cubierta técnica posterior médico",6.02,.13,4.45,-17.9,6.24,46.7,P),te("Aire acondicionado exterior médico",.82,.56,.29,-19.65,1.73,rt-.22,M);const Tt=new He(new mn(.2,.2,.035,20),B);Tt.rotation.x=Math.PI/2,Tt.position.set(c(-19.65),1.73,l(rt-.39)),pe.add(Tt);const Mt=a.getObjectByName("Isotipo SENATI en relieve"),Lt=a.getObjectByName("Marca azul del isotipo");for(const[mt,Ut]of[[Mt,rt-.21],[Lt,rt-.255]])if(mt){const kt=mt.clone();kt.name="Isotipo SENATI Servicio Médico",kt.rotation.set(0,Math.PI,0),kt.scale.set(.4,.4,.4),kt.position.set(c(-25.85),1.72,l(Ut)),pe.add(kt)}Gt("SENATI",.64,.21,-25.85,1.31,rt-.23),Gt("Servicio",.7,.23,-25.85,.86,rt-.23),Gt("Médico",.65,.23,-25.85,.6,rt-.23);const jt=-29.55,nn=-26.33,un=nn-jt,qt=(jt+nn)/2;te("Losa de unión terraza existente",un,.24,5.9,qt,Et-.12,34.95,K),te("Viga azul continua del pasadizo",un,.48,.33,qt,Et-.34,32.1,R),te("Muro blanco lateral del pasadizo",.22,2.45,7.55,jt,nt+1.225,36.15,M,!0),te("Zócalo oscuro del pasadizo",.07,.16,7.55,jt+.14,nt+.08,36.15,ne);for(const mt of[33.4,35.4,37])te("Luminaria interior Servicio Médico",.72,.045,.18,qt,1.85,mt,M);for(const mt of[32.03,37.87]){for(const Ut of[.26,.57,1.02])ue([-29.65,Et+Ut,mt],[je,Et+Ut,mt]);for(const Ut of[-28.9,-27.5,je])ue([Ut,Et,mt],[Ut,Et+1.03,mt])}z("Pasadizo cubierto Servicio Médico R23",qt,36.1,un-.24,8.82,nt,"tile");const _n=b("Escalera Servicio Médico R23",c(qt),0,l(31.05));_n.userData.photoReference="CAFETERIA-R13",_n.rotation.y=Math.PI;const Pn=l(1.3),In=c(2.75),Xi=(nt-bt)/3;for(let mt=0;mt<3;mt++){const Ut=(mt+1)*Xi,kt=S(_n,In,Ut,Pn/3,0,bt+Ut/2,Pn/2-(mt+.5)*Pn/3,K);kt.name="Peldaño médico "+(mt+1);const rn=S(_n,In,.095,.024,0,bt+Ut-.047,Pn/2-mt*Pn/3-.008,C);rn.name="Contrahuella ocre médico"}d.push({stairs:!0,stepCount:3,x:c(qt),z:l(31.05),rot:Math.PI,w:In,run:Pn,low:bt,high:nt});for(const mt of[-1,1]){const Ut=mt*(In/2+.1),kt=new He(ps(.18,Pn,bt+.56,nt+.56,bt-.08,bt-.08),R);kt.name="Murete azul macizo Servicio Médico",kt.position.x=Ut,kt.castShadow=kt.receiveShadow=!0,_n.add(kt);const rn=c(qt)-Ut;f.push({x0:rn-.09,x1:rn+.09,z0:l(30.4),z1:l(31.7)})}z("Camino adoquinado Servicio Médico R23",qt,29.92,2.8,.96,bt,"brick");const Ti=new He(ps(c(2.6),l(1.9),bt,nt,bt-.12,bt-.12),K);Ti.name="Rampa posterior del pasadizo R23",Ti.position.set(c(qt),0,l(41.45)),pe.add(Ti),d.push({ramp:!0,x:c(qt),z:l(41.45),rot:0,w:c(2.6),run:l(1.9),low:bt,high:nt});const Kn=-9.25;z("Acceso alternativo médico",Kn,29,1.75,2.8,bt,"concrete"),ie("Rampa de acceso · Edificio académico blanco R21",Kn,30.7,c(1.55),l(2.2),bt,nt,Math.PI,-1.28),z("Descanso entrada alternativa médica",Kn,32,1.68,.44,nt,"tile"),z("Interior provisional Servicio Médico",it,37.2,ut-je-.35,10.15,nt,"tile"),z("Umbral lateral Servicio Médico",je,35.2,.9,1.46,nt,"tile"),te("Tabique consultorio provisional",.16,2.65,3,-19.9,nt+1.325,37.9,M,!0),te("Tabique posterior recepción médica",ut-je-.35,2.65,.2,it,nt+1.325,42,M,!0),te("Mostrador médico",1.55,1.02,.55,-23.1,nt+.51,37.75,R,!0),te("Cubierta mostrador",1.65,.08,.68,-23.1,nt+1.06,37.75,M),te("Camilla provisional",.75,.68,1.88,-17.7,nt+.34,38.6,X,!0),te("Colchón camilla",.78,.15,1.9,-17.7,nt+.755,38.6,M),te("Escritorio consultorio",1.3,.76,.64,-15.6,nt+.38,39.3,K,!0),te("Armario médico",.8,1.85,.42,-13.5,nt+.925,41.65,M,!0);for(const mt of[-24.7,-23.9,-23.1]){te("Asiento de sala de espera",.48,.11,.49,mt,nt+.45,33.1,P,!0),te("Respaldo sala de espera",.48,.48,.08,mt,nt+.72,32.87,P);for(const Ut of[-.17,.17])te("Pata asiento",.055,.4,.055,mt+Ut,nt+.2,33.1,X);Qe("Asiento médico "+mt,mt,nt,33.1,{kind:"chair",title:"Sentarse · Servicio Médico",seatTop:nt+.5,yaw:0,range:1.4,priority:1})}const ni=new Ft;ni.name="NPC atención Servicio Médico",ni.userData.photoReference="CAFETERIA-R13",ni.position.set(c(-23.1),nt,l(38.35)),pe.add(ni),S(ni,.38,.55,.23,0,1.1,0,M);const ii=new He(new di(.15,12,8),Re("#b68e71",.9));ii.position.y=1.51,ni.add(ii);for(const mt of[-1,1])S(ni,.15,.74,.18,mt*.1,.4,0,P),S(ni,.12,.47,.14,mt*.26,1.06,0,M);Qe("Información Servicio Médico",-23.1,nt,37,{kind:"info",title:"Servicio Médico · orientación",body:"Recepción virtual. En una emergencia real, avisa al personal del campus o a los servicios de emergencia. El interior es una propuesta del videojuego.",range:1.6,priority:2}),Qe("Edificio académico blanco R21",Kn,nt,32.5,{kind:"info",title:"Edificio académico blanco R21",body:"Servicio Médico · acceso alternativo y recepción virtual.",range:1.25,priority:-2});for(const[mt,Ut]of[[-25.9,-10.5],[-32.15,-30]]){z("Jardín Servicio Médico R23",(mt+Ut)/2,31.2,Ut-mt,1.16,-1,"grass");for(const kt of[mt,Ut])te("Bordillo jardín médico",.085,.15,1.2,kt,-1.075,31.2,C);for(let kt=mt+.15;kt<Ut;kt+=1.45)te("Poste blanco jardín médico",.037,.44,.037,kt,-.78,30.62,M);ue([mt+.12,-.66,30.62],[Ut-.12,-.66,30.62],.009,M),ue([mt+.12,-.82,30.62],[Ut-.12,-.82,30.62],.009,M)}const rs=b("Árbol cónico Servicio Médico R23",c(-20.3),-1,l(31.22));rs.userData.photoReference="CAFETERIA-R13",y(rs,[0,0,0],[0,4.25,0],.095,_.trunk);const xi=new Rn(m,ce,125),Ln=new ln;for(let mt=0;mt<125;mt++){const Ut=(mt+.5)/125,kt=mt*2.399963,rn=(.62*(1-Ut)+.09)*(.35+.65*(mt*19%31)/31);Ln.position.set(Math.cos(kt)*rn,.35+Ut*3.85,Math.sin(kt)*rn);const Mn=.24*(1-Ut)+.08;Ln.scale.set(Mn*1.4,Mn*1.55,Mn*1.25),Ln.rotation.set(0,kt,mt*.11),Ln.updateMatrix(),xi.setMatrixAt(mt,Ln.matrix)}xi.instanceMatrix.needsUpdate=!0,xi.computeBoundingSphere(),xi.castShadow=!0,rs.add(xi),f.push({x0:c(-20.3)-.12,x1:c(-20.3)+.12,z0:l(31.22)-.12,z1:l(31.22)+.12});const ci=-31.3,si=31.35;te("Base gabinete contra incendios médico",.88,.19,.67,ci,-.99,si,K,!0),te("Gabinete rojo Servicio Médico",.79,.96,.24,ci,-.13,si,O,!0);for(const mt of[ci-.33,ci+.33])te("Soporte gabinete rojo",.065,.54,.065,mt,-.625,si,O);ue([ci-.52,-.91,si],[ci-.52,.7,si],.04,O),ue([ci-.63,.65,si],[ci-.41,.65,si],.046,O),Qe("Gabinete médico información",ci,-1.15,si-.55,{kind:"info",title:"Gabinete contra incendios",body:"Equipo de protección. No manipular sin capacitación ni autorización.",range:1.4});const wi=-30.4,En=30;for(const mt of[wi-.34,wi+.34])te("Soporte panel orientación",.045,1.4,.045,mt,-.45,En,X);te("Panel orientación médico",.74,1,.07,wi,-.24,En,M,!0),te("Cubierta blanca panel orientación",.9,.075,.23,wi,.3,En,M);const Fn=T(pe,`SENATI
ORIENTACIÓN
↑ SERVICIO MÉDICO`,c(.7),.9,c(wi),-.24,l(En-.05),"#174a98",Math.PI);Fn.name="Panel institucional de orientación R23",Qe("Panel mapa Servicio Médico",wi,-1.15,En-.55,{kind:"info",title:"Orientación · Servicio Médico",body:"Estás junto al corredor inferior y la vía lateral. Servicio Médico: sube las tres gradas. Corredor académico: continúa a la derecha. Consulta el minimapa del campus.",range:1.55,priority:1})}W("Edificio académico beige R21",-6.8,18,39.7,49.8,F,5.3),z("Vereda longitudinal académica R21",4.9,36.15,26.6,1.3,-.96,"brick");for(const pe of[5.3])z("Senda de acceso a edificio R21",pe,33.65,1.72,3.7,-.96,"concrete");const ee=b("Jardín árido junto a la pirámide R21");ee.userData.photoReference="CAFETERIA-R13";const G=-27.55,ve=21,Me=2.65,Oe=1.25;U(ee,"Jardinera árida de piedra",Me,.12,Oe,G,.06,ve,D,!0),U(ee,"Tierra jardín árido",Me-.12,.025,Oe-.12,G,.127,ve,J);for(const pe of[ve-Oe/2,ve+Oe/2])U(ee,"Borde amarillo jardín árido",Me,.15,.1,G,.075,pe,C);for(const pe of[G-Me/2,G+Me/2])U(ee,"Borde amarillo jardín árido",.1,.15,Oe,pe,.075,ve,C);const qe=new ln,It=new Rn(new pr(1,0),D,170);It.name="Piedras ornamentales instanciadas";for(let pe=0;pe<170;pe++){const Ae=G-Me*.45+Me*.9*(pe*71%173)/173,M=ve-Oe*.4+Oe*.8*(pe*43%179)/179;qe.position.set(c(Ae),.16,l(M)),qe.scale.set(.035+pe%4*.013,.025+pe%3*.008,.04+pe%5*.009),qe.rotation.set(pe*.42,pe*.87,0),qe.updateMatrix(),It.setMatrixAt(pe,qe.matrix)}It.instanceMatrix.needsUpdate=!0,It.computeBoundingSphere(),ee.add(It),Xt(G-.8,ve+.12,1.22),Xt(G+.18,ve-.3,1.55),Xt(G+.94,ve+.16,1.03);for(const[pe,Ae]of[[G-.3,ve+.28],[G+.55,ve+.27]]){const M=new Ft;M.name="Agave jardín árido",M.position.set(c(pe),.15,l(Ae)),M.userData.photoReference="CAFETERIA-R13",ee.add(M);for(let P=0;P<9;P++){const X=P*2.399963,H=[-.06,0,0,.06,0,0,.065,.22,.23,0,.6,.43,-.065,.22,.23],O=new Qt;O.setAttribute("position",new Vt(H,3)),O.setIndex([0,1,2,0,2,4,4,2,3]),O.computeVertexNormals();const K=new He(O,new pn({color:"#3f6654",roughness:.93,side:an}));K.rotation.y=X,M.add(K)}}const yt=new He(new mn(.18,.13,.27,12),E);yt.position.set(c(G-.18),.28,l(ve-.32)),ee.add(yt);const ot=new pn({color:"#dfddd0",roughness:.58,emissive:"#ffdeaa",emissiveIntensity:0});for(const pe of[-15,-3,9,21,31]){const Ae=pe===31?31.85:23.03,M=pe===31?-1.15:-.96,P=b("Poste rojo con luminaria",c(pe),M,l(Ae));P.userData.photoReference="CAFETERIA-R13";const X=Re("#874438",.89,.12),H=new yc([new $(0,0,0),new $(0,4,0),new $(0,4.85,.16),new $(0,5.35,.85),new $(0,5.48,1.3)]),O=new He(new fo(H,22,.047,7,!1),X);O.castShadow=!0,P.add(O),S(P,.24,.14,.24,0,.07,0,Y),S(P,.2,.105,.38,0,5.45,1.34,ne),S(P,.16,.025,.29,0,5.39,1.34,ot)}const be=[];for(const pe of[-26,-12,2]){const M=a.children.filter(H=>/Árbol de tronco blanqueado|Palmera de tronco blanqueado/.test(H.name)).find(H=>Math.abs(H.position.x-c(pe))<.1&&Math.abs(H.position.z-l(34.2))<.1);if(!M||M.name.includes("Palmera"))continue;const P=new Ft;P.userData.photoReference="CAFETERIA-R13",P.position.y=4,M.add(P),be.push(P);const X=new Rn(m,g,42);for(let H=0;H<42;H++){const O=H*2.399963,K=1.45*Math.sqrt((H+.5)/42);qe.position.set(Math.cos(O)*K,.15+Math.sin(H*2.1)*.33,Math.sin(O)*K),qe.scale.set(.44,.22,.38),qe.rotation.set(H*.1,O,0),qe.updateMatrix(),X.setMatrixAt(H,qe.matrix)}X.instanceMatrix.needsUpdate=!0,X.computeBoundingSphere(),X.castShadow=!0,P.add(X)}for(const[pe,Ae]of[[7.4,34.2]]){const M=b("Árbol cónico académico R21",c(pe),-1,l(Ae));M.userData.photoReference="CAFETERIA-R13",y(M,[0,0,0],[0,3.9,0],.1,_.trunk);for(let P=0;P<6;P++){const X=new He(new gs(.67-P*.078,1.1,9),g);X.position.y=1.1+P*.54,X.castShadow=!0,M.add(X)}}const $e=b("Relieve distante vía lateral R21",c(195),-1.3,0);$e.userData.visualOnly=!0;const gt=[],pt=[];for(let pe=0;pe<=72;pe++){const Ae=-100+pe*200/72,M=11+4.8*Math.sin(pe*.16)+2.4*Math.cos(pe*.35)+1.1*Math.sin(pe*.81);if(gt.push(0,0,l(Ae),c(6+2*Math.sin(pe*.3)),Math.max(4,M),l(Ae)),pe<72){const P=pe*2;pt.push(P,P+1,P+2,P+1,P+3,P+2)}}const ht=new Qt;ht.setAttribute("position",new Vt(gt,3)),ht.setIndex(pt),ht.computeVertexNormals(),$e.add(new He(ht,new pn({color:"#96979a",roughness:1,side:an})));const et=b("NPC vía académica R21",c(-4.5),-.96,l(36.15));et.userData.photoReference="CAFETERIA-R13",S(et,.38,.52,.24,0,1.1,0,R);const At=new He(new di(.16,12,8),Re("#b98b6e",.9));At.position.y=1.51,et.add(At);const lt=[];for(const pe of[-1,1]){const Ae=new Ft;Ae.userData.photoReference="CAFETERIA-R13",Ae.position.set(pe*.105,.85,0),et.add(Ae),S(Ae,.17,.7,.19,0,-.35,0,B),S(Ae,.18,.11,.25,0,-.75,.03,ne),lt.push(Ae)}let We=null,Te=-1/0;ct.userData.animate=pe=>{var M,P,X;const Ae=pe*.001;if(!We&&pe-Te>1e3){let H=a;for(;H.parent;)H=H.parent;We=H.getObjectByName("Cielo atmosférico · solo visual"),Te=pe}ot.emissiveIntensity=(((X=(P=(M=We==null?void 0:We.material)==null?void 0:M.uniforms)==null?void 0:P.night)==null?void 0:X.value)||0)*1.8,et.position.x=c(-4.5+2.3*Math.sin(Ae*.38)),et.rotation.y=Math.cos(Ae*.38)>0?Math.PI/2:-Math.PI/2,lt[0].rotation.x=.29*Math.sin(Ae*6),lt[1].rotation.x=-lt[0].rotation.x;for(let H=0;H<be.length;H++)be[H].rotation.z=.013*Math.sin(Ae*1.1+H)}}{const E=a.userData.tickCafeR16;a.userData.tickCafeR16=(F,R)=>{var B,Y;E==null||E(F,R),(Y=(B=ae.userData).animate)==null||Y.call(B,F)}}{const E=a.userData.tickCafeR16;a.userData.tickCafeR16=(F,R)=>{var B,Y;E==null||E(F,R),(Y=(B=ct.userData).animate)==null||Y.call(B,F)}}I2({root:a,X:c,Z:l,group:b,box:S,beam:y,surface:z,mat:Re,board:T,collisions:f,leafGeo:m,boxGeo:v,M:_});const Rt={left:c(-102),right:c(65),back:l(-44),front:l(59.5)},Pt=[{n:1,x:c(Le),z:l(29),time:"00:00"},{n:2,x:c(Le),z:l(21),time:"00:24"},{n:3,x:c(-39),z:l(8),time:"00:51"},{n:4,x:c(-39),z:l(-8),time:"01:12"},{n:5,x:c(0),z:l(-25),time:"02:03"},{n:6,x:c(42),z:l(-21),time:"03:18"},{n:7,x:c(33),z:l(29),time:"04:54"}];function k(E,F,R){const B=F-E.x,Y=R-E.z;return{x:Math.cos(E.rot)*B-Math.sin(E.rot)*Y,z:Math.sin(E.rot)*B+Math.cos(E.rot)*Y}}function A(E,F){for(const B of d.filter(Y=>Y.ramp||Y.stairs)){const Y=k(B,E,F);if(Math.abs(Y.x)<=B.w/2+.025&&Math.abs(Y.z)<=B.run/2+.025){const ne=L2((B.run/2-Y.z)/B.run,0,1);return B.low+(B.high-B.low)*(B.stepCount?Math.max(0,Math.min(B.stepCount,Math.ceil(ne*B.stepCount-1e-8)))/B.stepCount:ne)}}let R=-1.15;for(const B of d)B.ramp||B.stairs||E>=B.x0&&E<=B.x1&&F>=B.z0&&F<=B.z1&&(R=Math.max(R,B.y));return R}function fe(E,F,R=.18){const{x:B,z:Y}=F;if(B<Rt.left+R||B>Rt.right-R||Y<Rt.back+R||Y>Rt.front-R)return!1;const ne=B>=c(-56)+R&&B<=c(65)-R&&Y>=l(-44)+R&&Y<=l(43)-R,J=B<=c(-49)+R&&B>=c(-102)+R&&Y>=l(9)+R&&Y<=l(59.5)-R,g=B>=c(-59.55)+R&&B<=c(-55.5)&&Y>=l(-1.93)+R&&Y<=l(6.03)-R;return!ne&&!J&&!g||f.some(x=>B>x.x0-R&&B<x.x1+R&&Y>x.z0-R&&Y<x.z1+R)?!1:Math.abs(A(B,Y)-A(E.x,E.z))<=.3}const V=new Map;a.updateWorldMatrix(!0,!0);const me=a.matrixWorld.clone().invert();a.traverse(E=>{var R;if(!E.isMesh||!E.geometry.parameters||E.material.map||Array.isArray(E.material)||((R=E.parent)==null?void 0:R.userData.photoReference)==="CAFETERIA-R13")return;const F=JSON.stringify(E.geometry.parameters)+"/"+E.geometry.type+"/"+E.material.uuid;V.has(F)||V.set(F,[]),V.get(F).push(E)});for(const E of V.values()){if(E.length<3)continue;const F=E[0],R=new Rn(F.geometry,F.material,E.length);R.name="Mobiliario exterior repetido",R.castShadow=E.some(B=>B.castShadow),R.receiveShadow=!0,E.forEach((B,Y)=>{R.setMatrixAt(Y,me.clone().multiply(B.matrixWorld)),B.removeFromParent()}),R.instanceMatrix.needsUpdate=!0,a.add(R)}return{root:a,bounds:Rt,route:Pt,collisions:f,heightAt:A,canWalk:fe,inventory:p,rearAtrium:Ne}}const ss=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1,reflections:!1,particles:0,post:!1,ao:!1,bloom:!1,msaa:0}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:2048,enabled:!0,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:23e5,bump:!0,reflections:!0,particles:100,post:!1,ao:!1,bloom:!1,msaa:2}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:3072,enabled:!0,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:36e5,bump:!0,reflections:!0,particles:180,post:!0,ao:!0,bloom:!1,msaa:2}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0,reflections:!0,particles:320,post:!0,ao:!0,bloom:!0,msaa:4})});function gu(i,e="alto"){return Object.hasOwn(ss,i)?i:Object.hasOwn(ss,e)?e:"alto"}function U2(i,e,t,n,s=1){return Math.max(.55,Math.min(e,i.dpr,Math.sqrt(i.pixels/Math.max(1,t*n)))*Math.max(.65,Math.min(1,s)))}function N2(i,e){return e<48?Math.max(.65,i-.1):e<54?Math.max(.65,i-.05):e>=59?Math.min(1,i+.025):i}const ic=Object.freeze({day:{sky:13889023,ground:11314074,hemi:1.48,sun:2.28,fill:.36,sunColor:16774630,environment:1.18},sunset:{sky:15841680,ground:9269353,hemi:1.15,sun:1.68,fill:.4,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1582915,ground:5464445,hemi:.75,sun:.24,fill:.42,sunColor:10863862,environment:.32}}),F2=Object.freeze(["shadows","reflections","particles","post","ao","bloom"]);function xu(i={}){const e={};for(const t of F2)typeof(i==null?void 0:i[t])=="boolean"&&(e[t]=i[t]);return typeof(i==null?void 0:i.resolution)=="number"&&Number.isFinite(i.resolution)&&(e.resolution=Math.max(.65,Math.min(1,i.resolution))),typeof(i==null?void 0:i.cycle)=="number"&&Number.isFinite(i.cycle)&&(e.cycle=Math.max(60,Math.min(1800,i.cycle))),e}function po(i,e={}){const t=ss[gu(i)],n=xu(e);return{shadows:n.shadows??t.enabled,reflections:n.reflections??t.reflections,particles:n.particles===!1?0:n.particles===!0?Math.max(100,t.particles):t.particles,post:n.post??t.post,ao:n.ao??t.ao,bloom:n.bloom??t.bloom,resolution:n.resolution??1,cycle:n.cycle??360}}function O2(i={}){return{exposure:Math.max(.65,Math.min(1.65,Number.isFinite(i.exposure)?i.exposure:1)),fov:Math.max(32,Math.min(85,Number.isFinite(i.fov)?i.fov:55)),hideParticles:i.hideParticles===!0}}const Ph=360;function B2(i,e=Ph){e=Math.max(60,Number(e)||Ph);const t=(i%e+e)%e/e*4,n=Math.floor(t),s=t-n,r=["day","sunset","night","sunset"];return{from:r[n],to:r[(n+1)%4],mix:s*s*(3-2*s)}}const Dh={rain:["#60788d","#adbfce","#c0cbd3"],day:["#4b9cec","#d3edff","#f4f9ff"],sunset:["#7967ab","#f3bb83","#ffe0b3"],night:["#111c43","#263f66","#667c9b"]};function Pl(i){return{...ic[i]||ic.day,hemiColor:i==="night"?11192056:11917055,palette:Dh[i]||Dh.day,night:i==="night"?1:0,cloudAmount:i==="rain"?.96:i==="night"?.27:.69}}function ed(i,e,t){const n=(o,a)=>o+(a-o)*t,s=(o,a)=>new zt(o).lerp(new zt(a),t),r={};for(const o of["hemi","sun","fill","environment","night","cloudAmount"])r[o]=n(i[o],e[o]);for(const o of["sky","ground","hemiColor","sunColor"])r[o]=s(i[o],e[o]);return r.palette=i.palette.map((o,a)=>s(o,e.palette[a])),r}function sc(i,e,t){var h,u;const{scene:n,hemi:s,sun:r,fill:o}=i;e.currentClimate=t,(h=n.background)!=null&&h.isColor?n.background.set(t.sky):n.background=new zt(t.sky),(u=n.fog)==null||u.color.copy(n.background);const a=e.preview?0:e.interiorBlend||0;if(s&&(s.intensity=t.hemi+(Math.max(.95,t.hemi)-t.hemi)*a,s.groundColor.set(t.ground),s.color.set(t.hemiColor)),r&&(r.color.set(t.sunColor),r.intensity=t.sun),o&&(o.intensity=t.fill+.16*a),n.environmentIntensity=e.environmentBase*t.environment,e.sky){e.sky.visible=!e.preview;const c=e.sky.material.uniforms;for(const[l,f]of["zenith","horizon","cloud"].entries())c[f].value.set(t.palette[l]);c.night.value=t.night,c.cloudAmount.value=t.cloudAmount}}function k2(i,e,t){var o;const{from:n,to:s,mix:r}=B2(t,(o=e.features)==null?void 0:o.cycle);sc(i,e,ed(Pl(n),Pl(s),r))}function V2(i=320){const e=new Qt,t=new Float32Array(i*6),n=[];let s=71;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296);for(let h=0;h<i;h++)n.push([(r()-.5)*24,r()*12,(r()-.5)*24,7+r()*4]);e.setAttribute("position",new qn(t,3).setUsage(pf)),e.setDrawRange(0,i*2);const o=new ks({color:12049407,transparent:!0,opacity:.28,depthWrite:!1}),a=new Mr(e,o);return a.name="Lluvia visual de sesión",a.frustumCulled=!1,a.visible=!1,a.userData.visualOnly=!0,{mesh:a,update(h,u,c=i){a.position.set(u.x,u.y-3,u.z);const l=Math.min(i,c);e.setDrawRange(0,l*2);for(let f=0;f<l;f++){const d=n[f];d[1]-=d[3]*Math.min(.05,Math.max(0,h)),d[1]<0&&(d[1]+=12);const p=f*6;t.set([d[0],d[1],d[2],d[0]+.055,d[1]+.36,d[2]+.035],p)}e.attributes.position.needsUpdate=!0},dispose(){a.removeFromParent(),e.dispose(),o.dispose()}}}function G2(i=64){const e=new Qt,t=new Float32Array(i*3);for(let r=0;r<i;r++){const o=r*2.399963,a=4+r%17*.78;t.set([Math.cos(o)*a,r%11*.6,Math.sin(o)*a],r*3)}e.setAttribute("position",new qn(t,3));const n=new iu({color:16769968,size:.045,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0}),s=new Cf(e,n);return s.name="Partículas ambientales · solo visual",s.userData.visualOnly=!0,s.frustumCulled=!1,s.visible=!1,{mesh:s,update(r,o,a){s.position.set(o.x,o.y-3+Math.sin(r*4e-4)*.4,o.z),s.rotation.y=r*35e-6,e.setDrawRange(0,Math.min(i,a))}}}function H2(){const i=new An({uniforms:{zenith:{value:new zt("#4b9cec")},horizon:{value:new zt("#d3edff")},cloud:{value:new zt("#f4f9ff")},time:{value:0},night:{value:0},cloudAmount:{value:.7}},vertexShader:`varying vec3 vDirection;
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
   }`,side:Wn,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),e=new He(new Ei(1,1,1),i);return e.name="Cielo atmosférico · solo visual",e.scale.setScalar(450),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.visualRevision="R6.1-CAMPUS",e}function W2(i,e){const t=Math.max(6,Math.min(180,Number(e)||56));return i?{left:-t,right:t,top:t,bottom:-t,near:.2,far:35}:{left:-t,right:t,top:t*.83,bottom:-t*.83,near:1,far:t*3.6}}class X2 extends Ef{constructor(){super();const e=new Ei;e.deleteAttribute("uv");const t=new pn({side:Wn}),n=new pn,s=new br(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new He(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Rn(e,n,6),a=new ln;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const h=new He(e,ar(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const u=new He(e,ar(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const c=new He(e,ar(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);const l=new He(e,ar(43));l.position.set(-.462,8.89,14.52),l.scale.set(4.38,5.441,.088),this.add(l);const f=new He(e,ar(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new He(e,ar(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function ar(i){return new kf({color:0,emissive:16777215,emissiveIntensity:i})}const ca=new $(Math.cos(48*Math.PI/180)*Math.sin(46*Math.PI/180),Math.sin(48*Math.PI/180),Math.cos(48*Math.PI/180)*Math.cos(46*Math.PI/180)).normalize();let Ki=null;function q2(){if(Ki)return Ki;const i=512,e=256,t=new Float32Array(i*e*4);for(let n=0;n<e;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,o=(n+.5)/e,a=Math.PI*o,h=(r-.5)*2*Math.PI,u=Math.cos(a),c=Math.sin(a)*Math.cos(h),l=Math.sin(a)*Math.sin(h),f=Math.exp(-Math.abs(u)*5),d=Math.max(0,c*ca.x+u*ca.y+l*ca.z),p=24*Math.pow(d,1800)+1.7*Math.pow(d,48),_=(n*i+s)*4,v=u>0;t.set([(v?.32+.42*f:.19)+p,(v?.57+.26*f:.17)+p*.89,(v?.98+.04*f:.14)+p*.73,1],_)}return Ki=new wr(t,i,e,oi,Si),Ki.mapping=Jr,Ki.colorSpace=_s,Ki.minFilter=Ki.magFilter=mi,Ki.needsUpdate=!0,Ki}function j2(i,e=!1){const t=new nc(i);let n;try{return e?(n=new X2,t.fromScene(n,.05)):t.fromEquirectangular(q2())}finally{n==null||n.dispose(),t.dispose()}}function td(i,e,t,n=!1){var s;if(!e.sky){const r=H2();i.add(r),e.sky=r}e.sky.visible=!n,n||(i.fog||(i.fog=new vc(13623541,.0028)),i.fog.isFogExp2&&(i.fog.density=t==="rain"?.005:t==="night"?.0032:.0016),i.fog.color.copy((s=i.background)!=null&&s.isColor?i.background:new zt(13889023)))}function Y2(i,e,t){if(!i)return;e?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(ca).multiplyScalar(Math.max(65,t*1.65)),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,W2(e,t)),n.updateProjectionMatrix(),i.shadow.bias=-3e-4,i.shadow.normalBias=.028,i.shadow.radius=2.5,i.shadow.needsUpdate=!0}const zs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Gs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Z2=new Ec(-1,1,1,-1,0,1);class J2 extends Qt{constructor(){super(),this.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vt([0,2,0,0,2,0],2))}}const $2=new J2;class wc{constructor(e){this._mesh=new He($2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Z2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class K2 extends Gs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof An?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Li.clone(e.uniforms),this.material=new An({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new wc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ih extends Gs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Q2 extends Gs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ex{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ye);this._width=n.width,this._height=n.height,t=new ti(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new K2(zs),this.copyPass.material.blending=Vn,this.clock=new Xf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ih!==void 0&&(o instanceof Ih?n=!0:o instanceof Q2&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ye);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class tx extends Gs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new zt}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const Ko={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ye},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new sn},cameraProjectionMatrixInverse:{value:new sn},cameraWorldMatrix:{value:new sn},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new $(-1,-1,-1)},sceneBoxMax:{value:new $(1,1,1)}},vertexShader:`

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
		}`},Qo={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},hl={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function nx(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=ix(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=t[o],h=2*Math.PI*a/n,u=new $(Math.cos(h),Math.sin(h),0).normalize();s[o*4]=(u.x*.5+.5)*255,s[o*4+1]=(u.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new wr(s,e,e);return r.wrapS=Jn,r.wrapT=Jn,r.needsUpdate=!0,r}function ix(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}const ea={defines:{SAMPLES:16,SAMPLE_VECTORS:nd(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ye},cameraProjectionMatrixInverse:{value:new sn},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function nd(i,e,t){const n=sx(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function sx(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new $(Math.cos(r),Math.sin(r),o))}return n}class rx{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,h=Math.floor(e+a),u=Math.floor(t+a),c=(3-Math.sqrt(3))/6,l=(h+u)*c,f=h-l,d=u-l,p=e-f,_=t-d;let v,m;p>_?(v=1,m=0):(v=0,m=1);const S=p-v+c,b=_-m+c,y=p-1+2*c,N=_-1+2*c,L=h&255,q=u&255,z=this.perm[L+this.perm[q]]%12,T=this.perm[L+v+this.perm[q+m]]%12,w=this.perm[L+1+this.perm[q+1]]%12;let j=.5-p*p-_*_;j<0?n=0:(j*=j,n=j*j*this._dot(this.grad3[z],p,_));let ie=.5-S*S-b*b;ie<0?s=0:(ie*=ie,s=ie*ie*this._dot(this.grad3[T],S,b));let re=.5-y*y-N*N;return re<0?r=0:(re*=re,r=re*re*this._dot(this.grad3[w],y,N)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a;const u=(e+t+n)*.3333333333333333,c=Math.floor(e+u),l=Math.floor(t+u),f=Math.floor(n+u),d=1/6,p=(c+l+f)*d,_=c-p,v=l-p,m=f-p,S=e-_,b=t-v,y=n-m;let N,L,q,z,T,w;S>=b?b>=y?(N=1,L=0,q=0,z=1,T=1,w=0):S>=y?(N=1,L=0,q=0,z=1,T=0,w=1):(N=0,L=0,q=1,z=1,T=0,w=1):b<y?(N=0,L=0,q=1,z=0,T=1,w=1):S<y?(N=0,L=1,q=0,z=0,T=1,w=1):(N=0,L=1,q=0,z=1,T=1,w=0);const j=S-N+d,ie=b-L+d,re=y-q+d,he=S-z+2*d,oe=b-T+2*d,xe=y-w+2*d,Be=S-1+3*d,de=b-1+3*d,Ce=y-1+3*d,Ue=c&255,Ze=l&255,Le=f&255,Ge=this.perm[Ue+this.perm[Ze+this.perm[Le]]]%12,ct=this.perm[Ue+N+this.perm[Ze+L+this.perm[Le+q]]]%12,Ie=this.perm[Ue+z+this.perm[Ze+T+this.perm[Le+w]]]%12,ae=this.perm[Ue+1+this.perm[Ze+1+this.perm[Le+1]]]%12;let le=.6-S*S-b*b-y*y;le<0?s=0:(le*=le,s=le*le*this._dot3(this.grad3[Ge],S,b,y));let ze=.6-j*j-ie*ie-re*re;ze<0?r=0:(ze*=ze,r=ze*ze*this._dot3(this.grad3[ct],j,ie,re));let _e=.6-he*he-oe*oe-xe*xe;_e<0?o=0:(_e*=_e,o=_e*_e*this._dot3(this.grad3[Ie],he,oe,xe));let Pe=.6-Be*Be-de*de-Ce*Ce;return Pe<0?a=0:(Pe*=Pe,a=Pe*Pe*this._dot3(this.grad3[ae],Be,de,Ce)),32*(s+r+o+a)}noise4d(e,t,n,s){const r=this.grad4,o=this.simplex,a=this.perm,h=(Math.sqrt(5)-1)/4,u=(5-Math.sqrt(5))/20;let c,l,f,d,p;const _=(e+t+n+s)*h,v=Math.floor(e+_),m=Math.floor(t+_),S=Math.floor(n+_),b=Math.floor(s+_),y=(v+m+S+b)*u,N=v-y,L=m-y,q=S-y,z=b-y,T=e-N,w=t-L,j=n-q,ie=s-z,re=T>w?32:0,he=T>j?16:0,oe=w>j?8:0,xe=T>ie?4:0,Be=w>ie?2:0,de=j>ie?1:0,Ce=re+he+oe+xe+Be+de,Ue=o[Ce][0]>=3?1:0,Ze=o[Ce][1]>=3?1:0,Le=o[Ce][2]>=3?1:0,Ge=o[Ce][3]>=3?1:0,ct=o[Ce][0]>=2?1:0,Ie=o[Ce][1]>=2?1:0,ae=o[Ce][2]>=2?1:0,le=o[Ce][3]>=2?1:0,ze=o[Ce][0]>=1?1:0,_e=o[Ce][1]>=1?1:0,Pe=o[Ce][2]>=1?1:0,dt=o[Ce][3]>=1?1:0,Nt=T-Ue+u,Z=w-Ze+u,Ne=j-Le+u,Ee=ie-Ge+u,we=T-ct+2*u,De=w-Ie+2*u,Fe=j-ae+2*u,Ve=ie-le+2*u,Je=T-ze+3*u,Rt=w-_e+3*u,Pt=j-Pe+3*u,k=ie-dt+3*u,A=T-1+4*u,fe=w-1+4*u,V=j-1+4*u,me=ie-1+4*u,se=v&255,ke=m&255,ye=S&255,E=b&255,F=a[se+a[ke+a[ye+a[E]]]]%32,R=a[se+Ue+a[ke+Ze+a[ye+Le+a[E+Ge]]]]%32,B=a[se+ct+a[ke+Ie+a[ye+ae+a[E+le]]]]%32,Y=a[se+ze+a[ke+_e+a[ye+Pe+a[E+dt]]]]%32,ne=a[se+1+a[ke+1+a[ye+1+a[E+1]]]]%32;let J=.6-T*T-w*w-j*j-ie*ie;J<0?c=0:(J*=J,c=J*J*this._dot4(r[F],T,w,j,ie));let g=.6-Nt*Nt-Z*Z-Ne*Ne-Ee*Ee;g<0?l=0:(g*=g,l=g*g*this._dot4(r[R],Nt,Z,Ne,Ee));let x=.6-we*we-De*De-Fe*Fe-Ve*Ve;x<0?f=0:(x*=x,f=x*x*this._dot4(r[B],we,De,Fe,Ve));let C=.6-Je*Je-Rt*Rt-Pt*Pt-k*k;C<0?d=0:(C*=C,d=C*C*this._dot4(r[Y],Je,Rt,Pt,k));let D=.6-A*A-fe*fe-V*V-me*me;return D<0?p=0:(D*=D,p=D*D*this._dot4(r[ne],A,fe,V,me)),27*(c+l+f+d+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class Pi extends Gs{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=nx(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new ti(this.width,this.height,{type:gi}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new An({defines:Object.assign({},Ko.defines),uniforms:Li.clone(Ko.uniforms),vertexShader:Ko.vertexShader,fragmentShader:Ko.fragmentShader,blending:Vn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Bf,this.normalMaterial.blending=Vn,this.pdMaterial=new An({defines:Object.assign({},ea.defines),uniforms:Li.clone(ea.uniforms),vertexShader:ea.vertexShader,fragmentShader:ea.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new An({defines:Object.assign({},Qo.defines),uniforms:Li.clone(Qo.uniforms),vertexShader:Qo.vertexShader,fragmentShader:Qo.fragmentShader,blending:Vn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new An({uniforms:Li.clone(zs.uniforms),vertexShader:zs.vertexShader,fragmentShader:zs.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:da,blendDst:cr,blendEquation:Mi,blendSrcAlpha:fa,blendDstAlpha:cr,blendEquationAlpha:Mi}),this.blendMaterial=new An({uniforms:Li.clone(hl.uniforms),vertexShader:hl.vertexShader,fragmentShader:hl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:zl,blendSrc:da,blendDst:cr,blendEquation:Mi,blendSrcAlpha:fa,blendDstAlpha:cr,blendEquationAlpha:Mi}),this._fsQuad=new wc(null),this._originalClearColor=new zt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Mc,this.depthTexture.format=Bs,this.depthTexture.type=Os,this.normalRenderTarget=new ti(this.width,this.height,{minFilter:$n,magFilter:$n,type:gi,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=nd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Pi.OUTPUT.Off:break;case Pi.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Vn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Pi.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Vn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Pi.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Vn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Pi.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Pi.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Vn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Pi.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Vn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new rx,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){const h=o,u=a;s[(o*e+a)*4]=(t.noise(h,u)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(h+e,u)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(h,u+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(h+e,u+e)*.5+.5)*255}const r=new wr(s,e,e,oi,yi);return r.wrapS=Jn,r.wrapT=Jn,r.needsUpdate=!0,r}}Pi.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const ox={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new zt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Er extends Gs{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ye(e.x,e.y):new Ye(256,256),this.clearColor=new zt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ti(r,o,{type:gi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const l=new ti(r,o,{type:gi});l.texture.name="UnrealBloomPass.h"+c,l.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(l);const f=new ti(r,o,{type:gi});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=ox;this.highPassUniforms=Li.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new An({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const h=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(h[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ye(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Li.clone(zs.uniforms),this.blendMaterial=new An({uniforms:this.copyUniforms,vertexShader:zs.vertexShader,fragmentShader:zs.fragmentShader,blending:la,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new zt,this._oldClearAlpha=1,this._basic=new Gn,this._fsQuad=new wc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ye(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this._fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[h].uniforms.direction.value=Er.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=Er.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[h];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new An({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ye(.5,.5)},direction:{value:new Ye(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new An({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Er.BlurDirectionX=new Ye(1,0);Er.BlurDirectionY=new Ye(0,1);const ta={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class ax extends Gs{constructor(){super(),this.uniforms=Li.clone(ta.uniforms),this.material=new Of({name:ta.name,uniforms:this.uniforms,vertexShader:ta.vertexShader,fragmentShader:ta.fragmentShader}),this._fsQuad=new wc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},on.getTransfer(this._outputColorSpace)===dn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ul?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Nl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===cc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Bl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===kl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ol&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class cx{constructor(e,t,n){const s=e.getSize(new Ye),r=new ti(Math.max(1,s.x),Math.max(1,s.y),{type:gi,depthBuffer:!0,samples:Math.min(4,e.capabilities.maxSamples||0)});this.composer=new ex(e,r),this.renderPass=new tx(t,n),this.ao=new Pi(t,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=Pi.OUTPUT.Default,this.ao.blendIntensity=.4,this.ao.updateGtaoMaterial({radius:.46,distanceExponent:1.35,thickness:.23,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new Er(s,.1,.28,1.15),this.output=new ax;for(const o of[this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(o);this.size=new Ye,this.ratio=0}render(e,t,n,{ao:s=!0,bloom:r=!0,msaa:o=2,aoScale:a=.5}={}){const h=e.getSize(new Ye),u=e.getPixelRatio(),c=Math.min(o,e.capabilities.maxSamples||0);this.composer.renderTarget1.samples!==c&&(this.composer.renderTarget1.samples=c,this.composer.renderTarget2.samples=c,this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.ratio=0),(!h.equals(this.size)||this.ratio!==u||this.aoScale!==a)&&(this.aoScale=a,this.size.copy(h),this.ratio=u,this.composer.setPixelRatio(u),this.composer.setSize(h.x,h.y),this.ao.setSize(Math.max(1,Math.floor(h.x*u*a)),Math.max(1,Math.floor(h.y*u*a)))),this.renderPass.scene=t,this.renderPass.camera=n,this.ao.scene=t,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const l=[],f=this.ao.render;this.ao.render=function(...d){t.traverseVisible(p=>{var _,v;p.isMesh&&(p.name==="Cielo atmosférico · solo visual"||(Array.isArray(p.material)?p.material.some(m=>m.transparent||m.alphaTest>0):(_=p.material)!=null&&_.transparent||((v=p.material)==null?void 0:v.alphaTest)>0)||p.userData.visualOnly)&&(l.push(p),p.visible=!1)});try{return f.apply(this,d)}finally{for(const p of l)p.visible=!0;l.length=0}};try{this.composer.render()}finally{this.ao.render=f}}dispose(){var e;for(const t of[this.renderPass,this.ao,this.bloom,this.output])(e=t.dispose)==null||e.call(t);this.composer.dispose()}}const fl=new Map;function na(i,e){let t=Math.imul(i+61,374761393)+Math.imul(e+97,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function fi(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=i-n,o=e-s;r=r*r*(3-2*r),o=o*o*(3-2*o);const a=f=>(f%t+t)%t,h=na(a(n),a(s)),u=na(a(n+1),a(s)),c=na(a(n),a(s+1)),l=na(a(n+1),a(s+1));return(h+(u-h)*r)*(1-o)+(c+(l-c)*r)*o}function lx(i,e,t){if(i==="tile"){const n=Math.min(e%.25,.25-e%.25,t%.25,.25-t%.25);return Math.min(1,n/.009)*.8+fi(e*16,t*16,16)*.025}return i==="asphalt"?.5+.16*(fi(e*128,t*128,128)-.5)+.12*(fi(e*64,t*64,64)-.5):i==="bark"?.5+.15*Math.sin(e*2*Math.PI*18+fi(e*8,t*8,8)*2)+.12*fi(e*64,t*8,8):i==="wood"?.5+.12*Math.sin(t*2*Math.PI*18+fi(e*8,t*8,8)*1.7)+.04*fi(e*32,t*32,32):i==="metal"?.5+.045*fi(e*64,t*64,64)+.026*Math.sin(t*2*Math.PI*64):i==="plastic"?.5+.025*fi(e*32,t*32,32):i==="fabric"?.5+.08*Math.sin(e*2*Math.PI*48)*Math.sin(t*2*Math.PI*48)+.05*fi(e*16,t*16,16):.5+.2*(fi(e*8,t*8,8)-.5)+.13*(fi(e*32,t*32,32)-.5)+.06*(fi(e*128,t*128,128)-.5)}function dl(i,e,t){const n=new wr(i,e,e);return n.wrapS=n.wrapT=Jn,n.repeat.set(t,t),n.magFilter=mi,n.minFilter=ts,n.generateMipmaps=!0,n.needsUpdate=!0,n}function id(i){if(fl.has(i))return fl.get(i);const e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(e*e*4),r=new Uint8Array(e*e*4);for(let u=0;u<e;u++)for(let c=0;c<e;c++)t[u*e+c]=lx(i,c/e,u/e);const o=(u,c)=>t[(c+e)%e*e+(u+e)%e];for(let u=0;u<e;u++)for(let c=0;c<e;c++){const l=(u*e+c)*4,f=(o(c+1,u)-o(c-1,u))*2,d=(o(c,u+1)-o(c,u-1))*2,p=Math.hypot(f,d,1);n.set([Math.round(127.5*(1-f/p)),Math.round(127.5*(1-d/p)),Math.round(127.5*(1+1/p)),255],l);const _=Math.round(vr.clamp((i==="tile"?.62:i==="wood"?.66:i==="metal"?.4:i==="plastic"?.52:i==="fabric"?.9:i==="asphalt"?.78:.85)+(o(c,u)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([_,_,_,255],l);const v=Math.round(255*(.76+.24*vr.clamp(o(c,u),0,1)));r.set([v,v,v,255],l)}const a=i==="tile"?5:i==="fabric"?1:3,h={normal:dl(n,e,a),rough:dl(s,e,a),ao:dl(r,e,a)};return fl.set(i,h),h}function ux(i){var t,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(t=i.userData)!=null&&t.senatiAuthored)return null;if(["fabric","wood","metal","plastic","concrete","tile","asphalt","bark"].includes((n=i.userData)==null?void 0:n.senatiSurface))return i.userData.senatiSurface;if(i.metalness>=.45&&!i.map)return"metal";if(!i.map&&/madera|wood/i.test(i.name))return"wood";if(!i.map&&/pl[aá]stico|plastic/i.test(i.name))return"plastic";const e=i.map;return e?((s=e.image)==null?void 0:s.width)===128&&e.image.height===128&&e.repeat.x===3&&e.repeat.y===3&&i.roughness>=.85?"concrete":((r=e.image)==null?void 0:r.width)===256&&e.image.height===256&&e.repeat.x===5&&e.repeat.y===5?"tile":null:null}function hx(i,e,t,n){const s=t?id(e):null,r=s&&!n.normalMap?s.normal:n.normalMap,o=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===o||(i.normalMap=r,i.roughnessMap=o,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(e==="concrete"?.28:e==="tile"?.18:e==="metal"?.08:e==="plastic"?.07:e==="wood"?.16:.2),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const mr=new Map,pl=new Map;function fx(i,e=3,t=3){const n=i+":"+e+":"+t;if(pl.has(n))return pl.get(n);const s=id(i),r=a=>{const h=a.clone();return h.repeat.set(e,t),h.needsUpdate=!0,h},o={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return pl.set(n,o),o}function dx(i,e,t=3,n=3){const s=fx(e,t,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.75,i.normalScale.setScalar(e==="asphalt"?.45:e==="concrete"?.23:e==="bark"?.3:.18),i.roughness=1,i.metalness=0,i.userData.senatiSurface=e,i.userData.senatiAuthored=!0,i}function px(i="#0047BA"){return new Zn({color:i,metalness:.35,roughness:.32,clearcoat:.4,clearcoatRoughness:.22})}function mx(){if(mr.has("office"))return mr.get("office");const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#111820",e.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)e.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",e.fillRect(s*32+4,n*42+4,24,13),e.fillStyle="#202831",e.fillRect(s*32+6,n*42+21,20,17);const t=new kn(i);return t.colorSpace=hn,t.wrapS=t.wrapT=Jn,mr.set("office",t),t}function gx({color:i="#1e2d38",opacity:e=1,office:t=!0}={}){return new Zn({color:i,roughness:.2,metalness:.05,ior:1.46,reflectivity:.55,clearcoat:.48,clearcoatRoughness:.16,envMapIntensity:1.05,transparent:e<1,opacity:e,depthWrite:e===1,side:e<1?an:Wi,emissive:t?13030627:0,emissiveMap:t?mx():null,emissiveIntensity:t?.12:0})}function xx(i){const e="paint:"+i;return mr.has(e)||mr.set(e,new Zn({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),mr.get(e)}const Lh=new WeakMap,ml=new WeakMap;function vx(i){var n;if(ml.has(i))return ml.get(i);let e=i,t=!1;for(;e;){if((n=e.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){t=!0;break}e=e.parent}return ml.set(i,t),t}function _x(i,e){var u,c,l,f,d;if(!(e!=null&&e.isMeshStandardMaterial)&&!(e!=null&&e.isMeshBasicMaterial)||(u=e.userData)!=null&&u.senatiV20RenderMaterial||(c=e.userData)!=null&&c.senatiAuthored||e.transparent&&e.opacity<=.21)return null;const t=i.name||"",n=(l=e.color)==null?void 0:l.getHexString(),s=e.map;let r=i,o=!1,a=!1,h=!1;for(;r;){const p=r.name||"";o||(o=p.startsWith("Fachada larga")),a||(a=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(p)),h||(h=/^(Árbol de tronco|Palmera de tronco)/.test(p)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(t)?"letters":/^Luz de vestíbulo$/.test(t)?"lamp":/^Texto posterior completo$/.test(t)?"sign":/Mampara posterior| · ventana \d+$/.test(t)||o&&["2d434d","455860","5b727b","27333a"].includes(n)||e.isMeshPhysicalMaterial&&e.transparent&&e.opacity>.21&&!s?"glass":e.isMeshStandardMaterial&&((f=s==null?void 0:s.image)==null?void 0:f.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&e.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(t)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(t)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(t)?"tile":"concrete":((d=s==null?void 0:s.image)==null?void 0:d.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&e.roughness>=.8?"tile":h&&n==="75634d"?"bark":h&&["34633d","487a44","78a349","648c40"].includes(n)?"foliage":!s&&["253d42","2d434d","455860","5b727b","27333a"].includes(n)?"glass":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(t)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":a&&!s&&e.metalness===.25&&e.roughness===.4?"paint":null}function Mx(i,e){var s;let t=Lh.get(i);if(t||(t=new Map,Lh.set(i,t)),t.has(e))return t.get(e);let n;if(["concrete","tile","asphalt","bark"].includes(e)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(dx(n,e,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),e==="concrete"&&(n.normalScale.setScalar(.16),n.aoMapIntensity=.38),e==="tile"&&(n.normalScale.setScalar(.18),n.aoMapIntensity=.42),i.map&&i.map.rotation)for(const o of["normalMap","roughnessMap","aoMap"]){const a=n[o].clone();a.rotation=i.map.rotation,a.center.copy(i.map.center),a.offset.copy(i.map.offset),a.needsUpdate=!0,n[o]=a}}else e==="glass"?(n=gx({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity,n.roughness=.23,n.envMapIntensity=1.12,n.clearcoat=.4,n.clearcoatRoughness=.18):e==="panel"?n=px(i.color.clone()):e==="paint"?n=xx(i.color.getHexString().replace(/^/,"#")).clone():e==="foliage"?(n=i.clone(),n.roughness=.82,n.metalness=0,n.emissive.copy(i.color),n.emissiveIntensity=.075):e==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(e==="letters"||e==="lamp"||e==="sign")&&(n=new pn({color:i.color.clone(),map:i.map||null,roughness:e==="letters"?.25:.55,metalness:0,emissive:e==="lamp"?16768936:14412542,emissiveIntensity:e==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},t.set(e,n),n):i}function Sx(i){if(!i.isMesh||Array.isArray(i.material)||!vx(i))return;const e=i.material,t=_x(i,e);t&&(i.material=Mx(e,t))}const sd="senati3d.calidad-grafica",rd="senati3d.resolucion-adaptativa",gl=new WeakMap,Ac="senati3d.visual-fase1";function Dl(){try{return xu(JSON.parse(vu(Ac,"{}")))}catch{return{}}}function zh(i){return{...ai(i).features}}function Uh(i,e,t){const n=ai(i);return n.overrides=xu({...n.overrides,[e]:t}),n.features=po(n.key,n.overrides),mo(Ac,JSON.stringify(n.overrides)),n.context&&_u(n.context,n.key,{persist:!1}),{...n.features}}function yx(i){const e=ai(i);return e.overrides={},mo(Ac,"{}"),e.context&&_u(e.context,e.key,{persist:!1}),{...e.features}}function Fx(i,e=null){ai(i).photo=e?O2(e):null}function Ox(i,e){ai(i).interior=e}function bx({mobile:i=!1}={}){return i?"equilibrado":"alto"}function vu(i,e){try{return localStorage.getItem(i)??e}catch{return e}}function mo(i,e){try{localStorage.setItem(i,e)}catch{}}function od(){var i;return gu(vu(sd,bx({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function ad(){return vu(rd,"true")==="true"}function cd(){return Dl().ao??po(od()).ao}function Ex(i,e){const t=ai(i);t.overrides={...t.overrides,ao:!!e,...e?{post:!0}:{}},t.features=po(t.key,t.overrides),t.postFailed=!1,mo(Ac,JSON.stringify(t.overrides))}function ai(i){return gl.has(i)||gl.set(i,{key:"alto",adaptive:1,auto:ad(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,overrides:Dl(),features:po("alto",Dl()),contact:cd(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),gl.get(i)}function rc(i,e){const t=i.getSize(new Ye),n=U2(ss[e.key],window.devicePixelRatio||1,t.x,t.y,e.auto?e.adaptive:1)*e.features.resolution,s=Math.max(.55,n);Math.abs(s-i.getPixelRatio())>.015&&i.setPixelRatio(s),e.lastDpr=s}function Tx(i,e,t){const n=e.preview?"preview":"campus";if(e.environments??(e.environments={}),!e.environments[n])try{e.environments[n]=j2(i,e.preview)}catch(s){console.warn("IBL no disponible",s)}e.environment=e.environments[n]??null}function wx(i,e,t){const n=ss[e.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,o=new Set;t.traverseVisible(a=>{var h;if(!(!a.isMesh||!a.material)){Sx(a);for(const u of Array.isArray(a.material)?a.material:[a.material]){if(!u||r.has(u))continue;r.add(u);const c=ux(u);let l=e.materialState.get(u);if((h=u.userData)!=null&&h.senatiAuthored){l||(l={authored:!0,normalMap:u.normalMap,roughnessMap:u.roughnessMap,aoMap:u.aoMap,roughness:u.roughness},e.materialState.set(u,l));const f=n.bump?l.normalMap:null,d=n.bump?l.roughnessMap:null,p=n.bump?l.aoMap:null;(u.normalMap!==f||u.roughnessMap!==d||u.aoMap!==p)&&(u.normalMap=f,u.roughnessMap=d,u.aoMap=p,u.roughness=n.bump?l.roughness:.85,u.needsUpdate=!0)}c&&!l&&(l={kind:c,normalMap:u.normalMap,roughnessMap:u.roughnessMap,normalScale:u.normalScale.clone(),roughness:u.roughness},e.materialState.set(u,l)),l&&!l.authored&&hx(u,l.kind,n.bump,l);for(const f of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const d=u[f];if(!d||d.isRenderTargetTexture||o.has(d))continue;o.add(d);const p=Math.min(s,n.anisotropy);d.anisotropy!==p&&(d.anisotropy=p,d.needsUpdate=!0)}}}})}function Bx(i,e="day"){const{renderer:t,scene:n}=i,s=ai(t),r=Object.hasOwn(ic,e)?e:"day";s.climate=r,s.autoClimate=e==="auto",s.climateContext=i,s.cycleStart=performance.now(),s.lastClimate=-1/0,td(n,s,r,s.preview),s.environmentBase=ss[s.key].environment;const o=Pl(r);s.currentClimate&&!s.preview&&!s.autoClimate?s.climateTransition={from:s.currentClimate,to:o,start:performance.now()}:(s.climateTransition=null,sc(i,s,o)),t.shadowMap.needsUpdate=!0}function _u(i,e,{persist:t=!0}={}){var c,l,f;const{renderer:n,sun:s,scene:r,shadowRadius:o=54}=i,a=gu(e),h=ss[a],u=ai(n);if(u.context=i,u.key=a,u.adaptive=1,u.lastScan=-1/0,u.preview=o<10,u.features=po(a,u.overrides),u.postFailed=!1,n.outputColorSpace=hn,n.toneMapping=cc,n.toneMappingExposure=h.exposure,n.shadowMap.enabled=u.features.shadows,n.shadowMap.type=Ll,n.shadowMap.autoUpdate=!1,s){s.castShadow=u.features.shadows;const d=n.capabilities.maxTextureSize||4096,p=Math.max(512,Math.min(h.shadow,d));(s.shadow.mapSize.x!==p||s.shadow.mapSize.y!==p)&&((c=s.shadow.map)==null||c.dispose(),s.shadow.map=null,s.shadow.mapSize.set(p,p)),Y2(s,u.preview,o),s.shadow.needsUpdate=!0}u.features.reflections&&Tx(n,u),r.environment=u.features.reflections?((l=u.environment)==null?void 0:l.texture)??null:null,td(r,u,u.climate,u.preview),u.environmentBase=h.environment,r.environmentIntensity=h.environment*(((f=u.currentClimate)==null?void 0:f.environment)??ic[u.climate].environment),rc(n,u),n.shadowMap.needsUpdate=!0,t&&mo(sd,a);for(const d of u.controlSync||[])d();return a}function Ax(i,e){const t=ai(i);t.auto=!!e,t.adaptive=1,mo(rd,String(t.auto)),rc(i,t)}function kx(i,e,t){const n=ai(i);n.weatherOutside=t,n.weatherScene=e}function Vx(i,e,t){var p,_,v,m,S,b,y;const n=ai(i),s=performance.now(),r=ss[n.key],o=Math.min(.05,Math.max(0,(s-(n.lastWeatherFrame??s))/1e3));if(n.lastWeatherFrame=s,(p=n.sky)!=null&&p.visible&&n.sky.material.uniforms.time&&(n.sky.material.uniforms.time.value=s/1e3),n.climateContext){const N=!n.preview&&((_=n.interior)==null?void 0:_.call(n))===!0?1:0;if(n.interiorBlend=(n.interiorBlend||0)+(N-(n.interiorBlend||0))*Math.min(1,o*3),s-n.lastClimate>=80){if(n.autoClimate&&!n.preview)k2(n.climateContext,n,(s-n.cycleStart)/1e3);else if(n.climateTransition){const L=Math.min(1,(s-n.climateTransition.start)/1400);sc(n.climateContext,n,ed(n.climateTransition.from,n.climateTransition.to,L*L*(3-2*L))),L===1&&(n.climateTransition=null)}else n.interior&&n.currentClimate&&Math.abs((n.lastInteriorBlend??-1)-n.interiorBlend)>.005&&(sc(n.climateContext,n,n.currentClimate),n.lastInteriorBlend=n.interiorBlend);n.lastClimate=s}}const a=n.climate==="rain"&&!n.autoClimate&&!n.preview&&n.weatherScene===e&&((v=n.weatherOutside)==null?void 0:v.call(n))&&n.features.particles>0&&!((m=n.photo)!=null&&m.hideParticles);a&&!n.rain&&(n.rain=V2(),e.add(n.rain.mesh)),n.rain&&(n.rain.mesh.visible=!!a,a&&n.rain.update(o,t.position,n.features.particles));const h=!a&&!n.preview&&n.weatherScene===e&&((S=n.weatherOutside)==null?void 0:S.call(n))&&n.features.particles>0&&!((b=n.photo)!=null&&b.hideParticles);if(h&&!n.motes&&(n.motes=G2(),e.add(n.motes.mesh)),n.motes&&(n.motes.mesh.visible=!!h,h&&n.motes.update(s,t.position,Math.ceil(n.features.particles/5))),n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=N2(n.adaptive,n.fps),rc(i,n)),n.stats)){const N=i.getDrawingBufferSize(new Ye);n.stats.textContent=n.fps+" FPS · "+N.x+" × "+N.y+" px · escala "+Math.round(n.adaptive*100)+"%"}s-n.lastScan>=3500&&(wx(i,n,e),rc(i,n),n.lastScan=s);const u=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%u===0&&(i.shadowMap.needsUpdate=!0);const c=n.features.post&&(n.features.ao||n.features.bloom)&&!n.postFailed&&!n.preview&&n.adaptive>=.79&&t.isPerspectiveCamera,l=i.toneMappingExposure,f=t.fov;n.photo&&(i.toneMappingExposure=n.photo.exposure,t.isPerspectiveCamera&&(t.fov=n.photo.fov,t.updateProjectionMatrix()));let d=!1;try{if(c)try{n.post||(n.post=new cx(i,e,t)),n.post.render(i,e,t,{ao:n.features.ao,bloom:n.features.bloom,msaa:r.msaa,aoScale:n.key==="ultra"?.7:.5}),d=n.features.ao}catch(N){n.postFailed=!0,(y=n.post)==null||y.dispose(),n.post=null,console.warn("Oclusión desactivada:",N),i.setRenderTarget(null),i.render(e,t)}else i.render(e,t)}finally{n.photo&&(i.toneMappingExposure=l,t.isPerspectiveCamera&&(t.fov=f,t.updateProjectionMatrix()))}return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:d,quality:n.key,features:{...n.features},calls:i.info.render.calls,triangles:i.info.render.triangles}}function Gx({container:i,renderer:e,sun:t,scene:n,shadowRadius:s=54,onChange:r}){const o={renderer:e,sun:t,scene:n,shadowRadius:s};let a=od();const h=document.createElement("label");h.className="graphics-quality-control",h.htmlFor="senati-graphics-quality";const u=document.createElement("span");u.className="graphics-quality-title",u.textContent="Calidad visual · FASE 1";const c=document.createElement("select");c.id="senati-graphics-quality",c.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[S,b]of Object.entries(ss)){const y=document.createElement("option");y.value=S,y.textContent=b.label,c.append(y)}const l=document.createElement("small");l.className="graphics-quality-caption",l.textContent="Iluminación estilizada, PBR, reflejos y calidad configurable en vivo.";const f=document.createElement("label");f.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const d=document.createElement("input");d.type="checkbox",d.checked=ad(),f.append(d,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const p=document.createElement("label");p.style.cssText=f.style.cssText;const _=document.createElement("input");_.type="checkbox",_.checked=cd(),_.id="senati-contact-visual",p.append(_,document.createTextNode("Oclusión ambiental · GTAO"));const v=document.createElement("small");v.className="graphics-quality-caption",v.textContent="Midiendo FPS · objetivo 60",ai(e).stats=v,h.append(u,c,l,v),i&&(i.append(h,f,p),Cx(i,e,{excludeAO:!0})),_.addEventListener("change",()=>Ex(e,_.checked));const m=S=>(a=_u(o,S),c.value=a,_.checked=ai(e).features.ao,r&&r(a),a);return c.addEventListener("change",()=>m(c.value)),d.addEventListener("change",()=>Ax(e,d.checked)),m(a),{select:c,apply:m,get value(){return a}}}let ia=null;function Rx(){if(typeof document>"u")return null;if(ia)return ia;const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");if(!e)return null;e.fillStyle="#e8edf3",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)e.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",e.fillRect(s+2,n+2,60,60),e.fillStyle="rgba(255,255,255,0.17)",e.fillRect(s+3,n+3,58,2);e.strokeStyle="rgba(74,97,123,.19)",e.lineWidth=2;for(let n=0;n<=256;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();const t=new kn(i);return t.colorSpace=hn,t.wrapS=t.wrapT=Jn,t.repeat.set(5,5),t.anisotropy=8,ia=t,ia}function Cx(i,e,{excludeAO:t=!1}={}){var h;const n=document.createElement("details");n.className="graphics-quality-control";const s=document.createElement("summary");s.textContent="Ajustes gráficos avanzados",n.append(s);const r=[];for(const[u,c]of[["shadows","Sombras dinámicas"],["reflections","Reflejos ambientales"],["particles","Partículas y lluvia"],["post","Posprocesamiento"],["ao","Oclusión ambiental"],["bloom","Brillo suave"]]){if(u==="ao"&&t)continue;const l=document.createElement("label"),f=document.createElement("input");l.style.cssText="display:flex;gap:7px;align-items:center;font-size:11px",f.type="checkbox",f.onchange=()=>Uh(e,u,f.checked),l.append(f,document.createTextNode(c)),n.append(l),r.push(()=>{f.checked=!!zh(e)[u]})}for(const[u,c,l,f,d]of[["resolution","Escala manual",.65,1,.05],["cycle","Duración ciclo (s)",60,1800,60]]){const p=document.createElement("label"),_=document.createElement("input"),v=document.createElement("small");p.textContent=c,_.type="range",_.min=l,_.max=f,_.step=d,_.oninput=()=>{v.textContent=_.value},_.onchange=()=>Uh(e,u,Number(_.value)),p.append(_,v),n.append(p),r.push(()=>{_.value=zh(e)[u],v.textContent=_.value})}const o=document.createElement("button");o.type="button",o.textContent="Restaurar valores del perfil",o.onclick=()=>{yx(e),a()},n.append(o);const a=()=>r.forEach(u=>u());return((h=ai(e)).controlSync??(h.controlSync=[])).push(a),n.addEventListener("toggle",a),n.addEventListener("focusin",a),i.append(n),a(),n}const tn=(i,e=.77,t=0)=>new pn({color:i,roughness:e,metalness:t});function Ct(i,e,t,n,s,r,o,a,h=!0){const u=new He(new Ei(Math.max(.005,e),Math.max(.005,t),Math.max(.005,n)),a);return u.position.set(s,r,o),u.castShadow=h,u.receiveShadow=!0,i.add(u),u}function ki(i,e,t,n,s){const r=new $(...e),o=new $(...t),a=o.clone().sub(r),h=new He(new mn(n*.87,n,a.length(),10),s);return h.position.copy(r).add(o).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new $(0,1,0),a.normalize()),h.castShadow=!0,i.add(h),h}function Rs(i,e,t,n,s,r){const o=new _i;s.forEach(([u,c],l)=>l?o.lineTo(-u,c):o.moveTo(-u,c)),o.closePath();const a=new Vi(o,{depth:n-t,bevelEnabled:!1});a.rotateY(Math.PI/2),a.translate(t,0,0);const h=new He(a,r);return h.name=e,h.castShadow=h.receiveShadow=!0,i.add(h),h}function oc(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,o],a)=>a?i.lineTo(r,o):i.moveTo(r,o)),i.closePath(),i.fill(),i.restore()}function Nh(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#f0efec",e.fillRect(0,0,128,128);let t=812;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let r=0;r<2100;r++)e.fillStyle=r%3===0?"#ffffff60":"#60564c23",e.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new kn(i);return s.colorSpace=hn,s.wrapS=s.wrapT=Jn,s.repeat.set(3,3),s}function sa(i,{width:e,height:t,x:n,y:s,z:r,rotation:o=0,color:a,lines:h=[]}){const u=document.createElement("canvas");u.width=1600,u.height=Math.min(1600,Math.max(140,Math.round(1600*t/e)));const c=u.getContext("2d"),l=u.width,f=u.height;if(a&&(c.fillStyle=a,c.fillRect(0,0,l,f)),c.textBaseline="middle",h.length){const v=f*.135;oc(c,l*.14,f*.16,v),c.fillStyle="white",c.font=`800 ${v}px Arial`,c.textAlign="left",c.fillText("SENATI",l*.23,f*.16,l*.68),c.font=`600 ${f*.087}px Arial`,h.forEach((m,S)=>c.fillText(m,l*.095,f*(.35+.109*S),l*.83))}else oc(c,l*.25,f*.5,f*.7),c.fillStyle="white",c.font=`900 ${f*.92}px Arial`,c.textAlign="center",c.fillText("SENATI",l*.56,f*.51,l*.61);const d=new kn(u);d.colorSpace=hn;const p=new Gn({map:d,transparent:!a,depthWrite:!!a}),_=new He(new Cn(e,t),p);return _.position.set(n,s,r),_.rotation.y=o,i.add(_),_}function Px({shell:i,envelope:e,structure:t,roof:n,width:s,depth:r,levelHeight:o,levels:a,front:h,back:u,walkBounds:c,facadeColor:l,signColor:f}){const d=be=>be*s/56,p=be=>be*r/38,_=o*a,v=s*(27.8/34),m=d(1.15),S=m-v/2,b=m+v/2,y=tn(l,.91),N=tn(new zt(l).lerp(new zt("#d5d0c7"),.3),.87);y.map=N.map=Nh();const L=tn("#242c2e",.94),q=tn("#a8aba9",.56,.25),z=tn("#d4d9da",.4,.38),T=tn("#e5e7e7",.74),w=tn(f,.65),j=tn(new zt(f).multiplyScalar(.64),.7),ie=["#2d434d","#455860","#5b727b","#27333a"].map(be=>tn(be,.29,.13)),re=new Zn({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:an}),he=new pn({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),oe=[],xe=p(6.2),Be=xe/a,de=.6,Ce=(be,$e)=>(be>0?h:u)+be*(p(.14)+xe*(1-$e/_)),Ue=(be,$e)=>Ce(be,$e*o)-be*Be*.4,Ze=(be,$e)=>Ue(be,$e)+be*.45,Le=be=>b-be*de;Ct(e,v,.48,r-2.4,m,-.18,0,N);for(const be of[1,-1]){const $e=new Ft;$e.name=be>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add($e);const gt=15;for(let Ae=0;Ae<a;Ae++){const M=Ae*o,P=Ue(be,Ae),X=Le(Ae),H=X-S,O=(S+X)/2,K=H/gt,ce=M+o*.52,te=o*.42;Ct($e,H,o,.5,O,M+o/2,P-be*.25,L),Ct($e,H,o*.3,.34,O,M+o*.15,P+be*.13,N),Ct($e,H,o*.26,.62,O,M+o*.87,P+be*.14,y);for(let ue=0;ue<gt;ue++){const Qe=S+K*(ue+.5),je=ie[(Ae*3+ue*7+(be>0?0:2))%ie.length];Ct($e,K-.085,te,.05,Qe,ce,P+be*.03,je,!1),Ct($e,.045,te,.11,Qe+K/2-.025,ce,P+be*.07,q,!1),Ct($e,K-.04,.055,.11,Qe,ce+te*.26,P+be*.07,q,!1),(ue+Ae)%3===0&&Ct($e,.038,te*.74,.085,Qe,ce-te*.11,P+be*.065,q,!1);for(const ut of[.33,.66])Ct($e,.03,te,.05,Qe-K/2+K*ut,ce,P+be*.06,L,!1)}for(const ue of[ce-te/2,ce+te/2])Ct($e,H,.075,.2,O,ue,P+be*.06,q,!1);for(let ue=0;ue<=5;ue++){const Qe=S+H*ue/5,je=P+be*.27,ut=P+be*.3;Rs(t,"Contrafuerte escalonado",Qe-d(.38),Qe+d(.38),[[je-.48,M],[je+.48,M],[ut+.25,M+o*.74],[ut-.25,M+o*.74]],y)}for(const[ue,Qe]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(Qe!==Ae)continue;const je=S+K*(ue+.5),ut=M+o*.3+.25;Ct($e,.88,.49,.36,je,ut,P+be*.11,T);const rt=new He(new mn(.17,.17,.024,14),L);rt.rotation.x=Math.PI/2,rt.position.set(je-.13,ut,P+be*.3),$e.add(rt);for(let vt=0;vt<4;vt++)Ct($e,.19,.018,.026,je+.22,ut-.12+.08*vt,P+be*.3,q,!1)}}const pt=Ue(be,a-1)+be*.1,ht=Le(a-1),et=(ht-S)*.97,At=(S+ht)/2,lt=Math.min(5.6,o*1.45),We=_+lt/2+.17;Ct(i,et,lt,.28,At,We,pt,w),sa(i,{width:et-.16,height:lt-.14,x:At,y:We,z:pt+be*.151,rotation:be>0?0:Math.PI,color:f});for(let Ae=0;Ae<10;Ae++){const M=At+(Ae/9-.5)*et*.94;Ct(i,.09,.27,.13,M,_+.14,pt,L),ki(i,[M,_+.08,pt-be*1.2],[M,We+.18,pt-be*.15],.028,L)}const Te=tn("#7d848a",.62,.3);for(const Ae of[At-et/2+.08,At+et/2-.08]){const M=pt-be*p(3.6),P=pt-be*.16;Rs(i,"Armazón lateral del letrero",Ae-.05,Ae+.05,[[M,_+.2],[P,_+.2],[P,We+lt/2]],Te);for(const X of[.33,.66])ki(i,[Ae,_+.2,M+(P-M)*X],[Ae,_+.2+(lt+.1)*X,M+(P-M)*X],.055,L)}const pe=Ze(be,0)+be*.3;oe.push({x0:S,x1:b,z0:Math.min(be>0?h:u,pe),z1:Math.max(be>0?h:u,pe)})}const Ge=c.left,ct=Math.min(Ge-d(4),S-d(.12)),Ie=p(-3.25),ae=p(10.6),le=ae-Ie,ze=(Ie+ae)/2,_e=p(-.75),Pe=Math.min(1.32,le*.113),dt=Math.min(3.2,o*.67),Nt=o*1.29,Z=Nt-.29,Ne=Pe*2+Math.min(.85,le*.067),Ee=_e-Ne/2,we=_e+Ne/2,De=Ce(-1,0),Fe=Ce(1,0),Ve=tn(new zt(l).multiplyScalar(.79),.94);Ve.map=y.map,Ve.color.set(l).multiplyScalar(.92);const Je=tn(new zt(f).multiplyScalar(.58),.72),Rt=[[De,0],[Ie,0],[Ie,_+.21],[Math.min(Ie-p(2),Ce(-1,_)-p(.16)),_+.21]],Pt=[[ae,0],[Fe,0],[Math.max(ae+p(1.8),Ce(1,_-o*.82)+p(.16)),_-o*.82],[ae,_-o*.82]];Rs(e,"Muro lateral de concreto junto a la entrada",ct,Ge+.1,Rt,Ve),Rs(e,"Volumen inclinado a la derecha de la entrada",ct,Ge+.1,Pt,Ve),oe.push({x0:ct,x1:Ge,z0:De,z1:Ie},{x0:ct,x1:Ge,z0:ae,z1:Fe});const k=new Ft;k.name="Entrada principal · plaza lateral",k.position.set(Ge,0,_e),k.rotation.y=-Math.PI/2,i.add(k);const A=new Ft;A.name="Puerta principal de vidrio de dos hojas",k.add(A);const fe=[];for(const be of[-1,1]){const $e=new Ft;$e.name=be<0?"Hoja izquierda":"Hoja derecha",$e.position.x=be*Pe,A.add($e),fe.push($e);const gt=-be*(Pe-.027)/2,pt=Pe-.035;Ct($e,pt-.075,dt-.11,.043,gt,dt/2,0,re,!1);for(const et of[-1,1])Ct($e,.047,dt,.071,gt+et*pt/2,dt/2,0,z,!1);for(const et of[.035,dt-.025])Ct($e,pt,.054,.071,gt,et,0,z,!1);Ct($e,pt-.087,.29,.015,gt,1.08,.027,he,!1);const ht=-be*(Pe-.16);ki($e,[ht,.93,.075],[ht,1.3,.075],.018,z);for(const et of[.96,1.27])Ct($e,.028,.025,.063,ht,et,.05,z,!1)}function V(){fe[0].rotation.y=-Math.PI*.49,fe[1].rotation.y=Math.PI*.49}V();const me=Ne/2-Pe;for(const be of[-1,1])Ct(A,me-.035,dt,.049,be*(Pe+me/2),dt/2,0,re,!1),Ct(A,.063,Z,.094,be*Ne/2,Z/2,0,z,!1),Ct(A,.061,dt,.097,be*(Pe+.04),dt/2,0,z,!1);const se=Z-dt;Ct(A,Ne,se,.06,0,dt+se/2,0,re,!1);for(let be=1;be<4;be++)Ct(A,.052,se,.1,-Ne/2+Ne*be/4,dt+se/2,.01,z,!1);for(let be=0;be<=3;be++)Ct(A,Ne,.055,.1,0,dt+se*be/3,.01,z,!1);const ke=Math.min(.53,se*.29);Ct(A,2*Pe,ke,.075,0,dt+ke/2+.09,.058,j);{const be=2*Pe-.045,$e=ke-.03,gt=sa(A,{width:be,height:$e,x:0,y:dt+ke/2+.09,z:.099,color:f}),pt=gt.material.map.image,ht=pt.getContext("2d"),et=pt.width,At=et*$e/be;ht.save(),ht.scale(1,pt.height/At),ht.fillStyle=f,ht.fillRect(0,0,et,At),oc(ht,et*.17,At*.5,At*.68),ht.fillStyle="#fff",ht.textAlign="left",ht.textBaseline="middle",ht.font=`800 ${At*.62}px Arial`,ht.fillText("SENATI",et*.34,At*.53,et*.58),ht.restore(),gt.material.map.needsUpdate=!0}const ye=we+.045,E=ae-ye,F=ye+E*.5,R=Math.min(1.05,E*.085),B=Nt-.22,Y=B*.6,ne=new Ft;ne.name="Muro azul y directorio de escuelas",i.add(ne);const J=Ge-Math.min(d(2.3),Ge-ct-1),g=Ge+.1-J,x=J+g/2;Ct(ne,g,B,F-R/2-ye,x,B/2,(ye+F-R/2)/2,Je),Ct(ne,g,B,ae-F-R/2,x,B/2,(ae+F+R/2)/2,Je),Ct(ne,g,Y,R,x,Y/2,F,Je),Ct(ne,.09,B-Y,R,J+.55,(Y+B)/2,F,L),oe.push({x0:J,x1:Ge,z0:ye,z1:ae}),Ct(ne,.28,B,Ee-Ie,Ge-.04,B/2,(Ee+Ie)/2,y);const C=(F-R/2-ye)*.91;sa(ne,{width:C,height:B*.69,x:J-.014,y:B*.6,z:ye+C*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const D=Ge-ct,U=new Ft;U.name="Vuelos, barandas y paños azules del lateral",e.add(U);const I=[Nt,o*1.72,o*3.52];for(const be of I){if(be>=_-.55||be===Nt)continue;if(be>o*2.5){const et=D-.9;Ct(U,et,.3,le,Ge+.1-et/2,be,ze,Ve),Ct(U,et,.055,le,Ge+.1-et/2,be-.18,ze,Je);continue}const $e=Nt-.22,gt=be-.2,pt=ct+.3;Ct(U,Ge+.1-pt,gt-$e,le,(Ge+.1+pt)/2,(gt+$e)/2,ze,y),Ct(U,Ge+.1-pt,.07,le,(Ge+.1+pt)/2,$e-.03,ze,T);const ht=pt+.08;for(const et of[gt+.32,gt+.55])ki(U,[ht,et,Ie+.12],[ht,et,ae-.12],.024,z);for(let et=0;et<=16;et++){const At=Ie+.12+(le-.24)*et/16;ki(U,[ht,gt,At],[ht,gt+.58,At],.027,z)}}const W=o*1.72-.2,ee=Math.min(_-.55,o*3.52-.33);if(ee>W){const be=ee-W,$e=(ee+W)/2,gt=F-R/2-ye,pt=ae-(F+R/2);Ct(U,.3,be,gt,Ge-.22,$e,ye+gt/2,Je),Ct(U,.3,be,pt,Ge-.22,$e,ae-pt/2,Je),Ct(U,.09,be,R,Ge+.03,$e,F,L);const ht=ye-Ie,et=tn(new zt(l).multiplyScalar(.4),.95);Ct(U,.12,be,ht,Ge+.05,$e,Ie+ht/2,et);const At=Math.min(1.3,D-.4),lt=4,We=M=>Ie+ht*M/lt,Te=M=>W+be*M/lt,pe=[[Ie,W],[ye,W]];for(let M=lt-1;M>=0;M--)pe.push([We(M+1),Te(M+1)],[We(M),Te(M+1)]);Rs(U,"Escalera de concreto pegada a la pared sobre la puerta",Ge+.1-At,Ge+.1,pe,tn(new zt(l).multiplyScalar(.5),.95));const Ae=tn(new zt(l).lerp(new zt("#e4e0d8"),.35),.97);Ae.map=y.map;for(let M=1;M<=lt;M++){const P=(We(M)+We(M-1))/2,X=ht/lt;Ct(U,At+.22,.1,X+.08,Ge+.1-(At+.22)/2,Te(M)+.05,P,Ae,!1),Ct(U,.1,.26,X,Ge+.1-At-.12,Te(M)-.1,P,tn(new zt(l).multiplyScalar(.62),.95),!1),Ct(U,.05,be/lt-.3,X-.04,Ge+.1-At-.1,Te(M)-.28-(be/lt-.3)/2,P,T,!1)}}Ct(U,.24,_-ee,le,Ge+.06,(_+ee)/2,ze,y);for(const be of[o*3.98,o*4.62]){if(be>=_-.65)continue;const $e=12,gt=le/$e,pt=o*.3;for(let ht=0;ht<$e;ht++){const et=Ie+(ht+.5)*gt;Ct(U,.085,pt,gt-.05,Ge-.25,be,et,ie[ht%ie.length],!1),Ct(U,.12,pt,.055,Ge-.29,be,et+gt/2,T,!1)}for(const ht of[-1,1])Ct(U,.14,.08,le,Ge-.3,be+ht*pt/2,ze,T,!1)}G();function G(){const be=new Ft;be.name="Fachada SENATI · volúmenes de la referencia",i.add(be);const $e=tn("#d9dcda",.78),gt=tn("#b4b8b6",.85),pt=Ge-ct,ht=o*1.02,et=_-ht/2+.4,At=pt+1.35,lt=Ge-At/2+.1;Ct(be,At,ht,le*.97,lt,et,ze,$e);for(let ce=1;ce<12;ce++)Ct(be,.025,ht-.12,.05,lt-At/2-.012,et,ze+le*.97*(ce/12-.5),gt,!1);const We=_-o*.82;Rs(be,"Cierre superior del paño derecho",Ge+.9,Ge+1.25,[[ae,We-.1],[Ce(1,We),We-.1],[Ce(1,_),_+.2],[ae,_+.2]],y);const Te=Math.min(p(3.5),le*.27),pe=_+o*.86,Ae=Ge+.8,M=ct-1.45,P=Ve.clone();P.color.multiplyScalar(1.08),Ct(be,Ae-M,pe+1.35,Te,(Ae+M)/2,(pe-1.35)/2,ae+Te/2-.12,P),oe.push({x0:M,x1:ct,z0:ae-.12,z1:ae+Te-.12});for(let ce=0;ce<6;ce++){const te=Ie-p(2.6)+ce*(le+p(1.6))/6;ki(be,[ct+.35,_,te],[ct+.35,_+1.55,te],.03,z),Ct(be,.22,.24,.3,ct+.28,_+1.6,te,T)}const X=Math.min(p(2.7),le*.2),H=o*1.18,O=.55,K=(ce,te,ue,Qe,je,ut,rt,vt)=>{const bt=sa(be,{width:te,height:ue,x:Qe,y:je,z:ut,rotation:rt,color:vt}),nt=bt.material.map.image,Et=nt.getContext("2d"),it=nt.width,Bt=it*ue/te;Et.save(),Et.scale(1,nt.height/Bt),Et.fillStyle=vt,Et.fillRect(0,0,it,Bt),oc(Et,it*.22,Bt*.075,it*.17),Et.fillStyle="#fff",Et.textAlign="left",Et.textBaseline="middle",Et.font=`800 ${it*.14}px Arial`,Et.fillText("SENATI",it*.35,Bt*.075,it*.55),Et.textAlign="center",Et.font=`800 ${it*.13}px Arial`,ce.forEach((ft,Tt)=>Et.fillText(ft,it*.5,Bt*(.18+.095*Tt),it*.9)),Et.fillStyle="#35b8e8",Et.fillRect(it*.08,Bt*.43,it*.84,Bt*.012);for(let ft=0;ft<7;ft++)Et.fillRect(it*.12,Bt*(.5+.06*ft),it*(.76-.07*(ft%3)),Bt*.009);Et.restore(),bt.material.map.needsUpdate=!0,bt.name="Banderola · "+ce.join(" ");const St={x:Math.sin(rt),z:Math.cos(rt)},Se={x:Math.cos(rt),z:-Math.sin(rt)},xt=Ct(be,te+.1,ue+.1,.12,Qe-St.x*.07,je,ut-St.z*.07,z);xt.rotation.y=rt;for(const ft of[-.32,.32])for(const Tt of[-.3,.3]){const Mt=Qe+Se.x*te*Tt,Lt=ut+Se.z*te*Tt;ki(be,[Mt-St.x*.12,je+ue*ft,Lt-St.z*.12],[Mt-St.x*O,je+ue*ft,Lt-St.z*O],.035,z)}};K(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],X,H,ct-O,H/2+.62,Ie-X/2-p(.35),-Math.PI/2,"#0b3f9c"),K(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,pt*.8),H*.9,ct+(Ge-ct)*.42,H*.45+.62,Ie+O,0,"#0a6f9e")}const ve=1.35,Me=-.012,Oe=Ce(-1,0)-.86,qe=Ce(1,0)+.86,It=(be,$e,gt,pt,ht,et,At=Me)=>{const lt=Ct(i,gt-$e,ve+At,ht-pt,($e+gt)/2,(At-ve)/2,(pt+ht)/2,et);lt.name=be};It("Relleno de la base",Ge,b+.3,Oe+.2,qe-.2,y,-.4),It("Base del paño izquierdo",ct+.02,Ge,Oe+.2,Ie,y),It("Base del paño derecho",ct+.02,Ge,ae,qe-.2,y);for(const[be,$e]of[[Oe-.08,Oe+.22],[qe-.22,qe+.08]])It("Muro azul de la base",ct,b+.55,be,$e,w,.1);It("Muro azul del extremo",b+.25,b+.55,Oe+.22,qe-.22,w,.1);for(let be=0;be<a;be++){const $e=Ue(-1,be)-.2,gt=Ue(1,be)+.2,pt=Le(be);Ct(e,.43,o,gt-$e,pt+.115,be*o+o/2,($e+gt)/2,y),Ct(e,.9,o*.26,gt-$e+.5,pt+.1,be*o+o*.87,($e+gt)/2,y)}const Xt=(()=>{const be=new Ft;be.name="Posterior V17 · volúmenes y portal abierto",e.add(be);const $e=b,gt=Ke=>$e+d(Ke),pt=p,ht=_,et=o,At=tn("#eaeae4",.78),lt=tn("#f3f4f0",.66),We=tn("#BFA78F",.91),Te=tn("#8A7B6E",.96),pe=Nh();We.map=Te.map=pe,We.bumpMap=Te.bumpMap=pe,We.bumpScale=.045,Te.bumpScale=.035;const Ae=tn("#0047AB",.62),M=tn("#162631",.26,.23),P=tn("#17467A",.21,.2),X=new Zn({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:an}),H=(Ke,Ot,Ht,Kt,Yt,en,Q,ge,Xe=!0)=>{const st=Ct(be,Ht-Ot,Yt-Kt,Q-en,(Ot+Ht)/2,(Kt+Yt)/2,(en+Q)/2,ge,Xe);return st.name=Ke,st},O=(Ke,Ot,Ht,Kt,Yt,en,Q,ge)=>{const Xe=H(Ke,Ot,Ht,Kt,Yt,en,Q,ge);return Yt>1&&oe.push({x0:Ot,x1:Ht,z0:en,z1:Q}),Xe},K=gt(10),ce=K-4,te=ce-.24,ue=K-.7,Qe=ue-1.35,je=K+3.2,ut=pt(-14.6);for(const Ke of[1,-1]){const Ot=Ke>0?pt(14.65):ut,Ht=Ce(Ke,0),Kt=Ce(Ke,ht),Yt=Ke>0?Qe-.18:ce;Rs(be,Ke>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",gt(-4.1),Yt,[[Ot,0],[Ht,0],[Kt,ht+.12],[Ot,ht+.12]],We),oe.push({x0:gt(-4.1),x1:Yt,z0:Math.min(Ot,Ht),z1:Math.max(Ot,Ht)})}O("Aleta azul SENATI",gt(-.2),Qe,0,ht+2.85,pt(12.7),pt(15.05),Ae);function rt({name:Ke,x0:Ot,x1:Ht,y0:Kt,y1:Yt,z0:en,z1:Q,winY0:ge,winY1:Xe,count:st,gap:tt,material:at,glass:Dt=M}){const cn=Ht-.24,fn=(Q-en)/st;H(Ke+" · fondo",Ot,cn,Kt,Yt,en,Q,at),H(Ke+" · antepecho",cn,Ht,Kt,ge,en,Q,at),H(Ke+" · dintel",cn,Ht,Xe,Yt,en,Q,at);for(let Sn=0;Sn<st;Sn++){const On=en+Sn*fn,os=On+fn,go=On+tt/2,Mu=os-tt/2;H(Ke+" · machón",cn,Ht,ge,Xe,On,go,at),H(Ke+" · ventana "+(Sn+1),cn+.025,cn+.065,ge+.035,Xe-.035,go+.035,Mu-.035,Dt,!1),H(Ke+" · machón",cn,Ht,ge,Xe,Mu,os,at)}}const vt=pt(6.9),bt=pt(12.2);for(let Ke=0;Ke<2;Ke++)rt({name:"Bloque blanco inferior N"+(Ke+1),x0:gt(.05),x1:ue,y0:Ke*et,y1:(Ke+1)*et,z0:vt,z1:bt,winY0:Ke*et+et*.3,winY1:Ke*et+et*.72,count:1,gap:(bt-vt)*.58,material:At});oe.push({x0:gt(.05),x1:ue,z0:vt,z1:bt});const nt=pt(.65),Et=pt(12.55),it=ht-.13,Bt=ht-et*1.85;rt({name:"Voladizo superior blanco",x0:gt(-.85),x1:je,y0:Bt,y1:it,z0:nt,z1:Et,winY0:Bt+et*.47,winY1:Bt+et*.88,count:7,gap:(Et-nt)/7*.48,material:At}),H("Sofito del gran voladizo blanco",K,je-.015,Bt-.1,Bt-.008,nt,Et,lt),H("Paño oscuro bajo voladizo blanco",gt(.1),Qe-.28,2*et,Bt-.11,vt,bt,M);for(const Ke of[2*et+.11,2*et+.61])H("Baranda de bloque blanco",ue-.1,ue-.055,Ke,Ke+.045,vt,bt,z,!1);for(let Ke=vt+.12;Ke<bt;Ke+=.9)H("Poste de baranda de bloque blanco",ue-.12,ue-.045,2*et,2*et+.66,Ke,Ke+.045,z,!1);for(let Ke=1;Ke<7;Ke++)H("Junta de revestimiento blanco",je+.002,je+.008,Bt+et*.91,it-.08,nt+(Et-nt)*Ke/7-.009,nt+(Et-nt)*Ke/7+.009,lt,!1);const St=pt(-9.65),Se=pt(-1.1),xt=(St+Se)/2,ft=Se-St,Tt=Math.min(et*2-.18,ht*.45),Mt=K+.55,Lt=Mt-3.5,Gt=gt(.65),jt=p(.56),nn=pt(-10.65),un=pt(.6);O("Jamba estructural posterior derecha",gt(-.25),K,0,Tt,nn,St-jt,We),O("Jamba estructural posterior izquierda",gt(-.25),K,0,Tt,Se+jt,un,We);for(const[Ke,Ot,Ht]of[["derecha",St-jt,St],["izquierda",Se,Se+jt]])O("Marco blanco lateral "+Ke,Gt,Mt,0,Tt+.38,Ot,Ht,lt);H("Gran marquesina de concreto",Lt-.65,Mt+.22,Tt,Tt+.55,St-jt,Se+jt,We),H("Sofito blanco del portal",Lt-.65,Mt+.2,Tt-.065,Tt-.008,St-jt,Se+jt,lt,!1),H("Cielo raso del portal",Gt,Lt-.65,Tt-.09,Tt,St,Se,At),H("Pavimento del vestíbulo",Gt,Mt+.22,-.09,.035,St-jt,Se+jt,At,!1);const qt=[.035,Math.min(2.5,Tt*.32),Tt*.53,Tt*.765,Tt-.025],_n=ft/4;for(let Ke=0;Ke<4;Ke++)for(let Ot=0;Ot<4;Ot++){const Ht=St+Ot*_n,Kt=Ht+_n,Yt=qt[Ke]+.055,en=qt[Ke+1]-.055,Q=H("Mampara posterior "+(Ke+1)+"×"+(Ot+1),Lt-.035,Lt+.015,Yt,en,Ht+.055,Kt-.055,Ke===0?X:Ke===1&&Ot%2===0?P:Ot===1?M:P,!1);Ke===0&&[1,2].includes(Ot)&&(Q.name+=" · hoja corrediza")}for(let Ke=0;Ke<=4;Ke++)H("Montante aluminio",Lt+.025,Lt+.13,qt[0],Tt,St+_n*Ke-.045,St+_n*Ke+.045,z,!1);for(const Ke of qt)H("Travesaño aluminio",Lt+.025,Lt+.13,Ke-.035,Ke+.035,St,Se,z,!1);for(const Ke of[xt-.22,xt+.22])H("Tirador de puerta",Lt+.15,Lt+.22,.92,1.52,Ke-.027,Ke+.027,z,!1);H("Carril de puertas corredizas",Lt-.12,Lt+.2,qt[1]-.045,qt[1]+.045,St+_n,Se-_n,z,!1),H("Fondo del vestíbulo posterior",Gt,Gt+.2,0,Tt-.09,St,Se,tn("#364954",.85),!1);const Pn=new Gn({color:"#fff4d9"});for(const Ke of[xt-_n,xt,xt+_n])H("Luz de vestíbulo",Gt+.55,Lt-.8,Tt-.15,Tt-.11,Ke-.12,Ke+.12,Pn,!1);const In=Tt+.55,Xi=Math.max(In+.9,ht-et*1.72);H("Cuerpo beige del logotipo SENATI",gt(-.3),K,In,Xi,nn,un,We),H("Remate vertical del cuerpo central",gt(-.3),K,Xi,ht,nn,un,We);const Ti=pt(-14.6),Kn=nn;O("Zócalo del ala posterior derecha",gt(-.3),ce,0,et,Ti,Kn,We);for(let Ke=1;Ke<a;Ke++){const Ot=Ke*et,Ht=(Ke+1)*et,Kt=te-Ke*.1;rt({name:"Concreto escalonado alto "+Ke,x0:gt(-.3),x1:Kt,y0:Ot,y1:Ht,z0:Ti,z1:Kn,winY0:Ot+et*.27,winY1:Ot+et*.66,count:2,gap:(Kn-Ti)*.07,material:We,glass:Ke===a-2?P:M}),H("Fascia de concreto "+Ke,Kt,ce,Ht-.21,Ht,Ti,Kn,Te)}for(let Ke=In+et;Ke<ht-.2;Ke+=et)H("Junta horizontal de concreto",K+.003,K+.009,Ke,Ke+.023,nn+.05,un-.05,Te,!1);function ni(Ke,Ot,Ht,Kt,Yt,en,Q=[]){const ge=new _i;Ot.forEach(([tt,at],Dt)=>Dt?ge.lineTo(tt*Yt,at*en):ge.moveTo(tt*Yt,at*en)),ge.closePath();for(const tt of Q){const at=new no;tt.forEach(([Dt,Wt],cn)=>cn?at.lineTo(Dt*Yt,Wt*en):at.moveTo(Dt*Yt,Wt*en)),at.closePath(),ge.holes.push(at)}const Xe=new Vi(ge,{depth:.1,bevelEnabled:!1});Xe.rotateY(Math.PI/2);const st=new He(Xe,lt);st.position.set(K+.035,Kt,Ht),st.name=Ke,st.castShadow=!0,be.add(st)}const ii=Xi-In,rs=In+ii*.7,xi=Math.min(p(2.7),ii*.56),Ln=ii*.44;ni("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],xt,rs,xi,Ln);const si={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},wi=Math.min(p(6.8),ft*.83),En=wi/7.1,Fn=Math.min(et*.45,ii*.27);[..."SENATI"].forEach((Ke,Ot)=>ni("Letra "+Ke,si[Ke].map(([Ht,Kt])=>[Ht-.5,Kt-.5]),xt+(2.5-Ot)*En*1.18,In+ii*.245,En,Fn,Ke==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const mt=pt(-15.1),Ut=pt(12.25),kt=Math.min(2.65,et*.73),rn=ht+.4+kt/2,Mn=K+.35,Tn=Ut-mt;H("Cartel azul posterior completo",Mn-.22,Mn,rn-kt/2,rn+kt/2,mt,Ut,Ae);const vn=document.createElement("canvas");vn.width=3072,vn.height=Math.round(vn.width*kt/Tn);const yn=vn.getContext("2d");yn.fillStyle="#0047AB",yn.fillRect(0,0,vn.width,vn.height),yn.fillStyle="#fff",yn.font=`700 ${Math.floor(vn.height*.38)}px Arial`,yn.textBaseline="middle",yn.textAlign="center",yn.fillText("Excelencia en",vn.width/2,vn.height*.28,vn.width*.93),yn.fillText("Formación Tecnológica",vn.width/2,vn.height*.72,vn.width*.93);const Hn=new kn(vn);Hn.colorSpace=hn;const zn=new He(new Cn(Tn-.06,kt-.06),new Gn({map:Hn}));zn.name="Texto posterior completo",zn.rotation.y=Math.PI/2,zn.position.set(Mn+.018,rn,(mt+Ut)/2),be.add(zn);for(const Ke of[mt+.3,Ut-.3,(mt+Ut)/2])ki(be,[gt(.7),ht+.18,Ke],[Mn-.23,rn-kt*.34,Ke],.09,q);return oe.push({x0:gt(-.25),x1:Lt+.03,z0:St,z1:Se}),{baseX:gt(-.35),frontX:Math.max(Mt+.22,ue,K),lowFace:ue,logoFace:K,cantFace:je,wingFace:ce,blueFace:Qe,doorX:Lt,doorZ:xt,doorZ0:St,doorZ1:Se,z0:Ce(-1,0),z1:Ce(1,0),leftBlockZ:pt(9.5)}})(),yt=Ge-.06,ot=b+1.35;return Ct(n,ot-yt,.45,Ue(1,a-1)-Ue(-1,a-1)+1,(yt+ot)/2,_+.15,(Ue(1,a-1)+Ue(-1,a-1))/2,N),{entry:{side:"left",x:Ge,z:_e,halfWidth:Pe,frontZ:h,approach:{x:ct-d(6.6),z:_e,yaw:-Math.PI/2}},entranceLayout:{westX:ct,blueX:J,recessStart:Ie,recessEnd:ae,blueStart:ye,doorX:Ge,doorZ:_e,halfWidth:Pe},rightBoundary:b+.7,obstacles:oe,rear:Xt,setDoorOpen:V}}function Fh({shell:i,envelope:e,roof:t,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const o of[i,e])o.traverse(a=>{a.isMesh&&a.userData.originalMaterial&&(a.material=s==="transparente"?a.userData.ghostMaterial:a.userData.originalMaterial)});i.visible=s!=="estructura",e.visible=s!=="estructura",n.visible=s!=="exterior",t.visible=!!r&&s!=="estructura"}function Dx(i,e,t){const n=r=>({...r,x0:e(r.x0),x1:e(r.x1),z0:t(r.z0),z1:t(r.z1)}),s=r=>({...r,x:e(r.x),xMin:e(r.xMin),xMax:e(r.xMax),zTop:t(r.zTop),zBottom:t(r.zBottom),...r.accessZ===void 0?{}:{z:t(r.z),accessZ:t(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:e(r.x),z:t(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function Hx(i,{width:e=Rl,depth:t=Cl,levelHeight:n=v2,levels:s=6,mode:r="exterior",roofVisible:o=!1,facadeColor:a="#988e83",signColor:h="#1251cb"}={}){const u=new Ft;u.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(u);const{x:c,z:l}=_2(e,t);u.scale.set(1,1,1);const f=V=>V*c,d=V=>V*l,p=Dx(Qi,f,d),_=Kf.map(V=>({...V,x0:f(V.x0),x1:f(V.x1),z0:d(V.z0),z1:d(V.z1)})),v=b2.map(V=>({...V,x:f(V.x),z:d(V.z)})),m=y2.map(V=>({axis:V.axis,x0:f(V.x0),x1:f(V.x1),z0:d(V.z0),z1:d(V.z1)})),S=E2.map(V=>({...V,x:f(V.x),xMin:f(V.xMin),xMax:f(V.xMax),zTop:d(V.zTop),zBottom:d(V.zBottom)})),b=pu.map(V=>({...V,x:f(V.x),xMin:f(V.xMin),xMax:f(V.xMax),z:d(V.z),zTop:d(V.zTop),zBottom:d(V.zBottom),accessZ:d(V.accessZ)})),y=b[0],N=S2.map(V=>({...V,x0:f(V.x0),x1:f(V.x1),z0:d(V.z0),z1:d(V.z1)})),L=new Ft;L.name="Fachada",u.add(L);const q=new Ft;q.name="Soportes inclinados visibles",u.add(q);const z=new Ft;z.name="Muros envolventes",u.add(z);const T=new Ft;T.name="Losas esquemáticas (no verificadas)",u.add(T);const w=new Ft;w.name="Azotea",u.add(w);const j=new Ft;j.name="Acceso y entorno referencial",u.add(j);const ie=tn(h,.48),re=new Zn({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:an}),he=n*s,oe={left:f(-13.02*56/34),right:f(14.48*56/34),back:d(-8.7*38/20),front:d(8.7*38/20)},xe=Math.max(t/2-2.2,oe.front+.2),Be=Math.min(-t/2+1.16,oe.back-.2),de=Px({shell:L,envelope:z,structure:q,roof:w,width:e,depth:t,levelHeight:n,levels:s,front:xe,back:Be,walkBounds:oe,facadeColor:a,signColor:h}),Ce=new pn({color:16777215,roughness:.82,map:Rx()}),Ue=tn(5268851,.58,.26),Ze=tn(15001835,.63),Le=tn(15921386,.88),Ge=tn(16317179,.43),ct=tn(9727050,.77);tn(4685223,.73);const Ie=tn(5465979,.34,.62),ae=new Ft;ae.name="Dos escaleras · comunicación vertical",T.add(ae);const le=new Ft;le.name="Ascensor didáctico · cabina y puertas",T.add(le);const ze=[],_e=Array.from({length:s},()=>[]),Pe=.12,dt=n-.17,Nt=[...S.map(V=>({x0:V.xMin,x1:V.xMax,z0:V.zTop,z1:V.zBottom})),...b.map(V=>({x0:V.xMin,x1:V.xMax,z0:V.zTop,z1:V.zBottom}))];function Z(V,me){const se=p.atrium,ke={x0:se.x0,x1:se.x1,z0:se.z0,z1:se.z1},ye=me?[...Nt,ke,...Math.abs(V-n)<.001?p.stairs.map(R=>({x0:R.xMin,x1:R.xMax,z0:R.zTop,z1:R.zBottom})):[]]:[],E=[oe.left,oe.right,...me?ye.flatMap(R=>[R.x0,R.x1]):[]].sort((R,B)=>R-B),F=[oe.back,oe.front,...me?ye.flatMap(R=>[R.z0,R.z1]):[]].sort((R,B)=>R-B);for(let R=0;R<E.length-1;R++)for(let B=0;B<F.length-1;B++){const Y=E[R],ne=E[R+1],J=F[B],g=F[B+1],x=(Y+ne)/2,C=(J+g)/2;me&&ye.some(D=>x>D.x0&&x<D.x1&&C>D.z0&&C<D.z1)||ne-Y<.01||g-J<.01||Ct(T,ne-Y,.15,g-J,x,V,(J+g)/2,Ce,!1)}}const Ne=(V,me,se,ke,ye,E=dt)=>{ke-se>.04&&Ct(V,Pe,E,ke-se,me,ye+E/2,(se+ke)/2,Le,!1)},Ee=(V,me,se,ke,ye,E=dt)=>{ke-se>.04&&Ct(V,ke-se,E,Pe,(se+ke)/2,ye+E/2,me,Le,!1)};function we(V,me="#24527a"){const se=document.createElement("canvas");se.width=1024,se.height=192;const ke=se.getContext("2d");ke.fillStyle=me,ke.fillRect(0,0,se.width,se.height),ke.fillStyle="#fff",ke.textAlign="center",ke.textBaseline="middle",ke.font="bold 79px Arial",ke.fillText(V,512,96,996);const ye=new kn(se);return ye.colorSpace=hn,new Gn({map:ye,side:an})}function De(V,me,se,ke,ye=2.7,E="#24527a",F=.06){const R=new He(new Cn(ye,.36),we(me,E));R.rotation.x=-Math.PI/2,R.position.set(se,F,ke),V.add(R)}function Fe(V,me,se,ke){const ye=.72*c,E=2*ye-.04,F=new Ft;F.position.set(me.x-ye+.02,ke,me.z),V.add(F),Ct(F,E,2.4,.052,E/2,1.22,0,me.kind==="bathroom"?Le:re,!1),Ct(F,.04,2.4,.07,E-.02,1.22,0,Ie,!1),ze.push({floor:se,id:me.id,label:me.label,x:me.x,z:me.z,side:"z",pivot:F,rotation:(me.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:ye}),Ee(V,me.z,me.x-ye,me.x+ye,ke+2.44,Math.max(.05,dt-2.44))}function Ve(V,me,se,ke,ye,E){const F=E("#506573",.58,.26);function R(B,Y,ne,J){ye(V,B,1.05,Y,ne,ke+.6,J,F,!1),se.push({x0:ne-B/2,x1:ne+B/2,z0:J-Y/2,z1:J+Y/2})}for(const B of me){for(const Y of[B.xMin-.07,B.xMax+.07])R(.1,B.zBottom-B.zTop,Y,(B.zTop+B.zBottom)/2);R(B.xMax-B.xMin+.2,.1,B.x,B.zBottom+.07)}}function Je(V,me,se,ke,ye,E,F,R,B){const Y=R("#f7f8f4",.34),ne=R("#b8d7db",.67),J=R("#e0e7e8",.81),g=R("#7a8994",.45,.35);function x(C,D,U,I,W,ee,G){F(V,C,D,U,I,ye+W,ee,G,!1),ke.push({x0:I-C/2,x1:I+C/2,z0:ee-U/2,z1:ee+U/2})}for(const C of me){const D=(C.x0+C.x1)/2,U=(C.z0+C.z1)/2,I=C.x1-C.x0,W=C.z1-C.z0,ee=C.side==="upper"?-1:1,G=ee<0?C.z0:C.z1;F(V,I-.16,.018,W-.16,D,ye+.09,U,ne,!1),B(V,C.label,D,U,Math.min(I-.3,3.2),"#17677b",ye+.113);const ve=G-ee*.83;for(const Me of[-I*.24,I*.24]){const Oe=D+Me;x(.48,.39,.66,Oe,.25,ve,Y),x(.48,.44,.22,Oe,.65,ve+ee*.25,Y),F(V,.44,.045,.46,Oe,ye+.48,ve-ee*.05,Y,!1)}x(.1,2.02,Math.min(2,W*.27),D,1.02,G-ee*Math.min(1,W*.135),J);for(const Me of[U-.55,U+.55]){const Oe=C.x0+.43;x(.64,.1,.78,Oe,.82,Me,Y),x(.28,.65,.26,Oe,.41,Me,Y),F(V,.045,.19,.045,Oe-.16,ye+.96,Me,g,!1)}F(V,.035,.8,1.65,C.x0+.07,ye+1.49,U,g,!1)}for(const C of se){for(const D of[C.xMin-.075,C.xMax+.075])x(.12,E-.17,C.zBottom-C.zTop,D,(E-.17)/2,(C.zTop+C.zBottom)/2,J);B(V,C.name,C.x,C.zBottom+.85,3.25,"#20684b",ye+.101),B(V,"ESCALERA / SALIDA",C.x,C.zTop-.85,3.1,"#20684b",ye+.101)}}for(let V=0;V<s;V++){const me=V*n;Z(me,V!==0);const se=new Ft;se.name=`Planta ${V+1} · salas, pasillos, dos escaleras y ascensor`,T.add(se);const ke=V===0?p.rooms:_,ye=V===0?p.bathrooms:N,E=V===0?p.stairs:S,F=V===0?p.elevators:b;for(const R of V===0?p.walls:m)R.axis==="z"?Ee(se,R.z0,R.x0,R.x1,me):Ne(se,R.x0,R.z0,R.z1,me),_e[V].push({x0:Math.min(R.x0,R.x1)-.11,x1:Math.max(R.x0,R.x1)+.11,z0:Math.min(R.z0,R.z1)-.11,z1:Math.max(R.z0,R.z1)+.11});for(const R of F)_e[V].push({x0:R.xMin-.12,x1:R.xMin+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMax-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zTop+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zBottom-.12,z1:R.zBottom+.12});for(const R of V===0?p.doors:v)Fe(se,R,V,me);V!==0&&Je(se,ye,E,_e[V],me,n,Ct,tn,De);for(const R of ke){const B=(R.x0+R.x1)/2,Y=(R.z0+R.z1)/2;if(V!==0&&De(se,`${V+1} · ${R.label}`,B,Y,Math.min(2.8,R.x1-R.x0-.2),"#2e5680",me+.09),R.pcs){const ne=B+(R.side==="lower"?-1.7*c:0),J=R.z0+.75;Ct(se,Math.min(1.6,R.x1-R.x0-.22),.8,.07,ne,me+1.69,R.z0+.18,Ge,!1),Ct(se,1.05,.08,.56,ne,me+.78,J,ct);for(const g of[-.44,.44])Ct(se,.07,.74,.45,ne+g,me+.39,J,ct,!1);_e[V].push({x0:ne-.525,x1:ne+.525,z0:J-.28,z1:J+.28})}}V!==0&&De(se,"GALERÍA · PISO "+(V+1),0,d(5.55),4.1,"#246a61",me+.092),V===1&&Ve(se,p.stairs,_e[V],me,Ct,tn);for(const R of F){De(se,R.id.toUpperCase(),R.x,R.accessZ+.2,1.85,"#126f7a",me+.075);const B=new He(new Cn(1.65,.4),we(R.id.toUpperCase()+" · "+(V+1),"#125b71"));B.position.set(R.x,me+2.9,R.zBottom+.08),se.add(B)}}A2({parent:T,levelHeight:n,levels:s,X:f,Z:d,floorWallBoxes:_e,put:Ct,mat:tn});for(const[V,me,se]of[...p.stairs.map(ke=>[ke,0,Math.min(1,s-1)]),...S.map(ke=>[ke,1,s-1])]){const ye=(V.zBottom-V.zTop)/21;for(let E=me;E<se;E++)for(let F=0;F<21;F++){const R=(F+1)*n/21,B=V.zBottom-(F+.5)*ye;if(Ct(ae,V.xMax-V.xMin-.16,.13,ye+.02,V.x,E*n+R-.06,B,Ze,!1),F%4===0)for(const Y of[V.xMin+.1,V.xMax-.1])ki(ae,[Y,E*n+R+.06,B],[Y,E*n+R+1.03,B],.019,Ue)}for(let E=me;E<se;E++)for(const F of[V.xMin+.1,V.xMax-.1])ki(ae,[F,E*n+1.11,V.zBottom],[F,(E+1)*n+1.11,V.zTop],.03,Ue)}for(const[V,me,se]of[...p.elevators.map(ke=>[ke,0,1]),...b.map(ke=>[ke,1,s])]){if(se<=me)continue;const ke=(se-me)*n,ye=(me+se)*n/2;for(const E of[V.xMin,V.xMax])Ct(le,.11,ke,V.zBottom-V.zTop,E,ye,(V.zBottom+V.zTop)/2,Ie,!1);Ct(le,V.xMax-V.xMin,ke,.11,V.x,ye,V.zTop,Ie,!1);for(let E=me;E<se;E++){const F=E*n;for(const R of[V.x-.5,V.x+.5])Ct(le,.96,2.48,.07,R,F+1.28,V.zBottom,re,!1);Ct(le,V.xMax-V.xMin,.12,.08,V.x,F+2.57,V.zBottom,Ie,!1),Ct(le,.14,.38,.1,V.xMax+.12,F+1.35,V.zBottom+.22,ie,!1)}}function Rt(V,me,se){const ke=ze.find(ye=>ye.floor===V&&ye.id===me);return ke?(ke.open=!!se,ke.pivot.rotation.y=ke.open?ke.rotation:0,!0):!1}const Pt=S,k=y,A={left:f(-8.7*56/34),right:f(8.45*56/34),back:d(-3.15*38/20),front:d(2.3*38/20)},fe=z2(j,{width:e,depth:t*1.14,signColor:h,entrance:de.entranceLayout,buildingObstacles:de.obstacles,rear:de.rear});for(const V of[L,z])V.traverse(me=>{if(me.isMesh&&me.material){if(me.position.y>he+.45)return;me.userData.originalMaterial=me.material;const se=me.material.clone();se.transparent=!0,se.opacity=.2,se.depthWrite=!1,me.userData.ghostMaterial=se}});return Fh({shell:L,envelope:z,roof:w,interior:T,mode:r,roofVisible:o}),{root:u,roof:w,shell:L,envelope:z,interior:T,structure:q,environment:j,campus:fe,footprint:{left:oe.left,right:de.rightBoundary,back:Be,front:xe},classroomDoors:ze,setClassroomDoorOpen:Rt,classroomBounds:A,scaleX:c,scaleZ:l,width:e,depth:t,setDoorOpen:de.setDoorOpen,entry:de.entry,stairs:Pt[1],staircases:Pt,elevator:k,elevators:b,rooms:_,bathrooms:N,ground:p,roomsByFloor:V=>V===0?p.rooms:_,stairsByFloor:V=>V===0?p.stairs:V===1?[...p.stairs,...S]:S,elevatorsByFloor:V=>V===0?p.elevators:b,firstFloorWalls:_e[0],floorWallBoxes:_e,firstFloorIsEV52:!0,walkBounds:{left:oe.left,right:oe.right,back:oe.back,front:oe.front},setMode(V,me){Fh({shell:L,envelope:z,roof:w,interior:T,mode:V,roofVisible:me})}}}export{_2 as $,cc as A,Ni as B,zt as C,Cp as D,$d as E,nu as F,Ft as G,wp as H,Ei as I,ks as J,di as K,Ul as L,Zn as M,_i as N,Vi as O,pi as P,br as Q,Pp as R,Ef as S,oo as T,kn as U,$ as V,g2 as W,Gn as X,Rn as Y,ln as Z,Jn as _,Ll as a,Ix as a0,w2 as a1,mn as a2,fo as a3,yc as a4,gs as a5,ru as a6,x2 as a7,kx as a8,zx as a9,Rf as aa,qd as ab,wf as ac,Qi as ad,Kf as ae,_u as af,Ox as ag,ad as ah,cd as ai,od as aj,zh as ak,Lx as al,Cx as am,Ax as an,Ex as ao,Fx as ap,fu as aq,zp as ar,ld as as,ud as at,Tr as au,Dp as av,lo as aw,bi as ax,hn as b,ms as c,an as d,vr as e,v2 as f,Cl as g,Rl as h,Ye as i,Ux as j,Nx as k,Xf as l,Gx as m,pn as n,He as o,Lp as p,Bx as q,Vx as r,Qt as s,qn as t,Cf as u,iu as v,Cn as w,Ip as x,Hx as y,Mr as z};
